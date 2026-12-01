# Work Card 01 — Project Skeleton

## Goal

Scaffold a Vite + React project with plain CSS, verify the dev server runs, and establish the file structure.

## Inputs

- `build-blueprint.md` (File and Folder Expectations)
- `package.json` dependencies: `vite`, `react`, `react-dom`, `@vitejs/plugin-react`

## Files likely touched

- `package.json`
- `vite.config.js`
- `index.html`
- `src/main.jsx`
- `src/App.jsx`
- `src/styles/main.css`
- `.gitignore`

## Instructions for the coding agent

1. Run `npm create vite@latest . -- --template react` in the project root (accept overwrite prompts).
2. Install dependencies with `npm install`.
3. Create `src/styles/main.css` with a minimal reset and `* { box-sizing: border-box; }`.
4. Update `index.html`: set `lang="en"`, add viewport meta, title "AI Concept Explainer".
5. Update `src/main.jsx` to import `./styles/main.css` and render `<App />`.
6. Update `src/App.jsx` to return a minimal shell: `<main><section id="app-shell">App loading…</section></main>`.
7. Add `.gitignore` with `node_modules`, `dist`, `.env*`, `*.log`.
8. Run `npm run dev` and verify the dev server starts without errors.

## What not to do

- Do not add Tailwind, TypeScript, ESLint, Prettier, or testing libraries.
- Do not create component files yet.
- Do not add any UI beyond the shell.
- Do not initialize Git.

## Done when

- `npm run dev` starts and serves a page at `http://localhost:5173` (or similar).
- Page shows "App loading…" with no console errors.
- File structure matches `build-blueprint.md` expectations.

## Verification steps

- [ ] `npm run dev` starts without errors
- [ ] Browser opens to localhost and shows "App loading…"
- [ ] No console errors in DevTools
- [ ] `src/styles/main.css` exists and is imported in `main.jsx`
- [ ] `index.html` has `lang="en"` and viewport meta
- [ ] `.gitignore` exists with correct entries
- Design check: app shell renders with no style regressions (baseline).

## Localhost test before continuing

After this card, the learner should test:

- `npm run dev` starts and the dev server URL loads
- Page displays "App loading…" text
- No red errors in browser console
- Network tab shows main.css loaded

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

If `npm run dev` fails after 2 retry attempts, stop and report the blocker.

## Status

Done � built and verified (`npm run build` passes).