# Spec: Value Propositions Strip

## Objective

Communicate Estuario's key service benefits at a glance in a compact, visually impactful horizontal band. This strip reinforces trust — telling the visitor: free delivery is available, the food is always fresh, payment is secure, and loyal customers earn rewards. It sits between the menu and the contact sections as a confidence-building transition.

**User:** A visitor who is now interested in ordering and needs one final push of reassurance before reaching out.

**Success looks like:** A full-width dark band with 4 icon + bold label + subtitle items arranged in a row on desktop, or a 2×2 grid on mobile. Clear, legible, no clutter.

---

## Tech Stack

| Tool | Role |
|---|---|
| HTML5 (`<section>`, `<ul>`, `<li>`) | Semantic structure |
| Tailwind CSS v4 | Grid/flex layout, responsive columns |
| CSS custom properties | Brand colors |
| Unicode or inline SVG icons | Visual icons per item |

**Prerequisite:** Tasks `00` through `04` must be complete.

---

## Commands

```bash
yarn dev    # Verify 4-column layout on desktop, 2x2 on mobile
yarn build  # Confirm no build errors
```

---

## Project Structure

```
src/
├── index.html   ← Value strip HTML inside <section id="values">
└── style.css    ← Value strip layout and item styles
```

---

## Code Style

**HTML structure:**

```html
<section id="values" class="values-strip" aria-label="Why order from Estuario">
  <ul class="values-strip__list">
    <li class="values-strip__item">
      <span class="values-strip__icon" aria-hidden="true">🛵</span>
      <div class="values-strip__text">
        <strong class="values-strip__label">Free Delivery</strong>
        <span class="values-strip__caption">On orders above $50,000</span>
      </div>
    </li>
    <li class="values-strip__item">
      <span class="values-strip__icon" aria-hidden="true">⏱️</span>
      <div class="values-strip__text">
        <strong class="values-strip__label">Fresh & Fast</strong>
        <span class="values-strip__caption">Prepared with care daily</span>
      </div>
    </li>
    <li class="values-strip__item">
      <span class="values-strip__icon" aria-hidden="true">🔒</span>
      <div class="values-strip__text">
        <strong class="values-strip__label">Secure Payment</strong>
        <span class="values-strip__caption">Coming soon — safe & easy</span>
      </div>
    </li>
    <li class="values-strip__item">
      <span class="values-strip__icon" aria-hidden="true">⭐</span>
      <div class="values-strip__text">
        <strong class="values-strip__label">Special Offers</strong>
        <span class="values-strip__caption">For our regular customers</span>
      </div>
    </li>
  </ul>
</section>
```

**Key CSS:**

```css
.values-strip {
  background-color: var(--text-main-light);   /* Deep Charcoal — darkest section */
  padding: 3rem 1.5rem;
}

.values-strip__list {
  list-style: none;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 2rem 1.5rem;
  max-width: 960px;
  margin: 0 auto;
}

@media (min-width: 1024px) {
  .values-strip__list {
    grid-template-columns: repeat(4, 1fr);
    gap: 0;
  }
}

.values-strip__item {
  display: flex;
  align-items: flex-start;
  gap: 1rem;
}

@media (min-width: 1024px) {
  .values-strip__item {
    justify-content: center;
    border-right: 1px solid rgba(226, 232, 230, 0.15);
    padding: 0 2rem;
  }
  .values-strip__item:last-child {
    border-right: none;
  }
}

.values-strip__icon {
  font-size: 1.5rem;
  flex-shrink: 0;
  margin-top: 0.125rem;
}

.values-strip__label {
  display: block;
  font-size: 0.9375rem;
  font-weight: 700;
  color: var(--text-main-dark);
  margin-bottom: 0.25rem;
}

.values-strip__caption {
  font-size: 0.8125rem;
  color: var(--text-muted-dark);
  line-height: 1.4;
}
```

---

## Testing Strategy

1. **Mobile (< 640px):** 4 items arranged in a 2×2 grid. No overflow, no horizontal scroll.
2. **Desktop (≥ 1024px):** 4 items in a single horizontal row, separated by subtle vertical dividers.
3. **Icons:** Each item has a distinct icon, visible against the dark background.
4. **Typography:** Labels are bold and cream-white; captions are smaller and muted.
5. **Accessibility:** Section has `aria-label`. Icons have `aria-hidden="true"`.
6. **Contrast:** Text on dark background must meet WCAG AA (≥ 4.5:1 ratio for body text).

---

## Boundaries

- **Always:** Icons are `aria-hidden="true"` — they are decorative; the text conveys the meaning.
- **Always:** The section uses a semantic `<ul>/<li>` list — not `<div>` soup.
- **Always:** Background is `var(--text-main-light)` (`#1A2421`) — the darkest color in the palette, making it a strong visual anchor between the two lighter sections around it.
- **Ask first:** Any change to the 4 value proposition items (copy, icons, number of items) needs client review.
- **Never:** Use JavaScript for this section — it is purely static HTML and CSS.
- **Never:** Hardcode colors as hex values in HTML — use CSS custom properties.

---

## Success Criteria

- [ ] `<section id="values">` exists in `index.html`.
- [ ] Section background is `#1A2421` (Deep Charcoal — darkest in the palette).
- [ ] Exactly 4 value proposition items are present.
- [ ] Each item has: an icon, a bold label, and a caption line.
- [ ] On mobile (< 640px): items are in a 2×2 grid.
- [ ] On desktop (≥ 1024px): items are in a single 4-column row with vertical dividers.
- [ ] Label text color is `#F9F6F0` (Off-White Cream).
- [ ] Caption text color is `#B2C0BB` (Soft Mint).
- [ ] Icons have `aria-hidden="true"`.
- [ ] No JavaScript used — pure HTML and CSS.

---

## Open Questions

- [ ] **Delivery threshold:** Placeholder is "On orders above $50,000 COP". Client to confirm the actual delivery minimum (or whether delivery is offered at all — see `docs/design.md` Open Questions).
- [ ] **Secure Payment caption:** Placeholder says "Coming soon". If payment via WhatsApp is already considered secure by the client, this copy should be adjusted.
