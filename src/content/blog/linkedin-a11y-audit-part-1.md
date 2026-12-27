---
title: 'A perfect Lighthouse score doesn''t mean your app is accessible (part 1)'
description: 'I just audited LinkedIn’s recommendation UI, and it completely breaks the experience for screen reader users.'
date: 2026-06-22
kind: post
tags: ['accessibility', 'frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7474809285030572033/
featured: false
---

![A LinkedIn recommendation card, its markup in DevTools and a perfect Lighthouse accessibility score.](images/linkedin-a11y-audit-part-1/1.jpg)

🚨 Think a perfect Lighthouse score means your app is 100% accessible? I just audited LinkedIn’s recommendation UI, and it completely breaks the experience for screen reader users.

Even tech giants make critical a11y mistakes that automated checkers miss. While browsing, I noticed non-intuitive UI behavior and opened DevTools. Despite a perfect Lighthouse score, the reality under the hood is different.

(Huge thanks to Jane (Musatova) Van Doesburg for letting me use her card as a real-world example!)

Here is what's hiding in the markup (check the screenshot for numbers):

1. The Phantom Button: The "... more" button has `aria-hidden="true"` hardcoded. Blind users will never know there is more content, yet keyboard focus might trap them there, creating a "ghost focus."
2. Contextless Actions: The "Add to profile" button lacks specific aria-labels. Screen reader users hear "Button, Add to profile" repeatedly, with no context of whose recommendation it is.
3. Redundant Markup & Heavy Links: Valid `<a>` tags with href attributes don't need `tabindex="0"`. Wrapping huge text blocks in the link forces screen readers to read everything aloud in a single, exhausting breath.

How to fix the heavy link problem? Two main approaches:

Option A (The ideal CSS pattern): Make only the name a semantic `<a>` tag, and use a CSS pseudo-element (`::after`) to stretch the clickable area over the card. The inner text remains accessible, allowing users to use native page search for specific words.

Option B (The ARIA approach): Add an aria-label to the `<a>` tag (e.g., `aria-label="View Jane's profile"`) to override the massive block of text. This wipes out internal text for the a11y tree, breaking search. But let's be real: developers use this more often because it's fast.

Real a11y requires semantic thinking and manual verification. You can't blindly trust automated scores - you must understand how your HTML behaves in the real world.

Are you team CSS pseudo-elements (Option A) or team ARIA (Option B)?

P.S. This is just the tip of the iceberg. LinkedIn builds this exact UI block completely differently on another page, introducing a severe HTML5 spec violation. Part 2 drops tomorrow. Stay tuned!
