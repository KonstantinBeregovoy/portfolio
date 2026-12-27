---
title: 'Claude Code now reads AGENTS.md'
description: 'On September 18, Claude shipped this in version 2.1.277. If a project has no CLAUDE.md, Claude Code reads AGENTS.md instead.'
date: 2026-09-20
kind: news
tags: ['ai-tooling']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7507408075323064320/
featured: false
---

On September 18, Claude shipped this in version 2.1.277. If a project has no CLAUDE.md, Claude Code reads AGENTS.md instead. You can change this under Project instructions in /config.

Not available yet on Bedrock, Vertex, or Foundry.

## Less duplicated setup

AGENTS.md is already used by other coding agents. Before this, a repo with several tools needed a symlink or an AGENTS.md import in CLAUDE.md. Now the default covers the simple case: a repo with AGENTS.md and no CLAUDE.md.

## One detail to know

By default, if a CLAUDE.md exists in your working directory or above it, AGENTS.md isn't read at all. Even a personal CLAUDE.local.md counts. To read both, change the setting.

## Built on mods

This support is a built-in mod, and its source is public in the claude-code repo. Anthropic says you can build custom versions of project instructions yourself. Mods are in early access, so the API may change without notice.

## My take

Over the past two months, I've worked with Claude Code more than Cursor, so how it reads project instructions matters to me.

Agent instructions are project documentation, not enforced config. Claude treats them as context. Here is how I would handle them:

- Keep shared rules in one file. Separate copies of the same rules tend to drift.
- Keep it short and concrete: commands, conventions, what not to touch.
- Review it in PRs like code.
- For rules that must hold, use automated checks like hooks or CI.

But the part I'm watching is mods. This mod decides which instruction files the harness loads. That goes beyond editing a text file.
