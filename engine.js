'use strict';
// Content IDs are stable save keys. Enemy rows: name, base HP, unlock wins, attack rotation.
const monsters=[
 ['Bell Rat',18,0,'Nip:4|Bell leap:16|Recover:0'],
 ['Wax Slime',20,0,'Drip:3|Scald:5|Wax surge:14'],
 ['Tin Recruit',22,0,'Jab:4|Shield charge:12|Rewind:0'],
 ['Thimble Imp',24,0,'Prick:4|Spark:5|Dive:15|Stumble:0'],
 ['Thornback',34,1,'Tusk:6|Bristle:3|Gore:19'],
 ['Coin Mimic',39,2,'Lure:0|Snap:24|Chomp:7'],
 ['Lantern Wraith',46,3,'Siphon:6|Haunt:8|Soul flare:24'],
 ['Hollow Duelist',50,4,'Riposte:5|Double cut:19|Feint:4'],
 ['Grove Drake',66,5,'Rake:7|Verdant breath:28|Molting:0'],
 ['Frostfang',83,12,'Howl:6|Lunge:32|Bite:9|Lunge:32'],
 ['Ash King',117,22,'Cinders:9|Brand:12|Crownfall:40'],
 ['Brass Hound',58,6,'Gnash:7|Overheat:28|Vent:0'],
 ['Bone Captain',65,8,'Cut:9|War cry:0|Execution:34'],
 ['Stitch Witch',70,10,'Thread:7|Curse:9|Unravel:27'],
 ['Glass Stag',82,15,'Antlers:8|Charge:25|Prism:31|Rest:0'],
 ['The Unbound',164,36,'Reap:12|Ruin:38|Consume:9|Eclipse:48|Rest:0']
,
 ['Ruby Snapper',26,1,'Pinch:4|Shell lock:0|Crush:17','Shell lock halves direct damage.'],
 ['Echo Bat',30,2,'Screech:5|Drain:6|Swoop:15','Drain heals for damage dealt.'],
 ['Sporecap',36,3,'Spore:6|Regrow:0|Burst:20','Regrow heals 6 HP.'],
 ['Crow of Omens',42,4,'Peck:7|Omen:0|Black wing:26','Omen doubles your next hit this turn.'],
 ['Gilt Sneak',44,5,'Ambush:18|Jab:7|Vanish:0','Vanish dodges physical strikes.'],
 ['Old Ironroot',63,7,'Bark:5|Slam:24|Rest:0','Fire deals 50% more damage.'],
 ['Ambersting',55,9,'Sting:9|Flurry:12|Venom:29','Rally against Venom to reflect 10.'],
 ['Briar Hare',58,11,'Kick:8|Hide:0|Leap:27','Hide evades spells.'],
 ['Dawn Scarab',152,14,'Carapace:5|Gleam:8|Solar ray:32','Carapace halves direct damage.'],
 ['Tidecoil',81,17,'Undertow:9|Wave:26|Recede:0','Static Brand deals double damage.'],
 ['Wick Jack',94,20,'Cackle:0|Harvest:35|Rake:10','Cackle doubles your damage this turn.'],
 ['Rime Yeti',116,24,'Frost fist:14|Roar:0|Avalanche:42','Fire deals 50% more damage.'],
 ['Pyreheart',125,28,'Ash:10|Firestorm:40|Rekindle:0','Rekindle restores 15 HP. Ice hits twice as hard.'],
 ['Aurum Rex',142,33,'Roar:0|Pounce:42|Rend:14','Rally against Pounce to reflect 18.'],
 ['The Tollkeeper',169,42,'Tithe:14|Reap:38|Gather:0|Last bell:46','Tithe heals for damage dealt.'],
 ['Tempest Wyrm',210,55,'Gather:0|Lightning:44|Claw:16|Thunder:50|Exhausted:0','Exhausted doubles damage. Rally against Thunder to reflect 20.'],
 ['Bamboo Biter',30,2,'Snap:5|Sprout:0|Root slap:16','Sprout heals 5 HP. Fire prevents it.'],
 ['Captain Ink',44,5,'Broadside:19|Ink cloud:0|Cutlass:7','Ink cloud halves physical hits. Magic cuts through.'],
 ['Hive Lancer',55,8,'Buzz:0|Dive sting:25|Jab:7','Rally on Dive sting to reflect 12 damage.'],
 ['Moon Jelly',62,11,'Moon tide:9|Glow:0|Pulse:27','Glow restores 4 of your MP when you Rally.'],
 ['Reefjaw',83,15,'Fins:9|Blood scent:0|Feast:31','Feast hits 12 harder if you start below half HP.'],
 ['Volt Golem',102,19,'Charge core:0|Bolt fist:32|Grounded:6','Static Brand deals triple damage on Charge core.'],
 ['Scarlet Guard',119,24,'Parry:5|Rush:36|Rally:0','Parry halves physical hits. Rally takes double damage.'],
 ['Night Howler',144,31,'Starlight:0|Meteor bite:40|Dusk:14|Howl:0','Meteor bite drains 4 MP unless you Rally.'],
 ['Briar Maw',56,7,'Coil:5|Bloom:0|Snap shut:24','Bloom restores 10 HP unless you deal direct damage.'],
 ['Kiln Bull',90,16,'Stamp:10|Heat up:0|Stampede:34','Needle Ice deals double damage. Rally on Stampede to reflect 16.'],
 ['Rime Roller',126,26,'Curl:4|Roll:32|Unfurl:0|Shiver:12','Curl reduces direct damage by 75%. Unfurl takes double.'],
 ['Brass Minute',154,38,'Tick:8|Tock:14|Midnight:45|Rewind gears:0','Rally at Midnight to stop the next 25 HP repair.'],
 ['Queen Vespra',167,30,'Royal sting:42|Hive call:0|Swarm:16|Honeycomb:0','Hive call takes double damage. Honeycomb restores 18 HP unless burned.'],
 ['Citadel Tortoise',225,45,'Bastion:8|Siege wave:48|Low tide:0|Slam:17','Bastion reduces 75% of direct damage. Rally on Siege wave to reflect 30.'],
 ['Ninefold Ember',264,65,'Foxfire:17|Mirage:0|Tail sweep:54|Ash veil:0','Mirage dodges physical hits. Ash veil dodges magic. Ice deals double.'],
 ['The Star Reader',320,90,'Read fate:0|Starfall:58|Quill:18|Eclipse bell:64|Blank page:0','Rally on Starfall to reflect 32. Blank page takes triple damage.']
];
const legends=[8,9,10,15,28,29,30,31,44,45,46,47];
const wares={
 blade:['Bent Practice Blade','hand',8,'10 base damage',10],
 vest:['Patchwork Vest','body',8,'11 armor',11,1],
 oak:['Oak Buckler','guard',26,'3 vigor · +6 HP',3],
 wand:['Willow Wand','hand',28,'7 damage • +4 Focus',7],
 steel:['Dawnsteel','body',110,'26 armor',26,2],
 fang:['Moonfang','hand',210,'17 damage • +5 vs wounded foes',17],
 ember:['Emberguard','body',340,'42 armor • reflect 4 on Rally',42,3],
 aegis:['Bellkeeper Shield','guard',175,'6 vigor · +12 HP',6],
 storm:['Stormweave','body',280,'21 armor • +8 Focus',21,2],
 sun:['Sunbreaker','hand',810,'25 damage • restore 2 MP on hit',25],
 dusk:['Dusk Plate','body',1250,'65 armor • +18 HP',65,3],
 crown:['Kingsbane','hand',1800,'34 damage • drain 3 HP',34],
 tonic:['Small Tonic','bag',4,'Restore 18 HP • uses one turn',18],
 elixir:['Star Elixir','bag',10,'Restore 36 HP and 8 MP',36],
 spark:['Spark','spell',8,'Fire strike',4,12],
 ice:['Needle Ice','spell',16,'Frost • reduce incoming damage 20%',5,9],
 mend:['Mend','spell',24,'Restore health • two-turn cooldown',6,14],
 shock:['Static Brand','spell',32,'Next strike deals 50% more',5,8],
 comet:['Sun Comet','spell',320,'Heavy fire strike',10,32],
 siphon:['Nightfall','spell',520,'Recover half the damage as HP',9,20],
 warrior:['Warrior','class',60,'+6 physical damage'],
 mage:['Mage','class',60,'+10 Focus • +6 MP after first lesson'],
 ranger:['Ranger','class',60,'+25% critical chance'],
 necro:['Necromancer','class',60,'Drain 3 HP on damaging attacks'],
 paladin:['Paladin','class',60,'Recover 5 HP when rallying'],
 finch:['Coal Finch','pet',240,'+6 fire damage'],
 moss:['Mossback','pet',275,'+20 maximum HP'],
 lynx:['Copper Lynx','pet',380,'+5 physical damage']
};
// Fixed order pairs each new encounter with its permanent blueprint.
const relics=['claw','wing','cap','feather','coin','heart','sting','antler','scarab','shell','wick','frost','phoenix','lion','skull','eye'];
const designs=[
 ['Ruby Pincer',26,'+4 power on physical attacks'],
 ['Echo Wing',33,'Restore 2 HP on every damaging strike or spell'],
 ['Spore Charm',40,'Restore 4 HP whenever you Rally'],
 ['Omen Feather',48,'+15% critical chance'],
 ['Crooked Coin',65,'Earn 25% more gold from victories'],
 ['Ironroot Heart',83,'+24 maximum HP'],
 ['Amber Sting',102,'Your critical hits deal double damage instead of 1.5×'],
 ['Briar Talisman',127,'First physical strike on turn one deals double damage'],
 ['Dawn Scarab',152,'Earn 2 extra dust per victory'],
 ['Tidal Shell',178,'+8 maximum MP after learning magic'],
 ['Wick Charm',215,'Spark and Sun Comet deal 12 extra damage'],
 ['Rime Crystal',296,'+7 vigor and +10 armor'],
 ['Phoenix Plume',390,'Survive one lethal blow per duel with 12 HP'],
 ['Lion Seal',496,'+15 power below half health'],
 ['Hollow Crown',678,'+20 Focus at the cost of 12 maximum HP'],
 ['Tempest Eye',1004,'Every third turn doubles damage from strikes or spells']
];
designs.forEach(([name,price,text],i)=>{wares[relics[i]]=[name,'relic',price,text]});
const trophies={
 cane:['Amber Shoot','hand',55,'11 power · +4 Focus · restore 2 MP on a strike',11],
 saber:['Corsair Silver','hand',140,'15 power · +12% critical chance',15],
 comb:['Honeybreaker','hand',225,'18 power · +10 on strikes after Rally',18],
 crescent:['Lunar Crook','hand',355,'12 power · +13 Focus · +4 MP with magic',12],
 coral:['Tidefork','hand',520,'23 power · +14 on strikes against heavy moves',23],
 mallet:['Storm Anvil','hand',770,'27 power · +18 Static Brand damage',27],
 hook:['Scarlet Hook','hand',1060,'28 power · heal 8 HP on strikes below half HP',28],
 astral:['Skycleaver','hand',2250,'35 power · +25 on every third turn when striking',35],
 leaf:['Briar Buckler','guard',95,'4 vigor · Rally restores 3 HP',4],
 flare:['Kiln Disc','guard',370,'6 vigor · Rally reflects 9 damage',6],
 glacier:['Rimewall','guard',660,'9 vigor · +16 maximum HP',9],
 clock:['Midnight Dial','guard',1100,'8 vigor · +12 damage every fourth turn',8],
 bee:['Honeydrop','pet',615,'+10% critical chance · heal 5 HP on critical hits'],
 turtle:['Little Keep','pet',925,'+30 maximum HP · +12 armor'],
 fox:['Cinder Kit','pet',1375,'+12 fire damage · +8 power after casting a damaging spell'],
 owl:['Pale Quill','pet',1950,'+14 Focus · recover 3 MP on even turns']
};
Object.assign(wares,trophies);
const plansByFoe=[...Array(16).fill(null),...relics,...Object.keys(trophies)];
const planNeeded=(s,k)=>plansByFoe.includes(k)&&!s.plans?.[k];
function unlockPlan(s,id){
 const key=plansByFoe[id];if(!key||s.plans[key])return;
 if(s.kills[id]>=3||roll(s,100)<35){s.plans[key]=true;s.result.plan=key}
}
// Each column has four tiers. Ranks are saved per license, not per hero level.
const schools={
 warrior:[
  ['Shield Rush',24,'Strike for power + 10 + vigor and Rally on the same turn.'],
  ['Vanguard','Vigor','hp',6,'Bulwark','vigor',2,'Riposte','counter',3,'Iron Will','guardHeal',3],
  ['Ravager','Heavy Hand','hit',2,'Momentum','opening',5,'Cleave','finish',4,'Red Line','rage',8]],
 mage:[
  ['Arc Relay',30,'Deal 14 + Focus damage and recover 8 MP.'],
  ['Conduit','Deep Well','mp',3,'Channel','channel',1,'Spell Leech','drain',1,'Overflow','full',8],
  ['Elementalist','Insight','focus',2,'Firebrand','fire',4,'Cold Snap','ice',5,'Resonance','repeat',6]],
 ranger:[
  ['Mark Quarry',24,'Strike for your power. Your next damaging attack deals 50% more.'],
  ['Tracker','Keen Eye','crit',3,'Ambush','opening',5,'Cull','finish',4,'Deadeye','critical',10],
  ['Falconer','Trailcraft','hp',5,'Bond','pet',4,'Talon','counter',3,'Wild Hunt','pack',7]],
 necro:[
  ['Raise Echo',36,'Deal 12 + Focus damage and recover half the damage as HP.'],
  ['Binder','Blood Pact','hp',6,'Siphon','drain',1,'Grave Mail','armor',4,'Last Breath','lowHeal',3],
  ['Gravecaller','Dark Study','focus',2,'Night Song','night',5,'Reaper','finish',4,'Soul Hunger','rage',8]],
 paladin:[
  ['Sun Oath',30,'Rally and restore 18 HP. Mark the enemy for 50% more damage on the next hit.'],
  ['Warden','Fortitude','hp',6,'Bastion','vigor',2,'Mercy','guardHeal',2,'Retribution','counter',6],
  ['Dawnbringer','Radiance','hit',2,'Kindle','fire',4,'First Light','opening',6,'Judgment','judgment',8]]
};
const effectNames={
 hp:'max HP',vigor:'vigor (2 HP each)',counter:'damage on Rally',guardHeal:'HP on Rally',hit:'power',
 opening:'damage on turn one',finish:'damage vs foes at half HP or less',rage:'damage below half HP',
 mp:'MP with magic',channel:'MP on Rally',drain:'HP on damaging hits',full:'spell damage at full MP',
 focus:'Focus',fire:'fire damage',ice:'Needle Ice damage',repeat:'damage on consecutive damaging spells',
 crit:'% crit chance (65% cap)',critical:'damage on critical hits',pet:'power with a pet',
 pack:'damage with a pet on even turns',armor:'armor',lowHeal:'HP per turn below half HP',
 night:'Nightfall damage',judgment:'damage after Rally'
};
const nodes={};
for(const [key,school] of Object.entries(schools)){
 nodes[key]=school.slice(1).flatMap(branch=>[1,4,7,10].map(i=>branch.slice(i,i+3)));
}
const rankOf=(s,i,c=s.gear.class)=>s.talents?.[c]?.[i]||0;
function available(s,c=s.gear.class){
 return Math.floor((s.marks?.[c]||0)/10)-(s.talents?.[c]||[]).reduce((a,b)=>a+b,0)
}
function bonus(s,key){
 const row=nodes[s.gear.class];
 if(!row)return 0;
 const i=row.findIndex(n=>n[1]===key);
 return i<0?0:rankOf(s,i)*row[i][2]
}
function lockedTalent(s,i){
 const c=s.gear.class, tier=i%4,need=[0,5,12,22][tier];
 if(!c||!s.owned.includes(c)||!Number.isInteger(i)||i<0||i>7)return 'Equip a class';
 if(rankOf(s,i)>=5)return 'Max rank';
 if(tier===3&&rankOf(s,i===3?7:3))return 'Other capstone chosen';
 if(tier&&!rankOf(s,i-1))return 'Train '+nodes[c][i-1][0];
 if((s.talents?.[c]||[]).reduce((a,b)=>a+b,0)<need)return 'Spend '+need+' total';
 return ''
}
function train(s,i){
 if(s.run||!s.home||lockedTalent(s,i)||available(s)<1)return false;
 const tree=s.talents[s.gear.class]??=Array(8).fill(0);
 tree[i]++;return true
}
function resetTree(s){
 const c=s.gear.class;
 if(s.run||!s.home||!s.talents[c]?.some(Boolean))return false;
 delete s.talents[c];return true
}
function study(s,c){
 if(!schools[c]||s.run||!s.home||s.gear.class!==c||!s.owned.includes(c)||s.lessons[c]||s.gold<schools[c][0][1])return false;
 s.gold-=schools[c][0][1];s.lessons[c]=true;return true
}
function earnMarks(s,boss){
 const c=s.gear.class;
 if(!c)return;
 const old=s.marks[c]||0,next=Math.min(300,old+(boss?3:1));
 s.marks[c]=next;s.result.marks=next-old;s.result.talent=Math.floor(next/10)>Math.floor(old/10)
}

