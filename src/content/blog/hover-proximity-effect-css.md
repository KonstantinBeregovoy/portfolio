---
title: 'A hover proximity effect with three CSS features and zero JavaScript'
description: 'sibling-index(), view-timeline, if(). Three CSS features, stacked together, build a hover proximity effect with zero JavaScript.'
date: 2026-08-29
kind: post
tags: ['frontend', 'web-standards']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7499417703577780224/
carousel:
  label: 'A hover proximity effect with three CSS features and zero JavaScript'
  slides:
    - src: /blog/hover-proximity-effect-css/slide-01.webp
      alt: 'Hover proximity without JavaScript: sibling-index(), view-timeline and if().'
    - src: /blog/hover-proximity-effect-css/slide-02.webp
      alt: 'Three features, one effect: sibling-index() and sibling-count(), view-timeline, if() with a style query.'
    - src: /blog/hover-proximity-effect-css/slide-03.webp
      alt: 'The distance function: hypot(x-i, y-j). The distance from the hovered element drives scale, opacity and border-radius.'
    - src: /blog/hover-proximity-effect-css/slide-04.webp
      alt: 'Support today: Chrome and Edge full, Safari has no if(), Firefox is behind a flag.'
    - src: /blog/hover-proximity-effect-css/slide-05.webp
      alt: 'Bottom line: we ship only what''s in Baseline. if() isn''t there yet.'
featured: false
---

`sibling-index()`, view-timeline, `if()`. Three CSS features, stacked together, build a hover proximity effect with zero JavaScript.

Here's how it works.

`sibling-index()` and `sibling-count()` turn each grid item's DOM position into \[x, y\] coordinates. No data attributes, no loops.

Then comes the clever part. overflow: hidden turns the container into a scroll container. A view-timeline on hover reports the hovered element's position as animation progress. Repurposing scroll-driven animations to read position, not to animate scroll.

Finally, `if()` with style queries compares \[x,y\] to \[i,j\]. Or skip the conditions entirely and feed the distance (`hypot()`) straight into scale, opacity, border-radius. Real proximity, not a fixed radius.

Worth noting the risk isn't equal. hypot()-driven scaling degrades cleanly if unsupported, the effect just doesn't happen. `if()` is a harder dependency, unsupported browsers can drop the whole conditional block.

But here's the catch. This only fully runs in Chrome and Edge today. `if()` is Chromium-only. Scroll-driven animations are still behind a flag in Firefox stable.

I don't use `if()` yet. Tried it once, but trying isn't using. For production we ship only what's in Baseline. `if()` isn't there. Support only in Chromium means it stays a sandbox experiment until Firefox and Safari catch up.
