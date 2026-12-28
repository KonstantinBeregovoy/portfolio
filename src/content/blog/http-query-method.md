---
title: 'HTTP just got its first new method in 20 years'
description: 'In June 2026, the IETF published RFC 10008 with the QUERY method: safe, idempotent, and with a request body. It bridges the gap between GET and POST.'
date: 2026-07-06
kind: news
tags: ['web-standards', 'frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7479823221064843264/
featured: false
---

If you have experience creating a similar search or analytics endpoint, this is for you: `axios.post('/api/search', { category: 'shoes', maxPrice: 100 })`

Everybody knows the drill. The query payload is too complex or voluminous for a standard URL, so we use POST. It works, but it's a flat-out lie architecturally. We are informing the entire HTTP infrastructure that this modifies the state, while, in fact, it is a pure read operation.

As a Frontend Architect, the biggest frustration I face when defining strict API contracts is the exact blurring of the lines between read and write operations. But in June 2026, the IETF officially deployed the solution: RFC 10008, introducing the QUERY method.

It's now officially added to the IANA registry as a Safe and Idempotent method, bridging the long-standing gap between GET and POST:

📥 Body Allowed: Send deeply nested filters, JSONPath, or GraphQL-like payloads cleanly in the request body. No more URL-encoded JSON jammed into query params.

🛡 Strictly Safe & Idempotent: Signals to proxies that it’s a read-only operation. If a network drop occurs, clients or proxies can safely and automatically retry the request.

⚡ Edge-Cacheable: Co-authored by engineers from Cloudflare and Akamai, the spec natively enables smart caching based on Path + Body Hashes.

Why not just "fix" GET and allow a body? Because a GET request with a body has no defined semantics. Legacy proxies, API Gateways, and WAFs (such as AWS CloudFront) often silently strip the body. With QUERY, if an intermediary box doesn't support it, it returns a predictable 405 Method Not Allowed, allowing your client to easily implement a POST fallback.

The era of abusing HTTP verbs for advanced search is officially coming to an end. It’s time to update our API design guidelines.

Before RFC 10008 rolls out globally, what has been your team's go-to workaround for massive search payloads?
