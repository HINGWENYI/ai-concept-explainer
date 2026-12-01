# AI Concept Explainer

A single-page web app where anyone can ask a science, coding, or math question
and get a clear, calm explanation. Built with Vite + React + plain CSS. No
backend, no login, no database, no live API — all answers are pre-written mock
responses, clearly labelled "Example response".

## Commands

```bash
npm install     # install dependencies
npm run dev     # start dev server (http://localhost:5173)
npm run build   # production build to dist/
npm run preview # preview the production build locally
```

## Structure

```
src/
├── main.jsx              # React entry
├── App.jsx               # Page composition + state
├── components/
│   ├── Hero.jsx
│   ├── HowItWorks.jsx
│   ├── ExampleQuestions.jsx
│   ├── AskQuestion.jsx
│   └── Footnotes.jsx
├── data/
│   └── examples.js       # Mock questions + answers
└── styles/
    └── main.css          # All styles (mobile-first)
```

## Deploy

Build with `npm run build` and deploy the `dist/` folder as a static site
(e.g. Vercel). No environment variables or secrets are required.
