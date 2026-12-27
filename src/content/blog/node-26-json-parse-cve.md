---
title: 'JSON.parse() in Node 26: a caught SyntaxError and corrupted memory'
description: 'JSON.parse() threw a SyntaxError. You caught it. The process kept running with corrupted memory. That is CVE-2026-143945.'
date: 2026-12-18
kind: news
tags: ['frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7539692318140919808/
featured: false
---

![JSON.parse() in Node.js 26, CVE-2026-143945, critical. Node.js 22 and 24 are not affected. Up to 26.15.0: upgrade to 26.15.1, then restart every process and every old container.](images/node-26-json-parse-cve/1.jpg)

`JSON.parse()` threw a SyntaxError. You caught it. The process kept running with corrupted memory.

That is CVE-2026-143945. Critical. In Node 26.

## What happens

Some deeply nested, malformed JSON breaks the parser in V8 14.6, the V8 version inside Node 26. The SyntaxError is thrown as expected. But the parser's internal state is already inconsistent, and memory is corrupted.

The result is a crash (DoS). The Node project also reproduced remote code execution on an official 26.15.0 binary with a minimal HTTP app.

## What does not help

try/catch. Catching the error does not fix the memory.

Framework JSON body parsers. They are affected too.

nginx in front. The published exploit did not work behind it. But the app can still be crashed, and other exploits may exist.

## Who is affected

Node 22 and 24: not affected. Older V8, no action needed.

Node 26 up to 26.15.0: affected. Fixed in 26.15.1, released December 17.

Node 27 alpha: affected up to alpha 0.3.0, fixed in alpha 0.4.0.

## How to fix

Run node `--version` on every project.

Upgrade anything on 26 below 26.15.1.

Update the version everywhere it is pinned: nvmrc file, engines field, CI, Docker base image.

Restart every process. Rebuild containers from old base images.

The upgrade itself is small. The risk is a forgotten container still running the old binary.

## My take

I have projects on Node 22, 24 and 26. The 22 and 24 ones need nothing. Some of the 26 ones are on 26.15.0 and 26.13.1. I am upgrading them right now.
