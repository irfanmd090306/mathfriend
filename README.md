# 🧮 MathFriend

**A maths problem solver that explains like a friend.**

Type, paste, or upload a photo of any maths question and get a clear step-by-step
explanation — what is given, what to find, every step with its formula **and the
reason behind it**, a highlighted final answer, and 2 similar practice questions
to try yourself.

> 📸 _Screenshot placeholder: add a screenshot of the solver here after deploying
> (e.g. `docs/screenshot.png`) and reference it with `![MathFriend](docs/screenshot.png)`._

## ✨ Features

- **Solve any maths question** — type it, paste it, or upload a photo (the AI reads the question from the image)
- **Friend-style explanations** — Given → To find → step-by-step working with a "💡 Why" reason for every step → highlighted final answer
- **Beautiful maths rendering** with [KaTeX](https://katex.org/)
- **2 practice questions** after every solution, answers hidden until you tap
- **17 topics** with key formulas + a solved example each: Algebra, Trigonometry, Limits & Continuity, Differentiation, Integration, Matrices & Determinants, Vectors, Complex Numbers, Probability, Statistics, Estimation, Hypothesis Testing, Differential Equations, Laplace Transforms, Numerical Methods, Coordinate Geometry, Permutations & Combinations — full B.Tech engineering mathematics
- **History & bookmarks** saved in your browser (no account needed)
- **Dark theme** by default with a light-theme toggle, fully mobile responsive
- Friendly error messages and a built-in rate limit to protect the free API quota

## 🛠️ Tech stack

| Layer | Choice |
|---|---|
| Server | Node.js + Express (no build step) |
| Frontend | Plain HTML / CSS / JavaScript |
| Maths rendering | KaTeX (CDN) |
| AI | Google Gemini API (free tier), called from the server only |
| Storage | Browser `localStorage` (history & bookmarks) |

The Gemini API key lives **only** in a server environment variable — it is never
sent to the browser or committed to this repo.

## 🚀 Run locally

```bash
git clone https://github.com/irfanmd090306/mathfriend.git
cd mathfriend
npm install
cp .env.example .env   # then put your Gemini API key in .env
npm start
```

Open <http://localhost:3000>. (Node.js 18 or newer required.)

> Without a `GEMINI_API_KEY` the site still loads and the Topics section works;
> the solver shows a clear "not configured" message.

## 🌐 Deploy free (GitHub + Vercel, no card) — get a public link

### Step 1 — Get a free Gemini API key

1. Go to [Google AI Studio](https://aistudio.google.com/apikey) and sign in with your Google account.
2. Click **Create API key** and copy the key.
3. Keep it private — never paste it in chat, code, or GitHub. It goes only into Vercel's environment settings (Step 3).

### Step 2 — Put the code on GitHub

1. On [github.com](https://github.com), click **New repository**, name it `mathfriend`, keep it **Public**, and create it (don't add a README — this project already has one).
2. Upload the project files: on the repo page choose **Add file → Upload files**, drag in everything from this project folder **except** `node_modules` and `.env`, then **Commit changes**.
   _(Or with git: `git init && git add . && git commit -m "MathFriend" && git branch -M main && git remote add origin https://github.com/irfanmd090306/mathfriend.git && git push -u origin main`)_

### Step 3 — Deploy on Vercel (free Hobby plan, no credit card)

1. Sign up at [vercel.com](https://vercel.com) with GitHub and choose the **Hobby** (free) plan.
2. Click **Add New → Project** and import your `mathfriend` GitHub repository. Leave the framework preset as **Other** and the build settings at their defaults (`vercel.json` in this repo routes requests to the Express app in `api/index.js`).
3. Before deploying, open **Environment Variables** and add:
   - `GEMINI_API_KEY` = your key from Step 1
   - `GEMINI_MODEL` = `gemini-2.5-flash` (optional)
4. Click **Deploy** and wait for the first deploy (about a minute).

### Step 4 — Share your link 🎉

Vercel gives you a public URL like `https://mathfriend.vercel.app` — anyone
with the link can open it and solve questions. Add it to your LinkedIn post,
portfolio, and resume!

> ℹ️ **Free-tier note:** Vercel's Hobby plan is free for personal,
> non-commercial projects and needs no credit card. The solver runs as a
> serverless function, so there is no long sleep/wake-up wait.

> Render also works with this repo (`render.yaml` is included), but Render
> may ask for a payment card for verification even on its free plan.

## ⚙️ Environment variables

| Variable | Required | Default | Purpose |
|---|---|---|---|
| `GEMINI_API_KEY` | ✅ Yes | — | Google Gemini API key (free from AI Studio) |
| `GEMINI_MODEL` | No | `gemini-2.5-flash` | Gemini model to use |
| `PORT` | No | `3000` | Port to listen on (Render sets this automatically) |

## 📁 Project structure

```
mathfriend/
├── server.js          # Express server + /api/solve (Gemini REST call)
├── public/
│   ├── index.html     # App shell (Solver / Topics / History / Bookmarks)
│   ├── styles.css     # Dark indigo/violet UI + light theme
│   ├── app.js         # Frontend logic, KaTeX rendering, localStorage
│   └── topics.js      # 17 topics: formulas + solved examples
├── render.yaml        # One-click Render deploy config
├── .env.example       # Environment variable template
└── package.json
```

## 👤 Author

**Mohammad Irfan** — B.Tech AI & ML student, frontend developer.
GitHub: [github.com/irfanmd090306](https://github.com/irfanmd090306)

## 📄 License

MIT — free to use and learn from. Explanations are AI-generated; always
cross-check important answers.
