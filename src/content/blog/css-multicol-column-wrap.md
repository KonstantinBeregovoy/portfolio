---
title: 'CSS Multicol is finally usable'
description: 'Until recently, CSS Multicol carried a heavy baggage of legacy architectural issues. With column-wrap and column-height in Chrome 145, the rules of the game have changed.'
date: 2026-03-16
kind: post
tags: ['frontend', 'web-standards']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7439260382575239168/
featured: false
---

![CSS multi-column code and the result: the text overflows into a horizontal scroll.](images/css-multicol-column-wrap/1.jpg)

![The same text with column-wrap: columns wrap into a new row.](images/css-multicol-column-wrap/2.jpg)

Have you ever wondered why we’ve barely touched multi-column layouts in web development over the last decade? The answer is simple: until recently, CSS Multicol carried a heavy baggage of legacy architectural issues.

My colleagues Vadim Makeev, Polina Gurtovaia, and Nikita Dubko hit the nail on the head in a recent Web Standards podcast: multi-columns without fragmentation control are a questionable choice for the web. While this layout seems logical for an online newspaper or magazine, the technical implementation turned it into a UX nightmare. As soon as you limited the container's height, any content that didn't fit would overflow into an infinite horizontal scroll. As Rachel Andrew points out, this created that dreaded horizontal scrollbar to the right.

But with the release of Chrome 145 (January 2026) and the introduction of column-wrap and column-height, the rules of the game have changed.

## The Fundamental Shift

1. From "Horizontal Sausage" to a 2D Grid: Previously, Multicol was "locked" in a single row. Now, thanks to column-wrap: wrap, columns can wrap into a new row. We finally have proper fragmentation in two dimensions.
2. Direct Height Control: We now set column-height on the element itself. No more "hacking" the parent container and hoping the algorithm distributes the text sanely. It’s a clean solution that makes web typography predictable.

   CSS


```css
/* Clean CSS, 2026 Standard */
.content-area {
  column-count: 3;
  column-width: 250px;
  column-height: 500px; /* Fixing the height of the element itself */
  column-wrap: wrap;    /* Content flows into new rows, not sideways */
  column-gap: 20px;
  row-gap: 15px;        /* Managing vertical spacing between rows */
}
```

## The End of the Custom JS Era?

We no longer need to build complex scripts to mimic newspaper layouts or masonry interfaces. Native CSS can now distribute content across two dimensions, making the codebase lighter and performance higher.

## My Verdict as a Lead: Hype or Reality?

Despite how cool these updates are, I have to add a grain of salt: it’s too early for production. Currently, column-wrap is a Chrome exclusive. Using these properties in public-facing products without heavy fallbacks is an unjustified architectural risk.

When adopting new features, I follow the Baseline standard. Until a feature hits "Newly available" (supported by all major engines) or, better yet, "Widely available" (stable for 30+ months), I prefer keeping it within experimental zones or internal tools.

That said, for internal admin panels or Chrome-based dashboards, this is a long-awaited game-changer. We finally see the light at the end of the tunnel for Multicol.

What is your policy on adopting new CSS features? Do you wait for the "Newly available" status in Baseline, or do you dive in with fallbacks as soon as it's available in Chrome? Let’s discuss in the comments!
