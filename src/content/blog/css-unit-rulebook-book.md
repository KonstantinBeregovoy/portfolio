---
title: 'After 15 years in frontend, I thought I knew CSS units'
description: 'Then I hit a bug in production: a breakpoint fired at the wrong width. I started rechecking every unit, and it became a reference site and my first book, CSS Unit Rulebook.'
date: 2026-11-11
kind: post
tags: ['frontend', 'accessibility']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7526228264789651456/
featured: false
---

![CSS Unit Rulebook: the book cover and an inside page.](images/css-unit-rulebook-book/1.jpg)

Then I hit a bug in production.

A breakpoint fired at the wrong width. I was sure that html { font-size: 20px } moves an em breakpoint. It doesn’t. Inside a media query, em comes from the browser’s settings, not from your CSS. If someone raised the font size in their settings, your 40em fires at a different width than you planned. It’s on page 27, in the image.

If I was wrong here, where else?

I started rechecking other units. And I remembered an old problem: a 100vh block on a phone slid under the browser toolbar. Back then I just patched it and never asked why. Now I know: vh is measured against the screen with the toolbar hidden, not against what you actually see.

Somewhere along the way, I had an idea: build a reference where nothing is taken on trust.

Every claim about browser behavior in it is backed by an automated Playwright test, with the engine and version. And the site itself is tested in Chromium, Firefox, and WebKit.

That became a reference site.

And now my first book: CSS Unit Rulebook. 106 pages, paperback and Kindle.

All 63 units. For each one: the formula, what changes the value, when to reach for it, and where it lets you down. Plus a chapter on accessibility: units decide whether a page survives 200% text zoom and a 320px screen.

I work on production code the same way: measure first, assume nothing.

Team px or team em for breakpoints?

[The book on Amazon](https://www.amazon.com/dp/B0HR65PS11) and [the site](https://units.bereg.dev/).
