---
title: 'Jay Framework: a11y-validator'
summary: 'Open-source contributions to Jay Framework (Wix): accessibility rules that catch what Lighthouse does not, plus fixes in the framework itself.'
type: 'opensource'
year: 2026
role: 'Contributor'
status: 'ongoing'
stack: ['TypeScript', 'WCAG 2.x', 'HTML semantics', 'Static analysis']
featured: false
order: 80
links:
  - { label: 'GitHub', href: 'https://github.com/jay-framework/jay' }
---

## Problem

Surface-level tools such as Lighthouse miss structural accessibility gaps: page-level semantics, heading hierarchy and violations of the HTML content model.

## What I did

- Authored and merged a rule that detects nested interactive elements (rule DL163, PR #190). It flags invalid HTML such as a `<button>` inside a clickable `<a>`, a common pattern in product cards.
- Expanded form and label checks: checkbox and radio labeling, empty or broken ARIA names, duplicate ids (PR #187).
- Added a rule for focusable elements hidden with aria-hidden, aligned with W3C ACT and axe-core (PR #247), and a follow-up fix for how aria-hidden values are read (PR #255).
- Added text caret checks: a hidden caret (PR #252), low caret contrast and caret animation that ignores reduced motion (PR #253).
- Added a warning for .focus() calls on elements that cannot take focus (PR #266).
- Fixed the framework core: pages now keep the lang set in the template instead of always being served as English (PR #261).
- Fixed a crash in jay-stack validate on valid component code (PR #276).
- Worked with Yoav Abrahami (Head of Code Products, Wix and Wix Studio) on real edge cases, for example DOM patterns for product cards that combine a page-level link with quick-action buttons, grounded in the WHATWG spec and WCAG 4.1.2.

## Result

9 merged pull requests from August to December 2026: new accessibility rules, design system checks and fixes in the framework core. Contributions are ongoing.

## Decisions

- Rules follow the HTML specification and WCAG, not personal taste.
- Small, reviewable changes that maintainers can merge quickly.
