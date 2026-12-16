'use strict';
const itemKeys = [
 'blade','wand','fang','sun','crown','oak','aegis','vest','steel','ember','storm','dusk','tonic','elixir','dust','forge',
 'spark','ice','mend','shock','comet','siphon','finch','moss','lynx','warrior','mage','ranger','necro','paladin','book','pack',...relics,...Object.keys(trophies)
];
function itemArt(key,css=''){
 const index=itemKeys.indexOf(key), pos=index%16;
 if(index<0)return '';
 return `<i class="loot ${index>=48?'trophyArt':index>=32?'relicArt':index>=16?'extra':''} ${css}" aria-hidden="true" style="background-position:${pos%4*100/3}% ${Math.floor(pos/4)*100/3}%"></i>`;
}
const slotNames={hand:'Weapon',body:'Armor',guard:'Shield',pet:'Pet',class:'Class',spell:'Spell',bag:'Potion',relic:'Relic'};
const statNames={hit:'Power',armor:'Armor',vigor:'Vigor',hp:'HP',mp:'MP',focus:'Focus',crit:'Crit'};
const categories=[['hand','body','guard'],['spell'],['bag'],['class','pet'],[],['relic']];
const isWorn=k=>!!k&&s.gear[wares[k][1]]===k;
const rankLabel=k=>s.rank[k]?' +'+s.rank[k]:'';
let market,selection,filterKey;
function offerFor(k){
 const slot=wares[k][1];
 return slot==='relic'?5:slot==='pet'?3:0
}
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
   filterKey==='budget'&&!planNeeded(s,k)&&!s.owned.includes(k)&&s.gold>=wares[k][2])
}
function tabs(){
 const options=market===0?{all:'All',hand:'Weapons',body:'Armor',guard:'Shields',budget:'Affordable'}:
 market===-1?{all:'All',gear:'Gear',spell:'Spells',other:'Other'}:market===3?{all:'All',class:'Classes',pet:'Pets'}:null;
 if(!options)return '';
 return '<div class="tabs">'+Object.entries(options).map(([k,label])=>`<button aria-pressed="${filterKey===k}" onclick="filterKey='${k}';selection=null;drawArmory()">${label}</button>`).join('')+'</div>'
}
function tile(k){
 const [name,slot,price]=wares[k],active=isWorn(k);
 const badge=planNeeded(s,k)?'Find plan':active?'Equipped':s.owned.includes(k)?slot==='spell'?'Rank '+spellInfo(s,k).rank:'Owned':market===-1?'× '+s.bag[k]:price+'g';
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
 const before=stats(s),next=previewState(k),after=stats(next);
 return Object.entries(statNames).map(([key,title])=>{
  if(key==='hit'&&rangeText(s,before)!==rangeText(next,after))return '<span>'+rangeText(s,before)+' → '+rangeText(next,after)+' damage</span>';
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
 if(planNeeded(s,k)){
  const id=plansByFoe.indexOf(k);
  return `<div class="itemInfo">${itemArt(k)}<div><small>${slot==='pet'?'Lv 10 · ':''}${monsters[id][0]} · ${s.kills[id]||0}/3 wins</small><strong>${name} · ${cost}g</strong><p>${desc}</p></div><button class="primary accept" onclick="huntInfo(${id})">Find blueprint</button></div>`
 }
 if(slot==='spell'){
  const info=spellInfo(s,k);
  note=info.cost+' MP · '+info.text+(k==='mend'?'':' · '+info.power+' base');
  if(owned)return `<div class="itemInfo">${itemArt(k)}<div><small>${s.casts[k]||0} casts · ${tuition(s,k)[0]} needed to study</small><strong>${info.title}</strong><p>${note}</p></div><button class="primary accept" onclick="spellSchool('${k}')">Spellcraft</button></div>`
 }
 if(market===4){
  const n=(s.rank[k]||0)+1;
  disabled=n>5||s.gold<forgeCost(n)||s.dust<n*3;
  label=n>5?'Max rank':`Upgrade · ${forgeCost(n)}g + ${n*3} dust`;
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
  if(n>5||s.gold<forgeCost(n)||s.dust<3*n)return;
  s.gold-=forgeCost(n);s.dust-=3*n;s.rank[k]=n;note='Upgraded';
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
 const preview=selection&&!isWorn(selection)&&[...categories[0],'relic','pet'].includes(wares[selection][1]);
 const a=stats(s),top=heroPage?'Inventory':market===4?'The Forge':market===5?'Relics':shops[market];
 const oldScroll=box.open?box.scrollTop:0;
 const slots=all.map(tile).join('')+(heroPage?'<div class="vacant"></div>'.repeat(Math.max(0,8-all.length)):'');
 box.classList.add('armory');
 box.innerHTML=`
 <div class="cap">${itemArt(heroPage?'pack':market===1?'book':market===2?'tonic':market===3?'warrior':'forge')}<h2>${top}</h2><b>${icon(1)} ${s.gold}</b><b title="Forge dust">${itemArt('dust')} ${s.dust}</b><button aria-label="Close" onclick="closeBox()">×</button></div>
 ${heroPage?`<div class="quickTools"><button onclick="openLoom()">Skill Tree${points(s)?' +'+points(s):''}</button><button onclick="openSets()">Loadouts</button>${trainingLink()}</div>`:''}
 <div class="hall">
  <div class="doll">
   <div class="portrait">${avatar(preview?previewState(selection).gear:s.gear)}<span>${preview?'Preview':safe(s.name)+' · Lv '+s.level}</span></div>
   <div class="slots">${loadout()}</div>
   <div class="readout">${Object.entries(statNames).map(([key,title])=>`<span>${title} <b>${key==='hit'?rangeText(s,a):+a[key].toFixed(1)}${key==='crit'?'%':''}</b></span>`).join('')}<span>Wins <b>${s.wins}</b></span></div>
  </div>
  <div class="inspect" aria-live="polite">${detail(selection)}</div>
  <div class="shelf">${market===3?trainingLink():''}${market===0?'<button class="relicLink" onclick="openArmory(5)">'+itemArt('eye')+'Relics · '+relics.filter(k=>s.plans[k]).length+'/16 blueprints</button>':''}${tabs()}<div class="tiles">${slots}</div></div>
 </div>
 <div class="foot">
 ${heroPage?`<button onclick="rename()">Rename</button>${legacy?'<a href="legacy.html">Classic</a>':''}`:'<button onclick="hero()">Inventory</button>'}
 ${market===0?'<button onclick="openArmory(4)">Forge</button>':'<button onclick="shop(0)">Blacksmith</button>'}
 <button onclick="closeBox()">Town</button></div>
 <div class="notice" role="status">${message|| (heroPage?'Level '+s.level+' · '+s.xp+' XP · '+(s.gear.class?nameOf(s.gear.class):'Untrained')+' · '+(s.gear.pet?nameOf(s.gear.pet):'No pet'):market===4?'Win battles with purchased gear or spells to earn dust.':'Select an item to inspect it.')}</div>`;
 if(!box.open){if(box.showModal)box.showModal();else box.setAttribute('open','')}
 box.scrollTop=message?0:oldScroll;
}

const schoolIcons={
 warrior:['vest','oak','sting','steel','blade','antler','fang','lion'],
 mage:['shell','wand','wing','eye','skull','spark','ice','comet'],
 ranger:['feather','antler','claw','sting','heart','finch','lynx','lion'],
 necro:['heart','wing','dusk','phoenix','skull','siphon','fang','eye'],
 paladin:['moss','aegis','mend','sun','crown','wick','phoenix','comet']
};
function trainingLink(){
 const c=s.gear.class;
 return `<button class="relicLink" onclick="openTraining()">${itemArt(c||'book')}Training Hall${c&&available(s)?' +'+available(s):''}</button>`
}
function openTraining(c=s.gear.class||'warrior',message=''){
 if(!s.home||s.run||!schools[c])return;
 const [lesson,left,right]=schools[c],active=c===s.gear.class,owned=s.owned.includes(c);
 const marks=s.marks[c]||0,free=available(s,c),earned=Math.floor(marks/10);
 const [skill,price,desc]=lesson;
 const tabs=Object.keys(schools).map(k=>`<button aria-pressed="${c===k}" aria-label="${nameOf(k)}" onclick="openTraining('${k}')">${itemArt(k)}<span>${k==='necro'?'Necro':nameOf(k)}</span></button>`).join('');
 const branches=[left,right].map((branch,b)=>{
  const cards=nodes[c].slice(b*4,b*4+4).map(([name,key,value],row)=>{
   const i=b*4+row,n=rankOf(s,i,c),locked=active?lockedTalent(s,i):'Preview',can=active&&!locked&&free>0;
   return `<button class="node ${n?'learned':''}" ${can?'':'disabled'} onclick="changeTalent(${i})">
    ${itemArt(schoolIcons[c][i])}<span><strong>${name}</strong><small>+${value*n}${n<5?' → +'+value*(n+1):''} ${effectNames[key]}</small>
    <b>${n}/5 · ${locked||(can?'Train +1':'Need a point')}</b></span></button>`
  }).join('');
  return '<div class="branch"><h3>'+branch[0]+'</h3>'+cards+'</div>'
 }).join('');
 const action=!active?`<button onclick="openArmory(3,'${c}')">${owned?'Equip in Guild':'Guild · Lv 5 · 60g'}</button>`:
 s.lessons[c]?'<b>Learned</b>':`<button class="primary" onclick="learnTechnique()" ${s.gold<price?'disabled':''}>Learn · ${price}g</button>`;
 const scroll=message?box.scrollTop:0;
 box.classList.add('armory');
 box.innerHTML=`<div class="cap">${itemArt('book')}<h2>Training Hall</h2><b>${icon(1)} ${s.gold}</b><button aria-label="Close" onclick="closeBox()">×</button></div>
 <div class="academy"><div class="tabs">${tabs}</div>
 <div class="lesson">${itemArt(c)}<div><strong>${skill}</strong> · Once per duel<small>${desc}</small></div>${action}</div>
 <div class="marks"><strong>${nameOf(c)} · ${active?'Active':owned?'Inactive':'Preview'}</strong><b>${free} point${free===1?'':'s'} left</b></div>
 <progress max="10" value="${marks===300?10:marks%10}"></progress>
 <div role="status">${message||(marks===300?'Mastered':marks+' / 300 marks · '+(10-marks%10)+' to next point · Boss +3 · Win +1')}</div>
 <div class="tree">${branches}</div>
 <p>Train the talent above each new row and spend 5, 12 and 22 points in total. Choose one final talent. Only your equipped class gains marks and grants bonuses.</p>
 <div class="foot"><button onclick="openArmory(3,'${c}')">Guild</button><button onclick="confirmRetrain()" ${active&&earned>free?'':'disabled'}>Reset free</button><button onclick="hero()">Hero</button><button onclick="closeBox()">Town</button></div></div>`;
 if(!box.open)box.showModal();
 box.scrollTop=scroll
}
function changeTalent(i){
 if(!train(s,i))return;
 save();draw();tone(520);openTraining(s.gear.class,nodes[s.gear.class][i][0]+' · Rank '+rankOf(s,i)+' / 5')
}
function learnTechnique(){
 if(!study(s,s.gear.class))return;
 save();draw();tone(660);openTraining(s.gear.class,'Technique learned. Use it once per duel.')
}
function confirmRetrain(){
 pop('Reset '+nameOf(s.gear.class)+' talents?','Return spent talent points for free. Keep all marks, passives and purchased techniques.',
 button('Return points','if(resetTree(s)){save();draw();openTraining()}',8)+button('Cancel','openTraining()'))
}
function spellSchool(k){
 if(!s.home||s.run||!s.owned.includes(k)||!spellPaths[k])return;
 const {title,path,power,cost,text}=spellInfo(s,k),[uses,gold]=tuition(s,k),casts=s.casts[k]||0;
 const [gain,...paths]=spellPaths[k];
 const can=casts>=uses&&s.gold>=gold;
 const choices=paths.map(([name,desc],i)=>{
  const selected=path===i+2;
  return button(name+(selected?' · Active':path?' · '+gold+'g':' · Rank III'),"takeLesson('"+k+"',"+(i+2)+")",5,desc,!path||selected||!can)
 }).join('');
 const hint=casts<uses?(uses-casts)+' more casts required':s.gold<gold?'Need '+(gold-s.gold)+'g more':path>=2?'Switch paths for 15g':'Ready to study';
 pop(title,itemArt(k,'prize')+cost+' MP · '+text+(k==='mend'?'':' · '+power+' base')+
 '<br>'+casts+' casts · '+hint+'<br>Rank II at 5 casts · Rank III at 20',
 (!path?button('Study rank II · 25g',"takeLesson('"+k+"',1)",3,'+'+gain+(k==='mend'?' healing':' base damage'),!can,true):'')+
 choices+button('Arcanist',"openArmory(1,'"+k+"')",5)+back(),'Spellcraft · '+s.gold+'g')
}
function takeLesson(k,path){
 if(specialize(s,k,path)){save();draw();tone(600);spellSchool(k)}
}

const setSlots=['hand','body','guard','relic','class','pet'];
function canWear(n){
 const set=s.sets[n];
 return !!set&&Object.entries(set).every(([slot,k])=>setSlots.includes(slot)&&s.owned.includes(k)&&wares[k]?.[1]===slot)
}
function setPreview(n){
 if(!canWear(n))return '<p>Save your equipped items here.</p>';
 const set=s.sets[n],a=stats({...s,gear:set});
 const icons=setSlots.map(slot=>set[slot]?itemArt(set[slot]):'<i aria-hidden="true">·</i>').join('');
 const names=setSlots.filter(slot=>set[slot]).map(slot=>nameOf(set[slot])+rankLabel(set[slot])).join(' · ');
 return `<div class="setIcons">${icons}</div><p>${names||'Empty hands'}</p><small>${a.hp} HP · ${a.mp} MP · ${rangeText({...s,gear:set},a)} damage · ${a.focus} Focus · ${a.armor} Armor</small>`
}
function openSets(note=''){
 if(!s.home||s.run)return;
 const cards=[0,1,2,3].map(n=>{
  const active=canWear(n)&&setSlots.every(k=>s.gear[k]===s.sets[n][k]);
  return `<article><strong>Set ${n+1}${active?' · Equipped':''}</strong>${setPreview(n)}
  <div><button onclick="storeSet(${n})">${s.sets[n]?'Replace':'Save current'}</button>
  <button class="primary" onclick="wearSet(${n})" ${active||!canWear(n)?'disabled':''}>Equip</button></div></article>`
 }).join('');
 pop('Loadouts','','');box.classList.add('armory');
 box.innerHTML=`<div class="cap">${itemArt('pack')}<h2>Loadouts</h2><button aria-label="Close" onclick="closeBox()">×</button></div>
 <p>Save gear, class and pet together. Each class keeps its current talents. Skill Tree and spell paths stay unchanged.</p>
 <div role="status">${note}</div><div class="sets">${cards}</div><div class="foot"><button onclick="hero()">Inventory</button><button onclick="closeBox()">Town</button></div>`
}
function storeSet(n,confirmed=false){
 if(!s.home||s.run||![0,1,2,3].includes(n))return;
 if(s.sets[n]&&!confirmed){
  pop('Replace set '+(n+1)+'?','Save the items you have equipped now. You keep all your inventory.',
   button('Replace set','storeSet('+n+',true)',3)+button('Cancel','openSets()'));
  return
 }
 s.sets[n]={...s.gear};save();draw();openSets('Set '+(n+1)+' saved.')
}
function wearSet(n){
 if(s.run||!s.home||!canWear(n))return;
 s.gear={...s.sets[n]};save();draw();tone(460);openSets('Set '+(n+1)+' equipped.')
}
