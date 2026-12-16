# Runevale
Game Design Document • v1.1 • 16 December 2026

An English-language, turn-based browser RPG. Start with empty hands. Earn every spell. Return to the same town for a thousand different adventures.

This is the target design for a long-lived game. Content totals are production goals. The existing browser prototype is a visual and interaction reference.

## 01 / The promise
One square. One Battle button. A hero who can remember buying their first sword.

### The player contract
The town square is home at level 1 and at level 100. Press Battle once and face an opponent. Never choose a zone, clear a map, select a biome or pay an entry fee for a normal battle. Every enemy can eventually appear through this button. Particular story fights and optional challenges can also be requested in town.

Begin as an untrained traveller. Own nothing. No coins, weapon, armor, consumables, recipes, class, skills, spells, pet, companion or hidden starter bonus. The plain clothing on the character is part of the body artwork. Punch and Rally are universal physical actions. Neither occupies a skill slot.

### What keeps a player coming back
A single encounter should produce a decision. Can I risk one more punch? Should I save for a spell or buy a hood? A long session should change a build. A long career should change what the player knows about monsters and how many different heroes they can build from one collection.

| Horizon | The player's question | Design answer |
|---|---|---|
| 60 seconds | Can I win with nothing? | Read a tell and finish the first duel. |
| 10 minutes | What should I buy next? | Try steel, magic or protection. |
| 10 hours | Can I build around this effect? | Mix item properties, spells and a class. |
| 100 hours | Can I beat a legend my way? | Pursue trophies and alternate builds. |
| 500+ hours | What have I never tried? | Complete collections and unusual trials. |

### Boundaries
Single-player PvE first. No energy bar, idle income, automated battles, real-time combat checks, mandatory daily logins, expiring owned items, paid power or forced seasonal resets. Time spent making a build must remain valuable after a content update.

## 02 / The first ten battles
The first meaningful reward is a choice the player makes at a shop.

### Create a hero
Choose name, face, hair, skin tone and clothing color. All are free and have no stats. Skip uses Hero. The first screen after creation is Town Square. Battle is highlighted. The smith says, “Empty pockets? The bell pays anyone brave enough to answer.”

| Starting field | Exact value |
|---|---|
| Progress | Level 1, 0 XP, 0 mastery, 0 skill points, untrained |
| Resources | 52 / 52 HP, 0 / 0 MP, 0 gold, 0 materials |
| Loadout | All slots null, inventory and spellbook empty |
| Knowledge | No learned actions, recipes, allies or faction ranks |
| Commands | Punch and Rally only. Retreat is a menu action. |

### An opening that cannot strand the player
Until the first purchase that gives a permanent combat option, draw only from the novice deck. The first win pays 8 gold. Further wins before a permanent purchase pay 2 gold. Only coins, XP and journal entries drop during this phase. Shops still allow browsing. Spending on potions cannot remove access to novice battles. A player can keep saving with bare hands.

### First shopping decisions
After one win, offer a small hint beside the shops. Never open a purchase screen automatically. With 8 gold, buy a Bent Practice Blade, a Patchwork Vest or the Spark lesson. Saving for a 26-gold Oak Buckler is also viable. A player who loses is fully healed and keeps all previous earnings. No debt, repair cost, pity equipment or consolation spell.

### If the player keeps fighting
Wins 2–3 reveal the noticeboard and the first monster tell in the journal. Win 5 introduces the trainer. Win 10 introduces targeted research. These are service unlocks only. Nothing is auto-equipped, auto-taught or placed in the bag. Show the next purchase goal after each return, with a permanent Hide hint control.

## 03 / The town square
The player should be able to start a new fight before reading a single sentence.

### Interaction layout
Keep the illustrated square with the forge on the left, tavern on the right, fountain at the center and castle above. Battle occupies the open foreground. Clickable buildings and labeled buttons lead to identical screens. A secondary drawer holds less common services. The castle opens the chronicle, never a travel screen.

| English label | Purpose | First useful interaction |
|---|---|---|
| Battle | Draw one eligible opponent immediately | Free from the start |
| Blacksmith | Buy, forge, salvage, compare, preview | Blade or vest for 8g |
| Arcanist | Purchase permanent spells and upgrades | Spark for 8g |
| Tavern | Buy consumables and hear rumors | Small tonic for 4g |
| Training Hall | Techniques, stats, classes, respec | Feint for 12g |
| Market | Rings, charms, cosmetics, material exchange | Copper Loop for 20g |
| Lodge | Pet bonds and companion contracts | First contract for 80g |
| Noticeboard | Stories, bounties, secrets and challenges | Pin one objective |
| Archive | Bestiary, collections, achievements | View observed attacks |
| Hero | Gear, spellbook, loadouts, save controls | Inspect empty slots |

### Returning from combat
Victory shows gold, XP, materials, discoveries and goal progress. Battle Again uses the same director as Battle. Return to Town restores resources. Defeat offers Town or a free retry with the same enemy, level and attack pattern. Leaving a live fight suspends it at the last completed turn. Resume is distinct from Battle. Confirm replacing a suspended fight before rolling another.

### Characterful shops
Every merchant has a portrait, a single line of dialogue and a short list of useful purchases. Show owned count, price, requirements, stat difference and model preview before confirming. Display “2 more wins at your current minimum payout” whenever that estimate is known. Allow wishlist targets and a one-tap return to the square.

