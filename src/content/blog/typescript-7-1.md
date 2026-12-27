---
title: 'TypeScript 7.1 is out. And it''s even faster'
description: '7.0 was already often about 10x faster than TypeScript 6. Now 7.1 type-checks up to 2.2x faster than 7.0. The MUI docs: 19.1 seconds down to 8.8.'
date: 2026-12-18
kind: news
tags: ['frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7539741258282500096/
carousel:
  label: 'TypeScript 7.1 is out. And it''s even faster'
  slides:
    - src: /blog/typescript-7-1/slide-01.webp
      alt: 'TypeScript 7.1. MUI docs: 19.1 s to 8.8 s. Even faster: up to 2.2x vs 7.0, with half the memory.'
    - src: /blog/typescript-7-1/slide-02.webp
      alt: '7.0 vs 7.1, type-check time: mui docs 19.1 s to 8.77 s, sentry 17.5 to 12.8, t3code-server 23 to 16.9, vscode 19.4 to 14.9, bluesky 3.97 to 3.3. Memory is down 27 to 49%.'
    - src: /blog/typescript-7-1/slide-03.webp
      alt: 'Typed imports for CSS, text, bytes and Wasm: import attributes in ambient modules and source phase imports.'
    - src: /blog/typescript-7-1/slide-04.webp
      alt: 'es2026 is a stable target and lib: Math.sumPrecise(), Array.fromAsync(). New in esnext: Promise.allKeyed().'
    - src: /blog/typescript-7-1/slide-05.webp
      alt: 'Vue, Svelte, Astro inside tsc: content mappers with --runExternalCode, a new API, tsc as WebAssembly (experimental).'
    - src: /blog/typescript-7-1/slide-06.webp
      alt: 'Check before you bump: stricter distributive conditional types, and regenerated DOM types in lib.d.ts may change type-checking in existing code.'
    - src: /blog/typescript-7-1/slide-07.webp
      alt: 'Everything in 7.1, the full list: speed, modules, es2026, esnext, tooling and what can break.'
    - src: /blog/typescript-7-1/slide-08.webp
      alt: 'Upgrade in its own PR: bump the version and run the type-check, fix the stricter conditional types, only then turn on content mappers.'
featured: false
---

7.0 was already often about 10x faster than TypeScript 6. Now 7.1 type-checks up to 2.2x faster than 7.0.

The MUI docs: 19.1 seconds down to 8.8. With half the memory.

But support for TypeScript 7 is not complete yet. And far from every product is ready to migrate.

Still, the numbers are hard to ignore. Tested with `--noEmit` and 4 checker threads, type-check is 1.2x to 2.2x faster. Memory drops by 26.6% to 49.2%. VS Code goes from 19.4s to 14.9s, Sentry from 17.5s to 12.8s.

For a team, that means shorter CI runs and less waiting on every PR.

Speed is not the only change.

Imports got smarter. Import attributes now work in ambient modules. One wildcard declaration per type: css gives you a CSSStyleSheet, text gives a string, bytes gives a Uint8Array.

Source phase imports are supported too. import source gives you a WebAssembly Module, not an instance. You pass it to `instantiate()` with your own imports.

The language moved forward as well. es2026 is now a stable target and lib.

`sumPrecise()` on Math adds numbers without losing precision on the way.

`fromAsync()` on Array builds an array from an async iterable.

esnext gets `allKeyed()` for promises, plus `zip()` and `chunks()` for iterators.

Then there's tooling. Content mappers give Vue, Svelte, Astro, MDX, CSS Modules and Ember files a virtual TypeScript view, mapped back to the source. They run plugin code, so tsc needs the `--runExternalCode` flag.

There's a new API with separate entry points for sync, async, fs and ast.

And an experimental WebAssembly build. The compiler runs in the browser and in VS Code for the web.

Some things can break. Distributive conditional types are stricter, so some generic code that compiled on 7.0 will now error. The DOM types in the standard lib were regenerated, and your type-check may change.

In a big monorepo, type-check takes a noticeable part of every CI run. Even 1.2x there adds up across all PRs.

So I'd do the upgrade in its own PR. Bump the version, run the type-check, fix the stricter conditional types. Only then turn on content mappers.

`--runExternalCode` lets tsc run plugin code in CI. I'd agree on it with the team first.
