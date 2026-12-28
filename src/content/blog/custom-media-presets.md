---
title: 'Stop guessing input type by screen width'
description: 'Daniel Schwarz shared reusable @custom-media presets. Named media queries for any project. The problem: Media conditions are long and get copied across files.'
date: 2026-11-03
kind: post
tags: ['frontend', 'web-standards']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7523398288868261888/
carousel:
  label: 'Stop guessing input type by screen width'
  slides:
    - src: /blog/custom-media-presets/slide-01.webp
      alt: 'Stop guessing input type by screen width. Named media queries for input type, breakpoints and HDR.'
    - src: /blog/custom-media-presets/slide-02.webp
      alt: 'The problem: long conditions copied across files. (hover: none) and (pointer: coarse) becomes @media (--touch).'
    - src: /blog/custom-media-presets/slide-03.webp
      alt: 'The presets: --mouse, --touch, --stylus, --air, --dpad, --from-N and --true-hdr, with the media condition for each.'
    - src: /blog/custom-media-presets/slide-04.webp
      alt: 'Native support: not in any browser by default. Firefox 148: disabled by default. Chrome: only an Intent to Prototype. Safari: no position yet.'
    - src: /blog/custom-media-presets/slide-05.webp
      alt: 'Two ways to use it today: PostCSS with the postcss-custom-media plugin, or container style queries.'
    - src: /blog/custom-media-presets/slide-06.webp
      alt: 'My take: names beat conditions. Screen width was never a good proxy for input type.'
featured: false
---

Daniel Schwarz shared reusable `@custom-media` presets. Named media queries for any project.

The problem:

Media conditions are long and get copied across files. (hover: none) and (pointer: coarse) is hard to read in review and easy to mistype.

What it gives you:

One definition per project, with a name that says what it means.

`@media (--touch)` instead of a long condition. Input type is detected by hover and pointer.

Ready breakpoints and an HDR check, so the team does not invent its own.

The presets:

Input: `--mouse`, `--touch`, `--stylus`, `--air`, `--dpad`. Each one is a hover and pointer combo.

`--touch` is (hover: none) and (pointer: coarse).

The author uses any-hover and any-pointer only as an addition, to catch secondary inputs like a touch screen with a mouse.

Breakpoints: 13 of them, `--from-360` to `--from-1560`, in 100px steps. Each one is (width >= Npx).

HDR: `--true-hdr` is (dynamic-range: high) and (color-gamut: p3).

## Native support: not yet

No browser supports `@custom-media` by default.

Firefox 148 has it, but it's disabled. You have to turn it on in about:config.

Chrome has only an Intent to Prototype with no recent progress. Safari has no position yet.

You can't write it in plain CSS and ship it today.

How to use it today:

1. PostCSS. The postcss-custom-media plugin compiles `@custom-media` into regular `@media` at build time. Works in all browsers.
2. Container style queries. Define each preset as a custom property in `:root` via `@media`, then check it with `@container style()`. No build step. Needs Chrome 111+, Safari 18+, Firefox 151+. Limits: it can't style `:root` itself, and you can't combine container and media in one condition. Nesting works.

## My take

Names beat conditions. "`--touch`" is clear in review at once.

Screen width was never a good proxy for input type. A big tablet is still touch. A small laptop still has a mouse.

For production, I would pick PostCSS. The code stays in native syntax, and the build step can go away when browsers catch up.

I'd also use `--true-hdr` in my hdr-glow project: serve HDR images only where the screen can show them.
