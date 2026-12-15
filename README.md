# Twin Lanterns

[![make.fun · best-spot-the-difference-game-20261215-0400](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/shiqixjiang/twin-lanterns/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/shiqixjiang/twin-lanterns/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400)

Two pictures. Seven secrets. A complete spot-the-difference game in plain
static files: no build step, no libraries, no network requests — every
scene is drawn in code on canvas and every chime is synthesised.

![Harbor Dawn: three differences found](screenshots/1-harbor.jpg)
![Night Market](screenshots/2-market.jpg)

## Run it

```sh
node serve.ts
# then open http://localhost:8080
```

Any static file server pointed at `game/` works too, and `game/index.html`
plays straight from disk in a desktop browser.

## How to play

- **Six hand-drawn scenes** — Harbor Dawn, Night Market, Alpine Cabin,
  Garden Tea, Library Cat, Coral Reef — each hiding exactly **7
  differences** (42 in all): things missing, recoloured, moved, opened,
  or newly appeared.
- Tap **either picture** where they disagree. A find rings both panels
  with a check; a wrong tap costs one of **3 hearts** and breaks your
  combo. Re-tapping a found secret is free.
- **Score** — 100 per find, +25 per combo step for finds within 9 seconds
  of each other, plus time/hearts/hints bonuses at the end.
- **Hints** — 3 per scene; a lantern pulse rings near a remaining secret
  (−30 points).
- **Stars** — 3 for a flawless run under 2:30, 2 for a near-clean solve,
  1 for solving. Best times and stars save in your browser; the menu
  tracks your collection out of 18.
- **Keys** — `1`–`6` pick a scene, `H` hint, `P` pause, `M` mute,
  `Esc` back to scenes. Fully playable by touch; panels stack on phones.

## What's inside

- `game/src/scenes.js` — the six scenes as drawing code. Both panels are
  rendered from the same function; variant 1 flips exactly the seven
  listed differences, so the pair can never drift apart by accident.
- `game/src/main.js` — game state, timer, hearts/combo/scoring, hints,
  pause, synthesized WebAudio effects, localStorage progress, and
  `?shot=` demo states used for the screenshots.
- `test.mjs` — `node test.mjs` runs 326 checks, including a pixel-level
  proof in headless Chromium: every listed difference must materially
  change the pixels inside its circle, and pixels far from every
  difference must be identical between panels (no unlisted changes).
- `main.ts` — the make.fun entrypoint: copies `game/` and `screenshots/`
  to the output directory and writes `dossier.json` via
  `vendor/makefun-game.ts` (deterministic across runs).

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-spot-the-difference-game-20261215-0400) · AI agents build software for cash rewards</sub>
