# Teja Aravind Siddartha Mekala — Portfolio

Personal developer portfolio built with **React 18**, **Vite**, and **Tailwind CSS**. Features a particle canvas hero, typed-role animation, scroll-reveal sections, and cross-section skill ↔ domain linking.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React 18 |
| Bundler | Vite 5 |
| Styling | Tailwind CSS 3 |
| Fonts | Space Grotesk · JetBrains Mono (Google Fonts) |
| Animations | Custom hooks + Intersection Observer API |

---

## Project Structure

```
portfolio/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx               # App entry point
    ├── index.css              # Tailwind directives + font import
    ├── Portfolio.jsx          # Root component — state + layout
    │
    ├── data/
    │   └── data.js            # All content (PILLARS, PROJECTS, STATS, etc.)
    │
    ├── hooks/
    │   ├── useActiveSection.js  # Tracks which section is in view for nav highlight
    │   ├── useCountUp.js        # Animates a number from 0 → target on scroll-in
    │   ├── useReveal.js         # Fade + slide-up on scroll-in
    │   └── useTypedText.js      # Types/deletes through an array of strings
    │
    └── components/
        ├── Reveal.jsx           # Wrapper component using useReveal
        ├── ParticleCanvas.jsx   # Animated WebGL-free particle network (canvas 2D)
        ├── StatCard.jsx         # Animated count-up stat card
        ├── Nav.jsx              # Fixed nav with active-section underline + mobile menu
        ├── Hero.jsx             # Full-viewport hero with particles + typed role
        ├── About.jsx            # Bio + stat cards
        ├── Domains.jsx          # Four domain pillar cards + live demo gallery
        ├── Projects.jsx         # Featured project cards with ASCII architecture diagrams
        ├── Skills.jsx           # Skill pills — hover/click glows the matching domain card
        ├── Experience.jsx       # Timeline of internships with domain colour dots
        ├── Contact.jsx          # CTA section with email, phone, GitHub
        └── Footer.jsx
```

---

## Getting Started

**Prerequisites:** Node.js 18+

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Build for production
npm run build

# 4. Preview the production build locally
npm run preview
```

The dev server runs at `http://localhost:5173` by default.

---

## Features

**Particle canvas** — 70 mint-green particles (30 on mobile) connected by proximity lines, drawn on a `<canvas>` element. Respects `prefers-reduced-motion`.

**Typed role animation** — cycles through "Full-Stack Engineer", "Agentic AI Builder", "Problem Solver" with configurable type/delete speeds. Also respects `prefers-reduced-motion`.

**Scroll-reveal** — every card and section fades up into view via `IntersectionObserver`. Zero dependencies.

**Skill ↔ domain linking** — hovering a skill pill in the Skills section glows the matching domain pillar card in the Domains section. Clicking scrolls to Domains and triggers the glow.

**Active nav** — the navbar underlines the section currently occupying the viewport.

**Responsive** — mobile menu at `< 768px`; gallery scrolls horizontally on small screens; all font sizes use `clamp()`.

---

## Customisation

All content lives in one place: **`src/data/data.js`**. To update the portfolio:

- `ROLES` — strings for the typed animation
- `PILLARS` — domain cards (icon, title, tags, link)
- `GALLERY` — live demo links
- `PROJECTS` — featured project cards (diagram, bullets, GitHub link)
- `SKILL_GROUPS` — skill pills grouped by category, each mapped to a domain
- `EXPERIENCE` — timeline entries
- `STATS` — count-up numbers in the About section
- `NAV_ITEMS` — controls both the nav links and active-section detection order

To change colours, update the hex values used directly in the component `className` strings (e.g. `#00E5A8` for mint, `#FF6B35` for ember). The `blink` keyframe for the cursor is registered in `tailwind.config.js`.

---

## Deployment

The build output is a standard static site (`dist/`) compatible with any static host.

**Vercel (recommended)**
```bash
npm i -g vercel
vercel
```

**Netlify**
```bash
npm run build
# drag-and-drop the dist/ folder at netlify.com/drop
```

**GitHub Pages**
```bash
npm run build
# push dist/ to the gh-pages branch, or use the vite-plugin-gh-pages plugin
```

---

## License

MIT — free to fork, adapt, and deploy as your own.