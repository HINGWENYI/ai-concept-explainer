# AI Concept Explainer

A single-page web app where anyone can ask a science, coding, or math question
and get a clear, calm explanation. Built with Vite + React + plain CSS, with a
serverless function that calls the DeepSeek API.

Answers come from a live AI model when the API is reachable. If the model is
not configured or unavailable, the app falls back to pre-written example
answers, which are clearly labelled "Example response".

## Stack

- Vite + React 18 + plain CSS (no Tailwind, no TypeScript)
- `api/explain.js` — Vercel Function that proxies DeepSeek (`deepseek-chat`)
- The API key stays server-side only, in a Vercel environment variable

## Commands

```bash
npm install     # install dependencies
npm run dev     # full-stack local dev via `vercel dev` (runs /api functions)
npm run dev:vite # Vite only (no /api; answers fall back to mock data)
npm run build   # production build to dist/
npm run preview # preview the built static site locally
```

Because the frontend calls `/api/explain`, use `npm run dev` (`vercel dev`) for
end-to-end local testing. `npm run dev:vite` serves the UI but the API route is
absent, so every answer uses the mock fallback.

## Environment variable

| Name | Where | Description |
|---|---|---|
| `DEEPSEEK_API_KEY` | Vercel (Production + Preview) | DeepSeek API key. Never commit it. |

For local `vercel dev`, pull it with `vercel env pull .env.local` (the file is
gitignored).

## Structure

```
api/
└── explain.js            # Serverless proxy to DeepSeek (key stays server-side)
src/
├── main.jsx              # React entry
├── App.jsx               # Page composition + state + API call
├── components/
│   ├── Hero.jsx
│   ├── HowItWorks.jsx
│   ├── ExampleQuestions.jsx
│   ├── AskQuestion.jsx
│   └── Footnotes.jsx
├── data/
│   └── examples.js       # Offline mock questions + answers
└── styles/
    └── main.css          # All styles (mobile-first)
```

## Deploy

Import the repo in Vercel (it auto-detects `vercel.json`), add the
`DEEPSEEK_API_KEY` environment variable, and deploy. No other configuration is
required.
