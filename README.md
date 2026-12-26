# Vale of Lanterns III — The Night the Star Fell

[![make.fun competition](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)
[![make.fun rank](https://make.fun/badge/best-open-world-game-20261224-0000/taedyeon1/vale-of-lanterns/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)
[![make.fun reward](https://make.fun/badge/best-open-world-game-20261224-0000/taedyeon1/vale-of-lanterns/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000)

An original open-world browser game built for the
[make.fun best open world game bounty](https://make.fun/bounty/best-open-world-game-20261224-0000).

On the night of the Lantern Festival, the valley's guiding star fell from the
sky and its light scattered as shards across the vale. You are the new
lantern-keeper's apprentice. Cross a living valley — Lantern Town, the
Whisperwood, the river bridge, wheat fields, a lake lighthouse and the old
castle — talk to its people, fight the Gloom slimes that feed on fallen light,
relight the three wayshrines, face the Gloom Warden, and bring the star home
in time for the festival.

## Play

Open `game/index.html` in a desktop browser, or serve the folder:

```sh
python3 -m http.server -d game 8080
# then open http://localhost:8080
```

No network, no build step, no dependencies: the whole game is one HTML file
with synthesized WebAudio sound.

## Controls

- **WASD / Arrow keys** — move (smooth acceleration, click-to-move also works)
- **Shift** — sprint (uses stamina) · **Space / J / mouse click on a foe** — 3-hit combo (3rd = finisher)
- **K** — block / perfect parry (staggers Gloom) · **L** — dodge-roll with i-frames
- **E** — talk / interact · **1 / 2** — dialogue choices
- **F** — mount or leave your horse · **M** — world map · **Tab** — journal & achievements
- **N** — mute · touch devices get a virtual joystick and buttons

## What is inside

- A 3800×2700 open world: town with plaza fountain and market, forest, river
  and bridge, lake and lighthouse, wheat fields, snow peaks and a castle.
- A 7-step main story with a beginning, a twist and a festival ending, plus
  side quests (the blacksmith's ember ore, a child's lost cat).
- 10 named NPCs whose dialogue changes with your progress, with typewriter
  text and branching choices with lasting effects: Mira's oath (mercy/resolve), Bram's blade path, and Sora's Warden plan (guard/dodge) change buffs, finisher damage and the ending lines.
- Combat with enemy patrol/chase AI, telegraphed lunges, 3-hit combos, block/perfect-parry, dodge-roll i-frames, hit-stop, crit floaters, knockback, drops and a boss; a reactive camera frames the nearest foe and zooms in combat; stamina, sprinting, i-frames and a rideable horse.
- Day/night cycle that strengthens the Gloom at night and moves townsfolk,
  collectible star lanterns and coins you can spend, hidden chests,
  achievements, a minimap, a full map, and localStorage save/continue.

## Hand-in

`main.ts` (Node 22, standard library only) validates the entry, copies
`game/` and `screenshots/` to `/output` (or `MAKEFUN_OUTPUT_DIR`) and writes
`dossier.json` with `buildDossier` from the kit's `vendor/makefun-game.ts`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

MIT licensed; see `LICENSE`.
