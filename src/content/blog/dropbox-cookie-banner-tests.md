---
title: 'A cookie banner works on launch day. Then it quietly stops working.'
description: 'A cookie banner works on launch day. Then someone adds an integration or an experiment, and it quietly stops working.'
date: 2026-11-04
kind: post
tags: ['frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7523689531359916033/
featured: false
---

![How to test a cookie banner automatically: fresh session, baseline, decline, reload and verify.](images/dropbox-cookie-banner-tests/1.jpg)

A cookie banner works on launch day. Then someone adds an integration or an experiment, and it quietly stops working.

Dropbox wrote about how they catch this. An in-house auditor checks cookie behavior across 200+ web surfaces.

## How it works

Playwright opens every page as a new visitor. It runs three times per page: US, EU, and a visitor with a GPC signal.

The auditor notes which cookies load first. It finds the consent control in any of 22 languages by the control itself, not the button text. Then it declines non-essential cookies. After a reload, it checks that the choice stuck and only expected cookies are left.

## The page list is a separate system

Pages launch, redirect, and get localized all the time. So a second system builds the list from traffic data and picks representative URLs.

Approved cookie lists live outside the code. The Privacy team edits them without a release.

## My take

Playwright is the easy part. Dropbox says so too. The hard part is agreeing with the privacy team on what "correct" means.

I prepared the frontend for SOC at Perimeter 81, at Payouts, and on my chess platform Shahmatland. There I also set up the server myself, because passing SOC required it.

Compliance is not a one-time pass. I would run it as a scheduled test, like any other check. Same for accessibility audits.
