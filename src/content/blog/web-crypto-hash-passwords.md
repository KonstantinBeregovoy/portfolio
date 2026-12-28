---
title: 'The hash in Web Crypto is not for storing passwords'
description: 'It''s for integrity checks: catching corrupted files and matching checksums. Passwords need slow algorithms: bcrypt, scrypt, or Argon2.'
date: 2026-12-09
kind: post
tags: ['frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7536345186142928896/
carousel:
  label: 'The hash in Web Crypto is not for storing passwords'
  slides:
    - src: /blog/web-crypto-hash-passwords/slide-01.webp
      alt: 'Web Crypto in the browser: where it''s enough. SHA-1, SHA-256, SHA-384 and SHA-512 are built in. None of them is fit for storing passwords.'
    - src: /blog/web-crypto-hash-passwords/slide-02.webp
      alt: 'What digest() supports: SHA-1, SHA-256, SHA-384, SHA-512. Async, no streaming, secure context only.'
    - src: /blog/web-crypto-hash-passwords/slide-03.webp
      alt: 'Details that break results: encode strings to UTF-8, add a run token, use getRandomValues(), not Math.random().'
    - src: /blog/web-crypto-hash-passwords/slide-04.webp
      alt: 'Storing passwords. Fast hash: MD5, SHA-1, SHA-256, cheap to brute-force on a GPU. Slow hash: bcrypt, scrypt, Argon2, the right choice.'
    - src: /blog/web-crypto-hash-passwords/slide-05.webp
      alt: 'NIST SP 800-63B: length over composition rules, no forced periodic changes, 8+ characters and passphrases, block breached and common passwords.'
    - src: /blog/web-crypto-hash-passwords/slide-06.webp
      alt: 'My take: Web Crypto covers the common hashes. A fast hash for stored passwords ends the code review.'
featured: false
---

It's for integrity checks: catching corrupted files and matching checksums. Passwords need slow algorithms: bcrypt, scrypt, or Argon2.

## What `digest()` can't do

It supports only SHA-1, SHA-256, SHA-384 and SHA-512. MD5, SHA-224, SHA-3, and BLAKE2 need your own implementation.

It's async and returns a Promise. No streaming: it needs the whole buffer at once. For large files, you need another approach, for example, WebAssembly that processes data in chunks.

It also works only in a secure context: HTTPS or localhost.

## Small details that break results

Encode strings to UTF-8, for example with TextEncoder. Then your hash matches sha256sum and other standard tools.

If you recompute on every input change, add a run token or a similar check. Otherwise, an old async result can overwrite a new one.

## Random passwords

Use `getRandomValues()` from the Web Crypto API, not `Math.random()`. Rejection sampling removes the modulo bias.

Entropy math is honest only when the choice is truly random, and the dictionary size is verified. Duplicates in a wordlist inflate its size, so the entropy looks higher than it is.

## A fast hash is not for passwords

MD5 and SHA-1 only catch accidental data corruption. They don't protect against attacks.

And never store passwords with a fast hash. Fast hashes are cheap to brute-force on a GPU. Use slow algorithms: bcrypt, scrypt, or Argon2.

## What NIST SP 800-63B (2017) says

Length matters more than composition rules.

No forced periodic password changes.

Minimum 8 characters, longer is better.

Allow long passphrases.

Check passwords against breached and common lists.

## My take

For frontend tools, Web Crypto covers the common hashes. Everything else is your own code and your own responsibility. And if I see a fast hash used to store passwords in a code review, the review stops there.
