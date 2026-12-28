---
title: 'Web Performance Calendar 2026 is live'
description: 'Web Performance Calendar 2026 is live: a new web performance article every day in December. December is full of developer advent calendars.'
date: 2026-12-10
kind: post
tags: ['frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7536749261930168320/
carousel:
  label: 'Web Performance Calendar 2026 is live'
  slides:
    - src: /blog/web-performance-calendar-2026/slide-01.webp
      alt: 'Web Performance Calendar 2026. A new perf article every day in December. 4 articles I would read first.'
    - src: /blog/web-performance-calendar-2026/slide-02.webp
      alt: 'Web components get DevTools tracks. Tuppence, by Den Odell, adds them with one import.'
    - src: /blog/web-performance-calendar-2026/slide-03.webp
      alt: 'Your trace can lie: setTimeout costs 6 to 26x more while tracing, DOM inserts 11 to 21x with invalidation tracking on. By Jacob Groß.'
    - src: /blog/web-performance-calendar-2026/slide-04.webp
      alt: 'INP does not see WebMCP: a normal click is recorded as 208 ms, 60 WebMCP tool calls in Chrome leave 0 entries. By Aditya Reddy.'
    - src: /blog/web-performance-calendar-2026/slide-05.webp
      alt: '11 questions, no answers yet: agents in RUM, what is fast for AI, why Core Web Vitals pass rates stopped growing.'
    - src: /blog/web-performance-calendar-2026/slide-06.webp
      alt: 'Also in the calendar: Not the Performance Guy, Welcome to the UX Speed Museum, Server-aware partial updates, Putting Field Data Within Reach.'
featured: false
---

Web Performance Calendar 2026 is live: a new web performance article every day in December.

December is full of developer advent calendars. This one is useful for both your projects and your own growth, and I almost missed it. The project is run by Stoyan Stefanov, and nine articles are already out.

Four I would read first:

## Web components finally get their own DevTools tracks

React and Angular already show component updates in the Chrome Performance panel. Lit, Stencil and plain custom elements did not. Den Odell built Tuppence for that: one import, and you see which component rendered, what triggered it, which props changed and which renders were wasted.

## Your DevTools trace can lie to you and your agent

Jacob Groß measured how much tracing itself adds. setTimeout looks 6 to 26 times more expensive. With invalidation tracking on, DOM inserts look 11 to 21 times slower. An AI agent reads that trace, "fixes" the overhead and reports a win that never happened.

## INP does not see work done through WebMCP

Aditya Reddy tested it. A normal 210 ms click shows up as 208 ms in Chrome, Firefox and WebKit. In Chrome, 60 WebMCP tool calls, some of them slow, left zero Event Timing entries. If agents use your site through tools, you have to time those calls yourself.

## 11 questions nobody has answered yet

Tammy Everts asks instead of answering. Should agent traffic count in RUM? What does "fast" mean for an AI that thinks before it answers? Why did Core Web Vitals pass rates stop growing?

## My take

I picked these four because of one question: can we trust what we measure? Den Odell gives visibility where there was none. The other three show where the numbers are wrong or missing, and agents make that gap bigger. Before I optimize anything, I want to be sure the profile shows the real problem.
