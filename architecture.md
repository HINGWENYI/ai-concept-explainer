# Architecture

## Build Shape

Content-led site

## Stack Decision

- Vite
- React
- Plain CSS (no Tailwind)
- No backend, no auth, no database, no live API
- Static deployment to Vercel via GitHub

## Structure Overview

Single-page layout with five vertical sections:
1. **Hero** — headline, sub-headline, primary CTA (scroll to Ask a Question)
2. **How It Works** — 3-step explanation of the ask→explain flow
3. **Example Questions** — curated sample questions with "Try" buttons
4. **Ask a Question** — input form with submit, copy-to-clipboard, and example pre-fill
5. **Footnotes** — disclaimer, mock notice, links

## Component Map

- `Hero` — static content + scroll anchor link
- `HowItWorks` — 3 static step cards
- `ExampleQuestions` — list of example question buttons
- `AskQuestion` — controlled form with textarea, submit handler, copy button, pre-fill from examples
- `Footnotes` — static disclaimer text

## Data / State Model

No persistent data. React state only:
- `question: string` — current textarea value
- `answer: string | null` — mock response to display
- `isLoading: boolean` — simulated loading state
- `copied: boolean` — toast feedback for copy action

## Storage Logic

None required. No `localStorage`, no backend.

## User Flow

1. Visitor lands on Hero → reads headline → clicks "Ask a Question" (smooth scroll)
2. Visitor reads How It Works → understands the flow
3. Visitor clicks an Example Question button → input pre-fills → clicks Submit
4. Mock answer appears below form → visitor reads → clicks Copy to copy answer
5. Visitor can ask another question or scroll back to examples

## File Expectations

```
src/
├── main.jsx              # React entry
├── App.jsx               # Page composition
├── components/
│   ├── Hero.jsx
│   ├── HowItWorks.jsx
│   ├── ExampleQuestions.jsx
│   ├── AskQuestion.jsx
│   └── Footnotes.jsx
├── data/
│   └── examples.js       # Static example questions + mock answers
├── styles/
│   └── main.css          # Global + component styles
└── index.html            # Vite entry HTML
```

## Constraints

- Single HTML page, no routing
- No external API calls in v1
- Mock answers only, clearly labelled "Example response"
- Mobile-first: sections stack vertically, input full-width, min 44px touch targets
- No build-time secrets or env vars
- Accessible: semantic HTML, focus states, color contrast, ARIA labels where needed

## Technical Non-Goals

- No React Router
- No state management library
- No testing framework in v1
- No CI/CD pipeline in v1 (manual Vercel deploy)
- No TypeScript (plain JS/JSX)
- No Tailwind, no CSS-in-JS

## Verification Notes

- `npm run dev` serves locally
- `npm run build` produces `dist/` with static assets
- Deploy `dist/` to Vercel → live URL works
- Mobile viewport: sections stack, input 100% width, buttons ≥44px
- Example buttons pre-fill textarea and scroll to form
- Copy button copies mock answer to clipboard
- No console errors