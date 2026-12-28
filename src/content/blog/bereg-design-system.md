---
title: 'I built my own design system'
description: 'For 15 years, I was on the receiving end of design. This month I built my own design system. Photoshop, Sketch, then Figma.'
date: 2026-11-18
kind: post
tags: ['frontend', 'accessibility']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7528754308327305216/
carousel:
  label: 'I built my own design system'
  slides:
    - src: /blog/bereg-design-system/slide-01.webp
      alt: 'The other side of design. For 15 years I was on the receiving end of design. This month I built my own design system.'
    - src: /blog/bereg-design-system/slide-02.webp
      alt: 'Many projects. One look: Portfolio, HDR Glow, Plain A11y, CSS Unit Rulebook.'
    - src: /blog/bereg-design-system/slide-03.webp
      alt: 'Tokens first. Everything else from them: tokens, Figma variables, CSS and React components.'
    - src: /blog/bereg-design-system/slide-04.webp
      alt: 'Rules: 7:1 text contrast in both themes, a strict 4px scale, special cases stay in the project.'
    - src: /blog/bereg-design-system/slide-05.webp
      alt: 'Publishing to npm. Perimeter 81: two of us and long hours in the docs. Bereg DS: just me, in much less time.'
    - src: /blog/bereg-design-system/slide-06.webp
      alt: 'My take: the decisions were mine. AI saved the time to search and understand. npm i bereg-ds, ds.bereg.dev.'
featured: false
---

For 15 years, I was on the receiving end of design.

This month I built my own design system.

Photoshop, Sketch, then Figma. I opened them to check spacing, copy a color, export an icon.

This time I had to make the files myself.

## Why

I build a lot of small projects: my portfolio, HDR Glow, CSS Unit Rulebook, Plain A11y.

Each has its own idea, but they all come from me.

After a few of them, I caught myself copying CSS from one project to the next.

I wanted them to feel like one product. So I made Bereg DS.

## What it is

One set of tokens. Figma variables, CSS and React components are built from it.

A strict 4px scale. If a project needs something special, it stays in that project.

Text contrast of at least 7:1 in dark and light themes. Tests check it.

It's on npm. [Docs](https://ds.bereg.dev), [npm](https://www.npmjs.com/package/bereg-ds), [GitHub](https://github.com/KonstantinBeregovoy/bereg-ds).

## What was new for me

Building a Figma library: variables, modes, scopes, publishing.

I had used npm before. At Perimeter 81, a colleague and I published our team's design system. He had done it before. I read the docs and wrote the instructions. It took us a while.

This time I did it alone, in much less time.

## My take

The decisions were mine: the scale, the contrast, what goes into the system and what stays out.

AI saved me the time I used to spend searching docs and figuring out why each step is needed.

Next time I won't need the help.
