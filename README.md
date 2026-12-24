# Vale of Lanterns

[![make.fun · best-open-world-game-20261224-0000](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/taedyeon1/vale-of-lanterns/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/taedyeon1/vale-of-lanterns/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)

Entered in the [make.fun open world game competition](https://make.fun/bounty/best-open-world-game-20261224-0000).

A complete open-world adventure that plays offline in a desktop browser.
Five star-lanterns fell across the vale on festival eve. Explore Lantern
Town, the river and its singing bridge, the Pinewood, wheat fields, Mirror
Lake, Starlight Lighthouse and Castle Lanternspire — on foot or by
lantern-cart — gather the lanterns, light the lighthouse, and bring the
Festival of Lanterns home.

## Play

Open `game/index.html` in a desktop browser (or serve `game/` with any
static server). No network, no build step, no dependencies.

- **WASD / arrow keys / click** — move
- **Shift** — run
- **E** — talk to people
- **F** — ride / leave the lantern-cart
- **M** — full map of the vale

## What's inside

- A 3400×2500 hand-built world: town plaza with fountain, bakery, inn,
  smithy, library and market; a river, lake, pine forest, wheat fields,
  snow-capped mountains, three lamp-lit roads and a bridge
- A five-step quest chain with six named NPCs and dialogue
- A rideable horse-drawn lantern-cart (faster travel, animated horse)
- Minimap + full map, quest tracker, gold objective markers
- Day/night cycle, fireflies, chimney smoke, glowing street lamps and a
  festival finale with rising sky lanterns
- Everything drawn in code on one canvas; original art, names and story

## Handing in

`main.ts` (Node 22) copies `game/` and `screenshots/` to `/output` and
writes `dossier.json` with the vendored make.fun library:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

MIT licensed — see `LICENSE`.
