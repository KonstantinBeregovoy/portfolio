---
title: 'Pagination: page/offset or cursor is a UX decision first'
description: 'Solid breakdown of pagination trade-offs from Alexander Livshits, worth a read if your API still returns everything and calls it fine.'
date: 2026-09-07
kind: post
tags: ['frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7502666521727549440/
featured: false
---

Solid breakdown of pagination trade-offs from Alexander Livshits, worth a read if your API still returns everything and calls it fine.

The line that stuck with me: pagination stops being just a UI feature and becomes part of REST API optimization the moment your dataset grows. Most teams only notice this after the endpoint is already slow.

My take as a Frontend Lead: the choice between page/offset and cursor isn't a backend decision made in isolation, it's a UX decision first. Page/offset if users need to jump to page 15. Cursor if it behaves like a feed. Get that backward, and you're either building infinite scroll on top of page numbers or forcing users to guess where "page 40" actually is.

What's your default, and when do you break from it?

More: [Alexander Livshits's post](https://www.linkedin.com/feed/update/urn:li:activity:7502666521727549440/) on LinkedIn.
