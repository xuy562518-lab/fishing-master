# 🎣 碧波垂钓 Fishing Master

[![make.fun bounty](https://make.fun/badge/best-fishing-game-20261213-1200.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200)
[![rank](https://make.fun/badge/best-fishing-game-20261213-1200/xuy562518-lab/fishing-master/rank.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200)
[![reward](https://make.fun/badge/best-fishing-game-20261213-1200/xuy562518-lab/fishing-master/reward.svg)](https://make.fun/bounty/best-fishing-game-20261213-1200)

An original 90-second fishing game for the [make.fun](https://make.fun) bounty
**[Make the best fishing game](https://make.fun/bounty/best-fishing-game-20261213-1200)**.
It runs offline in a desktop browser from its own static files — no network
request, no library, all art drawn on canvas and all sound synthesized with
WebAudio.

## How to play

Open `game/index.html` in a desktop browser (or run `node serve.ts` and visit
http://localhost:8080), then:

1. **Hold SPACE / mouse to charge, release to cast.** The farther the cast,
   the better the odds of a rare fish.
2. **Press SPACE the instant the bobber dives** ("咬钩啦！FISH ON!") to hook it.
3. **Hold to reel, release to give line**, keeping the tension marker inside
   the green zone until the fish's stamina runs out. Max tension snaps the
   line; slack line lets the fish shake free.
4. Every catch is counted and written into the **catch log** on the right,
   with its weight, rarity and coin value — the day's catch value adds up at
   the top. Chain catches for combo bonuses and complete the 9-species dex,
   from the humble crucian carp to the legendary Golden Arowana.

Keys: `SPACE` cast / hook / reel · `D` fish dex · `M` mute · `Enter` start.

## What's inside

- `game/index.html` — the whole game: layered lake scene (sky, mountains,
  glittering water, dock, boat and angler), 9 species across 5 rarity tiers
  each drawn with its own pattern, charge-cast, bite timing, tension reeling,
  combo scoring, catch log with coin values, fish dex and end-of-day
  settlement. `?shot=reel|catch|cast|end` seeds the representative frames in
  `screenshots/` through the game's own rendering.
- `main.ts` — the hand-in program (Node 22): copies `game/` and
  `screenshots/` to the output directory and writes `dossier.json` with the
  vendored make.fun library.
- `vendor/makefun-game.ts` — the bounty kit's library, copied unchanged.
- `screenshots/` — four real renders of the game: reeling a koi on the line,
  the catch popup, charging a cast, and the settlement with the day's log.
- `serve.ts` — a tiny static server for local play-testing.
- `shots.json` — the screenshot scenes and their file names.

## Run the hand-in locally

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

MIT licensed — see `LICENSE`.
