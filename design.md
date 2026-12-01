# Design Direction

## Design Inspiration URL

Apple-like premium minimal (fallback choice)

## What We Borrow

- Clean, generous spacing and visual hierarchy
- Restrained color palette (blues and greys)
- Notepad-style layout with clear content blocks
- Calm, premium feel with subtle sci-fi undertones
- Minimal visual noise, focus on content readability

## What We Do Not Copy

- Apple branding, logos, or product imagery
- Exact SF Pro font (use system font stack)
- Marketing copy or product claims
- Any proprietary iconography
- Exact spacing tokens or component specs

## Visual Mood

Calm, premium minimal with a subtle sci-fi edge. Blues and greys dominate. Ample white space. Content feels trustworthy and focused — like a high-quality technical notebook or research interface. No vibrancy, no decorative flourishes.

## Layout Rules

- Single-column vertical rhythm on all screens
- Max content width: 720px, centered
- Section spacing: 64px between major sections (Hero, How It Works, Example Questions, Ask a Question, Footnotes)
- Internal section padding: 24px vertical, 16px horizontal
- Hero gets 96px top padding on desktop, 64px on mobile
- All sections stack naturally — no grids, no sidebars

## Color / Contrast Rules

- **Background:** `#FAFAFA` (off-white, warm paper feel)
- **Surface:** `#FFFFFF` (pure white for cards/answer panel)
- **Primary text:** `#1D1D1F` (near-black, high contrast)
- **Secondary text:** `#6E6E73` (muted grey)
- **Primary accent:** `#0066CC` (deep blue for links, primary button, focus rings)
- **Accent hover:** `#0052A3`
- **Border/divider:** `#D2D2D7` (subtle grey)
- **Success/copy feedback:** `#30A14E` (green, used sparingly)
- **Error:** `#BF0014` (red, used sparingly)
- **Focus ring:** `0 0 0 3px rgba(0, 102, 204, 0.4)`
- All text meets WCAG AA contrast (4.5:1 minimum)

## Typography Feel

System font stack for performance and familiarity:
```css
font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
```

- **Hero headline:** 48px / 1.1 line-height, weight 600, letter-spacing -0.02em
- **Hero sub-headline:** 20px / 1.4, weight 400, color secondary
- **Section headings (H2):** 28px / 1.2, weight 600
- **Body copy:** 17px / 1.5, weight 400
- **Button/label text:** 17px / 1.2, weight 500
- **Small/muted:** 15px / 1.4, weight 400, color secondary
- **Code/monospace:** 15px / 1.5, `ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`

## Component Style

**Buttons**
- Primary: filled, `#0066CC` background, white text, 12px 24px padding, 8px radius, weight 500
- Primary hover: `#0052A3`
- Primary:focus: focus ring
- Secondary (example buttons): outline, 1px solid `#D2D2D7`, `#1D1D1F` text, 10px 16px padding, 8px radius
- Secondary hover: background `#F5F5F7`
- Min height: 44px (touch target)
- Full-width on mobile (< 480px)

**Input (Ask Question textarea)**
- Full-width, min-height 120px
- Border: 1px solid `#D2D2D7`, radius 12px
- Padding: 16px
- Font: inherit, 17px
- Placeholder color: `#6E6E73`
- Focus: border `#0066CC`, focus ring
- Disabled: opacity 0.5, cursor not-allowed

**Answer panel (mock response)**
- White surface, 1px border `#D2D2D7`, radius 12px
- Padding: 24px
- Top label: "Example response" in 13px uppercase, weight 500, color secondary, letter-spacing 0.05em
- Content: 17px / 1.6, supports markdown-style rendering (code blocks, lists, headings)
- Copy button: secondary style, aligned top-right

**Example question buttons**
- Secondary button style
- Arranged in vertical stack (mobile) or 2-column grid (desktop ≥ 640px)
- Gap: 12px

**Divider**
- 1px solid `#D2D2D7`, full width, 32px vertical margin

## Mobile Rules

- Viewport: `<meta name="viewport" content="width=device-width, initial-scale=1">`
- All sections stack vertically in source order
- Hero headline: 36px on mobile
- Section headings: 24px on mobile
- Body: 17px (unchanged)
- Input: 100% width, 16px font size (prevents iOS zoom on focus)
- Buttons: full-width on < 480px, 44px min height
- Example buttons: vertical stack, full-width
- Padding: 16px horizontal on all sections
- No horizontal scroll anywhere
- Touch targets: all interactive elements ≥ 44×44px

## Accessibility Basics

- Semantic HTML: `<header>`, `<main>`, `<section>`, `<footer>`, `<form>`, `<button>`, `<label>`
- Heading hierarchy: h1 (Hero) → h2 (sections) → h3 (if needed)
- Focus visible: custom focus ring on all interactive elements
- Color not sole indicator: icons + text for states
- ARIA: `aria-live="polite"` on answer panel for mock response announcement
- Labels: explicit `<label for>` on textarea
- Alt text: none needed (no images in v1)
- Reduced motion: respect `prefers-reduced-motion` for smooth scroll
- Language: `lang="en"` on `<html>`

## Anti-Slop Rules

- No fake logos, brand marks, or product names
- No fake testimonials or user avatars
- No fake stats, metrics, or "trusted by" claims
- No "lorem ipsum" — all text is real, meaningful content
- One clear primary action: "Ask a Question" (scroll + submit)
- Readable on phone width: 320px minimum, tested
- Mock responses clearly labelled "Example response"
- No placeholder images or decorative illustrations
- No animation for animation's sake — only smooth scroll and subtle hover/focus transitions
- No cookie banners, newsletter popups, or dark patterns

## Design Verification Checklist

- [ ] Hero headline readable at 320px width
- [ ] All sections stack vertically on mobile
- [ ] Input full-width, 16px font, no iOS zoom
- [ ] Buttons ≥ 44px height, full-width on < 480px
- [ ] Color contrast passes WCAG AA (4.5:1)
- [ ] Focus ring visible on all interactive elements
- [ ] Heading hierarchy correct (h1 → h2 → h3)
- [ ] Answer panel labelled "Example response"
- [ ] Smooth scroll works for "Ask a Question" anchor
- [ ] Example buttons pre-fill input and scroll to form
- [ ] Copy button copies answer text
- [ ] No horizontal overflow at any viewport
- [ ] `prefers-reduced-motion` respected