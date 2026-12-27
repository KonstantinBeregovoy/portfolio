---
title: 'ReactNext 2025: Two Months Later - From Insights to Implementation'
description: 'Two months after ReactNext 2025, my team and I are still reaping the benefits. A recap of our key takeaways, from ''noir detective'' performance debugging with Opher Vishnia to the people we met, and why annual events are a vital investment in growth.'
date: 2026-02-16
kind: article
tags: ['frontend', 'leadership']
linkedin: https://www.linkedin.com/feed/update/urn:li:activity:7429195676950872064/
featured: false
---

It’s been two months since **ReactNext 2025**, and now that the initial excitement has settled, the real value of the event is showing up in our daily code.

![Selfie in the conference hall at ReactNext 2025](images/reactnext-2025-two-months-later/conference-hall.jpg)

For my team and me, attending these annual conferences is more than just a break from the sprint cycle; it is a **vital exchange of experience**. It remains one of the most effective ways to gain deep, actionable insights that go far beyond documentation and tutorials.

I was glad to attend the event with our team. In this photo, you can see Vitaly Basenok and Aleks Sukonik from our group, but our squad was even bigger! Exploring new tech horizons together is what makes these events truly impactful and helps us grow as a unit.

![Our team in the audience during a talk](images/reactnext-2025-two-months-later/team-in-the-audience.jpg)

## The Power of Community

The true highlight of any conference is the people. It was an absolute pleasure to meet and chat with Tal Moskovich in person, finally.

![Selfie with Tal Moskovich](images/reactnext-2025-two-months-later/with-tal-moskovich.jpg)

Beyond that, seeing so many industry leaders like [**Nir Kaufman**](https://www.linkedin.com/in/nirkaufman/), [**Adir Kandel**](https://www.linkedin.com/in/adir-kandel/), and [**Shahar Polak**](https://www.linkedin.com/in/shahar-polak/) in one place creates an incredible atmosphere. Connecting with experts whose work you follow is a massive boost for motivation. These face-to-face interactions provide a unique spark that you can't get from a screen.

## Solving the Performance Mystery

On the technical side, the standout session for me was [**Opher Vishnia**](https://www.linkedin.com/in/opherv/)**’s** talk: *"Quick Wins to Improve Your App’s Performance."*

![Opher Vishnia on stage: Stop Shooting Yourself in the Foot, Quick Wins to Improve Your App’s Performance](images/reactnext-2025-two-months-later/opher-vishnia-talk.png)

Opher turned the session into a noir detective story, where we hunted down the "culprits" sabotaging our apps' frame rates. **Key takeaways we’ve already started applying:**

- **Context as a "Footgun":** Being much more careful with unstable references in useContext to avoid unnecessary tree re-renders.

- **Derived State vs. Effects:** Eliminating redundant useEffect hooks where data can be computed during render.

- **Intentional Memoization:** Applying React.memo as a precision tool, rather than a "silver bullet," to ensure the cost of memoization doesn't outweigh the benefits.

Two months in, I can see how these shifts are already making our products faster and our codebase cleaner. Huge thanks to my team for the company and to all the speakers for the inspiration!

![A conference slide: 1st Way, Code Connect UI](images/reactnext-2025-two-months-later/code-connect-slide.jpg)

![The main stage seen from the back rows](images/reactnext-2025-two-months-later/main-stage.jpg)

See you at **ReactNext 2026**!

**Special thanks to the crew for the great time and shared insights:** [Vitaly Basenok](https://www.linkedin.com/in/akeon), [Aleks Sukonik](https://www.linkedin.com/in/aleks-sukonik), [**Alexey Kagan**](https://www.linkedin.com/in/alexey-kagan/), [Jenya Proviz](https://www.linkedin.com/in/jenya-proviz-katz), and [Roman Grinevich](https://www.linkedin.com/in/ACoAABdVuW8BYJ-iU3Mem2ATVlDlqeOjY2ZFv0E).
