const {fresh,action,begin,buy,stats,eligible,wares,monsters,intent}=require('../engine.js');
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
for(let k in wares){if(wares[k][1]==='relic')continue;assert(buy(s,k));if(wares[k][1]!=='bag')assert(!buy(s,k))}
assert.equal(eligible(s).length,32)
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
story.level=12;story.gold=1000;story.wins=55;assert(!pledge(story));
for(const key of ['crown','dusk','aegis'])assert(buy(story,key));
story.stats=[12,0,0,21];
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
