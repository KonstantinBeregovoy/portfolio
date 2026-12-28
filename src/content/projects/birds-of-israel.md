---
title: 'Birds of Israel'
summary: 'A guide to the birds of Israel in English, Hebrew, Russian and Ukrainian: 566 species with photos, voices, a habitat map, months of stay and a "What did you see?" identifier.'
type: 'personal'
year: 2026
role: 'Product and design lead'
status: 'live'
# The card shows the first four.
stack: ['three.js', 'TypeScript', 'Bereg DS', 'i18n / RTL', 'Vite', 'Wikidata', 'PWA', 'Node test runner', 'Playwright', 'Cloudflare Workers']
featured: false
order: 78
cover: '/img/birds-of-israel.png'
# post: 'birds-of-israel-ai-agent'   # turn on when the article is published
links:
  - { label: 'Open the site', href: 'https://israelbirds.bereg.dev' }
---

A guide to the birds of Israel, in English, Hebrew, Russian and Ukrainian; Hebrew reads right to left. 566 species: a catalog with search and filters, and a page for each bird with a photo, a habitat map, the months it is here and a short story. 444 species have a voice.

It began as a fork of Feather by Theo Tillberg (Codevember 2026, MIT), a procedural 3D hummingbird where every feather is real geometry.

I led the product and the design. Most of the code was written by an AI agent (Claude Code), under rules I set and checks it had to keep green.

## What is inside

- **"What did you see?"** An identifier picks birds by size, up to three colours, place, region and month, and explains why each bird fits. If too many fit, it asks about the beak or the legs, with pictures. It is a scoring function in the browser, with no AI model.
- **Facts with a source.** For the map and the months, the agent had to give word-for-word quotes, and a script checked that each quote is in the source text. Approximate data is marked on the page.
- **Species from open data.** The species list, the names in four languages and the status in Israel come from Wikidata and Wikipedia. 282 name fixes live in a separate file: 190 corrections and 92 names that were missing.
- **A photo for every species, a voice for 444.** Photos from Wikimedia Commons, voices from Commons, xeno-canto, the Berlin Animal Sound Archive and iNaturalist, only with licences that allow it. Every author is credited on the bird's page.
- **Who lives where.** A map of Israel in 9 regions shows where and in which season each bird is found.
- **2,296 pages, no server.** Every page is prerendered in four languages and readable without JavaScript. Lighthouse on mobile: performance 91 to 100, everything else 100.
- **A bird in 3D.** The common myna, rebuilt from Feather's procedural bird: it sings, hops, pecks and flies.
- **Works offline.** Installs on a phone as a PWA; the catalog and opened pages work without a network. "My birds" keeps the birds you have seen, with no account.
- **Built on my design system.** Bereg DS tokens only; new components wait in a candidates folder.
- **Tested.** 47 tests: the data, the strings in four languages and the pages in a browser.

**Credits:** descriptions based on Wikipedia (CC BY-SA 4.0), species data from Wikidata (CC0), photos and voices from their authors under their licences. 3D bird based on Feather by Theo Tillberg (MIT).
