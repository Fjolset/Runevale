const {plansByFoe,fresh,action,begin,buy,stats,eligible,wares,monsters,intent}=require('../engine.js');
const assert=require('node:assert/strict');
let found=new Set();
for(let seed=1;seed<200;seed++){
 let s=fresh(seed);
 assert.equal(s.gold+stats(s).mp+s.owned.length,0);
 assert.deepEqual(s.gear,{});
 assert.equal(buy(s,'spark'),false);
 begin(s);found.add(s.run.id);
 assert(!action(s,'spark'));
 for(let i=0;s.run&&i<10;i++)action(s,intent(s).heavy?'brace':'hit');
 assert(s.result.won);assert.equal(s.gold,8);
 s=JSON.parse(JSON.stringify(s));action(s,'hit');assert.equal(s.gold,8);
 s.home=true;assert(buy(s,'spark'));assert.equal(stats(s).mp,12);assert.equal(s.gold,0);
 begin(s);assert(action(s,'spark'));assert.equal(s.run.m,8);
 let copy=JSON.parse(JSON.stringify(s));action(copy,'hit');action(s,'hit');assert.deepEqual(copy,s)
}
assert.equal(found.size,4)
let s=fresh(42);
for(let i=0;i<100000;i++){
 let prev=s.last.at(-1);begin(s);assert.notEqual(s.run.id,prev);
 while(s.run)action(s,'hit')
 assert(s.result.won)
}
assert.equal(s.level,100);assert.equal(eligible(s).length,4);
for(let k in wares){if(plansByFoe.includes(k))continue;assert(buy(s,k));if(wares[k][1]!=='bag')assert(!buy(s,k))}
assert.equal(eligible(s).length,48)
for(let i=0;i<100;i++){begin(s);assert(s.run);action(s,'brace');assert(s.run.turn===2);s.run=null}
console.log('PASS: all novice duels, purchases, mana, reload, 100000 battles, level cap and gear.')
const relics=Object.keys(wares).filter(k=>wares[k][1]==='relic');
assert.equal(relics.length,16);
for(let id=16;id<32;id++){
 const hero=fresh(id);hero.gold=10000;hero.wins=100;
 buy(hero,'blade');const key=relics[id-16];assert(!buy(hero,key));
 for(let n=0;n<3;n++){
  hero.pin=id;hero.pity=7;hero.last=[];begin(hero);assert.equal(hero.run.id,id);
  hero.run.e=1;action(hero,'hit');assert(hero.result.won);
  const gold=hero.gold;assert(!action(hero,'hit'));assert.equal(hero.gold,gold);
 }
 assert(hero.plans[key]);assert(buy(hero,key));assert.equal(hero.gear.relic,key);
 assert(!buy(hero,key));assert.deepEqual(JSON.parse(JSON.stringify(hero)).plans,hero.plans);
}
console.log('PASS: 16 hunts, guaranteed blueprints, commissions and reward persistence')
const {schools,train,study,available,resetTree,rankOf}=require('../engine.js');
for(const c of Object.keys(schools)){
 const h=fresh(50);h.gold=10000;
 assert(!study(h,c));assert(!buy(h,c));h.level=5;assert(buy(h,c));
 assert(!train(h,0));assert(!resetTree(h));assert.equal(available(h),0);
 h.wins=60;h.pin=8;h.pity=7;begin(h);
 assert(!study(h,c));assert(!action(h,'signature'));h.run.e=1;action(h,'hit');
 assert.equal(h.marks[c],3);assert(!action(h,'hit'));assert.equal(h.marks[c],3);
 h.home=true;assert(study(h,c));assert(!study(h,c));
 h.marks[c]=9;h.pin=16;h.pity=7;begin(h);h.run.e=1;action(h,'hit');
 assert.equal(available(h),1);assert(h.result.talent);h.home=true;
 assert(!train(h,1));assert(train(h,0));assert(!train(h,0));
 h.marks[c]=300;assert.equal(available(h),29);
 for(let i of [0,1,4,2,5,3]){
  for(let n=rankOf(h,i);n<5;n++)assert(train(h,i));
  assert(!train(h,i));
 }
 assert.equal(available(h),0);assert(!train(h,7));
 begin(h);assert(!resetTree(h));assert(action(h,'signature'));assert(!action(h,'signature'));
 const saved=JSON.parse(JSON.stringify(h));assert.equal(rankOf(saved,3),5);
 h.run=null;h.home=true;assert(resetTree(h));assert.equal(available(h),30);
 h.gear={};assert.equal(available(h),0);begin(h);assert(!action(h,'signature'))
}
console.log('PASS: class mastery, prerequisites, spending limit, techniques, resets and switching')
const {pledge,finishChapter}=require('../engine.js');
const story=fresh(33);
assert(!finishChapter(story));story.wins=3;assert(finishChapter(story));assert(!finishChapter(story));
story.level=12;story.gold=10000;story.wins=55;assert(!pledge(story));
for(const key of ['crown','dusk','aegis'])assert(buy(story,key));
assert(require("../engine.js").editStars(story,"2j1"));
for(const id of [8,9,10,8,9,10]){
 assert(pledge(story));assert(pledge(story));assert(!story.pledged);assert(pledge(story));
 begin(story);assert.equal(story.run.id,id);assert(!pledge(story));
 if(id===10){
  story.run.h=1;action(story,'hit');assert(!story.result.won);begin(story,'retry');assert.equal(story.run.cracks,0)
 }
 for(let turn=0;turn<40&&story.run;turn++){
  const r=story.run,m=intent(story);
  action(story,r.mirror||m.heavy?'brace':'hit');
 }
 assert(story.result?.won,'story victory '+id);assert(story.result.seal);
 assert(!finishChapter(story));story.home=true;assert(finishChapter(story));assert(!finishChapter(story));
}
assert.equal(story.chapter,7);assert(!pledge(story));assert(!story.gear.class);
console.log('PASS: story gates, retries, three seals and echoes without a class')
const {specialize,spellInfo,spellPaths}=require('../engine.js');
for(const k of Object.keys(spellPaths)){
 const h=fresh(71);h.gold=1000;assert(!specialize(h,k,1));buy(h,k);
 assert(!specialize(h,k,1));h.wins=60;h.pin=31;h.pity=7;begin(h);
 h.run.h=10;assert(action(h,k));assert.equal(h.casts[k],1);assert(!specialize(h,k,1));
 h.home=true;h.run=null;h.casts[k]=5;assert(specialize(h,k,1));
 assert.equal(spellInfo(h,k).power,wares[k][5]+spellPaths[k][0]);assert(!specialize(h,k,2));
 h.casts[k]=20;assert(specialize(h,k,2));assert(!specialize(h,k,2));
 const gold=h.gold;assert(specialize(h,k,3));assert.equal(h.gold,gold-15);assert.equal(spellInfo(h,k).rank,'III');
 const copy=JSON.parse(JSON.stringify(h));assert.deepEqual(spellInfo(copy,k),spellInfo(h,k))
}
console.log('PASS: paid lessons, cast requirements, rank III choices and relearning')
function trained(key,path){
 const h=fresh(71);h.gold=1000;h.wins=60;h.pin=31;h.pity=7;buy(h,key);
 h.casts[key]=20;specialize(h,key,1);specialize(h,key,path);begin(h);
 h.run.h=14;
 return h
}
for(const key of Object.keys(spellPaths)){
 for(const path of [2,3]){
  const h=trained(key,path),r=h.run;
  if(key==='ice')r.turn=2;
  const out=action(h,key);
  const expected={spark:[17,17],ice:[14,32],shock:[14,14],mend:[0,0],siphon:[28,28],comet:[66,42]};
  assert.equal(out.dmg,expected[key][path-2],key);
  if(key==='spark'){assert.equal(r.m,path===2?10:8);assert.equal(!!r.mark,path===3)}
  if(key==='ice')assert.equal(out.incoming,path===2?13:20);
  if(key==='shock'){assert.equal(r.m,path===2?11:7);assert.equal(action(h,'hit').dmg,path===2?9:12)}
  if(key==='mend'){assert.equal(r.cd,path===2?1:2);assert.equal(r.braced,path===3)}
  if(key==='comet')assert.equal(out.heal,path===2?0:12);
  if(key==='siphon'){assert.equal(out.heal,path===2?28:14);assert.equal(r.m,path===2?3:7)}
 }
}
console.log('PASS: all twelve spell specializations during combat')
const {setTrial}=require('../engine.js');
for(let tier=1;tier<=3;tier++){
 const h=fresh(96);assert(!setTrial(h,tier));h.wins=55;h.gold=2000;buy(h,'crown');
 h.pin=31;h.pity=7;assert(setTrial(h,tier));begin(h);
 const r=h.run;assert.equal(r.trial,tier);assert(!setTrial(h,0));
 r.h=16;action(h,'hit');assert.equal(r.h,tier>=3?16:19);assert.equal(r.embers,1);
 const first=intent(h).hit;r.h=1;action(h,'brace');assert.equal(r.embers,0);
 assert(first===Math.round((44+4+4*tier)*.58));assert(h.result&&!h.result.won);
 begin(h,'retry');assert.equal(h.run.embers,0);assert.equal(h.run.trial,tier);
 h.run.e=1;action(h,'hit');assert(h.result.won);assert.equal(h.trials[tier],1);
 assert.equal(h.result.gold,8+2*tier);assert.equal(h.result.xp,30+10*tier);
 h.home=true;h.chapter=1;pledge(h);begin(h);assert(!h.run.trial);assert(h.run.story);
 h.run=null;h.home=true;begin(h,'tower');assert(!h.run.trial);
 h.run=null;h.home=true;assert(setTrial(h,0));begin(h);assert(!h.run.trial);
}
console.log('PASS: Bell Trials, stacked rules, rewards, retries and isolation from story and Tower')
assert.equal(new Set(plansByFoe.filter(Boolean)).size,32);
assert.equal(new Set(monsters.map(m=>m[0])).size,48);
for(let id=32;id<48;id++){
 const h=fresh(id);h.level=10;h.gold=5000;buy(h,'blade');const k=plansByFoe[id];
 h.wins=monsters[id][2]-1;assert(!eligible(h).includes(id));h.wins++;
 assert(eligible(h).includes(id));assert(!buy(h,k));
 for(let n=0;n<3;n++){
  h.pin=id;h.pity=7;h.last=[];begin(h);assert.equal(h.run.id,id);
  h.run.e=1;action(h,'hit');assert(h.result.won);h.home=true
 }
 assert(h.plans[k]);assert(buy(h,k));assert.equal(h.gear[wares[k][1]],k);
 assert(!buy(h,k));assert(Object.values(stats(h)).every(Number.isFinite));
}
console.log('PASS: sixteen additional hunts, unlock gates, blueprints and purchases')
function hunt(id,k,turn=1){
 const h=fresh(50);h.gold=3000;h.level=10;h.wins=100;h.plans[k]=true;
 buy(h,'spark');buy(h,k);h.pity=7;h.pin=id;begin(h);h.run.turn=turn;return h
}
let duelist=hunt(43,'clock',3);duelist.run.e-=35;action(duelist,'brace');
const oldHP=duelist.run.e;action(duelist,'hit');assert.equal(duelist.run.e,oldHP-Math.round(1.5*(stats(duelist).hit+12)));
for(const [turn,multi,add] of [[5,3,0],[3,1,25]]){const h=hunt(47,"astral",turn),copy=structuredClone(h);assert.equal(action(h,"hit").dmg,multi*(require("../engine.js").strikeRoll(copy,stats(copy))+add))}
assert.equal(action(hunt(45,'flare',2),'brace').dmg,39);
assert.equal(action(hunt(34,'leaf',2),'brace').heal,3);
assert.equal(action(hunt(46,'saber',2),'hit').dmg,0);
assert.equal(action(hunt(46,'fox',4),'spark').dmg,0);
assert.equal(action(hunt(47,'fox'),'spark').dmg,24);
const owl=hunt(47,'owl',2);action(owl,'spark');assert.equal(owl.run.m,11);
assert.equal(stats(hunt(47,'turtle')).armor,12);
console.log('PASS: new enemy counters, item effects and companions')

