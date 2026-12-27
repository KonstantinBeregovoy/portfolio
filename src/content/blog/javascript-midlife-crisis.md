---
title: 'JavaScript is having a midlife crisis'
description: 'More and more, Rust builds our JavaScript. Then an engine written mostly in C++ runs it. Build tools are moving to Rust, Go, and Zig.'
date: 2026-10-25
kind: post
tags: ['frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7520127341667487744/
featured: false
---

![Faster tools. Fewer people who can fix them. We gain faster builds, faster feedback, less CI waiting. We pay: the tool is not JavaScript, fewer can read it, fewer can fix it.](images/javascript-midlife-crisis/1.jpg)

More and more, Rust builds our JavaScript. Then an engine written mostly in C++ runs it.

Build tools are moving to Rust, Go, and Zig. The reason is simple. They are fast.

Maroun Baydoun wrote a sharp essay about the other side of this.

## What we gain

Faster builds. Faster feedback. Less waiting in CI.

## What we pay

Before, tool authors and tool users spoke the same language. When a build tool broke, we could read the code and send a pull request.

Now many tools are written in Rust, Go, or Zig. Maroun's argument: fewer of us can read them, and fewer can fix them. The code is open, but the door is narrower. I think that is fair.

## Fashion plays a role too

"Written in Rust" has become a selling point. Strong benchmarks make the choice feel obvious.

Rust and Go are often the right choice for a tool. The problem is that we talk about speed and rarely about the cost.

## My take

For a product team, a build tool is a dependency. A faster one saves minutes. A black box takes away our ability to patch it.

So I ask three things before adopting it. How much time does it save in our own pipeline? Who maintains it? What do we do if it breaks?

Would you take a much faster build if it meant you could no longer read the tool's code?
