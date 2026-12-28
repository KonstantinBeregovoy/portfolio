---
title: 'Chrome 158: 6 features worth knowing'
description: 'Chrome 158: the <install> element and the Web Install API, Media element pseudo-classes, ::highlight(*), flow-start and flow-end, the side attribute on <textPath>, WebHID on Android.'
date: 2026-11-18
kind: news
tags: ['web-standards', 'frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7528890588536926208/
carousel:
  label: 'Chrome 158: 6 features worth knowing'
  slides:
    - src: /blog/chrome-158/slide-01.webp
      alt: 'Chrome 158, 6 features worth knowing: install and the Web Install API, media pseudo-classes, ::highlight(*), flow-start and flow-end, side on textPath, WebHID on Android.'
    - src: /blog/chrome-158/slide-02.webp
      alt: 'Install element and Web Install API: Chromium 158 only. :playing, :paused, :buffering: Chromium 158, Firefox 150, Safari 15.4.'
    - src: /blog/chrome-158/slide-03.webp
      alt: '::highlight(*) and flow-start / flow-end: Chromium 158, not in Firefox or Safari.'
    - src: /blog/chrome-158/slide-04.webp
      alt: 'side on textPath: Chromium 158, Firefox 61, not in Safari. WebHID on Android: Chrome Android 158 only.'
    - src: /blog/chrome-158/slide-05.webp
      alt: 'My take: media pseudo-classes matter most. Chrome was the last engine without them.'
featured: false
---

## The `<install>` element and the Web Install API

Ask the user to install a web app from its manifest URL, even from another domain. The `<install>` element does it in plain HTML, without JavaScript. The `install()` method on navigator is the JavaScript version. Admins can turn both off with a policy.

Support: Chrome and Edge 158. Not in Firefox or Safari.

## Media element pseudo-classes

Style `<audio>` and `<video>` by playback state, with no JS event listeners: `:playing`, `:paused`, `:seeking`, `:buffering`, `:stalled`, `:muted`, `:volume-locked`.

video:buffering + .spinner { display: block; }

Support: Chrome and Edge 158, Firefox 150+, Safari 15.4+.

## `::highlight(*)`

One rule for all custom highlights from the CSS Custom Highlight API. It has zero specificity, so a named rule like `::highlight(search)` still wins.

Support: Chrome and Edge 158. Not yet in Firefox or Safari.

## flow-start and flow-end

Aliases for flex-start and flex-end that follow the logical direction of content. Same result, clearer name when placement is reversed, for example in Grid Lanes.

```css
justify-content: flow-end;
```

Support: Chrome and Edge 158. Not yet in Firefox or Safari.

## The side attribute on `<textPath>`

`side="right"` moves SVG text to the other side of the curve. Text can sit inside or outside a circle without reversing the path data.

Support: Chrome and Edge 158, Firefox 61+. Not in Safari.

## WebHID on Android

The same API desktop has had since Chrome 89, now on Android 17 and later. Custom keyboards, gamepads, Stream Deck style devices. WebView is not supported.

Support: Chrome on Android 158. Not in Firefox or Safari.

## Also shipped

object-fit and object-position for SVG in `<object>` and `<embed>`. Incremental rendering in OfflineAudioContext. Permissions Policy focus-without-user-activation. Three WebTransport updates.

## My take

Media pseudo-classes matter most. Chrome was the last engine without them, so is-playing and is-buffering class toggles can go once your users update. Install and WebHID are Chromium only. Check support first and keep your current install flow. `::highlight(*)` is safe to add now: browsers without it just skip the rule. flow-start and flow-end are aliases, so flex-start and flex-end still do the same job. side on textPath works in Chromium and Firefox. Safari still needs the reversed path.