const {stars,points,spent,route,editStars,strikeRange,strikeRoll}=require('../engine.js');
const build=fresh(71);build.level=12;build.gold=8;buy(build,'blade');
assert.deepEqual(strikeRange(build,10),[8,12]);
const rolls=()=>Array.from({length:500},()=>strikeRoll(build,stats(build)));
const seed=build.seed,series=rolls();build.seed=seed;assert.deepEqual(rolls(),series);
assert.deepEqual([...new Set(series)].sort((a,b)=>a-b),[8,9,10,11,12]);
assert.equal(Object.keys(stars).length,145);
for(const id in stars)if(id!=='root'){
 const path=route(build,id);assert.equal(path.at(-1),id);assert(editStars(build,id));
 assert.equal(points(build),33-spent(path));
 if(path.length>1)assert(!editStars(build,path[0]));
 assert(editStars(build,id));assert(editStars(build,'reset'))
}
assert(editStars(build,'0key'));assert(!editStars(build,'3key'));
begin(build);assert(!editStars(build,'reset'));assert(intent(build).hit>0);
assert.deepEqual(intent(build),intent(build,true));
const incoming=intent(build).hit;assert.equal(action(build,'brace').incoming,incoming);
assert(wares.crown[2]>=1500);
console.log('PASS: tree routes, refunds, replayable rolls, Rally and pricing')

