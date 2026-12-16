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
function pop(title,body,buttons,tag='Runevale'){box.classList.remove('armory');box.scrollTop=0;box.innerHTML='<div class="tag">'+tag.toUpperCase()+'</div><h2>'+title+'</h2><p>'+body+'</p>'+buttons;if(!box.open){if(box.showModal)box.showModal();else box.setAttribute('open','')}}
let s=fresh(),ctx,busy=false,legacy=false,local=true;
try{
 const old=JSON.parse(localStorage.getItem('runevale2'));
 if(old?.stats&&old?.gear)s={...s,...old,plans:old.plans||{}};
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
 return '<div class="actor"><div class="body" style="background-position:'+body%2*100+'% '+Math.floor(body/2)*100+'%;filter:hue-rotate('+hue+'deg)"></div>'+
 (gear.hand?itemArt(gear.hand,'held'):'')+(gear.guard?itemArt(gear.guard,'worn'):'')+(gear.relic?itemArt(gear.relic,'charm'):'')+'</div>'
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
  $('actions').innerHTML=button('Blacksmith','shop(0)',6,'Gear & forge')+button('Arcanist','shop(1)',5,'Learn spells')+button('Tavern','shop(2)',7,'Supplies')+button('Guild','shop(3)',0,'Classes & pets')+button('Journal','journal()',3,Object.keys(s.kills).length+' / '+monsters.length+' foes')+button('Quests','quests()',8,'Bounties & Tower');
  if(local)$('status').textContent=!s.owned.length?tips[+!!s.wins]:s.pin!==null?'Hunting '+monsters[s.pin][0]:points(s)?points(s)+' stat points available. Open Hero to assign them.':'';
  if(s.result&&!s.home)result();
  return
 }
 const id=r.id,m=monsters[id],move=intent(s);
 if(local)$('status').textContent=m[4]||'';
 $('hud').innerHTML='<div class="panel"><div class="name">'+safe(s.name)+'<small>LV '+s.level+'</small></div>'+bar(r.h,a.hp,'HP')+(a.mp?bar(r.m,a.mp,'MP'):'')+'</div><div id="place">'+(r.tower?'Floor '+r.tower:'Turn '+r.turn)+'</div><div class="panel" style="align-self:start"><div class="name">'+m[0]+'<small>'+(r.mark?'MARKED':legends.includes(id)?'BOSS':'')+'</small></div>'+bar(r.e,r.max,'HP')+'</div>';
 scene.innerHTML=avatar()+'<div class="monster" style="width:'+(legends.includes(id)?32:id<4?23:28)+'%">'+portraitOf(id)+'</div><div id="intent" class="'+(move.heavy?'hot':'')+'">'+(move.heavy?'⚠ Heavy • ':'Next • ')+move.name+' · '+move.hit+' dmg'+(id===4&&r.turn%3===2?' + thorns':'')+'</div>';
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
 const t=s.result,key=relics[t.id-16];
 const reward=t.plan?itemArt(key,'prize')+'Blueprint discovered · '+nameOf(key):t.won&&key&&!s.plans[key]?'<br>'+nameOf(key)+' blueprint · '+s.kills[t.id]+'/3 wins':'';
 pop(t.won?'Victory!':'Defeated',monsters[t.id][0]+(t.won?' defeated.<br>+'+t.gold+' gold · +'+t.xp+' XP'+(t.dust?' · +'+t.dust+' dust':'')+(t.levels?'<br>Level up! Assign points in Hero.':'')+(!s.owned.length?'<br>Spend 8 gold on a blade, vest or Spark.':''):' won this duel. Rest and try again.')+reward,
 (t.plan?button('Visit Blacksmith','visitPlan()',6,'Craft for '+wares[key][2]+'g'):'')+button('Return to town','town()',8,'',false,true)+button(t.won?'Battle again':'Retry',t.won?"go('normal')":"go('retry')",4)+(t.tower&&t.won?button('Next floor',"go('tower')",0):''),'The town bell')
}
function visitPlan(){const key=s.result.plan;town();openArmory(5,key)}
function town(){s.home=true;s.result=null;refresh()}
box.oncancel=e=>{if(s.result){e.preventDefault();town()}}
const shops=['Blacksmith','Arcanist','Tavern','Guild Hall'];
function shop(i){openArmory(i)}
function hero(){openArmory(-1)}
function rename(){pop('Your name','Choose up to 13 characters.','<input id="nick" aria-label="Name" maxlength="13" value="'+safe(s.name)+'">'+button('Save','s.name=safe(document.getElementById(&quot;nick&quot;).value);refresh();hero()')+back())}
function openAttributes(){
 pop('Attributes','Gain three points per level. Reset free before level 20.',
 ['Might','Finesse','Focus','Vitality'].map((n,i)=>button(n+' · '+s.stats[i],'s.stats['+i+']++;save();draw();openAttributes()',0,['+0.6 power','+0.2% critical chance','+0.8 magic power and mana every other point','+3 HP'][i],!points(s))).join('')+button('Reset · '+resetCost()+'g','s.gold-=resetCost();s.stats.fill(0);save();draw();openAttributes()',null,'',s.gold<resetCost()||!s.stats.some(Boolean))+button('Back to hero','hero()',3)+back(),points(s)+' left')
}
const resetCost=()=>s.level<20?0:2*(8+Math.floor(s.level/2));
function portraitOf(id){
 const row=Math.floor(id%16/4),y=id>=16?row*100/3:[0,32.6,65.8,100][row];
 return `<span class="sprite" style="${id>=16?'background-image:url(wild.webp);':''}background-position:${id%4*100/3}% ${y}%"></span>`
}
function journal(mode=0){
 const ids=eligible(s);
 const cards=monsters.map(([name,,wins],id)=>{
  const key=relics[id-16],ready=ids.includes(id);
  if(mode===1&&!key||mode===2&&!legends.includes(id))return '';
  const label=s.pin===id?'Hunting':key&&s.plans[key]?'Plan found':ready?(s.kills[id]||0)+' wins':wins+' wins needed';
  return `<button class="tile" aria-pressed="${s.pin===id}" onclick="huntInfo(${id},${mode})"><div class="sample">${portraitOf(id)}</div><span>${name}</span><b>${label}</b></button>`
 }).join('');
 pop('Journal','','');
 box.classList.add('armory');
 box.innerHTML=`<div class="cap">${itemArt('book')}<h2>Bestiary</h2><b>${Object.keys(s.kills).length} / ${monsters.length}</b><button aria-label="Close" onclick="closeBox()">×</button></div>
 <div class="tabs">${['All foes','Blueprints','Bosses'].map((n,i)=>`<button aria-pressed="${mode===i}" onclick="journal(${i})">${n}</button>`).join('')}</div>
 <div class="tiles bestiary">${cards}</div><div class="foot"><button onclick="openArmory(5)">Relics</button><button onclick="closeBox()">Town</button></div>`;
}
function huntInfo(id,mode=1){
 const [name,,wins,moves,tip]=monsters[id],key=relics[id-16],kills=s.kills[id]||0;
 const locked=!eligible(s).includes(id),active=s.pin===id;
 const reason=locked&&!s.owned.length?'Buy gear or magic first':locked?'Requires '+wins+' total wins':!key&&kills<5?'Defeat this foe 5 times':'';
 const plan=key?itemArt(key,'prize')+'<b>'+nameOf(key)+'</b> · '+wares[key][3]+'<br>'+(s.plans[key]?'Blueprint found':'35% per win · guaranteed on win 3'):'';
 pop(name,'<span class="sample">'+portraitOf(id)+'</span>'+moves.split('|').map(m=>m.split(':')[0]).join(' → ')+'<br>'+(tip||'')+plan,
 button(active?'Stop hunting':reason||'Hunt with Battle','trackFoe('+id+')',4,active?'':reason?'':'Raises encounter chance from town',!!reason&&!active,true)+
 (key?button('View relic',"openArmory(5,'"+key+"')",6):'')+button('Journal','journal('+mode+')',3)+back(),kills+' wins')
}
function trackFoe(id){
 s.pin=s.pin===id?null:id;s.pity=0;refresh()
}
function tasks(){return [
 ['The lost chime',s.wins,3,12],['Student of fire',+s.owned.includes('spark'),1,8],
 ['Collector',s.owned.length,5,20],['Ten bells',s.wins,10,30],
 ...legends.slice(0,4).map((id,i)=>['Defeat '+monsters[id][0],s.kills[id]||0,1,25*(i+1)]),
 ['Tower climber',s.floor,5,80],['Master hunter',Object.keys(s.kills).length,16,150],
 ['Hundredfold',s.wins,100,250],
 ...legends.slice(4).map((id,i)=>['Defeat '+monsters[id][0],s.kills[id]||0,1,125+25*i]),
 ['Apprentice smith',Object.keys(s.plans).length,1,20],
 ['Relic collector',relics.filter(k=>s.owned.includes(k)).length,8,200],
 ['Full bestiary',Object.keys(s.kills).length,monsters.length,500]]}
function quests(){
 pop('Noticeboard','Each bounty pays once. Ring the bell with Battle to find your targets.',
 button('Endless Tower',"go('tower')",8,s.wins<10?'Unlock at 10 wins':!s.owned.length?'Buy gear or magic first':'Enter floor '+(s.floor+1),s.wins<10||!s.owned.length)+tasks().map(([n,a,b,g],i)=>button(n,'claim('+i+')',1,s.claims.includes(i)?'Claimed':Math.min(a,b)+' / '+b+' · '+(a>=b?'Claim ':'')+g+'g',s.claims.includes(i)||a<b)).join('')+back(),'Runevale')
}
function claim(i){const [,a,b,g]=tasks()[i];if(a<b||s.claims.includes(i))return;s.claims.push(i);s.gold+=g;save();draw();tone(600);quests()}
save();draw();
