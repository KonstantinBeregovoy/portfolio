---
title: 'HTTP statuses your frontend should handle on purpose'
description: 'Many apps know only two error states: “Loading” and “Something went wrong”. But the server already says what went wrong.'
date: 2026-11-08
kind: post
tags: ['frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7525250668459094016/
featured: false
---

![HTTP statuses your frontend should handle on purpose: 401 session expired, 429 too many requests, 503 and 504 service down, 413 content too large, 304 not modified.](images/http-statuses-frontend/1.jpg)

Many apps know only two error states: “Loading” and “Something went wrong”. But the server already says what went wrong. We just don’t read it.

I recently took a playful quiz where you guess the HTTP status from an everyday situation. The jokes were fun, but the short checklist at the end made me go through my own list.

## 401 Unauthorized

The session expired. Refresh the token silently. If that fails, send the user to login and bring them back to the same screen. Keep the form they were filling in.

## 429 Too Many Requests

Read Retry-After and wait. Disable the button and show when to try again. One trap: on a cross-origin API, the browser hides this header until the server lists it in Access-Control-Expose-Headers.

## 503 / 504

The service is down, or the gateway timed out. Show a clear error screen with a retry button. Retry should resend the failed request. Reloading the page throws away the user’s context. And please, no endless spinner.

## 413 Content Too Large

Check the file size before upload. If the server still returns 413, say it plainly: “File is too large. Max 10 MB.”

## 304 Not Modified

The browser handles this itself when the server sends ETag or Last-Modified. Our part is versioning: hashed asset filenames and a version for large responses. And no ?t=`Date.now()` that kills the cache.

## My take

I keep all of this in one place, the HTTP client layer. Components should not decide what to do with 401 or 429. A single retry policy and a single map from status to user message mean every new screen handles errors correctly from the start. QA tests one layer, not every screen.

I put error handling into the API contract on day one. After release, it costs more.
