---
title: 'A link to Markdown: a small tag that shows up in 2026 HTML boilerplates'
description: 'Link to Markdown. Small tag, big idea, and it''s starting to show up in 2026 HTML boilerplates. What it does, who benefits, and the honest caveat.'
date: 2026-08-23
kind: post
tags: ['web-standards', 'ai-tooling']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7497260843177472000/
carousel:
  label: 'A link to Markdown: a small tag that shows up in 2026 HTML boilerplates'
  slides:
    - src: /blog/link-to-markdown/slide-01.webp
      alt: 'Link to Markdown: a small tag showing up in 2026 HTML boilerplates.'
    - src: /blog/link-to-markdown/slide-02.webp
      alt: 'A clean twin of your page: same content, different format, just the text an LLM needs.'
    - src: /blog/link-to-markdown/slide-03.webp
      alt: '80% token reduction, measured by Evil Martians: about 15,000 tokens of HTML, about 3,000 of Markdown.'
    - src: /blog/link-to-markdown/slide-04.webp
      alt: 'Discovery vs. fidelity: the tag does not get you found more often, it gets you represented correctly once found.'
    - src: /blog/link-to-markdown/slide-05.webp
      alt: 'Not every page needs this: docs and support centers, public marketing pages, fintech and edtech, private content.'
    - src: /blog/link-to-markdown/slide-06.webp
      alt: 'My take: :focus-visible reached Safari through community crowdfunding. Are you shipping .md versions of your pages yet, or still waiting for proof it matters?'
featured: false
---

```html
<link rel="alternate" type="text/markdown" href="/page.md">
```

Link to Markdown. Small tag, big idea, and it's starting to show up in 2026 HTML boilerplates.

1. What it does

   Points to a Markdown twin of your page. Same content, different format. No JS, no rendering. Just clean text.

2. Why it matters

   A typical HTML page is \~80% navigation, scripts, and boilerplate. Evil Martians measured it: a real blog post went from \~15,000 tokens of HTML to \~3,000 tokens of Markdown. That's the gap between an LLM understanding your page and giving up on it mid-context.

3. Who actually benefits

   Docs, support centers, public marketing pages. This isn't about getting found more. GEO research shows content quality (citations, stats, authoritative sources) drives that, not markup. It's about getting represented correctly once you're already found. If someone pastes your URL into Claude, or a coding agent reads your docs, they get your real content instead of navigation soup.

4. The honest caveat

   No major crawler (GPTBot, ClaudeBot, PerplexityBot) requests .md routes on its own yet. Worth noting: this exact tag pattern just got formalized in the llms.txt v2 spec, released two weeks ago.


I've seen this pattern before. `:focus-visible` reached Safari through community crowdfunding, not a committee handing down a spec. Grassroots pressure, not a top-down mandate. I wouldn't be surprised if Markdown routes go the same way.

Engineering cost is near zero. One `<link>` tag, one route handler. The real cost is keeping the .md version honest. Two sources of truth drift fast, especially in fintech or edtech, where an outdated .md isn't just bad UX. It's a compliance risk.

Are you shipping .md versions of your pages yet, or still waiting for proof it matters?
