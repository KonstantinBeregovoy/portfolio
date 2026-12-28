---
title: 'Same task, same model, four copies of a project'
description: 'Same task. Same model. Four copies of a project. Only one of them shipped the full implementation without cutting corners.'
date: 2026-09-27
kind: post
tags: ['ai-tooling', 'frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7509974815479345152/
carousel:
  label: 'Same task, same model, four copies of a project'
  slides:
    - src: /blog/design-system-skill-and-contract-tool/slide-01.webp
      alt: 'Same task, same model, four copies of a project. 1 of 4 shipped the full implementation without cutting corners.'
    - src: /blog/design-system-skill-and-contract-tool/slide-02.webp
      alt: 'The formula: reliability = intent × precision × verification.'
    - src: /blog/design-system-skill-and-contract-tool/slide-03.webp
      alt: 'Four setups, part 1. No skill, no contract tool: fails typecheck. Skill only: fails build.'
    - src: /blog/design-system-skill-and-contract-tool/slide-04.webp
      alt: 'Four setups, part 2. Contract tool only: passes, thinner. Skill and contract tool: passes, fullest.'
    - src: /blog/design-system-skill-and-contract-tool/slide-05.webp
      alt: 'Where this actually matters: the gap opens up once you''re at dozens of components spread across packages.'
    - src: /blog/design-system-skill-and-contract-tool/slide-06.webp
      alt: 'The takeaway: the fix isn''t more AI. It''s governance. Intent, precision, verification.'
featured: false
---

Same task. Same model. Four copies of a project. Only one of them shipped the full implementation without cutting corners.

Here's a pattern that shows up with design-system compliance specifically. Four setups: an agent with no guidance, one with a written skill of project rules, one with a tool that exposes the design system's live contract, and one with both.

No skill, no contract tool: the agent builds a working UI. It also hardcodes hex colors, invents props that don't exist in the design system, and fails typecheck. It knows generic UI patterns, not your design system's contract.

Skill only: right intent, wrong details. It avoids hex colors and uses real components, but still guesses at a prop value. Fails the build.

Contract tool only: the agent checks the design system's actual API repeatedly before writing any code, gets the contract right, and the code builds cleanly. But the implementation is thinner. Simpler badges, no icons.

Skill + contract tool: the fullest result, with less back-and-forth against the API to get there. The skill already narrows down what's relevant before the agent even starts.

Here's the formula that falls out of it: Reliability = Intent × Precision × Verification. The skill sets intent. The contract tool gives precision. Typecheck and build, run as the final check on the output, verify the result actually works. Drop any one of the three and the code doesn't survive contact with your pipeline.

This matters more as a design system grows. A handful of well-documented components living in one file, and a capable model will just read the whole contract before writing a line of code, no skill or tool needed. The gap opens up once you're at dozens of components spread across packages, where reading everything before every task stops being realistic.

That last part matters as much as the first two. A live contract tool becomes a runtime dependency: if it's slow or wrong, the agent inherits that. And a written skill doesn't self-update: a stale or wrong rule gets followed just as confidently as a correct one. The fix isn't more AI, it's governance. Keep skills to durable principles, never guess an API contract, check it before using it, and keep the specifics in a contract that's actually maintained, versioned, and reviewed. Apply the same discipline you'd use for any other API contract.
