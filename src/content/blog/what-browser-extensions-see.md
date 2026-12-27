---
title: 'A browser extension can see every site you open'
description: 'A browser extension can see every site you open. Few people check what it does with that. Extensions are the small add-ons in Chrome: ad blockers, translators, password managers, site checkers.'
date: 2026-11-30
kind: post
tags: ['frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7533142594088833024/
carousel:
  label: 'A browser extension can see every site you open'
  slides:
    - src: /blog/what-browser-extensions-see/slide-01.webp
      alt: 'It sees every site you open: the address, errors, redirects, how fast the site answered. Some extensions can send it to their server.'
    - src: /blog/what-browser-extensions-see/slide-02.webp
      alt: 'Check your extensions: remove what you don''t use, limit site access, watch new permissions, lock it down at work.'
featured: false
---

A browser extension can see every site you open. Few people check what it does with that.

Extensions are the small add-ons in Chrome: ad blockers, translators, password managers, site checkers. Many people have ten or more and forget about half of them.

## What an extension sees

With access to "all websites", it sees every page you open. The address, whether the page loaded or failed, where the site redirected you, how fast it answered. In practice, that's your browsing history.

Chrome's current extension rules (Manifest V3) took away the ability of regular extensions to block requests. Watching them is still allowed.

## What it can't do alone

Some checks a browser can't do by itself. So some extensions send them to their own server. Then data about the sites you visit can leave your browser.

Before installing, check two things. Does it say what it sends and where? Does it work only when you click, or all the time?

## The risks

Extensions get sold. The Great Suspender had over 2 million users. In 2020 its author sold it to an unknown buyer. In 2021 Google removed it as malware and disabled it on users' computers.

Extensions get hacked. In December 2024 an attacker phished a Cyberhaven employee and published a malicious update. It could steal cookies and session tokens.

And extensions update themselves. You don't approve each new version, so a bad update reaches you automatically.

## How to protect yourself

Open the extensions page in Chrome and remove what you don't use.

Set site access to "On click" or "On specific sites" instead of "On all sites".

Be careful when an extension asks to "read and change all your data on all websites" but doesn't need it for its job.

If an update suddenly asks for new permissions, don't accept it right away.

In a company, block all extensions by policy and allow only approved ones with ExtensionInstallAllowlist. Use runtime\_blocked\_hosts to keep extensions away from internal systems.

## My take

If you build extensions, the rule is simple. Send only what's needed, and only when the user clicks. People install your extension on trust, and it sees every page they open.

When I built Plain A11y, I followed the same rule: it runs only when you click and sends nothing anywhere.
