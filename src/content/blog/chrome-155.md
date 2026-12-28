---
title: 'Chrome 155: 4 features worth knowing'
description: 'Chrome 155: JPEG XL is back, now with progressive rendering, margin-trim removes margins at the container edges, Text modules: import with { type: "text" }, ML-KEM and ML-DSA in WebCrypto.'
date: 2026-10-09
kind: news
tags: ['web-standards', 'frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7514366054215606272/
featured: false
---

![Chrome 155, 4 features worth knowing: JPEG XL is back, margin-trim, text modules, post-quantum crypto.](images/chrome-155/1.jpg)

## JPEG XL is back, now with progressive rendering

Files are smaller than JPEGs, and the image appears gradually as it loads. Keep a fallback for other browsers.

## margin-trim removes margins at the container edges

No more `:first-child` and `:last-child` resets. The container handles it.

## Text modules: import with { type: "text" }

Import a text file straight into JS. Handy for shaders, templates, and prompts, and it needs no bundler plugin.

## ML-KEM and ML-DSA in WebCrypto

Post-quantum key encapsulation and signatures, native in the browser.

Also shipped: `symbols()` for inline counter styles and text-decoration-skip-spaces for underlines.

## My take

Small things like margin-trim and text modules save time every week. JPEG XL looks promising, but I would not drop JPEG yet. Post-quantum crypto is not for every project, but it is good to see it in the browser early.