## 04 / The Battle director
Random should feel surprising while still respecting the player's plans.

### A single shared pool
An enemy record has identity, family, difficulty budget, required discoveries, possible modifiers, weight and a fight illustration. It has no zone key. Eligibility expands through hero progression, journal milestones and story flags. Earlier creatures stay eligible. Scenery follows the selected opponent and never controls eligibility, drops or XP.

| Draw after onboarding | Weight | Selection rule |
|---|---|---|
| Familiar opponent | 48% | Weighted by time since last seen |
| Unseen opponent | 25% | Prefer undiscovered entries in budget |
| Pinned hunt | 15% | Match active bounty or wishlist material |
| Elite challenge | 8% | One readable modifier and extra payment |
| Rare encounter | 3% | Unusual behavior and collectible trophy |
| Boss or legend | 1% | Only when eligibility and counterplay pass |

### Resolution order
1. Resume any unresolved result before taking a new entry. Generate a unique encounter ID and deterministic seed. Freeze the hero loadout and difficulty snapshot.
2. Build the eligible list. Exclude the last opponent whenever at least two are available. With eight or more eligible, exclude the last three. Relax oldest exclusions first.
3. Apply guarantees before weighted draws. A promised story duel takes priority, then an overdue hunt, then discovery. Persist displaced guarantees. Pick an unseen eligible enemy by battle five and a pinned match by battle eight, counting from the last relevant success. Only advance counters when a target is eligible.
4. Remove empty buckets and normalize the remaining weights. An enemy can qualify for several buckets but appears once per draw. Use a standard novice duel as the final fallback. Save the choice before revealing it.

### No bad matchups by design
Simulate a basic win path against novice opponents. Exclude mechanics requiring an unowned spell, status cure or damage type unless a universal action counters them. No invisible difficulty adjustment after the player changes gear. Retreat grants neither drops nor counter progress. Quest counters use resolved battles, with victories required where stated.

## 05 / A readable combat turn
Make each decision understandable on a phone, even after a day away.

### Turn sequence
Show health, available mana, the enemy's intended move, a damage range and any countdown. Wait indefinitely. The player chooses one action. Check costs, spend resources and resolve it. If the opponent falls, skip its action. Otherwise resolve the announced enemy move, then companion reactions and end-of-turn effects. Check death after every damage event. Save and show the next intent.

| Action | Availability | Effect |
|---|---|---|
| Punch | Always when unarmed | 6 physical damage at level 1 |
| Attack | Equipped weapon | Weapon damage plus scaling |
| Rally | Always | Gain +50% direct attack or spell damage next turn and restore 3 MP with magic |
| Technique | Buy and equip first | Physical utility, cooldown or condition |
| Magic | Buy and equip a spell | Spend MP, cast once, observe cooldown |
| Item | Own a usable item | Spend one item and one turn |
| Bond | Contract equipped | Command ally instead of taking a personal action |

### Rules that remove ambiguity
One action per turn. Swapping the entire build requires town. A purchased Quickdraw technique can swap a preset weapon pair during a turn. A cooldown of two means unavailable on the next two player turns. The first possible action after a turn-one cast is turn four. Rally never stacks. The enemy still attacks for the displayed amount.

### The first duel, played out
A Bell Rat has 30 HP. At level one the hero has 52 HP. A 6 damage Punch each turn ends the duel in five turns. The rat deals 2, 9, 0 and 2 damage before the final punch, leaving the hero with 39 HP and the first 8g reward.

### Failure and accessibility
No timing windows. Disable accidental double input during resolution. An option skips effects without changing results. Retreat requires confirmation. No reward for defeat, no lost equipment and no damage carried into the next fight.

## 06 / Combat mathematics
These are starting values for simulations. Keep every coefficient in a versioned balance file.

### Resolution model
An attack has one or more typed components. For the first release use physical, fire, frost, storm, nature, radiant and shadow. A weapon replaces the unarmed base. A spell uses its own base and Focus. Stats are additive before multipliers. Round once per component at the end, with a minimum of 1 for a successful damaging hit.

| Step | Proposed rule |
|---|---|
| Base | Punch = 6 + floor((level − 1) / 4). Weapons roll uniformly between their inclusive limits before conditional effects and critical hits. |
| Spell | Base spell power + 0.8 × Focus. Apply listed skill coefficient. |
| Bonuses | Multiply by 1 + sum of increased damage bonuses. |
| Critical | Default chance 0%. Cap 65%. Default multiplier 1.5, cap 2.5. |
| Dodge | No player dodge or block. |
| Physical | Multiply by K / (K + armor), where K = 40 + 4 × defender level. |
| Elemental | Multiply by 1 − resistance. Clamp resistance from −40% to 75%. |
| Guard | Each point of shield vigor adds 2 max HP. Damaging enemy moves always deal at least 1 HP. |

### Worked checks
A 12-power Spark against 25% fire resistance deals 9 damage. A 20-power physical strike against 44 armor at level 1 deals 10. Rally leaves the incoming damage unchanged. No ordinary resistance creates immunity. Never apply armor and elemental mitigation twice to one component.

