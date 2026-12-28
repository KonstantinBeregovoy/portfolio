---
title: 'JPEG XL vs AVIF: which one to serve?'
description: 'JPEG XL is now in all major browsers. Jake Archibald compared it with AVIF on October 15. Lossy photos. AVIF wins.'
date: 2026-10-20
kind: post
tags: ['frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7518330152884432897/
featured: false
---

![JPEG XL vs AVIF. AVIF wins for lossy photos, screenshots, transparency and HDR gain maps. JPEG XL wins for lossless photos and existing JPEGs.](images/jpeg-xl-vs-avif/1.jpg)

JPEG XL is now in all major browsers. Jake Archibald compared it with AVIF on October 15.

Lossy photos. AVIF wins. At default effort, JPEG XL files are 15-25% larger. At maximum effort, the gap is 6-20%.

Screenshots and transparency. The gap is bigger. At default effort, JPEG XL is 30-90% larger for screenshots and 31-44% larger for transparency.

Lossless. JPEG XL wins on photos. WebP is 9-17% larger, AVIF 30-120%. A JPEG converts to JPEG XL with no further loss and becomes 9-20% smaller.

HDR. The format supports gain maps, but browsers don’t decode them. The author calls this a significant limitation compared with AVIF. I wrote about HDR in my hdr-glow article.

The author’s default. AVIF 4:4:4 with the highest effort you can afford. If AVIF gives an unusually large file, try JPEG XL via jixel, a newer encoder.

## My take

Test on your own images, as the author says. Both encoders keep improving, so the advice may change. Converting existing JPEGs is the easy win.
