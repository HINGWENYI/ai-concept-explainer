# Work Card 03 — Core Behaviour (How It Works Section)

## Goal

Implement the How It Works section with three step cards explaining the ask→explain flow.

## Inputs

- `design.md` (Layout Rules, Component Style, Typography, Mobile Rules)
- `architecture.md` (Component Map: `HowItWorks.jsx`)
- `build-blueprint.md` (Work Card Plan #03)

## Files likely touched

- `src/components/HowItWorks.jsx`
- `src/App.jsx` (import and render HowItWorks)
- `src/styles/main.css` (HowItWorks styles)

## Instructions for the coding agent

1. Create `src/components/HowItWorks.jsx` with:
   - Semantic `<section aria-labelledby="how-it-works-heading">`
   - `<h2 id="how-it-works-heading">How It Works</h2>`
   - Three step cards in a vertical stack (no grid), each with:
     - Step number (1, 2, 3) — styled as large muted number
     - Step title (h3)
     - Step description (p)
   - Step content:
     1. **Ask** — "Type your science, coding, or math question in the input below."
     2. **Explain** — "Our AI breaks it down into clear steps with examples."
     3. **Understand** — "Read the answer, copy it, or ask a follow-up."
2. Import and render `<HowItWorks />` in `src/App.jsx` after `<Hero />`.
3. Add styles to `src/styles/main.css`:
   - Section padding: 64px vertical, 16px horizontal
   - H2: 28px / 1.2, weight 600, color `#1D1D1F`, margin-bottom 32px
   - Step card: padding 24px, border 1px solid `#D2D2D7`, radius 12px, background `#FFFFFF`
   - Step gap: 24px between cards
   - Step number: 48px / 1, weight 600, color `#D2D2D7`, margin-bottom 8px
   - Step title (h3): 20px / 1.3, weight 600, color `#1D1D1F`, margin-bottom 8px
   - Step description: 17px / 1.5, color `#6E6E73`
   - Mobile: H2 24px, step padding 20px, step number 40px

## What not to do

- Do not use CSS Grid or Flexbox for side-by-side layout — vertical stack only.
- Do not add icons, illustrations, or decorative elements.
- Do not animate the cards.

## Done when

- How It Works section renders below Hero with heading and 3 step cards.
- Content matches specified steps exactly.
- Typography, spacing, borders, and colors match `design.md`.
- Mobile shows vertical stack with correct reduced sizes.

## Verification steps

- [ ] Section renders below Hero
- [ ] H2 reads "How It Works"
- [ ] Three step cards present with correct titles: Ask, Explain, Understand
- [ ] Step descriptions match specified text
- [ ] Cards have white background, 1px `#D2D2D7` border, 12px radius
- [ ] Vertical stack with 24px gap
- [ ] H2 28px desktop / 24px mobile
- [ ] Step number 48px muted `#D2D2D7`
- [ ] No horizontal overflow at 320px
- [ ] No console errors
- Design check: section rhythm, card style, typography, and mobile stacking follow design.md.

## Localhost test before continuing

After this card, the learner should test:

- `npm run dev` loads and How It Works section visible below Hero
- Three cards stack vertically with correct content
- At 375px: cards full-width, padding comfortable, text readable
- No layout shift or overlap
- No console errors

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

If section fails to render or layout breaks after 2 retry attempts, stop and report the blocker.

## Status

Done � built and verified (`npm run build` passes).