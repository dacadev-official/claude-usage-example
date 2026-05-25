# Spec: Popular Picks (Menu Section)

## Objective

Showcase Estuario's signature products in a visually rich, swipeable card format. Each card shows a product photo, name, description, price in COP, and a direct WhatsApp order button. This is the highest-conversion section of the page — it must be easy to browse on a phone and make ordering feel effortless.

**User:** A visitor who has scrolled past the hero and about sections and is now ready to look at what to order.

**Success looks like:** A dark-toned section with a script-style eyebrow label and large serif heading. Below it, a horizontally scrollable row of warm product cards. On desktop, left/right arrow buttons allow navigation. Each card has a product image, name, short description, price, and a small WhatsApp cart icon that pre-fills a WhatsApp message with the product name. A "View Full Menu" link at the bottom points to the Instagram page.

---

## Tech Stack

| Tool | Role |
|---|---|
| HTML5 (`<section>`, `<ul>`, `<li>`, `<a>`) | Semantic structure |
| Tailwind CSS v4 | Card layout, scroll container, snap behavior |
| CSS `scroll-snap` + `overflow-x: auto` | Swipeable card row |
| Vanilla JS (ES module in `main.js`) | Desktop scroll arrow buttons |
| CSS custom properties | Brand colors |

**Prerequisite:** Tasks `00` through `03` must be complete.

---

## Commands

```bash
yarn dev    # Test swipe on mobile, arrow buttons on desktop
yarn build  # Confirm no build errors
```

---

## Project Structure

```
src/
├── index.html          ← Menu HTML inside <section id="menu">
├── style.css           ← Card styles, scroll container, snap points
├── main.js             ← Arrow button scroll logic
└── assets/
    ├── product-torta-chocolate.webp
    ├── product-cafe-latte.webp
    ├── product-torta-zanahoria.webp
    └── product-sandwich.webp
```

---

## Code Style

**Product data** — defined as a JS array at the top of `main.js` so cards can be rendered programmatically or replaced when the client provides final data.

```js
// src/main.js
const products = [
  {
    name: 'Torta de Chocolate',
    description: 'Moist chocolate sponge with a rich ganache filling and fresh berries.',
    price: '$35,000',
    image: '/assets/product-torta-chocolate.webp',
    imageAlt: 'Slice of Estuario chocolate torta on a white plate',
  },
  {
    name: 'Café Latte',
    description: 'Smooth espresso with perfectly steamed whole milk and latte art.',
    price: '$8,000',
    image: '/assets/product-cafe-latte.webp',
    imageAlt: 'Estuario latte with heart latte art',
  },
  {
    name: 'Torta de Zanahoria',
    description: 'Classic carrot cake with cream cheese frosting and walnut crumble.',
    price: '$30,000',
    image: '/assets/product-torta-zanahoria.webp',
    imageAlt: 'Slice of Estuario carrot torta on a dark plate',
  },
  {
    name: 'Sándwich Artesanal',
    description: 'Freshly baked bread with premium deli fillings and house-made sauces.',
    price: '$15,000',
    image: '/assets/product-sandwich.webp',
    imageAlt: 'Estuario artisan sandwich cut in half',
  },
]
```

**HTML structure:**

```html
<section id="menu" class="menu">
  <div class="menu__header">
    <p class="section-eyebrow">Our Signature</p>
    <h2 class="menu__headline">Popular Picks</h2>
  </div>

  <div class="menu__scroll-wrapper">
    <button class="menu__arrow menu__arrow--prev" aria-label="Scroll left">‹</button>

    <ul class="menu__cards" id="menu-cards">
      <!-- Rendered by JS from products array, or static HTML for no-JS fallback -->
      <li class="product-card">
        <div class="product-card__image-wrap">
          <img src="..." alt="..." loading="lazy" width="300" height="300" />
        </div>
        <div class="product-card__body">
          <h3 class="product-card__name">Torta de Chocolate</h3>
          <p class="product-card__desc">Moist chocolate sponge…</p>
          <div class="product-card__footer">
            <span class="product-card__price">$35,000</span>
            <a
              href="https://wa.me/573XXXXXXXXX?text=Hola%2C%20me%20gustar%C3%ADa%20pedir%20una%20Torta%20de%20Chocolate"
              class="product-card__order"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Order Torta de Chocolate via WhatsApp"
            >
              🛒
            </a>
          </div>
        </div>
      </li>
    </ul>

    <button class="menu__arrow menu__arrow--next" aria-label="Scroll right">›</button>
  </div>

  <a
    href="https://www.instagram.com/estuario_reposteria"
    class="btn btn--outline menu__view-all"
    target="_blank"
    rel="noopener noreferrer"
  >
    View Full Menu →
  </a>
</section>
```

**Key CSS:**

