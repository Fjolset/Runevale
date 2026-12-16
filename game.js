const $=id=>document.getElementById(id),scene=$('scene'),box=$('box')
function closeBox(){if(box.close)box.close();else box.removeAttribute('open')}
const art=[
'<path fill="#e1ae55" d="M24 2L33 13 47 7 42 17 33 21 43 20 37 26 31 28 24 46 17 28 11 26 5 20 15 21 6 17 1 7 15 13Z"/><path fill="#3267b5" stroke="#fff1ae" d="M24 8L32 20 24 36 16 20Z"/><path fill="#8de5ff" d="M24 9V24L17 20Z"/>',
'<circle cx="24" cy="24" r="19" fill="#d78a1c" stroke="#ffdf70" stroke-width="4"/><path fill="#fff49c" d="M24 9L34 24 24 39 14 24Z"/>',
'<path fill="#f3d48f" d="M4 17H13L25 6V42L13 31H4Z"/><path d="M31 15Q40 24 31 33 M37 9Q51 24 37 39" stroke="#f3d48f" stroke-width="4" fill="none"/>',
'<path fill="#bb713e" stroke="#f3ca79" stroke-width="3" d="M7 39V14Q7 7 24 7T41 14V39Q24 45 7 39Z"/><path fill="#754123" stroke="#ffdb8e" d="M5 13H43L38 25H10Z"/><path fill="gold" d="M20 20H28V29H20Z"/>',
'<path fill="#e9f8ff" stroke="#7199c0" stroke-width="2" d="M12 30L34 5 46 2 43 14 18 36Z"/><path fill="#86b2de" d="M16 33L44 4 42 13 18 35Z"/><path stroke="#b36129" stroke-width="6" d="M4 44L16 32"/><path stroke="#ffcb58" stroke-width="5" d="M6 22L26 42M3 40L8 45"/>',
'<path fill="#ae77ff" stroke="#efccff" stroke-width="2" d="M24 2L29 18 44 24 29 30 24 46 18 30 2 24 18 18Z"/><path fill="white" d="M24 12L27 21 36 24 27 27 24 36 21 27 12 24 21 21Z M38 1L40 7 46 9 40 11 38 17 36 11 30 9 36 7Z"/>',
'<path fill="#4579b6" stroke="#ffda82" stroke-width="4" d="M24 4L42 11Q43 34 24 45Q5 34 6 11Z"/><path fill="#98d8ff" d="M24 9L11 14Q12 31 24 39Z"/>',
'<path fill="#d7334d" stroke="#ffcfcd" stroke-width="3" d="M18 10H30V17A15 15 0 1 1 18 17Z"/><path fill="#ffb5ce" d="M11 26Q24 21 37 26L30 17H18Z"/><path stroke="#efb25e" stroke-width="7" d="M15 7H33"/><ellipse fill="white" cx="16" cy="31" rx="3" ry="5"/>',
'<path fill="#ebcf90" d="M4 44V8H9V14H14V8H19V23H29V8H34V14H39V8H44V44H30V34Q24 24 18 34V44Z"/><path fill="#b85a38" d="M15 18L24 1 33 18Z"/>',
'<path fill="#f3d48f" d="M4 17H13L25 6V42L13 31H4Z"/><path d="M31 17L45 31 M45 17L31 31" stroke="#f3d48f" stroke-width="4"/>']
const icon=i=>'<svg viewBox="0 0 48 48" aria-hidden="true">'+art[i]+'</svg>'
function tone(f,d=.16){if(s.mute)return;try{ctx??=new AudioContext();ctx.resume();let a=ctx.createOscillator(),g=ctx.createGain();a.connect(g);g.connect(ctx.destination);a.frequency.value=f;a.frequency.exponentialRampToValueAtTime(f*1.6,ctx.currentTime+d);g.gain.value=.055;g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+d);a.start();a.stop(ctx.currentTime+d)}catch{}}
function bar(v,max,t){return '<div class="bar '+(t==='MP'?'m':'')+'"><i style="width:'+100*v/max+'%"></i><span>'+v+' / '+max+' '+t+'</span></div>'}
function button(label,fn,i,small='',off=false,primary=false){return '<button '+(off?'disabled':'')+' class="'+(primary?'primary':'')+'" onclick="'+fn+'">'+(i==null?'':icon(i))+'<div>'+label+(small?'<small>'+small+'</small>':'')+'</div></button>'}
function pop(title,body,buttons,tag='Runevale'){box.scrollTop=0;box.innerHTML='<div class="tag">'+tag.toUpperCase()+'</div><h2>'+title+'</h2><p>'+body+'</p>'+buttons;if(!box.open){if(box.showModal)box.showModal();else box.setAttribute('open','')}}
let s=fresh(),ctx,busy=false,legacy=false,local=true;
try{
 const old=JSON.parse(localStorage.getItem('runevale2'));
 if(old?.stats&&old?.gear)s=old;
 legacy=!!localStorage.getItem('runevale1');
}catch{local=false}
const nameOf=k=>wares[k]?.[0]||'None';
const safe=v=>String(v).replace(/[^\p{L}0-9 -]/gu,'').slice(0,13)||'Hero';
const back=()=>button('Return to town','closeBox()',8);
const tips=['Empty pockets? The bell pays 8 gold for your first win.','Spend 8 gold at the Blacksmith or Arcanist to unlock new foes.'];
const iconMap={hand:4,body:6,guard:6,bag:7,spell:5,class:0,pet:3};
function save(){
 try{localStorage.setItem('runevale2',JSON.stringify(s))}catch{local=false}
 $('status').textContent=local?'':'Saving is unavailable. Progress will last only for this session.';
}
function refresh(){closeBox();save();draw()}
function avatar(gear=s.gear){
 const body=wares[gear.body]?.[5]||0;
 const hue=gear.body==='storm'?90:gear.body==='dusk'?225:0;
 const blade=gear.hand==='wand'?'<svg class="rod" viewBox="0 0 100 160"><path d="M25 154L65 32" stroke="#542f17" stroke-width="12"/><path d="M25 154L65 32" stroke="#e59c41" stroke-width="5"/><path d="M65 46L49 22 75 1 88 30Z" fill="#9283ff" stroke="#ffdc8a" stroke-width="4"/></svg>':gear.hand?icon(4).replace('<svg','<svg class="sword" style="filter:drop-shadow(0 1px 2px #112) hue-rotate('+({fang:100,sun:180,crown:155}[gear.hand]||0)+'deg);width:'+(gear.hand==='blade'?42:55)+'%"'):'';
 return '<div class="actor"><div class="body" style="background-position:'+body%2*100+'% '+Math.floor(body/2)*100+'%;filter:hue-rotate('+hue+'deg)"></div>'+blade+(gear.guard?icon(6).replace('<svg','<svg class="shield" style="filter:hue-rotate('+(gear.guard==='oak'?175:0)+'deg)"'):'')+'</div>'
}
function draw(){
 const a=stats(s),r=s.run,home=s.home||!r;
 document.querySelector('section').classList.toggle('home',home);
 $('head').innerHTML=icon(0)+'<h1>Runevale</h1><div id="gold" class="row">'+icon(1)+s.gold+'</div>'+button('Hero','hero()',3,'',!!r)+'<button aria-label="Toggle sound" onclick="s.mute=!s.mute;save();tone(440);draw()" '+(busy?'disabled':'')+'>'+icon(s.mute?9:2)+'</button>';
 $('xp').innerHTML='<i style="width:'+(s.level===100?100:100*s.xp/need(s))+'%"></i>';
 if(!home&&local)$('status').textContent='';
 if(home){
  $('hud').innerHTML='';
  scene.innerHTML=button('Battle',"go()",4,'',false,true)+'<button class="shop" onclick="shop(0)" aria-label="Visit the blacksmith"></button><button class="shop inn" onclick="shop(2)" aria-label="Visit the tavern"></button>';
  $('turn').textContent='Town square';
  $('msg').textContent=safe(s.name)+'  ·  Lv '+s.level+'  ·  '+(s.level===100?'MAX':s.xp+' / '+need(s)+' XP')+'  ·  '+s.wins+' wins';
  $('actions').innerHTML=button('Blacksmith','shop(0)',6,'Gear & forge')+button('Arcanist','shop(1)',5,'Learn spells')+button('Tavern','shop(2)',7,'Supplies')+button('Guild','shop(3)',0,'Classes & pets')+button('Journal','journal()',3,Object.keys(s.kills).length+' / 16 foes')+button('Quests','quests()',8,'Bounties & Tower');
  if(local)$('status').textContent=!s.owned.length?tips[+!!s.wins]:points(s)?points(s)+' stat points available. Open Hero to assign them.':s.pin!==null?'Hunting '+monsters[s.pin][0]:'';
  if(s.result&&!s.home)result();
  return
 }
 const id=r.id,m=monsters[id],move=intent(s);
 $('hud').innerHTML='<div class="panel"><div class="name">'+safe(s.name)+'<small>LV '+s.level+'</small></div>'+bar(r.h,a.hp,'HP')+(a.mp?bar(r.m,a.mp,'MP'):'')+'</div><div id="place">'+(r.tower?'Floor '+r.tower:'Turn '+r.turn)+'</div><div class="panel" style="align-self:start"><div class="name">'+m[0]+'<small>'+(r.mark?'MARKED':legends.includes(id)?'BOSS':'')+'</small></div>'+bar(r.e,r.max,'HP')+'</div>';
 scene.innerHTML=avatar()+'<div class="monster" style="width:'+(legends.includes(id)?32:id<4?23:28)+'%"><div class="sprite" style="background-position:'+id%4*100/3+'% '+[0,32.6,65.8,100][Math.floor(id/4)]+'%"></div></div><div id="intent" class="'+(move.heavy?'hot':'')+'">'+(move.heavy?'⚠ Heavy • ':'Next • ')+move.name+' · '+move.hit+' dmg'+(id===4&&r.turn%3===2?' + thorns':'')+'</div>';
 $('turn').textContent=(r.tower?'F'+r.tower+' · ':'')+'Turn '+r.turn;
 $('msg').textContent=r.note;
 $('actions').innerHTML=button(s.gear.hand?'Attack':'Punch',"play('hit')",s.gear.hand?4:null,a.hit+' damage',busy,true)+button('Brace',"play('brace')",6,'Take '+intent(s,true).hit+(a.mp?' · +3 MP':' damage'),busy)+(a.mp?button('Magic',"choices('spell')",5,r.m+' MP',busy):'')+(Object.values(s.bag).some(Boolean)?button('Items',"choices('bag')",7,'Use one',busy):'')+button('Town','retreat()',8,'Retreat',busy);
}
function go(mode){if(busy)return;begin(s,mode);tone(215);refresh()}
function retreat(){pop('Leave the duel?','Forfeit this encounter without rewards. Used potions stay spent.',button('Retreat','s.run=null;s.home=true;refresh()',8)+button('Keep fighting','closeBox()',4))}
function choices(type){
 const r=s.run;
 pop(type==='spell'?'Spellbook':'Satchel','Choose one action.',Object.keys(wares).filter(k=>wares[k][1]===type&&(type==='bag'?s.bag[k]:s.owned.includes(k))).map(k=>{
 const [n,t,,desc,cost,pow]=wares[k],wait=k==='mend'&&r.cd;
 return button(n,"play('"+k+"')",iconMap[t],type==='bag'?s.bag[k]+' left · '+desc:wait?'Ready in '+wait+' turns':cost+' MP · '+desc+(k==='mend'?'':' · '+Math.round(pow+.8*stats(s).focus)+' base'),type==='spell'&&(!!wait||r.m<cost||k==='mend'&&r.h===stats(s).hp))
 }).join('')+button('Cancel','closeBox()'))
}
async function play(k){
 if(busy)return;closeBox();const hit=action(s,k);if(!hit)return;
 busy=true;save();tone(k==='hit'?160:400);
 const actor=scene.querySelector('.actor'),mob=scene.querySelector('.monster');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const pause=n=>new Promise(done=>setTimeout(done,reduced?0:n));
 function show(x,val){let b=document.createElement('b');b.className='hit';b.textContent=val;b.style.left=x+'%';scene.append(b)}
 try{
  if(!reduced)actor.animate?.([{transform:'none'},{transform:k==='brace'?'scale(.94)':'translateX(42%)'},{transform:'none'}],320);
  await pause(150);if(hit.dmg)show(72,'−'+hit.dmg);if(hit.heal)show(18,'+'+hit.heal);await pause(225);
  if(hit.incoming){tone(85);if(!reduced)mob.animate?.([{transform:'none'},{transform:'translateX(-34%)'},{transform:'none'}],260);show(20,'−'+hit.incoming);await pause(310)}
 }finally{busy=false;draw()}
}
function result(){
 const t=s.result;
 pop(t.won?'Victory!':'Defeated',monsters[t.id][0]+(t.won?' defeated.<br>+'+t.gold+' gold · +'+t.xp+' XP'+(t.dust?' · +'+t.dust+' dust':'')+(t.levels?'<br>Level up! Assign points in Hero.':'')+(!s.owned.length?'<br>Spend 8 gold on a blade, vest or Spark.':''):' won this duel. Rest and try again.'),
 button('Return to town','town()',8,'',false,true)+button(t.won?'Battle again':'Retry',t.won?"go('normal')":"go('retry')",4)+(t.tower&&t.won?button('Next floor',"go('tower')",0):''),'The town bell')
}
function town(){s.home=true;s.result=null;refresh()}
box.oncancel=e=>{if(s.result){e.preventDefault();town()}}
const shops=['Blacksmith','Arcanist','Tavern','Guild Hall'];
function shop(i){
 const list=Object.keys(wares).filter(k=>[['body','hand','guard'],['spell'],['bag'],['class','pet']][i].includes(wares[k][1]));
 pop(shops[i],['Preview gear or improve your equipped items.','Your first lesson awakens 12 mana.','Potions are used once and cost a turn.','Classes unlock at level 5. Pets unlock at level 10.'][i],
 (i===0?button('Forge','forge()',0,s.dust+' dust'):'')+list.map(k=>{
  const [n,t,c,d]=wares[k],owned=s.owned.includes(k);
  return button(n,"inspect('"+k+"',"+i+")",iconMap[t],(owned?s.gear[t]===k?'Equipped':'Owned':c+'g')+' · '+d)
 }).join('')+back(),s.gold+' gold');
 box.scrollTop=0
}
function inspect(k,i){
 const [n,t,c,d,cost,pow]=wares[k],owned=s.owned.includes(k),gear=['body','hand','guard'].includes(t),lv={class:5,pet:10}[t]||1;
 pop(n,(gear?'<div class="preview">'+avatar({...s.gear,[t]:k})+'</div>':'')+d+(t==='spell'?'<br>'+cost+' MP · '+pow+' base power':'')+(t==='bag'?'<br>In bag: '+(s.bag[k]||0):'')+(gear?'<br>Current: '+nameOf(s.gear[t]):''),
 (owned?t==='spell'?'':button(s.gear[t]===k?'Unequip':'Equip', "toggle('"+k+"')",iconMap[t]):button(lv>s.level?'Requires level '+lv:'Buy · '+c+'g',"purchase('"+k+"')",iconMap[t],s.gold<c?'Need '+(c-s.gold)+' more gold':t==='bag'?'Add to bag':t==='spell'?'Learn permanently':'Equip immediately',s.gold<c||lv>s.level,true))+button('Back to '+shops[i],'shop('+i+')')+back(),s.gold+' gold')
 box.scrollTop=0
}
function purchase(k){if(buy(s,k)){tone(650);refresh();$('status').textContent=nameOf(k)+' · '+wares[k][3]}}
function toggle(k){
 if(s.run||!s.owned.includes(k))return;
 let slot=wares[k][1];if(s.gear[slot]===k)delete s.gear[slot];else s.gear[slot]=k;refresh();hero()
}
function forge(){
 const keys=[s.gear.hand,s.gear.body].filter(Boolean);
 pop('The forge',keys.length?'Spend dust and gold to permanently temper equipment.':'Equip a weapon or armor first.',
 keys.map(k=>{const r=s.rank[k]||0;return button(nameOf(k)+' +'+r,"temper('"+k+"')",0,r===5?'Max rank':(r+1)*3+' dust · '+(r+1)*8+'g · '+(wares[k][1]==='hand'?'+2 power':'+6 armor'),r===5||s.dust<3*(r+1)||s.gold<8*(r+1))}).join('')+button('Blacksmith','shop(0)')+back(),s.dust+' dust · '+s.gold+'g')
}
function temper(k){const n=(s.rank[k]||0)+1;if(n>5||s.dust<3*n||s.gold<8*n)return;s.rank[k]=n;s.dust-=3*n;s.gold-=8*n;save();draw();tone(500);forge()}
function hero(){
 const a=stats(s);
 pop(safe(s.name),'<div class="preview">'+avatar()+'</div>Level '+s.level+' · '+s.wins+' wins · '+s.xp+' XP<br>'+a.hp+' HP · '+a.mp+' MP · '+a.hit+' power · '+a.armor+' armor<br>'+a.focus+' Focus · '+a.crit.toFixed(1)+'% critical chance',
 button('Attributes','attributes()',0,points(s)+' points available')+button('Equipment','gearMenu()',3,s.owned.filter(k=>wares[k][1]!=='spell').length+' pieces & bonds')+button('Rename hero','rename()',null)+(legacy?'<a style="display:block;color:#ffdb91;margin:15px" href="legacy.html">Open original save in the classic version</a>':'')+back(),nameOf(s.gear.class)==='None'?'Untrained':nameOf(s.gear.class))
 box.scrollTop=0
}
function rename(){pop('Your name','Choose up to 13 characters.','<input id="nick" aria-label="Name" maxlength="13" value="'+safe(s.name)+'">'+button('Save','s.name=safe(document.getElementById(&quot;nick&quot;).value);refresh();hero()')+back())}
function gearMenu(){
 pop('Equipment','Tap a piece to equip or remove it. Only one per slot.',s.owned.filter(k=>wares[k][1]!=='spell').map(k=>button(nameOf(k),"toggle('"+k+"')",iconMap[wares[k][1]],(Object.values(s.gear).includes(k)?'Equipped · ':'')+wares[k][3])).join('')+button('Visit Blacksmith','shop(0)',6)+back())
}
function attributes(){
 pop('Attributes','Gain three points per level. Reset free before level 20.',
 ['Might','Finesse','Focus','Vitality'].map((n,i)=>button(n+' · '+s.stats[i],'s.stats['+i+']++;save();draw();attributes()',0,['+0.6 power','+0.2% critical chance','+0.8 magic power and mana every other point','+3 HP'][i],!points(s))).join('')+button('Reset · '+resetCost()+'g','s.gold-=resetCost();s.stats.fill(0);save();draw();attributes()',null,'',s.gold<resetCost()||!s.stats.some(Boolean))+back(),points(s)+' left')
}
const resetCost=()=>s.level<20?0:2*(8+Math.floor(s.level/2));
function journal(){
 pop('Bestiary','Defeat a foe five times to favor it in future battles.',monsters.map(([n,,unlock,pattern],id)=>{
  let seen=s.seen[id],kills=s.kills[id]||0;
  return button(seen?n+' · '+kills+' wins':'Unknown · '+unlock+' wins required','s.pin=s.pin==='+id+'?null:'+id+';s.pity=0;save();draw();journal()',legends.includes(id)?0:null,seen?(s.pin===id?'Hunting · tap to clear':kills>=5?'Tap to hunt':pattern.split('|').map(m=>m.split(':')[0]).join(' → ')):'Awaiting discovery',kills<5)
 }).join('')+back(),'Archive')
}
function tasks(){return [
 ['The lost chime',s.wins,3,12],['Student of fire',+s.owned.includes('spark'),1,8],
 ['Collector',s.owned.length,5,20],['Ten bells',s.wins,10,30],
 ...legends.map((id,i)=>['Defeat '+monsters[id][0],s.kills[id]||0,1,25*(i+1)]),
 ['Tower climber',s.floor,5,80],['Master hunter',Object.keys(s.kills).length,16,150],
 ['Hundredfold',s.wins,100,250]]}
function quests(){
 pop('Noticeboard','Each bounty pays once. Ring the bell with Battle to find your targets.',
 button('Endless Tower',"go('tower')",8,s.wins<10?'Unlock at 10 wins':!s.owned.length?'Buy gear or magic first':'Enter floor '+(s.floor+1),s.wins<10||!s.owned.length)+tasks().map(([n,a,b,g],i)=>button(n,'claim('+i+')',1,s.claims.includes(i)?'Claimed':Math.min(a,b)+' / '+b+' · '+(a>=b?'Claim ':'')+g+'g',s.claims.includes(i)||a<b)).join('')+back(),'Runevale')
}
function claim(i){const [,a,b,g]=tasks()[i];if(a<b||s.claims.includes(i))return;s.claims.push(i);s.gold+=g;save();draw();tone(600);quests()}
draw();save();