const storyFoes=[null,8,9,10,8,9,10];
const chapterGold=[4,10,15,25,30,38,55];
function canPledge(s){
 const id=storyFoes[s.chapter];
 return !!id&&s.home&&!s.run&&!s.seal&&eligible(s).includes(id)
}
function pledge(s){
 if(!canPledge(s))return false;
 s.pledged=!s.pledged;return true
}
function finishChapter(s){
 if(!s.home||s.run||s.chapter>=storyFoes.length)return false;
 if(s.chapter===0?s.wins<3:!s.seal)return false;
 s.gold+=chapterGold[s.chapter++];s.pledged=false;s.seal=false;
 if(s.chapter===7)s.sky='aurora';
 return true
}
function sealTurn(r,move,brace,dmg){
 if(!r.story)return dmg;
 if(r.id===8){
  if(r.open)dmg*=2;
  r.open=false;
  if(move.name==='Verdant breath'){
   r.breaths++;r.open=brace
  }
  if(r.breaths<2)dmg=Math.min(dmg,Math.max(0,r.e-1))
 }
 if(r.id===9&&!r.dispelled){
  const limit=Math.ceil(r.max*.4);
  if(r.mirror){
   if(brace){r.dispelled=true;r.mirror=false}
   return 0
  }
  if(r.e-dmg<=limit){r.mirror=true;dmg=r.e-limit}
 }
 if(r.id===10&&r.cracks<2){
  if(move.name==='Crownfall'){
   r.heat=0;
   if(brace)r.cracks++
  }else if(dmg&&!brace)r.heat++;
  if(r.cracks<2)dmg=Math.min(Math.ceil(dmg/2),Math.max(0,r.e-1))
 }
 return dmg
}

