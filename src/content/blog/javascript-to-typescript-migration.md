---
title: 'We migrated a large product from JavaScript to TypeScript at three speeds'
description: 'We migrated a large product from JavaScript to TypeScript at three different speeds. All three worked. This was at Perimeter 81.'
date: 2026-12-08
kind: post
tags: ['frontend', 'leadership']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7536021610412077058/
featured: false
---

![Big codebase, one strategy. Three migration speeds: the design system fully and first, the analytics app by a weekly plan, the core app only on big rewrites.](images/javascript-to-typescript-migration/1.jpg)

We migrated a large product from JavaScript to TypeScript at three different speeds. All three worked.

This was at Perimeter 81. Same idea everywhere, but each project took its own path.

## Design system: all at once

We migrated it fully, and first. Everything else is built on top of it, so types started from the base.

## Analytics app: by plan

We started with utilities, internal calculation functions and services. Features depend on them, so their types pay off everywhere. After that, new features and any file we touched went to TypeScript right away. Every week the plan had both features and a specific chunk to convert: these files, that page. It took a couple of months.

## Core: along the way

New pages and features were written in TypeScript. A few-line fix stayed in JS. A file moved to TS only if we rewrote a third or half of it. How it ended, I don't know: I left earlier, and later Check Point acquired the company.

Recently I looked at how others did it. Big companies took opposite paths.

Airbnb converted everything at once. Their ts-migrate tool migrated a 50,000-line project in about a day. Unknown types became any, remaining errors got @ts-ignore. The code compiles, and the real typing work starts after.

Etsy went file by file. About 17,000 JS files, strict from day one, actively changed areas first. They skipped codemods on purpose: engineers learned TypeScript while migrating.

The approaches differ, but the practices underneath are largely the same.

## Count the errors

Dylan Vann's idea: save a snapshot of all compiler errors and commit it. A PR that adds a new error fails the test. Every fix shrinks the snapshot.

## CI checks, as early as possible

When a migration runs on enthusiasm, the code drifts apart. In one story, the turning point came when CI started rejecting untyped code. Warnings first, then errors.

## Strict, one flag at a time

Turn on strict all at once and the team drowns in errors.

## Shared types in one place

Otherwise you end up with three different User types.

## Types for the API

Etsy generated them from OpenAPI specs. The contract between frontend and backend is where TypeScript pays off most.

## any and @ts-ignore

They're fine as temporary markers. But @ts-expect-error is better: it fails once the error is gone, so markers don't stay forever. And a happy compiler doesn't mean the types are right.

## My take

There's no universally best path. The choice depends on the product, its complexity and how many people you can put on the migration. What matters is to pick a strategy and stick to it.

But all of this was before AI. Recently I migrated one of my own projects, about 100 files, with Claude Opus 5.5. I set up the config, gave it the task overnight, and in the morning everything passed the tests and worked.

For a big product with 15 or 20 thousand files, I think getting to a compiling state could take a sprint, maybe a bit longer. The bottleneck won't be the conversion. It will be review. Real types still need a human to check them.

How long such a migration takes now, I honestly don't know. If you've recently migrated a big project with AI, I'm curious how long it took.
