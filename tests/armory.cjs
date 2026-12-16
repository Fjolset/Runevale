const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const context=vm.createContext({assert});
vm.runInContext(['engine.js','armory.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n')+`
const s=fresh(11),box={};
const tone=()=>{},save=()=>{},draw=()=>{},nameOf=k=>wares[k]?.[0];
drawArmory=()=>{};
for(const k in wares)assert(itemArt(k),'Missing icon '+k);
openArmory(0);
assert.equal(catalog().length,12);
assert.equal(new Set(catalog().map(k=>itemArt(k))).size,12);
assert.equal(differences('blade').includes('+4 Power'),true);
assert.equal(stats(s).hit,6);
assert.deepEqual(s.gear,{});
selection='blade';applyItem('blade');assert.equal(s.gold,0);assert.equal(s.owned.length,0);
s.gold=8;applyItem('blade');assert.equal(s.gold,0);assert.equal(stats(s).hit,10);
openArmory(-1);assert(!detail(null).includes('Empty inventory'));
selection='blade';applyItem('blade');assert.equal(stats(s).hit,6);assert(catalog().includes('blade'));
selection='blade';applyItem('blade');assert.equal(stats(s).hit,10);
openArmory(4,'blade');s.gold=8;s.dust=3;applyItem('blade');assert.equal(stats(s).hit,12);assert.equal(s.dust+s.gold,0);
openArmory(1,'spark');s.gold=8;applyItem('spark');assert.equal(stats(s).mp,12);
openArmory(2,'tonic');s.gold=8;applyItem('tonic');applyItem('tonic');assert.equal(s.bag.tonic,2);
openArmory(0);filterKey='budget';assert.deepEqual(catalog(),[]);
openArmory(5,"claw");assert.equal(catalog().length,16);assert.equal(new Set(catalog().map(k=>itemArt(k))).size,16);
assert(detail("claw").includes("Ruby Snapper"));s.gold=20;applyItem("claw");assert.equal(s.gold,20);
s.plans.claw=true;applyItem("claw");assert.equal(s.gear.relic,"claw");assert.equal(s.gold,0);
openArmory(-1,"claw");filterKey="gear";assert(catalog().includes("claw"));applyItem("claw");assert(!s.gear.relic);
`,context);
console.log('PASS: icon coverage, preview, economy, equipment, forging, magic and consumables')
