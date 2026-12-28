---
title: 'Custom text carets can break accessibility without anyone noticing'
description: 'CSS properties caret-color, caret-shape, and caret-animation give full control over the text cursor. But this control has a cost for users.'
date: 2026-11-28
kind: post
tags: ['accessibility', 'frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7532423398656847872/
featured: false
---

![Style the caret. Keep it accessible. Contrast at least 3:1, fast flashing can fail WCAG 2.3.1, custom styles override OS caret preferences.](images/custom-caret-accessibility/1.jpg)

CSS properties caret-color, caret-shape, and caret-animation give full control over the text cursor. But this control has a cost for users.

For many users, the caret is the only focus indicator in a text field. With caret browsing (F7 in Chrome and Firefox), people use it to move through the whole page.

## Contrast

A custom caret needs at least 3:1 contrast against the colors next to it (WCAG 1.4.11). caret-color defaults to currentColor, so a low-contrast text color is enough to fail.

## Blinking

caret-animation lets you animate the caret with keyframes. Fast blinking can break WCAG 2.3.1 on flashes. Caret size and zoom level change the result.

## User settings

macOS has "Prefer Non-Blinking Cursor". Windows has a text cursor indicator. Sara Soueidan tested both in browsers. Custom caret styles override these preferences, and CSS can't even detect them. Users set them for a reason.

## Support

caret-color works in all modern browsers. caret-shape and caret-animation work only in Chromium.

## My take

Treat the caret like a system control. Change it only when you have a real reason.

Scope caret-color to editable elements so you don't change the navigation caret.

Put custom animation inside prefers-reduced-motion: no-preference.

Always add a clear focus indicator besides the caret. A caret alone can't pass Focus Appearance (2.4.13).
