---
title: 'Config Inspector said one rule takes 45% of my lint time. Turning it off saved about 0.9 s'
description: 'Version 3.4 added a Stats tab that shows where lint time goes. I tried it on a React app from my work: 55 TypeScript files, with a temporary ESLint config (typescript-eslint with type-checked rules).'
date: 2026-10-06
kind: post
tags: ['frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7513243598398873601/
featured: false
---

![ESLint Config Inspector, the Stats tab: lint time and a table of slow rules.](images/eslint-config-inspector-stats/1.jpg)

Version 3.4 added a Stats tab that shows where lint time goes. I tried it on a React app from my work: 55 TypeScript files, with a temporary ESLint config (typescript-eslint with type-checked rules). My team uses Biome, so this was only an experiment.

A full run took about 8.5 s. Slow Rules put no-misused-promises on top with 1.73 s.

I disabled it. The run got about 0.9 s faster. Most of the time, it moved to the next type-aware rule, no-unsafe-assignment.

My guess: the first type-aware rule pays for building the type program, so the table blames it for a shared cost.

My first run misled me too. It blamed import-x/no-cycle for 43% of the time. The cause was a misconfigured alias resolver. After I fixed it, the rule almost disappeared from the table.

Then I turned off all type-aware rules at once. The run dropped from about 8.5 s to 3.0 s. Type-aware linting took around 65% of the time. By plugin, @typescript-eslint took 84% of rule time. import-x took almost nothing.

It's a small project, so the numbers are small.

## My take as a Frontend Lead

One thing to know: the top row of a profiler table is not always the cost. Check plugins first, review your config, and measure after each change.
