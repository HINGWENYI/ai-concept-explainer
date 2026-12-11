# Science Ninja Team Gatchaman — OVA & Film Series Website

The official promotional and reference website for the *Science Ninja Team
Gatchaman* OVA and film series. Built with Vite + React + plain CSS.

The site is a static, multi-page SPA: a lightweight hash router
(`#/page#section`) switches between seven sections. All world, character,
episode, and palette content is drawn from the Master Series Bible (Volume I)
and Character Sheets (Volume II), Edition 4.0, and the Color Palette Codex.

## Sections

- `#/home` — logo, Five Wings key visual, teaser, synopsis, news, release and broadcast info, streaming and social links
- `#/about` — titles, genre and audience, synopsis, setting, themes, production history, OVA and film count
- `#/world` — story arcs, world-building, locations, factions, technology, events, timeline
- `#/characters` — nineteen dossiers by team, full daylight/Demon Form palettes, Neon Eye Codex
- `#/episodes` — OVA and movie guide with synopses, act breakdowns, and streaming links
- `#/merchandise` — artbooks, worldbuilding art guide, productions dossiers, card series, posters
- `#/info` — FAQ, contact, socials, newsletter, language, accessibility, privacy, terms, copyright

## Commands

```bash
npm install      # install dependencies
npm run dev      # local dev server (Vite)
npm run build    # production build to dist/
npm run preview  # preview the built site locally
```

On Windows PowerShell with script execution disabled, run npm through
`cmd /c "npm run build"`.

## Structure

```
public/gatchaman.svg       # favicon
src/
├── main.jsx               # React entry
├── App.jsx                # Routing, scroll, title, preferences
├── router.js              # Hash route parsing and link helpers
├── components/
│   ├── SiteChrome.jsx     # Header, footer, language, accessibility toggles
│   ├── Logo.jsx           # Five-glyph logo
│   ├── KeyVisual.jsx      # Inline SVG key visual
│   ├── TrailerPlayer.jsx  # Teaser player and summary
│   └── ui.jsx             # Shared primitives
├── pages/                 # One component per section
├── data/                  # Canon content modules
└── styles/main.css        # Design system (daylight vs. sealed-machine palettes)
```

## Accessibility

Reduce-motion and high-contrast toggles in the header persist to
`localStorage`; keyboard focus is always visible; reduced-motion settings are
honored in scroll and animation behaviour. See the Info page for the full
statement.

## Deploy

Import this repository in Vercel. `vercel.json` sets the Vite framework with
`dist` as the output directory. Routing is hash-based, so no server rewrites are
required. No environment variables or API keys are needed.

## Placeholders

Cast announcements, release dates, streaming partners, store links, and contact
addresses are publicity placeholders (marked TBA) and must be confirmed by the
distributor before a live launch.
