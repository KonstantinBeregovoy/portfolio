---
title: 'modern-web-types: another option to the standard TypeScript DOM types'
description: 'You use the standard TypeScript types. That is a good default. But there is another option. modern-web-types, from Philip Walton, is a package of type definitions that replaces or extends lib.dom.d.ts.'
date: 2026-10-05
kind: post
tags: ['frontend', 'web-standards']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7512902281160372224/
featured: false
---

![A tradeoff, not an upgrade. lib.dom.d.ts requires 2+ engines and warns on single-engine APIs. modern-web-types requires 1 and does not.](images/modern-web-types/1.jpg)

You use the standard TypeScript types. That is a good default.

But there is another option.

modern-web-types, from Philip Walton, is a package of type definitions that replaces or extends lib.dom.d.ts. It is not a library with functions.

## How it differs from the standard types

Official TypeScript types are conservative. They include only APIs implemented in at least two browser engines. This protects you from accidentally using something that works in one browser only.

Walton's package lowers the threshold to one engine. That brings types for the View Transition API, the Long Animation Frame API, and `fetchLater()`. The generator is the same as for the official types. Only the input criteria differ.

At the time of the article, the scale is 433 interfaces, 223 global variables, and 311 new properties and methods.

## The package stays current

This is not a manual project. Once a week an automated job runs the generator on fresh data and compares the result with the last published version. If something changed, a PR is opened, and after approval a new version is released. So the numbers above are a snapshot, not a constant.

## But it is not an upgrade

Here is what matters. It is a tradeoff, not a "newer and better version for everyone". For production code that must work for all users, the standard types are safer. TypeScript warns you when an API is not supported everywhere.

## Where the package is actually useful

In prototypes and experiments. And where you already knowingly use APIs that exist in only one browser. For example, the View Transition API for page transitions or `fetchLater()` for analytics when the user leaves the page. In those places you are tired of as any and ignoring type errors.

## My take as a Frontend Lead

It is a tool for a specific job, not a default for every project. If you work at the edge of the web platform, give it a try. If you write code for all users, stay on the standard types.