### Status effects
Burn deals 3 fire damage per stack for three end steps, up to three stacks. Chill lowers the next outgoing hit by 20%. Shock makes the next direct hit against the target deal 25% more. Bleed deals physical damage for two turns. Ward absorbs damage before HP. Poison stacks up to five. Refreshing a stack renews its duration. Status damage cannot crit or trigger further on-hit effects.

### Safety limits
A consumed mark cannot trigger itself. Allow one follow-up per source per turn. A stun skips one action and grants two turns of stun protection. Bosses convert hard control into stagger progress. Resolve simultaneous lethal end effects as a defeat, with an explicit combat log entry.

## 07 / Building a vast bestiary
Target 1,200 distinct opponents over the game's lifetime, including 120 bosses.

### Production model
Build 24 families with 50 authored entries each. A family gets 24 standard enemies, 12 specialists, 6 elites, 3 rare encounters, 4 named bosses and 1 Uber boss. These are targets, not a requirement to fill a quota with duplicates. A modifier on an existing creature never creates a new entry.

| Family group | Four distinct families | Example decision |
|---|---|---|
| Small threats | Vermin, slimes, mimics, sprites | Stop a split or save a cooldown |
| Wild things | Great beasts, swarms, living plants, drakes | Break a charge before impact |
| Organized rivals | Bandits, duelists, cultists, oathbreakers | Bait a parry or interrupt a ritual |
| Unquiet dead | Skeletons, revenants, wraiths, bone giants | Break an anchor before revival |
| Ancient craft | Constructs, clockworks, rune guardians, living relics | Exploit a venting cycle |
| Otherworldly | Elementals, dream eaters, voidborn, celestials | Time damage around a polarity shift |

### Acceptance test for a new enemy
Give each entry a distinct silhouette or readable accessory, a named move, an intent script, at least one decision that differentiates it from its nearest relative, a counter, an authored journal note and a reward identity. Document the reason a player might choose a different turn. If that reason cannot be written, keep it as a variant and exclude it from the headline count.

### Bestiary as a long-term pursuit
First sight records the portrait. First victory reveals moves and possible rewards. Five victories reveal weaknesses and let the player pin the creature. A mastery challenge awards an illustrated journal border and a title fragment. Boss mastery uses a single special condition instead of five repeated kills. Track seen, defeated and mastered separately.

### Protect variety as the pool grows
Maintain a discovery backlog for each player. Every ten eligible victories without seeing a new family, select a new family if available. A finished family remains in circulation at reduced weight. One pin can favor a family, exact creature or crafting component. No map travel is involved.

## 08 / Encounters worth remembering
Use these encounter briefs as a reference for enemy writers and combat tests.

| Enemy | Telegraph and behavior | Response or discovery |
|---|---|---|
| Bell Rat | Ears flatten before a leap | Rally, then strike during recovery |
| Wax Slime | Swells after two consecutive hits | Pause with Rally to cool the wax |
| Tin Recruit | Raises a dented shield every third turn | Wait or strike through weak armor |
| Thimble Imp | Copies the previous basic action | Teach it to Rally before a safe turn |
| Coin Mimic | Shows a false coin, then snaps shut | Defend when its hinge shines |
| Thornback | Reflects the next melee hit | Wait for spines to fold or cast |
| Stitch Witch | Ties two turns together with thread | Rally to snap the thread |
| Lantern Wraith | Hides a flame behind its rib cage | Draw its flame out by defending |
| Brass Hound | Builds heat with each bite | Survive the third bite for a vent window |
| Hollow Duelist | Parries repeated attacks | Alternate actions to deny counters |
| Glass Stag | Charges a prism over two turns | Shatter the prism or guard the burst |
| Ink Dragon | Blots out a chosen spell for two turns | Use a basic action or second spell |

### The three founding legends
Grove Drake alternates rake and breath. At half HP its scales deflect repeated elements. A basic attack loosens scales. A perfect Rally against breath opens one turn of vulnerability. Its signature material is a Verdant Scale.

Frostfang signals a lunge on every second turn. Below 40% HP a mirrored wolf appears. The real wolf is the one whose pawprints deepen. Show the clue in text too. A successful Rally dispels the mirror. Reward a Moonfang.

The Ash King stores heat whenever he takes direct damage. At three heat he announces Crownfall. Rally cracks the crown. After two cracks he loses his armor. Reward a Crown Cinder. His story victory restores the town bell.

### Testing the opening pool
Bell Rat, Wax Slime, Tin Recruit and Thimble Imp are the initial four. Cap HP at 24, a normal hit at 5 and a telegraphed heavy at 16. Test every starting pattern with no shop purchases. Even a player who never buys anything can continue to earn gold.

## 09 / Level 1 to 100
Levels provide a framework for discovery. The real long-term investment is the collection.

### Experience and pacing
For current level L from 1 to 99, the next level costs 10 × (3 + L) XP. A standard victory grants 10 XP, elite 15, boss 30 and Uber 50. The payout replaces the standard amount. Surplus carries forward. A loss grants none. Four novice wins reach level 2. Standard-only progression takes 5,247 wins, assuming no bonus rewards.

