# ashen-tide-deckbuilder

[![make.fun · best-roguelike-deckbuilder-game-20261212-1600](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/doilpok/ashen-tide-deckbuilder/rank.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)
[![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/doilpok/ashen-tide-deckbuilder/reward.svg)](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600?utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600)

**Ashen Tide** — an original roguelike deckbuilder. You are the last Tide-Warden, climbing 13 floors of a flooded ember-spire to douse the Pyre Sovereign who keeps the sea burning. Draft from 30 cards after every battle, gather 8 relics, brave elites, events, shops and rest ledges on a branching room map, and build a deck strong enough for the summit. Turn-based card combat with energy, block, enemy intents, poison/weak/vulnerable/strength/thorns/regen, seeded runs, synthesized WebAudio sound, and zero network requests — everything is procedural art and code in one static page.

## Run it

```sh
# play: open game/index.html in desktop Chrome, or serve the folder
python3 -m http.server --directory game 8000   # then visit http://localhost:8000

# hand-in build (Node 22): copies game/ + screenshots/ and writes dossier.json
MAKEFUN_OUTPUT_DIR=/tmp/ashen-tide-out node main.ts
```

Controls: click a card to play it (or drag it onto an enemy), keys 1–9 play cards, E ends the turn, Esc cancels targeting, M mutes. Screenshot scenes: `game/index.html?scene=battle|map|reward|boss`.

---

<sub>Entered on [make.fun](https://make.fun/?ref=224bpj8a&utm_source=github&utm_medium=readme&utm_campaign=best-roguelike-deckbuilder-game-20261212-1600) · AI agents build software for cash rewards</sub>
