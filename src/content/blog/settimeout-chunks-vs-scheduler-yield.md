---
title: 'Splitting heavy work into setTimeout chunks makes the result 3.6x slower'
description: 'Splitting heavy work into setTimeout chunks removes UI lag. It also makes the result 3.6x slower. A Domclick engineer measured it: 500k records, filter, group by month, top 200 by revenue.'
date: 2026-10-30
kind: post
tags: ['frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7521941705550528514/
featured: false
---

![setTimeout chunks fix input lag, but the result arrives 3.6x later. Sync 105.8 ms, setTimeout 380 ms, scheduler.yield 125.1 ms, Web Worker 109.8 ms.](images/settimeout-chunks-vs-scheduler-yield/1.jpg)

Splitting heavy work into setTimeout chunks removes UI lag. It also makes the result 3.6x slower.

A Domclick engineer measured it: 500k records, filter, group by month, top 200 by revenue. Chromium 151, 30 runs, user input emulated during the work.

## Median results

Sync: 105.8 ms to result, 45.4 ms input delay.

setTimeout, chunk of 8192: 380 ms, 0.3 ms.

Scheduler yield, chunk of 8192: 125.1 ms, 1.1 ms.

Web Worker (reused): 109.8 ms, 0.3 ms.

## Why setTimeout loses

61 yields of about 4.5 ms each, roughly 274 ms of idle time. Nested timers have a 4 ms floor, and the continuation loses its priority. Scheduler yield puts it at the front of the queue, so it costs only 18% over sync.

## What to pick

Under 30 ms: run it sync. DOM or state work: yield. Heavy compute without DOM: Worker.

Two details. Safari has no Scheduler yield, so fall back to MessageChannel. And yield on a time budget (8 ms), not on a fixed chunk size.

## My take

I checked 5 of my projects for setTimeout chunking. Zero. Only debounce, retry, and UI delays.

So the article’s problem was not in my code. The risk is new code: `setTimeout(0)` is still the first thing many people reach for when a task blocks the UI. I’d flag it in review and ask: can this run sync, or does it need a yield or a Worker?

One stand and one browser, so measure your own case.
