---
title: 'One of the biggest JavaScript changes in years now works in all major browsers'
description: 'Date has served JavaScript for 30 years. Its replacement is Temporal, and Safari 27.3 just closed the last gap.'
date: 2026-12-15
kind: news
tags: ['web-standards', 'frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7538540978631090176/
carousel:
  label: 'One of the biggest JavaScript changes in years now works in all major browsers'
  slides:
    - src: /blog/temporal-all-browsers/slide-01.webp
      alt: 'Goodbye Date. Hello Temporal. One of the biggest JavaScript changes in years. Safari 27.3 closed the last gap.'
    - src: /blog/temporal-all-browsers/slide-02.webp
      alt: 'Why Date hurts: months start at 0, setters mutate, only two time zones, no date without a time.'
    - src: /blog/temporal-all-browsers/slide-03.webp
      alt: 'A type for each job: Instant, ZonedDateTime, PlainDate, PlainTime, PlainDateTime, PlainYearMonth, PlainMonthDay, Duration, Temporal.Now. All values are immutable, months go from 1 to 12.'
    - src: /blog/temporal-all-browsers/slide-04.webp
      alt: 'Month math clamps. January 31, 2027 plus one month: Date gives March 3, Temporal gives February 28.'
    - src: /blog/temporal-all-browsers/slide-05.webp
      alt: 'Not only one calendar: Hebrew, Islamic, Japanese, Chinese. withCalendar("hebrew"). Formatting goes through Intl.'
    - src: /blog/temporal-all-browsers/slide-06.webp
      alt: 'Shipping is not interoperable. My Interop 2027 proposal, #1381. Goal: the same results in every engine, backed by shared tests. Today teams keep a polyfill or a second Date path.'
    - src: /blog/temporal-all-browsers/slide-07.webp
      alt: 'My take: my team ships only Baseline. With Safari 27.3, Temporal should become Baseline.'
featured: false
---

Date has served JavaScript for 30 years. Its replacement is Temporal, and Safari 27.3 just closed the last gap.

I proposed Temporal as an Interop 2027 focus area (issue #1381).

Chrome and Edge have had it since version 144. Firefox since 139.

A quick reminder of why this matters.

## Why Date hurts

Date was copied from an old Java class, and it shows.

- Months start at 0. January is 0, December is 11.
- Every setter mutates the object. Pass a date into a function, and it can change under you.
- Only two time zones: UTC and the user's device. Anything else needs a library.
- No date without a time. A birthday or an 8:00 alarm can't be stored as is.
- String parsing is not consistent.
- Only the Gregorian calendar.

## What Temporal gives you

Date is one object for every case. Temporal gives you a type for each job, so the code shows what a value means.

- Instant: an exact moment.
- ZonedDateTime: a time in a real zone, DST-aware.
- PlainDate: a calendar day. No time, no zone.
- PlainTime: a wall-clock time.
- PlainDateTime: a date and a time, no zone.
- PlainYearMonth: a month, like December 2026.
- PlainMonthDay: a yearly date, like a birthday.
- Duration: a length of time.
- Temporal Now: the current moment as an Instant, a ZonedDateTime or a plain date and time.

All values are immutable. Months go from 1 to 12. Month math clamps instead of overflowing: January 31, 2027 plus one month gives February 28, not March 3.

## Not only one calendar

Temporal also supports non-Gregorian calendars: Hebrew, Islamic, Japanese, Chinese. In Israel, holidays follow the Hebrew calendar. Temporal does the math right there: add one year and get the same Hebrew date next year.

Formatting goes through Intl, so the output matches the user's locale.

For a team, every date rule the platform handles is one less library to ship and one less polyfill to maintain.

## Shipping is not the same as interoperable

That's what my proposal is about. The goal: the same results in every engine, backed by shared tests. Today teams still keep a polyfill or a second Date code path just in case.

## My take

My team ships only Baseline features to production. A linter checks it. MDN still marks Temporal as limited availability. With Safari 27.3, it should become Baseline Newly available. That's the moment I start writing new date code with Temporal, not Date.
