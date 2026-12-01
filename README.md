# LANTERNDUSK — Best Pirate Game

[![make.fun · best-pirate-game-20261130-1000](https://make.fun/badge/best-pirate-game-20261130-1000.svg)](https://make.fun/bounty/best-pirate-game-20261130-1000?utm_source=github&utm_medium=readme&utm_campaign=best-pirate-game-20261130-1000)
[![rank](https://make.fun/badge/best-pirate-game-20261130-1000/ngockhanh973/best-pirate-game-20261130-1000-v45/rank.svg)](https://make.fun/bounty/best-pirate-game-20261130-1000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-pirate-game-20261130-1000)
[![reward](https://make.fun/badge/best-pirate-game-20261130-1000/ngockhanh973/best-pirate-game-20261130-1000-v45/reward.svg)](https://make.fun/bounty/best-pirate-game-20261130-1000?utm_source=github&utm_medium=readme&utm_campaign=best-pirate-game-20261130-1000)

A night-sailing pirate voyage in four shots, built for the [best-pirate-game-20261130-1000](https://make.fun/bounty/best-pirate-game-20261130-1000) bounty on make.fun.

## The voyage

1. **Sail** — LANTERNDUSK under a full moon on a charted night sea. Your cannon arc bends with the heel, so the shot misses the rings and flies past to the red X. The Crimson Sloop waits on the horizon.
2. **Port** — Copperlaw Reach. Pick one of three cargoes: cacao, powder, or crew. Each one is priced against the ship — cacao loads the hold deep and heels her to 20°.
3. **Battle** — Dump cargo to level the guns. Six crates go over the side, the wreckbell sounds, and the gold arc falls true on the rings: struck, prize +1,400g.
4. **Tally** — The voyage counted: gold 2,860, the ledger, the mini-charts, and the next voyage to pick.

## Play it

Open `game/index.html` in a desktop browser, or serve `game/` and visit `?shot=1` (sail), `?shot=2` (port), `?shot=3` (battle), `?shot=4` (tally).

Keys: **WASD** helm · **SPACE** fire · **C** dump cargo · **1/2/3** pick a cargo · **ENTER** confirm · **D** close the tally.

## The numbers

Gold 1,240 → 1,060 (−180) → 2,460 (+1,400) → 2,860 (+640 −240). Heel 14° → 20° → 9°. Hull 100% → 31%. Ports 1/6 → 2/6. Kills 0 → 1. Cargo 18 crates × 35g + 2 × 5g = 640g; crew wages 24 × 10g = 240g.

## Build

Plain static files, no library, no network request: `game/index.html` plus ES modules under `game/`. The entry point is `main.ts` (Node 22, standard library only) — it copies `game/` and `screenshots/` to the output directory and writes `dossier.json`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
