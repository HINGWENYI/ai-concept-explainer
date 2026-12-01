# Work Card 06 — GitHub + Vercel Proof (Footnotes & Deploy)

## Goal

Implement the Footnotes section, complete global styles, build the production bundle, deploy to Vercel, and verify the live URL meets the proof target.

## Inputs

- `design.md` (Footnotes, global styles, verification checklist)
- `architecture.md` (Component Map: `Footnotes.jsx`)
- `build-blueprint.md` (Work Card Plan #06, Proof Ladder)

## Files likely touched

- `src/components/Footnotes.jsx`
- `src/App.jsx` (import and render Footnotes)
- `src/styles/main.css` (Footnotes styles, global polish)
- `package.json` (add build script if missing)
- `README.md` (project overview, commands)

## Instructions for the coding agent

1. Create `src/components/Footnotes.jsx`:
   - `<footer role="contentinfo">`
   - `<hr className="divider" />` (styled per design.md)
   - Content:
     - `<p><strong>Disclaimer:</strong> Answers are simulated examples for demonstration. No live AI model is connected in this version.</p>`
     - `<p>Built for learning purposes. No data is collected or stored.</p>`
     - `<p><a href="https://github.com" target="_blank" rel="noopener">View source on GitHub</a> · <a href="#top">Back to top</a></p>`
   - Styles: small text (15px), color `#6E6E73`, links `#0066CC`
2. Import and render `<Footnotes />` at bottom of `src/App.jsx`.
3. Complete `src/styles/main.css` with any missing global styles:
   - `html { scroll-behavior: smooth; }` with `@media (prefers-reduced-motion: reduce) { html { scroll-behavior: auto; } }`
   - `body { font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif; background: #FAFAFA; color: #1D1D1F; line-height: 1.5; margin: 0; }`
   - `main { max-width: 720px; margin: 0 auto; padding: 0 16px; }`
   - `h1, h2, h3 { line-height: 1.2; color: #1D1D1F; margin: 0 0 0.5em; }`
   - `a { color: #0066CC; text-decoration: none; }`
   - `a:hover { text-decoration: underline; }`
   - `button { font-family: inherit; cursor: pointer; border: none; background: none; }`
   - `button:disabled { cursor: not-allowed; }`
   - Focus styles: `:focus-visible { outline: none; box-shadow: 0 0 0 3px rgba(0,102,204,0.4); border-radius: 8px; }`
   - Divider: `border: none; border-top: 1px solid #D2D2D7; margin: 32px 0;`
   - Footer: `padding: 32px 0; text-align: center;`
   - Answer content markdown styles (code, pre, strong, ul, li, h3)
4. Ensure `package.json` has:
   ```json
   "scripts": {
     "dev": "vite",
     "build": "vite build",
     "preview": "vite preview"
   }
   ```
5. Run `npm run build` — verify `dist/` created with `index.html`, `assets/` (JS, CSS).
6. Run `npm run preview` — verify production build works locally.
7. Create `README.md` with:
   - Project title and one-sentence description
   - `npm run dev` — start dev server
   - `npm run build` — production build to `dist/`
   - `npm run preview` — preview production build
   - Deploy: push to GitHub → connect to Vercel
8. Push to GitHub (learner does this step manually).
9. Connect repository to Vercel (learner does this step manually).
10. Verify live Vercel URL.

## What not to do

- Do not add analytics, tracking, or third-party scripts.
- Do not modify build config beyond defaults.
- Do not add environment variables or secrets.

## Done when

- Footnotes renders with disclaimer, no-data notice, and links.
- Global styles complete — all design.md verification checklist items pass.
- `npm run build` succeeds with no errors.
- `npm run preview` serves production build correctly.
- Live Vercel URL loads and works.
- Proof target met: live URL shows working question → explanation flow for ≥1 science, ≥1 coding, ≥1 math example.

## Verification steps

- [ ] Footnotes section renders at bottom
- [ ] Disclaimer text present and readable
- [ ] "No data collected" notice present
- [ ] GitHub link opens in new tab (noopener)
- [ ] "Back to top" scrolls to top
- [ ] `npm run build` completes without errors
- [ ] `dist/` contains `index.html` and `assets/*.js`, `assets/*.css`
- [ ] `npm run preview` loads production build
- [ ] Live Vercel URL loads
- [ ] Live URL: Hero → How It Works → Example Questions → Ask Question flow works
- [ ] Live URL: Example button pre-fills and scrolls
- [ ] Live URL: Submit shows mock answer with "Example response" label
- [ ] Live URL: Copy button works
- [ ] Live URL: Mobile layout correct (375px test)
- [ ] Live URL: No console errors
- Design check: all design.md verification checklist items pass on live URL.

## Localhost test before continuing

After this card, the learner should test:

- `npm run build` succeeds
- `npm run preview` → production build works locally
- Push to GitHub → Vercel deploys → live URL works
- Live URL: test all three example categories (science, coding, math)
- Live URL: mobile viewport (Chrome DevTools device toolbar) — no horizontal scroll, buttons touch-friendly
- Live URL: focus navigation works, focus rings visible
- Live URL: no console errors

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

If build fails, preview fails, or Vercel deploy fails after 2 retry attempts, stop and report the blocker.

## Status

Local prep Done (Footnotes, styles, vercel.json, git init + commit). Remote push/Vercel deploy pending credentials.