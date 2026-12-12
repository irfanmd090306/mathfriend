/* MathFriend frontend — solver, topics, history & bookmarks (localStorage). */
"use strict";

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => [...document.querySelectorAll(sel)];

/* ------------------------------------------------------------------ */
/* Theme                                                               */
/* ------------------------------------------------------------------ */
const themeToggle = $("#themeToggle");
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
  localStorage.setItem("mathfriend-theme", theme);
}
applyTheme(localStorage.getItem("mathfriend-theme") || "dark");
themeToggle.addEventListener("click", () => {
  applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
});

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */
function showView(name) {
  $$(".view").forEach((v) => v.classList.toggle("active", v.id === `view-${name}`));
  $$(".nav-btn").forEach((b) => b.classList.toggle("active", b.dataset.nav === name));
  if (name === "history") renderSaved("history");
  if (name === "bookmarks") renderSaved("bookmarks");
  window.scrollTo({ top: 0, behavior: "smooth" });
}
$$("[data-nav]").forEach((el) =>
  el.addEventListener("click", (e) => {
    e.preventDefault();
    showView(el.dataset.nav);
  })
);

/* ------------------------------------------------------------------ */
/* Maths rendering (KaTeX, with plain-text fallback)                   */
/* ------------------------------------------------------------------ */
function escapeHtml(s) {
  return String(s ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

/** Render text containing $...$ / $$...$$ LaTeX into HTML. */
function renderMath(text) {
  const src = String(text ?? "");
  if (!window.katex) return escapeHtml(src).replace(/\n/g, "<br>");
  const parts = src.split(/(\$\$[\s\S]+?\$\$|\$[^$\n]+?\$)/g);
  return parts
    .map((part) => {
      const display = part.startsWith("$$") && part.endsWith("$$") && part.length > 4;
      const inline = !display && part.startsWith("$") && part.endsWith("$") && part.length > 2;
      if (display || inline) {
        const tex = part.slice(display ? 2 : 1, display ? -2 : -1);
        try {
          return katex.renderToString(tex, { displayMode: display, throwOnError: false });
        } catch {
          return escapeHtml(part);
        }
      }
      return escapeHtml(part).replace(/\n/g, "<br>");
    })
    .join("");
}

/* ------------------------------------------------------------------ */
/* Solver                                                              */
/* ------------------------------------------------------------------ */
const questionInput = $("#questionInput");
const imageInput = $("#imageInput");
const imagePreview = $("#imagePreview");
const previewImg = $("#previewImg");
const solveBtn = $("#solveBtn");
const statusBox = $("#statusBox");
const solutionEl = $("#solution");

let pendingImage = null; // { mimeType, data(base64), dataUrl }
let currentEntry = null; // last solved { id, question, solution, date }

imageInput.addEventListener("change", () => {
  const file = imageInput.files?.[0];
  if (!file) return;
  if (file.size > 5 * 1024 * 1024) {
    showStatus("That photo is over 5 MB. Please choose a smaller image.", true);
    imageInput.value = "";
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    const dataUrl = String(reader.result);
    pendingImage = {
      mimeType: file.type,
      data: dataUrl.split(",")[1] || "",
      dataUrl,
    };
    previewImg.src = dataUrl;
    imagePreview.classList.remove("hidden");
    hideStatus();
  };
  reader.readAsDataURL(file);
});

$("#removeImage").addEventListener("click", () => {
  pendingImage = null;
  imageInput.value = "";
  imagePreview.classList.add("hidden");
});

$$(".example-chip").forEach((chip) =>
  chip.addEventListener("click", () => {
    questionInput.value = chip.dataset.example;
    questionInput.focus();
  })
);

function showStatus(message, isError = false, loading = false) {
  statusBox.className = `status${isError ? " error" : ""}`;
  statusBox.innerHTML = `${loading ? '<span class="spinner"></span>' : ""}<span>${escapeHtml(message)}</span>`;
}
function hideStatus() {
  statusBox.className = "status hidden";
  statusBox.innerHTML = "";
}

$("#clearBtn").addEventListener("click", () => {
  questionInput.value = "";
  pendingImage = null;
  imageInput.value = "";
  imagePreview.classList.add("hidden");
  solutionEl.classList.add("hidden");
  solutionEl.innerHTML = "";
  currentEntry = null;
  hideStatus();
  questionInput.focus();
});

solveBtn.addEventListener("click", solve);
questionInput.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key === "Enter") solve();
});

