---
title: 'Anatomy 3D'
summary: 'A 3D anatomy reference site for kids in English, Hebrew, Russian and Ukrainian: turn the body, read short chapters, watch how organs work, take them apart and play organ games.'
type: 'personal'
year: 2026
role: 'Product and design lead'
status: 'live'
# The card shows the first four.
stack: ['React', 'three.js', 'Bereg DS', 'i18n / RTL', 'TypeScript', 'Vite', 'React Three Fiber', 'drei', 'Rubik', 'Vitest', 'Playwright', 'Biome', 'GitHub Actions', 'Cloudflare Workers']
featured: true
order: 50
post: 'anatomy-3d-ai-agent'
cover: '/img/anatomy-3d.jpg'
links:
  - { label: 'Open the site', href: 'https://anatomy.bereg.dev' }
---

A 3D human anatomy reference site for grades 5 to 12, in English, Hebrew, Russian and Ukrainian. English is the default; Hebrew reads right to left. It is not a school program: it is a helper that makes learning anatomy a bit more fun.

You turn a male or a female body, switch body systems on and off and read short chapters. The organs a chapter talks about light up on the model. Then you find them yourself and take a short quiz. Some chapters have a Journey: a glowing dot travels through the body along the path of food, air, blood, urine, light and a reflex. And there are five games: Who am I?, Against the clock, Find where, Build the body and Quiz.

There are also 21 short films, such as "How the heart works". They are not video files: the browser draws them live in 3D. After most of them you can turn the organ, cut it open and take it apart into named pieces.

I led the product and the design. Most of the code was written by an AI agent (Claude Code), under rules I set and checks it had to keep green.

## What is inside

- **Open data, rebuilt for teaching.** The 3D models come from BodyParts3D, HuBMAP and MakeHuman through the open-anatomy-3d project. They were rebuilt with a group and part hierarchy: about 140 structures with 193 named parts, so a chapter can light up one heart valve or one region of the brain. The thyroid gland, the lymph nodes and vessels and the tonsils were not in the data, so they are simplified shapes built for the site. All sources and changes are credited on a Sources page.
- **Films drawn by code.** Each film runs for about a minute, with captions in four languages. The shapes of the organs are built by scripts, so the middle and inner ear are there too, although the open data has neither.
- **A chapter in steps.** 25 chapters, each with Read, Model, Find and Quiz, and seven of them with a Journey. In grades 5 to 9 the reading ends with three short tips, "Take care of yourself". Grades 5 and 6 pick whole organs, from grade 7 you can pick parts. Finished chapters are marked, with no account: progress stays in the browser.
- **Four languages, one right to left.** Every text is four strings at once. The step bar, arrows, 3D labels and hover tags work in both directions.
- **Content checked like code.** A checker makes sure every organ in a chapter exists in the 3D catalog, is visible in the chapter's layers and on the right body, and that each text is in the right alphabet. All 3,245 texts export to one document for proofreading and go back into the code by ID.
- **Built on my design system.** The site uses only Bereg DS tokens. New components (a speech bubble, a phone tab bar, a popover, a DNA loader, a hint on a real button, a match table, a dialog) live in a candidates folder until they are ready to move into the system.
- **Made for phones and for everyone.** The 8 MB model loads on a tap on phones, and the whole site can be downloaded by a button for use with no signal. Light and dark themes that follow the system setting. Every game can be played from a list without a mouse, and with reduced motion nothing flies or pulses.
- **A tour for the first visit.** 16 hints in four topics point at the real buttons of the site, one guide for everybody.
- **Tested.** 48 unit tests, the content check and 20 Playwright end-to-end tests on a desktop and a phone, with the 3D model rendered in headless Chromium.

**Credits:** 3D models by BodyParts3D © DBCLS, Human Reference Atlas © HuBMAP and MakeHuman, adapted by open-anatomy-3d (MervinR07), CC BY 4.0.