```css
.menu {
  background-color: var(--color-primary);
  padding: 5rem 0 4rem;
  color: var(--text-main-dark);
}

.menu__header {
  text-align: center;
  padding: 0 1.5rem;
  margin-bottom: 2.5rem;
}

.menu__headline {
  font-family: var(--font-display);
  font-size: clamp(2rem, 5vw, 3.25rem);
  color: var(--text-main-dark);
}

.menu__cards {
  display: flex;
  gap: 1.25rem;
  overflow-x: auto;
  scroll-snap-type: x mandatory;
  -webkit-overflow-scrolling: touch;
  scrollbar-width: none;         /* Firefox */
  padding: 0.5rem 1.5rem 1.5rem;
  list-style: none;
}

.menu__cards::-webkit-scrollbar { display: none; }  /* Chrome/Safari */

.product-card {
  flex: 0 0 260px;
  scroll-snap-align: start;
  background-color: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(226, 232, 230, 0.15);
  border-radius: 1rem;
  overflow: hidden;
  transition: transform 0.2s ease, box-shadow 0.2s ease;
}

@media (hover: hover) {
  .product-card:hover {
    transform: translateY(-4px);
    box-shadow: 0 12px 32px rgba(0, 0, 0, 0.25);
  }
}

.product-card__image-wrap img {
  width: 100%;
  height: 200px;
  object-fit: cover;
}

.product-card__body { padding: 1rem; }

.product-card__name {
  font-family: var(--font-display);
  font-size: 1.125rem;
  color: var(--text-main-dark);
  margin-bottom: 0.375rem;
}

.product-card__desc {
  font-size: 0.8125rem;
  color: var(--text-muted-dark);
  line-height: 1.5;
  margin-bottom: 0.75rem;
}

.product-card__footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.product-card__price {
  font-weight: 700;
  font-size: 1rem;
  color: var(--color-secondary);
}

.product-card__order {
  background-color: var(--color-secondary);
  border-radius: 9999px;
  width: 2.25rem;
  height: 2.25rem;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  transition: opacity 0.2s ease;
}

.product-card__order:hover { opacity: 0.85; }

.menu__arrow {
  display: none;
}

@media (min-width: 1024px) {
  .menu__arrow {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 2.5rem;
    height: 2.5rem;
    border-radius: 50%;
    border: 1.5px solid var(--border-subtle);
    background: transparent;
    color: var(--text-main-dark);
    font-size: 1.5rem;
    cursor: pointer;
    flex-shrink: 0;
  }
}

.menu__view-all {
  display: block;
  width: fit-content;
  margin: 2rem auto 0;
  border: 1.5px solid var(--border-subtle);
  color: var(--text-main-dark);
  padding: 0.75rem 2rem;
  border-radius: 9999px;
  transition: background-color 0.2s ease;
}

.menu__view-all:hover {
  background-color: rgba(249, 246, 240, 0.08);
}
```

**Arrow JS (main.js):**

```js
const cards = document.getElementById('menu-cards')
document.querySelector('.menu__arrow--prev')?.addEventListener('click', () => {
  cards.scrollBy({ left: -280, behavior: 'smooth' })
})
document.querySelector('.menu__arrow--next')?.addEventListener('click', () => {
  cards.scrollBy({ left: 280, behavior: 'smooth' })
})
```

---

## Testing Strategy

1. **Mobile swipe:** On a real device or DevTools mobile emulator, swipe the card row left and right. Cards snap cleanly to each position.
2. **Desktop arrows:** Arrow buttons scroll the row by one card width. Arrows are hidden on mobile.
3. **WhatsApp links:** Tapping the 🛒 icon on a product opens WhatsApp with a pre-filled message naming that product.
4. **Product card hover (desktop):** Cards lift 4px with a shadow on hover.
5. **Scroll bar hidden:** No visible scrollbar on the card row in any browser.
6. **"View Full Menu" link:** Opens Instagram profile in a new tab.
7. **Accessibility:** Each product card `<li>` has a meaningful `<h3>`. Order buttons have `aria-label`. Images have `alt` text.

---

## Boundaries

- **Always:** WhatsApp order links use `https://wa.me/573XXXXXXXXX?text=...` with URL-encoded product name in the `text` parameter.
- **Always:** Card hover transform only applies when `(hover: hover)` media query matches — prevents sticky hover on touch devices.
- **Always:** Product images use `loading="lazy"` (they are below the fold).
- **Always:** The scrollable container uses `scrollbar-width: none` and `::-webkit-scrollbar { display: none }` for a clean look.
- **Ask first:** Adding or removing products, or changing prices, requires client confirmation.
- **Never:** Use a CSS grid or flexbox wrap for the card row — the horizontal scroll pattern requires `flex` with `overflow-x: auto`.
- **Never:** Hardcode the WhatsApp phone number in multiple places — define it once as a JS constant at the top of `main.js` and reference it in all generated links.

---

## Success Criteria

- [ ] `<section id="menu">` exists with eyebrow, headline, card row, and "View Full Menu" link.
- [ ] Section background is `#2D4A43` (dark teal), creating visual contrast with the light About section above.
- [ ] At least 4 product cards are rendered with: image, name, description, COP price, and order button.
- [ ] Card row scrolls horizontally on mobile with scroll snapping.
- [ ] Arrow buttons appear on desktop (≥ 1024px) and scroll the row smoothly.
- [ ] Each order button (`🛒`) links to `wa.me` with the product name pre-filled in the message.
- [ ] Cards have hover lift effect on desktop (transform + box-shadow).
- [ ] No horizontal scrollbar visible on any browser.
- [ ] "View Full Menu" button links to Instagram and opens in a new tab.
- [ ] All images have valid `alt` text; order icon buttons have `aria-label`.

---

## Open Questions

- [ ] **Product data:** Names, descriptions, and COP prices are placeholders. The client must confirm final product selection, names, descriptions, and prices.
- [ ] **Product images:** Real photos to be provided by the client in WebP format, recommended 600×600px square crop.
- [ ] **Phone number:** `573XXXXXXXXX` placeholder — client to provide real WhatsApp business number.
- [ ] **Number of products:** 4 placeholder cards. Client may want more or fewer items in this section.
