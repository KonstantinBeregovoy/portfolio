---
title: 'Accessibility is not a checkbox. It’s a spectrum'
description: 'Lighthouse gives you a 100/100 accessibility score? That’s great. But it’s only the starting point. I’ve spent a lot of time analyzing why perfect metrics often mask a broken experience for real users.'
date: 2026-07-14
kind: post
tags: ['accessibility']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7482774134033403904/
featured: false
---

![A cat at a developer's desk says "I have paws" under the signs WCAG and Lighthouse 100%.](images/accessibility-is-a-spectrum/1.jpg)

Lighthouse gives you a 100/100 accessibility score? That’s great. But it’s only the starting point.

I’ve spent a lot of time analyzing why perfect metrics often mask a broken experience for real users. I’ve realized that we talk about "accessibility" as a black box, but it is actually three distinct layers:

1. WCAG Accessibility (Component Level)

   This is what Lighthouse catches: alt tags, labels, headings, contrast, and keyboard navigation. These are rigid rules.

   ✅ Essential. But not enough.

2. Architectural Accessibility (Page Level)

   Even if every component is valid, the combination can fail.

   ❌ Jumping heading hierarchy (h1 to h3, no h2).

   ❌ Incorrect nesting (interactive elements inside links).

   ❌ Toasts disappearing before screen readers finish.

   ❌ Missing landmarks (main, nav, article).

   This isn't a metric. This is about how your complex application works as a whole.

3. Neurodivergent Accessibility (Beyond WCAG)

   The most overlooked category. It’s about designing for how different brains process information:

   🧠 ADHD: Needs progressive disclosure and minimized distractions.

   🧠 Dyslexia: Needs specific font settings, spacing, and readability, not just contrast.

   🧠 Colorblindness: Needs icons and symbols, not just color-coded status indicators.


## Why does this matter?

Disability is often not a person’s limitation. It’s a conflict between their capabilities and the product design. A screen reader failing because of broken hierarchy is a design flaw, not a user limitation.

My Practical Checklist:

❌ Don't rely solely on automated Lighthouse scores.

✅ Audit manually: focus order, semantic hierarchy, and nesting.

✅ Seek feedback from a diverse range of users (ADHD, dyslexia, etc.).

✅ Move beyond standard WCAG compliance toward inclusive engineering.

Standard compliance is the minimum. Real accessibility is ensuring that every human can navigate your product as naturally as you do.

Which layer of accessibility do you find most overlooked in your current projects? I’m putting my money on "Architectural." 🚀
