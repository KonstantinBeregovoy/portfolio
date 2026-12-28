---
title: 'Temporal and two bugs Date gives you for free'
description: 'Temporal is JavaScript''s new built-in API for dates and times. It replaces Date, a design that Java itself moved away from in 1997.'
date: 2026-11-23
kind: post
tags: ['web-standards', 'frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7530551916011876352/
carousel:
  label: 'Temporal and two bugs Date gives you for free'
  slides:
    - src: /blog/temporal-two-date-bugs/slide-01.webp
      alt: '1995: Date(). 2026: Temporal. Stage 4, part of the ECMAScript standard. No library needed.'
    - src: /blog/temporal-two-date-bugs/slide-02.webp
      alt: 'One Date object becomes clear Temporal types.'
    - src: /blog/temporal-two-date-bugs/slide-03.webp
      alt: 'Bug 1. The date that moves. new Date("2026-03-01") is February 28 in New York. Temporal.PlainDate.from("2026-03-01") is March 1 everywhere.'
    - src: /blog/temporal-two-date-bugs/slide-04.webp
      alt: 'Bug 2. January 31 plus one month. Date gives March 3 and mutates. Temporal gives February 28.'
    - src: /blog/temporal-two-date-bugs/slide-05.webp
      alt: 'Support today: Firefox 139+, Chrome and Edge 144+, Safari 27.3 beta. Safari 27.2 stable: not yet.'
    - src: /blog/temporal-two-date-bugs/slide-06.webp
      alt: 'My take: write new date logic in Temporal now. Keep the polyfill until Safari 27.3 ships.'
featured: false
---

Temporal is JavaScript's new built-in API for dates and times. It replaces Date, a design that Java itself moved away from in 1997.

With the Safari 27.3 beta, every major browser will soon have it.

It is now Stage 4, part of the ECMAScript standard. No library needed.

Temporal splits one confusing object into clear types:

Instant: an exact moment in time.

ZonedDateTime: a moment in a specific time zone.

PlainDate, PlainTime, PlainDateTime: a calendar date or a clock time, no time zone.

Duration: an amount of time, like "2 months and 3 days".

Two bugs Date gives you for free

Bug 1. The date that moves.

You parse "2026-03-01" with Date. A user in New York sees February 28.

Date reads this string as midnight UTC. In New York, it is still the evening before.

Temporal's PlainDate "2026-03-01" is March 1 everywhere. It has no time zone to shift.

Bug 2. One month after January 31.

Date gives you March 3. February has no 31st, so Date rolls over into March.

Temporal gives you February 28. It clamps to the last valid day.

Temporal objects are also immutable, so a function can't change your date behind your back. Parsing is strict ISO 8601 and RFC 9557, with no browser-specific guessing.

## Support today

Firefox 139+ (May 2025)

Chrome and Edge 144+ (January 2026)

Safari: Technology Preview and the 27.3 beta. Stable Safari 27.2 still has no Temporal.

On the web-platform-tests dashboard, Safari Technology Preview passes almost all Test262 Temporal tests. Stable Safari 27.2 fails almost all of them.

## My take

In September I proposed Temporal as an Interop 2027 focus area. Two months later, Safari is adding it on its own. Good.

Until 27.3 reaches users, keep the polyfill. On iOS, almost every browser runs on WebKit, so Chrome on iPhone has no Temporal either. Load the polyfill only when Temporal is missing. Write new date logic in Temporal now, and the polyfill becomes a single line you delete later. Many apps will be able to drop Moment, date-fns, or Luxon.

Will you drop your date library now, or wait for stable Safari?
