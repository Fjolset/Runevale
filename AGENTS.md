# Runevale development guide

Read [docs/Runevale-GDD.md](docs/Runevale-GDD.md) before changing rules. Treat the Markdown as the editable design source. The imported baseline lives in legacy.html. Keep the two save formats separate.

## Product invariants for the redesign

- English interface, fully turn-based play, one town and a prominent Battle button. Never require map or zone selection.
- A fresh hero owns nothing, including spells. Punch and Rally are intrinsic. First victory pays enough for a permanent purchase. Spells must be bought in town.
- Equipped items visibly change the hero. Award progress once per resolved action. Preserve guest play and old saves.
- Counts in the roadmap are targets. Never inflate counts with stat rolls or recolors.

## Next change

Extend the playable Empty Hands milestone toward M2. Preserve the town-first loop and add coverage to tests/combat.cjs before expanding rule combinations.

## Verification

Run node tests/combat.cjs and serve the game with python3 -m http.server 8000 from the root. Check town, Battle, an action, return, gear and reload at phone and desktop sizes. Add automated scenarios from section 22 alongside the implementation. State what was tested and what remains. Keep credentials, personal saves and deployment secrets out of Git. The hosted prototype has a separate release process.
