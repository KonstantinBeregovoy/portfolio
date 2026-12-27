---
title: 'Chrome 153: two quieter wins, event timing and Iterator.zip()'
description: 'Last week I covered Chrome 153''s <camera>/<microphone> capability elements. But the same release also shipped two quieter wins, and together they tell a different story: not everything in the browser is Chrome leading and everyone else catching up.'
date: 2026-09-13
kind: news
tags: ['web-standards', 'frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7504866916109348865/
carousel:
  label: 'Chrome 153: two quieter wins, event timing and Iterator.zip()'
  slides:
    - src: /blog/chrome-153-iterator-zip/slide-01.webp
      alt: 'Chrome 153: Chrome doesn''t always lead.'
    - src: /blog/chrome-153-iterator-zip/slide-02.webp
      alt: 'Event timing, more consistent: transitionrun and media query change events now fire in the same order as in Gecko and WebKit.'
    - src: /blog/chrome-153-iterator-zip/slide-03.webp
      alt: 'Iterator.zip() now ships in Chrome too: built into the language instead of manual indexing.'
    - src: /blog/chrome-153-iterator-zip/slide-04.webp
      alt: 'Not a Chrome-first feature: Firefox 148 stable, Safari Technology Preview 250, Chrome 153 stable.'
    - src: /blog/chrome-153-iterator-zip/slide-05.webp
      alt: 'My take: Chrome isn''t always first. What matters is whether a feature becomes a real standard.'
featured: false
---

Last week I covered Chrome 153's `<camera>`/`<microphone>` capability elements. But the same release also shipped two quieter wins, and together they tell a different story: not everything in the browser is Chrome leading and everyone else catching up.

Event timing gets more consistent across engines. transitionrun events and media query change events used to fire in a different order in Blink than in Gecko and WebKit. Chrome 153 aligns Blink's dispatch timing with the HTML spec. It's a subtle fix, Chrome itself calls it barely observable in practice, but it's one less place where cross-browser behavior could quietly diverge.

`Iterator.zip()` and `Iterator.zipKeyed()` now ship in Chrome too. They let you synchronize multiple iterators in one pass, no more manual index bookkeeping to walk two arrays together. `zip()` yields arrays, `zipKeyed()` yields objects with the keys you specify.

```js
const names = ['Ana', 'Ben', 'Cy'];
const scores = [91, 84, 77];
for (const [name, score] of Iterator.zip([names, scores])) {
  console.log(name, score);
}
```

Firefox shipped this in version 148, a stable release. Safari added it in Technology Preview 250, still a preview channel. Chrome 153 now adds support too. This isn't a Chrome-first feature.

## My take as a Frontend Tech Lead

Chrome isn't always first. Every engine has its own roadmap and its own priorities.

What matters for the community is different. It's whether something ends up standardized and works the same way across every browser. Preview support is a good sign, but shipping consistently across the browsers you actually support is the bar that matters.