| Milestone | Cumulative standard wins | New opportunity |
|---|---|---|
| Level 2 | 4 | Allocate the first three skill points |
| Level 5 | 22 | Buy a class license |
| Level 10 | 72 | Join a faction, purchase a pet bond |
| Level 20 | 247 | Accept a multi-fight contract |
| Level 40 | 897 | Learn advanced specializations |
| Level 60 | 1,947 | Open a second class loadout |
| Level 80 | 3,397 | Challenge awakened legends |
| Level 100 | 5,247 | Pursue Uber contracts and legacy ranks |

### Stats and identity
Each level after the first grants 6 base HP and 3 skill points. The Star Loom has 144 purchasable stars costing 378 points in total. The level cap grants 297. Steel, Fortune, Wilds, Storm, Moon and Dawn each have two forks, links to adjacent branches and a keystone with a tradeoff. A new hero starts at the center with no bonuses. Older heroes recover their full level budget when loading the new tree.

### Respect experimentation
In town, preview the cheapest connected route and its full cost. Allocate it atomically. Reject overspending, purchases in combat and refunds that disconnect a branch. Individual refunds and full resets are free. Equipment presets keep the current passives, class talents and spell specializations.

### Long-term pacing check
At 60–90 seconds per victory, 5,247 victories imply roughly 87–131 combat hours before bonuses, defeats and shopping. Measure the actual median. Never inflate encounter HP merely to reach an hours target. Keep mastery goals available before level 100.

## 10 / Five schools of play
A class is a purchased way to specialize. It never grants a free spell.

### The Training Hall
At level 5, any hero can buy a first license for 60g. Each additional license costs 150g. Classes begin at mastery 0. Any equipped class gains one mastery mark per win and three per boss win. Every ten marks grants a talent point until 30 points. All active techniques, spells and summon commands must still be bought from town instructors.

| Class | Two branches | Paid signature action | Tension |
|---|---|---|---|
| Warrior | Vanguard / Ravager | Shield Rush, 24g | Spend guard or preserve it |
| Mage | Conduit / Elementalist | Arc Relay, 30g | Alternate elements or stack one |
| Ranger | Tracker / Falconer | Mark Quarry, 24g | Build marks or finish early |
| Necromancer | Binder / Gravecaller | Raise Echo, 36g | Spend a soul now or empower a summon |
| Paladin | Warden / Dawnbringer | Sun Oath, 30g | Break a vow for emergency healing |

### Tree structure
Each class has 12 shared nodes and 18 per branch, 48 total. Spend 5, 12 and 22 points in a connected route to open deeper rows. One capstone per active build. Each class gets three keystones that change rules and come with a cost. No mandatory external guide. Hover or tap any node to see the before and after values.

### Example decisions
Vanguard's Last Rampart converts overhealing into Ward but halves direct healing. Ravager's Red Line raises damage by 35% below half health and prevents overheal shields. Storm Conduit makes the third different element in sequence cost zero but blocks repeated casts of the same element. Changing a keystone clears any stored sequence.

### Cross-class freedom
Universal gear and all purchased basic spells remain usable after switching. Class-restricted actions remain owned and become inactive until the matching license is equipped. Explain every inactive slot. A player can complete the main chronicle without choosing a class. Test the final fight with a purchased universal build.

## 11 / Learning magic from scratch
A first spell should feel like bringing an entirely new command into battle.

### The first visit to the Arcanist
The shelves can be browsed with zero gold. Spark costs 8g, requires no license or weapon and permanently awakens the mana bar. The first purchased spell sets base max MP to 12, fills it and offers Equip. No staff, tome, level or story flag can teach a spell by accident. Before this purchase the character has zero MP and no Magic button.

| Lesson | Cost | Cast | Effect |
|---|---|---|---|
| Spark | 8g | 4 MP | 12 fire damage at zero Focus |
| Needle Ice | 16g | 5 MP | 9 frost damage and Chill |
| Mend | 24g | 6 MP, CD 2 | Restore 14 HP plus 0.5 × Focus |
| Static Brand | 32g | 5 MP | 8 storm damage and Shock |
| Cinder Ring | 60g | 8 MP, CD 2 | Consume Burn stacks for burst damage |
| Root Ward | 60g | 7 MP, CD 2 | Gain a shield that rewards successful Rally |
| Hollow Star | 95g | 10 MP, CD 3 | Shadow damage, stronger against marked targets |
| Daybreak | 120g | 9 MP, CD 3 | Radiant damage and one cleanse |

### Growth without menu overload
Target 240 authored spells across six magical schools, 40 per school. Each school supports 12 direct attacks, 8 defenses, 8 setup spells, 6 finishers and 6 unusual utility spells. Separate catalog of 120 physical techniques. Four equipped spell slots and three technique slots. All permanent purchases share one hero library.

### Advanced learning
Find clues, gather materials and earn teacher trust to reveal rare lessons. Final acquisition always requires an explicit purchase at the Arcanist. An ancient scroll unlocks a shop offer only. Spell ranks II and III require use milestones and paid tuition. Rank III presents two mutually exclusive modifications. Relearn the other modification for a small fee.

### Example specialization
Spark III can become Lantern Spark, which extends a Burn for one turn, or Forked Spark, which strikes twice at 60% power and can trigger only one on-hit effect. The preview shows exact damage against the last recorded opponent.

## 12 / An armory for years
Target 6,000 authored collectible items, with randomized rolls counted separately.

