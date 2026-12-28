---
title: 'The hard part about toast notifications isn''t the fade-in animation. It is the accessibility'
description: 'Everyone can throw together a div that fades in and out. The hard part is managing screen reader announcements, keyboard focus, and queue behavior when five toasts fire at once.'
date: 2026-09-02
kind: post
tags: ['accessibility', 'frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7500827720252325889/
featured: false
---

<video src="/blog/toast-queue-accessibility/video.mp4" poster="/blog/toast-queue-accessibility/poster.jpg" controls playsinline preload="none" width="1866" height="720" style="max-width: 100%; height: auto" aria-label="Screen recording: toast notifications appear one after another in the toast-queue playground"></video>

Everyone can throw together a div that fades in and out. The hard part is managing screen reader announcements, keyboard focus, and queue behavior when five toasts fire at once.

That is exactly what toast-queue by André Ruffert solves.

It is a framework-agnostic JavaScript library. No React or Vue lock-in. You simply create a queue, call .add(), and the library handles the rest.

## Progressive enhancement by default

Built on modern browser APIs like `ariaNotify()`, with a polyfill fallback (@github/arianotify-polyfill). If the API isn't there, the toast still renders and works. It just quietly loses the fancy part.

## Flexible input, sane defaults

.add('text') for a simple message. .add({ title, description }) for something richer. Add an action object, and you get a button with its own onClick. Queue-level config (position, duration, visibleLimit) and per-toast overrides both exist, so global consistency doesn't block local exceptions.

## Critical toasts can refuse to auto-dismiss

Duration isn't auto-calculated from text length; you set it manually per toast or per queue. But set it to 0, and the toast stays until the user closes it or your app dismisses it programmatically:

```js
toastQueue.add(
 { title: 'Confirmation required', description: 'This action cannot be undone.' },
 { duration: 0 }
 );
```

Combine that with dismissible: true (default), and you get exactly the pattern important notifications need: stays visible, closes only on click.

## Styling stays yours

The library ships behavior and accessibility primitives, not a design system. data-part attributes (toast, icon, actions, close-button) give you CSS hooks. Two optional presets (list, stacked) if you don't want to build layout from scratch.

## My take

What I like here is the split of responsibility. The library owns the part that's genuinely hard to get right (queue lifecycle, screen reader timing, visible limits when toasts pile up). It doesn't touch the part every design system wants control over (visual style). That's the right boundary for a primitive like this.

I'm usually cautious about pulling in a dependency for something I could build myself. But this is a case where a library can earn its place. The nuances (duration per toast, forcing manual dismissal for critical messages, screen reader timing) are easy to get wrong when you build it in-house on a deadline. If you have the time to handle those edge cases properly yourself, great. If not, this is a solid one to reach for instead of reinventing it half-correctly.

Alternatives worth knowing: react-hot-toast and Sonner if you're all-in on React and want opinionated visuals out of the box. Radix Toast if you want unstyled primitives but are fine with React-only. toast-queue's niche is framework-agnostic plus accessibility-first, which is a smaller list.
