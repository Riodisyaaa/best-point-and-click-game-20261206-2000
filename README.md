# Mira & the Lantern of Tides

[![Bounty](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)
[![Rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/Riodisyaaa/best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard)
[![Reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/Riodisyaaa/best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000)

A complete, original point and click adventure that plays offline in a desktop
browser. No build step, no network requests — every script, picture and sound
is a file under `game/` or drawn live on the canvas.

## The story

Mira, apprentice keeper of the tide-lighthouse on Gull Rock, wakes to find
the great lamp dark on the night the fishing fleet comes home. Before the tide
turns she must wake the light again — and the lighthouse does not give up its
key to just anyone.

## How to play

- **Click the ground** — Mira walks there.
- **Click a glowing spot** — Mira walks over and uses it. Hovering a spot
  names it; holding an item in her hand changes the cursor to say what the
  item will do there.
- **Click an item in the inventory strip** to pick it up, then click a spot
  to use it there. Click again to put it down.
- **Keyboard:** Tab cycles the spots, Enter uses the focused one, arrow keys
  nudge Mira along the path, Esc closes the talk or puts an item down.

## The puzzles (story first, no combining everything with everything)

1. **The tide pool** hides Bram's lost silver lure. Give it back and Bram —
   who remembers what you did — hands over the brass key to the lighthouse door.
2. **The lamp room** holds the great lamp, cold and dry. The oil can on the
   shelf feeds it; the drawer hides a box of matches. Oil first, then flame.
3. **The crank** raises the lamp to the lens. The round window shows the
   fleet's lanterns, waiting.

Light the lamp and step outside: the beams sweep the sea, the fleet finds its
way home, and Bram has one last thing to say.

## The game

- `game/index.html` — the page shell; `game/style.css` — the page chrome.
- `game/src/config.js` — constants, palette, items, every line of dialogue.
- `game/src/art.js` — the painted backgrounds: dusk sky, sea, lighthouse, lamp room.
- `game/src/characters.js` — Mira, Bram and the gull, drawn as flat painted figures.
- `game/src/dialogue.js` — the dialogue panel and its word-wrap.
- `game/src/inventory.js` — the inventory strip and its painted item icons.
- `game/src/puzzles.js` — the story's memory: Bram's greetings, the use rules, the effects.
- `game/src/scenes.js` — the two scenes, their hotspots and the hover glow.
- `game/src/input.js` — mouse and keyboard: hover labels, walk-to-use, Tab cycling.
- `game/src/audio.js` — footsteps, chimes and the lamp's swell, synthesised live.
- `game/src/main.js` — the loop, Mira's walk, and what a click means.

## Play it

Serve `game/` with any static server and open `index.html`, for example:

```sh
cd game && python3 -m http.server 8080
```

Then open <http://localhost:8080/> in desktop Chrome.

## Hand in

`main.ts` (Node 22, standard library only) copies `game/` and `screenshots/`
into `/output` and writes `/output/dossier.json` with the vendored
`vendor/makefun-game.ts`:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

Entry for the [best point and click game bounty](https://make.fun/bounty/best-point-and-click-game-20261206-2000).
