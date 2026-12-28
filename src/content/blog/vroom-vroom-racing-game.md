---
title: 'My son and I shipped a racing game'
description: 'My son and I shipped a racing game. He was the game designer and on the QA team. I was the tech lead. An AI agent wrote most of the code.'
date: 2026-12-03
kind: post
tags: ['ai-tooling', 'frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7534225055728345088/
featured: false
---

<video src="/blog/vroom-vroom-racing-game/video.mp4" poster="/blog/vroom-vroom-racing-game/poster.jpg" controls playsinline preload="none" width="1080" height="496" style="max-width: 100%; height: auto" aria-label="Vroom Vroom on a phone: the countdown, the start, six cars race across the desk"><track kind="captions" src="/blog/vroom-vroom-racing-game/captions.vtt" srclang="en" label="English"></video>

My son and I shipped a racing game. He was the game designer and on the QA team. I was the tech lead. An AI agent wrote most of the code.

Vroom Vroom is a top-down racing game for kids. Tiny cars race across a kitchen table, bump into each other and grab items from boxes. On a phone you steer by touch, and tilt steering can be turned on in settings. You can race bots offline or friends online, in Hebrew, English, Russian or Ukrainian.

What I learned from running an AI agent on a real-time multiplayer game:

1. Determinism has to be enforced.

   The game core is shared by browser and server, so the same input must give the same race, bit for bit. Lint bans random calls, Date and timers in the core, and a "golden run" test fails on any change to physics, bots or randomness.

2. The docs are the source of truth.

   Every requirement has an ID (GDD-3.1.2, ARCH-4.2), and code and commits refer to them. The agent reads the docs first and asks before it changes a decision.

3. Tests are what scales.

   246 automated tests, Playwright end-to-end with a real database, a 100-race bot balance run and a load test: 80 players took 1.1 ms per server tick on a 2 GB VPS.

4. Some things only a kid can test.

   Tilt steering, touch on a real screen and whether the sound is fun can't be checked headless. My son Michael tested on real phones, and that found bugs no test would catch.


Built with TypeScript, Phaser, React, Colyseus and PostgreSQL. Hosted in Docker behind Cloudflare Tunnel. No email, no analytics, chat with preset phrases only.

[Play Vroom Vroom](https://vroom-vroom.bereg.dev).
