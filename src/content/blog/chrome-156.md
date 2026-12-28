---
title: 'Chrome 156: 4 features worth knowing'
description: 'Chrome 156: Failed module imports are no longer cached, IndexedDB on SQLite, random() in CSS, :navigation-source.'
date: 2026-10-22
kind: news
tags: ['web-standards', 'frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7518978831639015424/
featured: false
---

![Chrome 156, 4 features worth knowing: retry failed imports, IndexedDB on SQLite, random(), :navigation-source.](images/chrome-156/1.jpg)

## Failed module imports are no longer cached

If `import()` fails on a bad network, you can call it again. Before, the failure stuck, and every retry failed too.

Support: Chrome 156, Firefox 155. Not yet in Safari.

## IndexedDB on SQLite

Chromium moves IndexedDB from LevelDB to SQLite. There is no API change. For now, it applies only to new data stores. Existing data stays on LevelDB.

Support: Firefox and Safari already use SQLite.

## `random()` in CSS

Returns a random value from a range, for example, top: `random(0%, 100%)`.

Support: Chrome 156, Safari 26.2+. Behind a flag in Firefox 158.

## `:navigation-source`

Selects the link, button, or form that started the navigation. Useful for view transitions.

Support: Chrome 156. Not yet in Firefox or Safari.

Also shipped: WebTransport headers and responseHeaders, scroll-snap-type: pair, and overflow: scroll clip. All three are new in Chrome 156. Firefox and Safari don't have the last two yet. WebTransport headers are in WebKit source, but I could not confirm a Safari release.

## My take

Module retry is the most practical one. Lazy chunks can finally recover on a weak network. Safari does not have it yet, so keep your retry wrapper. IndexedDB needs no code changes, but test on a fresh profile. `random()` works in two engines, but the spec is still moving, so use `@supports`.
