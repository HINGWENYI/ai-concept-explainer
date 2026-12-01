# Work Card 02 — First Visible Version (Hero Section)

## Goal

Implement the Hero section with headline, sub-headline, and primary CTA that scrolls to the Ask a Question section.

## Inputs

- `design.md` (Hero layout, typography, colors, mobile rules)
- `architecture.md` (Component Map: `Hero.jsx`)
- `build-blueprint.md` (Work Card Plan #02)

## Files likely touched

- `src/components/Hero.jsx`
- `src/App.jsx` (import and render Hero)
- `src/styles/main.css` (Hero styles)

## Instructions for the coding agent

1. Create `src/components/Hero.jsx` with:
   - Semantic `<header>` wrapper
   - `<h1>` for headline: "Understand Any Concept"
   - `<p>` for sub-headline: "Ask a science, coding, or math question. Get a clear, calm explanation — no jargon, no fluff."
   - Primary CTA button: "Ask a Question" with `href="#ask"` for smooth scroll
2. Import and render `<Hero />` at the top of `src/App.jsx` inside `<main>`.
3. Add Hero styles to `src/styles/main.css`:
   - Padding: 96px top / 64px bottom (desktop), 64px / 48px (mobile)
   - Max-width 720px, centered
   - Headline: 48px / 1.1, weight 600, letter-spacing -0.02em, color `#1D1D1F`
   - Sub-headline: 20px / 1.4, weight 400, color `#6E6E73`, margin-top 16px
   - CTA button: primary style per design.md (filled `#0066CC`, white text, 12px 24px padding, 8px radius, 44px min-height, weight 500)
   - Focus ring: `0 0 0 3px rgba(0, 102, 204, 0.4)`
   - Mobile: headline 36px, padding 64px/48px, button full-width
4. Ensure smooth scroll behavior via CSS `html { scroll-behavior: smooth; }` (respect `prefers-reduced-motion`).

## What not to do

- Do not add images, illustrations, or decorative elements.
- Do not add animations beyond smooth scroll.
- Do not implement other sections yet.

## Done when

- Hero renders at top of page with correct headline, sub-headline, and CTA.
- CTA click scrolls smoothly to `#ask` anchor (to be added in Work Card 05).
- Typography, spacing, and colors match `design.md`.
- Mobile viewport shows stacked layout, full-width button, 36px headline.

## Verification steps

- [ ] Hero component renders at top of page
- [ ] Headline reads "Understand Any Concept"
- [ ] Sub-headline matches specified text
- [ ] CTA button reads "Ask a Question"
- [ ] Clicking CTA scrolls to `#ask` (anchor exists in App.jsx as placeholder)
- [ ] Headline 48px desktop / 36px mobile
- [ ] Colors: `#1D1D1F` headline, `#6E6E73` sub-headline, `#0066CC` button
- [ ] Button ≥44px height, 8px radius, focus ring visible
- [ ] Max-width 720px centered
- [ ] No console errors
- Design check: Hero follows design.md mood, spacing, CTA style, and mobile rules.

## Localhost test before continuing

After this card, the learner should test:

- `npm run dev` loads and Hero is visible at top
- Headline, sub-headline, and button render correctly
- Button click scrolls down (to placeholder anchor)
- At 375px width: headline 36px, button full-width, no horizontal scroll
- Focus tab to button — focus ring visible
- No console errors

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

If Hero fails to render or scroll breaks after 2 retry attempts, stop and report the blocker.

## Status

Done � built and verified (`npm run build` passes).