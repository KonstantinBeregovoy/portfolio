---
title: 'You don''t need to pair initial-scale with width=device-width anymore'
description: 'Declan Chidlow and Peter-Paul Koch (PPK) both tested this earlier this month, within hours of each other. Their conclusion: <meta name="viewport" content="width=device-width"> is enough.'
date: 2026-09-16
kind: post
tags: ['frontend', 'web-standards']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7505953678961594369/
featured: false
---

![initial-scale is no longer needed. Before: width=device-width, initial-scale=1.0. After: width=device-width. Minus 19 bytes per HTML document.](images/initial-scale-no-longer-needed/1.jpg)

Declan Chidlow and Peter-Paul Koch (PPK) both tested this earlier this month, within hours of each other. Their conclusion: `<meta name="viewport" content="width=device-width">` is enough. No initial-scale=1.0 needed.

Here's the backstory. When the original iPhone launched in 2007, it rendered full desktop sites and let you zoom and pan. Apple introduced the viewport meta tag so sites could scale properly for the small screen. width=device-width set the layout viewport. But there was a catch: orientation changes didn't update that viewport width. Back in 2010, PPK found that adding initial-scale=1 fixed that bug. So both declarations became standard practice, and stayed that way for over a decade, across frameworks, boilerplates, and MDN itself.

Tests earlier this month show modern Safari now handles orientation changes correctly with width=device-width alone. The 2010 workaround is obsolete in current Safari. That's 19 bytes off your HTML head.

What gets me isn't the byte count. It's how long a fix for a browser bug outlives the bug itself. We use browser support policies to decide when we can adopt new features. We should use them to decide when we can retire old workarounds, too. This is exactly that kind of quiet debt. It's easy to keep copying a setting long after we've forgotten why it was added. Nobody questions that directive in the viewport tag because nobody remembers why it's there.

Worth testing in the browsers your project actually supports, then updating your boilerplate if it holds.
