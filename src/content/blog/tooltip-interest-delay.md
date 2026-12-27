---
title: 'Delayed-then-instant tooltips in HTML and CSS, with no JavaScript'
description: 'A common tooltip problem: too fast, and it''s annoying for a cursor just passing by. Add a delay, and it''s too slow for someone intentionally moving between icons.'
date: 2026-08-26
kind: post
tags: ['frontend', 'accessibility', 'web-standards']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7498415272727576577/
featured: false
---

<video src="/blog/tooltip-interest-delay/video.mp4" poster="/blog/tooltip-interest-delay/poster.jpg" controls playsinline preload="none" width="1114" height="720" style="max-width: 100%; height: auto" aria-label="Screen recording: the first tooltip appears after a delay, the next ones appear at once"></video>

A common tooltip problem: too fast, and it's annoying for a cursor just passing by. Add a delay, and it's too slow for someone intentionally moving between icons.

The usual fix is a chunk of React state: setTimeout, clearTimeout, useRef, useState, useContext, all built to track one thing: is the toolbar "warm"

You don't need any of that.

Here's the same UX in HTML and CSS. No JavaScript.

1. Declarative hover, zero listeners

   `<button interestfor="tip">` + `<span popover="hint">`. That's the whole trigger-to-tooltip wiring. The browser handles show and hide on hover, focus, even long-press on touch.

2. The "warm zone" trick

   Two properties do the entire job:


```css
interest-delay-start: 600ms;
 interest-delay-end: 150ms;
.toolbar:has(:popover-open) button { interest-delay-start: 0s; }
```

First hover waits. Move to the next icon while a tooltip is open, it's instant. Same UX as a React state machine, in three lines, no state anywhere.

3. The catch

   Chrome and Edge 151+, Firefox 153+ support this. Safari: nothing. Not even in Technology Preview. Checked caniuse today: that's real iOS traffic, not an edge case.

4. Still zero JS, even for Safari

   `@supports` not (interest-delay-start: 0s) with a `--warm` custom property and transition-delay replicates the exact same timing. About 15 lines of CSS. Ship it today, works everywhere.


One thing worth adding for icon-only buttons: don't stop at aria-labelledby on the tooltip. Use aria-label for the accessible name and aria-describedby for the tooltip text, or the tooltip silently becomes the button's only name. Jake Archibald wrote about tripping on this exact mistake. People who live in this spec still get it wrong on the first try.

Would you ship this today, or wait for Safari to catch up?
