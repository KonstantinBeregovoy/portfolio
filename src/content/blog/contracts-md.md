---
title: 'Architecture, engineering standards and a third file: CONTRACTS.md'
description: 'Alexander Livshits shared a great framework on separating ARCHITECTURE from ENGINEERING_STANDARDS - a genuinely practical way to keep project documentation clean and maintainable.'
date: 2026-08-04
kind: post
tags: ['leadership', 'frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7490449942185013248/
featured: false
---

Alexander Livshits shared a great framework on separating ARCHITECTURE from ENGINEERING\_STANDARDS - a genuinely practical way to keep project documentation clean and maintainable.

We ended up having a good discussion in the comments about a piece I'd add: CONTRACTS.

API contracts change on a different cadence than system structure or coding rules. In my experience, especially when the frontend starts before the backend exists, a strict contract stops being paperwork and becomes the real negotiation over what the system guarantees. And it's worth remembering the backend's client isn't just your web app - it's every integration: mobile apps, third-party consumers, other services. That's why a dedicated CONTRACTS.md, kept separate from both files, matters for preventing integration friction down the line.

Curious how others handle API contracts in their documentation workflow.

More: [Alexander Livshits's post](https://www.linkedin.com/feed/update/urn:li:activity:7490449942185013248/) on LinkedIn.
