'use strict';
const itemKeys = [
 'blade','wand','fang','sun','crown','oak','aegis','vest','steel','ember','storm','dusk','tonic','elixir','dust','forge',
 'spark','ice','mend','shock','comet','siphon','finch','moss','lynx','warrior','mage','ranger','necro','paladin','book','pack',...relics
];
function itemArt(key,css=''){
 const index=itemKeys.indexOf(key), pos=index%16;
 if(index<0)return '';
 return `<i class="loot ${index>=32?'relicArt':index>=16?'extra':''} ${css}" aria-hidden="true" style="background-position:${pos%4*100/3}% ${Math.floor(pos/4)*100/3}%"></i>`;
}
const slotNames={hand:'Weapon',body:'Armor',guard:'Shield',pet:'Pet',class:'Class',spell:'Spell',bag:'Potion',relic:'Relic'};
const statNames={hit:'Power',armor:'Armor',block:'Block',hp:'HP',mp:'MP',focus:'Focus',crit:'Crit'};
const categories=[['hand','body','guard'],['spell'],['bag'],['class','pet'],[],['relic']];
const isWorn=k=>!!k&&s.gear[wares[k][1]]===k;
const rankLabel=k=>s.rank[k]?' +'+s.rank[k]:'';
let market,selection,filterKey;
function openArmory(page,key=null){
 if(s.run)return;
 market=page;filterKey='all';selection=key||(page===5?relics.find(k=>s.plans[k]&&!s.owned.includes(k)):null);box.scrollTop=0;
 drawArmory();
}
function catalog(){
 const list=Object.keys(wares).filter(k=>{
  const slot=wares[k][1];
  if(market===-1)return s.owned.includes(k)||s.bag[k]>0;
  if(market===4)return isWorn(k)&&['hand','body'].includes(slot);
  return categories[market].includes(slot)
 });
 return list.filter(k=>filterKey==='all'||filterKey===wares[k][1]||
   filterKey==='gear'&&[...categories[0],'relic'].includes(wares[k][1])||
   filterKey==='other'&&['pet','class','bag'].includes(wares[k][1])||
   filterKey==='budget'&&!s.owned.includes(k)&&s.gold>=wares[k][2])
}
function tabs(){
 const options=market===0?{all:'All',hand:'Weapons',body:'Armor',guard:'Shields',budget:'Affordable'}:
 market===-1?{all:'All',gear:'Gear',spell:'Spells',other:'Other'}:market===3?{all:'All',class:'Classes',pet:'Pets'}:null;
 if(!options)return '';
 return '<div class="tabs">'+Object.entries(options).map(([k,label])=>`<button aria-pressed="${filterKey===k}" onclick="filterKey='${k}';selection=null;drawArmory()">${label}</button>`).join('')+'</div>'
}
function tile(k){
 const [name,slot,price]=wares[k],active=isWorn(k);
 const badge=slot==='relic'&&!s.plans[k]?'Find plan':active?'Equipped':s.owned.includes(k)?slot==='spell'?'Learned':'Owned':market===-1?'× '+s.bag[k]:price+'g';
 return `<button class="tile" data-key="${k}" aria-label="${name} ${badge}" aria-pressed="${k===selection}" onclick="selectItem('${k}')">
 ${itemArt(k)}<span>${name}${rankLabel(k)}</span><b class="${active?'on':''}">${badge}</b></button>`
}
function selectItem(k){
 selection=k;drawArmory();
 const chosen=box.querySelector('[data-key="'+k+'"]');chosen?.focus({preventScroll:true});
 if(box.scrollTop>0)box.scrollTop=0;
}
function previewState(k){
 const gear={...s.gear},rank={...s.rank},owned=s.owned.slice();
 if(k){
  const slot=wares[k][1];
  if(market===4)rank[k]=Math.min(5,(rank[k]||0)+1);
  else if(slot==='spell'&&!owned.includes(k))owned.push(k);
  else if(!['spell','bag'].includes(slot))gear[slot]=k
 }
 return {...s,gear,rank,owned}
}
function differences(k){
 const before=stats(s),after=stats(previewState(k));
 return Object.entries(statNames).map(([key,title])=>{
  const diff=+(after[key]-before[key]).toFixed(1);
  return diff?`<span class="${diff>0?'gain':'loss'}">${diff>0?'+':''}${diff}${key==='crit'?'%':''} ${title}</span>`:''
 }).join(' ')
}
function detail(k){
 if(!k){
  if(market===-1&&catalog().length)return '<div class="itemInfo">'+itemArt('pack')+'<div><strong>Backpack</strong><p>Select an item below to view its stats or change your equipment.</p></div></div>';
  if(market===-1&&filterKey!=='all')return '<div class="itemInfo">'+itemArt('pack')+'<div><strong>No matching items</strong><p>Choose All to see your full inventory.</p></div></div>';
  const info=market===4?'Equip a weapon or armor to strengthen it with gold and dust.':market===-1?'Earn gold in battle, then visit the Blacksmith or Arcanist.':'Choose another filter to see more items.';
  return `<div class="itemInfo">${itemArt(market===4?'forge':'pack')}<div><strong>${market===-1?'Empty inventory':'No matching gear'}</strong><p>${info}</p></div></div>`
 }
 const [name,slot,cost,desc,mp,power]=wares[k],owned=s.owned.includes(k),worn=isWorn(k);
 const current=s.gear[slot],level={class:5,pet:10}[slot]||1;
 let label='',disabled=false,extra='',note=desc;
 if(slot==='relic'&&!s.plans[k]){
  const id=16+relics.indexOf(k);
  return `<div class="itemInfo">${itemArt(k)}<div><small>${monsters[id][0]} · ${s.kills[id]||0}/3 wins</small><strong>${name} · ${cost}g</strong><p>${desc}</p></div><button class="primary accept" onclick="huntInfo(${id})">Find blueprint</button></div>`
 }
 if(slot==='spell')note=mp+' MP · '+desc+' · '+power+' base';
 if(market===4){
  const n=(s.rank[k]||0)+1;
  disabled=n>5||s.gold<n*8||s.dust<n*3;
  label=n>5?'Max rank':`Upgrade · ${n*8}g + ${n*3} dust`;
  extra=n>5?'Fully tempered':'Permanent upgrade';
 }else if(owned){
  if(slot==='spell'){label='Learned';disabled=true}
  else label=worn?'Unequip':'Equip'
 }else if(market===-1){label='Use in battle';disabled=true}
 else{
  disabled=s.gold<cost||s.level<level;
  label=s.level<level?'Requires Lv '+level:s.gold<cost?'Need '+(cost-s.gold)+'g more':
   (slot==='spell'?'Learn':slot==='bag'?'Buy':'Buy & equip')+' · '+cost+'g'
 }
 if(!extra)extra=slot==='bag'?'In bag: '+(s.bag[k]||0):slot==='spell'?'Spellbook':worn?'Equipped':current?'Replaces '+nameOf(current):slotNames[slot]+' preview';
 return `<div class="itemInfo">${itemArt(k)}<div><small>${extra}</small><strong>${name}${rankLabel(k)}</strong><p>${note}</p><div class="delta">${differences(k)}</div></div>
 <button class="primary accept" ${disabled?'disabled':''} onclick="applyItem('${k}')">${label}</button></div>`
}
function applyItem(k){
 if(!k||s.run||!s.home||k!==selection||!catalog().includes(k))return;
 let note='';
 if(market===4){
  const n=(s.rank[k]||0)+1;
  if(n>5||s.gold<8*n||s.dust<3*n)return;
  s.gold-=8*n;s.dust-=3*n;s.rank[k]=n;note='Upgraded';
 }else if(s.owned.includes(k)){
  const slot=wares[k][1];if(slot==='spell')return;
  if(isWorn(k)){delete s.gear[slot];note='Unequipped';selection=null}
  else{s.gear[slot]=k;note='Equipped'}
 }else{
  if(market===-1||!buy(s,k))return;
  note=wares[k][1]==='spell'?'Learned':wares[k][1]==='bag'?'Purchased':'Purchased and equipped';
  if(filterKey==='budget')filterKey='all'
 }
 tone(550);save();draw();drawArmory(note+' · '+nameOf(k)+rankLabel(k));
}
function loadout(){
 return ['hand','body','guard','relic'].map(slot=>{
  const k=s.gear[slot];
  const fn=k?"openArmory(-1,'"+k+"')":slot==="relic"?"openArmory(5)":"openArmory(0);filterKey='"+slot+"';drawArmory()";
  return `<button title="${k?nameOf(k):'Shop '+slotNames[slot]}" onclick="${fn}">${k?itemArt(k):'<span>+</span>'}<small>${slotNames[slot]}</small></button>`
 }).join('')
}
function drawArmory(message=''){
 const all=catalog(),heroPage=market===-1;
 if(!all.includes(selection))selection=heroPage?all.find(isWorn)||null:all[0]||null;
 const preview=selection&&!isWorn(selection)&&[...categories[0],'relic'].includes(wares[selection][1]);
 const a=stats(s),top=heroPage?'Inventory':market===4?'The Forge':market===5?'Relics':shops[market];
 const oldScroll=box.open?box.scrollTop:0;
 const slots=all.map(tile).join('')+(heroPage?'<div class="vacant"></div>'.repeat(Math.max(0,8-all.length)):'');
 box.classList.add('armory');
 box.innerHTML=`
 <div class="cap">${itemArt(heroPage?'pack':market===1?'book':market===2?'tonic':market===3?'warrior':'forge')}<h2>${top}</h2><b>${icon(1)} ${s.gold}</b><b title="Forge dust">${itemArt('dust')} ${s.dust}</b><button aria-label="Close" onclick="closeBox()">×</button></div>
 <div class="hall">
  <div class="doll">
   <div class="portrait">${avatar(preview?previewState(selection).gear:s.gear)}<span>${preview?'Preview':safe(s.name)+' · Lv '+s.level}</span></div>
   <div class="slots">${loadout()}</div>
   <div class="readout">${Object.entries(statNames).map(([key,title])=>`<span>${title} <b>${+a[key].toFixed(1)}${key==='crit'?'%':''}</b></span>`).join('')}<span>Wins <b>${s.wins}</b></span></div>
  </div>
  <div class="inspect" aria-live="polite">${detail(selection)}</div>
  <div class="shelf">${market===0?'<button class="relicLink" onclick="openArmory(5)">'+itemArt('eye')+'Relics · '+Object.keys(s.plans).length+'/16 blueprints</button>':''}${tabs()}<div class="tiles">${slots}</div></div>
 </div>
 <div class="foot">
 ${heroPage?`<button onclick="openAttributes()">Attributes${points(s)?' +'+points(s):''}</button><button onclick="rename()">Rename</button>${legacy?'<a href="legacy.html">Classic</a>':''}`:'<button onclick="hero()">Inventory</button>'}
 ${market===0?'<button onclick="openArmory(4)">Forge</button>':'<button onclick="shop(0)">Blacksmith</button>'}
 <button onclick="closeBox()">Town</button></div>
 <div class="notice" role="status">${message|| (heroPage?'Level '+s.level+' · '+s.xp+' XP · '+(s.gear.class?nameOf(s.gear.class):'Untrained')+' · '+(s.gear.pet?nameOf(s.gear.pet):'No pet'):market===4?'Win battles with purchased gear or spells to earn dust.':'Select an item to inspect it.')}</div>`;
 if(!box.open){if(box.showModal)box.showModal();else box.setAttribute('open','')}
 box.scrollTop=message?0:oldScroll;
}
