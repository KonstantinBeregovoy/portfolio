---
title: 'I built my son an interactive 3D anatomy textbook'
description: 'It follows the school curriculum, grade by grade, from grade 5 to 12. 22 chapters, 88 organ cards, in English, Hebrew, Russian and Ukrainian.'
date: 2026-12-17
kind: post
tags: ['ai-tooling', 'frontend']
linkedin: 'https://www.linkedin.com/feed/update/urn:li:activity:7539294894717227008/'
carousel:
  label: '3D anatomy textbook'
  slides:
    - src: '/blog/anatomy-3d-textbook/slide-01.webp'
      alt: 'I built my son a 3D anatomy textbook. Anatomy 3D: the school curriculum, grade by grade, from grade 5 to 12. English, Hebrew, Russian and Ukrainian. 22 chapters, 88 organ cards, 4 games.'
    - src: '/blog/anatomy-3d-textbook/slide-02.webp'
      alt: 'Turn the body: the home page with a 3D body. Turn a male or a female 3D body and switch body systems on and off.'
    - src: '/blog/anatomy-3d-textbook/slide-03.webp'
      alt: 'Read a chapter: the digestive system chapter in Hebrew. Read a short chapter and see its organs light up on the model.'
    - src: '/blog/anatomy-3d-textbook/slide-04.webp'
      alt: 'Follow the food: the journey of food, stop 1 of 5, the mouth. A glowing dot follows food, air, blood, urine, light and a reflex.'
    - src: '/blog/anatomy-3d-textbook/slide-05.webp'
      alt: 'Built with an AI agent. Claude Code wrote most of the code. I made the product and design decisions. anatomy.bereg.dev'
featured: false
draft: false
---

I built my son an interactive 3D anatomy textbook to make school more interesting.

It follows the school curriculum, grade by grade, from grade 5 to 12. So he can use it this year and in the years ahead. The first thing he read about was the heart and blood vessels. He has already gone back over topics his class covered and looked ahead at what comes next. He takes the tests on his own because he finds them interesting.

## What he can do there

- Turn a male or a female 3D body and switch body systems on and off
- Read a short chapter and see its organs light up on the model
- Follow a glowing dot along the path of food, air, blood, urine, light and a reflex
- Play four games: Who am I?, Against the clock, Find where, Build the body
- Check himself with a short quiz

22 chapters, 88 organ cards. English, Hebrew, Russian and Ukrainian. No accounts. It works on phones and can be downloaded for offline use.

Five medical professionals, including a GP and a pediatrician, agreed to check it for medical accuracy. My son showed it to his science teacher, and she wants to explore it.

## What I learned building it with an AI agent

Claude Code wrote most of the code. I made the product and design decisions. Three things made it work:

- One handoff document: what the project is, what I decided, what comes next. Every session starts there, so the work picks up where it stopped.
- Checks for content, not only code. A script checks that every organ in a chapter exists in the 3D catalog and that every text uses the right alphabet.
- Right-to-left as a design decision, not a CSS flag. Layout, icons, 3D labels and button order work in both directions.

Technical details are coming in a separate article next week.

Try it: [anatomy.bereg.dev](https://anatomy.bereg.dev)
