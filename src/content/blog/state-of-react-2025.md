---
title: 'State of React 2025: evolution, consolidation and the end of manual memoization'
description: 'In 2024, our stack was excellent, and we were right on top of the wave. What State of React 2025 says about the market now.'
date: 2026-03-08
kind: post
tags: ['frontend', 'leadership']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7436430427093061632/
featured: false
---

![A comic: a developer with the perfect 2024 stack reads State of React 2025. "The market is watching, and consolidation is coming."](images/state-of-react-2025/1.jpg)

In 2024, our stack was excellent, and we were right on top of the wave. But as the State of React 2025 report by Devographics shows, the tide is shifting again.

Does this mean we need to rewrite our existing architecture? Absolutely not. Our current systems are stable, battle-tested, and performing well. However, if I were starting a new project today, the trends from this report would definitely make me stop and rethink my choices.

Here are my key takeaways for engineering leaders:

1. The React 19 Sprint

   React 19 (released late 2024) has seen a record-breaking adoption rate, with 48% of respondents using it daily. The deprecation of Create React App in early 2025 was the final push many needed to move to Vite.

   The Architect's Win: The stable React Compiler is a game-changer. Moving away from manual memoization (useMemo, useCallback) isn't just about cleaner code - it’s about reducing the cognitive load for the entire team.

2. The Love-Hate Relationship with Hooks

   While useState and useEffect remain universal, useEffect is officially the "villain" of the story with a 37% dissatisfaction rate.

   Insight: We are seeing a massive shift toward TanStack Query (68% usage) to handle async logic properly, leaving useEffect for its true purpose: synchronization, not data fetching.

3. Market Consolidation: The Rise of Ecosystems

   The era of the "library zoo" is ending. The market is consolidating around integrated powerhouses:

   TanStack Evolution: With Query, Router, Form, and now TanStack Start, they are defining a new standard for data-rich applications.

   The "shadcn" Effect: A massive shift toward owning your UI components locally. This "copy-paste" architecture plays much better with AI coding tools like Cursor and Claude.

4. My Architectural Takeaway

   The "Market is Watching," and it demands stability. Consolidating around these ecosystems makes hiring easier and scaling more predictable. While we aren't rushing to change what works today, the move to React Foundation signals a shift toward neutral governance and long-term stability for the entire ecosystem.


What’s your team’s strategy for 2026? Are you sticking with your "bulletproof" 2024 stack, or are you already prototyping with React 19 and TanStack Start? Let’s discuss!