| Category | Unique designs | Breadth |
|---|---|---|
| Weapons | 1,400 | 14 disciplines × 100 designs |
| Shields and off-hands | 500 | Bucklers, wards, books, relics, quivers |
| Helmets | 500 | Crowns, masks, hoods, helms |
| Body armor | 650 | Robes, coats, hides, mail and plate |
| Gloves | 350 | Hand protection and cast modifiers |
| Boots | 350 | Evasion, stance and recovery |
| Capes | 350 | Visible silhouettes, auras and cloaks |
| Rings | 600 | Two slots, no duplicate named ring |
| Amulets | 400 | Conditional bonuses and transformations |
| Belts | 300 | Potion and resource interactions |
| Consumables | 250 | Tonics, oils, food and scroll fragments |
| Crafting materials | 250 | Family resources and catalysts |
| Cosmetics and trophies | 100 | Town displays and appearance overrides |
| Total | 6,000 | 5,400 equipment designs plus 600 other objects |

### What qualifies as an item
A distinct item ID needs a name, purpose, source, price, requirements, authored mechanical identity and readable icon. Visible gear needs a layered appearance. A new random roll, recolor, upgrade rank or rarity alone never counts. Two tiers of the same base with only more damage count once. Sets and signature items are subsets of the total.

### Weapon disciplines
Sword, greatsword, axe, hammer, spear, dagger, bow, crossbow, staff, wand, scythe, gauntlet, flail and spellblade. Two-handed gear reserves the off-hand slot. Bow and crossbow may equip a quiver. Preview which items will be unequipped. A full bag can never silently destroy a displaced piece.

### Finding a needle in the armory
Search by effect, family, source, element, slot and keyword. Filter affordable, unowned, equippable and wishlist. Compare both equipped rings. Lock favorites. A searchable archive retains discovered designs after salvage. Track best roll separately from ownership.

## 13 / Loot that leads back to town
A monster gives you a reason to visit a shop. The player chooses what to buy.

### Rewards after the first purchase
After a permanent purchase, regular wins pay 4 + min(8, floor(level / 6)) gold. Bosses pay double. Tower adds one gold for every four floors, capped at eight. Trials multiply gold by 1.25, 1.5 or 1.75, rounded down. Blueprint enemies have a 35% chance to teach their design, guaranteed on the third win. Every functional item requires a purchase or paid commission in town.

| Cache tier | Conditional odds | Properties on commissioned equipment |
|---|---|---|
| Common | 55% | Reliable fixed base and one intrinsic trait |
| Uncommon | 27% | One random property |
| Rare | 12% | Two properties from different groups |
| Epic | 5% | Three properties and a socket |
| Legendary | 0.9% | Two properties and an authored rule change |
| Mythic | 0.1% | A defining tradeoff, two properties and a socket |

### Odds and bad luck protection
At 35% cache chance and 0.1% conditional Mythic chance, an unprotected win has a 0.035% Mythic chance. That is roughly one in 2,857 wins. This cannot be the only path. With an eligible target pinned, award one research mark per relevant win. A targeted Rare blueprint costs 8 marks, Epic 20, Legendary 50 and Mythic 120. Boss trophies still require a kill. Marks buy knowledge. Crafting still costs gold.

### Make every roll inspectable
Display base ranges, current values, property groups and reroll costs before purchase. Roll the offered item once and persist it until bought or explicitly dismissed. No reroll by refreshing. A duplicate blueprint becomes two research marks toward its family. Keep a history of recent finds. Use a collection icon and text for a first discovery.

### Protect build diversity
A Rare can outperform a poorly matched Mythic. Never require a Mythic for the main story. A player should be able to explain why an item helps a build without calculating a hidden gear score.

## 14 / Crafting and the economy
The smith remembers every design you discover. Gold is the final step in making it yours.

### A sample progression
A first blade costs 8g and deals 8–12 damage. A vest costs 8g and adds 11 armor. A 26g buckler grants 3 vigor for 6 HP. Willow Wand costs 28g and grants 4 Focus. Kingsbane costs 1,800g and rolls 27–41 before bonuses. Skycleaver requires its blueprint and 2,250g.

| Service | Price model | Protection |
|---|---|---|
| Commission | Base payout × tier factor plus materials | Exact output preview |
| Upgrade | 12 / 36 / 90 / 180 / 360g plus three dust per target rank | +2 power or +6 armor per rank |
| Enchant | 3 payouts and one rune | Replace one enchantment with confirmation |
| Reforge | 2 payouts and family dust | Reroll one property, keep old or new |
| Salvage | Free | Return dust, never gold or a complete recipe |
| Appearance | 1 payout after ownership | Reversible, no stat change |

Use the design's required level to compute the commission payout. Tier factors are 1, 2, 4, 8, 15 and 30. Starter prices override the formula. Already revealed prices stay fixed as the hero levels. Selling returns at most 25% of actual gold paid. Research marks, licenses and learned spells cannot be sold.

### Example commission
Moonfang Mantle is a level 20 Epic cape. Learn the design from Frostfang or earn it through research. The level 20 base payout is 7g. Pay 144g, three Moonfangs and twelve threads. Its first successful Rally grants Chill to the attacker once per fight. The item preview highlights this trigger and shows the cape on the hero.

