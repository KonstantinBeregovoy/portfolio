---
title: 'WebKit wants AI agents to be invisible to websites. WebMCP does the opposite'
description: 'That is the whole fight. WebMCP lets a site register JavaScript tools with names and input schemas. An agent calls a tool instead of clicking through the page.'
date: 2026-10-26
kind: post
tags: ['ai-tooling', 'web-standards', 'accessibility']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7520425239541993472/
carousel:
  label: 'WebKit wants AI agents to be invisible to websites. WebMCP does the opposite'
  slides:
    - src: /blog/webmcp-webkit-debate/slide-01.webp
      alt: 'WebKit wants AI agents invisible to websites. WebMCP does the opposite. The agent calls a tool instead of clicking through the page.'
    - src: /blog/webmcp-webkit-debate/slide-02.webp
      alt: 'Who measured the speedup. Shopify: 60 of 60 vs 56 of 60, 10.3 s vs 27.4 s, 58% lower cost. Nekuda benchmark recalculated: median 7.4x cheaper, not 47x.'
    - src: /blog/webmcp-webkit-debate/slide-03.webp
      alt: 'Who supports it today: Chrome and Edge origin trials, ChatGPT Desktop, Shopify, Cloudflare developer preview. Firefox is neutral, WebKit opposes.'
    - src: /blog/webmcp-webkit-debate/slide-04.webp
      alt: 'Two readings of an agent. WebKit: gaps in semantics belong in HTML and ARIA. Yoav Weiss: the real risk is agents treated as bots and shut out.'
    - src: /blog/webmcp-webkit-debate/slide-05.webp
      alt: 'The risk is drift: change a button, forget the tool, and nothing warns you. Treat agent tools like an API.'
featured: false
---

That is the whole fight. WebMCP lets a site register JavaScript tools with names and input schemas. An agent calls a tool instead of clicking through the page.

## The fight

WebKit formally opposes it. Its core view: gaps in site semantics belong in HTML and ARIA, not in a parallel tool layer. An agent acting for the user is assistive technology, so a site should not single it out. WebMCP makes agent use visible. WebKit also raises fingerprinting and consent gaps. The W3C TAG review has been open since June, with no formal position in its September minutes.

Yoav Weiss, who builds WebMCP tools at Shopify, disagrees. Sites can already block bots. His fear is the reverse: without a clear signal, agents get treated as bots and shut out. And markup alone cannot describe multi-step tasks.

A Google engineer reports more than 172 million imperative tool registrations in the Chrome origin trial, against about 20 thousand declarative.

## The numbers

Shopify, where Yoav works, ran its own checkout test: 60 of 60 attempts with WebMCP, 56 of 60 with browser automation. 10.3 seconds against 27.4, and 58% cheaper at list prices. One model, two test shops.

The other big benchmark comes from Nekuda, a company that sells WebMCP tooling. Its headline is up to 47x cheaper. An outside recalculation of its raw runs gives a median of about 7.4x on the same model. Real, but smaller than the headline.

## Where it stands

Chrome and Edge run origin trials. ChatGPT Desktop supports it in its built-in browser. Shopify ships tools on storefronts and checkout. Cloudflare has a developer preview. Firefox is neutral. WebKit opposes. Still a draft, not a standard.

## My take

The risk I see is drift. Agent tools live in code, next to the UI. Change a button, forget the tool, and nothing warns you. The agent keeps calling a tool that describes a page that no longer exists.

I would treat agent tools like an API: give them an owner and tests.
