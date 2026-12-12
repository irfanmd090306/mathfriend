/**
 * MathFriend — maths problem solver that explains like a friend.
 * Built by Mohammad Irfan (github.com/irfanmd090306)
 *
 * Server: Express + Google Gemini API (free tier) via REST.
 * The Gemini API key is read from the GEMINI_API_KEY environment
 * variable — it is never sent to the browser.
 */
"use strict";

const path = require("path");
const express = require("express");

const app = express();
app.set("trust proxy", 1); // correct client IP behind Vercel/Render proxies
const PORT = process.env.PORT || 3000;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || "";
const GEMINI_MODEL = process.env.GEMINI_MODEL || "gemini-2.5-flash";

// Accept JSON bodies up to ~8 MB (photo uploads are base64-encoded).
app.use(express.json({ limit: "8mb" }));
app.use(express.static(path.join(__dirname, "public")));

/* ------------------------------------------------------------------ */
/* Simple per-IP rate limit: 20 solves per 10 minutes                  */
/* ------------------------------------------------------------------ */
const RATE_LIMIT = 20;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const hits = new Map(); // ip -> array of timestamps

function rateLimited(ip) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < RATE_WINDOW_MS);
  if (list.length >= RATE_LIMIT) {
    hits.set(ip, list);
    return true;
  }
  list.push(now);
  hits.set(ip, list);
  return false;
}

// Periodically drop stale entries so the map cannot grow forever.
setInterval(() => {
  const now = Date.now();
  for (const [ip, list] of hits) {
    const fresh = list.filter((t) => now - t < RATE_WINDOW_MS);
    if (fresh.length === 0) hits.delete(ip);
    else hits.set(ip, fresh);
  }
}, RATE_WINDOW_MS).unref();

/* ------------------------------------------------------------------ */
/* Gemini prompt                                                       */
/* ------------------------------------------------------------------ */
const SYSTEM_PROMPT = `You are MathFriend, a friendly maths tutor who explains like a good friend teaching a classmate — clear, warm, and step by step.

The user gives you a maths question as text and/or a photo. Solve it.

Rules:
- First read the question carefully. If it is a photo, read the maths from the image.
- Explain every step with the formula used AND the reason why that step is done.
- Keep language simple. Short sentences. No unnecessary jargon.
- Write all mathematics in LaTeX between $...$ (inline) or $$...$$ (display) so it can be rendered nicely.
- If the question is not a maths question, still return the JSON shape below: put a polite note in "given" saying it does not look like a maths question, leave steps empty, and put "-" as finalAnswer.
- Give exactly 2 similar practice questions (same topic, similar difficulty) with their final answers.

Reply with ONLY a JSON object, no markdown, no code fences, exactly this shape:
{
  "given": "what is given in the question",
  "toFind": "what we have to find",
  "steps": [
    { "title": "Step 1 — short title", "body": "the working for this step, with LaTeX", "reason": "why we do this step, in one friendly sentence" }
  ],
  "finalAnswer": "the final answer, with LaTeX",
  "practice": [
    { "question": "practice question 1, with LaTeX", "answer": "its final answer, with LaTeX" },
    { "question": "practice question 2, with LaTeX", "answer": "its final answer, with LaTeX" }
  ]
}`;

/** Strip code fences / surrounding text and parse the model's JSON. */
function parseModelJson(text) {
  if (!text) return null;
  let cleaned = text.trim();
  cleaned = cleaned.replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/i, "");
  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");
  if (start === -1 || end === -1 || end <= start) return null;
  try {
    return JSON.parse(cleaned.slice(start, end + 1));
  } catch {
    return null;
  }
}

/** Make sure the parsed object has the shape the frontend expects. */
function normaliseSolution(obj) {
  if (!obj || typeof obj !== "object") return null;
  const str = (v) => (typeof v === "string" ? v : v == null ? "" : String(v));
  const steps = Array.isArray(obj.steps)
    ? obj.steps
        .filter((s) => s && typeof s === "object")
        .map((s, i) => ({
          title: str(s.title) || `Step ${i + 1}`,
          body: str(s.body),
          reason: str(s.reason),
        }))
    : [];
  const practice = Array.isArray(obj.practice)
    ? obj.practice
        .filter((p) => p && typeof p === "object")
        .slice(0, 2)
        .map((p) => ({ question: str(p.question), answer: str(p.answer) }))
    : [];
  return {
    given: str(obj.given),
    toFind: str(obj.toFind),
    steps,
    finalAnswer: str(obj.finalAnswer),
    practice,
  };
}

