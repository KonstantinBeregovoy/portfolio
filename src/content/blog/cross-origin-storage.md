---
title: 'Chrome proposed a shared cache for identical files across sites'
description: 'It''s called Cross-Origin Storage (COS). A site asks for a file by its hash, not by its URL. If another site already downloaded that exact file, the browser can give it the same copy.'
date: 2026-12-04
kind: news
tags: ['web-standards', 'frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7534548870828093440/
featured: false
---

![One file, one copy, found by its hash. Today 5 sites make 5 downloads of one model. With Cross-Origin Storage, 5 sites share 1 copy.](images/cross-origin-storage/1.jpg)

It's called Cross-Origin Storage (COS). A site asks for a file by its hash, not by its URL. If another site already downloaded that exact file, the browser can give it the same copy.

## Why it matters

Web apps now ship heavy things: AI models, Wasm runtimes, big libraries. Each origin downloads its own copy. Same model, five sites, five downloads.

## The interesting part

Browsers used to have a shared cache. Then they removed it.

Safari partitioned its HTTP cache first, and Chrome followed in 2020. The reason was privacy. A site could measure how fast a resource loaded and guess which other sites you had visited.

COS brings sharing back, but with a different key. The browser doesn't ask who requested the file. It asks what exactly the file is.

## What exists today

- `getFileHandle()` on navigator crossOriginStorage, to store and read files by hash
- Planned support in HTML, CSS, import attributes and `fetch()`
- Experimental support in Transformers JS, WebLLM, wllama, Flutter, Emscripten and Nuxt

## What doesn't exist yet

- It's only a WICG proposal plus a Chrome Intent to Prototype
- No flag and no origin trial. You test it with a polyfill extension
- Mozilla and WebKit were asked for positions. No answer yet

## My take

The problem is real. Downloading the same model on every site wastes users' time and mobile data.

But a hash-based cache can still leak one fact: "this file is already here". For a popular library, that says nothing. For a rare model, it can say a lot.

That's the part I'll be watching before I get excited.
