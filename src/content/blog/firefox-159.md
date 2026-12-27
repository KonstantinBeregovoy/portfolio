---
title: 'Firefox 159: 4 features worth knowing'
description: 'Firefox 159: Scroll-driven animations, Scoped custom element registries, Grid lanes (masonry).'
date: 2026-10-28
kind: news
tags: ['web-standards', 'frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7521127845293817856/
featured: false
---

![Firefox 159, 4 features worth knowing: scroll-driven animations, scoped custom element registries, grid-lanes instead of old masonry, setHTML() sanitizes while parsing.](images/firefox-159/1.jpg)

## Scroll-driven animations

Animations now follow scroll position instead of time. On by default in 159. `animation-timeline: scroll()` ties a keyframe animation to page scroll.

Support: Chrome and Edge 115+, Firefox 159+, Safari 26+.

## Scoped custom element registries

A shadow tree can have its own CustomElementRegistry. Two libraries can both define my-card without colliding.

Support: Chrome and Edge 146+, Firefox 159+, Safari 26+.

## Grid lanes (masonry)

Firefox 159 drops its old masonry syntax. It was Nightly only. The standard way is display: grid-lanes.

Support: Safari 26.4+. Chrome and Edge 140+ and Firefox only behind a flag.

`setHTML()`.

Sanitizing now happens while parsing, not after. The result is the same, but neighboring text ends up in one text node.

Support: Chrome and Edge 146+, Firefox 148+. Safari: no support.

## Also shipped

Three WebGL extensions, where the GPU driver allows it.

EXT\_clip\_control: Direct3D and WebGPU style depth range, enables reversed-Z.

EXT\_texture\_mirror\_clamp\_to\_edge: mirrored clamp wrapping, so you can store a symmetric image in half a texture.

EXT\_texture\_norm16: 16-bit textures for data like elevation maps and medical images.

## Behind flags

Numeric factory functions like `px()` in workers and paint worklets. New MathMLAnchorElement properties.

## My take

Scroll-driven animations and scoped registries now work in all three engines. Add a static fallback for older Firefox. Grid lanes are stable only in Safari, so start with display: grid and upgrade with `@supports`. For `setHTML()`, check support first and keep DOMPurify until Safari ships.
