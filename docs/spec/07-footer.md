# Spec: Footer

## Objective

Provide a comprehensive, well-organized page footer that serves three purposes: (1) newsletter email capture for future promotions, (2) quick navigation to all page sections, and (3) a clear display of contact information and social media links. The footer is the last thing a visitor sees — it should leave them with easy next steps.

**User:** A visitor who has scrolled to the bottom of the page and wants either to save their interest (newsletter), navigate quickly, or find contact details.

**Success looks like:** A dark-background footer divided into four columns on desktop (Newsletter, Quick Links, Customer Care, Contact Info) that stacks vertically on mobile. The bottom of the footer shows the Instagram icon prominently plus any other social channels, and a copyright line.

---

## Tech Stack

| Tool | Role |
|---|---|
| HTML5 (`<footer>`, `<nav>`, `<form>`, `<input>`) | Semantic structure |
| Tailwind CSS v4 | Grid layout, responsive columns |
| CSS custom properties | Brand colors |
| Vanilla JS (optional) | Email form submission (console.log placeholder — no backend) |

**Prerequisite:** Tasks `00` through `06` must be complete.

---

## Commands

```bash
yarn dev    # Verify 4-column layout on desktop, stacked on mobile
yarn build  # Confirm no build errors
```

---

## Project Structure

```
src/
├── index.html   ← Footer HTML inside <footer>
├── style.css    ← Footer layout and column styles
└── main.js      ← Email form preventDefault + placeholder log
```

---

## Code Style

**HTML structure:**

```html
<footer class="footer" role="contentinfo">
  <div class="footer__grid">

    <!-- Column 1: Newsletter -->
    <div class="footer__col footer__col--newsletter">
      <h3 class="footer__col-title">Stay in the Loop</h3>
      <p class="footer__col-desc">
        Subscribe for special offers, new menu items, and Estuario updates.
      </p>
      <form class="footer__newsletter-form" id="newsletter-form" novalidate>
        <label for="newsletter-email" class="sr-only">Your email address</label>
        <input
          type="email"
          id="newsletter-email"
          name="email"
          class="footer__newsletter-input"
          placeholder="Enter your email"
          autocomplete="email"
          required
        />
        <button type="submit" class="footer__newsletter-btn" aria-label="Subscribe to newsletter">
          →
        </button>
      </form>
    </div>

    <!-- Column 2: Quick Links -->
    <nav class="footer__col" aria-label="Quick links">
      <h3 class="footer__col-title">Quick Links</h3>
      <ul class="footer__links">
        <li><a href="#hero">Home</a></li>
        <li><a href="#menu">Menu</a></li>
        <li><a href="#about">About Us</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>

    <!-- Column 3: Customer Care -->
    <div class="footer__col">
      <h3 class="footer__col-title">Customer Care</h3>
      <ul class="footer__links">
        <li><a href="#">FAQs</a></li>
        <li><a href="#">Delivery Info</a></li>
        <li><a href="#">Returns & Refunds</a></li>
        <li><a href="#">Terms & Conditions</a></li>
        <li><a href="#">Privacy Policy</a></li>
      </ul>
    </div>

    <!-- Column 4: Contact Info -->
    <address class="footer__col">
      <h3 class="footer__col-title">Contact Us</h3>
      <ul class="footer__contact-list">
        <li>
          <span aria-hidden="true">📞</span>
          <a href="tel:+573XXXXXXXXX">+57 3XX XXX XXXX</a>
        </li>
        <li>
          <span aria-hidden="true">✉️</span>
          <a href="mailto:hola@estuario.co">hola@estuario.co</a>
        </li>
        <li>
          <span aria-hidden="true">📍</span>
          <span>Villavicencio, Meta, Colombia</span>
        </li>
      </ul>
    </address>

  </div>

  <!-- Footer Bottom Bar -->
  <div class="footer__bottom">
    <div class="footer__social">
      <a
        href="https://www.instagram.com/estuario_reposteria"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Estuario on Instagram"
        class="footer__social-link"
      >
        <!-- Instagram SVG icon -->
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07..."/>
        </svg>
      </a>
      <!-- Add Facebook/TikTok icons if applicable -->
    </div>
    <p class="footer__copyright">
      © <span id="footer-year"></span> Estuario Repostería. All rights reserved.
    </p>
  </div>
</footer>
```

**Key CSS:**

