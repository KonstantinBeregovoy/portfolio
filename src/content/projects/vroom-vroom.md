---
title: 'Vroom Vroom'
summary: 'Top-down browser racing game for kids, made with my son Michael: play against bots offline or race friends online, on a phone or a computer.'
type: 'personal'
year: 2026
role: 'Tech lead and product owner'
status: 'live'
# The card shows the first four.
stack: ['TypeScript', 'Phaser 4', 'Colyseus 0.18', 'PWA', 'React 19', 'Vite 8', 'Workbox', 'Node.js 26', 'Express', 'PostgreSQL 16', 'Vitest', 'Playwright', 'Docker', 'nginx', 'Cloudflare Tunnel', 'Cloudflare Turnstile', 'Cloudflare R2', 'Bereg DS']
featured: true
order: 70
post: 'vroom-vroom-ai-agent'
links:
  - { label: 'Play', href: 'https://vroom-vroom.bereg.dev' }
---

A top-down arcade racing game for kids that runs in the browser and installs as an app. Tiny cars race around a kitchen table, a school desk, a beach, a backyard and a forest ring, bump into each other and pick up items from boxes: boost, shield, oil slick and a push wave. On a phone you steer by tilting it. You can race bots offline or play online with friends in Hebrew, English or Russian.

I built it together with my son Michael. He came up with the ideas, tested every build and argued with me about how it should feel to play. I was the tech lead and product owner, and most of the code was written by an AI agent (Claude Code) under strict rules and tests.

## What is inside

- **One deterministic game core** shared by the browser and the server. The same input always produces the same race, bit for bit, on any engine and CPU. It has its own math functions instead of `Math.sin`, seeded randomness and integer timers. Replays, online prediction and a "golden run" test are all built on that.
- **Online play with an authoritative server.** The client sends only input. The server runs the same core at 60 Hz and sends snapshots 30 times a second. Your own car is predicted so it reacts instantly, and other cars are interpolated so they move smoothly.
- **Phaser for the race, React for everything else.** Phaser only draws, React handles menus, lobby, chat and the HUD, and both talk to one `RaceDriver` interface.
- **Kid-safe by design.** No email, no third-party analytics, nicknames made from two words, chat with preset phrases only, and every secret stored only as a hash.
- **Tested like a product:** 249 automated tests (unit, server, Playwright end-to-end with a real database), a bot balance run of 100 races and a load test. 80 players on a 2 vCPU / 2 GB server took 1.1 ms per tick (p99) against a 16 ms budget.
- **Cheap, safe hosting.** Docker Compose on a small VPS behind Cloudflare Tunnel with no open game ports. Database backups go to Cloudflare R2, bot sign-ups are stopped by Cloudflare Turnstile. Deploys back up the database first, wait for running races to finish and roll back by themselves if the health check fails.