const spellPaths={
 spark:[5,['Flashfire','Costs 2 less MP'],['Kindling','Mark the target for 50% more damage on the next hit']],
 ice:[5,['Deep Freeze','Reduce incoming damage by 50% instead of 20%'],['Shatter','Deal 18 extra damage against heavy attacks']],
 mend:[8,['Renewal','Shorten cooldown by one turn'],['Sanctuary','Also Rally this turn']],
 shock:[6,['Conduct','Restore 4 MP when the hit lands'],['Overload','The next hit deals double damage instead of 1.5×']],
 comet:[10,['Twin Suns','Deal 24 extra damage at full MP'],['Afterglow','Restore 12 HP on hit']],
 siphon:[8,['Blood Moon','Heal for the full damage dealt'],['Hollow Star','Costs 4 less MP']]
};
function spellInfo(s,k){
 const path=s.paths[k]||0,[name,,,desc,mp,base]=wares[k],def=spellPaths[k];
 const power=base+(path?def[0]:0),cost=mp+(starEffects(s).key3?2:0)-(path===2&&k==='spark'?2:path===3&&k==='siphon'?4:0);
 const rank=['I','II','III','III'][path],option=path>=2?def[path-1]:null;
 const text=k==='mend'?'Restore '+power+' base HP':k==='ice'&&path===2?'Frost • halve incoming damage':
  k==='shock'&&path===3?'Next hit deals double damage':k==='siphon'&&path===2?'Heal for damage dealt':desc;
 return {rank,cost,power,path,text,title:name+' '+rank+(option?' · '+option[0]:'')}
}
function tuition(s,k){
 const path=s.paths[k]||0;
 return path===0?[5,25]:path===1?[20,75]:[20,15]
}
function specialize(s,k,next){
 if(!s.home||s.run||!spellPaths[k]||!s.owned.includes(k))return false;
 const [uses,price]=tuition(s,k),old=s.paths[k]||0;
 if((s.casts[k]||0)<uses||s.gold<price||next===old||!(old?[2,3]:[1]).includes(next))return false;
 s.gold-=price;s.paths[k]=next;return true
}

