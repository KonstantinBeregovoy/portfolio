---
title: 'Firefox 157: 4 features worth knowing'
description: 'Firefox 157: at-rule() in @supports, overscroll-behavior: chain, a change in Animation.reverse().'
date: 2026-10-10
kind: news
tags: ['web-standards', 'frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7514628601196224512/
featured: false
---

![Firefox 157, 4 features worth knowing: at-rule() in @supports, overscroll-behavior: chain, Animation.reverse(), ML-KEM and navigate behind flags.](images/firefox-157/1.jpg)

## `at-rule()` in `@supports`

Tests whether the browser supports a given at-rule, for example `at-rule(`@scope`)`. Also works in the `supports()` function of `@import`. Support: Chrome and Edge 148+, Firefox 157, not yet in Safari.

## overscroll-behavior: chain

Scrolling passes to another scrollable area, but without the default overscroll effect, like the bounce. Support: Chrome and Edge 150+, Firefox 157, not supported in Safari.

## A change in `Animation.reverse()`

It now plays the animation when playbackRate is 0. The method itself works in all browsers. In Firefox 157 this is a fix to match the spec.

## Behind flags

ML-KEM in Web Crypto and the navigate option for notifications. ML-KEM is already in Chrome, experimental in Firefox. The navigate option is already in Safari, behind a flag in Firefox, not yet in Chrome.

## My take

`at-rule()` is a handy small tool for checking support of new CSS features. chain fixes a long-standing annoyance with nested scrolling. The `Animation.reverse()` fix is quiet, but check any code that relies on it. ML-KEM and navigate are still too raw for production.
