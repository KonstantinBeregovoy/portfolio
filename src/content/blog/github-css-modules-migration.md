---
title: 'GitHub has fully moved off CSS-in-JS'
description: 'GitHub has fully moved off CSS-in-JS. According to the authors, nothing broke along the way. The Primer team (the design system behind GitHub’s UI) wrote up how they did it.'
date: 2026-10-12
kind: post
tags: ['frontend', 'leadership']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7515339213597491201/
featured: false
---

![GitHub: 100% CSS Modules. One component at a time, feature flag, visual regression tests, gradual rollout, compatibility wrapper. 55% less time to server-render a page.](images/github-css-modules-migration/1.jpg)

GitHub has fully moved off CSS-in-JS. According to the authors, nothing broke along the way.

The Primer team (the design system behind GitHub’s UI) wrote up how they did it. I read it for the process more than the performance numbers.

## Why they did it

Around 2023, some pages started carrying many more components, and CSS-in-JS couldn’t keep up. Pages loaded more slowly because styles initialized on the client. SSR got slower. Style updates grew with each added component.

## What they picked

CSS Modules. Styles sit in a CSS file next to the component, class names are local, and there is no runtime on the client or the server.

## How they moved

One component at a time. Each got a new file with the styles, plus a feature flag to switch between old and new. Existing visual regression tests compared snapshots. Then the flag went to the team, then to GitHub staff, then to everyone.

The team completed all Primer components by December 2024. Rendering a page on the server took 55% less time, and components on a page initialized 25% faster.

## The sx problem

sx was the main way to style Primer components. It had good TypeScript support, worked with design tokens, and kept styles next to the component. It also cost a lot at runtime and scaled badly as component count grew.

GitHub’s own code had thousands of these. So the team shipped a wrapper package, primer/styled-react. Code that still used sx imported from it. Everything else imported straight from primer/react and got the speedup.

## The long tail

The sx work started in April 2025, peaking at about 7,760 props. A VS Code plugin and a codemod did most of it, with manual review. A rotation of 8 engineers migrated 6,419 props in 6 months. Some pages saw SSR gains of 1% to 22%.

In April 2026, 895 props were left. Two engineers and many Copilot coding agents finished them in three weeks.

## Themes

GitHub has seven themes, each with a high-contrast variant, and they all ran on styled-components. That took another two months and was behind another feature flag.

Since June 2026, the main site has run on 100% CSS Modules. sx, styled-components, and styled-system have been removed.

## My take

What stands out to me is how dull the method was. Feature flags, visual tests, a compatibility wrapper, a slow rollout. No big bang.

The wrapper matters most, I think. Old and new code lived side by side, so the rest of GitHub could keep shipping while the migration ran.

Then the agents. Three weeks for the last 895 props is impressive. But I read it as working because a clear migration pattern and a way to catch regressions already existed. An agent speeds up mechanical work when a safety net is in place. Without one, you just break things faster.

That’s why a design system is a good place to start this kind of change. One team changes the foundation, and every product team benefits.
