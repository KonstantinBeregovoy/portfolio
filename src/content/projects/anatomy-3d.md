---
title: 'Anatomy 3D'
summary: 'A 3D anatomy reference site for kids in English, Hebrew, Russian and Ukrainian: turn the body, read short chapters, follow food and blood on their way and play organ games.'
type: 'personal'
year: 2026
role: 'Product and design lead'
status: 'live'
# The card shows the first four.
stack: ['React', 'three.js', 'Bereg DS', 'i18n / RTL', 'TypeScript', 'Vite', 'React Three Fiber', 'drei', 'Rubik', 'Vitest', 'Playwright', 'Biome', 'GitHub Actions', 'Cloudflare Workers']
featured: true
order: 50
cover: '/img/anatomy-3d.png'
links:
  - { label: 'Open the site', href: 'https://anatomy.bereg.dev' }
---

A 3D human anatomy reference site for grades 5 to 12, in English, Hebrew, Russian and Ukrainian. English is the default; Hebrew reads right to left. It is not a school program: it is a helper that makes learning anatomy a bit more fun.

You turn a male or a female body, switch body systems on and off and read short chapters. The organs a chapter talks about light up on the model. Then you find them yourself and take a short quiz. Some chapters have a Journey: a glowing dot travels through the body along the path of food, air, blood, urine, light and a reflex. And there are three games: Who am I?, Against the clock and Build the body.

I led the product and the design. Most of the code was written by an AI agent (Claude Code), under rules I set and checks it had to keep green.

## What is inside

- **Open data, rebuilt for teaching.** The 3D models come from BodyParts3D, HuBMAP and MakeHuman through the open-anatomy-3d project. They were rebuilt with a group and part hierarchy: about 130 structures with 185 named parts, so a chapter can light up one heart valve or one region of the brain. All sources and changes are credited on a Sources page.
- **A chapter in steps.** Read, Model, Journey, Find and Quiz. Grades 5 and 6 pick whole organs, from grade 7 you can pick parts. Finished chapters are marked, with no account: progress stays in the browser.
- **Four languages, one right to left.** Every text is four strings at once. The step bar, arrows, 3D labels and hover tags work in both directions.
- **Content checked like code.** A checker makes sure every organ in a chapter exists in the 3D catalog, is visible in the chapter's layers and on the right body, and that each text is in the right alphabet. All 1,633 texts export to one document for proofreading and go back into the code by ID.
- **Built on my design system.** The site uses only Bereg DS tokens. New components (a speech bubble, a phone tab bar, a popover, a DNA loader) live in a candidates folder until they are ready to move into the system.
- **Made for phones and for everyone.** The 8 MB model loads on a tap on phones. Light and dark themes that follow the system setting. Every game can be played from a list without a mouse, and with reduced motion nothing flies or pulses.
- **Tested.** 48 unit tests, the content check and 20 Playwright end-to-end tests on a desktop and a phone, with the 3D model rendered in headless Chromium.

**Credits:** 3D models by BodyParts3D © DBCLS, Human Reference Atlas © HuBMAP and MakeHuman, adapted by open-anatomy-3d (MervinR07), CC BY 4.0.
