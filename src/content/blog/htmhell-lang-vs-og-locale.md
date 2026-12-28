---
title: 'HTMHell''s advent calendar: lang says en-GB, og:locale says en_GB'
description: 'HTMHell''s yearly advent calendar is open. Day 1 is a small HTML mystery: lang says en-GB, but og:locale says en_GB.'
date: 2026-12-01
kind: post
tags: ['accessibility', 'frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7533525498296066048/
featured: false
---

![HTMHell advent calendar 2026 is open: 24 days of HTML. Day 1: en-GB vs en_GB. Not a typo.](images/htmhell-lang-vs-og-locale/1.jpg)

HTMHell's yearly advent calendar is open.

Day 1 is a small HTML mystery: lang says en-GB, but og:locale says en\_GB. It is not a typo.

Terence Eden explains where the underscore comes from.

## lang

The lang attribute takes a BCP 47 language tag. Only letters, digits and a hyphen.

```html
<html lang="en-GB">
```

## og:locale

Open Graph uses a POSIX locale in the language\_TERRITORY format. Hence the underscore.

```html
<meta property="og:locale" content="en_GB">
```

## Why they differ

A language tells you only the language. A locale also covers dates, numbers and currency. Is 10/08/12 August 10 or October 8? Without a locale, you cannot tell.

## The proposal

Open Graph is barely maintained. Terence suggests deprecating og:locale and putting lang on specific meta elements instead. This is already valid HTML:

```html
<meta property="og:description" content="A book by Victor Hugo." lang="en-GB">
```

## My take

Screen readers use lang to pick the voice and pronunciation. With the wrong lang, a Hebrew voice reads English words. On Israeli sites that mix Hebrew and English, this is a common bug. Browsers also use lang for hyphens: auto and quote marks. Check lang on the HTML element first, and on every block in another language. og:locale can wait.