### Storage and safety
Materials stack without a cap. Start with 60 empty equipment spaces and free archive storage for one copy per discovered design. Unclaimed rewards wait in a permanent inbox. Never discard automatically. Selling, salvaging or replacing an equipped or favorited item requires explicit confirmation. Block any transaction that would create negative balances. Store each transaction once.

## 15 / Sets, synergies and tradeoffs
These example builds define play patterns for the first item expansion.

| Set | Two pieces | Four pieces | Opportunity cost |
|---|---|---|---|
| Dawnsteel | Rally grants 3 Ward | Counter after absorbing a heavy attack | Counter consumes all Ward |
| Emberguard | First fire hit applies Burn | A third Burn triggers a burst | Bursting removes the stacks |
| Stormweave | +6 max MP | Alternating schools refunds 2 MP | No refund on repeats |
| Moonstalker | Mark lasts an extra turn | Marked criticals grant a free pet reaction | Once per encounter |
| Mourning Choir | +1 soul capacity | Summons inherit one status from target | Summon duration reduced by one |

### Three chase items
The Bell Without a Tongue is a Legendary amulet. Every third Rally silences the next enemy spell, but Rally stops restoring mana. It rewards a physical defense build. A boss converts silence into stagger.

The Borrowed Dawn is a Mythic greatsword. Once per duel, a lethal hit leaves the hero on 1 HP and grants one immediate attack. Healing is then blocked until the encounter ends. If both sides fall, normal tie rules apply.

The Ledger of Rain is a Rare tome with two guaranteed property groups, mana recovery and elemental setup. It makes a credible alternative to a Legendary when playing a spell rotation.

### Build walkthrough
A player combines Stormweave, Spark, Needle Ice and a purchased Static Brand. On turn one Spark applies fire damage. On turn two Needle Ice restores 2 MP through the set and reduces the next enemy hit. On turn three the player can Rally against a heavy move or cast Static Brand to amplify the next attack. The right answer depends on the visible enemy intent.

### Rules for equipment authors
Set thresholds count distinct equipped IDs only. Never count cosmetics, duplicate rings or archived gear. Snapshot bonuses at action start. Use a single shared trigger budget for a follow-up chain. Explain suppressed triggers in the combat log. Include a plain-language comparison of gains and losses before changing a loadout.

## 16 / A world told through people
The bell in Runevale calls challengers from every story the town has forgotten.

### The Three Seals
The fountain runs backward each dawn. The smith remembers forging a bell with no tongue. The archivist has three blank pages where the founders' names should be. Every opponent carries an echo of one erased promise. Recover the stories through Battle. The square changes as the player makes decisions.

| Chapter | Objective through Battle | Change in town |
|---|---|---|
| The Lost Chime | Win three novice duels and speak to the smith | An empty bell frame appears |
| A Green Promise | Observe two breath attacks and face Grove Drake | Vines return to the fountain |
| Tracks in Glass | Expose a mirror and defeat Frostfang | A moonlit shop window reveals clues |
| The Last Crown | Break the Ash King's crown twice and win | The bell rings and the chronicle opens |
| Echoes | Challenge altered legends and resolve their oaths | Choose a lasting cosmetic town theme |

### Quest structure
Accept, pin, progress, resolve and claim in town. Track three quests at once. One affects encounter weighting. A story boss becomes guaranteed on the next Battle after explicit acceptance. Losing preserves the offer. Declining a story fight never blocks ordinary encounters. Chapter rewards consist of gold, reputation, lore and the right to buy new designs.

### Hidden encounters
A fountain inscription reads “Three silences before the bell.” Rally against three announced heavy attacks in one duel, then speak to the bell keeper. The next accepted Battle reveals the Silent Bailiff. Record discovered clues and provide an optional hint after five attempts. A secret may unlock a room illustration or conversation, never a new farming area.

### Long-term writing plan
Target 12 chronicles of 8 chapters, 240 hand-written side quests and 60 secrets. Repeatable contracts are separate. A weekly contract board keeps unfinished goals indefinitely. Dialogue can be replayed and skipped. Story decisions can change prices, portraits and dialogue, with a reconciliation quest for permanently missed recipes.

## 17 / Allies and allegiances
Decide who fights beside you and who trusts you back in town.

### Pet and companion rules
The Lodge sells bonds after level 10. A bond is a permanent purchase. Start with neither a pet nor a companion. Equip one active ally at a time. Pets provide a predictable passive reaction. Companions offer a command that spends the hero's turn. A cosmetic follower cannot trigger combat effects. Never let allies finish a fight while the player is away.

| Ally | Purchase requirement | Tactical identity |
|---|---|---|
| Coal Finch | 80g and level 10 | First Burn lasts one extra turn |
| Mossback | 80g and level 10 | First Rally grants 4 Ward |
| Copper Lynx | 120g and five marked kills | Reacts once to a marked critical hit |
| Lysa, bell keeper | 160g and Lost Chime | Command cleanses one curse and adds Ward |
| Orin, apprentice | 180g and a forged Rare | Command exposes armor for two turns |

### A collection with an end in sight
Long-term target of 120 pets and 36 named companions. Each bond has five ranks earned through 5, 15, 30, 60 and 100 victories together. Ranks reveal journal art, conversations and paid alternative traits. Choose one trait, never stack all five. No feeding timers or permanent death.

