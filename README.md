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

This playable milestone includes 48 encounters including twelve bosses, 24 equipment designs, 16 relics, two consumables, six spells, five classes with two talent branches each, seven pets, 33 bounties, weapon and armor upgrades, a level 100 cap and an endless challenge. The design document describes the larger target. Additional stories, deeper talent trees, cloud saves and the expanded catalog remain future work.

[GitHub Pages](https://fjolset.github.io/Runevale/) and the ChatGPT Sites mirror have separate deployments and local saves.

## Relic hunting

After a permanent purchase, choose Journal → Blueprints and select an eligible foe. Hunt with Battle favors that enemy in the town encounter pool while keeping recent opponents out of rotation. Each of these 16 foes has a 35% blueprint chance per victory, guaranteed on the third win. Visit Blacksmith → Relics to spend gold on a discovered design. One relic can be equipped at a time. Run `node tests/armory.cjs` to check shop and inventory behavior.

## The Three Seals and Training Hall

The book in town opens a seven-part chronicle. Speak to Bram after three wins. Preparing a story duel reserves the next town Battle. You can cancel it, retreat or try again. The three founding legends have story-specific defenses. Survive two breaths, dispel the mirror and break the crown. Complete the harder echoes for optional town lighting.

Choose Guild at level 5. All five licenses retain their existing 60g price in this release. With a class equipped each victory earns one mastery mark, or three for a boss. Every ten marks awards one talent point up to 30 per class. Each class has eight talents with five ranks and mutually exclusive final talents. Refund points for free in town. Each signature technique requires a separate purchase in Training Hall and can be used once per duel. Old saves start with zero mastery because previous victories were not recorded by class.

## Spellcraft and loadouts

Purchase each first spell at the Arcanist, select its card and open Spellcraft. Spend 25g after five successful casts for rank II and 75g after 20 casts to specialize. Each spell offers two mutually exclusive rank III paths. Switching costs 15g. Cast tracking begins with this update.

Hero → Loadouts holds four snapshots of your weapon, armor, shield, relic, class and pet. Equipping a snapshot in town uses the current item upgrades and talents. It never restores spent consumables or changes your attributes or spell paths.

## Bell Trials

After 25 wins and a permanent purchase, select Quests → Bell Trials to increase the difficulty of town battles. Embers stacks enemy damage until you Brace. Glass also halves armor and ignores block. Silence additionally seals healing and revival. Earn double, triple or quadruple battle gold, bonus XP and dust. Return to Normal at any time in town. Prepared story duels and Tower floors keep their own rules.

## New hunts

Journal → New hunts shows 16 additional opponents. They join the random Battle pool between 2 and 90 wins after a permanent purchase. Each opponent unlocks a specific design at 35% per victory, guaranteed on the third win. The Blacksmith sells eight new weapons and four shields. The Guild sells four new pets from level 10. Previously claimed bounty IDs are unchanged. The earlier 32-foe reward remains available as Veteran hunter.
