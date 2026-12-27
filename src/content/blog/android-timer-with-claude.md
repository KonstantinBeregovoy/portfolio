---
title: 'I built an Android workout timer without writing a single line of code'
description: 'For this project, I didn''t write a single line of code. I''d never written anything for Android before, and never opened Android Studio.'
date: 2026-09-01
kind: post
tags: ['ai-tooling']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7500480359189340160/
featured: false
---

![Android Studio with the Kotlin code next to the finished workout timer app.](images/android-timer-with-claude/1.jpg)

For this project, I didn't write a single line of code. I'd never written anything for Android before, and never opened Android Studio. And yet right now there's an Android app running on my phone: a workout timer, built entirely to my own spec.

I didn't want a generic "any timer from the Play Store" — I needed something specific: exercise duration with 60/120/180-second presets, an interim signal every N seconds (its own sound, "ding" or "tick"), a separate final signal, a 3-second delayed start, and vibration on top. I found a few paid apps that came close, but none had the delayed start. At that point the question was obvious: I already pay for AI subscriptions anyway, why not just build it myself?

I described the task to Claude in plain language, like a spec for a friend. The AI asked its own clarifying questions: native app or web version, how to handle the sounds, whether vibration was needed. It picked native Kotlin.

Here's where the first non-obvious catch showed up: the AI runs in an isolated sandbox with no access to Google's servers, so it physically can't build a finished .apk. Same as any developer without Android Studio. The fix turned out to be simple: the AI wrote all the code plus a detailed set of instructions, and I created an empty project and pasted the files in. Zero lines of code from me. Just copy-paste and the Run button. The whole thing came together in a couple of hours. I had Android Studio installing in the background while Claude was writing the code.

From there, it was ordinary iterative work, like with a real developer: I reworked the screen layout, translated the interface to English, and caught and fixed a sound-routing bug (the signal was going to the phone speaker instead of the headphones).

I also tried the "let the AI click around Android Studio itself" approach. It turned out slower and fussier than plain copy-paste: the IDE blocks automated text input, and every workaround hit small obstacles. Went back to the simple version: AI writes the file, I paste it in by hand.

The main takeaway: in this setup, AI isn't "press a button, get an app." It's closer to a genuinely sharp remote developer you communicate with over text. The final build still runs through ordinary dev tools. What AI takes over is what used to require hiring a programmer: code, architecture, design, and debugging from a description of symptoms.

Follow-up: I'll walk through the actual prompts and the back-and-forth with Claude in a separate post soon.

Has anyone else used AI to build something on a stack or platform they'd never touched before? Curious what you ran into.

P.S. Wrote this up as a full article too, with more detail on the process: [the article](/blog/android-app-without-writing-code/).
