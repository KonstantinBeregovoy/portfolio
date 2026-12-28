---
title: 'Next 16.4: Cache Components are now recommended for every app'
description: 'The Next team says Cache Components are now the best choice for every app. Until now, the old model still won on cost and performance in some cases.'
date: 2026-10-18
kind: news
tags: ['frontend', 'ai-tooling']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7517603332069466112/
featured: false
---

![Next.js 16.4: Cache Components are now recommended for every app. create-next-app, ensureStatic, next upgrade --agent.](images/next-16-4-cache-components/1.jpg)

The Next team says Cache Components are now the best choice for every app. Until now, the old model still won on cost and performance in some cases. 16.4 closes those gaps.

## Defaults

Apps created with create-next-app get Cache Components out of the box. All other apps get it by default in Next 17.

## ensureStatic

Set it on a route or a layout. If a dynamic component sneaks into a static page, the build fails. It has three levels: shell, prefetch, and navigation.

## next upgrade `--agent`

It gives your coding agent upgrade steps for your version. Separate Skills help with the Cache Components refactor.

## My take as a Frontend Engineer

I like that a dynamic component on a static page breaks the build.

With an agent running the migration, nobody reads every line of the diff. So for routes that must stay static, I'd set ensureStatic before the agent starts.
