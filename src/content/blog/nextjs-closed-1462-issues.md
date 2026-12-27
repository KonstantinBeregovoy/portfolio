---
title: 'Next.js closed 1,462 GitHub issues in about three weeks'
description: 'The backlog went from 2,244 to under 1,000. And 218 new reports arrived in the meantime. The number is not the interesting part.'
date: 2026-09-30
kind: post
tags: ['ai-tooling', 'leadership']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7511000523043483648/
carousel:
  label: 'Next.js closed 1,462 GitHub issues in about three weeks'
  slides:
    - src: /blog/nextjs-closed-1462-issues/slide-01.webp
      alt: '1,462 issues closed in three weeks. Next.js built a research agent to clear years of GitHub backlog.'
    - src: /blog/nextjs-closed-1462-issues/slide-02.webp
      alt: 'Silence isn''t evidence: 3,109 open issues in January 2025, a stale bot after 18 months, and a timestamp that can''t tell fixed from forgotten.'
    - src: /blog/nextjs-closed-1462-issues/slide-03.webp
      alt: 'Four steps, one sandbox: read, search, reproduce, challenge.'
    - src: /blog/nextjs-closed-1462-issues/slide-04.webp
      alt: 'Confidence, not guesses: a high bar to close, no blind trust, a safety net, a human final say.'
    - src: /blog/nextjs-closed-1462-issues/slide-05.webp
      alt: 'Most were already fixed: already fixed 37%, duplicate 19%, expected behavior 16%, not reproducible 6%, obsolete version 5%, other 17%.'
    - src: /blog/nextjs-closed-1462-issues/slide-06.webp
      alt: 'My take: an agent won''t solve who owns the backlog. Evidence over guesses.'
featured: false
---

The backlog went from 2,244 to under 1,000. And 218 new reports arrived in the meantime.

The number is not the interesting part. The process is.

## Inactivity Is Not Evidence

They had a stale bot that closed issues after 18 months of silence. Some of those were real bugs. Inactivity can't tell "fixed" from "forgotten".

## The agent researches, humans decide

Their agent tries to reproduce the bug when needed, on the reported version, latest stable, and canary. Then it looks for evidence against its own conclusion. The result is a confidence score with sources. Maintainers read the evidence for every issue before closing.

## Conservative by design

A failed reproduction alone is not enough to close. The agent is read-only outside its sandbox and ignores instructions found in issue text (prompt injection). And there is a Reopen action if a call was wrong.

More than half of the closed issues turned out to be already fixed or duplicates.

That was the initial cleanup. They have since added a second layer: two agents can now close the clearest cases on their own, up to 25 a week, no maintainer required.

## My take

Every team has a backlog nobody wants to touch. I once proposed regular time for refactoring. It kept losing to the roadmap. Not because people disagreed, but because cleanup had no owner and no cheap way to start.

An agent would not have solved the ownership problem. But I would use one to cut the research needed before prioritization: what's still relevant, what's already fixed, what's safe to close.

What I like most: the agent gives evidence, and a human makes the decision. Every result comes with sources, so the "why" is documented. I care about that a lot. It is the same reason I keep a changelog.
