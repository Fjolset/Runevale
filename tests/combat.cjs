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
