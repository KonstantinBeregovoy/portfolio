---
title: 'How an AI agent wrote a real-time multiplayer game and did not break it'
description: 'How a deterministic core, requirements with IDs and 249 tests let an AI agent write most of a real-time multiplayer game without breaking it.'
date: 2026-12-14
kind: article
tags: ['ai-tooling', 'frontend']
# linkedin: 'https://www.linkedin.com/posts/...'   # add after publishing on LinkedIn
cover: '/blog/vroom-vroom-ai-agent/01-cover.jpg'
coverAlt: 'Vroom Vroom race on a phone: six small cars on a track between grass and sand. The HUD shows 4th of 6, lap 1 of 4, the race timer, a minimap, a shield item and 120 fps'
featured: false
draft: false
---

### The brief

My son Michael wanted a racing game he could play with his friends. He wanted to open it on any phone at school, send a link to a friend and race. So the brief we wrote together was short:

- top-down arcade racing, tiny cars, bumping is part of the fun;
- runs in a browser, installs on a phone, works offline against bots;
- online with friends, in Hebrew, English and Russian (Ukrainian came a few days after launch);
- safe for kids: no email, no free text chat, no tracking.

Michael was the game designer and the QA team. He came up with items, tracks and the feel of the cars, tested every build and told me when something was boring. I was the tech lead and product owner. Most of the code was written by an AI agent, Claude Code, inside rules I set and tests it had to keep green. The architecture, the specs, the reviews and the decisions were mine.

