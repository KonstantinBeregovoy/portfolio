---
title: 'Any HTML element can float in its own window'
description: 'Any HTML element can float in its own window, on top of every other app. Not just video. This is the Document Picture-in-Picture API.'
date: 2026-12-05
kind: post
tags: ['frontend', 'web-standards']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7534960568823152641/
featured: false
---

![Picture-in-Picture, not just for video. Timers, players, call controls. Chrome 116+, Edge 116+, Firefox 151+, no Safari.](images/document-picture-in-picture/1.jpg)

Any HTML element can float in its own window, on top of every other app. Not just video.

This is the Document Picture-in-Picture API. You call `requestWindow()` and move your element into the new window.

```js
const pip = await documentPictureInPicture.requestWindow();
pip.document.body.append(timer);
```

Good fit for:

- timers
- custom video players
- call controls: mute, camera, hang up

A few things I'd check before shipping it:

## User gesture required

`requestWindow()` works only after a click or a key press. Call it on page load and the promise rejects.

## Styles stay behind

The new window starts empty. Copy your stylesheets into it, or the element looks broken.

## Bring it back

When the user closes the window, your element goes with it. Listen to pagehide and append it back to the page.

## It lives as long as the tab

Close the tab and the window closes too. You also can't choose where it opens.

Support: Chrome and Edge 116+, Firefox 151+, desktop only. No Safari yet. So check 'documentPictureInPicture' in window and keep a normal fallback.

## My take

"Always on top" used to mean an Electron app or a browser extension. Now it's a web feature. I'd start with one small thing, like a timer or call controls, and treat the floating window as a bonus, not the main UI.
