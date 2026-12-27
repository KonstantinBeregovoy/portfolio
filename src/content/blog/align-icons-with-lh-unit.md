---
title: 'How to align icons in a list without fighting align-items'
description: 'This problem shows up in almost every icon list sooner or later. align-items: center looks clean while the label stays on one line.'
date: 2026-09-23
kind: post
tags: ['frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7508509222649905152/
featured: false
---

<video src="/blog/align-icons-with-lh-unit/video.mp4" poster="/blog/align-icons-with-lh-unit/poster.jpg" controls playsinline preload="none" width="1450" height="720" style="max-width: 100%; height: auto" aria-label="Icons in a list: align-items center, align-items start, and the fix with the lh unit"></video>

This problem shows up in almost every icon list sooner or later.

align-items: center looks clean while the label stays on one line. Once the text wraps to a second line, the icon drifts to the geometric center of the text block instead of staying level with the first line.

align-items: start isn't the fix either. The icon sits too high because the line box around the text is taller than the icon itself.

## The technique

Ahmad Shadeed's recent article walks through a clean fix using the lh CSS unit: it equals the line-height of the element it's applied to. One nuance worth knowing: .icon doesn't pull this value out of nowhere, it inherits line-height from its flex-container parent. If the icon ever gets its own explicit line-height, the math breaks, so keep that in mind.

The logic itself is simple: take half the difference between the line-height and the icon size, and shift the icon by that amount with translateY. It works at any font size, because lh recalculates automatically.

```css
.list-item {
   display: flex;
   align-items: start;
   gap: 8px;
   --icon-size: 20px;
 }
  .icon {
   width: var(--icon-size);
   height: var(--icon-size);
   transform: translateY(calc((1lh - var(--icon-size)) / 2));
 }
```

The icon size is pulled into a variable: otherwise you'd have to change 20px in two places on any edit, and sooner or later they'd drift apart.

One more detail: if the icon is a background-image on `::before`/`::after`, that pseudo-element becomes a flex item inside the flex container and the engine automatically blockifies it, so an explicit display: block isn't required. What is required is content: "" (without it the background won't render) and explicit width/height.

One more rare but real edge case: if the icon ever gets its own font-size different from the parent's, line-height: normal recalculates based on that new font-size, and the icon's 1lh would diverge from the label's 1lh, even though the icon never set an explicit line-height. Rare in practice since icons usually don't carry text, but worth knowing if you're reusing this pattern elsewhere.

## My take

Small detail, but small details like this are exactly what "polished" ends up meaning. And it's nice to finally have a real fix, instead of a pixel value picked by eye.

Source: Ahmad Shadeed, [Aligning List Icons](https://ishadeed.com/article/aligning-list-icons/).
