---
title: 'Framework performance comparison: 9 meta-frameworks, same tests'
description: 'Astro, Next.js, Nuxt, SvelteKit, SolidStart, Solid 2, React Router, TanStack Start, and Pracht. Measured on JavaScript on the first visit, server throughput, and install weight.'
date: 2026-11-13
kind: post
tags: ['frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7526982949058289664/
carousel:
  label: 'Framework performance comparison: 9 meta-frameworks, same tests'
  slides:
    - src: /blog/framework-performance-comparison/slide-01.webp
      alt: 'First visit to the same landing page, total transfer in KB: Astro 3, Pracht 21, SolidStart 34, SvelteKit 38, Solid 2 43, Nuxt 77, TanStack 102, React Router 122, Next.js 141.'
    - src: /blog/framework-performance-comparison/slide-02.webp
      alt: '1,000-row table rendered on the server, ops per second: plain HTML 833, Astro 781, Pracht 579, Solid 2 476, SvelteKit 421, SolidStart 391, Nuxt 391, TanStack 363, React Router 350, Next.js 144.'
    - src: /blog/framework-performance-comparison/slide-03.webp
      alt: 'What the starter installs, node_modules in MB: SvelteKit 88, React Router 109, Pracht 133, SolidStart 149, Solid 2 150, Astro 204, Nuxt 246, TanStack 274, Next.js 463.'
    - src: /blog/framework-performance-comparison/slide-04.webp
      alt: 'The benchmark already changed the frameworks: React parses RSC payloads about 75% faster, Nuxt cut link render time by about 58%, Solid fixed a two-byte string problem.'
    - src: /blog/framework-performance-comparison/slide-05.webp
      alt: 'My take: most teams never tune the starter. Defaults are what users get.'
featured: false
---

Astro, Next.js, Nuxt, SvelteKit, SolidStart, Solid 2, React Router, TanStack Start, and Pracht. Measured on JavaScript on the first visit, server throughput, and install weight.

## First visit

A small landing page. Astro sends 3 KB in one request, with no JavaScript. Next.js sends 141 KB, and 135 KB of it is JavaScript. React Router sends 122 KB. SvelteKit sends 38 KB.

## Server throughput

The server renders a 1,000-row table. Plain HTML does 833 ops/sec. Astro does 781. Solid 2 does 476, SvelteKit 421. Next.js does 144.

Over real HTTP, the gap grows. Astro peaks at about 1,550 req/s. NextJS peaks at about 210.

## Polyfills

core-js shows up in the build output of only one framework. NextJS.

## Dev time

NextJS node\_modules: 463 MB. SvelteKit: 88 MB. Nuxt installs 634 packages, 76 of them duplicates.

## Fixes upstream

The project already improved the frameworks it measures. React parses RSC payloads about 75% faster. Nuxt cut server render time for links by 58%. Solid found that one non-ASCII arrow in a link made V8 store the whole page as a two-byte string.

The tests come from Framework Performance by the e18e community and run in CI for every major and minor release.

## My take

The numbers are synthetic. Local server, no throttling, small apps. The authors write this in the methodology.

Still, most teams never tune the starter. Defaults are what users get.

I wouldn't choose a framework from this table. I'd check our own app against it. First-visit JS size. Polyfills we don't need. SSR at peak traffic.

Astro leads because most of its pages ship no JavaScript at all. For content sites that fit. For a dashboard with heavy state, I'd look at other numbers.
