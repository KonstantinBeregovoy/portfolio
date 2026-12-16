---
title: 'Gush Dan 3D'
summary: 'Greater Tel Aviv in 3D in the browser: ten cities built from OpenStreetMap and municipal data. Walk, cycle, drive, take the helicopter or fly a Cessna 172 through the real streets.'
type: 'personal'
year: 2026
role: 'Product and design lead'
status: 'live'
# The card shows the first four.
stack: ['three.js', 'WebGPU / TSL', 'OpenStreetMap', 'TypeScript', 'Vite', 'Node test runner', 'Bereg DS', 'Cloudflare Workers']
featured: false
order: 75
cover: '/img/gush-dan-3d.png'
links:
  - { label: 'Play', href: 'https://gushdan.bereg.dev' }
---

Greater Tel Aviv in 3D, in the browser: ten cities in four map segments, built from OpenStreetMap and city building data. You walk, cycle, drive, take the helicopter or fly a Cessna 172 through the real streets of Tel Aviv, Ramat Gan, Petah Tikva, Rishon LeZion, Herzliya and their neighbours.

It began as a fork of two open-source projects, Slop New York by Mr.doob and Slop Cities by zz85, and became Gush Dan in 12 days. I led the product and made the decisions. Most of the code was written by an AI agent (Claude Code), under rules I set and checks it had to keep green: type check, 389 tests and the build before every commit.

## What is inside

- **Four segments, one world.** Each segment is built in full detail with lanes, traffic, people and colliders; the rest of the region streams in as tiles. At a segment's edge the game asks whether to load the next one.
- **Building heights from the cities.** OpenStreetMap has a height for only 4 to 16% of buildings here. The rest come from municipal GIS (Tel Aviv-Yafo, Petah Tikva, Herzliya, Ramat Gan, Bat Yam, the TAMA 70 metro corridor) and from neighbours. Every source is credited.
- **Streets that fit the city.** Street lines are centred between the houses and narrowed where houses stand close. Lanes follow the map, crosswalks and stop lines appear only at real junctions, and the Ayalon flyovers are drivable, with cuts under decks that are too low.
- **A living city.** Traffic at each road's speed limit, lights at 593 junctions in Tel Aviv, buses with Hebrew destination signs that stop at their stops, address plates in Hebrew, shop signs, car parks and street lamps at night.
- **Measured changes.** Every change to the road network is compared before and after: a fingerprint of the network and a point-by-point check every 5 m.
- **Fast enough.** The road network builds in about 1 second instead of 8 to 13, and Tel Aviv loads in about 5 seconds instead of 20. Walking, driving and the helicopter run at 120 FPS on a 120 Hz screen.
- **Landing and About on my design system.** The pages outside the game use Bereg DS.

Map data © OpenStreetMap contributors (ODbL).
