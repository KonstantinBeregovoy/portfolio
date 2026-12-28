---
title: 'Two of the sharpest people in CSS spent a month arguing about a toggle button'
description: 'Two of the sharpest people in CSS just spent a month arguing about a toggle button. Here''s what I learned.'
date: 2026-09-07
kind: post
tags: ['frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7502709087025987587/
carousel:
  label: 'Two of the sharpest people in CSS spent a month arguing about a toggle button'
  slides:
    - src: /blog/dark-mode-toggle-debate/slide-01.webp
      alt: 'The dark mode toggle debate: 3 rounds of public debate between Lea Verou and Bramus.'
    - src: /blog/dark-mode-toggle-debate/slide-02.webp
      alt: 'Round 1, Lea Verou: two states are enough. Store "System" or the opposite of System.'
    - src: /blog/dark-mode-toggle-debate/slide-03.webp
      alt: 'Round 2, Bramus: the scenario that breaks it. The OS switches by time of day, and the site is dark again at night.'
    - src: /blog/dark-mode-toggle-debate/slide-04.webp
      alt: 'Round 3, Lea again: 0 major consumer apps with a persistent toggle in the header.'
    - src: /blog/dark-mode-toggle-debate/slide-05.webp
      alt: 'Three takeaways: not "2 states vs 3", frequency × impact × persistence, the IKEA effect and false-consensus bias.'
    - src: /blog/dark-mode-toggle-debate/slide-06.webp
      alt: 'My take: System should always be the default. Override should always be explicit.'
    - src: /blog/dark-mode-toggle-debate/slide-07.webp
      alt: 'Reference implementation: three states, one control. System, light and dark, always visible in the header.'
featured: false
---

Two of the sharpest people in CSS just spent a month arguing about a toggle button. Here's what I learned. 🌗

Round 1: Lea Verou (she wrote Google's own dark-mode guidance) says two states are enough. Store "System" or "the opposite of System"; never expose all three.

Round 2: Bramus (Chrome DevRel) pushed back with a scenario: OS auto-switches by time of day, you try Dark at noon, revert back toward Light, come back at night and the site is dark again. Lea had already walked through this exact sequence in her original post. Bramus saw it, and wasn't convinced it mattered.

Edit: slide 3 in the carousel still has the old, inaccurate framing of this scenario (couldn't swap the file after posting). The paragraph above is the corrected version, thanks to Lea Verou for catching it in the comments.

Round 3, a few days ago: Lea dismantled Bramus's rebuttal point by point. Notice when "does this belong in the header at all" finally showed up: not round one, not round two, only round three, after a month of arguing implementation details. Her sharpest hit: "the button highlights, that's feedback" doesn't survive Norman's gulf of evaluation. You click a toggle to change the page, not to watch a button light up. And the gut-punch: she couldn't find one major consumer app (not Gmail, not Facebook, not Bluesky) with a persistent tri-state toggle in the header. All of them bury it in settings.

The question was never "2 states or 3." It's whether a persistent toggle deserves header space at all.

The lesson: usability problems get prioritized by frequency × impact × persistence. Bramus's edge case is real, but rare and one click to fix.

The uncomfortable part: IKEA effect (overvaluing what you built) meets false-consensus bias (assuming everyone thinks like you). Even Lea admits it: nobody in this whole debate watched real users. A month of sharp reasoning, zero A/B tests.

## My take

Easier to choose for the user. Fewer states, fewer bugs. But easier for you isn't better for them.

It depends on the project too. A big settings surface can bury the override. A small tool or landing page can't hide it anywhere, so a header toggle might be the only honest option.

Where I land, for the "needs an explicit control" case: three real states, System, Light, Dark. System is the default, always. Override should be explicit, chosen deliberately, not a coin flip disguised as a toggle. Both sides of this debate actually agree on that data model. They only disagree on whether it belongs in the header.

I'd stop at three, though. A theoretical fourth state (a user-defined schedule) sounds nice, but you inherit every time zone, DST, and night-shift edge case the OS already solved. Not worth it.

That's why the carousel shows a settings-style control, not a header toggle: System by default, explicit opt-in if you want it.

What do you choose, as a developer, designer, product person, or user?
