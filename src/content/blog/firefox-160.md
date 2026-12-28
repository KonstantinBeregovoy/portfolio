---
title: 'Firefox 160: 3 features worth knowing'
description: 'Firefox 160: On-device speech recognition, WebTransport gets closer to the spec, ::-webkit-input-placeholder works.'
date: 2026-11-13
kind: news
tags: ['web-standards', 'frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7526827349754060800/
featured: false
---

![Firefox 160, 3 features worth knowing: on-device speech recognition, WebTransport custom headers and byte-stream datagrams, ::-webkit-input-placeholder.](images/firefox-160/1.jpg)

## On-device speech recognition

The Web Speech API now does speech-to-text locally on desktop. It runs in real time, supports 40 languages and sends no audio to a server. It doesn't work on Android, and there is no cloud mode.

Support: Chrome 139+ (on-device via processLocally), Edge experimental, Firefox 160 desktop. Safari on-device not confirmed.

## WebTransport gets closer to the spec

You can now send custom headers on the CONNECT request: new `WebTransport(url, { headers })`. The server's headers come back in responseHeaders. With datagramsReadableType: "bytes", a BYOB reader reads datagrams into one reused buffer, so there's no new Uint8Array for every packet.

Breaking: `exportKeyingMaterial()` now requires context.

Support: WebTransport in Chrome 97+, Firefox 114+, Safari 26.4+. The headers option is not shipped in Chrome or Safari yet.

## ::-webkit-input-placeholder works

Firefox now treats it as an alias of `::placeholder`. Old CSS that styled placeholders only with the WebKit prefix now works in Firefox too.

Support: Chrome and Safari have had it for years.

## Behind flags (about:config)

`blocking="render"` on link, script and style. Chrome 105+, Safari 18.2+.

`loading="lazy"` on video and audio. Chrome 148+, Safari not yet.

Speculation-Rules HTTP header. Chrome 121+, Safari behind a flag.

## My take

On-device speech is the big one. You get voice input without sending audio to the cloud. Android and Safari still need a fallback. If you use WebTransport, check your `exportKeyingMaterial()` calls. Write `::placeholder`, not the prefix. You can add lazy loading to video now: browsers that don't know the attribute just ignore it.
