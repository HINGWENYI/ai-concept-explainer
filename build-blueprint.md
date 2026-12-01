# Build Blueprint

## Source Files

- `project-brief.md` — project identity, user, scope, build shape, success target
- `architecture.md` — stack, structure, components, data/state, user flow, constraints
- `design.md` — inspiration, visual mood, layout, color, typography, components, mobile, accessibility, anti-slop

## Project Identity

**Project Name:** AI Concept Explainer
**Codename:** AI Concept Explainer
**One-Sentence Concept:** An AI-powered web explainer that delivers frontier-level intelligence for understanding science, coding, and math concepts with fast, clear answers for the general public.
**Target User:** General public — students, curious learners, professionals needing quick concept clarification.
**User Goal:** Understand science, coding, and math concepts through clear, AI-generated explanations that make complex topics accessible.

## Build Shape

Content-led site — the main value is reading and understanding explanations; no data persistence, login, or backend required.
**Shape Confirmation:** Confirmed by learner: "Yes"

## Version-One Promise

A working web page where a visitor can ask a science/coding/math question and receive a clear, understandable explanation.

## Scope Lock

### Now

- Single-page web interface for asking questions
- AI-powered explanations for science, coding, math
- Clean, readable presentation of answers
- Responsive layout, mobile-friendly
- No backend, no login, no database

### Later

- Conversation history (localStorage only)
- Topic categorization
- Example question library
- Dark mode

### Never

- Mobile app (native)
- User accounts / authentication
- Payments / subscriptions
- Backend database
- Live API keys in client
- Multi-user sync

## Architecture Summary

**Stack:** Vite + React + plain CSS (no Tailwind, no TypeScript)
**Structure:** Single-page, five vertical sections (Hero, How It Works, Example Questions, Ask a Question, Footnotes)
**Components:** Hero, HowItWorks, ExampleQuestions, AskQuestion, Footnotes
**State:** React-only (`question`, `answer`, `isLoading`, `copied`) — no persistence
**Storage:** None required
**User Flow:** Land → scroll to Ask → (optional) click example → submit → read mock answer → copy → repeat
**File Structure:**
```
src/
├── main.jsx
├── App.jsx
├── components/
│   ├── Hero.jsx
│   ├── HowItWorks.jsx
│   ├── ExampleQuestions.jsx
│   ├── AskQuestion.jsx
│   └── Footnotes.jsx
├── data/
│   └── examples.js
├── styles/
│   └── main.css
└── index.html
```

**Constraints:** No routing, no state library, no testing framework, no CI/CD, no secrets, no live API calls, accessible by default.

## Data / State / Storage Rules

- No `localStorage`, no backend, no database
- React state only for UI interactions
- Mock answers stored in `src/data/examples.js`
- All data is static and read-only

## Design Direction Summary

**Inspiration:** Apple-like premium minimal (fallback) — calm, generous spacing, restrained blues/greys, notepad-style layout
**Borrow:** Clean visual hierarchy, ample white space, restrained color palette, calm premium feel, subtle sci-fi undertone, focus on content readability
**Do Not Copy:** Apple branding/logos, SF Pro font (use system stack), marketing copy, proprietary icons, exact spacing tokens
**Visual Mood:** Calm, premium minimal with subtle sci-fi edge. Blues and greys on warm off-white. No vibrancy.
**Layout:** Single-column, max-width 720px, 64px section rhythm, mobile-first stacking
**Color:** Background `#FAFAFA`, Surface `#FFFFFF`, Primary text `#1D1D1F`, Secondary `#6E6E73`, Accent `#0066CC`, Border `#D2D2D7`
**Typography:** System font stack, Hero 48px/36px mobile, Section H2 28px/24px, Body 17px, Buttons 17px weight 500
**Components:** Filled primary buttons, outline secondary buttons, 44px min touch targets, full-width on mobile, textarea with 120px min-height, answer panel with "Example response" label
**Mobile:** Vertical stack, 16px horizontal padding, 16px font on inputs (no iOS zoom), 44px touch targets, no horizontal scroll
**Accessibility:** Semantic HTML, heading hierarchy, focus rings, ARIA live on answer panel, reduced motion respect, explicit labels
**Anti-Slop:** No fake logos/testimonials/stats, no lorem ipsum, one clear primary action, readable at 320px, mock responses labelled, no dark patterns

## Implementation Rules

