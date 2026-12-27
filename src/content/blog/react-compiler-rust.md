---
title: 'React Compiler on Rust: 14.3s → 0.81s on a 1,036-file codebase'
description: 'The oxc team released official but experimental support for the React Compiler in Rust. The author of the article switched his project, Outlyne (a website builder on React Router), and measured the result.'
date: 2026-09-19
kind: news
tags: ['frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7507114124758200320/
featured: false
---

![React Compiler, now in Rust. 17x faster compiler step: 14.3 s to 0.81 s. 2.4x faster full build: 22.1 s to 9.3 s.](images/react-compiler-rust/1.jpg)

The oxc team released official but experimental support for the React Compiler in Rust. The author of the article switched his project, Outlyne (a website builder on React Router), and measured the result.

## The compiler is 17x faster

14.3 seconds with Babel, 0.81 seconds now. The Rust run was single-threaded.

## The whole build is 2.4x faster

22.1 seconds vs 9.3. The gain is smaller here: the compiler is just one stage of the build.

## Less config

In Vite 8+ with @vitejs/plugin-react, install oxc-transform-react (the package that enables the native compiler) and set compiler: true. You can drop the Babel setup.

## Oxlint and the build share one compiler version

In the author's case, a component passed lint but stayed unoptimized in the build. The cause was a version mismatch in oxc-transform-react: Oxlint used v0.145.0, and the build used v0.144.0. Now both run the same compiler, so the gap between "lint passes" and "the build is optimized" is smaller.

Limitations remain. The compiler still skips components with a throw inside try and logical assignment operators (??=, &&=, ||=).

## My take

Speed is nice, but it's not the main point. Here's why: one compiler in both Oxlint and the build removes a whole class of "silent" problems, where code looks optimized but isn't.

Another point: the Babel version, according to the author, is a dead end. The fixes the author lists landed in the Rust version.

The native compiler is still experimental. plugin-react v6.1.0 and the Oxc docs say so. Despite the speedup, I would not use it in production corporate projects yet. It's the same logic I apply to browser features: only Baseline goes to production. For now, pet projects only.
