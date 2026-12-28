---
title: 'The AI cost of JavaScript frameworks: same app, same model, 12 stacks'
description: 'Same app. Same AI model. 12 stacks. The bill differs by almost 2x. The AI cost of JavaScript frameworks. A benchmark: Opus 5.5 (high effort) built a Pokémon browser on PokéAPI with search and filters.'
date: 2026-10-31
kind: post
tags: ['ai-tooling', 'frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7522263824821903360/
carousel:
  label: 'The AI cost of JavaScript frameworks: same app, same model, 12 stacks'
  slides:
    - src: /blog/ai-cost-of-js-frameworks/slide-01.webp
      alt: 'AI cost of JS frameworks. Same app, 12 stacks, almost 2x the bill. A screenshot of the Pokémon browser the agents built.'
    - src: /blog/ai-cost-of-js-frameworks/slide-02.webp
      alt: 'The rules: the same spec for every agent, no UI kits, no pre-generated HTML, a reverse proxy.'
    - src: /blog/ai-cost-of-js-frameworks/slide-03.webp
      alt: 'Cost per run in USD, from cheapest to most expensive: Hono with htmx $2.67, Astro $2.76, Nuxt $2.82, Vanilla $2.98, Next.js $3.14, Qwik $3.27, up to SvelteKit $4.28 and Angular $4.97.'
    - src: /blog/ai-cost-of-js-frameworks/slide-04.webp
      alt: 'Time and tokens for each of the 12 stacks.'
    - src: /blog/ai-cost-of-js-frameworks/slide-05.webp
      alt: 'Lines of code for each of the 12 stacks. Hono with htmx is the smallest with 1,370.'
    - src: /blog/ai-cost-of-js-frameworks/slide-06.webp
      alt: 'Client side: JavaScript shipped and LCP for each of the 12 stacks.'
    - src: /blog/ai-cost-of-js-frameworks/slide-07.webp
      alt: 'Lighthouse mobile scores for each of the 12 stacks.'
    - src: /blog/ai-cost-of-js-frameworks/slide-08.webp
      alt: 'Official skills and MCP were used unevenly across the stacks.'
    - src: /blog/ai-cost-of-js-frameworks/slide-09.webp
      alt: 'What stood out: Vanilla built an SPA in all 5 runs, Qwik is an SPA that scores like an MPA, SvelteKit agents read the v3 migration guide.'
    - src: /blog/ai-cost-of-js-frameworks/slide-10.webp
      alt: 'Read the numbers with care: one small content-heavy app, one model, Chromium only, Lighthouse favors MPAs, runs vary.'
    - src: /blog/ai-cost-of-js-frameworks/slide-11.webp
      alt: 'My take: stack choice now has a token bill. Test your own stack before you pick.'
featured: false
---

Same app. Same AI model. 12 stacks.

The bill differs by almost 2x.

The AI cost of JavaScript frameworks.

A benchmark: Opus 5.5 (high effort) built a Pokémon browser on PokéAPI with search and filters. Each agent ran in a sandbox with the latest version of its framework. No Tailwind, no pre-generated HTML, accessibility-tree tests. Median of 5 runs per stack.

Cheapest: Hono with htmx. $2.67, 8.6 min, 1,370 lines, 18 KiB of JS.

Lightest: Astro. $2.76, 8.2 min, 0 KiB of client JS, LCP 810 ms.

Most expensive: Angular. $4.97, 17.2 min, 2,009 lines, 9.76M tokens. It is also the least predictable: $3.19 to $6.82 for the same task, and 2 of 5 runs failed.

Next js shipped the most JS: 142 KiB.

Vanilla did not win. Agents built an SPA in all 5 runs. Lighthouse 97, CLS 0.111, the only non-zero CLS.

Qwik is an SPA, but it scores like an MPA. LCP 979 ms, TBT 3 ms.

SvelteKit cost $4.28. Agents read the v3 migration guide in every run. The version is too new for the model.

Official skills and MCP were used unevenly. Hono skills: 5 of 5 runs. Next js skill: 1 of 5. Nuxt MCP: never.

Caveats. One small content-heavy app. Chromium only. One model. Lighthouse favors MPAs.

Full numbers for all 12 stacks are in the slides.

## My take

Stack choice now has a token bill.

Fresh versions and good docs change what AI work costs.

This is a content site. A dashboard may look different.

Test your own stack before you pick.
