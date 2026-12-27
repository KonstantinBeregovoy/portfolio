---
title: 'Firefox 158: 4 features worth knowing'
description: 'Firefox 158: JPEG XL is on by default, Typed arithmetic in calc(), Notification navigate and WebTransport getStats().'
date: 2026-10-16
kind: news
tags: ['web-standards', 'frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7516840088262111232/
featured: false
---

![Firefox 158, 4 features worth knowing: JPEG XL by default, typed arithmetic in calc(), navigate and getStats(), three flagged features.](images/firefox-158/1.jpg)

## JPEG XL is on by default

Lossy and lossless compression, transparency, animation, and HDR. You can convert old JPEGs without quality loss.

Support: Chrome 155+, Firefox 158, Safari 17+.

## Typed arithmetic in `calc()`

Divide values with different units, for example 100vw / 1px. You get a unitless number.

Support: Chrome and Edge 140+, Safari 26+, Firefox 158.

## Notification navigate and WebTransport `getStats()`

navigate takes a URL and opens it when the user clicks the notification. `getStats()` returns WebTransport connection statistics.

Support: navigate is in Safari 18.4+ and Firefox 158, not in Chrome. `getStats()` is in Safari 26.4+ and Firefox 158, not in Chrome.

## Behind flags

`random()`, corner-shape, and import defer. `random()` is in Safari 26.2+ and comes to Chrome 156 on Oct 20. corner-shape is in Chrome and Edge 139+. import defer is in Safari Technology Preview, not yet in Chrome. In Firefox 158, they are off by default.

## My take

JPEG XL now works in all three engines. But keep AVIF and WebP fallbacks for now. Typed arithmetic is a quiet win for fluid sizing. navigate can replace a small service worker click handler, but Chrome still needs it. The flagged features aren't production-ready.
