---
title: 'Time to a typeable page on Claude dropped from 3.1s to 0.55s (p75)'
description: 'Users said it felt slow. And some of what slowed it down was invisible to standard metrics like CLS. Layout shifts that CLS never saw.'
date: 2026-10-17
kind: post
tags: ['frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7517194935322910720/
carousel:
  label: 'Time to a typeable page on Claude dropped from 3.1s to 0.55s (p75)'
  slides:
    - src: /blog/claude-typeable-page-performance/slide-01.webp
      alt: 'Claude.ai performance. Time to a typeable page: 0.55 s at p75, down from 3.1 s.'
    - src: /blog/claude-typeable-page-performance/slide-02.webp
      alt: 'Layout shifts CLS never saw: one shift scores 0.008, the "good" CLS threshold is 0.1. 31% of page loads moved something after the page was usable.'
    - src: /blog/claude-typeable-page-performance/slide-03.webp
      alt: 'One selector, every change: :root:has() added 24 ms to each DOM change.'
    - src: /blog/claude-typeable-page-performance/slide-04.webp
      alt: 'Chrome prerender, wrong height: a 56 px footer disappears on Enter, and the composer drops about 10 px.'
    - src: /blog/claude-typeable-page-performance/slide-05.webp
      alt: 'My take: a green CLS only tells you about the shifts CLS can see.'
featured: false
---

Users said it felt slow. And some of what slowed it down was invisible to standard metrics like CLS.

1. Layout shifts that CLS never saw.

   Sidebar rows popped in after load. Each shift scored about 0.008. The "good" CLS threshold is 0.1. So the metric stayed green.


The team went to the Layout Instability API directly and mapped every shift to a named region (sidebar, transcript). Result: 31% of page loads moved something after the page was already usable.

2. One selector, 24 ms per DOM change.

   A single `:root:has()` selector added 24 ms to every DOM change. Counting style recalculations found it.

3. Chrome prerender with the wrong height.

   While you type a URL, Chrome prerenders the page at the current tab height. On a managed Chrome, the new tab page has a 56 px footer. After you press Enter, the footer disappears, and the page resizes about 100 ms later. The composer dropped by about 10 px.


Headless Chrome has no browser UI, so the layout tests could not catch it. A teammate's screen recording did.

## My take as a Frontend Engineer

A green CLS only tells you about the shifts CLS can see.

Tiny shifts under the threshold, the cost of one selector, browser behavior outside your code: none of it shows up on a standard dashboard.

Measure what the user feels, by region and by phase. Then you can fix it.
