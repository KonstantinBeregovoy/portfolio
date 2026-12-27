---
title: 'CORS won''t stop anyone from calling your API'
description: 'It only decides who can read the response. Most frontend devs I''ve worked with mix these up. Even in code reviews.'
date: 2026-11-22
kind: post
tags: ['frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7530235670951325696/
featured: false
---

![Blocked. Still executed. The request can still run on the server. Mistakes: reflected origin, \* on private endpoints, endsWith or includes. Real protection lives on the backend.](images/cors-does-not-protect-your-api/1.jpg)

It only decides who can read the response.

Most frontend devs I've worked with mix these up. Even in code reviews.

## What SOP actually does

Same-Origin Policy stops a script from reading data from another origin. Origin is protocol, domain and port. Even your API subdomain and your main domain are different origins for the browser.

Loading is allowed. Images, scripts and iframes work. Reading their content as data is not.

## What CORS does

CORS relaxes SOP. The server tells the browser: this site may read my response.

The browser makes the final call.

## Blocked doesn't mean not executed

This is the key part. A simple request without the right header still reaches the server and can run. The browser just hides the response from your code.

For PUT, DELETE or requests with Content-Type: application/json, the browser sends a preflight first. No permission, no main request.

And curl, Postman or another server don't care about CORS at all.

## Mistakes I see most often

- Reflecting any incoming origin, especially with Access-Control-Allow-Credentials: true. Then any site can read responses to your users' authenticated requests.
- Using \* on private endpoints.
- Trusting the null origin.
- Matching origins with endsWith or includes. An attacker can register a domain that contains your name.

## My take as a Frontend Lead

When I prepared the frontend for SOC, we worked with an allowlist of addresses and security headers. But CORS was just one layer.

Real protection lives on the backend: authentication, authorization, an exact allowlist.

So protect the request on the server. The browser only protects the response.

What's the worst CORS "fix" you've seen in production?
