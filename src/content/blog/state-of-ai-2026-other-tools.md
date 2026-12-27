---
title: 'State of AI 2026: TypeScript is the language of AI-assisted coding'
description: 'TypeScript is now the de facto language of AI-assisted coding. Video generation? 87% of developers want nothing to do with it.'
date: 2026-07-29
kind: post
tags: ['ai-tooling', 'leadership']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7488209066394238976/
carousel:
  label: 'State of AI 2026: TypeScript is the language of AI-assisted coding'
  slides:
    - src: /blog/state-of-ai-2026-other-tools/slide-01.webp
      alt: 'State of AI 2026, Other Tools: 5,360 use TypeScript with AI, 39% use no AI image tools, 87% use no AI video tools.'
    - src: /blog/state-of-ai-2026-other-tools/slide-02.webp
      alt: 'Selective adoption: 87% of developers use zero AI tools for video generation.'
    - src: /blog/state-of-ai-2026-other-tools/slide-03.webp
      alt: 'Languages and editors: TypeScript 5,360, JavaScript 4,831, Python 2,597. VS Code 4,667, Cursor 1,770.'
    - src: /blog/state-of-ai-2026-other-tools/slide-04.webp
      alt: 'App generation and code review: "None" 4,910 for app generators. CodeRabbit 707, GitHub Copilot 659, Claude Code 290.'
    - src: /blog/state-of-ai-2026-other-tools/slide-05.webp
      alt: 'What this means: coding agents are eating app-builders, editor loyalty is sticky, a purpose-built bot beats general assistants.'
    - src: /blog/state-of-ai-2026-other-tools/slide-06.webp
      alt: 'My take, my own stack over the last 3 years: from VS Code to Cursor to Cursor plus Claude. App generators: v0 and Bolt dropped, Lovable staying.'
featured: false
---

TypeScript is now the de facto language of AI-assisted coding. Video generation? 87% of developers want nothing to do with it.

That's the split I found digging into the "Other Tools" section of the State of AI 2026 survey by Devographics - Developer Surveys and Sacha Greif. It's the same data source behind the 54% AI-generated code stat from my first post.

Usual caveat: this is an open, self-selected survey of over 6,000 developers who follow dev-community content. Read the numbers as a signal, not a census.

1. TypeScript owns the AI coding stack. 5,360 out of 6,266 respondents use AI tools with TypeScript, comfortably ahead of JavaScript (4,831) and Python (2,597). Typed code isn't just a preference anymore. It's becoming the baseline AI tools are optimized around.
2. Generative content gets the cold shoulder.

   "None" is the top answer for image generation (39%) and the runaway top answer for video generation (87%).

   Commenters weren't shy about why. Ethics and resource consumption came up again and again. Developers who happily hand AI their whole codebase draw a hard line at pixels.

3. App generation: threat or toy?

   Despite endless tools promising a website from one prompt, 4,910 respondents picked "None" for app generation.


Meanwhile, Claude Code (142 mentions) and Cursor (76) already show up in that same list, ahead of half the dedicated no-code tools. Professional devs aren't reaching for app generators. They're reaching for the agent already in their terminal.

4. A dedicated code-review bot is beating the giants. CodeRabbit (707) actually outranks both GitHub Copilot (659) and Claude Code (290) as a code-review tool. Reviewing thousands of AI-generated lines by hand doesn't scale. A purpose-built bot for that one job is winning over general-purpose assistants.
5. VS Code isn't losing. Despite two years of AI-native IDE hype, VS Code (4,667) still dwarfs Cursor (1,770) as the daily driver. Familiar tooling plus a good AI layer is beating the pressure to reinvent the whole editor.

## My take as a Frontend Lead

My own stack tells the same story as insight #5. Three years ago it was VS Code. Then Cursor. Then I tried Kiro, dropped it, and went back to Cursor plus Claude.

Same pattern with app generators. v0 and Bolt got a fair trial 18 months ago. Didn't stick. Lovable did, and it's staying in rotation.

That's not loyalty to a brand. It's just what survives contact with real work. As a lead, that's the bar I'd hold any tool to before rolling it out to a team: not "is it new," but "did it survive more than one project."

Next up in this series: Usage, the real numbers behind how much code developers let AI touch, and how often.

If you lead a team, would you let AI-generated images or video into your product today, or is that still off the table where you work?
