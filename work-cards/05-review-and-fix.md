# Work Card 05 — Review and Fix (Ask Question Form)

## Goal

Implement the Ask a Question form with textarea, submit handler, mock answer panel, and copy-to-clipboard button.

## Inputs

- `design.md` (Input, Answer panel, Buttons, Component Style, Mobile Rules, Accessibility)
- `architecture.md` (Component Map: `AskQuestion.jsx`, state model)
- `build-blueprint.md` (Work Card Plan #05)

## Files likely touched

- `src/components/AskQuestion.jsx`
- `src/App.jsx` (import, render, state management, answer lookup)
- `src/styles/main.css` (AskQuestion styles)
- `src/data/examples.js` (reuse mock answers)

## Instructions for the coding agent

1. Create `src/components/AskQuestion.jsx` with:
   - `<section id="ask" aria-labelledby="ask-heading">`
   - `<h2 id="ask-heading">Ask a Question</h2>`
   - `<form onSubmit={handleSubmit}>` with:
     - `<label htmlFor="question-input">Your question</label>`
     - `<textarea id="question-input" value={question} onChange={e => setQuestion(e.target.value)} placeholder="e.g., What is a black hole?" rows={6} required disabled={isLoading} />`
     - `<div className="form-actions">`
       - `<button type="submit" disabled={!question.trim() || isLoading}>{isLoading ? 'Explaining…' : 'Get Explanation'}</button>`
       - (optional) Clear button if question exists
     - `</div>`
   - `</form>`
   - Answer panel (conditional render when `answer`):
     - `<div className="answer-panel" aria-live="polite">`
     - `<span className="answer-label">Example response</span>`
     - `<button className="copy-btn" onClick={handleCopy} aria-label="Copy answer">{copied ? 'Copied!' : 'Copy'}</button>`
     - `<div className="answer-content">{renderAnswer(answer)}</div>`
     - `</div>`
2. In `src/App.jsx`:
   - State: `question`, `answer`, `isLoading`, `copied`
   - `handleSubmit`: preventDefault, set `isLoading=true`, simulate 800ms delay, find matching example answer (by exact question match) or use generic fallback, set `answer`, set `isLoading=false`
   - `handleCopy`: `navigator.clipboard.writeText(answer)`, set `copied=true`, timeout 2000ms reset
   - `renderAnswer`: simple markdown-like parser for code blocks (```), inline code (`), bold (**), lists (-), headings (#) — convert to React elements
   - Pass `question`, `setQuestion`, `answer`, `isLoading`, `copied`, `handleSubmit`, `handleCopy` to `<AskQuestion />`
   - Ensure `#ask` ID on section for scroll anchor
3. Add styles to `src/styles/main.css`:
   - Section padding: 64px vertical, 16px horizontal
   - H2: 28px / 1.2, weight 600, color `#1D1D1F`, margin-bottom 24px
   - Label: 15px / 1.4, weight 500, color `#1D1D1F`, margin-bottom 8px, display block
   - Textarea: full-width, min-height 120px, padding 16px, border 1px `#D2D2D7`, radius 12px, font inherit 17px, resize vertical
   - Textarea focus: border `#0066CC`, focus ring `0 0 0 3px rgba(0,102,204,0.4)`
   - Textarea disabled: opacity 0.5, cursor not-allowed
   - Form actions: gap 12px, flex wrap
   - Submit button: primary style (filled `#0066CC`, white, 12px 24px, 8px radius, 44px min-height, weight 500)
   - Submit disabled: opacity 0.5, cursor not-allowed
   - Answer panel: margin-top 32px, padding 24px, border 1px `#D2D2D7`, radius 12px, background `#FFFFFF`
   - Answer label: 13px uppercase, weight 500, color `#6E6E73`, letter-spacing 0.05em, display block, margin-bottom 12px
   - Copy button: secondary style, float right or flex-end, 10px 16px padding
   - Answer content: 17px / 1.6, color `#1D1D1F`, render parsed markdown
   - Code blocks: background `#F5F5F7`, padding 16px, radius 8px, font monospace 15px, overflow-x auto
   - Inline code: background `#F5F5F7`, padding 2px 6px, radius 4px, font monospace
   - Mobile: textarea 16px font (no iOS zoom), buttons full-width stacked, answer panel padding 20px

## What not to do

- Do not add real API calls — mock only.
- Do not add conversation history or localStorage (Later scope).
- Do not add markdown library — simple parser only.
- Do not add animations beyond button states.

## Done when

- Form renders with label, textarea, submit button.
- Typing updates `question` state.
- Submit shows loading state, then displays answer panel with "Example response" label.
- Answer content renders with basic markdown (code blocks, inline code, bold, lists).
- Copy button copies answer text, shows "Copied!" feedback.
- All styles match `design.md` (colors, spacing, typography, mobile).
- Accessibility: label linked, aria-live on answer, focus rings, color contrast.

## Verification steps

- [ ] Form renders with correct heading and label
- [ ] Textarea accepts input, updates state
- [ ] Submit disabled when empty or loading
- [ ] Submit click → loading state → answer appears after ~800ms
- [ ] Answer panel shows "Example response" label
- [ ] Mock answer renders with markdown (code blocks, bold, lists)
- [ ] Copy button copies full answer text to clipboard
- [ ] Copy button shows "Copied!" for 2s then reverts
- [ ] Textarea: 120px min-height, 16px font, focus ring
- [ ] Buttons: 44px min-height, primary/secondary styles
- [ ] Mobile: textarea 16px, buttons full-width stacked
- [ ] No console errors
- Design check: input style, answer panel, button styles, markdown rendering, mobile rules, and accessibility follow design.md.

## Localhost test before continuing

After this card, the learner should test:

- `npm run dev` loads and Ask Question section visible
- Type a question → submit → loading → answer appears
- Try an example question from Work Card 04 → pre-fills → submit → answer appears
- Answer shows formatted code blocks, bold, lists correctly
- Click Copy → paste elsewhere → answer text pasted
- At 375px: textarea full-width, buttons stacked full-width, answer readable
- Tab through form → focus rings visible on textarea, buttons, copy
- No console errors

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

If form submission, answer rendering, or copy fails after 2 retry attempts, stop and report the blocker.

## Status

Done � built and verified (`npm run build` passes).