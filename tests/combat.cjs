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
for(let k in wares){assert(buy(s,k));if(wares[k][1]!=='bag')assert(!buy(s,k))}
assert.equal(eligible(s).length,16)
for(let i=0;i<100;i++){begin(s);assert(s.run);action(s,'brace');assert(s.run.turn===2);s.run=null}
console.log('PASS: all novice duels, purchases, mana, reload, 100000 battles, level cap and gear.')