### Three factions
The Brass Guild rewards crafting and careful defense. The Lantern Archive rewards discovery and varied spell sequences. The Free Company rewards bounties and mastery challenges. A hero can eventually earn all three reputations. Select one active pledge for a 20% reputation bonus. Switching is free in town and preserves progress.

### Reputation math
Ranks begin at 0, 100, 350, 900 and 2,000 standing. A completed contract pays 25 standing, or 30 when pledged. Ranks reveal new shop offers and faction dialogue. No free functional equipment. A faction finale requires a duel and a choice of one appearance to buy first. The other remains available.

## 18 / Endgame without zones
Turn the same Battle button into a door to harder rules, never a map.

### Optional contracts
Select a contract at the Noticeboard. Confirm the price, rules, number of fights and rewards. The next Battle starts that contract, visibly labeled above the button. Unpin before starting to return to standard draws. A player may suspend one run, play normal duels, then resume with the original snapshot. No consumables or gear can be smuggled into a suspended run.

| Format | Structure | Failure and rewards |
|---|---|---|
| Dungeon contract | Five seeded duels, one boss at the end | Keep banked rewards after fight three |
| Deep contract | Ten duels, choose one of two rules after each pair | Cash out at even-numbered victories |
| Endless Tower | One duel per floor, boss every tenth | Best floor saved, checkpoints every ten |
| Awakened legend | Familiar boss with a new phase | Unlock a commission and a mastery badge |
| Uber challenge | Two paired mechanics and a final test | Trophy and rare recipe access |
| Custom trial | Player selects up to three compatible modifiers | Explicit reward multiplier up to 2× |

### Procedural dungeons as sequences
A dungeon is a sequence of opponents with no rooms to travel between. Seed the lineup, remove impossible pairings and show the next two intents between fights. Carry HP and MP forward. Restore 25% of max HP after each win. Pick a temporary rule such as stronger Rally or an extra potion charge. Run effects expire at exit and never teach a spell.

### The hundredth floor
Every ten floors add a new mechanical constraint before raising stats. Cap ordinary HP scaling after floor 100. Rotate curated combinations, with a maximum of three active rules. An endless score measures how far a particular build survives. Do not lock core content behind a high floor.

### Beyond level 100
Each 1,000 overflow XP grants one Legacy rank. Spend rank tokens on portraits, victory animations, extra preset spaces and town decorations. No unbounded damage stat. Targets include 500 achievements, 24 Uber trophies, all schools mastered, complete collections and a personal best for each class.

## 19 / Art, sound and interaction
Keep the illustrated fantasy of the prototype. Give each piece of gear its own visible place.

### Separate the layers
Render the environment once. Draw hero and opponent as independent actors with contact shadows. Anchor equipment to named joints. Back cape, rear arm, base body, boots, torso, gloves, head, helmet, off-hand, weapon, hair accents and effects have an explicit draw order per pose. Use occlusion masks to avoid hair through helmets. The opposite hand can move above a shield during a cast.

### The equipment contract
Every visible item declares an asset ID, anchor, hand policy, palette, masks and supported poses. Equip changes appearance immediately in the shop preview, Hero screen and battle. Small jewelry and belts get a visible portrait detail or aura option. Unarmed Punch removes all weapon layers. Unequipping armor restores the plain base body. A missing sprite falls back to a neutral silhouette with a logged warning.

### Animation and audio
Author idle, approach, punch, armed strike, cast, rally, hit, stagger, victory and defeat poses. A typical action uses 150 ms anticipation, 90 ms impact and 220 ms recovery. Contact frames trigger sound and floating numbers. Skipping animation must never skip damage. Sound layers include a town bell, forge hammer, leaves, distinct spell tones and short victory music. Separate sliders for music and effects. Start sound only after user interaction.

### Touch and accessibility
Design for a 360 × 740 portrait viewport and a 16:9 desktop. Place combat commands below the scene. Keep enemy intent visible when opening a spell list. Use targets of at least 44 CSS pixels. Support keyboard navigation, visible focus, screen-reader announcements, reduced motion and effects-off mode. Rarity and state need text or shape as well as color.

### Loading behavior
Render town controls before artwork. Load the base scene, then selected gear, then optional effects. After eight seconds offer retry and a playable low-art mode. Never cover controls with a permanent spinner. Test Android Chrome, iOS Safari and embedded browsers separately. A hosting or login overlay may occur before game code runs. Provide an external-browser link and a self-contained fallback build.

## 20 / Engineering blueprint
Keep combat deterministic, content editable and the first playable build small.

| Layer | Proposed technology | Responsibility |
|---|---|---|
| Domain | TypeScript | Pure actions, combat, rolls, purchases and validation |
| Scene | Phaser | Actors, anchors, animation, effects and camera |
| Interface | HTML and CSS | Town, shops, inventory, intent, keyboard and touch |
| Content | Versioned JSON plus schemas | Enemies, items, spells, loot, quests and dialogue |
| Persistence | IndexedDB, optional Supabase | Local guest saves, accounts and cloud snapshots |
| Source | GitHub, Fjolset/Runevale | Reviewed history, tests and content validation |
| Delivery | Vercel candidate | Preview builds, controlled production releases |

