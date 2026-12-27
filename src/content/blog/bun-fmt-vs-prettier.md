---
title: 'Prettier takes 139 seconds on the VS Code repo. Bun says its new formatter does it in 0.43'
description: 'That is the 320x number. Bun announced bun fmt for the next version: a built-in, Prettier-compatible formatter.'
date: 2026-10-14
kind: news
tags: ['frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7516156611103756288/
featured: false
---

![Prettier to bun fmt: 139 s to 0.43 s on the VS Code repo. oxfmt 0.85 s, Biome 2.5 3.6 s. Memory 183 MB, 9,728 of 9,821 Prettier tests pass.](images/bun-fmt-vs-prettier/1.jpg)

That is the 320x number. Bun announced bun fmt for the next version: a built-in, Prettier-compatible formatter.

Here is what stands behind it.

The benchmark. 10,148 files, the microsoft/vscode repo, 8 cores, wall clock, check mode. bun fmt: 0.43 s. oxfmt: 0.85 s. Biome 2.5: 3.6 s. Prettier 3.9.9: 139 s. Memory is 5x lower too: 183 MB against 972 MB. But Bun published this benchmark itself, in one repository.

Compatibility. bun fmt passes 9,728 of 9,821 Prettier tests. That is 99%. But 93 tests still fail. It reads your Prettier config, accepts every Prettier 3 flag except two, and sorts imports on its own.

The catches. Prettier plugins are not loaded. Some of their jobs are built in, like import sorting. If your config uses a plugin Bun doesn't include, those files aren't formatted, and you get an error. There is no language server. eslint-plugin-prettier still runs Prettier itself, so you keep it. And if your package json file has a script named fmt, bun fmt runs that script. You get Prettier again.

The status. The docs are live. But the latest Bun release does not mention bun fmt yet.

## My take

Rust and Zig tools keep replacing JavaScript tools. But formatter speed is rarely the main bottleneck. It matters in CI and in pre-commit hooks. And a new formatter can change output at the edges. Before you switch, check your plugins and count how many files get reformatted.
