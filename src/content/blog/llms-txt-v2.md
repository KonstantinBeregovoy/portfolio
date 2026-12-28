---
title: 'llms.txt v2: what changed and who actually reads it'
description: 'Jeremy Howard shipped llms.txt v2 on August 10, the first revision since the spec launched in 2024. What changed, why he built it, and who actually reads the file.'
date: 2026-08-24
kind: news
tags: ['web-standards', 'ai-tooling']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7497574556526862336/
carousel:
  label: 'llms.txt v2: what changed and who actually reads it'
  slides:
    - src: /blog/llms-txt-v2/slide-01.webp
      alt: 'llms.txt v2: same tag, now a spec. It formalizes the link-to-Markdown pattern.'
    - src: /blog/llms-txt-v2/slide-02.webp
      alt: '97% of published llms.txt files got zero requests. Ahrefs checked 137,000 domains in May.'
    - src: /blog/llms-txt-v2/slide-03.webp
      alt: 'Even Shopify moved on: auto-published to every store in April, demoted to a redirect in May.'
    - src: /blog/llms-txt-v2/slide-04.webp
      alt: 'Who actually reads it: GPTBot led, Claude Code came second. Coding agents read it, search bots mostly don''t.'
featured: false
---

/llms.txt

Yesterday I wrote about a tag quietly showing up in HTML boilerplates: `rel="alternate"` `type="text/markdown"`. It just got a home. Jeremy Howard shipped llms.txt v2 on August 10, the first revision since the spec launched in 2024.

1. What changed

   V2 adds two link relations. `rel="alternate"` points a page to its Markdown twin. `rel="describedby"` points that Markdown file back to the llms.txt covering it. Both ship as HTML `<link>` tags or an HTTP Link header, so you can add them at the CDN level without touching templates. This complements, not replaces, content negotiation. Cloudflare's Markdown for Agents already converts pages on the fly when a client sends Accept: text/markdown, and Cloudflare names Claude Code and OpenCode as real consumers of that header today.

2. Why Howard built it

   Two years of real usage exposed a gap. llms.txt told agents which pages mattered. It never told them where the Markdown versions of those pages actually lived. V2 closes that gap.

3. Publishing a file and someone reading it are two different facts

   Adoption numbers vary by methodology, anywhere from 5.6% to 10%, depending on the crawl. One narrower, tech-skewed tracking panel of 219 hosts puts it at 51.8%, but that's a curated sample, not the open web. The number that actually matters: Ahrefs checked 137,000 domains in May and found 97% of published llms.txt files got zero requests. No bots, no humans. Of the traffic that did happen, GPTBot led, and Claude Code came second, ahead of every AI search bot.


Shopify auto-published the file to every store in April. By May 20, Shopify itself demoted it, /agents.md is now the canonical file, and /llms.txt just redirects to it. Even the platform that drove the biggest adoption spike moved on within a month.

4. Google hasn't moved

   Google's Search team still says llms.txt isn't on their roadmap, and their own docs say maintaining one "will neither harm nor help" your rankings. Chrome's Lighthouse checks whether the file exists, but doesn't test the new link relations yet.


The data confirms who this format is for. Coding agents read it. Search and answer bots mostly don't. If you're maintaining this file hoping it moves your AI Overview citations, there's still no evidence for that. If you're maintaining it because agents read your docs, v2 gives you a cleaner way to point them to the right content.

Is anyone here shipping the new link relations yet, or still watching to see if the spec settles?
