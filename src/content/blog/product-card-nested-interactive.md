---
title: 'Your product card is silently breaking for voice control and AI agents'
description: 'You''ve probably built a product card as one big link with a button inside. It breaks for voice control, switch devices, screen readers and AI agents. The fix is in the DOM structure.'
date: 2026-09-06
kind: post
tags: ['accessibility', 'web-standards', 'frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7502348764263649281/
carousel:
  label: 'Your product card is silently breaking for voice control and AI agents'
  slides:
    - src: /blog/product-card-nested-interactive/slide-01.webp
      alt: 'Your product card is silently breaking: a button nested inside a link that wraps the whole card.'
    - src: /blog/product-card-nested-interactive/slide-02.webp
      alt: 'It''s not just screen readers: voice control, switch devices, AI agents and browsers.'
    - src: /blog/product-card-nested-interactive/slide-03.webp
      alt: 'The fix is architectural: link and buttons are siblings, and ::after stretches the link over the card.'
    - src: /blog/product-card-nested-interactive/slide-04.webp
      alt: 'Two trade-offs, one shipped fix: text selection breaks, and new elements need z-index discipline. Now in Jay Framework''s a11y guide.'
    - src: /blog/product-card-nested-interactive/slide-05.webp
      alt: 'My take: the DOM structure itself becomes the API.'
featured: false
---

You've probably built it this way:

```html
<a href="/product/123">
  <img src="product.jpg" alt="Blue Widget">
  <h3>Product Name</h3>
  <p>$49.99</p>
  <button>Add to cart</button>
</a>
```

It looks fine in Chrome. Lighthouse doesn't complain. But this is a machine-readability problem that goes way beyond accessibility.

The HTML spec forbids nesting interactive elements (buttons, links, inputs, selects) inside one another. It's baked into the content model of every browser engine.

## It's not just for screen readers

Voice control systems can't decide: "click the button" or "follow the link"? Switch devices don't know which target to activate. AI agents crawling your page to click "Add to cart" get ambiguous activation semantics - is it a link or a button? WCAG 4.1.2 (Name, Role, Value) exists for exactly this reason.

## The fix is architectural, not a workaround

Keep the link and buttons as siblings in the DOM. Stretch the link over the entire card using a `::after` pseudo-element, then raise the buttons above it with z-index.

```css
.product-card { position: relative; }
.card-link::after { content: ''; position: absolute; inset: 0; }
.card-actions { position: relative; z-index: 1; }
```

Your DOM stays flat, no nesting ambiguity. Two trade-offs worth knowing: text selection on the card breaks (the overlay intercepts drag), and any new interactive element needs its z-index raised above the overlay, or it becomes unreachable.

## From best practice to shipped tooling

This pattern just went from a recommendation to official framework tooling. It's now part of Jay Framework's a11y guide, linked directly from the validator's error messages. Anyone hitting the nested-interactive-elements rule sees this fix immediately.

## My take

Browsers are incredibly forgiving. Broken markup renders fine today and fails silently tomorrow for systems that can't visually "see" the page. As more traffic comes from voice interfaces, assistive tech, and AI agents rather than a person with a mouse, "it renders fine" stops being the quality bar. The DOM structure itself becomes the API.
