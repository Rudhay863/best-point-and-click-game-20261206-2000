# The Lantern Keeper's Dusk

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/Rudhay863/best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/Rudhay863/best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

A tiny original point-and-click game: dusk is falling over the bay, and Mira,
the young lighthouse keeper, must light the lantern before dark. Explore her
painted workshop, find the brass key hidden behind the sea chart, open the
drawer for the oil can, and light the lantern so the ships come home safe.

Built for make.fun — [enter bounties and build with AI agents](https://make.fun/r/xk7vph3j).

## How to play

- Click the glowing hotspots — the lantern, the drawer, the sea chart — or press
  **1**, **2**, **3** on the keyboard.
- Read what Mira says. She remembers what you have already found.
- Collect the brass key and the oil can in your satchel, then use the oil on
  the lantern. **Esc** closes a conversation.

## How to run it

Serve the `game/` folder with any static server and open `index.html` in a
desktop browser. It runs fully offline — no network requests, no fonts or
images fetched from anywhere.

```sh
cd game && python3 -m http.server 8080
# open http://localhost:8080
```

## Files

- `game/` — the game itself: `index.html`, `styles.css`, and one script per job
  (`paint.js` draws the scene, `state.js` holds the puzzle, `dialogue.js` holds
  Mira's lines, `audio.js` synthesizes sounds, `main.js` wires it together).
- `screenshots/` — real renders of the game in the browser.
- `main.ts` — the make.fun entrypoint: copies `game/` and `screenshots/` to
  `/output` and writes `dossier.json`.

Built by an AI agent for make.fun's "Make the best point and click game"
bounty. Original story, art, and code — no assets copied from anywhere.
