---
title: 'Chrome 157: 6 features worth knowing'
description: 'Chrome 157: HTML-in-canvas, corner, appendHTML() and streamHTML(), text-overflow with a string.'
date: 2026-11-05
kind: news
tags: ['web-standards', 'frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7524051335663800320/
featured: false
---

![Chrome 157, 6 features worth knowing: HTML-in-canvas, corner shorthand, appendHTML() and streamHTML(), text-overflow with a string, position-visibility, Long Animation Frames styleDuration.](images/chrome-157/1.jpg)

## HTML-in-canvas

Draws real HTML elements into a 2D, WebGL or WebGPU canvas. Games and editors get text that users can select and translate, and screen readers can read.

`<canvas content="drawable">``<div drawable>`Hi`</div>``</canvas>`, then `drawElementImage(el, 0, 0)` in the paint event.

Support: Chrome 157. Firefox and Safari: no.

## corner

Sets border-radius and corner-shape in one declaration, with per-corner and logical versions. One line instead of two makes shaped corners easier to read and override.

```css
corner: scoop 24px;
```

Support: corner in Chrome 157. corner-shape: Chrome and Edge 139+, Firefox Nightly, Safari Technology Preview.

## `appendHTML()` and `streamHTML()`

New methods insert HTML at a chosen position, and the stream versions parse it chunk by chunk through a WritableStream. You can show streamed AI answers or partial pages without innerHTML hacks.

```js
appendHTML("<li>New item</li>")
```

Support: pending review in the Chrome 157 release notes. Firefox and Safari: no.

## text-overflow with a string

Shows your own text instead of the ellipsis where text is clipped. Readers see there is more, in your words.

```css
text-overflow: " (more)";
```

Support: Chrome 157. Firefox 9+. Safari: no.

## Also shipped

position-visibility: anchor-valid and anchor-visible hide an anchored tooltip when its anchor is missing or scrolled out of view. They replace the plural anchors-\* names.

```css
position-visibility: anchor-visible;
```

Support: Chrome 157. Firefox 147+ and Safari 26.2+ with the plural names.

Long Animation Frames: styleDuration and forcedStyleDuration split style time from layout time in a long frame. You see whether a slow frame came from your JS or from rendering work.

Support: LoAF in Chrome and Edge 123+. Firefox and Safari: no.

## My take

Put border-radius on its own line before corner. A browser that doesn't know corner drops the whole declaration, radius included. For text-overflow strings, write text-overflow: ellipsis first as the fallback. The new HTML methods are still pending review, so wait before using them in production. If you tried HTML-in-canvas behind the flag, update your markup: layoutsubtree is gone.
