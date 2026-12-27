---
title: 'X replaced three web servers with one app on Vite, React, Fastify and Relay'
description: 'X replaced three web servers with one app on Vite, React, Fastify, and Relay. On slow 4G, the first post went from 23.9 to 2.7 seconds.'
date: 2026-11-14
kind: post
tags: ['frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7527289849037582337/
featured: false
---

![X web app rewrite, 3 servers to 1 app. First post on slow 4G: profile page 23.9 s to 2.7 s, signed-in Home feed 24.6 s to 14.1 s.](images/x-web-app-rewrite/1.jpg)

X replaced three web servers with one app on Vite, React, Fastify, and Relay. On slow 4G, the first post went from 23.9 to 2.7 seconds.

Before, there was one server for people, one for search crawlers, and one for link previews. Now one app handles all three.

## Who gets what

People get streaming HTML. Verified crawlers get a ready document. Preview bots get only the `<head>` tags.

## Numbers

These numbers are for a profile page over slow 4G. On profile and post pages, the browser doesn't load any JavaScript before the first post.

The signed-in Home feed is still rendered on the client. There it went from 24.6 to 14.1 seconds. Still better, but not 9 times better.

## Team

A few engineers built the first version in under six months. Agents ported old logic, converted pages, and wrote tests. People made the architecture decisions and reviewed the code.

## My take

I like the bot part the most. In my projects, SEO and link previews were always added at the end, on top of the main rendering. Here, bots are part of the main design.

About the numbers, look at the conditions. 23.9 to 2.7 is one page on a slow network. The Home feed numbers are more modest, and X shows them too. That's honest.

About AI, I work the same way. Agents move code and write tests fast. I make the decisions and review every change.
