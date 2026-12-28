---
title: 'CSS in your inbox is an attack channel'
description: 'Allowed HTML and CSS can be used to attack webmail. The results include sanitizer bypasses, interface spoofing, token leaks, and account takeover.'
date: 2026-10-23
kind: post
tags: ['frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7519355623050817536/
carousel:
  label: 'CSS in your inbox is an attack channel'
  slides:
    - src: /blog/css-in-your-inbox/slide-01.webp
      alt: 'CSS in your inbox is an attack channel. The sanitizer and the browser read the same markup differently. Tested: Yahoo Mail, AOL Mail, Fastmail, ProtonMail, Gmail, Outlook.'
    - src: /blog/css-in-your-inbox/slide-02.webp
      alt: 'Allowed tags and safe CSS still attack: a label with the for attribute, and mutation through CSSOM.'
    - src: /blog/css-in-your-inbox/slide-03.webp
      alt: 'External requests leak data. Fastmail showed that the email was read, ProtonMail exposed the IP, Gmail leaked a Slack token, Outlook had no image proxy.'
    - src: /blog/css-in-your-inbox/slide-04.webp
      alt: 'What the article recommends: a sandboxed iframe, blocked image requests, no attacker-controlled domains.'
    - src: /blog/css-in-your-inbox/slide-05.webp
      alt: 'Rules for the sanitizer: block select, has, checked, focus and not. Look for CSS gadgets. With CSSOM, use a strict character allowlist.'
    - src: /blog/css-in-your-inbox/slide-06.webp
      alt: 'My take: not only a webmail problem. Any UI that renders untrusted HTML has the same risk.'
featured: false
---

Allowed HTML and CSS can be used to attack webmail. The results include sanitizer bypasses, interface spoofing, token leaks, and account takeover.

Gareth Heyes from PortSwigger Research prepared this research for Black Hat USA 2026. He tested Yahoo Mail, AOL Mail, Fastmail, ProtonMail, Gmail, and Outlook.

The sanitizer and the browser read the same markup differently. The tags and CSS are on the allowlist. The attack passes anyway.

## Allowed tags do real work

A label with the for attribute controls any form element with an id and inherits its click. In Outlook, an email could open parts of the interface and pin an email. According to the article, Microsoft did not fix it.

## Safe CSS can turn unsafe

Fastmail’s sanitizer reads styles through CSSOM. Chrome decodes escape sequences on read. So safe CSS becomes malicious. Two bugs, both fixed.

## CSS can make requests

image-set, url, import, sourceMappingURL. Image proxies leaked too. Fastmail showed that an email was read. ProtonMail exposed the victim’s IP. In Gmail, image-set with a var fallback pulled out a Slack token. The author says it is still vulnerable. Outlook had no image proxy.

## What the article recommends

Strictly isolate the email in a sandboxed iframe.

Block image requests from the email, always use an image proxy, block data: URLs.

Do not allow domains an attacker can control.

Block select in the sanitizer. Do not allow the has, checked, focus, and not selectors. The author’s CSS keylogger, with no JavaScript, relies on select, has, checked, and sibling selectors. In Outlook, it became a fake login page that steals the password.

Look for CSS gadgets. Outlook’s own script added position fixed elements, and the attacker used them.

With CSSOM, use a strict character allowlist.

## My take

This isn't just a webmail problem. Any UI that renders untrusted HTML has the same risk: comments, support chats, rich text, CMS content.

For a frontend team, three things. Review the sanitizer config like code. Remember that your own IDs, overlays, and injected elements can become the attacker’s tools. Keep secrets out of URLs and page text.

For clients, the damage is quiet. No script runs, but a fake login page appears inside a trusted interface.
