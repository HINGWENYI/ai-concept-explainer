# Work Card 04 — Save or Polish (Example Questions Section)

## Goal

Implement the Example Questions section with curated sample questions and "Try" buttons that pre-fill the Ask input and scroll to the form.

## Inputs

- `design.md` (Example question buttons, Component Style, Mobile Rules)
- `architecture.md` (Component Map: `ExampleQuestions.jsx`, `data/examples.js`)
- `build-blueprint.md` (Work Card Plan #04)

## Files likely touched

- `src/data/examples.js`
- `src/components/ExampleQuestions.jsx`
- `src/App.jsx` (import, render, state lifting for pre-fill)
- `src/styles/main.css` (ExampleQuestions styles)

## Instructions for the coding agent

1. Create `src/data/examples.js` exporting an array of 6–9 objects:
   ```js
   export const examples = [
     { id: 1, question: "What is a black hole?", category: "Science", answer: "A black hole is a region of spacetime where gravity is so strong that nothing — not even light — can escape from it. It forms when a massive star collapses at the end of its life cycle. The boundary is called the event horizon. Inside, the laws of physics as we know them break down." },
     { id: 2, question: "How does a for loop work in Python?", category: "Coding", answer: "A `for` loop in Python iterates over a sequence (list, tuple, string, range). Syntax:\n\n```python\nfor item in sequence:\n    # do something with item\n```\n\nExample:\n```python\nfor i in range(3):\n    print(i)\n# prints 0, 1, 2\n```\n\nUse `break` to exit early, `continue` to skip to next iteration." },
     { id: 3, question: "What is the Pythagorean theorem?", category: "Math", answer: "In a right triangle, the square of the hypotenuse (the side opposite the right angle) equals the sum of squares of the other two sides:\n\n$$a^2 + b^2 = c^2$$\n\nWhere $c$ is the hypotenuse, $a$ and $b$ are the other sides. Use it to find a missing side length when you know the other two." },
     { id: 4, question: "What is photosynthesis?", category: "Science", answer: "Photosynthesis is how plants, algae, and some bacteria convert light energy into chemical energy. The overall equation:\n\n$$6CO_2 + 6H_2O + light \\rightarrow C_6H_{12}O_6 + 6O_2$$\n\nChlorophyll in chloroplasts captures light. The energy drives two stages: light-dependent reactions (make ATP/NADPH) and Calvin cycle (fixes CO₂ into glucose)." },
     { id: 5, question: "What is a REST API?", category: "Coding", answer: "REST (Representational State Transfer) is an architectural style for web APIs. Key principles:\n- **Resources** identified by URLs (e.g., `/users/123`)\n- **HTTP methods** map to actions: GET (read), POST (create), PUT/PATCH (update), DELETE (remove)\n- **Stateless** — each request contains all info needed\n- **JSON** typically used for request/response bodies\n- **Status codes**: 200 OK, 201 Created, 404 Not Found, 400 Bad Request" },
     { id: 6, question: "What is a derivative?", category: "Math", answer: "A derivative measures how a function changes as its input changes — the instantaneous rate of change. Notation: $f'(x)$ or $\\frac{df}{dx}$.\n\nGeometrically: slope of the tangent line at a point.\n\nBasic rules:\n- Power rule: $\\frac{d}{dx} x^n = n x^{n-1}$\n- Constant: $\\frac{d}{dx} c = 0$\n- Sum: $\\frac{d}{dx} [f(x) + g(x)] = f'(x) + g'(x)$\n\nExample: $f(x) = x^2 \\rightarrow f'(x) = 2x$" },
     { id: 7, question: "How do vaccines work?", category: "Science", answer: "Vaccines train the immune system to recognize a pathogen without causing disease. They introduce a harmless piece (protein, inactivated virus, or mRNA instructions). The immune system responds by making antibodies and memory cells. Later, if the real pathogen appears, the body mounts a faster, stronger defense." },
     { id: 8, question: "What is Big O notation?", category: "Coding", answer: "Big O describes how an algorithm's runtime or space grows as input size ($n$) increases — worst-case asymptotic complexity.\n\nCommon complexities:\n- O(1) — constant\n- O(log n) — logarithmic (binary search)\n- O(n) — linear (simple loop)\n- O(n log n) — linearithmic (merge sort)\n- O(n²) — quadratic (nested loops)\n- O(2ⁿ) — exponential (naive recursion)\n\nDrop constants and lower terms: $3n^2 + 2n + 1 \\rightarrow O(n^2)$." },
     { id: 9, question: "What is a prime number?", category: "Math", answer: "A prime number is an integer greater than 1 that has exactly two positive divisors: 1 and itself. Examples: 2, 3, 5, 7, 11, 13, 17, 19, 23. 2 is the only even prime. There are infinitely many primes (Euclid's proof). Primes are the building blocks of integers (Fundamental Theorem of Arithmetic)." }
   ];
   ```
2. Create `src/components/ExampleQuestions.jsx`:
   - Accept `onSelectExample` prop (function receiving a question string)
   - Render `<section aria-labelledby="examples-heading">`
   - `<h2 id="examples-heading">Example Questions</h2>`
   - Render buttons for each example (secondary style per design.md)
   - Button text: the question
   - On click: call `onSelectExample(question)`, then scroll to `#ask`
   - Layout: vertical stack on mobile, 2-column grid on desktop (≥640px), gap 12px
