---
title: 'Why your page stays blank longer than it should'
description: 'Most people blame slow sites on heavy images or bloated JavaScript. Often the real cause sits earlier. In the critical rendering path.'
date: 2026-08-31
kind: post
tags: ['frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7500170758254682112/
carousel:
  label: 'Why your page stays blank longer than it should'
  slides:
    - src: /blog/critical-rendering-path/slide-01.webp
      alt: 'Web performance: why your page stays blank longer than it should.'
    - src: /blog/critical-rendering-path/slide-02.webp
      alt: 'The browser doesn''t paint whenever it wants. No DOM plus CSSOM means no Render Tree, no Layout, no Paint.'
    - src: /blog/critical-rendering-path/slide-03.webp
      alt: 'What breaks it most often: wrong tag order in head, multiple blocking CSS files, @import in stylesheets, early synchronous scripts, early third parties.'
    - src: /blog/critical-rendering-path/slide-04.webp
      alt: 'What actually moves the needle: fewer font variants, fewer requests and a cleaner order.'
    - src: /blog/critical-rendering-path/slide-05.webp
      alt: 'Where to start today: open the Network tab, disable cache and hard reload, check what loads before Start Render, look at CSS and sync scripts at the top.'
    - src: /blog/critical-rendering-path/slide-06.webp
      alt: 'Your turn: what''s the last render-blocking thing you found hiding in someone''s <head>?'
featured: false
---

Most people blame slow sites on heavy images or bloated JavaScript.

Often the real cause sits earlier. In the critical rendering path.

The browser doesn't paint "whenever." It follows a strict chain. HTML gets parsed. CSS blocks rendering the moment it's found, especially in `<head>`. No DOM + CSSOM, no Render Tree, no Paint. User stares at a white screen.

## What breaks it most often

Wrong tag order in `<head>`. Multiple blocking CSS files. `@import` inside stylesheets (almost always bad). Synchronous scripts sitting too high. Third parties loading too early.

## What actually moves the needle

A few years back I cut a project from four font variants down to one, moved everything to Google Fonts, and reworked how and where the CSS was loading from. No dramatic rewrite. Just fewer requests and a cleaner order. The difference was visible immediately, faster Start Render. Sometimes the win isn't in the framework or the bundler. It's in how many fonts you actually need and where your CSS comes from.

## Where to start today

Open DevTools → Network. Disable cache, hard reload. Check what loads before Start Render. Look hard at CSS and sync scripts at the top.

Critical path is the foundation. Compress images all you want. If the browser is still waiting on blocking CSS, your user waits with it.

What's the last render-blocking thing you found hiding in someone's `<head>`?
