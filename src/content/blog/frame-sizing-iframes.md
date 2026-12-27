---
title: 'Iframes have never known how tall their content actually is'
description: 'That''s why every embeddable widget, comment box, chat panel, third-party form ships with the same hack: measure the content inside, postMessage() the height to the parent, resize on the outside.'
date: 2026-09-26
kind: news
tags: ['web-standards', 'frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7509614973904605184/
featured: false
---

<video src="/blog/frame-sizing-iframes/video.mp4" poster="/blog/frame-sizing-iframes/poster.jpg" controls playsinline preload="none" width="1212" height="720" style="max-width: 100%; height: auto" aria-label="Side by side: an iframe resized with postMessage() jumps, an iframe with frame-sizing grows smoothly"><track kind="captions" src="/blog/frame-sizing-iframes/captions.vtt" srclang="en" label="English"></video>

That's why every embeddable widget, comment box, chat panel, third-party form ships with the same hack: measure the content inside, `postMessage()` the height to the parent, resize on the outside. Fragile, verbose, and it breaks the moment the content changes without you remembering to re-measure.

Chrome 154 just shipped a native fix: frame-sizing.

How it works

Parent side:

```css
frame-sizing: content-height;
```

Embedded document opts in:

```html
<meta name="responsive-embedded-sizing" content="allow-origins=*">
```

You can restrict which origins can read the size. No cross-origin leak by default, the embedded page has to explicitly share.

The browser doesn't continuously watch the embedded content. It sizes once on load. If content changes after that (more comments, an expanded panel), the embedded page calls `window.requestResize()` to trigger a new measurement. No polling, no ResizeObserver bridge, no postMessage protocol to maintain.

Where it stands

Chrome 154: shipped. Firefox: no support yet. Safari: WebKit has an open implementation bug tracking the spec, nothing shipped. It's already an Interop 2027 proposal, so cross-browser alignment is on the table, just not there yet.

Still a progressive-enhancement feature. Wrap it in `@supports` and keep your postMessage fallback.

## My take as a Frontend Lead

We're building an embeddable widget platform for third-party developers right now, and this is exactly the problem we currently solve by hand: sizing embedded content without a custom messaging bridge for every partner.

frame-sizing won't replace anything in our stack this year, Firefox and Safari alone rule that out. But it's clearly where the platform is heading, and it's worth designing our current postMessage bridge so we can swap it out later instead of hardcoding it in.
