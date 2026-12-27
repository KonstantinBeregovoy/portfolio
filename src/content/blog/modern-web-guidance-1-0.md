---
title: 'Modern Web Guidance 1.0: web platform knowledge for AI coding agents'
description: 'Your AI agent wrote frontend code yesterday. A custom JS modal instead of a dialog. A scroll listener where CSS already does the job.'
date: 2026-11-16
kind: news
tags: ['ai-tooling', 'accessibility', 'web-standards']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7527997129840304130/
featured: false
---

![Modern Web Guidance 1.0: web platform expertise for AI coding agents. Modernization, hundreds of closed gaps, Baseline inside, expert review.](images/modern-web-guidance-1-0/1.jpg)

Your AI agent wrote frontend code yesterday.

A custom JS modal instead of a dialog. A scroll listener where CSS already does the job. No focus management. No reduced motion.

Modern Web Guidance 1.0 targets exactly this. It's a set of skills that gives coding agents real web platform knowledge. The stable version is out. Firefox and Edge have joined Chrome in supporting and contributing to it.

What's inside:

## Modernization

A new workflow scans your HTML, CSS, JS, and package. json file. It finds code that is safe to upgrade and guides the agent through the changes. For now, it's static analysis on a limited set of patterns. Broader audits are planned.

## Hundreds of closed gaps

These are the places where models fail. Focus and inert, form validation, dialog transitions, task scheduling, layout shift, HTML sanitization, CSP, passkeys.

## Baseline inside

Every guide carries browser compatibility data. Recommendations match your browser support targets. Native HTML and CSS win over custom JS when they do the same job.

## Expert review

A tech lead signs off every guide. User-facing guides also get an accessibility review and testing with assistive technologies.

## Public evals

A dashboard compares agents with and without the guidance.

Early numbers from teams using it. At note inc., pass rates on modern web checks went from 61% to 94% across 180 runs. MetaMask's review bot checked about 480 PRs in five weeks. Engineers fixed 43 findings, with a median of 15 minutes from comment to fix.

It works with Claude Code, Cursor, Copilot, Codex, and other agents.

## My take

In my teams, only Baseline features go to production. We check it at the linter level. But a linter catches features that are too new. It doesn't catch code that is too old. A custom modal or a polyfill nobody needs passes every check. Good docs and context fix part of it. I still catch the rest in review.

Here the agent gets that knowledge up front. Written and tested by web standards and accessibility experts, with built-in compatibility data.

The accessibility part matters most to me. Testing with assistive technologies is what I do by hand with NVDA and VoiceOver. Seeing it built into agent guidance is a good sign.

The real test will be a live codebase with years of history.
