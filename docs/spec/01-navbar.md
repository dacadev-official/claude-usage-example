# Spec: Navigation Bar

## Objective

Build a sticky top navigation bar that remains visible as users scroll the page. It provides the primary wayfinding (anchor links to sections) and the most prominent call to action (a WhatsApp order button). On mobile it collapses into a hamburger menu.

**User:** All visitors — the navbar is the first interactive element they see and the one they return to throughout their visit.

**Success looks like:** On desktop, a slim dark bar with the logo on the left, nav links in the center, and a terracotta WhatsApp button on the right. On mobile, the links collapse into a full-screen or dropdown overlay triggered by a hamburger icon.

---

## Tech Stack

| Tool | Role |
|---|---|
| HTML5 (`<nav>`, `<ul>`, `<button>`) | Semantic structure |
| Tailwind CSS v4 | Layout and styling utilities |
| CSS custom properties | Brand colors |
| Vanilla JS (ES module in `main.js`) | Hamburger toggle, scroll-active state |

**Prerequisite:** Task `00-project-setup` must be complete.

---

## Commands

```bash
yarn dev     # Live-reload development
yarn build   # Verify production bundle
```

---

## Project Structure

```
src/
├── index.html   ← Add <nav> markup inside <header> at top of <body>
├── style.css    ← Navbar-specific styles (backdrop blur, active link indicator)
└── main.js      ← Hamburger toggle logic; scroll listener for shrink effect
```

---

## Code Style

**HTML structure:**

```html
<header class="navbar">
  <nav aria-label="Main navigation">
    <a href="/" class="navbar__logo">Estuario</a>

    <ul class="navbar__links" id="nav-links">
      <li><a href="#menu">Menu</a></li>
      <li><a href="#about">About Us</a></li>
      <li><a href="#contact">Contact</a></li>
    </ul>

    <a
      href="https://wa.me/573XXXXXXXXX?text=Hola%2C%20me%20gustaría%20hacer%20un%20pedido"
      class="navbar__cta"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order via WhatsApp"
    >
      Order on WhatsApp
    </a>

    <button
      class="navbar__hamburger"
      aria-controls="nav-links"
      aria-expanded="false"
      aria-label="Toggle navigation menu"
    >
      <span></span><span></span><span></span>
    </button>
  </nav>
</header>
```

**JS pattern (main.js):**

```js
const hamburger = document.querySelector('.navbar__hamburger')
const navLinks = document.getElementById('nav-links')

hamburger.addEventListener('click', () => {
  const isOpen = hamburger.getAttribute('aria-expanded') === 'true'
  hamburger.setAttribute('aria-expanded', String(!isOpen))
  navLinks.classList.toggle('is-open')
})
```

**Key CSS rules:**

```css
.navbar {
  position: sticky;
  top: 0;
  z-index: 50;
  background-color: var(--color-primary);
  backdrop-filter: blur(8px);
}

.navbar__logo {
  font-family: var(--font-display);
  font-size: 1.5rem;
  color: var(--text-main-dark);
  letter-spacing: 0.05em;
}

.navbar__cta {
  background-color: var(--color-secondary);
  color: var(--text-main-light);
  border-radius: 9999px;
  padding: 0.5rem 1.25rem;
  font-weight: 600;
  transition: opacity 0.2s ease;
}

.navbar__cta:hover { opacity: 0.85; }
```

---

## Testing Strategy

Manual visual verification only:

1. On desktop (≥ 1024px): logo left, links centered, WhatsApp CTA right. No hamburger visible.
2. On mobile (< 640px): only logo and hamburger visible. Tapping hamburger shows nav links.
3. Scrolling past the viewport keeps the bar visible at the top (sticky works).
4. Tapping any anchor link closes the mobile menu and scrolls to the section.
5. WhatsApp CTA link opens `wa.me` in a new tab/WhatsApp.
6. Tab key navigates through all links; focus outlines are visible.

---

## Boundaries

- **Always:** Use `aria-expanded` on the hamburger button to reflect open/closed state.
- **Always:** The WhatsApp `href` uses `https://wa.me/` format (not `tel:` or direct URLs).
- **Always:** `target="_blank"` links include `rel="noopener noreferrer"`.
- **Always:** The phone number placeholder (`573XXXXXXXXX`) is documented with a comment — the real number will be provided by the client (see `docs/design.md` Open Questions).
- **Ask first:** Any change to the navigation items (add/remove links) requires design review.
- **Never:** Use `position: fixed` instead of `position: sticky` — sticky avoids layout shifts.
- **Never:** Hide nav links with `display: none` without toggling visibility via the JS class — screen readers need the links.

---

## Success Criteria

- [ ] `<nav>` is inside a `<header>` at the top of `<body>` in `index.html`.
- [ ] Logo text "Estuario" uses `var(--font-display)` and links to `#` (home).
- [ ] Three anchor links: `#menu`, `#about`, `#contact`.
- [ ] WhatsApp CTA button is visible on all screen sizes (collapses into mobile menu but still accessible).
- [ ] Hamburger button appears only on mobile (hidden on ≥ 1024px via Tailwind `lg:hidden`).
- [ ] Tapping hamburger toggles the mobile menu open/closed.
- [ ] Navbar stays visible when scrolling (position sticky confirmed in browser).
- [ ] Color: background `#2D4A43`, logo and links `#F9F6F0`, CTA background `#D3A286`.
- [ ] Keyboard navigation works: all links reachable via Tab.

---

## Open Questions

- [ ] **Phone number:** The WhatsApp CTA needs the real business number. Placeholder `573XXXXXXXXX` is used until the client provides it (from `docs/design.md` Open Questions).
- [ ] **Logo:** Text "Estuario" is used. If the client provides a logo SVG/PNG, replace the text node — no code change needed to the nav structure.
