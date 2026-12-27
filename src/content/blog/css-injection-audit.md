---
title: 'Why your audit will miss it: CSS injection'
description: 'Your pentest came back clean. Does that mean your rendering of untrusted HTML is safe? Not necessarily. Defenses built around XSS may never see this attack.'
date: 2026-10-24
kind: post
tags: ['frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7519714996709175296/
carousel:
  label: 'Why your audit will miss it: CSS injection'
  slides:
    - src: /blog/css-injection-audit/slide-01.webp
      alt: 'CSS injection: why your audit will miss it. Your pentest came back clean. Does that mean your rendering of untrusted HTML is safe? Not necessarily.'
    - src: /blog/css-injection-audit/slide-02.webp
      alt: 'No script runs. XSS runs someone else''s JavaScript. CSS injection works through selectors, requests and clicks.'
    - src: /blog/css-injection-audit/slide-03.webp
      alt: 'The checklist is thin here: the OWASP testing guide, Burp Suite, and what neither of them covers.'
    - src: /blog/css-injection-audit/slide-04.webp
      alt: 'Detection is hard: possible signals and false positives.'
    - src: /blog/css-injection-audit/slide-05.webp
      alt: 'Styled to Steal: CISPA researchers pulled text out of PGP-encrypted emails in Thunderbird and KMail using only CSS.'
    - src: /blog/css-injection-audit/slide-06.webp
      alt: 'My take: a clean audit is not proof. Check whether your checklist covers untrusted CSS and HTML.'
featured: false
---

Your pentest came back clean. Does that mean your rendering of untrusted HTML is safe?

Not necessarily.

Defenses built around XSS may never see this attack. XSS means running someone else’s JavaScript. CSS injection runs no script.

The standard checklist is thin here.

The OWASP testing guide has a CSS injection check. Its example steals a CSRF token using attribute selectors. Burp Suite also flags CSS injection, usually as Medium.

Neither covers a label attacking the app’s own DOM, CSS gadgets, sanitizer mutation through CSSOM, or a keylogger built on select, has, and checked. This is my comparison of the methods with the article, not a quote.

These are the attacks from my previous post about CSS in webmail.

Detection is hard.

A detection guide for SOC teams puts it plainly: detection here is genuinely hard. The attack runs in the browser on a trusted site. No endpoint process alerts on it.

Possible signals: email gateway rules for style blocks with external URLs, proxy and DNS logs with bursts of short requests, and signs of a takeover afterward, like forwarding rules or odd logins. The catch is false positives from tracking pixels.

Research is only starting.

Dark Reading calls the field largely untapped. That is the journalist’s phrase, not Heyes’s. Dark Reading also reports that Heyes sees these attacks as more effort than classic ones. He expects them to become serious because they get around script bans.

Academics found a related problem. The “Styled to Steal” paper from CISPA pulled text out of PGP-encrypted emails in Thunderbird and KMail using only CSS. DOMPurify did not stop it. Meta then added CSS to Code Verify's threat model.

## My take

I found no evidence of these attacks being used at scale in the wild. So this is not panic. It is a gap in checks.

A clean audit or pentest result does not prove the rendering is safe. A pentest is a method. CSS injection is a class of vulnerability. The only question is whether the pentest looks for it.

Check whether your checklist covers untrusted CSS and HTML, not only scripts. And treat the sanitizer as a security boundary with its own review and tests.
