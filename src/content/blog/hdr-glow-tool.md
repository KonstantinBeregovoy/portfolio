---
title: 'A white pixel is not the brightest thing your screen can show'
description: 'On an HDR display, #fff is only SDR white. The screen can go much brighter. But in practice, CSS colors stop there.'
date: 2026-09-24
kind: post
tags: ['frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7508839098871349248/
featured: false
---

![A logo: a bear with the letters KB in a laurel wreath, "Arctic Solutions".](/blog/hdr-glow-tool/logo-sdr.jpg)

![The same logo as an HDR file made for LinkedIn: flatter on a screen without HDR.](/blog/hdr-glow-tool/logo-hdr.jpg)

On an HDR display, #fff is only SDR white. The screen can go much brighter. But in practice, CSS colors stop there. So a logo on a web page looks flat next to an HDR photo or video.

I built a free tool that fixes this: hdr-glow.

Drop a logo into the page. Pick the colors that should glow. Download the result.

It exports two files: an HDR JPEG for websites and a PQ JPEG for LinkedIn.

Open this post on an HDR phone. If it supports HDR images, the second image should look brighter than the first. On a screen without HDR, it looks flatter: it is the PQ file made for LinkedIn.

What you get:

- Input. PNG, JPEG, WebP, AVIF, or SVG.
- Glow up to 7.5x white. What you see depends on the display.
- No backend. It runs in your browser. Your files never leave it.
- Glowing text. A few lines of CSS and a 3 KB image.

For the curious: a JPEG encoder, the gain-map container (ISO 21496-1) and the PQ color profile are written from scratch in TypeScript. Colors are matched in OKLab, so "close to this color" means close to how the eye sees it.

It needs an HDR screen and Chrome 137+ or Safari 26+ (as of September 2026). Tested on a MacBook (Safari) and a Galaxy S23. An older Xiaomi did not glow, and the page says so.

## My take

The hard part was not the glow. It was that one file doesn't fit everywhere: the HDR JPEG is for the web, the PQ file is for LinkedIn.

Open source, MIT. [Tool](https://glow.bereg.dev), [GitHub](https://github.com/KonstantinBeregovoy/hdr-glow).