const trialNames=['Normal','Embers','Glass','Silence'];
const trialRules=[
 'Standard encounters and rewards.',
 'Each turn adds 4 damage to the next enemy attack, stacking until you Rally.',
 'Enemies also ignore half your armor.',
 'Healing and revival are also disabled. Mana recovery still works.'
];
function setTrial(s,n){
 if(s.run||!s.home||!Number.isInteger(n)||n<0||n>3||n&&(!s.owned.length||s.wins<25))return false;
 s.trial=n;return true
}
function trialHP(base,n){
 return n?Math.round(base*(1+n*.65))+40*n:base
}

// The Star Loom. Stable IDs are persisted, coordinates are only for display.
const paths=[
 ['Steel','#f19b6f','blade','power','opening','cleave','Giant Heart','+35% strike damage, −20% maximum HP'],
 ['Fortune','#ffd56c','coin','crit','critical','lucky','Loaded Dice','Strike rolls twice, keeps the higher roll and cannot crit'],
 ['Wilds','#9ddc85','antler','life','heal','beast','Blood Price','Strikes and spells heal 4 HP, but potions disabled'],
 ['Storm','#62dce8','shock','focus','spark','surge','Overcharge','+35% spell damage, spells cost 2 more MP'],
 ['Moon','#be9dfa','crescent','mana','channel','moon','Moonwell','Rally fills MP but loses its damage bonus'],
 ['Dawn','#ff9bbb','sun','armor','rally','dawn','First Light','+75% damage on turn one, −10% thereafter']
];
const perks={
 power:['Edge','+1 physical power',1],opening:['Quick Draw','+5 opening damage',5],cleave:['Execution','+6 damage against foes below 35% HP',6],
 crit:['Precision','+2% critical chance',2],critical:['Shatter','+8 damage on critical hits',8],lucky:['High Stakes','+1 to minimum strike damage',1],
 life:['Roots','+5 maximum HP',5],heal:['Sap','+2 HP on Rally',2],beast:['Bond','+4 power with a pet',4],
 focus:['Insight','+1 Focus',1],spark:['Wildfire','+5 fire damage',5],surge:['Arc Current','+5 damage with non-fire spells',5],
 mana:['Reservoir','+2 MP after learning magic',2],channel:['Current','+1 MP on Rally',1],moon:['Moonrise','+5 spell damage on even turns',5],
 armor:['Resolve','+3 armor',3],rally:['War Cry','+10% Rally bonus',10],dawn:['Reprisal','+6 damage against heavy moves',6]
};
const stars={},links=[];
function link(a,b){
 stars[a].near.push(b);stars[b].near.push(a);links.push([a,b])
}
function makeStar(id,x,y,branch,key,cost,title,info){
 stars[id]={id,x,y,branch,key,cost,title,info,near:[]};return id
}
makeStar('root',900,900,0,'root',0,'Runevale','Select a connected star or plan a route. Gain 3 points per level.')
paths.forEach(([family,color,icon,small,left,right,name,info],b)=>{
 const angle=b*Math.PI/3-Math.PI/2,cos=Math.cos(angle),sin=Math.sin(angle);
 function add(tag,r,d,key,cost=2){
  const [title,desc]=perks[key]||[name,info];
  return makeStar(b+tag,900+cos*r-sin*d,900+sin*r+cos*d,b,key,cost,title,desc)
 }
 const entry=add('a',90,0,small,1),fork=add('b',177,0,small);
 link('root',entry);link(entry,fork);
 let last=fork;
 for(let tier=0;tier<2;tier++){
  const origin=177+310*tier;
  const join=add('j'+tier,origin+310,0,small,2);
  for(const sign of [-1,1]){
   const tag=(sign<0?'l':'r')+tier,side=sign<0?left:right;
   const near=paths[(b+sign+6)%6][3];
   const trail=[last,add(tag+'a',origin+61,sign*60,small),add(tag+'b',origin+152,sign*98,side,4),
    add(tag+'c',origin+246,sign*60,near),join];
   for(let i=1;i<trail.length;i++)link(trail[i-1],trail[i]);
   const tip=add(tag+'d',origin+182,sign*(tier?214:169),tier?side:near,tier?4:2);
   link(trail[2],tip);
   if(tier){
    const arc=add(tag+'e',origin+90,sign*205,small);
    link(tip,arc);link(arc,trail[1])
   }
  }
  last=join
 }
 const cap=add('key',861,0,'key'+b,6);
 link(last,cap)
});
for(let b=0;b<6;b++){
 const next=(b+1)%6;
 link(b+'r0d',next+'l0d');
 const angle=b*Math.PI/3-Math.PI/3;
 const bridge=makeStar(b+'bridge',900+710*Math.cos(angle),900+710*Math.sin(angle),b,'life',2,'Wayfarer','+5 maximum HP');
 link(b+'r1d',bridge);link(bridge,next+'l1d')
}
const spent=ids=>ids.reduce((sum,id)=>sum+stars[id].cost,0);
const points=s=>3*(s.level-1)-spent(s.stars);
function route(s,target){
 if(!stars[target]||target==='root'||s.stars.includes(target))return [];
 const dist=new Map(['root',...s.stars].map(id=>[id,0])),prev={},seen=new Set();
 while(dist.size){
  let current=null,cost=Infinity;
  for(const [id,d] of dist)if(d<cost){current=id;cost=d}
  dist.delete(current);seen.add(current);
  if(current===target){
   const out=[];
   for(let i=current;prev[i];i=prev[i])out.unshift(i);
   return out
  }
  for(const id of stars[current].near){
   const d=cost+stars[id].cost;
   if(!seen.has(id)&&d<(dist.get(id)??Infinity)){dist.set(id,d);prev[id]=current}
  }
 }
 return []
}
function connected(ids){
 const seen=new Set(['root']);
 for(const id of seen)for(const n of stars[id].near)if(ids.includes(n))seen.add(n);
 return seen.size===ids.length+1
}
function editStars(s,id){
 if(s.run||!s.home)return false;
 if(id==='reset'){s.stars=[];return true}
 if(!Object.hasOwn(stars,id)||id==='root')return false;
 if(s.stars.includes(id)){
  const rest=s.stars.filter(x=>x!==id);
  if(!connected(rest))return false;
  s.stars=rest;return true
 }
 const ids=route(s,id);
 if(!ids.length||spent(ids)>points(s))return false;
 s.stars.push(...ids);return true
}
function starEffects(s){
 const effects={};
 for(const id of s.stars){
  const key=stars[id].key;
  effects[key]=(effects[key]||0)+(perks[key]?.[2]||1)
 }
 return effects
}
function weaponSpread(power){return Math.max(1,Math.round(power*.21))}
function strikeRange(s,power){
 const spread=s.gear.hand?weaponSpread(wares[s.gear.hand][4]):0;
 return [Math.min(power+spread,Math.max(1,power-spread+(s.gear.hand?starEffects(s).lucky||0:0))),power+spread]
}
function strikeRoll(s,a){
 const [lo,hi]=strikeRange(s,a.hit);
 if(lo===hi)return lo;
 const draw=()=>lo+roll(s,hi-lo+1);
 return starEffects(s).key1?Math.max(draw(),draw()):draw()
}
for(const w of Object.values(wares)){
 if(w[1]==='hand'){
  const spread=weaponSpread(w[4]);
  w[3]=w[3].replace(/^\d+ (?:base damage|damage|power)/,(w[4]-spread)+'–'+(w[4]+spread)+' damage')
 }
}
const forgeCost=n=>[0,12,36,90,180,360][n];
const battlePay=(s,boss,tower)=>!s.wins?8:!s.owned.length?2:(4+Math.min(8,Math.floor(s.level/6)))*(boss?2:1)+Math.min(8,Math.floor(tower/4));
const fresh=(seed=Date.now())=>({name:'Hero',gold:0,xp:0,level:1,stars:[],trial:0,trials:[0,0,0,0],sets:[],casts:{},paths:{},chapter:0,pledged:false,seal:false,sky:"day",marks:{},lessons:{},talents:{},plans:{},owned:[],gear:{},bag:{},wins:0,kills:{},seen:{},last:[],seed:seed>>>0,run:null,result:null,home:true,mute:false,pin:null,pity:0,floor:0,dust:0,rank:{},claims:[],discover:0});
function roll(s,n){s.seed=(Math.imul(s.seed,1664525)+1013904223)>>>0;return Math.floor(s.seed*n/4294967296)}
function stats(s){
 const {relic:t,hand:h,body:b,guard:g,pet:p,class:c}=s.gear,e=starEffects(s),foc=e.focus||0,vigor=bonus(s,'vigor')+(t==='frost'?7:0)+(wares[g]?.[4]||0),l=s.level;
 const magic=s.owned.some(k=>wares[k][1]==='spell');
 return {hp:Math.round((52+2*vigor+(e.life||0)+bonus(s,'hp')+(g==='glacier'?16:0)+(p==='turtle'?30:0)+(t==="heart"?24:t==="skull"?-12:0)+6*(l-1)+(b==='dusk'?18:0)+(p==='moss'?20:0))*(e.key0 ? .8 : 1)),
 mp:magic?12+(e.mana||0)+bonus(s,'mp')+(h==='crescent'?4:0)+(t==="shell"?8:0)+Math.floor(foc/2)+(c==='mage'?6:0):0,
 hit:Math.round(bonus(s,'hit')+(p?bonus(s,'pet'):0)+(h?wares[h][4]:6+Math.floor((l-1)/4))+(t==='claw'?4:0)+(e.power||0)+(p?e.beast||0:0)+(c==='warrior'?6:0)+(p==='lynx'?5:0)+(s.rank[h]||0)*2),
 armor:(e.armor||0)+bonus(s,'armor')+(p==='turtle'?12:0)+(t==="frost"?10:0)+(wares[b]?.[4]||0)+(s.rank[b]||0)*6,vigor,
 focus:foc+bonus(s,'focus')+(h==='crescent'?13:h==='cane'?4:0)+(p==='owl'?14:0)+(t==="skull"?20:0)+(h==='wand'?4:0)+(b==='storm'?8:0)+(c==='mage'?10:0),
 crit:Math.min(65,bonus(s,'crit')+(h==='saber'?12:0)+(p==='bee'?10:0)+(t==="feather"?15:0)+(e.crit||0)+(c==='ranger'?25:0))};
}
const need=s=>10*(s.level+3);
function buy(s,k){
 const w=wares[k];if(!w||s.run||s.gold<w[2]||s.owned.includes(k)||s.level<({class:5,pet:10}[w[1]]||1))return false;
 if(planNeeded(s,k))return false;
 s.gold-=w[2];
 if(w[1]==='bag')s.bag[k]=(s.bag[k]||0)+1;
 else{s.owned.push(k);if(w[1]!=='spell')s.gear[w[1]]=k}
 return true;
}
function eligible(s){return monsters.map((_,i)=>i).filter(i=>monsters[i][2]===0||s.owned.length&&s.wins>=monsters[i][2])}
function begin(s,mode='normal'){
 if(s.run)return;
 const ids=eligible(s),novice=!s.owned.length;
 let pool=ids.filter(i=>!s.last.slice(ids.length>=8?-3:-1).includes(i));
 const unseen=pool.filter(i=>!s.seen[i]);
 let id;
 if(mode==='retry'&&s.result&&!s.result.won)return Object.assign(s,{home:false,run:s.result.initial,result:null});
 if(mode==='tower'&&(s.wins<10||novice))return;
 const story=mode==='normal'&&s.pledged&&canPledge(s);
 if(story){id=storyFoes[s.chapter];s.pledged=false}
 else if(mode==='tower'&&(s.floor+1)%5===0)id=legends[Math.floor(s.floor/5)%legends.length];
 else if(pool.includes(s.pin)&&(s.pity>=7||roll(s,100)<20))id=s.pin;
 else if(unseen.length&&(s.discover>=4||roll(s,100)<40))id=unseen[roll(s,unseen.length)];
 else id=pool[roll(s,pool.length)];
 const scale=novice?0:Math.min(s.level-1,99),tower=mode==='tower'?s.floor+1:0;
 const echo=story&&s.chapter>=4;
 const trial=story||tower?0:s.trial;
 const max=trialHP(Math.round(monsters[id][1]*1.12)+10+scale*7+Math.max(0,Math.min(scale,24)-7)*9+tower*7+(echo?80:0),trial);
 let a=stats(s);
 s.run={id,trial,embers:0,story,echo,breaths:0,heat:0,cracks:0,turn:1,max,e:max,h:a.hp,m:a.mp,tower,scale,cd:0,mark:false,note:monsters[id][0]+' answers the bell.'};
 s.home=false;s.result=null;
}
function intent(s,brace=false,chill=false){
 const r=s.run,a=stats(s),moves=monsters[r.id][3].split('|');
 const cycle=r.story&&r.id===10&&r.cracks<2?(r.heat>=3?2:(r.turn-1)%2):(r.turn-1)%moves.length;
 const [name,value]=moves[cycle].split(':');
 const heavy=+value>=12,raw=+value?+value+(name==='Feast'&&r.h<a.hp/2?12:0)+(r.trial?4*r.embers+4*r.trial:0)+(r.echo?6:0)+Math.floor(r.scale*.62+r.tower*.9):0;
 const hit=Math.round(raw*(40+4*s.level)/(40+4*s.level+a.armor*(r.trial>=2?.5:1))*.58*(chill?(s.paths.ice===2?.5:.8):1));
 return {name,heavy,hit:Math.max(raw?1:0,hit)};
}
function action(s,k){
 const r=s.run;if(!r||s.home)return false;
 const e=starEffects(s),a=stats(s),g=s.gear,w=wares[k],sig=k==='signature',c=g.class,
  magic=w?.[1]==='spell'?spellInfo(s,k):null,path=magic?.path,
  brace=k==='brace'||k==='mend'&&path===3||sig&&(c==='warrior'||c==='paladin'),move=intent(s,brace,k==='ice');
 if(r.trial===3&&(k==='mend'||k==='tonic'))return false;
 const relic=g.relic,spell=w?.[1]==='spell'&&k!=='mend',full=r.m===a.mp;
 if(sig&&(!c||!s.lessons[c]||r.used))return false;
 let dmg=0,heal=0,label='',crit=false;
 if(sig){
  r.used=true;label=schools[c][0][0];
  if(c==='warrior')dmg=strikeRoll(s,a)+10+a.vigor;
  if(c==='mage'){dmg=14+a.focus;r.m+=8}
  if(c==='ranger')dmg=strikeRoll(s,a);
  if(c==='necro')dmg=12+a.focus;
  if(c==='paladin')heal=18;
 }else if(k==='hit'){
  dmg=strikeRoll(s,a)+(g.hand==='fang'&&r.e<=r.max/2?5:0);label=g.hand?'Strike':'Punch';
  if(g.hand==='comb'&&r.braced)dmg+=10;
  if(g.hand==='coral'&&move.heavy)dmg+=14;
  if(g.hand==='hook'&&r.h<a.hp/2)heal+=8;
  if(g.hand==='astral'&&r.turn%3===0)dmg+=25;
  if(g.pet==='fox'&&r.casting)dmg+=8;
  if(g.hand==='sun'||g.hand==='cane')r.m+=2;if(g.hand==='crown')heal=3;
  if(r.id===4&&r.turn%3===2)move.hit+=3;
 }else if(k==='brace'){label='Rally'}
 else if(magic&&s.owned.includes(k)&&r.m>=magic.cost){
  if(k==='mend'&&(r.cd||r.h===a.hp))return false;
  label=w[0];r.m-=magic.cost;
  s.casts[k]=(s.casts[k]||0)+1;
  if(s.casts[k]===tuition(s,k)[0]&&path<2)r.study=k;
  if(k==='mend'){heal=Math.round(magic.power+.5*a.focus);r.cd=path===2?2:3}
  else{
   dmg=magic.power+.8*a.focus;
   if(k==='ice'&&path===3&&move.heavy)dmg+=18;
   if(k==='comet'&&path===2&&full)dmg+=24;
   if(['spark','comet'].includes(k)){if(g.pet==='finch')dmg+=6;if(g.pet==='fox')dmg+=12;if(r.id===9)dmg*=1.5}
   if(k==='ice'&&r.id===10)dmg*=1.5;

  }
 }else if(w?.[1]==='bag'&&s.bag[k]>0&&!e.key2){s.bag[k]--;heal=w[4];label=w[0];if(k==='elixir')r.m+=8}
 else return false;
 const low=r.h<a.hp/2;
 if(low)heal+=bonus(s,'lowHeal');
 if(brace){
  r.m+=e.key4?a.mp:3+bonus(s,'channel')+(e.channel||0);
  heal+=e.heal||0;
  heal+=bonus(s,'guardHeal')+(c==='paladin'?5:0);
  dmg+=bonus(s,'counter')+(g.body==='ember'?4:0);
  if(relic==='cap')heal+=4;
  if(g.guard==='leaf')heal+=3;
  if(g.guard==='flare')dmg+=9;
  if(move.name==='Glow')r.m+=4;
  dmg+=({Venom:10,Pounce:18,Thunder:20,'Dive sting':12,Stampede:16,'Siege wave':30,Starfall:32})[move.name]||0;
 }
 if(dmg&&!brace){
  const fire=k==='spark'||k==='comet';
  if(r.turn===1)dmg+=bonus(s,'opening')+(e.opening||0);
  if(r.e<r.max*.35)dmg+=e.cleave||0;
  if(move.heavy)dmg+=e.dawn||0;
  if(g.guard==='clock'&&r.turn%4===0)dmg+=12;
  if(spell){
   dmg+=fire?e.spark||0:e.surge||0;
   if(r.turn%2===0)dmg+=e.moon||0
  }
  if(r.e<=r.max/2)dmg+=bonus(s,'finish');
  if(low)dmg+=bonus(s,'rage');
  if(r.braced)dmg+=bonus(s,'judgment');
  if(g.pet&&r.turn%2===0)dmg+=bonus(s,'pack');
  if(fire)dmg+=bonus(s,'fire');
  if(k==='ice')dmg+=bonus(s,'ice');
  if(k==='siphon')dmg+=bonus(s,'night');
  if(spell&&full)dmg+=bonus(s,'full');
  if(spell&&r.casting)dmg+=bonus(s,'repeat');
  if(relic==='lion'&&k==='hit'&&r.h<a.hp/2)dmg+=15;
  if(relic==='antler'&&r.turn===1&&k==='hit')dmg*=2;
  if(relic==='wick'&&fire)dmg+=12;
  if(relic==='eye'&&r.turn%3===0)dmg*=2;
  if(['Shell lock','Carapace'].includes(move.name))dmg/=2;
  if(['Omen','Cackle','Exhausted'].includes(move.name))dmg*=2;
  if(move.name==='Vanish'&&k==='hit'||move.name==='Hide'&&k!=='hit')dmg=0;
  if([21,27].includes(r.id)&&fire)dmg*=1.5;
  if(r.id===25&&k==='shock'||r.id===28&&k==='ice')dmg*=2;
  if(k==='shock'&&g.hand==='mallet')dmg+=18;
  if(k==='hit'&&['Ink cloud','Parry'].includes(move.name))dmg/=2;
  if(k==='shock'&&move.name==='Charge core')dmg*=3;
  if(k==='ice'&&[41,46].includes(r.id))dmg*=2;
  if(['Rally','Unfurl','Hive call'].includes(move.name))dmg*=2;
  if(['Curl','Bastion'].includes(move.name))dmg/=4;
  if(move.name==='Blank page')dmg*=3;
  if(move.name==='Mirage'&&k==='hit'||move.name==='Ash veil'&&spell)dmg=0;
  if(!dmg)heal=0;
 }
 if(dmg&&!brace){
  if(r.braced&&!e.key4)dmg*=1.5+(e.rally||0)/100;
  if((k==='hit'&&e.key0)||(spell&&e.key3))dmg*=1.35;
  if(e.key5)dmg*=r.turn===1?1.75:.9;
  crit=!(k==='hit'&&e.key1)&&roll(s,1000)<a.crit*10;dmg=Math.round(dmg*(crit?(relic==='sting'?2:1.5):1)*(r.mark===2?2:r.mark?1.5:1));
  r.mark=k==='shock'&&path===3?2:k==='shock'||k==='spark'&&path===3||sig&&c==='ranger';
  if(crit)dmg+=bonus(s,'critical')+(e.critical||0);
 }
 dmg=sealTurn(r,move,brace,dmg);
 if(dmg&&!brace){
  if(k==='siphon')heal+=path===2?dmg:Math.floor(dmg/2);
  if(k==='comet'&&path===3)heal+=12;
  if(k==='shock'&&path===2)r.m+=4;
  if(sig&&c==='necro')heal+=Math.floor(dmg/2);
  heal+=bonus(s,'drain')+(e.key2?4:0);
  if(crit&&g.pet==='bee')heal+=5;
  if(relic==='wing')heal+=2;
  if(g.class==='necro')heal+=3;
 }
 if(sig&&c==='paladin')r.mark=true;
 const priorBrace=r.braced;
 if(move.name==='Meteor bite'&&!brace)r.m=Math.max(0,r.m-4);
 if(g.pet==='owl'&&r.turn%2===0)r.m+=3;
 r.braced=brace;r.casting=spell&&dmg>0;
 if(r.trial===3)heal=0;
 if(r.trial)r.embers=brace?0:r.embers+1;
 r.e=Math.max(0,r.e-dmg);r.h=Math.min(a.hp,r.h+heal);r.m=Math.min(a.mp,r.m);
 const incoming=r.e?move.hit:0;r.h=Math.max(0,r.h-incoming);
 const fireHit=(k==='spark'||k==='comet')&&dmg>0;
 const recovery=move.name==='Sprout'&&!fireHit?5:move.name==='Bloom'&&!dmg?10:
  move.name==='Rewind gears'&&!priorBrace?25:move.name==='Honeycomb'&&!fireHit?18:
  ['Drain','Tithe'].includes(move.name)?incoming:move.name==='Regrow'?6:move.name==='Rekindle'?15:0;
 const gained=r.e?Math.min(r.max-r.e,recovery):0;
 r.e+=gained;
 let revived=false;
 if(!r.h&&r.trial!==3&&relic==='phoenix'&&!r.revived){r.revived=true;revived=true;r.h=12}
 r.note=label+(crit?'! Critical':'')+(dmg?' −'+dmg:'')+(heal?' +'+heal+' HP':'')+'  ·  '+(r.e?move.name+' −'+incoming:'Victory!')+(gained?' · Foe +'+gained+' HP':'')+(revived?' · Phoenix!':'');
 r.turn++;if(r.cd)r.cd--;
 if(!r.h||!r.e)resolveFight(s);
 return {dmg,incoming,heal};
}
function resolveFight(s){
 const r=s.run,id=r.id,won=!r.e,boss=legends.includes(id),a=stats(s);
 let gold=0,xp=0,dust=0,level=s.level;
 s.result={won,id,trial:r.trial,study:r.study,tower:r.tower,initial:{...r,embers:0,study:null,breaths:0,open:false,mirror:false,dispelled:false,heat:0,cracks:0,used:false,braced:false,casting:false,revived:false,h:a.hp,m:a.mp,e:r.max,turn:1,mark:false,cd:0,note:'Another chance.'}};
 if(won){
  gold=battlePay(s,boss,r.tower);xp=boss?30:10;dust=s.owned.length?(boss?4:1):0;
  if(r.trial){
   s.trials[r.trial]++;gold=Math.floor(gold*(1+.25*r.trial));xp+=10*r.trial;dust+=2*r.trial
  }
  if(s.gear.relic==='coin')gold+=Math.floor(gold/4);
  if(s.gear.relic==='scarab')dust+=2;
  s.gold+=gold;s.xp+=xp;s.dust+=dust;s.wins++;s.kills[id]=(s.kills[id]||0)+1;
  if(r.story)s.seal=s.result.seal=true;
  unlockPlan(s,id);earnMarks(s,boss);
  s.floor=Math.max(s.floor,r.tower);s.pity=id===s.pin?0:s.pity+1;
  while(s.level<100&&s.xp>=need(s)){s.xp-=need(s);s.level++}
 }
 s.last=[...s.last,id].slice(-3);s.discover=s.seen[id]?s.discover+1:0;s.seen[id]=true;
 Object.assign(s.result,{gold,xp,dust,levels:s.level-level});s.run=null;
}
if(typeof module!=='undefined')module.exports={stars,route,points,spent,editStars,strikeRange,strikeRoll,fresh,action,begin,buy,stats,eligible,wares,monsters,intent,schools,train,study,available,resetTree,rankOf,pledge,finishChapter,specialize,spellInfo,spellPaths,setTrial,plansByFoe};
function rangeText(state,a){
 const [lo,hi]=strikeRange(state,a.hit);return lo===hi?String(lo):lo+'–'+hi
}
