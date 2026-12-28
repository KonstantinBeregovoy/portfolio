---
title: 'Frontendistim meetup: Undo/Redo for async React and the future of Frontend'
description: 'Watched a developer build Undo/Redo for an async React 19 dashboard live on stage, and then a room full of engineers argue about whether Frontend still exists in five years.'
date: 2026-08-28
kind: post
tags: ['frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7499183335835963392/
featured: false
---

![Selfie in the hall before the Frontendistim meetup.](images/frontendistim-meetup-undo-redo/1.jpg)

![The audience at the Frontendistim meetup.](images/frontendistim-meetup-undo-redo/2.jpg)

![A slide about the snapshot (memento) pattern at the talk on Undo.](images/frontendistim-meetup-undo-redo/3.jpg)

![A slide with code at the talk on Undo.](images/frontendistim-meetup-undo-redo/4.jpg)

Watched a developer build Undo/Redo for an async React 19 dashboard live on stage, and then a room full of engineers argue about whether Frontend still exists in five years. That was Thursday at Frontendistim Meetup in Ramat Gan, hosted by Enpitech at Matia.

Alexander Mandrov (Senior Software Engineer, Matia) opened with "Undo Isn't the Opposite of Do: Designing History for Async React." The setup looked simple at first. Then he showed exactly where it breaks: one click triggers several state changes, waits on the network, and overlaps with another click. Suddenly "just push to a stack" doesn't hold anymore.

What I liked was watching him burn through the obvious answers on stage. Full snapshots, Immer patches, inverse commands, each one looked like the fix. Then memory growth, non-serializable commands, or a late async completion took it apart. He landed on transaction identity instead: semantic events, IDs assigned at the moment of intent, atomic publication, closure-free snapshots, a rolling checkpoint to keep memory bounded.

But the line that stuck with me wasn't about any of the code. It was to define the undo unit in product language before you touch state management. That's the actual discipline. The architecture has to follow what a user expects Undo to reverse, not the other way around.

Then Nir Parisian (CEO, Enpitech) took the mic and flipped the format entirely. No slides with answers, ten open questions about where Frontend is heading, and the room just talked. Is Frontend still relevant? Do you still need to learn it? Who owns the product now that AI tools ship features on their own? Is the next job title going to be "Factory Engineer"?

Genuinely one of the more interesting parts of the night, right up there with the technical talk, just in a completely different way. Nobody had clean answers, including Nir, and that was kind of the point.

Good crowd, good conversations after, the kind of evening that reminds you why showing up in person still matters, even when half the room is talking about AI writing the code.
