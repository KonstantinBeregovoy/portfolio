---
title: 'I upgraded to Vitest 5 without changing a single line of source code'
description: '1,190 tests passed on the first run. Vitest 5 came out on September 3. It''s a major release with real breaking changes.'
date: 2026-10-08
kind: post
tags: ['frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7513933605258235904/
featured: false
---

![Vitest 4 to 5, a major upgrade of Shachmatland: 0 source files changed, 1,190 tests passed on the first run, 171 test files in the suite.](images/vitest-5-upgrade/1.jpg)

1,190 tests passed on the first run.

Vitest 5 came out on September 3. It's a major release with real breaking changes. I moved Shachmatland, an online chess platform with lessons, computer games, puzzles, and online tournaments, from 4.1.10 to 5.0.3.

## What I changed and why nothing broke

Only package.json and package-lock.json. I bumped vitest, @vitest/coverage-v8 and @vitest/ui to 5.0.3. 171 test files, all green. tsc and ESLint were clean too.

The release needs Node 22.12+ and Vite 6.4+. Unawaited resolves and rejects now fail the test, and clearMocks is on by default. But my setup already fits: Node 22.22, Vite 8, mockReset and restoreMocks already on, no floating assertions.

## Speed

It did not change. 4.30s before, 4.38s and 3.49s after. That's noise. The release notes show wins of up to 53% on their benchmark apps, mostly on VM pools, Browser Mode, and large isolated suites. My suite is small and already fast.

## What I liked

The duration breakdown now shows percentages. Mine: tests 39%, environment 22%, setup 17%. So the next target is the tests and jsdom startup, not the Vite transform. The install is lighter too: 13 packages removed, 2 added.

vitest doctor reran the suite with alternative configs and told me to keep the current one. One candidate, threads without isolation, failed: 144 tests broke because files shared DOM state.

## One thing to know

vitest `--ui` needs a token now. Open the URL from the terminal. The bare path shows an error. It doesn't affect my CI.

## My take

Nothing broke because the suite was already strict: mocks reset between tests, no floating assertions, vi.mock only at the top level. That was cheap to set up, and it paid off on a major upgrade. On a suite this size, I wouldn't expect the upgrade to improve speed. Run vitest doctor before guessing.
