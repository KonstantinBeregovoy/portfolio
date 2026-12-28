---
title: 'Chrome 159: 4 features worth knowing'
description: 'Chrome 159: Prerendering cross-origin iframes, AccentColor follows accent-color, Scroll snap in single-axis scroll containers, javascriptURLs option in the Sanitizer API.'
date: 2026-12-11
kind: news
tags: ['web-standards', 'frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7537174730458652672/
featured: false
---

![Chrome 159, 4 features worth knowing: cross-origin iframe prerender, AccentColor follows accent-color, single-axis scroll snap, Sanitizer javascriptURLs option.](images/chrome-159/1.jpg)

## Prerendering cross-origin iframes

A prerendered page used to hold cross-origin iframes until activation. Now the page can opt in with one response header, and the iframes load during prerender too.

Supports-Loading-Mode: prerender-cross-origin-frames

Support: Chrome and Edge 159+. Not in Firefox or Safari.

## AccentColor follows accent-color

The AccentColor and AccentColorText system colors now take the element's accent-color value. Custom components match native form controls without repeating the hex.

```css
:root { accent-color: #f15a24; }
.badge { background: AccentColor; color: AccentColorText; }
```

Support: Chrome and Edge 159+. Not yet in Firefox or Safari.

## Scroll snap in single-axis scroll containers

A container with overflow-x: auto; overflow-y: clip now snaps only on the axis it scrolls. The other axis goes to the nearest ancestor that scrolls that way.

Support: Chrome and Edge 159+. Not yet in Firefox or Safari.

## javascriptURLs option in the Sanitizer API

Stripping javascript: URLs is now an explicit config option. Before, it depended on which method you called. Default behavior stays the same.

```js
setHTMLUnsafe(html, { sanitizer: new Sanitizer({ javascriptURLs: false }) })
```

Support: Chrome and Edge 159+, Firefox 158. No Sanitizer API in Safari yet.

## Also shipped

WebTransport congestionControl: "default", "throughput" or "low-latency". Chrome catches up here: Firefox 114+ and Safari 26.4+ already had it.

Speech recognition results get speechStartTime and speechEndTime timestamps. With the cloud backend they stay at 0.0 until Chrome 160.

## Origin trial

Passive passkey sign-in. Passkey or password sign-in shows as a non-modal suggestion, with no login form needed.

## My take

Cross-origin prerender is the most practical change. With the header on, embedded analytics and ads run before the user sees the page. Check that they wait for the prerenderingchange event. AccentColor is a nice theming shortcut, but it only works in Chromium for now, so keep a fallback color.
