# Spec: Animations & Polish

## Objective

Layer purposeful motion and micro-interactions onto the completed static page. Animations should feel editorial and confident — not decorative for its own sake. Every animation must serve a purpose: guide attention, confirm an interaction, or make the page feel alive and premium. This is the final task and should be applied only after all sections (Tasks 01–07) are fully complete and visually correct.

**User:** All visitors — they should feel the page is high quality and responsive, even if they do not consciously notice the animations.

**Success looks like:** Sections fade in gracefully as the user scrolls down. The hero headline and subtext appear in a staggered sequence on page load. Product cards lift gently on hover. Buttons respond to hover with smooth color or opacity transitions. The WhatsApp order button has a subtle pulse that draws the eye without being intrusive.

---

## Tech Stack

| Tool | Role |
|---|---|
| CSS `@keyframes` | Fade-in, pulse, stagger animations |
| CSS `transition` | Button and card hover states |
| `IntersectionObserver` API | Trigger scroll-reveal animations when sections enter viewport |
| Vanilla JS (ES module in `main.js`) | Attach scroll observer; set hero stagger classes |

**Prerequisite:** Tasks `00` through `07` must be complete. All sections must be present in the DOM.

---

## Commands

```bash
yarn dev    # Inspect animations in browser — test on mobile and desktop
yarn build  # Confirm no build errors or dead CSS
```

---

## Project Structure

```
src/
├── style.css   ← @keyframes definitions, .is-visible class, transition utilities
└── main.js     ← IntersectionObserver setup, hero stagger trigger
```

No changes to `index.html` other than adding `data-reveal` attributes to section containers (one attribute, no structural change).

---

## Code Style

### 1. Scroll-Reveal (fade in on scroll)

**HTML change:** Add `data-reveal` to each major section/content block:

```html
<section id="about" class="about" data-reveal>
<div class="menu__header" data-reveal>
<ul class="menu__cards" data-reveal>
<!-- etc. -->
```

**CSS:**

```css
[data-reveal] {
  opacity: 0;
  transform: translateY(24px);
  transition: opacity 0.6s ease, transform 0.6s ease;
}

[data-reveal].is-visible {
  opacity: 1;
  transform: translateY(0);
}
```

**JS (main.js):**

```js
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible')
        revealObserver.unobserve(entry.target)  // fire once, then stop watching
      }
    })
  },
  { threshold: 0.15 }
)

document.querySelectorAll('[data-reveal]').forEach((el) => {
  revealObserver.observe(el)
})
```

---

### 2. Hero Stagger Load Animation

The hero headline, subtext, and buttons appear in sequence on first load, not all at once.

**CSS:**

```css
@keyframes fadeSlideUp {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.hero__eyebrow  { animation: fadeSlideUp 0.6s ease both; animation-delay: 0.1s; }
.hero__headline { animation: fadeSlideUp 0.7s ease both; animation-delay: 0.25s; }
.hero__subtext  { animation: fadeSlideUp 0.6s ease both; animation-delay: 0.45s; }
.hero__actions  { animation: fadeSlideUp 0.6s ease both; animation-delay: 0.6s; }
.hero__badges   { animation: fadeSlideUp 0.5s ease both; animation-delay: 0.75s; }
.hero__image    { animation: fadeSlideUp 0.8s ease both; animation-delay: 0.3s; }
```

These are CSS-only — no JS needed for the hero stagger.

---

### 3. WhatsApp Button Pulse

A subtle radial pulse on the WhatsApp CTA button in the Contact section draws gentle attention.

**CSS:**

```css
@keyframes waPulse {
  0%, 100% { box-shadow: 0 4px 16px rgba(37, 211, 102, 0.3); }
  50%       { box-shadow: 0 4px 32px rgba(37, 211, 102, 0.55); }
}

.btn--whatsapp {
  animation: waPulse 2.5s ease-in-out infinite;
}
```

---

### 4. Card Hover Lift (desktop only)

Already defined in Task 04 spec, but included here for completeness — confirm it uses `@media (hover: hover)` guard:

