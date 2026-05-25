# Spec: About Section

## Objective

Tell the Estuario story in a warm, personal, and visually appealing way. This section builds emotional connection between the brand and the visitor. It explains who the family is, what they believe about food, and why they do what they do. It ends with a direct link to the Instagram profile.

**User:** A curious visitor who wants to know more about the people behind the pastries before deciding whether to order.

**Success looks like:** A light-background two-column section. On the left, an atmospheric photo of the bakery or its products. On the right, a small eyebrow label ("About Us"), a large serif headline, 2–3 paragraphs of brand story, a short list of 4 brand values with icon bullets, and a button to the Instagram profile.

---

## Tech Stack

| Tool | Role |
|---|---|
| HTML5 (`<section>`, `<article>`, `<ul>`) | Semantic structure |
| Tailwind CSS v4 | Layout, responsive grid, spacing |
| CSS custom properties | Brand colors |
| Inline SVG or Unicode icons | Brand value bullet icons |

**Prerequisite:** Tasks `00` through `02` must be complete.

---

## Commands

```bash
yarn dev    # Verify visual layout at mobile and desktop
yarn build  # Confirm no build errors
```

---

## Project Structure

```
src/
├── index.html          ← About HTML inside <section id="about">
├── style.css           ← About section layout styles
└── assets/
    └── about-placeholder.webp   ← Bakery/product lifestyle image (800×1000px portrait)
```

---

## Code Style

**HTML structure:**

```html
<section id="about" class="about">
  <div class="about__image">
    <img
      src="/assets/about-placeholder.webp"
      alt="The Estuario team crafting pastries in their Villavicencio kitchen"
      width="600"
      height="750"
      loading="lazy"
    />
  </div>

  <div class="about__content">
    <p class="section-eyebrow">About Us</p>
    <h2 class="about__headline">
      More Than Just<br>
      <span class="about__headline--accent">a Pastry</span>
    </h2>

    <p class="about__body">
      At Estuario, we believe a great pastry is an act of love. Every torta,
      every slice of cake, every cup of coffee we serve carries the warmth of
      a family kitchen and the precision of artisan craft.
    </p>
    <p class="about__body">
      Founded in Villavicencio, Meta, we are a family business rooted in
      Colombian flavors — evolving with new recipes but never losing the soul
      of home cooking.
    </p>

    <ul class="about__values">
      <li class="about__value-item">
        <span class="about__value-icon" aria-hidden="true">🌿</span>
        Sustainably Sourced Ingredients
      </li>
      <li class="about__value-item">
        <span class="about__value-icon" aria-hidden="true">👨‍👩‍👧</span>
        Family-Run, Every Step
      </li>
      <li class="about__value-item">
        <span class="about__value-icon" aria-hidden="true">🔥</span>
        Freshly Made Daily
      </li>
      <li class="about__value-item">
        <span class="about__value-icon" aria-hidden="true">✨</span>
        Crafted with Passion
      </li>
    </ul>

    <a
      href="https://www.instagram.com/estuario_reposteria"
      class="btn btn--primary"
      target="_blank"
      rel="noopener noreferrer"
    >
      Visit our Instagram →
    </a>
  </div>
</section>
```

**Key CSS:**

```css
.about {
  background-color: var(--bg-app);
  display: flex;
  flex-direction: column;
  gap: 3rem;
  padding: 5rem 1.5rem;
}

@media (min-width: 1024px) {
  .about {
    flex-direction: row;
    align-items: center;
    padding: 7rem 6rem;
    gap: 5rem;
  }
  .about__image { flex: 1; }
  .about__content { flex: 1; }
}

.about__image img {
  width: 100%;
  border-radius: 1rem;
  object-fit: cover;
  aspect-ratio: 4 / 5;
}

.about__headline {
  font-family: var(--font-display);
  font-size: clamp(2rem, 5vw, 3.5rem);
  color: var(--text-main-light);
  line-height: 1.15;
  margin-bottom: 1.5rem;
}

.about__headline--accent {
  color: var(--color-primary);
}

.section-eyebrow {
  font-size: 0.875rem;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--color-secondary);
  font-style: italic;
  margin-bottom: 0.75rem;
}

.about__body {
  color: var(--text-muted-light);
  line-height: 1.8;
  margin-bottom: 1rem;
  max-width: 55ch;
}

.about__values {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  margin: 2rem 0;
}

.about__value-item {
  display: flex;
  align-items: center;
  gap: 0.75rem;
  color: var(--text-main-light);
  font-size: 0.9375rem;
}

.about__value-icon {
  font-size: 1.125rem;
  flex-shrink: 0;
}
```

---

## Testing Strategy

Manual visual verification:

1. **Mobile (< 640px):** Image on top, content stacked below. Image has 4:5 aspect ratio, no overflow.
2. **Desktop (≥ 1024px):** Two columns side by side, equal flex basis. Image on left, content on right.
3. **Typography:** Headline uses serif display font. Body text is readable at 16px on both light and dark OS modes.
4. **Values list:** 4 items, each with its icon aligned to the text baseline.
5. **Instagram button:** Opens `https://www.instagram.com/estuario_reposteria` in a new tab.
6. **Accessibility:** Image `alt` is descriptive. Icons have `aria-hidden="true"` since they are decorative.

---

## Boundaries

- **Always:** The Instagram URL is hardcoded to `https://www.instagram.com/estuario_reposteria` — the real client page.
- **Always:** The about image uses `loading="lazy"` (it's below the fold).
- **Always:** `aria-hidden="true"` on decorative icon spans so screen readers skip them.
- **Ask first:** Any changes to brand story copy should be reviewed by the client — this is sensitive brand messaging.
- **Never:** Use placeholder text ("Lorem ipsum") in the final copy — write placeholder brand copy that sounds authentic and can be replaced when the client provides real text.
- **Never:** Use a background image instead of an `<img>` tag for the photo — `<img>` is better for accessibility and performance (lazy loading, LCP tracking).

---

## Success Criteria

- [ ] `<section id="about">` exists and contains image + content containers.
- [ ] Section background is `#FAFAF7` (light), contrasting with the dark hero above it.
- [ ] Image has 4:5 portrait aspect ratio and rounded corners.
- [ ] Eyebrow label "About Us" displays in terracotta italic uppercase.
- [ ] `<h2>` uses display font with accent word in primary teal `#2D4A43`.
- [ ] Two body paragraphs of brand story copy are present (not Lorem ipsum).
- [ ] Four brand value items display with icon + text in a vertical list.
- [ ] "Visit our Instagram →" button links to `https://www.instagram.com/estuario_reposteria` and opens in a new tab.
- [ ] On mobile: single column, image above content.
- [ ] On desktop: two columns side by side.

---

## Open Questions

- [ ] **Brand story copy:** The copy in this spec is placeholder. The client should review and provide or approve the final text.
- [ ] **About image:** A real lifestyle photo of the bakery, kitchen, or team should replace the placeholder before launch. Portrait orientation preferred (4:5 ratio).