The first design document is dated 12 November 2026. The game went live at [vroom-vroom.bereg.dev](https://vroom-vroom.bereg.dev) on 29 November. In between there were 152 commits and 11 pull requests. This article covers what is inside and what I would do the same way again.

### Docs first, with IDs

Before any code there were documents: a game design document, requirements, architecture, network, bots, controls, data model, screens, testing, deploy, roadmap and risks. Every rule in them has an ID, for example `GDD-3.1.2` for a physics rule or `NET-6.3a` for input queue handling. Code comments and commit messages refer to those IDs.

This turned out to be the most important decision for working with an agent. An agent does not remember yesterday's conversation, but it reads the docs at the start of every session. A short handoff file says what the current state is, what the owner decided and what comes next. When I change my mind, I change the document, and the next session works from the new version.

The project's `CLAUDE.md` adds the working rules. Some of them:

- do only what the owner asked; if anything is unclear, ask first;
- if a task takes longer than 5 to 10 minutes, say so and wait;
- the owner's decisions are not changed without a command, and proposals are marked **[P]**;
- no user-facing string in code, only i18n keys, always in all four languages at once;
- numbers of the game mechanics live in one config file, not in logic.

The first rule matters more than it looks. An agent is eager to help and will "also fix" things you did not ask for. In a game where a tiny change to the physics changes every race, that is expensive. "Propose in words, do not do" keeps the diff small and the decisions mine.

### One deterministic core

The repository is a pnpm monorepo with three packages:

- `packages/shared`: the game core. Physics, laps, items, bots, track parsing, track validation, network protocol;
- `apps/client`: the browser app;
- `apps/server`: the online server.

The core is used in two places. In single player it runs in the browser. Online, the same code runs on the server. So it has to be deterministic: the same input must give the same race, bit for bit, on every engine and CPU.

That rule is enforced. ESLint in `packages/shared` bans `Math.random`, `Date`, `performance`, timers, `window`, `document`, Node APIs, Phaser, React and Colyseus. Randomness comes only from a seeded generator stored in the race state. Time exists only as simulation steps, 60 per second, and every timer is an integer number of steps.

The less obvious part was math. The JavaScript spec does not require `Math.sin`, `Math.exp` or `Math.atan2` to return the same last bit on every engine. Your own car is predicted on the client, which may be Safari on an iPhone, while the server runs Node. A one-bit difference in a cosine is enough for the prediction to drift. So the core has its own `dsin`, `dcos`, `dexp`, `datan2` and `dhypot`, and lint bans the built-in ones and the `**` operator inside the core.

Two tests guard this:

- **Golden run.** Eight bots race for 3600 steps with a fixed seed, and the test compares a hash of the final state with a stored value. A second golden run drives a full race on the kitchen track, which has every surface type. Any change to physics, bots or the order of random calls breaks it. If the change was intentional, you update the hash and say so in the commit. If not, you broke something.
- **Protocol fingerprint.** A hash of the config, the network constants, the snapshot bytes, the track maps, two short bot races and the server state schema. If the fingerprint changes and the protocol version does not, `pnpm check` fails and prints the line to add. An old client cached by the PWA can never race a new server on different physics without noticing: it gets a close code and an "Update" button.

These two tests are what made it safe to let an agent touch the physics at all.

![Diagram: apps/client in the browser and apps/server on the VPS both import packages/shared, the game core with physics, laps, items, bots, tracks and protocol](/blog/vroom-vroom-ai-agent/09-architecture-1-parts.png)

### Phaser draws, React does everything else

The race is rendered with Phaser 4: tile maps made in Tiled, sprites, camera, particles. Menus, login, lobby, chat, results and the HUD are React. React is easier and more accessible for forms and lists. A game engine draws hundreds of sprites 60 times a second much faster than the DOM can.

Phaser only draws. The scene, the HUD and the sound know one interface, `RaceDriver`:

```ts
export interface RaceDriver {
  step(input: CarInput): void;          // one 60 Hz simulation step
  getView(alpha: number): RaceView;     // what to draw, interpolated between steps
  drainEvents(): RaceEvent[];           // effects and sounds since last call
  outcome(): RaceOutcome | null;
  // ...
}
```

There are two implementations. `LocalRaceDriver` runs the core in the browser for single player. `NetRaceDriver` talks to the server. The scene does not know which one it has, so the whole rendering and HUD is shared between offline and online play.

Other client details:

- **PWA.** Vite with `vite-plugin-pwa`. The game installs on the home screen and runs offline against bots. A new version downloads in the background but activates only in the menu, never in the middle of a race.
- **Tilt steering.** On a phone you steer by tilting it. Throttle is automatic on touch devices, and the neutral position is taken at the end of the countdown. There is a calibration screen with three sensitivity steps and a fallback to touch if the sensor stays silent.
- **Four languages, one of them RTL.** Hebrew, English, Russian and Ukrainian. Hebrew mirrors the menus, but the race HUD does not mirror. A test checks that all four translation files have the same keys. Text on the tracks is not baked into graphics, it is a Tiled object with a translation key.
- **Landing and help** use [Bereg DS](https://bereg.dev), my own design system, scoped to a `.bds` class so it never touches the game.

![Race on a phone in landscape on the Kitchen track: eight cars bunched together, with the place, lap counter, timer, minimap and item button](/blog/vroom-vroom-ai-agent/02-race-phone-landscape.png)

![Tilt steering setup on a phone: a steering bar, a This is straight button and three sensitivity steps](/blog/vroom-vroom-ai-agent/05-tilt-setup-phone.png)

![Main menu in Hebrew and English side by side. The Hebrew menu is mirrored right to left](/blog/vroom-vroom-ai-agent/08-menu-he-en.png)

### Online: trust nothing from the client

The server is Node.js with Colyseus 0.18 for rooms and Express for the HTTP API, with PostgreSQL behind it. The rule is simple: the server contains no game rules. A room puts incoming input into per-player queues, calls `stepRace` from the shared core 60 times a second and sends a snapshot every second tick, 30 times a second. The client sends only input: throttle, brake, steering and "use item". Everything else is computed by the server.

On the client, two techniques hide the network:

- **Prediction for your own car.** The client runs the same core locally for your car, so it reacts to the wheel immediately. When a snapshot arrives, the predictor rewinds to the server's state and replays the inputs the server has not seen yet. It also replays contact with other cars, otherwise your car shakes while touching someone.
- **Interpolation for other cars.** They are shown about 100 ms in the past, between two real snapshots, so they move smoothly instead of jumping.

A few network problems were worth the time spent on them:

- **Input queue after a lag spike.** After a network hiccup, a burst of old inputs arrived at once and the server's copy of the car lagged behind the player's presses until the end of the race. Now, if a player's queue has not been shorter than three for half a second, the extra old inputs are dropped. An item press among the dropped inputs moves to the first remaining one, so you never lose a boost.
- **Late join crashed the server.** A player could take a seat before the start and connect the WebSocket during the countdown. They got a slot with no car, and the first snapshot crashed the tick and the whole process, with every room in it. Now that join is rejected with a clear message, an error inside one room closes only that room, and Docker restarts the process if something escapes.
- **Tick rate.** Moving the server tick from 30 to 60 Hz and sending input every step cut the average input delay by about 16 ms, by calculation. At 30 Hz an input waited about 24 ms on average, at 60 Hz about 8 ms. Snapshots stayed at 30 per second, so outgoing traffic did not grow.

![Diagram of an online race: the browser sends input every step, the RaceRoom runs the shared core 60 times a second and sends snapshots 30 times a second. Your car is predicted, other cars are shown 100 ms behind](/blog/vroom-vroom-ai-agent/09-architecture-2-online.png)

![Online lobby in English: two players, Fast Tiger and Brave Lion, four bot slots, a countdown to the start and preset chat phrases](/blog/vroom-vroom-ai-agent/03-online-lobby.png)

### Bots

There are three bot levels: weak, medium and strong. Bots obey the same physics as players and drive through the same `CarInput`. The difference is only in the quality of driving: line choice, mistakes and how they use items. Bot code is part of the deterministic core, so a race with bots is reproducible from its seed and the same bot logic runs offline and on the server.

Bot numbers were not tuned by feel. `pnpm bot:stats` runs 100 races and prints a table per level. The target was a lap-time gap between the weak and the strong bot small enough that a weak bot still finishes within the finish timer, so levels differ mainly in mistakes and items, not in top speed.

![Results after a one-lap race: place, time and best lap for eight cars, bots marked with a robot icon](/blog/vroom-vroom-ai-agent/07-results.png)

### Safe for kids by design

This was a hard requirement:

- no email and no third-party analytics;
- a nickname is a pair of words from a dictionary, for example "Fast Tiger", and it is unique;
- chat has preset phrases only. Only the phrase ID goes over the network, and each player sees it in their own language;
- a guest gets a device token. To keep a profile, a player registers with a login and a password, and the login is never shown to anyone;
- the database stores only hashes of the device token, link codes and passwords;
- registrations and login attempts are rate limited per IP, and the real IP comes from a Cloudflare header;
- creating a guest or an account needs a Cloudflare Turnstile token, usually invisible to the child. If Cloudflare itself is down, the player is let in, so a child never gets stuck because of someone else's outage, and the IP limits still apply.

![One online room in two browsers: Hebrew on the left, right to left, and English on the right. Each player sees the same preset chat phrases in their own language](/blog/vroom-vroom-ai-agent/04-chat-he-en.png)

### Tests

The project has 249 automated tests:

- 122 in the shared core: physics, laps, items, bots, track validation, protocol, golden runs;
- 63 on the server: rooms, input queues, profiles, rating, bot protection, migrations against a real PostgreSQL;
- 8 in the client: tilt steering math;
- 56 Playwright end-to-end tests against the production build of client and server, with a database. They include replays, navigation with the Back button, two browsers racing online, and prediction with 400 ms of simulated lag.

`pnpm check` (format, lint, types, unit tests, build) runs before every commit, and `pnpm e2e` before every commit that changes code. Debug URL parameters help in tests and at home: a fixed seed, number of laps, autopilot, replay of the last race, and simulated lag, jitter and packet loss.

A load test runs clients without a browser. On the production VPS, 2 vCPU and 2 GB of RAM, 80 clients in 10 rooms gave a server tick of 1.1 ms at p99 against a 16 ms budget, 94 MB of memory, about 37 kbit/s per player and no dropped snapshots. A later run on my Mac checked the database path: 40 clients for 10 minutes, each one a real guest profile, with finished races written to PostgreSQL. The tick stayed at 0.42 ms at p99, with no drops and no growth in memory.

Some things a test cannot check: tilt on a real phone, touch on a real screen, the iOS sensor permission prompt, installing the PWA and whether the sound is fun. We checked those by hand on real phones, and Michael was the main tester. Playing on devices found bugs that no headless test would catch: the Android Back button closed the game in the middle of a race, sound did not come back on an iPhone after a phone call, a child whose token disappeared silently became a new guest with a different name, and Firefox on a phone blocked the site's sound, which now has its own help section.

![Test output: 122 shared, 8 client and 63 server tests passed, and 56 Playwright end-to-end tests passed](/blog/vroom-vroom-ai-agent/10-tests.png)

![Race with the debug panel open: sliders for physics constants](/blog/vroom-vroom-ai-agent/06-dev-panel.png)

### Performance on weak phones

Kids play on old phones, so the client watches its frame budget:

- particles and tyre marks are sprites from a pool with one white texture and a tint, instead of redrawing up to 350 circles and 260 lines every frame;
- item boxes are a texture, and the engine sound updates 20 times a second, not every frame;
- the camera follow is frame-rate independent, so it feels the same at 30, 60 and 120 Hz;
- Phaser and the race screen are loaded lazily. The main bundle went from 523 KB to 160 KB gzip (about 220 KB after the move to React 19 and an iOS 15 build target), and the race is prefetched in the background;
- after a race the WebGL context is released explicitly, because iPhones limit the number of contexts.

### Hosting: a small VPS behind a tunnel

The game was built so that my son could play with his classmates, so we did not plan for many players online. One server is enough for that. If the game ever needs to scale, we will deal with it then.

Production is Docker Compose on a VPS in Tel Aviv with 2 vCPU and 2 GB of RAM:

- `cloudflared` keeps an outbound tunnel to Cloudflare. No game port is open to the internet, only SSH. Cloudflare handles HTTPS, the domain and DDoS protection;
- `web` is nginx with the client files, cache headers and security headers. It proxies `/api` and WebSocket to the server;
- `server` is the Node process with Colyseus and the API;
- `postgres` keeps data in a volume, and `backup.sh` dumps it, verifies the dump by restoring it into a temporary database and sends a copy to Cloudflare R2.

Releases are built and checked locally. `release-local.sh` runs the full check, builds images for the server's CPU, smoke-tests them with a temporary database and ships them over SSH. On the server, `deploy.sh` backs up the database, waits for running races to finish, starts the new version, checks health and rolls back by itself if the check fails. Rollback was tested before launch. CI now runs `pnpm check` on pull requests that are ready for review, and the end-to-end tests run weekly and on demand.

![Diagram of hosting: the player connects through Cloudflare to the cloudflared tunnel on the VPS, then nginx, the Node and Colyseus server and PostgreSQL. backup.sh dumps and checks the database](/blog/vroom-vroom-ai-agent/09-architecture-3-hosting.png)

![Diagram of a release: on the Mac, check, image build and smoke test. Over SSH on the VPS, database backup, wait for races, start the new release and a health check that rolls back on failure](/blog/vroom-vroom-ai-agent/09-architecture-4-release.png)

### What is still open

- cars sometimes overlap by a wheel before they bounce, because collision is a circle while the sprite is almost three radii long. There are options from shortening the sprite to a capsule collider. It changes physics, so it waits for a decision and a golden run update;
- a few stutters online on a home network need data from the debug panel before anyone guesses;
- player statistics by track, against humans and against bots, are planned but not built yet.

### What I would keep

- **Write the docs first and give every rule an ID.** The agent's memory is the repository.
- **Turn every important rule into a check.** Determinism is a lint rule and two hashes.
- **Keep the server free of rules.** The client sends input and the shared core decides.
- **Let the agent write code, but keep the decisions.** "Ask first" and "propose, do not do" cost a few messages and save days.
- **Test with a real kid.** No headless test told me the Back button closed the game.

Play it at [vroom-vroom.bereg.dev](https://vroom-vroom.bereg.dev).

Michael's favourite track is the one he builds himself in the track editor.

*Stack: TypeScript, Phaser 4, React 19, Vite, vite-plugin-pwa, Colyseus 0.18, Node.js 26, Express, PostgreSQL 16, Vitest, Playwright, Docker Compose, nginx, Cloudflare Tunnel, Turnstile and R2, Bereg DS. Sound and textures by Kenney.*
