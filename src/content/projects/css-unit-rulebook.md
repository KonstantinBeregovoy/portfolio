---
title: 'CSS Unit Rulebook'
summary: 'Reference site for all 63 CSS units, with live demos, browser support computed from MDN data, and an assistant that answers questions from the site''s own text.'
type: 'personal'
year: 2026
role: 'Author'
status: 'live'
stack: ['Astro', 'TypeScript', 'CSS', 'Web Components', 'Playwright', 'axe-core', 'Cloudflare Workers', 'Workers AI', 'Vectorize', 'Claude API']
featured: true
order: 25
cover: '/img/units-rulebook.png'
book: 'css-unit-rulebook'
post: 'ask-the-rulebook-rag'
links:
  - { label: 'Website', href: 'https://units.bereg.dev/' }
---

## Problem

Units like `vw`, `rem` or `dvh` are hard to explain with a static example: their value depends on the viewport and the root font size, which a normal page cannot change.

## What I did

- One page for each of the 63 units in seven groups, with the formula, an example and related units.
- Demos run in same-origin iframes, where the frame is the viewport and its root, so the numbers are measured, not modelled.
- Browser support and Baseline are generated from `@mdn/browser-compat-data`, never typed by hand.
- Guides, a glossary, a decision tree and a CSS checker for unit mistakes.
- Ask the Rulebook: a RAG assistant at `/ask/`. The site text is split into 229 sections, embedded with Workers AI and stored in Vectorize. Claude Haiku writes a short answer only from the closest sections, with numbered links to them, or says the Rulebook does not cover the question. The model was chosen with an eval of retrieval, facts and refusals. The page works without JavaScript too.

## Result

Live at units.bereg.dev: static pages, plus one Cloudflare Worker for the answer API. About 625 Playwright tests in Chromium and about 480 in each of Firefox and WebKit, including axe checks of every page, and 63 unit tests of the Worker.

## Decisions

- Astro static with a strict CSP: no inline scripts or styles.
- Every page reads without JavaScript; demos are an enhancement with a static table as fallback.
- Logical CSS only, checked by a linter, so a right-to-left version needs no rewrite.
- The assistant gives links, never the text of a section, and withholds an answer that copies 40 words or more of a source, so the site is still read page by page.
- Questions are plain text only: hidden characters that could carry an instruction for the model are removed before the search sees them. Questions are never logged, and requests are rate-limited.
