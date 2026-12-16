'use strict';
// Content IDs are stable save keys. Enemy rows: name, base HP, unlock wins, attack rotation.
const monsters=[
 ['Bell Rat',18,0,'Nip:4|Bell leap:16|Recover:0'],
 ['Wax Slime',20,0,'Drip:3|Scald:5|Wax surge:14'],
 ['Tin Recruit',22,0,'Jab:4|Shield charge:12|Rewind:0'],
 ['Thimble Imp',24,0,'Prick:4|Spark:5|Dive:15|Stumble:0'],
 ['Thornback',34,1,'Tusk:6|Bristle:3|Gore:19'],
 ['Coin Mimic',39,2,'Lure:0|Snap:24|Chomp:7'],
 ['Lantern Wraith',46,3,'Siphon:6|Haunt:8|Soul flare:24'],
 ['Hollow Duelist',50,4,'Riposte:5|Double cut:19|Feint:4'],
 ['Grove Drake',66,5,'Rake:7|Verdant breath:28|Molting:0'],
 ['Frostfang',83,12,'Howl:6|Lunge:32|Bite:9|Lunge:32'],
 ['Ash King',117,22,'Cinders:9|Brand:12|Crownfall:40'],
 ['Brass Hound',58,6,'Gnash:7|Overheat:28|Vent:0'],
 ['Bone Captain',65,8,'Cut:9|War cry:0|Execution:34'],
 ['Stitch Witch',70,10,'Thread:7|Curse:9|Unravel:27'],
 ['Glass Stag',82,15,'Antlers:8|Charge:25|Prism:31|Rest:0'],
 ['The Unbound',164,36,'Reap:12|Ruin:38|Consume:9|Eclipse:48|Rest:0']
];
const legends=[8,9,10,15];
const wares={
 blade:['Bent Practice Blade','hand',8,'10 base damage',10],
 vest:['Patchwork Vest','body',8,'11 armor',11,1],
 oak:['Oak Buckler','guard',16,'Block 3 more on Brace',3],
 wand:['Willow Wand','hand',16,'7 damage • +4 Focus',7],
 steel:['Dawnsteel','body',48,'26 armor',26,2],
 fang:['Moonfang','hand',72,'17 damage • +5 vs wounded foes',17],
 ember:['Emberguard','body',110,'42 armor • reflect 4 on Brace',42,3],
 aegis:['Bellkeeper Shield','guard',66,'Block 6 more on Brace',6],
 storm:['Stormweave','body',95,'21 armor • +8 Focus',21,2],
 sun:['Sunbreaker','hand',190,'25 damage • restore 2 MP on hit',25],
 dusk:['Dusk Plate','body',240,'65 armor • +18 HP',65,3],
 crown:['Kingsbane','hand',320,'34 damage • drain 3 HP',34],
 tonic:['Small Tonic','bag',4,'Restore 18 HP • uses one turn',18],
 elixir:['Star Elixir','bag',10,'Restore 36 HP and 8 MP',36],
 spark:['Spark','spell',8,'Fire strike',4,12],
 ice:['Needle Ice','spell',16,'Frost • reduce incoming damage 20%',5,9],
 mend:['Mend','spell',24,'Restore health • two-turn cooldown',6,14],
 shock:['Static Brand','spell',32,'Next strike deals 50% more',5,8],
 comet:['Sun Comet','spell',95,'Heavy fire strike',10,32],
 siphon:['Nightfall','spell',135,'Recover half the damage as HP',9,20],
 warrior:['Warrior','class',60,'+6 physical damage'],
 mage:['Mage','class',60,'+10 Focus • +6 MP after first lesson'],
 ranger:['Ranger','class',60,'+25% critical chance'],
 necro:['Necromancer','class',60,'Drain 3 HP on damaging attacks'],
 paladin:['Paladin','class',60,'Recover 5 HP when bracing'],
 finch:['Coal Finch','pet',80,'+6 fire damage'],
 moss:['Mossback','pet',80,'+20 maximum HP'],
 lynx:['Copper Lynx','pet',120,'+5 physical damage']
};
const fresh=(seed=Date.now())=>({name:'Hero',gold:0,xp:0,level:1,stats:[0,0,0,0],owned:[],gear:{},bag:{},wins:0,kills:{},seen:{},last:[],seed:seed>>>0,run:null,result:null,home:true,mute:false,pin:null,pity:0,floor:0,dust:0,rank:{},claims:[],discover:0});
function roll(s,n){s.seed=(Math.imul(s.seed,1664525)+1013904223)>>>0;return Math.floor(s.seed*n/4294967296)}
function stats(s){
 const {hand:h,body:b,guard:g,pet:p,class:c}=s.gear,[str,agi,foc,vit]=s.stats,l=s.level;
 const magic=s.owned.some(k=>wares[k][1]==='spell');
 return {hp:40+4*(l-1)+3*vit+(b==='dusk'?18:0)+(p==='moss'?20:0),
 mp:magic?12+Math.floor(foc/2)+(c==='mage'?6:0):0,
 hit:Math.round((h?wares[h][4]:6+Math.floor((l-1)/4))+.6*str+(c==='warrior'?6:0)+(p==='lynx'?5:0)+(s.rank[h]||0)*2),
 armor:(wares[b]?.[4]||0)+(s.rank[b]||0)*6,block:wares[g]?.[4]||0,
 focus:foc+(h==='wand'?4:0)+(b==='storm'?8:0)+(c==='mage'?10:0),
 crit:Math.min(65,agi*.2+(c==='ranger'?25:0))};
}
const need=s=>10*(s.level+3),points=s=>3*(s.level-1)-s.stats.reduce((a,b)=>a+b,0);
function buy(s,k){
 const w=wares[k];if(!w||s.run||s.gold<w[2]||s.owned.includes(k)||s.level<({class:5,pet:10}[w[1]]||1))return false;
 s.gold-=w[2];
 if(w[1]==='bag')s.bag[k]=(s.bag[k]||0)+1;
 else{s.owned.push(k);if(w[1]!=='spell')s.gear[w[1]]=k}
 return true;
}
function eligible(s){return monsters.map((_,i)=>i).filter(i=>monsters[i][2]===0||s.owned.length&&s.wins>=monsters[i][2])}
function begin(s,mode='normal'){
 if(s.run)return;
 const ids=eligible(s),novice=!s.owned.length;
 let pool=ids.filter(i=>!s.last.slice(ids.length>=8?-3:-1).includes(i));
 const unseen=pool.filter(i=>!s.seen[i]);
 let id;
 if(mode==='retry'&&s.result&&!s.result.won)return Object.assign(s,{home:false,run:s.result.initial,result:null});
 if(mode==='tower'&&(s.wins<10||novice))return;
 if(mode==='tower'&&(s.floor+1)%5===0)id=legends[Math.floor(s.floor/5)%4];
 else if(pool.includes(s.pin)&&(s.pity>=7||roll(s,100)<20))id=s.pin;
 else if(unseen.length&&(s.discover>=4||roll(s,100)<40))id=unseen[roll(s,unseen.length)];
 else id=pool[roll(s,pool.length)];
 const scale=novice?0:Math.min(s.level-1,99),tower=mode==='tower'?s.floor+1:0;
 const max=monsters[id][1]+scale*3+tower*7;
 let a=stats(s);
 s.run={id,turn:1,max,e:max,h:a.hp,m:a.mp,tower,scale,cd:0,mark:false,note:monsters[id][0]+' answers the bell.'};
 s.home=false;s.result=null;
}
function intent(s,brace=false,chill=false){
 const r=s.run,a=stats(s),moves=monsters[r.id][3].split('|'),[name,value]=moves[(r.turn-1)%moves.length].split(':');
 const heavy=+value>=12,raw=+value?+value+Math.floor(r.scale*.62+r.tower*.9):0;
 let hit=Math.round(raw*(40+4*s.level)/(40+4*s.level+a.armor)*(brace?.25:1)*(chill?.8:1));
 return {name,heavy,hit:Math.max(0,hit-(brace?a.block:0))};
}
function action(s,k){
 const r=s.run;if(!r||s.home)return false;
 const a=stats(s),g=s.gear,w=wares[k],brace=k==='brace',move=intent(s,brace,k==='ice');
 let dmg=0,heal=0,label='',crit=false;
 if(k==='hit'){
  dmg=a.hit+(g.hand==='fang'&&r.e<=r.max/2?5:0);label=g.hand?'Strike':'Punch';
  if(g.hand==='sun')r.m+=2;if(g.hand==='crown')heal=3;
  if(r.id===4&&r.turn%3===2)move.hit+=3;
 }else if(brace){label='Brace';r.m+=3;if(g.class==='paladin')heal=5;if(g.body==='ember')dmg=4}
 else if(w?.[1]==='spell'&&s.owned.includes(k)&&r.m>=w[4]){
  if(k==='mend'&&(r.cd||r.h===a.hp))return false;
  label=w[0];r.m-=w[4];
  if(k==='mend'){heal=Math.round(14+.5*a.focus);r.cd=3}
  else{
   dmg=w[5]+.8*a.focus;
   if(['spark','comet'].includes(k)){if(g.pet==='finch')dmg+=6;if(r.id===9)dmg*=1.5}
   if(k==='ice'&&r.id===10)dmg*=1.5;
   if(k==='siphon')heal=Math.floor(dmg/2);
  }
 }else if(w?.[1]==='bag'&&s.bag[k]>0){s.bag[k]--;heal=w[4];label=w[0];if(k==='elixir')r.m+=8}
 else return false;
 if(dmg&&!brace){
  crit=roll(s,1000)<a.crit*10;dmg=Math.round(dmg*(crit?1.5:1)*(r.mark?1.5:1));r.mark=k==='shock';
  if(g.class==='necro')heal+=3;
 }
 r.e=Math.max(0,r.e-dmg);r.h=Math.min(a.hp,r.h+heal);r.m=Math.min(a.mp,r.m);
 const incoming=r.e?move.hit:0;r.h=Math.max(0,r.h-incoming);
 r.note=label+(crit?'! Critical':'')+(dmg?' −'+dmg:'')+(heal?' +'+heal+' HP':'')+'  ·  '+(r.e?move.name+' −'+incoming:'Victory!');
 r.turn++;if(r.cd)r.cd--;
 if(!r.h||!r.e)resolveFight(s);
 return {dmg,incoming,heal};
}
function resolveFight(s){
 const r=s.run,id=r.id,won=!r.e,boss=legends.includes(id),a=stats(s);
 let gold=0,xp=0,dust=0,level=s.level;
 s.result={won,id,tower:r.tower,initial:{...r,h:a.hp,m:a.mp,e:r.max,turn:1,mark:false,cd:0,note:'Another chance.'}};
 if(won){
  gold=(8+Math.floor(s.level/2))*(boss?4:1)+r.tower*2;xp=boss?30:10;dust=s.owned.length?(boss?4:1):0;
  s.gold+=gold;s.xp+=xp;s.dust+=dust;s.wins++;s.kills[id]=(s.kills[id]||0)+1;
  s.floor=Math.max(s.floor,r.tower);s.pity=id===s.pin?0:s.pity+1;
  while(s.level<100&&s.xp>=need(s)){s.xp-=need(s);s.level++}
 }
 s.last=[...s.last,id].slice(-3);s.discover=s.seen[id]?s.discover+1:0;s.seen[id]=true;
 Object.assign(s.result,{gold,xp,dust,levels:s.level-level});s.run=null;
}
if(typeof module!=='undefined')module.exports={fresh,action,begin,buy,stats,eligible,wares,monsters,intent};
