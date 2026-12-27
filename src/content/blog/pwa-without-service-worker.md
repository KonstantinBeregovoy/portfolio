---
title: 'We shipped 2 PWAs to production. Neither has a Service Worker'
description: 'That''s not a shortcut. It''s a decision. Install ≠ offline. Since Chrome 108 (mobile) and 112 (desktop), a Service Worker isn''t required for installability.'
date: 2026-08-17
kind: post
tags: ['frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7495106250955890688/
carousel:
  label: 'We shipped 2 PWAs to production. Neither has a Service Worker'
  slides:
    - src: /blog/pwa-without-service-worker/slide-01.webp
      alt: '2 PWAs shipped. Zero Service Workers. A deliberate call on two different production products: Shachmatland and Payouts.'
    - src: /blog/pwa-without-service-worker/slide-02.webp
      alt: 'Install is not offline: since Chrome 108 on mobile and 112 on desktop, a manifest and HTTPS are enough.'
    - src: /blog/pwa-without-service-worker/slide-03.webp
      alt: 'URLs and the back button come for free.'
    - src: /blog/pwa-without-service-worker/slide-04.webp
      alt: 'One reload beats app review: no store review queue, no multi-day rollout.'
    - src: /blog/pwa-without-service-worker/slide-05.webp
      alt: 'Two products, same decision: live chess matches need a connection, and caching financial state is a liability.'
    - src: /blog/pwa-without-service-worker/slide-06.webp
      alt: 'What we kept: manifest, icons, display: standalone, HTTPS. What we skipped: Service Worker, Workbox, Cache Storage, offline UI.'
    - src: /blog/pwa-without-service-worker/slide-07.webp
      alt: 'Takeaway: installable isn''t all-or-nothing. You can ship a PWA without buying offline along with it.'
featured: false
---

That's not a shortcut. It's a decision.

1. Install ≠ offline. Since Chrome 108 (mobile) and 112 (desktop), a Service Worker isn't required for installability. A manifest and HTTPS are enough. The "trifecta" everyone learned is outdated.
2. URLs and the back button just work. Native apps need real engineering to get deep linking right. PWAs get it for free. Martin Grubinger put it well: clicking a GitHub repo link in the native app can take 3 back-taps to escape. A PWA just... goes back.
3. Instant updates beat offline for a lot of products. No App Store review. No multi-day rollout. The fix is one reload away.
4. Two products, same conclusion, reached independently. A chess platform with live WebSocket matches. A fintech payout platform. Wildly different domains. Same call: skip the Service Worker.

## My take as a Frontend Lead

On Shachmatland, offline play makes no sense. A live match needs a live connection. On Payouts, caching balances or payment status is a liability, not a feature.

Both apps kept the same lean stack: manifest, icons in 3 formats plus a maskable variant, standalone display, HTTPS. Both skipped Workbox and Cache Storage.

Instead of stale-cache risk, Payouts checks the build version and reloads when it's outdated. Instead of an offline UI pretending things still work, it shows an honest "no connection" state.

The PWA checklist from most guides isn't all-or-nothing. You can be installable without buying offline along with it.

Did you build a PWA without a Service Worker on purpose, or was it a compromise you made peace with?
