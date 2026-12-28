---
title: 'One double-click. Two bank transfers.'
description: 'One double-click. Two bank transfers. I caught it before it reached clients. In fintech, that''s money you have to chase back from the bank.'
date: 2026-11-25
kind: post
tags: ['frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7531348689894895616/
featured: false
---

![Key per intent, not per click. The bug: 2 clicks, 2 UUIDs, 2 transfers. Frontend: 1 key per form, sync lock via ref. Backend: unique constraint, a repeat gets the saved response.](images/double-click-two-transfers/1.jpg)

One double-click. Two bank transfers. I caught it before it reached clients.

In fintech, that's money you have to chase back from the bank.

This is a race condition. Two requests arrive almost at the same time, and the server processes both.

## How I caught it

At Payouts, we were building a bank transfer form. Before releasing a critical payment flow, I always do a final pass myself. This time, in the Network tab, I saw two identical requests after a fast double-click. And two transfers in the test environment.

Two problems:

- The button wasn't disabled after the first click.
- The idempotency key was generated on every click. The backend saw two different UUIDs and treated them as two separate operations.

## What we did on the frontend

- One idempotency key per user intent. It's created when the form opens and sent in the Idempotency-Key header on submit.
- Double-click, retry, network drop, page refresh: same key.
- User changed the amount or recipient: new key. That's a different operation.
- Payment succeeded: new key. The next transfer is a new one, even with the same amount and recipient.
- The button is locked synchronously, through a ref, not only through state that updates after a re-render. Plus a loader.

## And on the backend

- The key is saved atomically, with a unique constraint in the DB. No "check, then write", or the race just moves to the server.
- A repeat with the same key returns the saved response instead of creating a second transfer.

A different race, same project, also caught before release. Bulk payments had to run strictly in order, but in testing, requests were processed out of order. The fix there is different: a per-account queue or optimistic locking, so a stale request gets rejected.

## Not just double clicks

PortSwigger describes several types of race conditions. The nastier ones hit promo codes and withdrawals, or the gap between two steps of a flow, like paying for a cart while an item is being added.

## My take

A disabled button is UX, not protection. A second tab, a retry, or any script gets around it.

Real protection means the operation has an identity. The key belongs to the user's action, not to the click. And the server checks it.

So the fix lives on both sides: a stable key on the frontend, an atomic check on the backend.

What's the nastiest race condition you've caught? Or how does your team handle double submits?
