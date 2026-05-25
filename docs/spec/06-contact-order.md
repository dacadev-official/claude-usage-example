# Spec: Contact & Order Section

## Objective

Give visitors a clear, frictionless path to place an order. Since all orders currently happen through WhatsApp, this section explains the process in one sentence and presents a large, prominent WhatsApp button that pre-fills a message. It also shows the physical location and operating hours for customers who want to visit in person.

**User:** A visitor who has browsed the menu and is ready to order, or someone who wants to find the bakery or ask a question.

**Success looks like:** A clean light-background section with a centered layout. A warm headline, one line of instructions, a large green WhatsApp CTA button, then below it: the business address and operating hours in a simple two-column card layout.

---

## Tech Stack

| Tool | Role |
|---|---|
| HTML5 (`<section>`, `<address>`, `<a>`) | Semantic structure (`<address>` for contact info) |
| Tailwind CSS v4 | Layout, spacing, responsive behavior |
| CSS custom properties | Brand colors |
| WhatsApp deep link | `https://wa.me/` click-to-chat integration |

**Prerequisite:** Tasks `00` through `05` must be complete.

---

## Commands

```bash
yarn dev    # Verify layout and WhatsApp link behavior
yarn build  # Confirm no build errors
```

---

## Project Structure

```
src/
├── index.html   ← Contact HTML inside <section id="contact">
└── style.css    ← Contact section layout styles
```

---

## Code Style

**HTML structure:**

```html
<section id="contact" class="contact">
  <div class="contact__header">
    <p class="section-eyebrow">Get in Touch</p>
    <h2 class="contact__headline">Ready to Order?</h2>
    <p class="contact__subtext">
      Send us a message on WhatsApp and we'll confirm your order right away.
    </p>
    <a
      href="https://wa.me/573XXXXXXXXX?text=Hola%20Estuario%2C%20me%20gustar%C3%ADa%20hacer%20un%20pedido"
      class="btn btn--whatsapp"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Open WhatsApp to place an order with Estuario"
    >
      <span class="btn__icon" aria-hidden="true">💬</span>
      Order on WhatsApp
    </a>
  </div>

  <div class="contact__details">
    <address class="contact__card">
      <p class="contact__card-label">📍 Find Us</p>
      <p class="contact__card-value">
        Villavicencio, Meta, Colombia<br>
        <span class="contact__card-note">Exact address provided on order confirmation</span>
      </p>
    </address>

    <div class="contact__card">
      <p class="contact__card-label">🕐 Hours</p>
      <p class="contact__card-value">
        Tuesday – Sunday<br>
        8:00 AM – 7:00 PM
      </p>
      <span class="contact__card-note">Closed Mondays</span>
    </div>
  </div>
</section>
```

**Key CSS:**

```css
.contact {
  background-color: var(--bg-surface);
  padding: 5rem 1.5rem;
  text-align: center;
}

.contact__header {
  max-width: 560px;
  margin: 0 auto 3rem;
}

.contact__headline {
  font-family: var(--font-display);
  font-size: clamp(2rem, 5vw, 3.25rem);
  color: var(--text-main-light);
  margin-bottom: 1rem;
  line-height: 1.15;
}

.contact__subtext {
  color: var(--text-muted-light);
  font-size: 1.0625rem;
  line-height: 1.7;
  margin-bottom: 2rem;
}

.btn--whatsapp {
  display: inline-flex;
  align-items: center;
  gap: 0.625rem;
  background-color: #25D366;          /* WhatsApp brand green */
  color: #ffffff;
  padding: 1rem 2.25rem;
  border-radius: 9999px;
  font-weight: 700;
  font-size: 1.0625rem;
  transition: opacity 0.2s ease, transform 0.2s ease;
  box-shadow: 0 4px 16px rgba(37, 211, 102, 0.3);
}

.btn--whatsapp:hover {
  opacity: 0.92;
  transform: translateY(-2px);
}

.contact__details {
  display: flex;
  flex-direction: column;
  gap: 1.25rem;
  max-width: 640px;
  margin: 0 auto;
}

@media (min-width: 640px) {
  .contact__details {
    flex-direction: row;
    gap: 1.5rem;
  }
  .contact__card { flex: 1; }
}

.contact__card {
  background-color: var(--bg-app);
  border: 1px solid var(--border-subtle);
  border-radius: 0.875rem;
  padding: 1.5rem;
  text-align: left;
}

.contact__card-label {
  font-size: 0.875rem;
  font-weight: 700;
  color: var(--color-primary);
  text-transform: uppercase;
  letter-spacing: 0.1em;
  margin-bottom: 0.625rem;
}

.contact__card-value {
  color: var(--text-main-light);
  font-size: 0.9375rem;
  line-height: 1.6;
}

.contact__card-note {
  display: block;
  font-size: 0.8125rem;
  color: var(--text-muted-light);
  margin-top: 0.375rem;
}
```

