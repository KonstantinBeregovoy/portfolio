---
title: 'Safari 27.3 beta now turns light websites dark on its own'
description: 'Safari 27.3 beta now turns light websites dark on its own. Even sites that never shipped a dark theme. The feature is called Adaptive Dark Mode.'
date: 2026-12-06
kind: news
tags: ['frontend', 'accessibility', 'web-standards']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7535372544498102272/
featured: false
---

![Adaptive Dark Mode. No dark theme? Safari converts the page. color-scheme: light dark stays untouched, color-scheme: light only opts out.](images/safari-adaptive-dark-mode/1.jpg)

Safari 27.3 beta now turns light websites dark on its own. Even sites that never shipped a dark theme.

The feature is called Adaptive Dark Mode. The user switches the system to dark, opens a bright site, and Safari shows a preview. One tap on "Try" and the page goes dark.

## How Safari decides

If the site declares color-scheme: light dark in CSS or in the meta tag, Safari leaves it alone. Otherwise it estimates whether the page is mostly light. Dark pages stay as they are. Light pages get converted.

## What changes on the page

A color matrix inverts luminosity and keeps the hue. Text aims for WCAG 4.5:1 contrast. Light CSS gradients and SVG colors are converted too. Most bitmaps stay untouched, but simple black-and-white logos get inverted. Canvas content is not touched. Masks and mix-blend-mode may be switched off on converted elements.

## You can't detect it

JavaScript that reads CSS colors gets the original values. So there is no script-side fix. Only CSS.

## How to opt out

```css
:root { color-scheme: light only; }
```

Or the same on a single element. Or the meta tag with `content="light only"`. The only keyword landed in beta 2.

Chrome on Android has a similar Auto Dark Theme with the same opt-out. Now Safari joins.

## My take

If your product has no dark theme, some users will soon see a version nobody designed. Brand colors, PNG logos, screenshots with a white background baked in. I would open the key pages in Safari 27.3 beta this week. Then pick one path. Declare light dark and build a real dark theme with `light-dark()` and prefers-color-scheme. Or put light only on the parts that break. I would not opt out the whole site by default. The user asked for dark, and a bright page at night is the worst experience.