1. **Framework:** Vite + React 18 (plain JS/JSX, no TypeScript)
2. **Styling:** Single `src/styles/main.css` — no CSS-in-JS, no Tailwind, no CSS modules
3. **State:** `useState` only — no Context, Redux, Zustand
4. **Mock Data:** `src/data/examples.js` exports array of `{ question, answer, category }` objects
5. **Answer Rendering:** Simple markdown-like parser for code blocks (```), inline code (`), bold (**), lists (-), headings (#)
6. **No External Calls:** Zero `fetch`, `axios`, or API calls in v1
7. **No Secrets:** No `.env`, no API keys, no tokens in code
8. **Accessibility First:** Semantic HTML, focus styles, contrast, ARIA where needed
9. **Mobile First:** Write CSS mobile-first, enhance at ≥640px and ≥1024px
10. **Build Output:** `npm run build` → `dist/` static assets for Vercel
11. **Guardrails:** Content-led site rules apply — no auth, no database, no backend, no multi-user, no payments

## File and Folder Expectations

```
project-root/
├── index.html                 # Vite entry, lang="en", viewport meta
├── package.json               # vite, react, react-dom, @vitejs/plugin-react
├── vite.config.js             # basic config
├── src/
│   ├── main.jsx               # ReactDOM.createRoot, <App />
│   ├── App.jsx                # Page composition, state management
│   ├── components/
│   │   ├── Hero.jsx
│   │   ├── HowItWorks.jsx
│   │   ├── ExampleQuestions.jsx
│   │   ├── AskQuestion.jsx
│   │   └── Footnotes.jsx
│   ├── data/
│   │   └── examples.js        # 6-9 mock examples (science, coding, math)
│   └── styles/
│       └── main.css           # All styles, mobile-first
├── public/
│   └── (empty — no assets in v1)
├── dist/                      # Build output (gitignored)
├── .gitignore
├── README.md                  # Project overview, dev/build/deploy commands
├── project-brief.md
├── architecture.md
├── design.md
├── build-blueprint.md
├── build-status.md
└── work-cards/
    ├── 00-setup-gate.md
    ├── 01-scaffold-project.md
    ├── 02-hero-section.md
    ├── 03-how-it-works.md
    ├── 04-example-questions.md
    ├── 05-ask-question-form.md
    ├── 06-footnotes.md
    ├── 07-styles-polish.md
    └── 08-build-deploy.md
```

## Work Card Plan

| # | Work Card | Scope | Verification |
|---|-----------|-------|--------------|
| 01 | Scaffold Project | `npm create vite@latest . -- --template react`, install deps, add CSS file, verify `npm run dev` | Dev server loads, no errors |
| 02 | Hero Section | Implement `Hero.jsx` with headline, sub-headline, scroll anchor to #ask | Renders, scroll works, mobile headline 36px |
| 03 | How It Works | Implement `HowItWorks.jsx` with 3 step cards | Renders, 3 steps visible, mobile stack |
| 04 | Example Questions | Implement `ExampleQuestions.jsx` + `examples.js` data, pre-fill + scroll on click | Buttons render, click pre-fills textarea, scrolls to form |
| 05 | Ask Question Form | Implement `AskQuestion.jsx` with textarea, submit, loading, answer panel, copy button | Form works, mock answer appears, copy copies text, loading state shows |
| 06 | Footnotes | Implement `Footnotes.jsx` with disclaimer, mock notice, links | Renders, links work |
| 07 | Styles Polish | Complete `main.css` per design.md — colors, spacing, typography, responsive, focus, accessibility | All design verification checklist items pass |
| 08 | Build & Deploy | `npm run build`, verify `dist/`, deploy to Vercel, confirm live URL | Live URL works, mobile test passes, proof target met |

## Review Mirror

After each work card, the coding agent must:
1. Run the verification steps listed in the work card
2. Update `build-status.md` with completed card and any blockers
3. Stop and wait for learner check before proceeding

## Proof Ladder

1. **Local Dev:** `npm run dev` → page loads, all interactions work
2. **Local Build:** `npm run build` → `dist/` created, no errors
3. **Static Preview:** `npx serve dist` or `vite preview` → production build works
4. **Vercel Deploy:** Push to GitHub → Vercel auto-deploys → live URL
5. **Proof Target:** Live URL shows working question → explanation flow for ≥1 science, ≥1 coding, ≥1 math example

## 60-Second Explanation Template

> "This is **AI Concept Explainer** — a single-page web tool where anyone can ask a science, coding, or math question and get a clear, calm explanation. It's built with Vite + React + plain CSS, no backend, no login, no database. Mock answers demonstrate the flow. Deployed to Vercel as a static site. The design borrows Apple-like minimal spacing and a blue/grey palette but uses system fonts and no Apple branding. Mobile-first, accessible, no slop."

## Guardrails for the Coding Agent

- Read `build-status.md`, `build-blueprint.md`, and the current work card before editing
- Implement only the current work card — do not jump ahead
- Stop after verification steps pass
- Update `build-status.md` after each work card
- Do not add backend, auth, database, API, or live calls unless blueprint explicitly allows (it does not)
- Do not add secrets, keys, or `.env` files
- Do not invent claims, testimonials, logos, fake stats, or real numbers
- Apply content-led site guardrails: no login, no payments, no database, no backend, no multi-user
- If a legacy file uses `Build Mode`, treat it as `Build Shape` without stopping
- Follow `design.md` exactly — colors, spacing, typography, component styles, mobile rules, accessibility
- No "lorem ipsum" — all text real and meaningful
- One clear primary action throughout: Ask a Question
- Readable on 320px width
- Mock responses clearly labelled "Example response"