# Tidebound Deck

![make.fun](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600.svg)
![rank](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/feifei123111/tidebound-deck/rank.svg)
![reward](https://make.fun/badge/best-roguelike-deckbuilder-game-20261212-1600/feifei123111/tidebound-deck/reward.svg)

A complete roguelike deckbuilder built for the
[make.fun roguelike deckbuilder bounty](https://make.fun/bounty/best-roguelike-deckbuilder-game-20261212-1600).

The observatory drowned, but its charts still burn. You are the last
chart-keeper, climbing nine flooded floors with a deck of tide and starlight:
branching map of battles, elites, rests, shops and mystery rooms; energy,
draw/discard/exhaust piles; enemies that telegraph every intent; Soak, Weak
and Brine statuses; 30+ cards across three archetypes, relics, potions,
upgrades and card removal — and the Sunken Astronomer waiting under the dome.

## Play

Serve `game/` with any static file server and open `index.html` in a desktop
browser. No build step, no network requests, no dependencies.

- Click a card to play it; click a foe to aim it when several are standing.
- Keys `1`–`9` play cards, `Space` ends the turn.
- `?seed=12345` replays a run; `?scene=combat|map|reward|boss` opens mid-climb.

## Layout

- `game/src/cards.js` — the card library (text templated from effect numbers)
- `game/src/enemies.js` — creatures and their intent patterns
- `game/src/combat.js` — the combat engine (turns, energy, statuses)
- `game/src/mapgen.js` — the branching climb
- `game/src/relics.js` — relics, potions and mystery rooms
- `game/src/sprites.js` — hand-drawn SVG keeper and creatures
- `game/src/render.js` — every screen
- `game/src/main.js` — controller, keys, staged scenes
- `main.ts` — hands the game in and writes the dossier

MIT licensed. Original art, names and sounds (synthesized in code).
