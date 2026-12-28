---
title: 'AI agents can now see inside your framework, not just the DOM'
description: 'AI agents can now see inside your framework, not just the DOM.'
date: 2026-08-05
kind: post
tags: ['ai-tooling', 'frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7490714935220633600/
carousel:
  label: 'AI agents can now see inside your framework, not just the DOM'
  slides:
    - src: /blog/mcp-token-cost-cli/slide-01.webp
      alt: 'The token cost of seeing inside the framework: Signal Graph and DI Graph tools in chrome-devtools-mcp.'
    - src: /blog/mcp-token-cost-cli/slide-02.webp
      alt: 'Tool discovery cost: 17K tokens before the agent runs a single action, about 8K left for everything else.'
    - src: /blog/mcp-token-cost-cli/slide-03.webp
      alt: 'Two cost drivers: verbose tool schemas and a massive API surface.'
    - src: /blog/mcp-token-cost-cli/slide-04.webp
      alt: 'CLI over MCP for high-volume tasks: Chrome DevTools has its own CLI and --slim, Playwright has @playwright/cli.'
    - src: /blog/mcp-token-cost-cli/slide-05.webp
      alt: 'Speed vs. depth: agent-browser runs 5.7x more test cycles, Chrome DevTools MCP gives deep runtime introspection.'
featured: false
---

AI agents can now see inside your framework, not just the DOM. I run React day to day, so I have no dog in the Angular fight - but Angular's new Signal Graph and DI Graph tools in chrome-devtools-mcp are eye-opening, and the token math behind them is coming for every framework team.

## The Core Numbers

- chrome-devtools-mcp burns \~17,000 tokens just on initial tool discovery - over two-thirds of a typical token budget before the agent does anything.
- That leaves almost no room for other MCPs running alongside it (file system, git, database, etc.).

## Why so expensive?

- Verbose JSON-RPC schemas: every tool ships deep enums, limits, and descriptions the agent must parse on every discovery.
- A massive API surface: navigation, screenshots, performance, network, DOM, console - plus now framework-level runtime introspection.
- Not an Angular-only story: Google confirms React's team is already experimenting with the same third-party tools API. The React equivalent is a matter of when, not if.

## The Industry Response: CLI Over MCP

- Chrome DevTools shipped its own CLI, batching actions into scripts instead of paying MCP discovery costs per call.
- Playwright shipped `@playwright/cli`, explicitly marketed as the token-efficient path for agent-driven browsers.
- Google also built `--slim` into Chrome DevTools MCP - just 3 tools (navigate, evaluate, screenshot). Microsoft went the CLI route instead of slimming the MCP itself.

When the teams behind the leading MCP servers ship CLIs or slim modes instead of more tools, that's a tacit admission that MCP discovery payloads are often too heavy for agentic pipelines.

## The Tradeoff

1. agent-browser (Vercel): \~5.7x more test cycles than Playwright MCP in the same context budget - but no deep debugging: no heap snapshots, no Lighthouse, no profiling.
2. Chrome DevTools MCP: heavy and expensive, but this is where the runtime introspection lives - visibility static analysis can't replicate.

## My Take as a Frontend Lead (watching from the React side)

Not switching stacks over this, but watching closely - whatever lands for React hits the same token wall. This runtime-only data is genuinely hard to get elsewhere, so it's here to stay for complex bug classes. The real question is delivery: I'd bet this ends up CLI-first or lazy-loaded rather than heavy upfront MCP payloads - for React just as much as Angular.

Are your teams choosing lightweight CLIs over heavy MCP for browser automation, or is MCP still your default despite the token cost? Let's discuss

Sources and tools mentioned:

- [chrome-devtools-mcp](https://github.com/ChromeDevTools/chrome-devtools-mcp) (repo, CLI and `--slim` mode)
- [The 17K token discovery cost issue](https://github.com/ChromeDevTools/chrome-devtools-mcp/issues/340)
- [Signal Graph and DI Graph](https://developer.chrome.com/blog/devtools-for-agents-3p-tools), the Chrome for Developers announcement
- [@playwright/cli](https://playwright.dev/agent-cli/introduction)
- [agent-browser](https://github.com/vercel-labs/agent-browser) (Vercel)
