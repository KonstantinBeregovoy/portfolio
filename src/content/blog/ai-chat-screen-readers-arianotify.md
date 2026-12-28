---
title: 'Your AI chat may be unusable with a screen reader'
description: 'Streaming makes a screen reader read every chunk, and the reply stutters. The fix: announce the finished reply once, and now there is a native way to do it: ariaNotify().'
date: 2026-12-18
kind: post
tags: ['accessibility', 'ai-tooling', 'web-standards']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7539659331311386626/
featured: false
---

![AI chats stutter in screen readers. Fix: announce the finished reply once. One live region, "Loading" every 5 seconds, ariaNotify().](images/ai-chat-screen-readers-arianotify/1.jpg)

Your AI chat may be unusable with a screen reader. Streaming makes it read every chunk, and the reply stutters.

The fix: announce the finished reply once. And now there is a native way to do it in every major browser: `ariaNotify()`.

Full-screen AI chats like Claude, ChatGPT, Gemini and Copilot need extra accessibility work. Skipping it has a simple cost: a whole group of users can't use your core feature.

## Announcements

The most common mistake is aria-live on every message. Use one dedicated live region at the end of the DOM.

Wait until streaming ends. Then announce the whole reply.

Is loading text visible? Announce the same text. Only an animation? Announce "Loading" after about 5 seconds and repeat every 5 seconds.

## Structure

Each message is an article with a visually hidden heading: "You said:" or "Assistant said:". It replaces the left/right alignment that a screen reader doesn't convey. And headings are the most common way screen reader users navigate.

Don't wrap every message in a landmark. In a VoiceOver test, a long session grew from 3 landmarks to 23.

## Keyboard

Add F6 to jump between areas. On the web use Control+F6, because browsers already use bare F6.

## `ariaNotify()`

A live region needs an element that exists in the DOM before you change its text. `ariaNotify()` is one call on the document or on an element:

```js
ariaNotify("Thinking...")
ariaNotify(reply)
```

## What MDN says

priority "high" works like `aria-live="assertive"`. But aria-live announcements still take priority over `ariaNotify()`.

No user gesture needed. So don't flood users with announcements.

The voice follows the element's lang.

Several calls in a row are not guaranteed to be read. Combine them into one.

In Chrome and Edge, iframes can be blocked from using it with Permissions-Policy aria-notify.

Support: Chrome and Edge 141, Firefox 150, Safari 27. For older browsers, GitHub maintains a polyfill.

Eric Bailey, who wrote the Smashing Magazine article on this, still advises waiting. I'd use it now, with a fallback. What's left is consistent behavior across browsers and screen readers. That is what the Interop 2027 proposal for `ariaNotify()` is about. It is under review now, the final list is expected in February.

## My take

At Perimeter 81 and Payouts, I tested interfaces with NVDA and VoiceOver myself. At OleOle we pay attention to these details in the chat and in microblogging. Linters catch what is in the code. You only catch announcements by listening, so we check those too.
