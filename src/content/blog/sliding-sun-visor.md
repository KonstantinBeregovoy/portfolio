---
title: 'A hidden feature in your car and the most expensive mistake in frontend'
description: 'Why a hidden feature in your car perfectly explains the most expensive mistake in frontend architecture. As a Frontend Team Lead, I spend a lot of time reviewing code, UI architecture, and WCAG compliance.'
date: 2026-06-18
kind: post
tags: ['leadership', 'frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7473360580628893696/
featured: false
---

![A car sun visor, and the same visor slid out along its rod.](images/sliding-sun-visor/1.jpg)

Why a hidden feature in your car perfectly explains the most expensive mistake in frontend architecture.

As a Frontend Team Lead, I spend a lot of time reviewing code, UI architecture, and WCAG compliance. But the most costly product failures I see have nothing to do with bugs. They happen when a team spends months building a brilliant feature that users simply cannot find.

Think about your car’s sun visor.

How many drivers actually know that it can slide out horizontally along its metal rod to block the sun from the side?

Engineers designed this telescopic mechanism for our comfort. Yet, roughly 80% of people have no idea it exists. Why? Because the visor looks like a solid, fixed piece of plastic. If a feature is completely invisible, it doesn't exist for the user.

When we build design systems, we often fall into the exact same trap.

❌ "It's in the documentation!" No one reads a manual for a sun visor. In software, if you rely on complex onboarding tours or long FAQs to explain a core feature, your UI architecture has failed. Basic elements shouldn't need instruction manuals.

❌ Ignoring user mental models. Drivers assume the visor is static because that’s how older cars worked. In software, if a component doesn't visually signal its interactive state, it's digital trash. In accessible interfaces (WCAG), every element must clearly communicate its capabilities. Hide an action behind a non-standard gesture, and users will walk right past it.

❌ The feature graveyard. The car visor is completely smooth. No ridges, no arrows, no visual cues. This is exactly like hiding key software mechanics behind precise edge swipes or double taps without a clear "gripper" pattern.

If car brands actually wanted us to use that slider, they would put visible notches on the rod or a textured edge on the visor.

Building features without giving them clear visibility is a massive waste of engineering velocity. Every hidden mechanic is just expensive tech debt your team sweated over for months.

Keep your design systems resilient. Make sure the interface guides the user contextually through clear visual feedback, not text explanations.

What is the software equivalent of this "sliding sun visor" you have caught recently? A feature your team spent months on, but users completely missed?
