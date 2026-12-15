[![make.fun bounty](https://make.fun/badge/best-spot-the-difference-game-20261215-0400.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![rank](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/ashu22336651/twin-postcards/rank.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)
[![reward](https://make.fun/badge/best-spot-the-difference-game-20261215-0400/ashu22336651/twin-postcards/reward.svg)](https://make.fun/bounty/best-spot-the-difference-game-20261215-0400)

# Twin Postcards

A complete, original, offline spot-the-difference game for desktop browsers.
Compare two illustrated postcards, ring every hidden change, build combos,
spend hints wisely and finish four scenes: Harbor Dawn, The Glass
Conservatory, Lantern Night Market and Alpine Observatory.

## Features

- Four hand-built procedural SVG scenes with 7–10 differences each
- Click either postcard; found changes are marked on both twins
- Remaining counter, progress dots, score, combo, timer, par time and misses
- Three hints per scene, restart, scene map, campaign score and star ratings
- Keyboard aiming with arrow keys and Enter, plus H/R/M shortcuts
- Synthesized sound effects with a mute control; no audio files
- No network requests, libraries, fonts or external assets

## Run it

```sh
node serve.ts
```

Then open the local address printed in the terminal. The game itself is the
static `game/` directory and also plays from any static file server.

## Hand-in build

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `game/` and `screenshots/` to the output directory and
writes `dossier.json` with the vendored make.fun library in
`vendor/makefun-game.ts`, copied unchanged from the competition kit.

## License

MIT. See `LICENSE`.
