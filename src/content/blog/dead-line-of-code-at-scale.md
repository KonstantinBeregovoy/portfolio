---
title: 'If YouTube and AliExpress dropped one dead line of code'
description: 'Savings at scale. If YouTube and AliExpress dropped one dead line of code, here''s what it would save.'
date: 2026-09-18
kind: post
tags: ['frontend', 'leadership']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7506716456739299328/
carousel:
  label: 'If YouTube and AliExpress dropped one dead line of code'
  slides:
    - src: /blog/dead-line-of-code-at-scale/slide-01.webp
      alt: 'Savings at scale. What deleting one dead line of code would save YouTube and AliExpress. And what a 10x build actually costs.'
    - src: /blog/dead-line-of-code-at-scale/slide-02.webp
      alt: 'One line, millions of sites: the viewport meta tag with initial-scale=1.0. Dropping it saves 19 bytes.'
    - src: /blog/dead-line-of-code-at-scale/slide-03.webp
      alt: 'YouTube, 130M daily users: 900 GB saved per year at 19 bytes a visit.'
    - src: /blog/dead-line-of-code-at-scale/slide-04.webp
      alt: 'AliExpress, 20M daily visits: 139 GB saved per year at 19 bytes a visit.'
    - src: /blog/dead-line-of-code-at-scale/slide-05.webp
      alt: 'One project, one month: a 10x build artifact, from 17 MB to 168 MB.'
    - src: /blog/dead-line-of-code-at-scale/slide-06.webp
      alt: 'The question: when a team accepts extra weight to ship faster, who owns the decision to revisit it, and when?'
featured: false
---

Savings at scale. If YouTube and AliExpress dropped one dead line of code, here's what it would save.

```html
<meta name="viewport" content="width=device-width, initial-scale=1.0">
```

That's the line from last week's post. Most sites still carry initial-scale in it, a leftover from a browser bug fixed years ago. Dropping it saves 19 bytes.

YouTube first. At around 130 million daily active users, 19 bytes a visit adds up to about 900 GB a year, even before compression. A rounding error next to what YouTube's infrastructure actually consumes.

AliExpress next. At roughly 20 million daily visits, the same 19 bytes comes to about 139 GB saved a year. Small, but real.

Multiply that pattern by every outdated fragment sitting in every boilerplate, every framework default nobody revisited, across millions of sites, and the real number isn't 19 bytes anymore. It's an unknown, and probably uncomfortable, amount of code the entire internet loads for no reason at all.

Now the other side. I have a project in my own collection where a team stopped watching code quality and architecture cleanliness for speed. The build artifact grew from 17 MB to 168 MB in a single month, a tenfold jump. That number lives on disk, not in the network tab, so it doesn't translate directly into bytes per visit. But untracked doesn't mean invisible. Somebody still pays for it, and it's not the team that shipped it fast.

And unlike 19 bytes, that weight is something a low-end phone actually feels. It isn't dead code, it's whole libraries pulled in to solve what one or two lightweight internal utilities could have handled instead. Parsing and running all of that hits a five-year-old Android device very differently than it hits a desktop on gigabit fiber.

Scale doesn't excuse waste. It just makes waste at any size look proportionally smaller.

When a team accepts extra weight to ship faster, who owns the decision to revisit it, and when?
