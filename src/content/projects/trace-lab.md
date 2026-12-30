---
title: 'Trace Lab'
summary: 'An interactive demo of how websites can recognize you without cookies: run five checks and see what your own browser gives away.'
type: 'opensource'
year: 2026
role: 'Author'
status: 'live'
stack: ['TypeScript', 'React', 'Cloudflare Workers', 'D1', 'Bereg DS', 'Vite', 'Vitest']
featured: false
order: 72
cover: '/img/trace-lab.png'
links:
  - { label: 'Open the site', href: 'https://trace.bereg.dev' }
  - { label: 'GitHub', href: 'https://github.com/KonstantinBeregovoy/fingerwatch' }
---

## Problem

Many people think that a site without cookies cannot recognize them. It can, and the ways it does so are invisible: nothing on the page shows that they are used.

## What I did

- **Browser.** Reads nine signals, such as Canvas, WebGL, audio, fonts and screen. All except the refresh rate make one hash and a nickname. The page says which signals can track you in this browser, which ones changed since the last check, and whether something changes the values.
- **Network.** Shows what the server sees in a single request: the IP address, country, TLS version and headers.
- **Supercookies.** Saves a random ID in localStorage, IndexedDB, the Cache API and the HTTP cache (ETag), then shows which of them bring it back.
- **Behavior.** Measures how you type, move the mouse and scroll, and compares it with earlier tries.
- **Check all.** Runs all of them together, as a real tracker would.

## Result

Live at trace.bereg.dev: one Cloudflare Worker serves both the page and the API. 248 unit tests. The source is on GitHub under the MIT license. All five tabs were checked on the live site in Chrome and Firefox, also at phone width.

## Decisions

- Checks that save something ask for consent first, and one button deletes everything they saved.
- The Behavior check stores only numbers, a random ID and a date. The records are deleted after 14 days at most.
- The Network check saves nothing, and the site has no analytics.
- No fingerprinting library: every signal is written from scratch in its own module.