async function solve() {
  const question = questionInput.value.trim();
  if (!question && !pendingImage) {
    showStatus("Type a question or upload a photo first 🙂", true);
    questionInput.focus();
    return;
  }

  solveBtn.disabled = true;
  solveBtn.textContent = "Solving…";
  solutionEl.classList.add("hidden");
  showStatus("Your friend is working on it — reading the question and preparing the steps…", false, true);

  try {
    const res = await fetch("/api/solve", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        question,
        image: pendingImage
          ? { mimeType: pendingImage.mimeType, data: pendingImage.data }
          : undefined,
      }),
    });
    const data = await res.json().catch(() => null);
    if (!res.ok || !data || data.error) {
      throw new Error(data?.error || "Something went wrong. Please try again.");
    }

    hideStatus();
    currentEntry = {
      id: Date.now().toString(36) + Math.random().toString(36).slice(2, 7),
      question: question || "📷 Photo question",
      solution: data,
      date: new Date().toISOString(),
    };
    renderSolution(currentEntry);
    saveToList("history", currentEntry);
  } catch (err) {
    showStatus(err.message || "Something went wrong. Please try again.", true);
  } finally {
    solveBtn.disabled = false;
    solveBtn.textContent = "Solve →";
  }
}

function renderSolution(entry) {
  const s = entry.solution;
  const bookmarked = loadList("bookmarks").some((b) => b.id === entry.id);

  const stepsHtml = (s.steps || [])
    .map(
      (step, i) => `
      <div class="step-card" style="animation-delay:${i * 0.08}s">
        <h3>${renderMath(step.title)}</h3>
        <div class="step-body">${renderMath(step.body)}</div>
        ${step.reason ? `<p class="step-reason">${renderMath(step.reason)}</p>` : ""}
      </div>`
    )
    .join("");

  const practiceHtml = (s.practice || []).length
    ? `<div class="practice-card">
         <h3>✏️ Now you try — 2 similar questions</h3>
         ${s.practice
           .map(
             (p, i) => `
           <div class="practice-item">
             <p class="practice-q"><strong>Q${i + 1}.</strong> ${renderMath(p.question)}</p>
             <button class="chip-btn show-answer" type="button">Show answer</button>
             <p class="practice-a hidden">Answer: ${renderMath(p.answer)}</p>
           </div>`
           )
           .join("")}
       </div>`
    : "";

  solutionEl.innerHTML = `
    <div class="sol-head">
      <h2>Here's the solution 👇</h2>
      <button id="bookmarkBtn" class="chip-btn" type="button">${bookmarked ? "★ Bookmarked" : "☆ Bookmark"}</button>
      <button id="copyBtn" class="chip-btn" type="button">📋 Copy</button>
    </div>
    <div class="given-grid">
      <div class="mini-card"><h3>Given</h3><div>${renderMath(s.given || "—")}</div></div>
      <div class="mini-card"><h3>To find</h3><div>${renderMath(s.toFind || "—")}</div></div>
    </div>
    ${stepsHtml}
    <div class="answer-card">
      <h3>Final answer</h3>
      <div class="answer-value">${renderMath(s.finalAnswer || "—")}</div>
    </div>
    ${practiceHtml}`;

  solutionEl.classList.remove("hidden");
  solutionEl.scrollIntoView({ behavior: "smooth", block: "start" });

  solutionEl.querySelectorAll(".show-answer").forEach((btn) =>
    btn.addEventListener("click", () => {
      const ans = btn.nextElementSibling;
      const nowHidden = ans.classList.toggle("hidden");
      btn.textContent = nowHidden ? "Show answer" : "Hide answer";
    })
  );

  $("#bookmarkBtn").addEventListener("click", (e) => {
    const list = loadList("bookmarks");
    const exists = list.some((b) => b.id === entry.id);
    if (exists) {
      storeList("bookmarks", list.filter((b) => b.id !== entry.id));
      e.currentTarget.textContent = "☆ Bookmark";
    } else {
      saveToList("bookmarks", entry);
      e.currentTarget.textContent = "★ Bookmarked";
    }
  });

  $("#copyBtn").addEventListener("click", async (e) => {
    const plain = [
      `Question: ${entry.question}`,
      `Given: ${s.given}`,
      `To find: ${s.toFind}`,
      ...(s.steps || []).map((st) => `${st.title}\n${st.body}${st.reason ? `\nWhy: ${st.reason}` : ""}`),
      `Final answer: ${s.finalAnswer}`,
    ].join("\n\n");
    try {
      await navigator.clipboard.writeText(plain);
      e.currentTarget.textContent = "✅ Copied";
      setTimeout(() => (e.currentTarget.textContent = "📋 Copy"), 1800);
    } catch {
      e.currentTarget.textContent = "Copy failed";
    }
  });
}

