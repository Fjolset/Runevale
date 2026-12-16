# Runevale · Empty Hands

[Play in your browser](https://runedal-magnus-rpg.flowyglint128.chatgpt.site/) · [Design document](docs/Runevale-GDD.md) · [Development](AGENTS.md)

Start with Punch and Brace. Choose Battle in town. Spend your first eight gold on a blade, vest or Spark. Buy gear and magic to widen the encounter pool. Use Hero to equip items and assign points, Journal to pin enemies, and Quests to collect bounties or enter the Tower.

## Development

Serve the root with `python3 -m http.server 8000` and open [localhost:8000](http://localhost:8000). Run `node tests/combat.cjs` with a modern Node release. No external dependencies.

- engine.js contains the seeded encounter director, catalog, progression and turn resolution.
- game.js contains shop and quest interactions, rendering and browser persistence.
- index.html loads both scripts. The main game uses town, field, hero and foes WebP assets.
- legacy.html opens the original prototype with its separate runevale1 save. The new game uses runevale2. Saves are local to a browser and origin.

## Scope

This playable milestone includes 16 encounters, 12 equipment designs, two consumables, six spells, five passive classes, three pets, eleven bounties, weapon and armor upgrades, a level 100 cap and an endless challenge. The design document describes the larger target. Story campaigns, talent trees, cloud saves and the expanded catalog remain future work.

GitHub and the public deployment are separate. Pushing a commit does not automatically publish it.
