# Estuario Repostería — Website Design Document

**Version:** 1.0  
**Date:** May 25, 2026  
**Prepared for:** Estuario Repostería  
**Prepared by:** Beakery Page Project Team

---

## 1. Project Overview

Estuario Repostería is a family-owned artisan bakery based in **Villavicencio, Meta, Colombia**. The business specializes in handcrafted cakes, pastries, and quality coffee, and is now expanding its menu to include savory options such as sandwiches and light bites.

Today, the brand lives almost entirely on **Instagram** ([@estuario_reposteria](https://www.instagram.com/estuario_reposteria)), where customers discover their products and reach out to place orders through WhatsApp. While this works, it limits how much the business can share about itself and makes it harder for new customers to get a clear picture of what Estuario offers.

This website changes that. It gives Estuario a permanent, professional home on the internet — a place that can be shared anywhere, looks great on any phone, and tells the full story of the brand.

---

## 2. The Problem We Are Solving

| Current Situation | After This Website |
|---|---|
| No website — only Instagram | A dedicated, shareable web address |
| Customers must DM to learn about products | Products and menu are visible to anyone |
| No way to tell the brand story | A dedicated section for the Estuario story |
| Orders placed through WhatsApp without context | WhatsApp orders start with full product context |
| Hard to share on business cards, flyers, or ads | A short URL that works everywhere |

---

## 3. Goals

### Primary Goal
Provide a polished, easy-to-use landing page that makes it simple for new and returning customers to discover Estuario's products and reach out to place an order.

### Secondary Goals
- Strengthen the Estuario brand with a visual identity that feels premium, warm, and trustworthy.
- Be fully optimized for **mobile phones**, since most customers will visit from Instagram links on their phones.
- Lay a foundation that can grow — specifically to support an online payment system in a future version.

---

## 4. Target Audience

- **Primary:** Customers in Villavicencio who already follow Estuario on Instagram and want to learn more or order.
- **Secondary:** New potential customers who receive a link from a friend, a flyer, or an ad.
- **Device:** Predominantly **mobile phones** (Android and iPhone). The website must feel native and elegant on small screens.

---

## 5. Scope — What We Are Building

This first version of the website is a **single-page marketing site**. It is not an e-commerce store. No payments are processed on the site — orders continue to flow through WhatsApp. Think of it as a beautiful, always-available digital menu and business card.

### Pages / Sections Included

| Section | Description |
|---|---|
| **Hero** | Full-screen first impression with the brand tagline, a call-to-action button to explore the menu, and a secondary link to the brand story |
| **About** | A warm, personal section that tells the Estuario story — the family, the values, the passion for quality |
| **Menu / Popular Picks** | A showcase of signature products (cakes, coffee, and savory items) with names, descriptions, and prices. Scrollable product cards |
| **Contact & Order** | Clear instructions on how to place an order via WhatsApp, plus business address and hours |
| **Footer** | Newsletter signup (email capture for future promotions), quick navigation links, and social media links |

### What Is NOT Included in This Version
- Online payments or checkout
- User accounts or login
- A full searchable menu database
- A blog or news section

These are planned for future phases as the business grows.

---

## 6. Design Direction

### 6.1 Aesthetic Concept: "Artisan Warmth"

The design is inspired by the visual language of high-end specialty coffee brands — **dark, warm, and intimate**. Think of how a beautifully lit coffee shop feels at dusk: rich textures, soft candlelight, the smell of freshly baked pastry. That feeling should come through every pixel of this website.

The reference image provided by the client (a dark-themed coffee shop landing page) captures exactly this mood, and it serves as the **structural and atmospheric inspiration** for our layout.

However, the **colors are uniquely Estuario's own** — not borrowed from the reference.

### 6.2 Brand Color Palette

These colors were defined by the client and are the foundation of the entire visual system:

| Role | Color Name | Hex Value | Usage |
|---|---|---|---|
| Primary Brand | Estuario Teal | `#2D4A43` | Buttons, headings, key accents |
| Secondary Brand | Warm Terracotta | `#D3A286` | Highlights, hover states, decorative details |
| Text (light background) | Deep Charcoal | `#1A2421` | Body text on light sections |
| Muted Text (light) | Muted Sage | `#5C6B66` | Captions, descriptions |
| Text (dark background) | Off-White Cream | `#F9F6F0` | Headings and body on dark sections |
| Muted Text (dark) | Soft Mint | `#B2C0BB` | Secondary text on dark sections |
| App Background | Off-White | `#FAFAF7` | Main page background for light sections |
| Card Background | Pure White | `#FFFFFF` | Product cards, modals |
| Border / Divider | Subtle Sage | `#E2E8E6` | Section dividers, card borders |

**Key principle:** The palette creates a contrast between warm terracotta tones (energy, warmth, handcrafted) and cool teal tones (trust, quality, sophistication). Together they feel premium without being cold.

### 6.3 Typography

The fonts should feel editorial and artisan — not corporate. We will pair:

- **Display / Headlines:** A serif or elegant script-adjacent display font that evokes the artisan, handcrafted identity of the brand. Something that would look at home on a high-end café menu board.
- **Body / UI:** A clean, readable typeface for descriptions, prices, and navigation. Legible at all sizes on mobile.

Fonts will be loaded from Google Fonts to avoid licensing concerns and ensure fast loading.

### 6.4 Layout Principles

- **Mobile-first:** Every section is designed for a phone screen first, then adapted for tablets and desktops.
- **Generous whitespace:** Content breathes. No cluttered sections.
- **Asymmetric hero:** The hero section breaks the grid slightly — text on the left, dramatic product image floating to the right — creating visual tension and elegance.
- **Cards for products:** Product picks are displayed as clean, warm cards with a subtle dark background, product image, name, description, and price. On mobile these stack; on desktop they scroll horizontally.
- **Sticky navigation:** A minimal top navigation bar that stays visible as users scroll, with the Estuario logo and a WhatsApp order button always accessible.

### 6.5 Motion & Interaction

Animations are subtle and purposeful — they should feel like a high-end magazine, not a flashy app:

- **Page load:** Staggered fade-in of the hero headline, subtext, and CTA buttons.
- **Scroll reveals:** Sections fade in softly as the user scrolls down.
- **Card hover:** Product cards lift very slightly with a soft shadow on hover (desktop only).
- **Buttons:** Smooth color transitions on hover — no jarring changes.
- **WhatsApp button:** A gentle pulse animation to draw attention without being aggressive.

---

## 7. Content Structure

### Hero Section
- **Tagline:** Short, evocative — captures the soul of Estuario in one or two lines
- **Subtext:** One sentence describing what makes Estuario special
- **CTA Button:** "Explore Our Menu" → scrolls to the product section
- **Secondary Link:** "Our Story" → scrolls to the about section
- **Feature badges:** 3 small icons with labels (e.g., "Handcrafted Daily", "Family Recipes", "Made with Love")

### About Section
- A lifestyle-style image of the bakery or products on the left
- Text on the right: headline + 2–3 short paragraphs about the family, their values, their sourcing philosophy
- A list of 3–4 brand values as bullet points with small icons
- "Learn More" button (can link to Instagram or expand in-page)

### Menu / Popular Picks Section
- Section label: "Our Signature" in script style
- Section headline: "Popular Picks"
- Horizontally scrollable product card row (swipeable on mobile)
- Each card: product photo, name, short description, price in COP (e.g., $12,000)
- Cart/order icon on each card → taps open a WhatsApp pre-written message for that product
- "View Full Menu" button at the bottom

### Value Propositions Strip
- 4 small icon + label combinations across the page:
  - Free delivery above a threshold
  - Fresh and fast
  - Secure payment (future)
  - Loyalty / special offers

### Contact & Order Section
- Explanation of how to order via WhatsApp (simple, friendly language)
- A prominent WhatsApp button with the business phone number
- Business address in Villavicencio
- Operating hours

### Footer
- **Newsletter signup:** "Stay in the Loop" — email field + subscribe button
- **Quick links:** Home, Menu, About Us, Our Story, Contact
- **Customer care:** FAQs, Delivery Info, Returns Policy (static pages to be written later)
- **Contact info:** Phone, email, address
- **Social media icons:** Instagram (primary), and others as applicable
- Copyright line

---

## 8. Technical Approach

### Stack
- **HTML5** — semantic, accessible markup
- **CSS3 + Tailwind CSS** — utility-first styling with the custom brand color palette configured as Tailwind theme variables
- **Vanilla JavaScript (ES Modules)** — no framework, lightweight and fast
- **Vite** — development server and build tool for fast HMR (Hot Module Reload) and optimized production bundles

### Performance Targets
- First load on a 4G mobile connection: **under 3 seconds**
- Images: optimized WebP format, lazy-loaded
- Fonts: preloaded, subset to used characters

### Accessibility
- All images have descriptive `alt` text
- Color contrast meets WCAG AA standards (minimum 4.5:1 for body text)
- Navigation is operable by keyboard
- Touch targets on mobile are at least 44×44px

### Responsiveness Breakpoints
| Breakpoint | Target Device |
|---|---|
| `< 640px` | Mobile phones (primary) |
| `640px – 1024px` | Tablets |
| `> 1024px` | Desktops and laptops |

---

## 9. WhatsApp Integration

Since orders are placed via WhatsApp, the website will use **WhatsApp click-to-chat links**. These are standard web links that open WhatsApp directly with a pre-filled message.

Example behavior:
- User taps "Order" on a product card (e.g., Chocolate Torte)
- WhatsApp opens with the message: _"Hello! I'd like to order the Chocolate Torte. Could you help me?"_
- No backend required — works purely in the browser

This is a low-friction, no-code integration that works on any phone with WhatsApp installed.

---

## 10. Future Roadmap

This document covers **Version 1.0** only. Planned future improvements include:

| Phase | Feature |
|---|---|
| v1.1 | Full menu page with all products organized by category |
| v1.2 | Online order form (still WhatsApp-confirmed but with structured input) |
| v2.0 | Payment gateway integration (e.g., Wompi or PayU for Colombia) |
| v2.1 | Customer accounts and order history |
| v2.2 | Loyalty rewards program |

---

## 11. Success Metrics

After launch, we will consider this website successful if:

1. **Customers share the URL** instead of just the Instagram link
2. **WhatsApp orders reference products by name** more often (indicating customers used the menu page)
3. **New customers report discovering the brand** through the website
4. The team at Estuario feels **proud to share the link** with anyone

---

## 12. Open Questions

Before development begins, the following items need confirmation from the client:

- [ ] Final product names, descriptions, and prices in COP for the "Popular Picks" section
- [ ] WhatsApp business phone number to use for order links
- [ ] High-quality photos of products and the bakery interior (or confirmation that we use placeholder imagery for now)
- [ ] Brand tagline: Does Estuario have an official slogan, or should one be proposed?
- [ ] Delivery threshold for the "Free Delivery" badge — is delivery offered? If so, from what minimum order value?
- [ ] Operating hours and full address for the contact section

---

*This document reflects the project as understood at the time of writing. It will be updated as decisions are made and content is confirmed.*
