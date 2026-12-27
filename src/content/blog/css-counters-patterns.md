---
title: 'CSS Counters: 3 advanced architectural patterns'
description: 'Why do we keep writing .map(), calculating indices, and overloading React state when the browser can handle it natively?'
date: 2026-06-09
kind: post
tags: ['frontend', 'accessibility']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7470003109025513472/
carousel:
  label: 'CSS Counters: 3 advanced architectural patterns'
  slides:
    - src: /blog/css-counters-patterns/slide-01.webp
      alt: 'Stop using JavaScript for counting. The hidden power of native CSS Counters.'
    - src: /blog/css-counters-patterns/slide-02.webp
      alt: 'The browser layout pipeline: counters are dynamic integer variables kept by the rendering engine during the layout phase.'
    - src: /blog/css-counters-patterns/slide-03.webp
      alt: 'CSS Counters vs. JS state: execution phase, component re-renders and handling hidden elements.'
    - src: /blog/css-counters-patterns/slide-04.webp
      alt: 'The "+n items" UI challenge: how do you build a dynamic tag shortener?'
    - src: /blog/css-counters-patterns/slide-05.webp
      alt: 'The secret: counter properties have no effect on elements that do not generate layout boxes, such as display: none.'
    - src: /blog/css-counters-patterns/slide-06.webp
      alt: 'The dynamic shortener recipe: pass the total through a custom property and let the layout engine count down the visible boxes.'
    - src: /blog/css-counters-patterns/slide-07.webp
      alt: 'Native DOM countdowns: CSS now knows how to count in reverse natively.'
    - src: /blog/css-counters-patterns/slide-08.webp
      alt: 'The syntax trap: my-counter reversed is an error. The correct notation is reversed(my-counter).'
    - src: /blog/css-counters-patterns/slide-09.webp
      alt: 'The countdown recipe: two lines of CSS, the code and the output.'
    - src: /blog/css-counters-patterns/slide-10.webp
      alt: 'The Safari accessibility trap: list-style: none removes list semantics.'
    - src: /blog/css-counters-patterns/slide-11.webp
      alt: 'Restoring semantics: an explicit ARIA list role overrides WebKit''s visual stripping.'
    - src: /blog/css-counters-patterns/slide-12.webp
      alt: 'The modern CSS counter checklist: let layout do the math, count down natively, keep semantics.'
    - src: /blog/css-counters-patterns/slide-13.webp
      alt: 'Are you still using JavaScript for numbering?'
featured: false
---

Why do we keep writing .map(), calculating indices, and overloading React state when the browser can handle it natively?

In 2026, deep CSS knowledge isn't just about styling buttons; it's about system architecture and performance. Take CSS Counters, for example. Many still see them as a relic for numbering headings, but the specification has evolved significantly.

Did you know the browser can automatically count rendered DOM elements and trigger a countdown, adapting to list filtering without a single line of JavaScript? The native `reversed()` function makes this possible.

Moreover, CSS counters operate at the browser's layout tree level (box-model). They automatically bypass elements with display: none, allowing you to create incredible UI patterns while keeping the DOM clean.

In this carousel, I've gathered 3 advanced architectural patterns for CSS Counters to help you cut down on unnecessary JS code:

- Slide 2: How the `reversed()` magic actually works for countdowns.
- Slide 4: Building a dynamic "+n hidden items" shortener purely with CSS.
- Slide 6: The WebKit architectural "blind spot": why Safari breaks Accessibility (screen readers) with custom numbering and how to easily fix it with `role="list"`.

Pro-Tip on Syntax: Many developers instinctively write counter-reset: my-counter reversed;, but the W3C spec requires the functional notation: `counter-reset: reversed(my-counter)`;. Otherwise, the browser thinks you're creating two separate counters initialized at zero, and the countdown magic won't work!

Swipe through the cards, use them consciously, and don't forget about semantics!

Fellow engineers, what other native platform features do you think we've forgotten in the era of framework dominance? Share your thoughts below!
