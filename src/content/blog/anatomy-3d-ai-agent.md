---
title: 'A body you can turn: building a 3D anatomy site for kids in four languages with an AI agent'
description: 'Anatomy is hard to learn from a flat textbook page. So I built my son a 3D anatomy site in three weeks. Two schools already use it. An AI agent wrote most of the code. Here is how I kept it under control.'
date: 2026-12-27
kind: article
tags: ['ai-tooling', 'frontend']
linkedin: 'https://www.linkedin.com/pulse/body-you-can-turn-building-3d-anatomy-site-kids-four-ai-beregovoy-r5f1f'
cover: '/blog/anatomy-3d-ai-agent/cover.jpg'
coverAlt: 'Frame from the heart film: a section of the heart with the left and right atrium and the left and right ventricle named'
featured: false
draft: false
---

Anatomy is hard to learn from a flat textbook page. So I built my son a 3D anatomy site in three weeks. Two schools already use it, and a biology teacher in Ukraine wants to use it in class. I am a software engineer with 15+ years of experience: I made the product and design decisions and reviewed every change. An AI agent wrote most of the code. Here is how I kept it under control.

### The idea

My son is in school, and I wanted studying to be more fun. He looks up past and future topics and takes the tests on his own. Right now his class is studying the human eye. The site already has more than a text about it: a 3D film shows how the eye works, and another one, about the brain, shows how we see.

A picture of the heart does not show where it sits, what is behind it or how blood gets in and out. I wanted a body you can turn in 3D, with short chapters that light up on the model what they talk about.

