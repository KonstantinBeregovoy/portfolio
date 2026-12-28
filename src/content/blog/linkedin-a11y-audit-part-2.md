---
title: 'A perfect Lighthouse score hid an HTML5 spec violation on LinkedIn (part 2)'
description: 'LinkedIn wraps an interactive button inside a clickable profile link. Why that is a strict HTML5 spec violation, and what it does to screen readers and browsers.'
date: 2026-06-23
kind: post
tags: ['accessibility', 'frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7475069872251572225/
featured: false
---

![LinkedIn recommendations and their markup in DevTools: a button inside the profile link.](images/linkedin-a11y-audit-part-2/1.jpg)

PART 2: Why a perfect Lighthouse score hid an HTML5 spec violation on LinkedIn.

(Missed Part 1 about screen reader ghost focus? [Read it here](/blog/linkedin-a11y-audit-part-1/).)

Yesterday, we saw automated checkers miss critical accessibility bugs in LinkedIn's UI. But that was just the tip of the iceberg.

While auditing, I noticed that LinkedIn builds the same UI block completely differently across pages. One version introduces a severe semantic flaw.

Check out the DevTools markup for the profile feed vs. the recommendations page (see screenshot).

On the dedicated page, they wrapped an interactive "Add to profile" `<button>` inside a clickable profile `<a>` tag.

Why is this a massive architectural red flag?

1. Strict HTML5 Spec Violation: Interactive content (buttons, links, inputs) cannot be nested inside an `<a>` element. It's invalid HTML. Period.
2. The "Infinite Text" Nightmare: Wrapping huge text blocks in a link forces screen readers to read everything in a single breath. Here, the text inside the `<a>` is even LARGER. A user must listen to an exhausting wall of words before realizing there's an actionable `<button>` hidden at the end. It destroys link clarity and UX.
3. The Browser Meltdown: When a browser hits a button inside a link, it gets confused. Go to the URL or trigger the JS action? To patch this, developers write fragile JS workarounds that use `e.preventDefault()` or `e.stopImmediatePropagation()`, just to fight native browser behavior.

The architectural takeaway? Over-engineering happens when we treat HTML as a collection of random visual boxes rather than a semantic tree. Nesting interactive elements forces JS to fight the browser’s native engine just to fix a layout mistake.

Years ago, insights from leaders like Vadim Makeev and Vitaly Friedman shifted my mindset toward strict semantics. They taught me a foundational rule: always put real users first, not just the code.

How to avoid this? Keep interactive elements separated. If a card needs to be clickable, use the CSS pseudo-element (`::after`) approach (Option A from yesterday) and let the button sit next to it in the DOM. Let the browser work for you.

Have you caught nested interactive elements in code reviews? How does your team enforce strict HTML validation before production? Let’s discuss!