/* ------------------------------------------------------------------ */
/* POST /api/solve                                                     */
/* Body: { question?: string, image?: { mimeType, data(base64) } }     */
/* ------------------------------------------------------------------ */
app.post("/api/solve", async (req, res) => {
  if (!GEMINI_API_KEY) {
    return res.status(503).json({
      error:
        "The solver is not configured yet: GEMINI_API_KEY is missing on the server. " +
        "Add it in your hosting environment settings (see README) and restart.",
    });
  }

  const ip = req.ip || req.socket.remoteAddress || "unknown";
  if (rateLimited(ip)) {
    return res.status(429).json({
      error: "Too many questions in a short time. Please wait a few minutes and try again.",
    });
  }

  const { question, image } = req.body || {};
  const q = typeof question === "string" ? question.trim() : "";

  if (q.length > 4000) {
    return res.status(400).json({ error: "That question is too long. Please shorten it." });
  }

  let imagePart = null;
  if (image && typeof image === "object" && image.data) {
    const mimeType = String(image.mimeType || "");
    if (!/^image\/(png|jpe?g|webp|gif|heic|heif)$/i.test(mimeType)) {
      return res.status(400).json({ error: "Please upload a PNG, JPG, WEBP or GIF image." });
    }
    if (typeof image.data !== "string" || image.data.length > 7_000_000) {
      return res.status(400).json({ error: "That image is too large. Please use one under 5 MB." });
    }
    imagePart = { inline_data: { mime_type: mimeType, data: image.data } };
  }

  if (!q && !imagePart) {
    return res.status(400).json({
      error: "Please type a question or upload a photo of one.",
    });
  }

  const parts = [{ text: SYSTEM_PROMPT }];
  if (imagePart) parts.push(imagePart);
  parts.push({
    text: q
      ? `Question: ${q}`
      : "Solve the maths question shown in the photo.",
  });

  const url =
    `https://generativelanguage.googleapis.com/v1beta/models/` +
    `${encodeURIComponent(GEMINI_MODEL)}:generateContent`;

  let geminiRes;
  try {
    geminiRes = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": GEMINI_API_KEY,
      },
      body: JSON.stringify({
        contents: [{ role: "user", parts }],
        generationConfig: {
          temperature: 0.4,
          responseMimeType: "application/json",
        },
      }),
      signal: AbortSignal.timeout(60_000),
    });
  } catch (err) {
    console.error("Gemini request failed:", err.message);
    return res.status(502).json({
      error: "Could not reach the AI service. Please check your connection and try again.",
    });
  }

  if (!geminiRes.ok) {
    const detail = await geminiRes.text().catch(() => "");
    console.error(`Gemini API error ${geminiRes.status}:`, detail.slice(0, 500));
    if (geminiRes.status === 429) {
      return res.status(429).json({
        error:
          "The free AI quota is busy right now (rate limit). Please wait a minute and try again.",
      });
    }
    if (geminiRes.status === 400 || geminiRes.status === 403) {
      return res.status(502).json({
        error:
          "The AI service rejected the request. The server's GEMINI_API_KEY may be invalid — check it in the hosting settings.",
      });
    }
    return res.status(502).json({
      error: "The AI service returned an error. Please try again in a moment.",
    });
  }

  const data = await geminiRes.json().catch(() => null);
  const text =
    data?.candidates?.[0]?.content?.parts
      ?.map((p) => p.text || "")
      .join("")
      .trim() || "";

  const solution = normaliseSolution(parseModelJson(text));
  if (!solution) {
    console.error("Could not parse Gemini reply:", text.slice(0, 500));
    return res.status(502).json({
      error: "The AI reply could not be understood. Please try asking again.",
    });
  }

  return res.json(solution);
});

/* Health check (handy for Render / uptime pings). */
app.get("/api/health", (_req, res) => {
  res.json({ ok: true, configured: Boolean(GEMINI_API_KEY), model: GEMINI_MODEL });
});

/* SPA fallback: serve the app for any other GET route. */
app.get("*", (_req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

// On Vercel the app runs as a serverless function (see api/index.js),
// so only start a listening server locally / on Render-style hosts.
if (!process.env.VERCEL) {
  app.listen(PORT, () => {
    console.log(`MathFriend running at http://localhost:${PORT}`);
    if (!GEMINI_API_KEY) {
      console.warn(
        "WARNING: GEMINI_API_KEY is not set — /api/solve will return a configuration error."
      );
    }
  });
}

module.exports = app;
