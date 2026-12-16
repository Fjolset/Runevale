const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const context=vm.createContext({assert});
vm.runInContext(['engine.js','armory.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n')+`
const s=fresh(11),box={};
const tone=()=>{},save=()=>{},draw=()=>{},nameOf=k=>wares[k]?.[0];
drawArmory=()=>{};
for(const k in wares)assert(itemArt(k),'Missing icon '+k);
openArmory(0);
assert.equal(catalog().length,24);
assert.equal(new Set(catalog().map(k=>itemArt(k))).size,24);
assert.equal(differences('blade').includes('6 → 8–12 damage'),true);
assert.equal(stats(s).hit,6);
assert.deepEqual(s.gear,{});
selection='blade';applyItem('blade');assert.equal(s.gold,0);assert.equal(s.owned.length,0);
s.gold=8;applyItem('blade');assert.equal(s.gold,0);assert.equal(stats(s).hit,10);
openArmory(-1);assert(!detail(null).includes('Empty inventory'));
selection='blade';applyItem('blade');assert.equal(stats(s).hit,6);assert(catalog().includes('blade'));
selection='blade';applyItem('blade');assert.equal(stats(s).hit,10);
openArmory(4,'blade');s.gold=12;s.dust=3;applyItem('blade');assert.equal(stats(s).hit,12);assert.equal(s.dust+s.gold,0);
openArmory(1,'spark');s.gold=8;applyItem('spark');assert.equal(stats(s).mp,12);
openArmory(2,'tonic');s.gold=8;applyItem('tonic');applyItem('tonic');assert.equal(s.bag.tonic,2);
openArmory(0);filterKey='budget';assert.deepEqual(catalog(),[]);
openArmory(5,"claw");assert.equal(catalog().length,16);assert.equal(new Set(catalog().map(k=>itemArt(k))).size,16);
assert(detail("claw").includes("Ruby Snapper"));s.gold=wares.claw[2];applyItem("claw");assert.equal(s.gold,wares.claw[2]);
s.plans.claw=true;applyItem("claw");assert.equal(s.gear.relic,"claw");assert.equal(s.gold,0);
openArmory(-1,"claw");filterKey="gear";assert(catalog().includes("claw"));applyItem("claw");assert(!s.gear.relic);
`,context);
console.log('PASS: icon coverage, preview, economy, equipment, forging, magic and consumables')

// Exercise the menu logic with the same renderer used for existing guest saves.
const elements={};
function element(){
 return {dataset:{},classList:{add(){},remove(){},toggle(){}},showModal(){this.open=true},close(){this.open=false}}
}
const oldHero={level:5,stats:[1,2,3,4],gear:{class:'mage'},owned:['mage','spark'],gold:300,wins:23};
let stored=JSON.stringify(oldHero);
const app=vm.createContext({assert,
 document:{getElementById:id=>elements[id]??=element(),querySelector:element},
 localStorage:{getItem:key=>key==='runevale2'?stored:null,setItem:(key,v)=>stored=v}
});
const scripts=['engine.js','armory.js','game.js'].map(f=>fs.readFileSync(f,'utf8')).join('\n');
vm.runInContext(scripts+`
hero();assert(box.innerHTML.includes("openLoom()"));assert.equal(points(s),12);assert(s.refunded);assert(!s.stats);assert(editStars(s,"0b"));assert.equal(points(s),9);
openTraining();assert(box.innerHTML.includes('Conduit'));assert.equal(s.gear.class,'mage');
s.casts.spark=19;openArmory(1,'spark');assert(box.innerHTML.includes('Spellcraft'));
spellSchool('spark');assert(box.innerHTML.includes('Study rank II'));takeLesson('spark',1);assert.equal(s.gold,275);
assert(box.innerHTML.includes('1 more casts required'));s.pin=16;s.pity=7;go();
choices('spell');assert(box.innerHTML.includes('Spark II'));action(s,'spark');action(s,'spark');
for(let turn=0;s.run&&turn<10;turn++)action(s,s.run.m>=4?"spark":"hit");
assert(s.result.won);result();assert(box.innerHTML.includes('Visit Arcanist'));visitLesson();
assert(box.innerHTML.includes('Kindling'));takeLesson('spark',3);
assert.equal(spellInfo(s,'spark').title,'Spark III · Kindling');openArmory(1,'spark');
assert(box.innerHTML.includes('Rank III'));assert.equal(s.marks.mage,1);
`,app);
assert.equal(JSON.parse(stored).paths.spark,3);
console.log('PASS: existing guest migration, passives, training, spell menu, lessons and save')
vm.runInContext(`
openSets();storeSet(0);assert.equal(s.sets[0].class,'mage');
s.gear={};storeSet(1);wearSet(0);assert.equal(s.gear.class,'mage');
assert(setPreview(0).includes('Mage'));wearSet(1);assert(!s.gear.class);
s.sets[2]={hand:'crown'};assert(!canWear(2));wearSet(2);assert(!s.gear.hand);
go();wearSet(0);assert(!s.gear.class);storeSet(0);assert.equal(s.sets[0].class,'mage')
`,app);
console.log('PASS: loadout switching, ownership validation, empty slots and battle lock')
vm.runInContext(`
s.run=null;s.home=true;s.wins=25;trialMenu();assert(box.innerHTML.includes('Activate Glass'));
chooseTrial(2);assert(scene.innerHTML.includes('Glass'));go();assert.equal(s.run.trial,2);
choices('spell');assert(box.innerHTML.includes('Kindling'));
`,app);
vm.runInContext(`
s.run=null;s.home=true;s.level=12;s.gold=20000;s.wins=110;
assert.equal(tasks()[15][0],'Apprentice smith');assert.equal(tasks()[26][0],'Silence champion');
journal(3);assert.equal(box.innerHTML.split('class="tile"').length-1,16);
for(let id=32;id<48;id++){
 const k=plansByFoe[id];
 huntInfo(id);assert(box.innerHTML.includes(nameOf(k)));
 openArmory(offerFor(k),k);assert(catalog().includes(k));assert(detail(k).includes('Find blueprint'));
 s.plans[k]=true;s.result={plan:k};visitPlan();assert.equal(selection,k);
 applyItem(k);assert(isWorn(k));assert(avatar().includes('trophyArt'));
}
assert.equal(new Set(Object.keys(trophies).map(k=>itemArt(k))).size,16);
`,app);
console.log('PASS: new journal, stable quest IDs, town shops and wearable art')
