---
title: 'Icons in HTML turn into noise fast'
description: 'Inline svg in the markup. Wrapper components. And swapping an icon by theme or state is a pain. Lea Verou, Ph.D., shows another way.'
date: 2026-11-01
kind: post
tags: ['frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7522700342250242048/
featured: false
---

![Icons as CSS variables: button.delete sets --icon to an outlined trash icon and to a filled one in dark mode.](images/icons-as-css-variables/1.jpg)

Inline svg in the markup. Wrapper components. And swapping an icon by theme or state is a pain.

Lea Verou, Ph.D., shows another way. The icon becomes a CSS variable.

## How it works

Set `--icon` on the element.

Change it in a media query for dark theme.

The icon is a mask painted in currentColor, so it follows the text color.

Her example: an outlined trash icon by default, and a filled one in dark mode.

## My take

It works well with a design system. Icons sit next to color and spacing tokens, so theme changes stay in CSS.

It has limits for now. Only monochrome icons work this way, until linked parameters land. Safari needs a few workarounds.

For a one-off icon, the gain is smaller. But almost every icon starts as a one-off, so the token pays off later. The more icons, themes, and states you have, the bigger the gain.
