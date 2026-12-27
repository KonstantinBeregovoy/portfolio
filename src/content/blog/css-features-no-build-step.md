---
title: '12 CSS features you can use today with no build step'
description: 'Most of our CSS tooling exists because the language was missing something. Sass for nesting and color math. JavaScript for measuring elements and faking a parent selector.'
date: 2026-10-01
kind: post
tags: ['frontend', 'web-standards']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7511395205867290624/
carousel:
  label: '12 CSS features you can use today with no build step'
  slides:
    - src: /blog/css-features-no-build-step/slide-01.webp
      alt: '12 CSS features you can use today, with no build step. Checked against MDN Baseline data, September 2026.'
    - src: /blog/css-features-no-build-step/slide-02.webp
      alt: 'Selectors and layout: native nesting, :has(), container queries. All widely available.'
    - src: /blog/css-features-no-build-step/slide-03.webp
      alt: 'Grid, color and sizing: subgrid, oklch() and color-mix(), aspect-ratio. All widely available.'
    - src: /blog/css-features-no-build-step/slide-04.webp
      alt: 'Cascade and motion: cascade layers, :is() and :where(), scroll-driven animations. The last one is not Baseline.'
    - src: /blog/css-features-no-build-step/slide-05.webp
      alt: 'Viewport, direction, entry: dvh, svh, lvh, logical properties, @starting-style.'
    - src: /blog/css-features-no-build-step/slide-06.webp
      alt: 'My take: less JavaScript in React, more work done by CSS. Scroll-driven animations are not Baseline yet, wrap them in @supports.'
featured: false
---

Most of our CSS tooling exists because the language was missing something. Sass for nesting and color math. JavaScript for measuring elements and faking a parent selector. PostCSS for RTL.

In 2026, the browser does all of this natively. Flavio Copes put together a list of 12 features. Here are the 8 I would look at first. The full list is in the carousel.

- Native nesting. Plain CSS, no .scss file, no watcher.
- `:has()` is a parent selector. No more JS toggling classes on a wrapper.
- Container queries. A component reacts to its container, not the viewport.
- Subgrid. Cards align rows without flattening the markup.
- `oklch()` and `color-mix()`. Color math at runtime, no Sass functions.
- Scroll-driven animations. No GSAP or IntersectionObserver for simple effects.
- dvh, svh, lvh. The end of the 100vh bug on mobile.
- Logical properties. RTL support without a second stylesheet.

## My take as a Frontend Lead

What I like most is where the logic lives now. Container queries make a component independent of the page layout. `:has()` removes a whole class of "toggle a class from JS" code. Less JavaScript in React, more work done by CSS.

One caution. Scroll-driven animations are the only feature here that is not Baseline yet. Wrap them in `@supports` and respect prefers-reduced-motion.