### State and data contracts
GameState holds schemaVersion, revision, hero, equipment, inventory, knownSpells, learnedTechniques, currencies, flags, quests, bestiary, encounterHistory and currentBattle. The enemy definition holds stable ID, family, progression requirements, weight, intent script, action IDs, loot ID and art ID. No gameplay record accepts a zone requirement.

An instance stores design ID, unique instance ID, seed, rolled properties, upgrade rank, sockets and locked state. A spell record stores school, purchase price, prerequisites, targeting, cost, cooldown and ordered effects. Use a finite registry of effects, never executable strings from content. Resolve content IDs in build checks.

### One source of truth
Dispatch a typed action to a pure reducer. Validate preconditions, calculate the next state, append domain events and persist. The renderer consumes events. Animations never mutate stats. Use separate seeded streams for opponent selection, combat and rewards. Replay a recorded fight from seed, balance version and action history.

### Save safety
Guest play requires no sign-in. Commit the reward receipt and battle result atomically. Use a unique receipt ID for every purchase and payout. For optional cloud sync, authenticate per account and enforce per-owner access. Reject stale revisions and show both timestamps before resolving conflicts. Keep secrets server-side. If competitive rankings are added, validate ranked runs on the server.

## 21 / From prototype to production
Keep a playable game at every milestone. Change the rules before multiplying the content.

### What exists today
The web prototype uses a single HTML file, five WebP illustrations, three opponents, bundled gear and browser storage under runevale1. It starts with gold, potions, armor and spells. Its named areas and campaign selection are obsolete under this design. Preserve it as a reference and migration fixture. The roadmap below describes future builds.

| Milestone | Cumulative target | Release gate |
|---|---|---|
| M0 · Baseline | Existing three fights | Run locally, record existing saves and controls |
| M1 · Empty hands | 4 novice enemies, 12 items, 3 spells | Bare-handed win, first purchase, no zones |
| M2 · Vertical slice | 20 enemies, 80 items, 12 spells | Layered gear, three legends, one full story |
| M3 · Alpha | 75 enemies, 300 items, 40 spells | Five classes, journal, crafting and shop economy |
| M4 · Beta | 180 enemies, 900 items, 80 spells | Contracts, allies, factions and cloud opt-in |
| M5 · Full release | 300 enemies, 1,500 items, 120 spells | Level 100, Tower, Uber fights, balance audit |
| Expansion target | 1,200 enemies, 6,000 items, 240 spells | Repeatable content pipeline and stable migrations |

### Production cost is a design constraint
The gap after M5 is 900 enemies, 4,500 items and 120 spells. Thirty large content packs of 30 opponents, 150 objects and four spells would close it. Measure the first pack before promising a schedule. Publish fewer high-quality entries if iteration costs exceed capacity. Preserve the stable IDs of retired designs.

### Save migration
Back up the old payload before importing. New heroes always start empty. Returning players choose a clean new hero or an explicitly marked legacy profile. Preserve earned purchases and achievements where evidence exists. Keep ambiguous automatic starter grants in the legacy snapshot only. Convert old location seals to chronicle flags. Preserve the original until the player verifies the result. Test import twice for idempotence.

## 22 / Acceptance tests and tuning
A new developer should be able to tell when the first milestone is done.

### Required automated scenarios
1. Create a hero with storage cleared. Assert zero currencies and MP, no inventory, no learned spells, empty equipment, plain appearance and exactly two combat commands.
2. Run each novice script with Punch and Rally. Verify at least one winning sequence per script and exactly 8g on the first victory. Reopen the result three times. No duplicate gold.
3. Buy Spark with 8g. Confirm zero gold, exactly one known spell and 12 max MP. Equip, cast, reload and verify its cost and remaining MP. Reject a duplicate purchase. Repeat with a blade and verify that Magic stays hidden.
4. Sample 100,000 seeded draws with an eligible pool. Check repeat exclusion, empty-bucket fallback, pinned and unseen guarantees, and incompatible modifiers. Test fixed odds separately with guarantees disabled.
5. Equip and remove each visible slot against three enemies. Confirm appearance updates, hand conflicts, save reload and unchanged backgrounds. Simulate missing art, blocked storage and slow image loads.
6. Reload before and after lethal damage, retreat, crafting and cloud conflicts. Verify no lost purchases, duplicated rewards or overwritten saves. Confirm a guest can play offline after assets are installed.

### Initial playtest targets
| Question | Measure | Investigate if |
|---|---|---|
| Is the opening fair? | First duel win rate | Below 85% or above 99% |
| Does earning feel real? | Time to first permanent purchase | Median above 5 minutes |
| Is Battle still central? | Normal encounters begun via Battle or Battle Again | Below 80% |
| Are choices viable? | First purchase distribution | One option exceeds 75% |
| Does combat drag? | Standard duel length | Median outside 3–8 turns |
| Is discovery sustainable? | Eligible wins since new entry | More than 5 without an explained guarantee |

### Review discipline
Use opt-in playtest records or local simulation. Exclude usernames and private saves from telemetry. Review results by level band and build. Change one variable at a time. Every balance change records its rationale, test seed and before-and-after outcome. Preserve the simple pleasure of pressing Battle and wondering what comes next.
