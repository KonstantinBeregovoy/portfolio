---
title: 'Sticky header that changes its background. Zero JavaScript'
description: 'Many sticky headers swap their background on scroll with a JS listener. There is a pure CSS way. The header stays transparent forever.'
date: 2026-10-04
kind: post
tags: ['frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7512468159396806656/
featured: false
---

<video src="/blog/sticky-header-changes-background/video.mp4" poster="/blog/sticky-header-changes-background/poster.jpg" controls playsinline preload="none" width="768" height="720" style="max-width: 100%; height: auto" aria-label="Screen recording: the page scrolls and the sticky header seems to change its background with each section"></video>

Many sticky headers swap their background on scroll with a JS listener. There is a pure CSS way.

The header stays transparent forever. The color change is fake.

## How it works

Each section gets a sticky "blocker" right under the header. It's the same height as the header and the same color as the section. When a section ends, its blocker scrolls away and the next one takes over. It looks like the header changed color. It never did.

```html
<header class="site-header">…</header>
<section class="hero">
  <div class="cover"></div>
  <h1>Title</h1>
</section>
<main class="content">
  <div class="cover"></div>
  …
</main>
```

```css
:root { --header-h: 4rem; }
.site-header {
  position: fixed;
  inset: 0 0 auto 0;
  height: var(--header-h);
  z-index: 10;
  /* no background, ever */
}
.hero    { --bg: #cfe3fa; background: var(--bg); }
.content { --bg: #fff;    background: var(--bg); }
.cover {
  position: sticky;
  top: 0;
  z-index: 1;
  height: var(--header-h);
  background: var(--bg); /* same color as its section */
}
```

## Why it works

A sticky element stays inside its parent. When the parent ends, the blocker scrolls out. The browser does the handoff, not your scroll handler.

## When to use it

Sections of different colors under one sticky header. No scroll listeners, no flicker on fast scroll.

## The trade-off

Each blocker needs an empty strip the height of the header at the top of its section. If the design has no room for it, JS is still the fallback.

## My take as a Frontend Lead

This moves logic from JS into layout. Fewer scroll handlers mean fewer bugs. I would use it whenever the design allows the reserved space.
