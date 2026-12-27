---
title: 'Types from your OpenAPI spec can pass the build and still break in production'
description: 'Types generated from your OpenAPI spec can pass the build and still break in production. Three checks around the spec close most of that gap.'
date: 2026-11-15
kind: post
tags: ['frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7527740571344465920/
featured: false
---

![Types from your OpenAPI spec pass the build. Production can still break. Typo in the spec: lint it. Required field comes back null: compare real responses. New enum value: validate at runtime.](images/openapi-types-three-checks/1.jpg)

Types generated from your OpenAPI spec can pass the build and still break in production. Three checks around the spec close most of that gap.

It starts with the generator itself. In April 2024, the author of openapi-typescript-codegen asked everyone to move to Hey API (@hey-api/openapi-ts). He archived issues and PRs and announced that all versions would be deprecated. Two and a half years later, the package still gets hundreds of thousands of downloads a week.

Replacing a generator is usually easy. If you move to Hey API, pin the version. It hasn't reached version 1 yet and still ships breaking changes.

A wrong spec is harder to fix.

Where it breaks

- Typos in the spec: int instead of integer, datetime instead of date-time. Codegen fails or produces wrong types.
- The spec says a field is required, but the server sometimes sends null. The types say one thing, the data says another.
- The backend adds a new enum value. Your code has no branch for it.

## Three checks

- Lint the spec in backend CI with Spectral or Redocly. Typos get caught before the frontend regenerates anything.
- Compare real responses with the schema in integration tests. That's where the null shows up.
- Validate critical responses at runtime with Zod. Orval and Hey API generate the schemas from the same spec. Decide upfront what happens with unknown values: fail, or log and fall back. Otherwise, one new enum value can break the whole screen.

Patching the spec on the frontend is fine as a temporary fix, with a ticket number on each change. The real fix belongs at the source.

## My take

At Payouts, I agreed on the API contracts before there was a backend team. When the team joined, we adjusted them. The base stayed. Contract-first is cheaper than any check above.

Now the spec has a second reader: the AI agent. Give it a broken spec, and it writes wrong code with full confidence.

Start with your codegen dependencies. Then check the spec against what the server actually returns.
