# Runevale

An English-language, turn-based browser RPG built around one town square and one **Battle** button.

## Run locally

From the repository root, run `python3 -m http.server 8000` and open [localhost:8000](http://localhost:8000/). No packages, credentials or account required. Saves use browser storage per origin. A local save is separate from the hosted game.

## Design and implementation

- [Game design document](docs/Runevale-GDD.md)
- [Development guide](AGENTS.md)
- [Hosted prototype](https://runedal-magnus-rpg.flowyglint128.chatgpt.site/)

The imported prototype is a historical baseline. It has starter gear, instant magic, a level 10 cap, three opponents and a location-based campaign. The GDD supersedes those rules for future work. First milestone: empty inventory, earned spells and one town encounter pool.

GitHub is the development source. The currently hosted prototype has a separate deployment process. A push here does not publish to the live site.
