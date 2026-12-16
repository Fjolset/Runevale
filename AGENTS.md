# Runevale development guide

Read [docs/Runevale-GDD.md](docs/Runevale-GDD.md) before changing rules. Treat the Markdown as the editable design source. The root index.html and WebP files are the imported browser prototype. They intentionally predate the design.

## Product invariants for the redesign

- English interface, fully turn-based play, one town and a prominent Battle button. Never require map or zone selection.
- A fresh hero owns nothing, including spells. Punch and Brace are intrinsic. First victory pays enough for a permanent purchase. Spells must be bought in town.
- Equipped items visibly change the hero. Award progress once per resolved action. Preserve guest play and old saves.
- Counts in the roadmap are targets. Never inflate counts with stat rolls or recolors.

## Next change

Implement M1 from sections 2–6 and 21–22 in small reviewable commits. Keep imported saves isolated from new games. Establish seeded combat tests before expanding content. Separate data, combat rules, persistence and rendering incrementally. Avoid requiring external services for a local duel.

## Verification

Run the static prototype with python3 -m http.server 8000 from the root. Check town, Battle, an action, return, gear and reload at phone and desktop sizes. Add automated scenarios from section 22 alongside the implementation. State what was tested and what remains. Keep credentials, personal saves and deployment secrets out of Git. The hosted prototype has a separate release process.