```css
.footer {
  background-color: var(--color-primary);
  color: var(--text-main-dark);
  padding: 4rem 1.5rem 2rem;
}

.footer__grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 2.5rem;
  max-width: 1100px;
  margin: 0 auto 3rem;
}

@media (min-width: 640px) {
  .footer__grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (min-width: 1024px) {
  .footer__grid {
    grid-template-columns: 2fr 1fr 1fr 1.5fr;
    gap: 3rem;
  }
}

.footer__col-title {
  font-size: 0.9375rem;
  font-weight: 700;
  color: var(--text-main-dark);
  margin-bottom: 1rem;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.footer__col-desc {
  font-size: 0.875rem;
  color: var(--text-muted-dark);
  line-height: 1.6;
  margin-bottom: 1.25rem;
  max-width: 28ch;
}

.footer__links {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.625rem;
}

.footer__links a,
.footer__contact-list a {
  font-size: 0.875rem;
  color: var(--text-muted-dark);
  transition: color 0.2s ease;
}

.footer__links a:hover,
.footer__contact-list a:hover {
  color: var(--color-secondary);
}

.footer__contact-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
}

.footer__contact-list li {
  display: flex;
  align-items: flex-start;
  gap: 0.625rem;
  font-size: 0.875rem;
  color: var(--text-muted-dark);
}

/* Newsletter form */
.footer__newsletter-form {
  display: flex;
  gap: 0;
  border: 1px solid rgba(226, 232, 230, 0.3);
  border-radius: 9999px;
  overflow: hidden;
}

.footer__newsletter-input {
  flex: 1;
  background: transparent;
  border: none;
  padding: 0.625rem 1.125rem;
  color: var(--text-main-dark);
  font-size: 0.875rem;
  outline: none;
}

.footer__newsletter-input::placeholder {
  color: var(--text-muted-dark);
}

.footer__newsletter-btn {
  background-color: var(--color-secondary);
  border: none;
  color: var(--text-main-light);
  width: 2.5rem;
  flex-shrink: 0;
  cursor: pointer;
  font-size: 1.125rem;
  font-weight: 700;
  transition: opacity 0.2s ease;
}

.footer__newsletter-btn:hover { opacity: 0.85; }

/* Bottom bar */
.footer__bottom {
  border-top: 1px solid rgba(226, 232, 230, 0.2);
  padding-top: 1.5rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
  max-width: 1100px;
  margin: 0 auto;
}

@media (min-width: 640px) {
  .footer__bottom {
    flex-direction: row;
    justify-content: space-between;
  }
}

.footer__social {
  display: flex;
  gap: 1rem;
}

.footer__social-link {
  color: var(--text-muted-dark);
  transition: color 0.2s ease;
}

.footer__social-link:hover { color: var(--color-secondary); }

.footer__copyright {
  font-size: 0.8125rem;
  color: var(--text-muted-dark);
}
```

**JS for dynamic year and form (main.js):**

```js
// Dynamic copyright year
document.getElementById('footer-year').textContent = new Date().getFullYear()

// Newsletter form (no backend yet — log and show acknowledgment)
document.getElementById('newsletter-form')?.addEventListener('submit', (e) => {
  e.preventDefault()
  const email = e.target.email.value
  console.log('Newsletter signup:', email)
  e.target.reset()
  // TODO: Replace with real API call when email service is configured
})
```

---

## Testing Strategy

1. **Mobile:** All 4 columns stack into a single column. Newsletter form is usable on small screens.
2. **Tablet (640px+):** 2×2 grid.
3. **Desktop (1024px+):** 4-column layout with newsletter column wider than nav columns.
4. **Newsletter form:** Submitting prevents page reload. Input is cleared. No error is thrown.
5. **Dynamic year:** `© 2026` (or current year) appears in the copyright line automatically.
6. **Instagram link:** Opens `https://www.instagram.com/estuario_reposteria` in a new tab.
7. **Quick links:** All 4 anchor links scroll to their respective page sections.
8. **Customer Care links:** These link to `#` for now — they are placeholders for future static pages.
9. **Keyboard navigation:** All links and form inputs reachable via Tab. Form submits on Enter.

---

## Boundaries

- **Always:** Footer uses `<footer role="contentinfo">` for screen reader landmark navigation.
- **Always:** Navigation column uses `<nav aria-label="Quick links">` for landmark distinction.
- **Always:** Contact address info uses `<address>` element.
- **Always:** The copyright year is set dynamically via JS — never hardcoded.
- **Always:** Customer Care links use `href="#"` as placeholder — clearly marked with a `// TODO` comment so they are replaced with real pages later.
- **Ask first:** Adding additional social media channels (Facebook, TikTok) requires confirmation of which platforms the client actively uses.
- **Never:** Collect email addresses without a clear plan for how they are stored — the current implementation just logs to console. This must be replaced with a real service before going live.
- **Never:** Use `mailto:` for the newsletter form — it is not an email compose action, it is a subscription.

---

## Success Criteria

- [ ] `<footer>` element exists at the end of `<body>` with `role="contentinfo"`.
- [ ] Newsletter column has title, description, and email form with submit button.
- [ ] Newsletter form submit prevents page reload and clears the input.
- [ ] Quick Links column has 4 working anchor links.
- [ ] Customer Care column has 5 links (can be `#` placeholders).
- [ ] Contact Info column shows phone, email, and address using `<address>` element.
- [ ] Bottom bar shows Instagram icon linking to the real profile + dynamic copyright year.
- [ ] On mobile: single column stack.
- [ ] On tablet (≥ 640px): 2×2 grid.
- [ ] On desktop (≥ 1024px): 4-column layout.
- [ ] Background is `#2D4A43` (Estuario Teal).
- [ ] All hover color transitions work on links.

---

## Open Questions

- [ ] **Email service:** Newsletter signups currently go nowhere. Client needs to choose an email marketing tool (e.g., Mailchimp, Brevo) before this feature can be fully activated.
- [ ] **Contact email:** `hola@estuario.co` is a placeholder. Client to provide real email address.
- [ ] **Phone number:** Same placeholder as all other sections — client to provide.
- [ ] **Additional social channels:** Does Estuario have Facebook, TikTok, or Twitter accounts to link?
- [ ] **Customer Care pages:** FAQs, Delivery Info, etc. are linked as `#` placeholders. These need content in v1.1.