[The site](https://anatomy.bereg.dev) follows the school curriculum for grades 5 to 12, in English, Hebrew, Russian and Ukrainian. English is the default; Hebrew reads right to left. For a kid at home it is a reference and a helper, something a kid opens to make a topic a bit more interesting.

The first commit is from 5 December 2026. By 27 December there were 29 merged pull requests, 25 chapters, 91 organ cards, 21 films, six 2D diagrams, five games and six journeys through the body. The agent that wrote most of the code is Claude Code.

The stack is React 19, TypeScript, Vite, three.js with react-three-fiber and my design system. There is no server code: the build prerenders 528 static pages, 132 in each language, and Cloudflare serves them.

![Home page of Anatomy 3D in English: the heading How the human body works beside a 3D body, and three chapter cards below](images/anatomy-3d-home-en.png)

*The home page. The body on it is the live 3D model.*

### Standing on open data

I did not model a body. The 3D models come from open anatomical data:

- **BodyParts3D** by the Database Center for Life Science, Japan: bones, muscles, organs, vessels and nerves;
- **Human Reference Atlas** by HuBMAP: the female reproductive organs;
- **MakeHuman**: the female body surface.

The [open-anatomy-3d](https://github.com/MervinR07/open-anatomy-3d) project by MervinR07 had already turned this data into two compressed glTF models (male and female), a typed catalog of structures and a small React viewer. I forked it and kept going.

The first real change was in the models. A chapter about the heart needs the atria and the valves, not one "heart" mesh. So I rebuilt both models with a group and part hierarchy: 141 groups with 193 named parts inside them, from heart valves and brain regions to every bone of the hand. The rebuild also fixed three mapping errors in the source data, restored the outer ears and the nose cartilage and removed two stray vessel pieces under the right lung. Each model is about 8 MB and a little over one million triangles.

![Atlas page with the heart card: buttons for its parts, such as the aortic valve and the left atrium, and the heart lit up in red inside a see-through chest](images/anatomy-3d-atlas-heart-en.png)

*The heart in the atlas. A press on a part lights it up on the model.*

The data is licensed CC BY 4.0, so credits are required. There is a Sources and licenses page with every author, license, source link and a list of what was changed, and a link to it in the footer of every page.

### A chapter in steps

Each chapter is a few short steps:

1. **Read**: a short text, a "did you know" and a diagram where it helps. In grades 5 to 9 the last card is "Take care of yourself", three short tips.
2. **Model**: the organs of the chapter light up on the body, with small cards you can open.
3. **Journey** (in seven chapters, the route of food is in two of them): a dot travels along the body, stop by stop.
4. **Find**: "show me the liver", and you tap it on the model.
5. **Quiz**: five random questions from the chapter's own set of seven or more, with the answers shuffled. Finish it and the chapter is marked as done.

Grades 5 and 6 pick whole organs. From grade 7 you can pick parts: a valve instead of the whole heart. A click on a part still counts for a task about its organ.

The newest chapters are about what food gives us, hormones and blood groups. The last one has a table to try: pick a donor and a receiver, and it says whether the red blood cells match and why.

![Blood groups chapter: a table of donors and receivers with ticks and crosses. A+ to B+ is chosen, and the text says it does not suit](images/anatomy-3d-blood-table-en.png)

*The blood group table: A+ to B+ does not match, and the line below says why.*

There are no accounts. The chosen grade, the language and finished chapters stay in the browser. For anyone who opens the site for the first time, a short tour points at the real buttons, 16 hints in four topics. It began as a page for teachers and became one guide for everybody.

### Films the browser draws live

There are 21 "How it works" films: the heart, the brain, the lungs, the eye, the ear and others. They are not video files. Each one is a live three.js scene, so it stays sharp on any screen, and the captions are normal text in four languages.

A film runs for about a minute, in 8 to 10 scenes: the whole organ, a section with labels, close-ups inside, then the movement of blood, air or a signal. After it the reader can turn the organ, cut it open, take it apart into named pieces and put it back together. The film about blood groups ends in a different scene: the reader chooses who gives blood and who receives it.

The soft organs in the source data are rough, so the shapes for the films are built in code. A script describes an organ with distance fields, turns the field into triangles with surface nets and writes a binary file. The limits are about 230,000 triangles and 1.7 MB per model, and the script must write the same bytes every time. When something is shown larger, faster or simplified, the caption says so.

<video src="/blog/anatomy-3d-ai-agent/heart-film.mp4" poster="/blog/anatomy-3d-ai-agent/heart-film-poster.jpg" controls muted playsinline preload="none" width="1600" height="1000" style="max-width: 100%; height: auto" aria-label="Screen recording of the heart film: the whole heart, a section with four named chambers, blood passing the valves, then the heart is turned and taken apart into named pieces"></video>

*How the heart works. The browser draws it live with three.js; after the film the reader can turn the heart and take it apart. Parts of the film, no sound.*

<video src="/blog/anatomy-3d-ai-agent/ear-film.mp4" poster="/blog/anatomy-3d-ai-agent/ear-film-poster.jpg" controls muted playsinline preload="none" width="1600" height="1000" style="max-width: 100%; height: auto" aria-label="Screen recording of the ear film: sound reaches the ear, a section with the eardrum and the cochlea, the three small bones, hair cells, then the ear is turned and taken apart into named pieces"></video>

*How the ear works. The source data has no middle or inner ear, so their shapes are built in code. The inner parts are shown larger than life. Parts of the film, no sound.*

### Phones and slow connections

The 3D model is 8 MB, which is a lot on mobile data. On a phone, the home page shows a light picture first and loads the model on a tap. three.js and the viewer are a separate download that starts only when a 3D view is on the screen. Models and code are cached for a year, with content hashes in the file names.

The home page also froze while the body loaded. I looked for the cause, and the agent helped. One component from drei built the search trees for mouse hover on all parts of the model in one go. On a processor slowed down four times, that blocked the page for 3,073 ms. Now the trees are built one part at a time, in pieces of up to 8 ms, when the browser is free. The longest block in the same test is 97 ms.

The organ cards moved out of the main JavaScript file and load on demand. That cut it from 1,016 KB to 484 KB, or from 308 KB to 146 KB compressed.

There was a small bug in the first second too. The viewer applied the chosen layers in an effect that ran after the first frame, so the body flashed with all its muscles and then switched to organs. Moving that to a layout effect fixed it. While the model loads, a small DNA helix turns in its place.

For a school trip with no signal, there is an offline mode. On its own page, Without the internet, one button downloads the whole site, with both bodies and all the films: about 56 MB. The download starts only on a tap, and the page explains step by step how to install the app and save a copy on a phone or a computer. When the copy is updated, the service worker does not download unchanged code, models and films again.

### Four languages, one of them right to left

Every text exists in four languages at once. A text is typed as four strings, so the build fails if one language is missing.

Right to left takes more than `dir="rtl"`. The step bar, the arrows on "Back" and "Next", the 3D labels and the hover tags all had to work in both directions. Latin terms inside Hebrew text need isolation, or the punctuation jumps to the wrong side.

![Chapter about the heart and blood in Hebrew: the text panel is on the right, the 3D body with labels is on the left](images/anatomy-3d-chapter-heart-he.png)

*The heart chapter in Hebrew: the text panel is on the right.*

### Content is code, so it gets checked like code

Most of this site is content: 25 chapters, 91 cards, 42 riddles, journeys, 204 quiz questions. Type checking catches almost none of the mistakes that matter here. So there is a content check that runs locally and in CI:

- every organ key in a chapter exists in the 3D catalog;
- the organ is visible in the layers the chapter opens with, and on the right body (male or female);
- each text is written in the alphabet of its language, so Russian does not end up in the Hebrew field;
- a journey has no stop twice and a find task does not ask for a part where the grade picks whole organs.

This is the part that checks the alphabets, shortened:

```ts
type Text = { he: string; en: string; uk: string }

const HEBREW = /[\u0590-\u05FF]/
const CYRILLIC = /[\u0400-\u04FF]/
const LATIN = /[A-Za-z]/

function checkText({ he, en, uk }: Text, where: string, errors: string[]) {
  // A Latin term like "ADH" may stay the same in every language.
  if (CYRILLIC.test(he) || (LATIN.test(he) && !HEBREW.test(he) && he !== en)) {
    errors.push(`${where}: the Hebrew text is not in Hebrew: "${he}"`)
  }
  if (HEBREW.test(en) || CYRILLIC.test(en)) {
    errors.push(`${where}: the English text is not in English: "${en}"`)
  }
  // Ukrainian has no ё, ы, э, ъ: most likely the Russian text was copied.
  if (/[ёыэъЁЫЭЪ]/.test(uk)) {
    errors.push(`${where}: Russian letters in the Ukrainian text: "${uk}"`)
  }
}
```

For proofreading, all 3,245 texts export into one Markdown document, grouped by chapter, with an ID next to each text. Reviewers edit the document; a script finds each ID in the source and puts the change back.

The texts were written with the agent. The medical review is in progress: doctors in Israel have already checked some of them, medical professionals are now checking the Ukrainian version, and the other languages will be checked too. The first corrections are on the site. The project is still very new.

### Building on my own design system

The look is built on [Bereg DS](https://ds.bereg.dev), my own design system, published on npm. The site uses only its tokens: colors, spacing, radius. No hex colors and no pixel spacing in the interface. The exceptions are the anatomical colors in the drawings and the accent color of each level.

When something is missing, the rule is strict. A new component goes into a `ds-candidates` folder, named in the style of the system, with a comment saying it is a candidate. Values that the system does not have yet, like the colors of the body systems or the Rubik font, go into one tokens file in that folder. Moving a candidate into the system is a separate decision, made when it has settled or a second project needs it.

So far there are seven candidates.

The mockups were made as interactive Claude artifacts first, with real screenshots of the model, and the whole site was then laid out in Figma, with a language switch built on string variables.

### Working with an agent

The agent does not remember yesterday. What made it work:

**One handoff file.** It says what the project is, which decisions I made and why, how I want to work and what comes next. Every session starts by reading it, and every session ends by updating it. When I change my mind, I change the file.

**Written rules.** The design system rules are in the project's CLAUDE.md: only design system tokens, new components only as candidates. The working rules are in the handoff file: tests are not written for work I have not approved yet, pull requests only on my command, CI runs only on pull requests, not on every push, so unnecessary checks do not run all the time.

**Say where we are.** After every change: what is done, what is committed, what is pushed, what was not checked. "Not checked in the browser: dark theme" is more useful than "all good".

**Parallel sessions with clear borders.** The new games and five new journeys were built at the same time in two separate sessions, each in its own git worktree and branch. One touched content and chapters, the other the games tab. They merged with a single conflict, in the handoff file.

**Check every report.** A session's report is a claim until it is checked. Before telling me something was done, the main session read the branch, ran the checks and looked at the page in a browser.

### Making it fun

The goal changed during the project. It started as "a textbook" and became "a helper that makes learning more fun". That changed what I built next.

**Journeys.** A glowing dot travels through the body along a route: food from the mouth to the large intestine, air down to the lungs, blood through both circuits, urine from the kidney to the bladder, light from the eye to the back of the brain, and the knee-jerk reflex. At each stop the camera turns to the organ, a short text explains what happens, and the guide, Eri, a cheerful red blood cell, adds one fact. Some stops are approximate: the 3D catalog has no mouth, so "Mouth" sits on the tongue.

![Journey of food, stop 1 of 5: a glowing dot at the mouth of the 3D body, a short text and a fact from Eri, a round red character](images/anatomy-3d-journey-en.png)

*The journey of food, first stop.*

**Games.** Who am I? gives a riddle in the organ's own voice. Against the clock asks for as many organs as possible in 60 seconds. Find where puts organs in a tray and asks you to find each one's place on the 3D body. Build the body is the same idea on a flat outline: you drag pictures of organs onto their shadows, in three levels of 9, 16 and 25 organs. Quiz mixes ten questions from all the chapters of a level and ends with the chapters worth reading again.

![Build the body game: the brain, lungs, heart, liver and stomach are in place on a flat outline, four organs are left in the tray](images/anatomy-3d-build-body-en.png)

*Build the body, level one: five organs out of nine are in place.*

The games have a few rules. The organ's name on hover is hidden, or it gives the answer away. Two wrong answers bring a hint. Every game can be played from a list, without a mouse. With reduced motion, nothing flies and nothing pulses.

### Tests

48 unit tests, the content check and 20 Playwright end-to-end tests that run the same ten scenarios on a desktop and a phone: language switch and direction, theme, a chapter in steps, the quiz, the atlas, a click on the 3D body. The 3D model renders in headless Chromium with software WebGL.

### What is still open

- An organ collection and two more ideas from the roadmap: bringing organs to life and "what happens if…".

### What I would keep

A handoff file that every session reads first. A checker for content. A design system with a strict door for new components. And the question I now ask about every new idea: will it make learning more interesting for a kid?
