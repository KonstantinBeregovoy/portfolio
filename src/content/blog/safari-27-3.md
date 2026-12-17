---
title: 'Safari 27.3: 6 features worth knowing'
description: 'A big release: 87 new features and 435 bug fixes. closedby, popover="hint", @function and if(), typed attr(), corner-shape and interactive-widget.'
date: 2026-12-16
kind: news
tags: ['web-standards', 'frontend']
linkedin: 'https://lnkd.in/p/dqPsMJyS'
carousel:
  label: 'Safari 27.3'
  slides:
    - src: '/blog/safari-27-3/slide-01.webp'
      alt: 'Safari 27.3: 6 features worth knowing. Big release: 87 features, 435 fixes. Temporal is now in every major browser.'
    - src: '/blog/safari-27-3/slide-02.webp'
      alt: 'Now in all browsers: closedby on dialog, popover="hint", Temporal.'
    - src: '/blog/safari-27-3/slide-03.webp'
      alt: '@function and if(): background: if(style(--variant: danger): crimson; else: royalblue). Chromium 139+, Firefox not yet, Safari 27.3.'
    - src: '/blog/safari-27-3/slide-04.webp'
      alt: 'Typed attr(): background: attr(data-color type(<color>), gray). Chromium 133+, Firefox 155+, Safari 27.3.'
    - src: '/blog/safari-27-3/slide-05.webp'
      alt: 'corner-shape: round, squircle, square, bevel, scoop, notch, superellipse(). Chromium 139+, Firefox Nightly only, Safari 27.3.'
    - src: '/blog/safari-27-3/slide-06.webp'
      alt: 'interactive-widget: resizes-visual (default), resizes-content, overlays-content. Mobile: Chrome 108+, Firefox 133+, Safari 27.3.'
    - src: '/blog/safari-27-3/slide-07.webp'
      alt: 'Also shipped: content in ::marker, random-item(), using, import defer, streaming fetch() uploads, Threaded Animations, Adaptive Dark Mode.'
    - src: '/blog/safari-27-3/slide-08.webp'
      alt: 'My take: closedby and popover="hint" work in all three engines. Use them today.'
featured: false
draft: false
---

A big release: 87 new features and 435 bug fixes.

Temporal now works in every major browser. I wrote about it yesterday, link in the comments.

## closedby on dialog.

Controls what closes a dialog: `any`, `closerequest` or `none`. With `closedby="any"` a click outside closes it. No JS needed.

Support: Chrome and Edge 134+, Firefox 141+, Safari 27.3.

## popover="hint".

For tooltips. A hint closes only other hints, so an open menu with `popover="auto"` stays open.

Support: Chrome and Edge 133+\*, Firefox 149+\*, Safari 27.3.

## @function and if().

`@function` lets you write your own CSS functions. `if()` adds conditions with `media()`, `supports()` or `style()`, plus an `else` fallback.

```css
background: if(style(--variant: danger): crimson; else: royalblue);
```

Support: Chrome and Edge 137+ for `if()`, 139+ for `@function`, Safari 27.3. Not in Firefox yet.

## Typed attr().

`attr()` now works in any property. You can set a type and a fallback.

```css
background: attr(data-color type(<color>), gray);
```

Support: Chrome and Edge 133+, Firefox 155+, Safari 27.3.

## corner-shape.

Changes the shape of `border-radius` corners: `round`, `squircle`, `square`, `bevel`, `scoop`, `notch` and `superellipse()`.

Support: Chrome and Edge 139+, Safari 27.3. Firefox has it only in Nightly.

## interactive-widget.

A viewport meta key. It sets what the on-screen keyboard does to the page: `resizes-visual` (default), `resizes-content` or `overlays-content`.

Support: Chrome for Android 108+, Firefox for Android 133+, Safari 27.3.

## Also shipped.

content in `::marker`, `random-item()`, `using` declarations, `import defer`, streaming `fetch()` uploads, Threaded Animations, Adaptive Dark Mode.

## My take

`closedby` and `popover="hint"` now work in all three engines. Use them today.

`@function`, `if()` and `corner-shape` still need a fallback for Firefox.

With `interactive-widget`, iOS can now handle the keyboard the same way as Android.

\* Partial support at first. Full support from Chrome and Edge 151, Firefox 153.

## Links

- [WebKit Features for Safari 27.3](https://webkit.org/blog/18661/webkit-features-for-safari-27-3/)
- [My post about Temporal](https://lnkd.in/p/dyzEr_ba)
