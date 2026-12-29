# frostline-curling-2026

[![make.fun](https://make.fun/badge/best-curling-game-20261228-2125.svg?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![rank](https://make.fun/badge/best-curling-game-20261228-2125/maclaw62/frostline-curling-2026/rank.svg?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)](https://make.fun/bounty/best-curling-game-20261228-2125/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)
[![reward](https://make.fun/badge/best-curling-game-20261228-2125/maclaw62/frostline-curling-2026/reward.svg?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)](https://make.fun/bounty/best-curling-game-20261228-2125?utm_source=github&utm_medium=readme&utm_campaign=best-curling-game-20261228-2125)

**Frostline Curling** — a complete curling game that runs in a single
self-contained HTML file. No network requests, no external assets: the ice,
the house, the stones, the brush trail and even the sound are all drawn and
synthesised in code (canvas + WebAudio).

You play Red against a Blue AI over **4 ends, 8 stones each per end**, with
proper hammer rules (the hammer team throws last; scoring hands the hammer
over, a blank end keeps it). The AI draws to the house when it is open and
goes for the takeout when your stone is counting.

## How to play

- **Mouse** — aim the shot; the dashed line predicts the curling path
- **Hold + release mouse** — charge the power meter and throw
- **Q / E** or **← / →** — set the curl (in-turn / out-turn spin)
- **Hold Space** (or mouse) while your stone slides — sweep: less friction,
  a gentle steer, and a visible brush trail on the ice
- **P** — pause · **R** — restart

Stone physics include friction, curl that bites harder as the stone slows,
elastic stone-on-stone collisions, hog-line and back-line removal, and
end scoring by closest-to-the-button counting.

## Run it

Build the make.fun dossier (Node 22):

```sh
node main.ts
```

This copies `game/` and `screenshots/` into `MAKEFUN_OUTPUT_DIR` (or
`/output`) and writes `dossier.json`.

Or just play: open `game/index.html` in any modern browser.

Demo scenes used for the screenshots (real renders of the game):

- `game/index.html?demo=1` — mid-game: End 3, hammer Red, 4–3, sweeping stone
- `game/index.html?demo=2` — aiming and charging a throw
- `game/index.html?demo=3` — end scoring screen

## Tech

- `game/index.html` — the whole game: inline CSS + JS, canvas 2D rendering,
  WebAudio-synthesised throw / collision / scoring sounds
- `main.ts` — Node 22 build script using `vendor/makefun-game.ts`

---

Built for [make.fun](https://make.fun/?ref=dtt524ry) · ref=dtt524ry