function keystone(branch){
 const h=fresh(337);h.level=15;h.gold=100;h.wins=100;buy(h,'spark');buy(h,'tonic');
 if(branch!==null)assert(editStars(h,branch+'key'));
 h.pin=31;h.pity=7;begin(h);return h
}
const steel=keystone(0),plain=keystone(null);
assert(stats(steel).hp<stats(plain).hp);
assert(action(steel,'hit').dmg>action(plain,'hit').dmg);
const dice=keystone(1);checkLuckyRolls(dice);
function checkLuckyRolls(h){
 h.run=null;h.home=true;assert(buy(h,'blade'));
 const other=structuredClone(h);assert(editStars(other,'1key'));
 const draws=Array.from({length:300},()=>strikeRoll(other,stats(other)));
 const lucky=Array.from({length:150},()=>strikeRoll(h,stats(h)));
 assert(lucky.every((x,i)=>x===Math.max(draws[2*i],draws[2*i+1])))
}
const wild=keystone(2);assert(!action(wild,'tonic'));assert.equal(action(wild,'hit').heal,4);
const storm=keystone(3);assert.equal(spellInfo(storm,'spark').cost,6);
assert(action(storm,'spark').dmg>action(keystone(null),'spark').dmg);
const moon=keystone(4);moon.run.m=0;action(moon,'brace');assert.equal(moon.run.m,stats(moon).mp);
assert.equal(action(moon,'hit').dmg,stats(moon).hit);
const dawn=keystone(5);assert.equal(action(dawn,'hit').dmg,Math.round(stats(dawn).hit*1.75));
dawn.run.turn=3;assert.equal(action(dawn,'hit').dmg,Math.round(stats(dawn).hit*.9));
console.log('PASS: all six keystone effects')
