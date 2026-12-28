---
title: 'Vite Plugin Registry: one catalog for Vite, Rolldown and Rollup plugins'
description: 'Vite Plugin Registry: one catalog for Vite, Rolldown, and Rollup plugins, with search, comparison, and version compatibility.'
date: 2026-11-17
kind: news
tags: ['frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7528359875605819392/
featured: false
---

![Vite Plugin Registry: one catalog for build tool plugins. Search and compare, daily sync from npm, compatibility from peerDependencies, compatiblePackages field.](images/vite-plugin-registry/1.jpg)

Vite Plugin Registry: one catalog for Vite, Rolldown, and Rollup plugins, with search, comparison, and version compatibility.

Before, picking a plugin meant npm search, GitHub stars, and a README that may be two majors old.

## How it works

## Daily sync from npm

Plugins are found by keywords in the package json file, like vite-plugin. The data refreshes every day.

## Compatibility from peer dependencies

The registry reads peerDependencies and shows which versions of Vite, Rollup, and Rolldown a plugin supports.

## compatiblePackages field

Authors can add this field to the package json file. It gives the registry more detail than peer dependencies alone.

## Patches

If a plugin has no metadata, registry maintainers can add it themselves.

## My take

npm shows that a plugin exists. To know if it fits your stack, you still open each package and check by hand. Vite now runs on Rolldown, so "will this Rollup plugin work here?" comes up more often.

Many listings still show "unknown" for Rollup and Rolldown. The catalog is only as good as the metadata authors give it. If you maintain a plugin, check your peer dependencies.
