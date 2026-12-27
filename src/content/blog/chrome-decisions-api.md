---
title: 'Chrome Decisions API: interfaces that understand what the user means'
description: 'Chrome Decisions API: a new experimental feature for interfaces that understand what the user means. And still do only what you allowed.'
date: 2026-11-27
kind: news
tags: ['ai-tooling', 'web-standards', 'frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7532085059277811712/
featured: false
---

![Chrome is testing a Decisions API. The user types what they want, the model picks from your options, your code runs the action. Not ready to ship. The shape is right.](images/chrome-decisions-api/1.jpg)

Chrome Decisions API: a new experimental feature for interfaces that understand what the user means. And still do only what you allowed.

A model on the device picks one action from a list you wrote. No per-call cost. The user's text never leaves the browser.

Most UIs today are deterministic. The user has to work out which button or filter matches the goal. A keyword check does not help. "Cancel my order" and "can I cancel after it ships?" share a word and need different screens.

## How it works

You describe a schema: context, questions, options.

Three question types: boolean, choice, score.

The model returns a label and a probability for each option.

Your code runs the action. The model writes no text and cannot invent an option.

## Where it fits

Hotel search: "quiet place by the sea, with my dog" -> Beachfront and Pet-friendly filters.

Chat: a warning before you send something sensitive.

Selected text: offer a task, a calendar event or a reminder.

## What is not ready

It sits behind a flag, desktop only. No origin trial date.

The model is about a 3.3 GB download.

Agustin Barrientos ran eight models through five test sets. On-device Gemma 4 got a 41.1% composite score, the best cloud model 54.1%. The expert set was close to random for every model.

Speed: a median of 1.85 s per call for Gemma 4 on his MacBook Pro. The small embedding model takes 0.38 s but is less accurate.

Answers shift with option order and wording.

## My take

The closed list is the whole point. I can read every possible outcome in code review and cover it with tests. A hostile input can push the model to the wrong option, but only to one I wrote.

The probability matters more than the label. Sure: act. Not sure: suggest. Guessing: stay quiet. Where the line goes depends on what a wrong guess costs.

I would not ship it today. Almost two seconds per decision is too slow for a UI that should feel instant, and most users do not have the flag. But the shape is right: a plain if where it is enough, the browser model where it exists, a cloud fallback for the rest.
