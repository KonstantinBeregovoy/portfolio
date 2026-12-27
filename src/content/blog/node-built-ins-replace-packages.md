---
title: '12 Node built-ins that replace npm packages, and the catch in each'
description: 'Open any old package json file, and you will see the same names: axios, nodemon, dotenv, jest, chalk, uuid, rimraf.'
date: 2026-10-13
kind: post
tags: ['frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7515784405433487360/
featured: false
---

![12 Node built-ins that replace npm packages, a table with the old package, the built-in and the catch.](images/node-built-ins-replace-packages/1.jpg)

Open any old package json file, and you will see the same names: axios, nodemon, dotenv, jest, chalk, uuid, rimraf.

Node now ships a built-in for each of them. But each one has a catch. Here are 12, with each one's main catch. Status is for Node 24 LTS.

node:sqlite replaces better-sqlite3. Catch: no transaction helper, so you write BEGIN, COMMIT, and ROLLBACK by hand.

node:test replaces Jest and Mocha. Catch: coverage and module mocking are still experimental.

`fetch()` replaces axios and node-fetch. Catch: it doesn't throw on a 404 or 500.

`--watch` replaces nodemon. Catch: it watches only imported files, not JSON or env files.

`--env-file` replaces dotenv. Catch: no variable expansion.

`parseArgs()` replaces yargs and commander. Catch: no number type, no help output.

`styleText()` replaces chalk. Catch: no colors when the output is piped.

`glob()` in fs replaces the glob package. Catch: it returns an async iterator, and the option is exclude, not ignore.

WebSocket global replaces ws. Catch: client only, no server.

`randomUUID()` replaces uuid. Catch: v4 only, no v7.

`rm()` and `mkdir()` with recursive replace rimraf and mkdirp. Catch: one path, no patterns.

TypeScript type stripping replaces ts-node and tsx. Catch: erasable syntax only, so no enums, and no type checking.

## My take

Every built-in covers the common case and stops at an edge.

Before you remove a package, read its catch and ask if you actually hit it. Most projects don't. Then the dependency goes, with its updates and its install time.

But check your runtime first. On Node 22, some of these are still experimental. Node 26 becomes LTS on October 28, a good time to run this audit.
