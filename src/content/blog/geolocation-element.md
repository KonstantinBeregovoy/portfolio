---
title: '<geolocation>: The New HTML Element That Fixes Location Permissions (With Code)'
description: 'The element that finally fixes geolocation permission prompts. No more dead-end denials, no more manual JS boilerplate. How it works, the fallback pattern for the browsers that don''t support it yet, and the full code.'
date: 2026-08-25
kind: article
tags: ['web-standards', 'frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7498038180496134144/
featured: false
---

Permission prompts break trust on the web. Constantly.

A script fires `getCurrentPosition()`. A dialog interrupts the user mid-scroll. They dismiss it without thinking, and that's it. No recovery. No hint about what to do next.

Just a feature that quietly stopped working. Forever, unless the user digs through browser settings on their own.

Chrome 144 ships a fix. Not a JS patch. An HTML element: `<geolocation>`.

I went through the spec, tested the fallback pattern, and here's what you need to know.

## Where it came from

It didn't start as `<geolocation>`. First it was a generic `<permission>` element with a `type` attribute, one tag meant to cover camera, mic, and location access at once. Chrome ran an origin trial on that for over a year.

The results were good. Immobiliare saw 20% more successful geolocation flows. ZapImóveis recovered over half of previously blocked users, just by switching to the element.

But Apple and Mozilla weren't sold on "one tag for everything." Each permission type has its own quirks. Cramming them into one generic control doesn't scale well.

So the team split it. Capability-specific elements instead. `<geolocation>` shipped first. `<usermedia>`, for camera and mic, is running its own origin trial right now.

## What it does, in practice

![Click the button, three outcomes. First visit: the browser shows the prompt. Previously denied: one-click recovery offered. Already granted: instant refresh, no prompt.](images/geolocation-element/click-outcomes.png)

*What happens when the user clicks the button, based on their permission history*

The element renders a button the browser controls, not you. Click it, and depending on the user's permission history, one of three things happens.

First-time visit: they get asked. Previously denied: they get a shot at undoing that. Already granted: they get a fresh position, no re-prompt.

Here's the markup:

```html
<geolocation id="geo-element">
  <button id="fallback">Use my location</button>
</geolocation>
```

That `<button>` inside is your fallback content, and the logic for it lives entirely in JS, further down. Browsers that support `<geolocation>` skip the button and render their own native one. Browsers that don't, just show the button as written.

No feature detection needed for the basic case. It works both ways on its own.

## Three attributes, that's most of it

`accuracymode="precise|approximate"`. Same idea as `enableHighAccuracy` from the old API. `approximate` is the default, faster, easier on the battery. `precise` costs more power for a tighter radius.

`autolocate`. Tries to fetch location on load, but only if permission was already granted before. It will never surprise the user with an unexpected prompt. That part's non-negotiable by design.

`watch`. Switches from a one-shot fetch to continuous tracking. Fires `location` events as the user moves. Same battery cost as `precise`. Worth knowing it exists, but the examples below stick to a single fetch, the more common case.

All three together, if you need them:

```html
<geolocation id="geo-element" accuracymode="precise" autolocate watch>
  <button id="fallback">Use precise location</button>
</geolocation>
```

## Handling the data

One event covers everything: `location`. No separate success and error callbacks to juggle, honestly the part of the old API I disliked most.

```js
if ("HTMLGeolocationElement" in window) {
  const geo = document.getElementById("geo-element");

  geo.addEventListener("location", () => {
    if (geo.position) {
      const { latitude, longitude, accuracy } = geo.position.coords;
      // update your UI
    } else if (geo.error) {
      switch (geo.error.code) {
        case geo.error.PERMISSION_DENIED:
          // rare here, the element is always user-invoked
          break;
        case geo.error.POSITION_UNAVAILABLE:
          // no GPS/Wi-Fi/cell signal, or a VPN in the way
          break;
        case geo.error.TIMEOUT:
          // hardware or detection took too long
          break;
      }
    }
  });
}
```

One more thing, for debugging. There's an `isValid` / `invalidReason` pair that tells you why the button might be disabled. Element scrolled off screen, obscured by something, too many `<geolocation>` tags on one page. All developer mistakes. None of this should ever reach a real user.

## The fallback isn't optional yet

![The page loads with a fallback button inside, then feature detection. Chromium 144+: the native element renders. Firefox, Safari, others: the fallback button and the classic API.](images/geolocation-element/fallback-flow.png)

*How the page decides between the native element and the classic API fallback*

Support today is Chromium, and only Chromium. Chrome 144+, Edge 144+, Opera 144+ on desktop. Chrome Android on mobile, and nothing else. Firefox, Safari, every other mobile browser: zero. Firefox and WebKit have both said they're open to implementing it eventually. Eventually isn't now.

![Browser support. Yes: Chrome, Edge and Opera 144+ on desktop, Chrome Android. No: Firefox, Safari and the other mobile browsers.](images/geolocation-element/browser-support.png)

*Support today: Chromium only, on both desktop and mobile*

So the old `navigator.geolocation` fallback still has to be there. All the logic stays in JS, keeping the HTML clean:

```js
if (!("HTMLGeolocationElement" in window)) {
  const fallbackButton = document.getElementById("fallback");

  fallbackButton.addEventListener("click", () => {
    fallbackButton.disabled = true;

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        fallbackButton.disabled = false;
        // update your UI
      },
      (error) => {
        fallbackButton.disabled = false;
        console.error(`Fallback error: ${error.message}`);
      },
      { enableHighAccuracy: true, timeout: 20000, maximumAge: 0 }
    );
  });
}
```

Disable the button on click. This matters more than it looks. This API isn't rate-limited by the browser the way `<geolocation>` is, so nothing stops a user from spam-clicking and blocking themselves through sheer impatience.

Want continuous tracking instead of a single fetch? Swap `getCurrentPosition` for `watchPosition`, and clear the watcher ID before you register a new one. Same pattern, one extra step.

Don't want to write this by hand at all? There's a polyfill on npm, `geolocation-element-polyfill`. It swaps in a custom element backed by the same old API when native support is missing.

## Styling has guardrails, not freedom

You can theme it. Background, color, border, radius, shadow, all fair game. But the browser enforces limits against deceptive UI. Minimum contrast. No transparency. No negative margins. No gradients, no distortion. Bounded min and max size.

Cross any of those lines and `invalidReason` returns `style_invalid`. The button just stops working. No warning banner, no console error you'll notice right away. It silently breaks.

One new pseudo-class ships with it:

```css
geolocation:granted {
  border: 2px solid green;
}
```

## Where I land on this

Good direction. Explicit intent instead of ambient script prompts, recovery built in, way less boilerplate than the old approach.

But it's Chromium-only, still experimental, and I wouldn't ship it as your only path to location data right now. The pattern above, native element with a classic-API fallback baked in, is the only way I'd use this in production today.

Are you planning to adopt `<geolocation>` once broader support lands, or is the old API still doing the job fine for your use case?
