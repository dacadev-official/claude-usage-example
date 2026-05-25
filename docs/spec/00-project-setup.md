# Spec: Project Setup

## Objective

Prepare the development environment so that every subsequent section spec can be implemented without configuration work. This task installs Tailwind CSS v4, wires it into Vite, defines the brand token system (CSS custom properties), loads the typography pair from Google Fonts, and produces a base `index.html` with semantic placeholder sections.

**User:** The developer who will implement all following specs. This task has no visible output for end users — it is pure foundation.

**Success looks like:** Running `yarn dev` opens a page in the browser with the correct background color, the correct fonts rendered, and named `<section>` placeholders for every page section.

---

## Tech Stack

| Tool | Version | Role |
|---|---|---|
| Node.js | 22 (`.nvmrc`) | Runtime |
| Yarn | latest | Package manager |
| Vite | ^8.0 (already installed) | Dev server + bundler |
| Tailwind CSS | v4 | Utility-first CSS |
| `@tailwindcss/vite` | v4 | Vite plugin for Tailwind v4 |
| Google Fonts | CDN | Typography (no install needed) |

---

## Commands

```bash
# Switch to correct Node version
nvm use

# Install new dependency
yarn add -D tailwindcss @tailwindcss/vite

# Start dev server
yarn dev

# Production build
yarn build

# Preview production build
yarn preview
```

---

## Project Structure

```
beakery-page/
├── src/
│   ├── index.html      ← Base HTML scaffold (all section skeletons live here)
│   ├── style.css       ← @import "tailwindcss"; + CSS custom properties + global styles
│   └── main.js         ← Empty for now; imported by index.html
├── vite.config.js      ← NEW: register @tailwindcss/vite plugin
├── package.json        ← Updated: add tailwindcss + @tailwindcss/vite
└── docs/
    └── design.md       ← Reference for all color and typography decisions
```

---

## Code Style

**CSS custom properties** — all brand tokens live in `:root` in `style.css`. Tailwind utilities are used for layout and spacing; CSS variables are used for brand-specific colors.

```css
/* src/style.css */
@import "tailwindcss";

:root {
  /* Brand */
  --color-primary: #2D4A43;
  --color-secondary: #D3A286;

  /* Text */
  --text-main-light: #1A2421;
  --text-muted-light: #5C6B66;
  --text-main-dark: #F9F6F0;
  --text-muted-dark: #B2C0BB;

  /* Backgrounds */
  --bg-app: #FAFAF7;
  --bg-surface: #FFFFFF;
  --border-subtle: #E2E8E6;

  /* Typography */
  --font-display: 'Cormorant Garamond', Georgia, serif;
  --font-body: 'DM Sans', system-ui, sans-serif;
}

body {
  font-family: var(--font-body);
  background-color: var(--bg-app);
  color: var(--text-main-light);
}
```

**HTML sections** — each section has a unique `id` matching its name, used for scroll-anchor navigation.

```html
<section id="hero"><!-- Task 02 --></section>
<section id="about"><!-- Task 03 --></section>
<section id="menu"><!-- Task 04 --></section>
<section id="values"><!-- Task 05 --></section>
<section id="contact"><!-- Task 06 --></section>
```

**vite.config.js** pattern:

```js
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [tailwindcss()],
})
```

---

## Testing Strategy

No automated tests for this task. Verification is manual and visual:

1. `yarn dev` must start without errors in the terminal.
2. Opening `http://localhost:5173` must show the correct background color (`#FAFAF7`).
3. Inspecting the page in DevTools must show `Cormorant Garamond` loaded for `--font-display`.
4. `yarn build` must complete without errors, producing a `dist/` folder.

---

## Boundaries

- **Always:** Use `@import "tailwindcss"` (Tailwind v4 syntax) — do NOT use `@tailwind base/components/utilities` (v3 syntax).
- **Always:** Define all brand tokens as CSS custom properties in `:root`, not hardcoded hex values in utility classes.
- **Always:** Use `vite.config.js` at the project root (not inside `src/`).
- **Ask first:** If Tailwind v4 is not yet compatible with the installed Vite version, discuss before downgrading either package.
- **Never:** Add a `tailwind.config.js` file — Tailwind v4 does not use one.
- **Never:** Install a CSS framework other than Tailwind.
- **Never:** Commit `node_modules/` or `dist/`.

---

## Success Criteria

- [ ] `yarn add -D tailwindcss @tailwindcss/vite` completes without peer-dependency errors.
- [ ] `vite.config.js` exists at project root with `@tailwindcss/vite` plugin registered.
- [ ] `src/style.css` contains `@import "tailwindcss"` as its first line.
- [ ] All 9 CSS custom properties (brand tokens) are defined in `:root`.
- [ ] Google Fonts `<link>` for `Cormorant Garamond` (display) and `DM Sans` (body) is present in `index.html` `<head>`.
- [ ] `src/index.html` contains `<nav>`, and sections for `#hero`, `#about`, `#menu`, `#values`, `#contact`, plus a `<footer>` — each empty with a comment.
- [ ] `yarn dev` starts without errors and the page background is visually `#FAFAF7`.
- [ ] `yarn build` completes without errors.

---

## Open Questions

- None. All configuration decisions are deterministic from the design doc and Tailwind v4 docs.
