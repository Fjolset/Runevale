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
 if(old?.gear&&(old.stats||old.stars)){
  s={...s,...old,stars:old.stars||[],plans:old.plans||{}};
  if(!old.stars){
   s.refunded=s.level>1;delete s.stats;
   const a=stats(s);
   for(const r of [s.run,s.result?.initial])if(r){r.h=Math.min(r.h,a.hp);r.m=Math.min(r.m,a.mp)}
  }
 }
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
 (gear.hand?itemArt(gear.hand,'held'):'')+(gear.guard?itemArt(gear.guard,'worn'):'')+(gear.relic?itemArt(gear.relic,'charm'):'')+(gear.pet?itemArt(gear.pet,'companion '+gear.pet):'')+'</div>'
}
function draw(){
 const a=stats(s),r=s.run,home=s.home||!r;
 document.querySelector('section').classList.toggle('home',home);
 $('head').innerHTML=icon(0)+'<h1>Runevale</h1><div id="gold" class="row">'+icon(1)+s.gold+'</div>'+button('Hero','hero()',3,'',!!r)+'<button aria-label="Toggle sound" onclick="s.mute=!s.mute;save();tone(440);draw()" '+(busy?'disabled':'')+'>'+icon(s.mute?9:2)+'</button>';
 $('xp').innerHTML='<i style="width:'+(s.level===100?100:100*s.xp/need(s))+'%"></i>';
 if(!home&&local)$('status').textContent='';
 if(home){
  $('hud').innerHTML='';
  scene.dataset.sky=s.sky;
  scene.innerHTML='<button class="chronicle" onclick="chronicle()">'+itemArt('book')+(s.pledged?'Story duel':s.seal?'Claim chapter':s.chapter===7?'Chronicle':'The Three Seals')+'</button>'+
   button('Battle',"go()",4,s.pledged?' · '+monsters[storyFoes[s.chapter]][0]:s.trial?' · '+trialNames[s.trial]:'',false,true)+'<button class="shop" onclick="shop(0)" aria-label="Visit the blacksmith"></button><button class="shop inn" onclick="shop(2)" aria-label="Visit the tavern"></button>';
  $('turn').textContent='Town square';
  $('msg').textContent=safe(s.name)+'  ·  Lv '+s.level+'  ·  '+(s.level===100?'MAX':s.xp+' / '+need(s)+' XP')+'  ·  '+s.wins+' wins';
  $('actions').innerHTML=button('Blacksmith','shop(0)',6,'Gear & forge')+button('Arcanist','shop(1)',5,'Learn spells')+button('Tavern','shop(2)',7,'Supplies')+button('Guild','shop(3)',0,available(s)?'Talents +'+available(s):'Classes & pets')+button('Journal','journal()',3,Object.keys(s.kills).length+' / '+monsters.length+' foes')+button('Quests','quests()',8,s.trial?'Trial · '+trialNames[s.trial]:'Bounties & Tower');
  if(local)$('status').textContent=s.pledged?'Story duel ready · '+monsters[storyFoes[s.chapter]][0]:s.seal?'Chapter complete! Open The Three Seals.':!s.owned.length?tips[+!!s.wins]:s.pin!==null?'Hunting '+monsters[s.pin][0]:points(s)?points(s)+' skill points · Hero → Skill Tree':'';
  if(s.result&&!s.home)result();
  return
 }
 const id=r.id,m=monsters[id],move=intent(s);
 if(local)$('status').textContent=(r.braced&&!starEffects(s).key4?'Rallied! ':'')+(r.story?sealHint(r):(r.trial?trialNames[r.trial]+' · +'+r.embers*4+' heat damage. Rally to cool.'+(r.trial===3?' No healing. ':' '):'')+(m[4]||''));
 $('hud').innerHTML='<div class="panel"><div class="name">'+safe(s.name)+'<small>LV '+s.level+'</small></div>'+bar(r.h,a.hp,'HP')+(a.mp?bar(r.m,a.mp,'MP'):'')+'</div><div id="place">'+(r.tower?'Floor '+r.tower:'Turn '+r.turn)+'</div><div class="panel" style="align-self:start"><div class="name">'+m[0]+'<small>'+(r.mark?'MARKED':r.trial?trialNames[r.trial].toUpperCase():r.echo?'ECHO':r.story?'SEAL':legends.includes(id)?'BOSS':'')+'</small></div>'+bar(r.e,r.max,'HP')+'</div>';
 scene.innerHTML=avatar()+'<div class="monster" style="width:'+(legends.includes(id)?32:id<4?23:28)+'%">'+portraitOf(id)+'</div><div id="intent" class="'+(move.heavy?'hot':'')+'">'+(move.heavy?'⚠ Heavy • ':'Next • ')+move.name+' · '+move.hit+' dmg'+(id===4&&r.turn%3===2?' + thorns':'')+'</div>';
 $('turn').textContent=(r.tower?'F'+r.tower+' · ':'')+'Turn '+r.turn;
 $('msg').textContent=r.note;
 $('actions').innerHTML=button(s.gear.hand?'Attack':'Punch',"play('hit')",s.gear.hand?4:null,rangeText(s,a)+' damage',busy,true)+button('Rally',"play('brace')",6,rallyText(a),busy)+(a.mp?button('Magic',"choices('spell')",5,r.m+' MP',busy):'')+(s.lessons[s.gear.class]?button(schools[s.gear.class][0][0],"play('signature')",0,r.used?'Used':'Once per duel',busy||r.used):'')+(Object.values(s.bag).some(Boolean)?button('Items',"choices('bag')",7,'Use one',busy):'')+button('Town','retreat()',8,'Retreat',busy);
}
function go(mode){if(busy)return;begin(s,mode);tone(215);refresh()}
function retreat(){pop('Leave the duel?','Forfeit this encounter without rewards. Used potions stay spent.',button('Retreat','s.run=null;s.home=true;refresh()',8)+button('Keep fighting','closeBox()',4))}
function choices(type){
 const r=s.run;
 pop(type==='spell'?'Spellbook':'Satchel','Choose one action.',Object.keys(wares).filter(k=>wares[k][1]===type&&(type==='bag'?s.bag[k]:s.owned.includes(k))).map(k=>{
 const [n,t,,desc]=wares[k],fn="play('"+k+"')";
 if(r.trial===3&&(k==='mend'||k==='tonic'))return button(n,fn,iconMap[t],'Healing is sealed',true);
 if(type==="bag"&&starEffects(s).key2)return button(n,fn,iconMap[t],"Blood Price disables potions",true);
 if(type==='bag')return button(n,fn,iconMap[t],s.bag[k]+' left · '+(r.trial===3?'Restore 8 MP':desc));
 const {cost,power,title,text}=spellInfo(s,k),wait=k==='mend'&&r.cd;
 const base=Math.round(power+(k==='mend'?.5:.8)*stats(s).focus);
 return button(title,fn,5,wait?'Ready in '+wait+' turns':cost+' MP · '+(k==='mend'?'Restore '+base+' HP':text+' · '+base+' base'),!!wait||r.m<cost||k==='mend'&&r.h===stats(s).hp)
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
 const t=s.result,key=plansByFoe[t.id];
 const reward=t.plan?itemArt(key,'prize')+'Blueprint discovered · '+nameOf(key):t.won&&key&&!s.plans[key]?'<br>'+nameOf(key)+' blueprint · '+s.kills[t.id]+'/3 wins':'';
 pop((t.trial?trialNames[t.trial]+' · ':'')+(t.won?'Victory!':'Defeated'),monsters[t.id][0]+(t.won?' defeated.<br>+'+t.gold+' gold · +'+t.xp+' XP'+(t.dust?' · +'+t.dust+' dust':'')+(t.levels?'<br>Level up! +3 skill points · Hero → Skill Tree':'')+(!s.owned.length?'<br>Spend 8 gold on a blade, vest or Spark.':''):' won this duel. Rest and try again.')+(t.study?'<br>'+nameOf(t.study)+' · New lesson available at the Arcanist':'')+(t.marks?'<br>+'+t.marks+' '+nameOf(s.gear.class)+' mastery'+(t.talent?' · Talent point earned!':''):'')+reward,
 (t.trial?button('Bell Trials','town();trialMenu()',0,'Change difficulty'):'')+
 (t.study?button('Visit Arcanist','visitLesson()',5):'')+
 (t.seal?button('Continue story','town();chronicle()',3,'Claim chapter reward'):'')+
 (t.talent?button('Train talent','town();openTraining()',0):'')+
 (t.plan?button(offerFor(key)===3?'Visit Guild':'Visit Blacksmith','visitPlan()',6,'Buy for '+wares[key][2]+'g'):'')+button('Return to town','town()',8,'',false,true)+button(t.won?'Battle again':'Retry',t.won?"go('normal')":"go('retry')",4)+(t.tower&&t.won?button('Next floor',"go('tower')",0):''),'The town bell')
}
function visitLesson(){const k=s.result.study;town();spellSchool(k)}
function visitPlan(){const key=s.result.plan;town();openArmory(offerFor(key),key)}
function town(){s.home=true;s.result=null;refresh()}
box.oncancel=e=>{if(s.result){e.preventDefault();town()}}
const shops=['Blacksmith','Arcanist','Tavern','Guild Hall'];
function shop(i){openArmory(i)}
function hero(){openArmory(-1)}
function rename(){pop('Your name','Choose up to 13 characters.','<input id="nick" aria-label="Name" maxlength="13" value="'+safe(s.name)+'">'+button('Save','s.name=safe(document.getElementById(&quot;nick&quot;).value);refresh();hero()')+back())}
function rallyText(a){
 const e=starEffects(s);
 return e.key4?(a.mp?'Fill MP':'Moonwell · no magic'):('+'+(50+(e.rally||0))+'% next turn'+(a.mp?' · +'+(3+bonus(s,'channel')+(e.channel||0))+' MP':''))
}
function portraitOf(id){
 const row=Math.floor(id%16/4),y=id>=32?[0,32.2,62.6,95.3][row]:id>=16?row*100/3:[0,32.6,65.8,100][row];
 return `<span class="sprite" style="${id>=32?'background-image:url(hunters.webp);clip-path:inset(1% 1.4% '+[1,3.8,3,0][row]+'% 1.4%);':id>=16?'background-image:url(wild.webp);':''}background-position:${id%4*100/3}% ${y}%"></span>`
}
function journal(mode=0){
 const ids=eligible(s);
 const cards=monsters.map(([name,,wins],id)=>{
  const key=plansByFoe[id],ready=ids.includes(id);
  if(mode===1&&!key||mode===2&&!legends.includes(id)||mode===3&&id<32)return '';
  const label=s.pin===id?'Hunting':key&&s.plans[key]?'Plan found':ready?(s.kills[id]||0)+' wins':wins+' wins needed';
  return `<button class="tile" aria-pressed="${s.pin===id}" onclick="huntInfo(${id},${mode})"><div class="sample">${portraitOf(id)}</div><span>${name}</span><b>${label}</b></button>`
 }).join('');
 pop('Journal','','');
 box.classList.add('armory');
 box.innerHTML=`<div class="cap">${itemArt('book')}<h2>Bestiary</h2><b>${Object.keys(s.kills).length} / ${monsters.length}</b><button aria-label="Close" onclick="closeBox()">×</button></div>
 <div class="tabs">${['All foes','Blueprints','Bosses','New hunts'].map((n,i)=>`<button aria-pressed="${mode===i}" onclick="journal(${i})">${n}</button>`).join('')}</div>
 <div class="tiles bestiary">${cards}</div><div class="foot"><button onclick="openArmory(5)">Relics</button><button onclick="closeBox()">Town</button></div>`;
}
function huntInfo(id,mode=1){
 const [name,,wins,moves,tip]=monsters[id],key=plansByFoe[id],kills=s.kills[id]||0;
 const locked=!eligible(s).includes(id),active=s.pin===id;
 const reason=locked&&!s.owned.length?'Buy gear or magic first':locked?'Requires '+wins+' total wins':!key&&kills<5?'Defeat this foe 5 times':'';
 const plan=key?itemArt(key,'prize')+'<b>'+nameOf(key)+'</b> · '+wares[key][3]+'<br>'+(s.plans[key]?'Blueprint found':'35% per win · guaranteed on win 3'):'';
 pop(name,'<span class="sample">'+portraitOf(id)+'</span>'+moves.split('|').map(m=>m.split(':')[0]).join(' → ')+'<br>'+(tip||'')+plan,
 button(active?'Stop hunting':reason||'Hunt with Battle','trackFoe('+id+')',4,active?'':reason?'':'Raises encounter chance from town',!!reason&&!active,true)+
 (key?button('View '+slotNames[wares[key][1]],"openArmory("+offerFor(key)+",'"+key+"')",6):'')+button('Journal','journal('+mode+')',3)+back(),kills+' wins')
}
function trackFoe(id){
 s.pin=s.pin===id?null:id;s.pity=0;refresh()
}
const chapters=[
 ['The Lost Chime','Bram, the smith','I forged the bell myself. This morning the fountain ran uphill, and I found a blank space in my ledger where its tongue should be. Win three duels. Listen for the note that follows each one.','Three notes, all the same. Bram strikes the anvil and a bell frame appears above the square. A green thread trails from its empty hook.'],
 ['A Green Promise','Lysa, bell keeper','The first keeper promised the grove a cup of water every dawn. Now the fountain has forgotten which way to flow. Listen twice to the breath of its oldest witness.','A scale lands in your palm. Its veins spell a name. When Lysa reads it aloud, the first drop falls back into the fountain.'],
 ['Tracks in Glass','Iven, archivist','Two wolves cross the frost on my window, but only one leaves tracks. Hold your ground when the mirror appears. Let the false wolf pass through you.','The glass clears. Inside the reflection, a child is holding the lost bell tongue. You recognise the little crown on his head.'],
 ['The Last Crown','The Ash King','I took the tongue to silence the bell. Every toll called another challenger, and every challenger took someone away. Show me a keeper who can stand still when the crown falls.','The king opens a scorched hand. Lysa hangs the tongue. The bell rings once, and every blank page fills with the names of those who made it home.'],
 ['Echoes · The Root','Lysa','The bell rings again, but its echo comes back sharp. The grove remembers its thirst. Carry a cup from the fountain and survive the answering breath.','The cup is empty. A root winds around the bell frame. For the first time, it flowers.'],
 ['Echoes · The Glass','Iven','A second reflection walks behind me. It is the archivist I might have been if I had kept the names. Can you break the glass without hurting him?','Your reflection stays when you walk away. It picks up the pen and starts a second ledger, this one for the living.'],
 ['Echoes · The Ember','The Ash King','A king may give up his crown. A memory cannot. Break its hold once more, and choose the light under which Runevale will remember us.','The last ember drifts up into the sky. Green and gold spill over the roofs. Now the bell answers only when someone chooses to ring it.']
];
function sealHint(r){
 if(r.id===8)return (r.open?'Double damage now! ':'')+'Survive two breaths · '+Math.min(2,r.breaths||0)+'/2. Rally on breath to double your next hit.';
 if(r.id===9)return r.dispelled?'Mirror shattered. Finish the duel.':r.mirror?'Mirror active! Rally now to reveal the real wolf.':'A mirror appears at 40% HP. Rally to dispel it.';
 return r.cracks===2?'Crown broken. Deal full damage.':'Heat '+(r.heat||0)+'/3 · Cracks '+(r.cracks||0)+'/2. Hit three times, then Rally on Crownfall.'
}
function chronicle(page=s.chapter){
 if(!s.home||s.run)return;
 const list=chapters.map(([title],i)=>`<button ${i>s.chapter?'disabled':''} aria-pressed="${page===i}" onclick="chronicle(${i})">${i<s.chapter?'✓':i+1} · ${title}</button>`).join('');
 const id=storyFoes[page],old=page<s.chapter,done=old||page===s.chapter&&(page===0?s.wins>=3:s.seal);
 let panel;
 if(page===7){
  panel=itemArt('phoenix','prize')+'<h2>The bell remembers</h2><p>All seven stories are recorded. Choose the light over Runevale. You can change it here at any time.</p>'+
   ['day','dusk','aurora'].map(k=>button((k===s.sky?'✓ ':'')+k[0].toUpperCase()+k.slice(1),"s.sky='"+k+"';save();draw();chronicle()")).join('')
 }else{
  const [title,speaker,line,ending]=chapters[page];
  const unlocked=canPledge(s);
  let action=old?button('Current chapter','chronicle()',8):
   done?button((page===0?'Speak to Bram':'Seal chapter')+' · +'+chapterGold[page]+'g','claimSeal()',1,'',false,true):
   !id?button('Return to town','closeBox()',4,Math.min(3,s.wins)+' / 3 victories'):
   unlocked?button(s.pledged?'Cancel story duel':'Prepare next Battle','toggleStory()',4,s.pledged?'Restore random encounters':monsters[id][0]+' · one encounter',false,true):
   button('Keep adventuring','closeBox()',4,!s.owned.length?'Buy gear or magic first':monsters[id][2]+' total wins required');
  panel=(id?'<div class="sample">'+portraitOf(id)+'</div>':itemArt('forge','prize'))+
   '<h2>'+title+'</h2><strong>'+speaker+'</strong><p class="dialogue">“'+line+'”</p>'+
   (done?'<p>'+ending+'</p>':id?'<p>'+(page>=4?'Echo · +80 HP and +6 base damage. ':'')+sealHint({id})+'</p>':'')+action
 }
 pop('Chronicle','','');box.classList.add('armory');
 box.innerHTML=`<div class="cap">${itemArt('book')}<h2>The Three Seals</h2><b>${s.chapter} / 7</b><button aria-label="Close" onclick="closeBox()">×</button></div>
 <div class="story"><article>${panel}</article><aside>${list}${s.chapter===7?'<button onclick="chronicle()">Town lights</button>':''}</aside></div>
 <div class="foot"><button onclick="quests()">Quests</button><button onclick="closeBox()">Town</button></div>`
}
function claimSeal(){
 if(!finishChapter(s))return;
 save();draw();tone(390,.55);chronicle()
}
function toggleStory(){
 if(pledge(s))refresh()
}

function trialMenu(){
 if(!s.home||s.run)return;
 const unlocked=s.wins>=25&&s.owned.length;
 const cards=trialNames.map((name,n)=>{
  const rule=n?trialRules.slice(1,n+1).join(' '):trialRules[0];
  const pay=n?`×${1+.25*n} gold · +${10*n} XP · +${2*n} dust`:'Regular rewards';
  return `<article>${itemArt(['book','phoenix','frost','skull'][n],'prize')}<strong>${name}${n?' · '+s.trials[n]+' wins':''}</strong>
  <p>${rule}</p><small>${n?'+'+65*n+'% HP and '+40*n+' flat HP · +'+4*n+' attack<br>':''}${pay}</small>
  <div><button class="${s.trial===n?'':'primary'}" ${s.trial===n||n&&!unlocked?'disabled':''} onclick="chooseTrial(${n})">${s.trial===n?'Active':n&&!unlocked?'Locked':n?'Activate '+name:'Restore normal'}</button></div></article>`
 }).join('');
 pop('Bell Trials','','');box.classList.add('armory');
 box.innerHTML=`<div class="cap">${itemArt('lion')}<h2>Bell Trials</h2><button aria-label="Close" onclick="closeBox()">×</button></div>
 <p>${unlocked?'Changes town Battle until you switch back. Story duels and the Tower are unaffected.':'Win 25 battles and buy permanent gear or magic to unlock optional challenges.'}</p>
 <div class="sets">${cards}</div><div class="foot"><button onclick="quests()">Quests</button><button onclick="closeBox()">Town</button></div>`
}
function chooseTrial(n){
 if(setTrial(s,n))refresh()
}

function tasks(){return [
 ['The lost chime',s.wins,3,12],['Student of fire',+s.owned.includes('spark'),1,8],
 ['Collector',s.owned.length,5,20],['Ten bells',s.wins,10,30],
 ...legends.slice(0,4).map((id,i)=>['Defeat '+monsters[id][0],s.kills[id]||0,1,25*(i+1)]),
 ['Tower climber',s.floor,5,80],['Master hunter',Object.keys(s.kills).length,16,150],
 ['Hundredfold',s.wins,100,250],
 ...legends.slice(4,8).map((id,i)=>['Defeat '+monsters[id][0],s.kills[id]||0,1,125+25*i]),
 ['Apprentice smith',Object.keys(s.plans).length,1,20],
 ['Relic collector',relics.filter(k=>s.owned.includes(k)).length,8,200],
 ['Veteran hunter',Object.keys(s.kills).length,32,500],
 ['First lesson',Object.keys(s.lessons).length,1,15],
 ['Apprentice',Math.max(0,...Object.values(s.marks)),10,40],
 ['Master of one',Math.max(0,...Object.values(s.marks)),300,600],
 ['Five disciplines',Object.values(s.marks).filter(x=>x>=50).length,5,500],
 ['Second circle',Object.keys(s.paths).length,1,25],
 ['Grand arcanist',Object.values(s.paths).filter(n=>n>=2).length,6,400],
 ...trialNames.slice(1).map((name,i)=>[name+' champion',s.trials[i+1],10,100*(i+1)]),
 ...legends.slice(8,12).map((id,i)=>['Defeat '+monsters[id][0],s.kills[id]||0,1,225+25*i]),
 ['Trophy cabinet',Object.keys(trophies).filter(k=>s.owned.includes(k)).length,8,325],
 ['Full bestiary',Object.keys(s.kills).length,48,750]].map(([n,a,b,g])=>[n,a,b,Math.ceil(g*.3)])}
function quests(){
 pop('Noticeboard','Each bounty pays once. Ring the bell with Battle to find your targets.',
 button('The Three Seals','chronicle()',3,s.chapter+' / 7 chapters')+button('Bell Trials','trialMenu()',0,s.wins<25?'Opens at 25 wins':'Difficulty · '+trialNames[s.trial])+button('Endless Tower',"go('tower')",8,s.wins<10?'Unlock at 10 wins':!s.owned.length?'Buy gear or magic first':'Enter floor '+(s.floor+1),s.wins<10||!s.owned.length)+tasks().map(([n,a,b,g],i)=>button(n,'claim('+i+')',1,s.claims.includes(i)?'Claimed':Math.min(a,b)+' / '+b+' · '+(a>=b?'Claim ':'')+g+'g',s.claims.includes(i)||a<b)).join('')+back(),'Runevale')
}
function claim(i){const [,a,b,g]=tasks()[i];if(a<b||s.claims.includes(i))return;s.claims.push(i);s.gold+=g;save();draw();tone(600);quests()}
save();draw();

// Keep the viewport mounted while changing selections so touch scrolling stays put.
let loomZoom=1,selectedStar='root';
function openLoom(){
 if(s.run||!s.home)return;
 box.classList.add('armory');box.scrollTop=0;
 const branches=paths.map(([name,color],b)=>`<button style="color:${color}" onclick="jumpStar('${b}key')">${name}</button>`).join('');
 const lines=links.map(([a,b])=>`<path d="M${stars[a].x} ${stars[a].y}L${stars[b].x} ${stars[b].y}"/>`).join('');
 const nodes=Object.values(stars).map(({id,x,y,branch,key,cost,title,info})=>{
  const sprite=paths.find(p=>p[3]===key)?.[2]||paths[branch][2];
  return `<button id="orb-${id}" style="left:${x}px;top:${y}px;--tint:${paths[branch][1]}" class="orb t${cost}" aria-label="${title} · ${info}" title="${title} · ${info}" onclick="selectStar('${id}')">${cost?itemArt(sprite):icon(0)}</button>`
 }).join('');
 box.innerHTML=`<div class="loom">
 <div class="cap"><h2>Skill Tree</h2><b id="balance"></b><button onclick="closeBox()" aria-label="Close">×</button></div>
 <div class="branches">${branches}</div>
 <div class="sky"><div id="viewport"><div id="extent"><div id="cosmos">
 <svg id="threads" width="1800" height="1800">${lines}</svg>${nodes}</div></div></div>
 <div class="zoom"><button onclick="zoomLoom(.2)" aria-label="Zoom in">+</button><button onclick="jumpStar('root')" aria-label="Center tree">◎</button><button onclick="zoomLoom(-.2)" aria-label="Zoom out">−</button></div></div>
 <div id="passive" aria-live="polite"></div>
 <div class="loomFoot"><button onclick="hero()">‹ Hero</button><span id="buildStats"></span><button id="clearTree" onclick="resetLoom()">Reset</button></div></div>`;
 const view=$('viewport');
 let drag;
 view.onpointerdown=e=>{
  if(e.pointerType!=='mouse'||e.button)return;
  drag=[e.clientX,e.clientY,view.scrollLeft,view.scrollTop]
 };
 view.onpointermove=e=>{
  if(!drag||!e.buttons)return;
  const dx=drag[0]-e.clientX,dy=drag[1]-e.clientY;
  if(Math.hypot(dx,dy)>5){view.setPointerCapture(e.pointerId);view.scrollTo(drag[2]+dx,drag[3]+dy)}
 };
 view.onpointerup=view.onpointercancel=()=>drag=null;
 loomZoom=1;zoomLoom(0);jumpStar('root')
}
function zoomLoom(delta){
 const v=$('viewport'),x=(v.scrollLeft+v.clientWidth/2)/loomZoom,y=(v.scrollTop+v.clientHeight/2)/loomZoom;
 loomZoom=Math.min(1.6,Math.max(.4,loomZoom+delta));
 $('extent').style.width=$('extent').style.height=1800*loomZoom+'px';
 $('cosmos').style.transform='scale('+loomZoom+')';
 v.scrollTo(x*loomZoom-v.clientWidth/2,y*loomZoom-v.clientHeight/2)
}
function jumpStar(id){
 selectStar(id);
 const v=$('viewport'),n=stars[id];
 v.scrollTo(n.x*loomZoom-v.clientWidth/2,n.y*loomZoom-v.clientHeight/2)
}
function selectStar(id){
 selectedStar=id;
 const n=stars[id],active=new Set(['root',...s.stars]),plan=route(s,id),cost=spent(plan),owned=active.has(id);
 const removable=owned&&id!=='root'&&connected(s.stars.filter(k=>k!==id));
 const label=owned?(removable?'Refund · '+n.cost:'Linked'):cost>points(s)?'Need '+(cost-points(s))+' more':(plan.length>1?'Learn path':'Learn')+' · '+cost;
 $('balance').textContent=points(s)+' points';
 $('clearTree').disabled=!s.stars.length;
 const a=stats(s);
 $('buildStats').textContent=a.hp+' HP · '+rangeText(s,a)+' DMG · '+a.armor+' Armor';
 for(const k in stars){
  const el=$('orb-'+k);
  el.classList.toggle('lit',active.has(k));
  el.classList.toggle('trail',plan.includes(k));
  el.classList.toggle('ready',stars[k].near.some(j=>active.has(j))&&!active.has(k));
  el.setAttribute('aria-pressed',String(k===id))
 }
 const lines=$('threads').children;
 links.forEach(([a,b],i)=>{
  const gold=active.has(a)&&active.has(b),preview=plan.includes(a)&&plan.includes(b)||plan[0]===a&&active.has(b)||plan[0]===b&&active.has(a);
  lines[i].setAttribute('stroke',gold?'#ffd373':preview?'#7fe4ff':'#495675')
 });
 const root=id==='root',head=root?'Star Loom':paths[n.branch][0]+(n.cost===6?' · Keystone':'')+' · '+n.title;
 const hint=root?(s.refunded?'Your attribute points are back. ':'')+'Drag to explore. Tap a star to preview its path. +3 points per level.':n.info;
 const detail=root?'':owned?(removable?'Learned':'Refund dependent stars first'):plan.length+' star'+(plan.length===1?'':'s')+' · '+cost+' pts';
 $('passive').innerHTML=`<div><strong style="color:${root?'#ffda88':paths[n.branch][1]}">${head}</strong><div>${hint}</div><small>${detail}</small></div>${root?'':`<button onclick="applyStar()" class="primary" ${(owned?!removable:cost>points(s))?'disabled':''}>${label}</button>`}`
}
function applyStar(){
 if(editStars(s,selectedStar)){
  s.refunded=false;save();draw();tone(650);selectStar(selectedStar)
 }
}
function resetLoom(){
 if(confirm('Refund all '+spent(s.stars)+' points for free?')&&editStars(s,'reset')){
  save();draw();jumpStar('root')
 }
}