/* ------------------------------------------------------------------ */
/* History & bookmarks (localStorage)                                  */
/* ------------------------------------------------------------------ */
const LIST_KEYS = { history: "mathfriend-history", bookmarks: "mathfriend-bookmarks" };
const MAX_SAVED = 50;

function loadList(name) {
  try {
    const parsed = JSON.parse(localStorage.getItem(LIST_KEYS[name]) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}
function storeList(name, list) {
  try {
    localStorage.setItem(LIST_KEYS[name], JSON.stringify(list.slice(0, MAX_SAVED)));
  } catch {
    /* storage full — ignore, the app still works */
  }
}
function saveToList(name, entry) {
  const list = loadList(name).filter((e) => e.id !== entry.id);
  list.unshift(entry);
  storeList(name, list);
}

function renderSaved(name) {
  const container = name === "history" ? $("#historyList") : $("#bookmarksList");
  const list = loadList(name);
  if (!list.length) {
    container.innerHTML = `<div class="empty-note">${
      name === "history"
        ? "No solved questions yet.<br>Solve your first question in the Solver tab!"
        : "No bookmarks yet.<br>Tap ☆ Bookmark on any solution to save it here for revision."
    }</div>`;
    return;
  }
  container.innerHTML = list
    .map(
      (entry) => `
      <div class="saved-item" data-id="${escapeHtml(entry.id)}">
        <div>
          <p class="saved-q">${renderMath(entry.question)}</p>
          <p class="saved-date">${new Date(entry.date).toLocaleString()}</p>
        </div>
        <button class="chip-btn open-saved" type="button">Open</button>
        <button class="chip-btn delete-saved" type="button">Delete</button>
      </div>`
    )
    .join("");

  container.querySelectorAll(".saved-item").forEach((item) => {
    const entry = list.find((e) => e.id === item.dataset.id);
    item.querySelector(".open-saved").addEventListener("click", () => {
      currentEntry = entry;
      questionInput.value = entry.question.startsWith("📷") ? "" : entry.question;
      showView("solve");
      renderSolution(entry);
    });
    item.querySelector(".delete-saved").addEventListener("click", () => {
      storeList(name, loadList(name).filter((e) => e.id !== entry.id));
      renderSaved(name);
    });
  });
}

/* ------------------------------------------------------------------ */
/* Topics                                                              */
/* ------------------------------------------------------------------ */
const topicsGrid = $("#topicsGrid");
const topicDetail = $("#topicDetail");
const topicSearch = $("#topicSearch");

function renderTopics(filter = "") {
  const q = filter.trim().toLowerCase();
  const topics = (window.MATHFRIEND_TOPICS || []).filter(
    (t) => !q || t.name.toLowerCase().includes(q) || t.blurb.toLowerCase().includes(q)
  );
  topicsGrid.innerHTML = topics.length
    ? topics
        .map(
          (t) => `
        <button class="topic-card" type="button" data-topic="${t.id}">
          <span class="topic-icon">${t.icon}</span>
          <h3>${escapeHtml(t.name)}</h3>
          <p>${escapeHtml(t.blurb)}</p>
        </button>`
        )
        .join("")
    : `<div class="empty-note">No topic matches “${escapeHtml(filter)}”.</div>`;

  topicsGrid.querySelectorAll(".topic-card").forEach((card) =>
    card.addEventListener("click", () => openTopic(card.dataset.topic))
  );
}

function openTopic(id) {
  const t = (window.MATHFRIEND_TOPICS || []).find((x) => x.id === id);
  if (!t) return;
  topicDetail.innerHTML = `
    <div class="card">
      <div class="sol-head">
        <h2>${t.icon} ${escapeHtml(t.name)}</h2>
        <button class="chip-btn" type="button" id="closeTopic">✕ Close</button>
      </div>
      <p style="color:var(--muted);margin-top:6px">${escapeHtml(t.blurb)}</p>
      <div class="formula-list">
        ${t.formulas
          .map(
            ([name, formula]) => `
          <div class="formula-item">
            ${name ? `<span class="formula-name">${escapeHtml(name)}</span>` : ""}
            ${renderMath(formula)}
          </div>`
          )
          .join("")}
      </div>
      <div class="example-box">
        <h4>✅ Solved example</h4>
        <p><strong>Q.</strong> ${renderMath(t.example.q)}</p>
        <p style="margin-top:8px">${renderMath(t.example.a)}</p>
      </div>
    </div>`;
  topicDetail.classList.remove("hidden");
  topicDetail.scrollIntoView({ behavior: "smooth", block: "start" });
  $("#closeTopic").addEventListener("click", () => topicDetail.classList.add("hidden"));
}

topicSearch.addEventListener("input", () => renderTopics(topicSearch.value));
renderTopics();
