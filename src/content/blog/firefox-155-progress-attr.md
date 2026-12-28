---
title: 'Firefox 155: progress() is Baseline, attr() on any property is not yet'
description: 'Firefox 155 shipped this week. Buried in the changelog are two CSS functions that finally answer a question I get from other frontend leads: can we ditch JS for value-driven styling yet?'
date: 2026-09-05
kind: news
tags: ['web-standards', 'frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7502005941962469376/
featured: false
---

![Same release, different finish lines. progress(): Baseline newly available. attr() on any property: not in stable Safari yet.](images/firefox-155-progress-attr/1.jpg)

Firefox 155 shipped this week. Buried in the changelog are two CSS functions that finally answer a question I get from other frontend leads: can we ditch JS for value-driven styling yet?

Short answer: closer than ever, but not all the way.

`progress()` just crossed the finish line. It returns how far a value sits between two points, so `progress(100cqw, 300px, 900px)` gives you a ratio you can feed into `calc()`. Chrome shipped it in 138, Safari in 26, and now Firefox 155 closes the gap. That's Baseline Newly Available as of this release. All four evergreen browsers, confirmed.

`attr()` on any property is not there yet. Firefox 155 lets you write width: `attr(data-size px)` outside of content, with real fallback values and unit types. Chrome has supported this since version 133. Safari does not, not even close: it's sitting in Safari Technology Preview only, no stable ship date announced. So this one stays behind an `@supports` check for now.

The combo is the actual story. Pair `attr()` with `progress()` and you get styling driven entirely by HTML data, calculated relative to a range, zero JavaScript. That's the pattern worth prototyping now in Chrome and Firefox, with a graceful fallback for Safari users.

Here's the thing about Baseline: it's not a single "is this new" checkbox. Two features can ship in the same release and land on opposite sides of the line. `progress()` is safe for production today. `attr()` on arbitrary properties is a Chrome/Firefox bet for now, worth wrapping in `@supports` until WebKit catches up.

What's your rule for adopting a feature that two out of three evergreen browsers support? Ship behind `@supports`, or wait for all three?
