---
title: 'Vite ran attacker code with its own eval'
description: 'Vite ran attacker code with its own eval. The dev server only had to be open to the network. Vite fixed a critical vulnerability with CVSS 9.1.'
date: 2026-12-13
kind: news
tags: ['frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7537863752449253376/
carousel:
  label: 'Vite ran attacker code with its own eval'
  slides:
    - src: /blog/vite-dev-server-rce/slide-01.webp
      alt: 'Vite fixed RCE in a virtual module. Critical, CVSS 9.1, no auth, no user interaction. Only if the dev server is open to the network.'
    - src: /blog/vite-dev-server-rce/slide-02.webp
      alt: 'Who is affected: vite --host, host: true, host: ''0.0.0.0''. The dev server listens on localhost by default.'
    - src: /blog/vite-dev-server-rce/slide-03.webp
      alt: 'How it works: an unescaped module ID, file read outside the allow list, code execution through Vite''s own eval.'
    - src: /blog/vite-dev-server-rce/slide-04.webp
      alt: 'How bad: 9.1, CVSS v4, critical. Affected: Vite 4 to 8 and vite-plus up to 1.5.0. Needed: one request, no login, no click.'
    - src: /blog/vite-dev-server-rce/slide-05.webp
      alt: 'Patched versions: 8.3.7, 8.2.5, 8.1.7, 7.3.8, 6.4.6 and vite-plus 1.5.1.'
    - src: /blog/vite-dev-server-rce/slide-06.webp
      alt: 'My take: you turn on --host for one test. Then it stays in the config. npm ls vite.'
featured: false
---

Vite ran attacker code with its own eval. The dev server only had to be open to the network.

Vite fixed a critical vulnerability with CVSS 9.1. It requires no authentication or user interaction.

The bug sits in two virtual modules: vite-browser-external and vite-optional-peer-dep.

## Who is affected

Only projects that expose the dev server to the network. That means the `--host` flag or the host option in the server config. By default, Vite listens on localhost, so the default setup is not affected.

## How it works

Vite builds these virtual modules from the request URL. The module ID was not escaped. So an attacker could inject code through the URL.

Here is what an attacker gets.

File read. Injected imports pull files into the module graph. Files outside the allow list become readable. The PoC reads a file that returned 403 before the request.

Code execution. Vite uses eval to extract values for new Worker and glob imports. It blocks some globals like require and exports. But that blocklist is not a security boundary. Access to process through globalThis gives code execution on the server.

## Patched versions

vite: 8.3.7, 8.2.5, 8.1.7, 7.3.8, 6.4.6

vite-plus: 1.5.1

In Vite 8, the vulnerable code lives in the Rolldown binary, so the fix comes with a Rolldown update.

On Vite 6, 7, and 8, the fix is a patch update. Vite 4 and 5 have no patch: the fix means moving to a newer major version.

## My take

`--host` is often turned on to open the app from a phone and then forgotten in the config.

Check your package scripts and Vite config for `--host` and host: true. Update Vite. Open the dev server to the network only while you use it.
