---
title: 'State of AI 2026: the share of AI-generated code nearly doubled in a year'
description: 'The average developer''s share of AI-generated code nearly doubled in one year: 28% in 2025, 54% now. And 8% of developers write zero code by hand anymore.'
date: 2026-08-06
kind: post
tags: ['ai-tooling', 'leadership']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7491106572497117185/
carousel:
  label: 'State of AI 2026: the share of AI-generated code nearly doubled in a year'
  slides:
    - src: /blog/state-of-ai-2026-usage/slide-01.webp
      alt: 'How developers actually use AI: 54% average share of AI-generated code, up from 28% a year ago.'
    - src: /blog/state-of-ai-2026-usage/slide-02.webp
      alt: 'Code review is now core, not an afterthought. Use cases: code generation, code review and assistance, debugging.'
    - src: /blog/state-of-ai-2026-usage/slide-03.webp
      alt: 'AI code generation nearly doubled in one year: 28% in 2025, 54% in 2026.'
    - src: /blog/state-of-ai-2026-usage/slide-04.webp
      alt: 'The more AI code, the less experience in the room: median years go from 15 at 0% AI to 12 at 100% AI.'
    - src: /blog/state-of-ai-2026-usage/slide-05.webp
      alt: 'Refactoring is still real work: 47% of AI-generated code is rewritten before use.'
    - src: /blog/state-of-ai-2026-usage/slide-06.webp
      alt: 'Frontend work is first-class, not an edge case. Generated code: helper functions 4,715, frontend components 4,434, tests 4,416.'
    - src: /blog/state-of-ai-2026-usage/slide-07.webp
      alt: 'My take: "54% AI-generated code" reads like a productivity headline. The real story: going full-AI skews junior, not senior.'
featured: false
---

The average developer's share of AI-generated code nearly doubled in one year: 28% in 2025, 54% now. And 8% of developers write zero code by hand anymore.

Post #5 in this series, digging into the "Usage" section of the State of AI 2026 survey (Devographics - Developer Surveys/Sacha Greif) - the same source behind posts #1-4.

Usual caveat: open, self-selected survey, \~6,400 developers. Signal, not census.

1. Code review just became a core use case, not an afterthought. "What do you use AI tools for" still has code generation on top (5,771 mentions), but code review, a new option this year, jumped straight to #3 (4,359, +8 trend). Nobody's shipping AI output unchecked anymore; they are building review into the loop from day one.
2. AI-generated code nearly doubled year over year. Average share of AI-generated code: 28% in 2025 to 54% in 2026. 8% of respondents said their code is now 100% AI-generated. This isn't incremental adoption, it's a step change.
3. The more AI-generated code, the less experience in the room. Median years of experience by AI-code bracket: 15 years at 0% AI, dropping step by step to 12 years at 100% AI. Three years of experience, gone, from one end of the spectrum to the other. Heavy full-automation use skews toward less-experienced developers, not more.
4. Refactoring AI output is still real work, just less of it. Average 47% of AI-generated code gets rewritten before use. Top reasons: poor code style (3,197) and hallucinations (3,121, trending up). Variable renaming, last year's top complaint, dropped; models are getting better at following existing conventions.
5. Frontend work is a first-class AI use case, not an edge case. Among generated code types: helper functions lead (4,715), but frontend components are #2 (4,434) - ahead of core app logic. Tests are the fastest-growing category this year.

My take as a Frontend Lead: Insight #3 is the one I'd actually act on. The instinct is to read "54% AI-generated code" as a productivity headline. But the experience gradient underneath it is the real story: developers going full-AI skew junior, not senior. That's not a knock on juniors; it's a signal for how I structure review and mentoring. A junior shipping 100% AI-generated code needs a different kind of code review than someone shipping 20%, because the failure mode isn't "bad code," it's "code nobody in the room fully understands yet." Adoption percentage alone tells you nothing about that risk. Who's generating it does.

Next in this series: Risks & Pain Points + Opinions - what developers are actually worried about, and what they believe about where this goes.

Genuine question for other leads: does your review process already flex based on how much of a PR is AI-generated, or is it still one-size-fits-all?
