---
title: 'Birds of Israel'
summary: 'A reference site for the birds of Israel in English, Hebrew, Russian and Ukrainian: 570 species with photos, voices, a habitat map, months of stay and a "What did you see?" identifier.'
type: 'personal'
year: 2026
role: 'Product and design lead'
status: 'live'
# The card shows the first four.
stack: ['three.js', 'TypeScript', 'Bereg DS', 'i18n / RTL', 'Vite', 'Wikidata', 'PWA', 'Node test runner', 'Playwright', 'Cloudflare Workers']
featured: false
order: 78
cover: '/img/birds-of-israel.png'
links:
  - { label: 'Open the site', href: 'https://israelbirds.bereg.dev' }
---

A reference site for the birds of Israel, in English, Hebrew, Russian and Ukrainian; Hebrew reads right to left. 570 species: a catalog with search and filters, and a page for each bird with a photo, its voice, a habitat map, the months it is here and a short story.

It began as a fork of Feather by Theo Tillberg (Codevember 2026, MIT), a procedural 3D hummingbird where every feather is real geometry.

I led the product and the design. Most of the code was written by an AI agent (Claude Code), under rules I set and checks it had to keep green.

## What is inside

- **Species from open data.** The list of 570 species, their names in four languages and their status in Israel come from Wikidata and Wikipedia. 265 names were corrected by the titles of Wikipedia articles.
- **A photo for every species, a voice for 446.** Photos from Wikimedia Commons, voices from Commons, xeno-canto, the Berlin Animal Sound Archive and iNaturalist, only with licences that allow it. Every author is credited on the bird's page.
- **Who lives where.** A map of Israel in 9 regions shows where and in which season each bird is found, with months of stay checked against sources.
- **"What did you see?"** An identifier picks birds by size, up to three colours, place, region and month, and explains why each bird fits.
- **A bird in 3D.** The common myna, rebuilt from Feather's procedural bird: it sings, hops, pecks and flies.
- **Works offline.** Installs on a phone as a PWA; the catalog and opened pages work without a network. "My birds" keeps the birds you have seen.
- **Built on my design system.** Bereg DS tokens only; new components wait in a candidates folder.
- **Tested.** 43 tests: the data, the strings in four languages and the pages in a browser.

**Credits:** descriptions based on Wikipedia (CC BY-SA 4.0), species data from Wikidata (CC0), photos and voices from their authors under their licences. 3D bird based on Feather by Theo Tillberg (MIT).
