---
title: 'Plain A11y'
summary: 'Free Chrome and Firefox extension that turns accessibility audit results into plain-language fixes for designers, writers and product teams.'
type: 'opensource'
year: 2026
role: 'Author'
status: 'live'
stack: ['TypeScript', 'Manifest V3', 'axe-core', 'React', 'WXT']
featured: true
order: 30
links:
  - { label: 'Chrome Web Store', href: 'https://chromewebstore.google.com/detail/plain-a11y/cnldihaficjignkhpgodanceilllbjfb' }
  - { label: 'Firefox Add-ons', href: 'https://addons.mozilla.org/en-US/firefox/addon/plain-a11y/' }
  - { label: 'Website', href: 'https://a11y-ext.bereg.dev/' }
  - { label: 'GitHub', href: 'https://github.com/KonstantinBeregovoy/plain-a11y' }
  - { label: 'Claude Code plugin', href: 'https://github.com/KonstantinBeregovoy/plain-a11y/tree/main/plugin/plain-a11y' }
---

## Problem

Accessibility tools report problems in the language of engineers. A designer, a content editor or a product manager gets a list of rule names and cannot tell what is wrong, who it affects or whose job it is to fix it.

## What I did

- Wrote plain-language explanations for 110 rules: the 90 default axe-core rules, `target-size`, three optional AAA rules and sixteen checks of my own. Each issue says what is wrong, who it affects and how to fix it.
- Sorted issues by severity (Critical, Serious, Minor) and by role (Design, Content, Code). The role filter is remembered between sessions.
- Added "Show on page", which outlines the element and scrolls to it, including inside open shadow DOM.
- Added a copyable Markdown checklist grouped by role, ready to paste into an issue tracker, a CSV or JSON file of the whole result, and a ticket for one finding.
- Added a "Needs manual review" section for cases an automated check cannot decide, so they are not reported as passed.
- Added the first checks of my own beyond axe-core, for the text cursor in text fields. A page that leaves the cursor alone gets nothing. A page that makes it invisible, gives it a color that stands out less than 3:1 from the field, or animates it itself gets an item for manual review, never an issue.
- Added more checks of my own for what axe-core does not look at: buttons and links whose only name is the title inside their icon, which some screen readers do not read; a form field labelled only by the hint text inside it; a format like DD/MM/YYYY written only inside the field; and password and sign-in fields that password managers cannot fill. Like the cursor checks, they only ask for a manual review.
- Added checks of my own for keyboard focus and forms: focus that a page hides, focus that gets lost when the element it was on disappears (watched from the first check until the page is reloaded), password and code fields that do not allow pasting, an error message that is not connected to its field, and a form field that is hard to tell apart from the page. They also only ask for a manual review.
- Added a check for endless motion that ignores the reduced motion setting. It is an AAA criterion, so it shows as an AAA recommendation, not as an issue.
- Added "Check by hand": nine things an automated check cannot judge, such as the keyboard, zoom and captions, with how to check each and who should. The ticks are kept for the tab and the page.
- Added a comparison of two checks of the same page, also after a reload: what was fixed, what is new and what is still there, in the window and in the copied report.
- Made the toolbar icon and the summary count elements in three separate groups: issues, manual review and AAA recommendations. A yellow "!" shows when only manual review or AAA items are left, and the icon stays empty when nothing is found, because an automated check cannot say that a page is accessible.
- Kept the last result of each tab, so reopening the window on the same page shows it again. It is dropped when the tab loads another page or is closed.
- Built the same code for Firefox for desktop and tested it in a real Firefox, which found a difference in how address changes of single-page sites are reported. Later versions are also marked for Firefox for Android.
- Made a Claude Code plugin with the same checks, built from the same sources. While a site is being built, Claude checks a page in the project's own Playwright browser, fixes the issues in the code and checks again. It sends nothing anywhere and never presents items for manual review as errors. Browser tests compare its findings with the extension on every test page.

## Result

A free extension under the MIT license, published in the Chrome Web Store and on Firefox Add-ons for desktop and Android, with the source on GitHub. The Claude Code plugin installs from the same repository. Automated checks cover only part of accessibility problems: nested iframes are not checked, and browser service pages such as `chrome://` cannot be scanned. The interface is in English.

## Decisions

- Everything runs in the browser. No accounts, analytics or servers, and only three permissions: `activeTab`, `scripting` and `storage`.
- The kept result lives only in the memory of the browser and is never written by the extension to disk or sent anywhere.
- The axe-core version is pinned, so the explanations stay consistent with the rules that produce them.
- Results that need human judgment are shown as manual review, not as pass or fail.
