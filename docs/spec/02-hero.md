# Spec: Hero Section

## Objective

Create the full-viewport first impression of the Estuario website. The hero section must immediately communicate the brand's premium, artisan identity, invite the visitor to explore the menu, and provide a secondary path to the brand story. It sets the visual and emotional tone for the entire page.

**User:** A first-time visitor arriving from an Instagram link on their phone, or an existing customer who has just been shared the URL.

**Success looks like:** A rich, dark-teal background section that fills the screen. A large serif headline in two lines, a short subtext, two buttons (primary + ghost), three feature badge icons, and a product image on the right (on desktop) or below the text (on mobile). The overall feeling is warm, high-end, and inviting — not generic.

---

## Tech Stack

| Tool | Role |
|---|---|
| HTML5 (`<section>`, `<h1>`, `<p>`, `<a>`) | Semantic structure |
| Tailwind CSS v4 | Layout, spacing, responsive behavior |
| CSS custom properties | Brand colors |
| CSS `@keyframes` | Hero load stagger animation (added in Task 08, but HTML classes set here) |
| Placeholder image | `https://placehold.co/` or a local `src/assets/` image |

**Prerequisite:** Task `00-project-setup` and `01-navbar` must be complete.

---

## Commands

```bash
yarn dev    # Inspect hero in browser at mobile and desktop sizes
yarn build  # Confirm no build errors
```

---

## Project Structure

```
src/
├── index.html      ← Hero HTML inside <section id="hero">
├── style.css       ← Hero-specific layout styles (diagonal clip, badge styles)
└── assets/
    └── hero-placeholder.webp   ← Placeholder product image (800×800px)
```

---

## Code Style

**HTML structure:**

```html
<section id="hero" class="hero">
  <div class="hero__content">
    <p class="hero__eyebrow">Handcrafted. With Love.</p>
    <h1 class="hero__headline">
      Taste the Art<br>
      <span class="hero__headline--accent">of Estuario</span>
    </h1>
    <p class="hero__subtext">
      Artisan cakes, pastries, and coffee — made fresh daily in Villavicencio.
    </p>

    <div class="hero__actions">
      <a href="#menu" class="btn btn--primary">Explore Our Menu →</a>
      <a href="#about" class="btn btn--ghost">Our Story ⊙</a>
    </div>

    <div class="hero__badges">
      <div class="badge"><span class="badge__icon">🌿</span> Handcrafted Daily</div>
      <div class="badge"><span class="badge__icon">👨‍👩‍👧</span> Family Recipes</div>
      <div class="badge"><span class="badge__icon">❤️</span> Made with Love</div>
    </div>
  </div>

  <div class="hero__image">
    <img
      src="/assets/hero-placeholder.webp"
      alt="A beautifully presented Estuario pastry"
      width="600"
      height="600"
      loading="eager"
    />
  </div>
</section>
```

**Key CSS:**

```css
.hero {
  min-height: 100svh;
  background-color: var(--color-primary);
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 6rem 1.5rem 4rem;
  gap: 3rem;
}

@media (min-width: 1024px) {
  .hero {
    flex-direction: row;
    padding: 8rem 6rem;
    gap: 4rem;
  }
}

.hero__headline {
  font-family: var(--font-display);
  font-size: clamp(2.5rem, 8vw, 5rem);
  font-weight: 600;
  color: var(--text-main-dark);
  line-height: 1.1;
}

.hero__headline--accent {
  color: var(--color-secondary);
}

.hero__eyebrow {
  font-size: 0.875rem;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: var(--color-secondary);
  font-style: italic;
}

.hero__subtext {
  color: var(--text-muted-dark);
  font-size: 1.125rem;
  max-width: 42ch;
  line-height: 1.7;
}

.btn--primary {
  background-color: var(--color-secondary);
  color: var(--text-main-light);
  padding: 0.875rem 2rem;
  border-radius: 9999px;
  font-weight: 600;
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.btn--primary:hover {
  opacity: 0.9;
  transform: translateY(-1px);
}

.btn--ghost {
  border: 1.5px solid var(--border-subtle);
  color: var(--text-main-dark);
  padding: 0.875rem 2rem;
  border-radius: 9999px;
  transition: background-color 0.2s ease;
}

.btn--ghost:hover {
  background-color: rgba(249, 246, 240, 0.08);
}

.badge {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.8125rem;
  color: var(--text-muted-dark);
  border: 1px solid rgba(226, 232, 230, 0.25);
  border-radius: 9999px;
  padding: 0.375rem 0.875rem;
}

.hero__image img {
  width: 100%;
  max-width: 520px;
  border-radius: 1rem;
  object-fit: cover;
  filter: brightness(0.95);
}
```

---

## Testing Strategy

Manual visual and responsive verification:

1. **Mobile (< 640px):** Content stacks — text block on top, image below. Headline font scales down without overflow.
2. **Desktop (≥ 1024px):** Two-column layout — text left, image right. Section fills viewport height.
3. **Buttons:** Both buttons are visible, correctly colored, and scroll to the right anchor on click.
4. **Badges:** 3 badges display in a row on desktop; wrap to single column on mobile.
5. **Image:** Loads without layout shift (width/height attributes set); displays with rounded corners.
6. **Accessibility:** `<h1>` is the only `h1` on the page. Image has meaningful `alt` text.

---

## Boundaries

- **Always:** `<h1>` appears exactly once per page — only inside the hero.
- **Always:** The primary CTA button (`#menu`) and secondary link (`#about`) use `<a>` tags (not `<button>`), since they navigate.
- **Always:** Product image uses `loading="eager"` (not lazy) because it is in the viewport on load.
- **Always:** `clamp()` for font sizes — no fixed px sizes for the headline.
- **Ask first:** Any change to headline copy requires client approval (it is brand messaging).
- **Never:** Use an actual external image URL from the internet as the placeholder — use local assets or `placehold.co` only.
- **Never:** Use `vh` units for min-height; use `svh` (safe viewport height) to avoid mobile browser chrome issues.

---

## Success Criteria

- [ ] `<section id="hero">` exists in `index.html` with all sub-elements present.
- [ ] Background is `#2D4A43` (Estuario Teal).
- [ ] Eyebrow text is terracotta `#D3A286`, displayed in italic uppercase with letter spacing.
- [ ] `<h1>` uses `var(--font-display)`, with the accent span in `#D3A286`.
- [ ] Two buttons visible: primary filled terracotta, ghost with subtle border.
- [ ] Three feature badges display correctly on both mobile and desktop.
- [ ] Product image displays with rounded corners and correct aspect ratio.
- [ ] On mobile: content is single column, image below text.
- [ ] On desktop (≥ 1024px): content is two columns, image on right.
- [ ] "Explore Our Menu" button scrolls smoothly to `#menu` section.
- [ ] "Our Story" button scrolls smoothly to `#about` section.

---

## Open Questions

- [ ] **Headline copy:** Placeholder used is _"Taste the Art of Estuario"_. Client to confirm or provide their preferred tagline (from `docs/design.md` Open Questions).
- [ ] **Hero image:** A real product photo from the client should replace the placeholder before launch. Format should be WebP, minimum 800×800px.
