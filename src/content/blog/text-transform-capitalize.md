---
title: 'A classic UI pattern developers and AI assistants get wrong'
description: '90% of developers and AI assistants get this classic UI pattern completely wrong. There is a classic UI mistake I’ve been catching in code reviews for years, whether it was 7 years ago, 2 years ago, or just yesterday.'
date: 2026-06-17
kind: post
tags: ['frontend']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7472973477420134401/
featured: false
---

![Heavy string mutation in JS/TS compared with one line of CSS: text-transform: capitalize.](images/text-transform-capitalize/1.jpg)

90% of developers and AI assistants get this classic UI pattern completely wrong.

There is a classic UI mistake I’ve been catching in code reviews for years, whether it was 7 years ago, 2 years ago, or just yesterday. What’s even more fascinating is that modern AI assistants in Cursor or Copilot have the same blindness, confidently generating this overhead. Sometimes, you even see this exact over-engineering hidden in massive enterprise platforms.

The scenario is simple: you need to display UI headers or button text where every word is capitalized (Capitalize format).

What routinely shows up in pull requests? Heavy JS/TS workarounds, string splitting, array mapping, and manual index mutations:

```ts
// Over-engineering that mutates data and hurts performance:
function capitalizeTitle(text: string): string {
  if (!text) return '';
  return text
    .toLowerCase()
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}
```

The core architectural flaw? Confusing data state with data visualization and breaking the fundamental Separation of Concerns principle.

Unless the data strictly requires a hardcoded capitalized format for underlying business logic or storage, transforming strings inside JS/TS is a bad practice for three main reasons:

🧨 It is destructive: Running .toLowerCase() upfront completely ruins abbreviations. A string like "UI components" will be mutated into "Ui Components".

🧠 Memory overhead: It forces JavaScript to allocate memory for arrays via .split(), process them via .map(), create multiple substrings via .slice(), and recreate a string via .join() on every single component rerender.

📝 Breaks text semantics: It fails to naturally handle hyphens, line breaks, or complex punctuation inside real-world copy.

The native UI solution is literally one line of CSS:

```css
text-transform: capitalize;
```

It is highly performant, processed directly by the browser's rendering engine, keeps your source text clean, preserves correct abbreviations, and scales perfectly.

Keep logic in JS/TS, keep presentation in CSS. It’s a foundational rule, yet generations of engineers (and now LLMs) keep tripping over it.

Be honest, how often do you still purge manual string mutations from presentation components during code reviews? What is your favorite "simple CSS vs. heavy JS" pet peeve that AI constantly gets wrong?
