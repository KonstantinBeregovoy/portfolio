---
title: 'Promise.withResolvers(): deferred without closure tricks'
description: 'The other day I was reviewing a PR and saw a familiar construct. let resolve, reject, then a new Promise, and inside the callback you assign both to the outer variables.'
date: 2026-10-11
kind: post
tags: ['frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7514986171240947712/
carousel:
  label: 'Promise.withResolvers(): deferred without closure tricks'
  slides:
    - src: /blog/promise-with-resolvers/slide-01.webp
      alt: 'Deferred without closure tricks: Promise.withResolvers(). The real question is not syntax: it is who holds resolve.'
    - src: /blog/promise-with-resolvers/slide-02.webp
      alt: 'Before: the closure pattern, with resolve and reject declared outside and assigned inside the callback.'
    - src: /blog/promise-with-resolvers/slide-03.webp
      alt: 'After: one line. const { promise, resolve, reject } = Promise.withResolvers();'
    - src: /blog/promise-with-resolvers/slide-04.webp
      alt: 'Use case: an event as await, in a waitForClick(button) function.'
    - src: /blog/promise-with-resolvers/slide-05.webp
      alt: 'The trap: whoever holds resolve decides the promise''s fate. Only the promise goes out.'
    - src: /blog/promise-with-resolvers/slide-06.webp
      alt: 'In review I check three things: resolve and reject stay private, always reject on failure, and the browser and Node targets.'
featured: false
---

The other day I was reviewing a PR and saw a familiar construct. let resolve, reject, then a new Promise, and inside the callback you assign both to the outer variables. It works fine. We just wrote it by hand for years.

Now it is one line: destructure promise, resolve, and reject straight from `Promise.withResolvers()`.

Baseline since 2024: Chrome 119, Firefox 121, Safari 17.4, Node 22+.

Where it really helps. Waiting for a click or another event with await: one setup line, then return the promise. An SDK “ready” promise: export it, and other modules just await it before use. An old callback API: wrap it the same way util.promisify does, but only locally and without a dependency.

TypeScript infers the types for you. Pass the generic at the call, and resolving with a wrong type will not compile.

## My take

The syntax is not the main point. The difference is readability, not performance. The main point is who holds resolve.

Anyone with that reference can settle your promise from anywhere. In review, I check one thing: resolve and reject stay private inside the module, and only the promise goes out. And do not forget to reject on failure. Otherwise the promise hangs forever, silently, with nothing in the logs.

The old version is perfectly valid. I also checked three codebases. Only one place was worth replacing, and it was in a test. Even there, I had to raise the browser and Node targets first because the old ones didn't support the method. The other two still sit on Node 20 and older browser targets. So before you rewrite anything, check what you ship to.

Do you use deferred promises in your code, or avoid them?
