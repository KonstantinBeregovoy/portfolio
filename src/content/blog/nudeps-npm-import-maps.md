---
title: 'Import npm packages in the browser by name, with no bundler'
description: 'Import npm packages in the browser by name. No bundler, no watcher. Nudeps makes it work. Built by Lea Verou. You still run npm install and write import { createApp } from "vue".'
date: 2026-11-21
kind: post
tags: ['frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7529895288749338625/
featured: false
---

![Just npm install. No bundler, no watcher: Nudeps by Lea Verou. Install once, one script tag, npm install as usual. JSX and TypeScript still need to compile.](images/nudeps-npm-import-maps/1.jpg)

Import npm packages in the browser by name. No bundler, no watcher. Nudeps makes it work.

Built by Lea Verou.

You still run npm install and write import { createApp } from "vue". The browser resolves it through an import map.

## How it works

Run npx nudeps install once per project. Add one script tag per page. That's the setup.

On every npm install, Nudeps copies your dependencies from node\_modules into client\_modules, in versioned folders, and regenerates the import map. Your own code stays untouched.

## What works

Runtime frameworks like Vue. Libraries like Lit, D3, gsap. Dynamic `import()`, local packages, npm aliases.

## Limits from the article

No code transforms. JSX and TypeScript still need a compiler, so React works, but without JSX it's awkward.

CJS support is very experimental, though some packages like lodash work through a shim.

Packages that use Node APIs such as the process object may need stubs.

npm only for now. pnpm and yarn are planned.

Bare specifiers don't work inside Workers yet.

Many small ESM modules can load slower at first. No benchmarks yet.

## My take

Lea writes that the goal is to make build tools lighter, composable and less essential. Not to remove them.

For ESM packages, the real job is resolving names to files. Browsers already do that with import maps. Running a full bundler only for this always felt heavy to me.

For prototypes, demos, internal tools and small sites, I'd try it first. In a big app with TypeScript and JSX, you compile anyway, so the gain is smaller for now.

I'm waiting for real performance numbers and pnpm support.