```css
@media (hover: hover) {
  .product-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.25);
  }
}
```

---

### 5. Button Hover Transitions

All buttons must use `transition` for color/opacity changes — no instant flips:

```css
.btn--primary,
.btn--ghost,
.btn--whatsapp,
.navbar__cta,
.product-card__order {
  transition: opacity 0.2s ease, transform 0.2s ease, background-color 0.2s ease;
}
```

---

### 6. Reduced Motion Respect

All animations must be disabled for users who have set their OS preference to reduce motion:

```css
@media (prefers-reduced-motion: reduce) {
  [data-reveal] {
    opacity: 1;
    transform: none;
    transition: none;
  }

  .hero__eyebrow,
  .hero__headline,
  .hero__subtext,
  .hero__actions,
  .hero__badges,
  .hero__image {
    animation: none;
  }

  .btn--whatsapp {
    animation: none;
  }
}
```

---

## Testing Strategy

1. **Scroll-reveal:** Scroll down from the top. Each `[data-reveal]` element should fade and slide up into view as it enters the viewport. After appearing, it stays visible (not re-triggered on scroll-up).
2. **Hero stagger:** Hard-refresh the page. The eyebrow, headline, subtext, and buttons should appear in sequence over ~0.8s. The image should fade in slightly delayed from the text.
3. **WhatsApp pulse:** The green button in the Contact section should have a continuous soft glow pulse.
4. **Card hover:** On desktop, hovering a product card lifts it 4px. No hover effect fires on touch devices.
5. **Button transitions:** Hovering any button shows a smooth transition — no instant color snap.
6. **Reduced motion:** In OS accessibility settings, toggle "Reduce Motion" on. All animations should stop. Page must remain fully usable.
7. **No jank:** Open DevTools Performance tab. Scroll the page. No layout (reflow) should occur during animations — only `opacity` and `transform` are animated (these are GPU-accelerated).

---

## Boundaries

- **Always:** Only animate `opacity` and `transform` — never animate `height`, `width`, `top`, `left`, or `margin` (those trigger layout recalculation and cause jank).
- **Always:** `IntersectionObserver` calls `unobserve()` after an element becomes visible — animations fire once, not every time the element scrolls into view.
- **Always:** Include `@media (prefers-reduced-motion: reduce)` overrides for all animations.
- **Always:** Card hover uses `@media (hover: hover)` to prevent sticky hover states on touch screens.
- **Ask first:** Adding new animation types (parallax, text scramble, etc.) that are not listed in this spec requires design review — they may conflict with the "editorial and confident" aesthetic.
- **Never:** Use JavaScript `setTimeout` chains to sequence animations — use CSS `animation-delay` instead.
- **Never:** Animate properties that cause layout recalculation (`display`, `height`, positional properties other than `transform`).
- **Never:** Auto-play any video or audio (not in scope, but reinforcing no unexpected motion).

---

## Success Criteria

- [ ] `data-reveal` attribute added to each major section content block (minimum: About, Menu header, Menu cards, Values strip, Contact header, Footer grid).
- [ ] `[data-reveal]` elements start invisible (`opacity: 0`) and transition to visible when scrolled into view.
- [ ] `IntersectionObserver` is initialized in `main.js` with `threshold: 0.15`.
- [ ] Each revealed element is unobserved after becoming visible (one-shot trigger).
- [ ] Hero elements (eyebrow, headline, subtext, actions, badges, image) animate in with staggered delays on page load using CSS-only `animation-delay`.
- [ ] WhatsApp button has a continuous, gentle pulse animation.
- [ ] Product card hover lift works on desktop but not on touch devices.
- [ ] All `transition` values on interactive elements use `ease` timing and ≤ 0.3s duration.
- [ ] `@media (prefers-reduced-motion: reduce)` block disables all animations and transitions defined in this task.
- [ ] No layout/reflow in DevTools Performance trace during scroll animations.

---

## Open Questions

- None. All animation decisions are derived from the design document's "Motion & Interaction" section (`docs/design.md` §6.5). No client input required for this task.
