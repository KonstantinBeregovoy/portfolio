---
title: 'There are two different contracts: API and render'
description: 'Someone asked in the comments on my last post: "How do you handle intentional changes to the contract itself without weakening that zero-drift property?"'
date: 2026-08-21
kind: post
tags: ['frontend', 'leadership']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7496555321553952768/
carousel:
  label: 'There are two different contracts: API and render'
  slides:
    - src: /blog/two-contracts-api-and-render/slide-01.webp
      alt: 'Two contracts people keep confusing: the API contract and the render contract.'
    - src: /blog/two-contracts-api-and-render/slide-02.webp
      alt: 'Not the same contract. The API contract belongs to the endpoint, the render contract belongs to the component.'
    - src: /blog/two-contracts-api-and-render/slide-03.webp
      alt: 'One Avatar, three modes: icon with initials, icon with name, full data.'
    - src: /blog/two-contracts-api-and-render/slide-04.webp
      alt: 'One pattern, not N contracts: a widget config with a list of type and field descriptors.'
    - src: /blog/two-contracts-api-and-render/slide-05.webp
      alt: 'Know which layer a change belongs to: a new display mode doesn''t touch the backend, a user stays a user, extend and never rename or delete.'
    - src: /blog/two-contracts-api-and-render/slide-06.webp
      alt: 'Over to you: where do you draw the line between a simple config change and something that needs a new contract entirely?'
featured: false
---

Someone asked in the comments on my last post: "How do you handle intentional changes to the contract itself without weakening that zero-drift property?"

Good question. It exposed a mix-up worth untangling.

There are two different contracts. People keep treating them as one.

1. API contract of the endpoint

   This is the agreement between all teams. Sometimes external clients too. It has its own separate lifecycle. Versioning, deprecation, its own pace of change.

2. Render contract of the component

   This is what my last post was about. It doesn't care which endpoint the data came from. It only cares about field name and type.


Here's the example that makes it click.

A payments table. One column shows who approved the payment. Another shows who checked the documents.

Both use the exact same Avatar component. Not two components. Just one, with three display modes: icon with initials, icon with name, or full data (name, email, role). The config just says which mode to render and which field in the data object to point at.

This isn't unique to that one table. Not universal either, simple primitives don't always need it. But across complex components, mechanisms, organisms, the same three modes show up again: a widget header, a chart legend, a filter dropdown.

Why does one component handle all of that? Because paymentApprover and paymentChecker aren't anything special. They're the same User, with the same guaranteed fields. Any mention of a user anywhere in the system, no matter which component, always carries the same set: name, last name, email, job title. That's why the pattern holds up in those complex cases, not because every component needs it.

3. One pattern, not N contracts

   TableContract and WidgetContract aren't two standards to maintain separately. They're the same {type, field} descriptor applied to different UI shapes.


A widget config looks almost identical to a table column:

title: api.widget.title

data: \[{type: text, field: ...}, {type: avatarNameFull, field: ...}, {type: DateTime, field: ...}\]

Even "date" isn't one type. DateTime and Date are different descriptors pulling from the same timestamp. The API sends the raw value. The config decides what gets shown.

## My take as a Frontend Lead

The real skill isn't building the contract. It's knowing which layer a change belongs to.

A new display mode on an existing component doesn't touch the backend. A user stays a user, no matter which component or which screen it shows up in. Extend, never rename, never delete.

A one-off case gets handled with what already exists. The second, unrelated case hitting the same limitation earns the contract an extension.

Where do you draw the line between a simple config change and something that needs an entirely new contract?