---

## Testing Strategy

1. **Mobile:** Header centered, WhatsApp button full-width-friendly (not clipped). Address and hours cards stack vertically.
2. **Desktop (≥ 640px):** Address and hours cards sit side by side.
3. **WhatsApp button:** Tapping opens WhatsApp with pre-filled message `"Hola Estuario, me gustaría hacer un pedido"`. Opens in WhatsApp app if installed, otherwise WhatsApp Web.
4. **Pulse animation (from Task 08):** Button will get a pulse class added in the animations task — confirm the class exists on the button element.
5. **Semantic HTML:** `<address>` wraps the location card. Screen readers announce it as contact/address information.
6. **Accessibility:** WhatsApp button `aria-label` is descriptive. Icon is `aria-hidden`.

---

## Boundaries

- **Always:** Use the semantic `<address>` element for location/contact information.
- **Always:** The WhatsApp button color is `#25D366` — this is the official WhatsApp brand green and must not be changed to a brand color (it sets user expectation).
- **Always:** The pre-filled WhatsApp message must be in Spanish — this is the client's primary language and their customers' language.
- **Always:** The phone number placeholder (`573XXXXXXXXX`) is used until the client provides the real number.
- **Ask first:** Operating hours and address are placeholder content — client must confirm before launch.
- **Never:** Use a `<button>` tag for the WhatsApp CTA — it's a navigation action, so `<a>` is correct.
- **Never:** Hardcode `#25D366` in multiple places — define it as a CSS variable `--whatsapp-green: #25D366` in `:root`.

---

## Success Criteria

- [ ] `<section id="contact">` exists in `index.html` with header, WhatsApp CTA, and info cards.
- [ ] Section background is `#FFFFFF` (White surface), contrasting clearly with the dark value strip above.
- [ ] Eyebrow label "Get in Touch" in terracotta italic uppercase.
- [ ] `<h2>` uses display font, color `#1A2421`.
- [ ] WhatsApp CTA button is colored `#25D366` with white text and displays the WhatsApp chat icon.
- [ ] WhatsApp link uses `https://wa.me/573XXXXXXXXX?text=...` with Spanish pre-filled message.
- [ ] Two info cards (location and hours) are present with `#2D4A43` label color.
- [ ] On mobile: cards are stacked. On tablet+ (≥ 640px): cards are side by side.
- [ ] `<address>` tag wraps the location card.
- [ ] All interactive elements reachable by keyboard with visible focus outlines.

---

## Open Questions

- [ ] **Phone number:** Real WhatsApp business number needed from client.
- [ ] **Address:** Placeholder "Villavicencio, Meta, Colombia" — client to provide exact street address (or confirm they prefer to share it only upon order confirmation for privacy/security).
- [ ] **Operating hours:** Placeholder Tuesday–Sunday 8AM–7PM — client to confirm actual hours.
- [ ] **Language of pre-filled message:** Currently Spanish. Confirm this is correct.
