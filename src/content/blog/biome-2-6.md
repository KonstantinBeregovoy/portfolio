---
title: 'Biome 2.6: closer to fully replacing Prettier and ESLint'
description: 'Biome is getting closer to fully replacing Prettier and ESLint! Version 2.6 adds support for Markdown, YAML, and SCSS, plus JavaScript plugins.'
date: 2026-11-19
kind: news
tags: ['frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7529157497249480704/
featured: false
---

![Biome 2.6: Markdown formatter about 92% compatible with Prettier, YAML 100%, SCSS, JS plugins in developer preview. Check your rules first. Then switch.](images/biome-2-6/1.jpg)

Biome is getting closer to fully replacing Prettier and ESLint! Version 2.6 adds support for Markdown, YAML, and SCSS, plus JavaScript plugins.

We already use Biome at OleOle. So far we haven't needed anything that only Prettier or ESLint has.

## Markdown

The parser fully covers CommonMark. The formatter is about 92% compatible with Prettier. GitHub Flavored Markdown works by default.

## YAML

The formatter is 100% compatible with Prettier. The linter has one rule so far.

## SCSS

Formatting works out of the box. CSS lint rules also run on SCSS, but some can't analyze loops and mixins yet.

## JavaScript plugins

Custom lint rules in JS or TS. Still a developer preview: only part of the internal API is open, and the team is asking for feedback.

## Also in the release

A Stylelint migration command, Tailwind v4 class sorting, and 59 rules moved to stable.

## My take

That's our setup, not every setup. Before you switch, list the rules and plugins your configs actually use, then check them against Biome. If they're covered, Biome is a great tool.
