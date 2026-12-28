---
title: 'Firefox 161: 5 features worth knowing'
description: 'Firefox 161: CSS random(), Nested functions in var(), attr() and env(), Compression Dictionary Transport, CSS Typed OM, Custom clipboard formats.'
date: 2026-11-24
kind: news
tags: ['web-standards', 'frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7530968952332775424/
featured: false
---

![Firefox 161: new CSS functions, CSS Typed OM, Compression Dictionary Transport, custom clipboard formats. Typed OM now works in every engine.](images/firefox-161/1.jpg)

## CSS `random()`

Returns a random value in a range, with an optional step. Random rotations or offsets no longer need JS.

```css
rotate: random(0deg, 360deg, 15deg);
```

Support: Chrome and Edge 156+, Safari 26.2+.

## Nested functions in `var()`, `attr()` and `env()`

The first argument can now be another function. So the property name itself can come from an attribute or a variable.

```css
color: var(attr(data-theme-prop type(<custom-ident>)));
padding-top: env(var(--safe-area-block-start));
```

Support: Firefox first. No data yet for Chrome and Safari.

## Compression Dictionary Transport

The server marks a response as a dictionary with Use-As-Dictionary. On the next request, the browser sends Available-Dictionary. The server then compresses the response against it (dcb for Brotli, dcz for Zstandard). Best for JS bundles that barely change between releases.

Support: Chrome and Edge 130+, not yet in Safari.

## CSS Typed OM

Scripts read and write CSS values as typed objects, not strings. `computedStyleMap()` and attributeStyleMap give you numbers with units, so no more parseFloat on "42px". Color values like CSSRGB are not supported in any browser yet.

Support: Chrome 66+, Edge 79+, Safari 16.4+. Now in all three engines.

## Custom clipboard formats

`write()` and `read()` in the async Clipboard API accept your own MIME types with the "web " prefix, like "web text/x-my-format". Only pages with the same origin can read them. Copy-paste inside your app keeps the original data, with no sanitizing.

Support: Chrome and Edge 104+, not yet in Safari.

## Behind flags

margin-trim for block containers (Chrome and Edge 155+, Safari 16.4+).

Cross-document view transitions for same-origin pages (Chrome and Edge 126+, Safari 18.2+).

`blocking="render"` on link, script, and style (Chrome and Edge 105+, Safari 18.2+).

All three are on by default in Nightly.

## My take

Typed OM matters most here. It now works in all three engines, so you can drop string parsing in animation and layout code. `random()` is also in all three, but keep a static fallback for older versions. Dictionary compression needs server support, but repeat visitors download much less JS. Firefox is the last engine to ship all three flagged features. Once they ship, cross-document view transitions will work in every major browser.
