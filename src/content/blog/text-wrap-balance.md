---
title: 'Stop fighting headlines manually'
description: 'A single word hanging on its own line can ruin a beautiful UI. We’ve all been there: manually adding line breaks or inserting non-breaking spaces to make a title look right.'
date: 2026-04-22
kind: post
tags: ['frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7452593308503257088/
featured: false
---

<video src="/blog/text-wrap-balance/video.mp4" poster="/blog/text-wrap-balance/poster.jpg" controls playsinline preload="none" width="996" height="720" style="max-width: 100%; height: auto" aria-label="Screen recording: article headings with different text-wrap values as the window is resized"></video>

A single word hanging on its own line can ruin a beautiful UI. We’ve all been there: manually adding `<br>` tags or inserting non-breaking spaces to make a title look "right."

But what happens when the screen size changes? Those manual fixes usually end up breaking the layout all over again.

The solution is a single line of CSS:

```css
text-wrap: balance;
```

The browser calculates the total number of words and distributes them uniformly across lines. It ensures text blocks remain symmetrical and visually balanced with minimal effort.

Balance vs. Pretty:

In the demo, I’ve compared three states:

1. Unset: The default behavior. If a word doesn't fit, it drops down, often leaving a lonely "orphan" at the bottom.
2. Balance: Best for short headlines (up to 4-6 lines). It prioritizes visual symmetry.
3. Pretty: A newer value designed for longer text. It doesn't aim for perfect symmetry but specifically works to prevent orphans.

What this means for the product:

We should focus on building systems instead of mending sentence fragments. Using native CSS for typography minimizes the need for "hacky" fixes and ensures a high-quality, consistent product across all devices.

One line of code, zero manual alterations, and a much more polished final result.

Are you still using manual line breaks, or have you already switched to native text wrapping?
