---
title: 'Chrome 153 ships <camera> and <microphone>'
description: 'Chrome 153 just shipped <camera> and <microphone>: declarative HTML elements that request media access without a single line of JavaScript.'
date: 2026-09-11
kind: news
tags: ['web-standards', 'frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7504135787614085120/
carousel:
  label: 'Chrome 153 ships <camera> and <microphone>'
  slides:
    - src: /blog/chrome-153-camera-microphone/slide-01.webp
      alt: 'Camera and microphone capability elements. Chrome 153 ships declarative HTML elements for camera and microphone access.'
    - src: /blog/chrome-153-camera-microphone/slide-02.webp
      alt: 'Three releases, one philosophy: geolocation in 144, usermedia in 151, camera and microphone in 153.'
    - src: /blog/chrome-153-camera-microphone/slide-03.webp
      alt: 'From script to semantics: getUserMedia() compared with the camera and microphone elements.'
    - src: /blog/chrome-153-camera-microphone/slide-04.webp
      alt: 'Browser support: 0 formal positions stated by WebKit and Mozilla.'
    - src: /blog/chrome-153-camera-microphone/slide-05.webp
      alt: 'My take: great pattern, premature proposal.'
    - src: /blog/chrome-153-camera-microphone/slide-06.webp
      alt: 'Take action: support the issues, not the post. WebKit #651, Mozilla #1392.'
featured: false
---

Chrome 153 just shipped `<camera>` and `<microphone>`: declarative HTML elements that request media access without a single line of JavaScript.

This continues the line that started with `<geolocation>` in Chrome 144: gradually replacing generic, script-triggered permission prompts with purpose-built elements that manage the whole flow. Chrome first tested this for media with the combined `<usermedia>` tag in Chrome 151, then split it into atomic `<camera>` and `<microphone>` elements in 153.

No more `getUserMedia()` boilerplate. No more building your own "you blocked this, here's how to fix it" UI when a user denies access by mistake.

Declarative by design: the browser renders the button, handles the click, delivers the stream.

Built-in permission recovery: the real win. Right now, once a user denies camera access, getting it back requires a custom UI that points to browser settings. This solves that natively.

Single-capability: `<camera>` is video only, `<microphone>` is audio only. Need both? `<usermedia>` still covers that.

Progressive enhancement, most likely: `<usermedia>` was built to degrade gracefully, rendering as an unknown element with your fallback `<button>` inside for unsupported browsers. Chrome hasn't spelled this out explicitly for `<camera>`/`<microphone>` yet, but given they share the same mechanism, I'd expect the same pattern to carry over.

## My take as a Frontend Lead

Strong idea, especially for live-chat/live-video products, where a user accidentally denying camera access mid-session is a real drop-off risk.

But it's Chrome-only. I checked WebKit's and Mozilla's standards-position trackers: neither has a formal position yet. WebKit hasn't responded at all. Mozilla has triaged and assigned it, but still marked it as "needs proposed position."

That makes an Interop proposal premature: Interop converges engines on things they've already agreed matter, and here two of three haven't weighed in. So instead, I left a comment on both issues with a real use case, asking where things stand.

Worth testing in Chrome. Not worth shipping yet.

If you build anything with camera/mic access, add your voice to the WebKit and Mozilla issues. That's what actually moves this forward, not another LinkedIn post.
