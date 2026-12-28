---
title: 'I''ve used contracts in my frontend for years. Agents gave them a second job'
description: 'My table and chart components don''t know what data they render. They follow a contract: which fields exist, what type each one is, how to display it.'
date: 2026-09-21
kind: post
tags: ['ai-tooling', 'frontend', 'leadership']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7507768265839128576/
featured: false
---

![The agent is free inside the box. A component contract says what it needs, provides and owns. The rest of the system is not rewired by the agent.](images/contracts-for-ai-agents/1.jpg)

My table and chart components don't know what data they render. They follow a contract: which fields exist, what type each one is, how to display it.

New column of a known type: one config line. Line chart to bar chart: one parameter. The component itself doesn't change.

## Then agents showed up

A coding agent ships a change in minutes. Faster changes mean more of them, and more chances to cross a line nobody drew.

Picture an agent making its new component work by "just" adjusting global state. The diff is 40 files. Nobody notices.

## Same principle, new job

Before agents, contracts coordinated people. Now they also contain agents.

My contracts describe data. The same idea applied to an agent describes ownership: what a component needs, what it provides, what it owns.

## Why agents are different

A teammate can stop and ask. An agent moves fast, at volume, and tends to treat whatever isn't forbidden as allowed. So you enforce the boundary, not document it: a lint rule that fails when feature code imports the global store, with an error message that tells the agent what to do instead.

## Who changes the contract?

The agent works freely inside the contract. Changing the contract is a human decision with a review. That rule is the pattern's core.

## Where this doesn't apply

A small app with a handful of features doesn't need this. Hardcoded components are faster and clearer.

It pays off when changes arrive faster than you can review them. It paid off for me before agents. With agents, it matters more. Most teams aren't there yet. Some already are.
