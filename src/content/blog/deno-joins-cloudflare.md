---
title: 'Your runtime can have an expiry date: Deno joins Cloudflare'
description: 'Your runtime can have an expiry date. The Deno team is joining Cloudflare. Ryan Dahl announced it on October 9.'
date: 2026-11-07
kind: news
tags: ['frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7524853620467576832/
featured: false
---

![Deno joins Cloudflare. What happens to each part: Deno runtime, Deno Deploy, JSR, rusty_v8, and celld next.](images/deno-joins-cloudflare/1.jpg)

Your runtime can have an expiry date.

The Deno team is joining Cloudflare. Ryan Dahl announced it on October 9.

The goal is one platform where compute, storage, and communication work together, so apps don't have to assemble their own infrastructure. Building Deno Deploy showed the team how much complexity still sits under a good developer experience.

## What changes

- Deno runtime: one more year of monthly bug fixes and security releases. After that, active development ends. The code stays open for others to continue.
- Deno Deploy: runs for six more months, then shuts down. Paying customers get help moving to Cloudflare Workers.
- JSR: keeps running. Its infrastructure moves to Cloudflare.
- rusty\_v8: still maintained, and being integrated into workerd.

## What comes next

celld is a new project built on the Cloudflare Workers programming model. Scaling is built into the model. You don't wire it up by hand.

Durable Objects are at the center, especially for AI agent workloads. They give cheap serverless execution, persistent state, WebSockets, and a high-level JavaScript interface.

## For

Distributed apps without gluing together queues, databases, and sockets yourself.

## Against

Teams that built on Deno now have a deadline and a migration.

## My take

When I pick a runtime, I also pick the company behind it.

So I look at two kinds of code. Code on web standard APIs like fetch, Request, and Response moves between platforms with little work. Code tied to runtime-specific APIs becomes the migration.

On Deno Deploy? Six months is short. I'd start listing those dependencies now.