3. In `src/App.jsx`:
   - Add state `question` (string) for the Ask input
   - Pass handler to ExampleQuestions: `onSelectExample={(q) => { setQuestion(q); scrollToAsk(); }}`
   - Implement `scrollToAsk()` using `document.getElementById('ask')?.scrollIntoView({ behavior: 'smooth' })` (respect `prefers-reduced-motion`)
   - Render `<ExampleQuestions onSelectExample={...} />` after `<HowItWorks />`
4. Add styles to `src/styles/main.css`:
   - Section padding: 64px vertical, 16px horizontal
   - H2: 28px / 1.2, weight 600, color `#1D1D1F`, margin-bottom 32px
   - Buttons: secondary style (outline 1px `#D2D2D7`, `#1D1D1F` text, 10px 16px padding, 8px radius, 44px min-height)
   - Hover: background `#F5F5F7`
   - Mobile: vertical stack, full-width buttons
   - Desktop (≥640px): 2-column grid, gap 12px

## What not to do

- Do not implement the Ask form yet (Work Card 05).
- Do not add search, filter, or category UI.
- Do not add animations.

## Done when

- Example Questions section renders with heading and 6–9 buttons.
- Clicking a button pre-fills the Ask input (state updated) and scrolls to `#ask`.
- Buttons styled per design.md (secondary, responsive grid).
- No console errors.

## Verification steps

- [ ] Section renders below How It Works
- [ ] H2 reads "Example Questions"
- [ ] 6–9 buttons render with correct question texts
- [ ] Click button → `question` state updates with that question
- [ ] Click button → page scrolls to `#ask` anchor
- [ ] Buttons: outline style, 44px min-height, 8px radius
- [ ] Mobile: vertical stack, full-width
- [ ] Desktop (≥640px): 2-column grid, 12px gap
- [ ] Hover shows `#F5F5F7` background
- [ ] No console errors
- Design check: button style, grid/stack, spacing, and mobile rules follow design.md.

## Localhost test before continuing

After this card, the learner should test:

- `npm run dev` loads and Example Questions section visible
- All 6–9 buttons render with correct text
- Click first button → question appears in Ask input (when implemented) and page scrolls down
- At 375px: buttons stack vertically, full-width, readable
- At 768px: buttons in 2-column grid
- No console errors

If all tests pass, reply `continue`.
If anything fails, reply `fix` and paste the error or describe what you see.

## Stop condition

If buttons fail to update state or scroll breaks after 2 retry attempts, stop and report the blocker.

## Status

Done � built and verified (`npm run build` passes).