
const $=s=>document.querySelector(s);
const fitUI=()=>{const w=document.querySelector('.scr').clientWidth;document.documentElement.style.setProperty('--sw',w+'px')};addEventListener('resize',fitUI);fitUI();
const C=$('#scr');let X=C.getContext('2d');X.imageSmoothingEnabled=false;
const T=16,MW=48,MH=56,KEY='frameshift-v1';
const rnd=(a,b)=>a+Math.random()*(b-a),ri=(a,b)=>Math.floor(rnd(a,b+1)),pick=a=>a[Math.floor(Math.random()*a.length)];
const KC='#1d1b26',TE='#2fb5a6';

/* ---------- data ---------- */
const ANI={dog:{n:'Dog',c:'#c9a06b',d:'#7d5c36'},hawk:{n:'Hawk',c:'#9a6a43',d:'#5b3a22',x:'#f2c94c'},mantis:{n:'Mantis',c:'#7cc354',d:'#3f7a2a'},rhino:{n:'Rhino',c:'#9aa1aa',d:'#5d636b'},turtle:{n:'Turtle',c:'#4f9a6a',d:'#a8743a'},gorilla:{n:'Gorilla',c:'#6a6274',d:'#2f2a36'},scorpion:{n:'Scorpion',c:'#c4553a',d:'#7a2c1c'},cheetah:{n:'Cheetah',c:'#e9b24c',d:'#6a4320'},over:{n:'Overclock',c:'#3a3346',d:'#e0409a'},pom:{n:'Pomeranian',c:'#ec9d45',d:'#fff0d6'},goose:{n:'Goose',c:'#f2f2ee',d:'#9aa1aa',x:'#f08a2a'},coon:{n:'Maine Coon',c:'#8a6a4a',d:'#4a3420',x:'#9be070'}};
const PARTS={
 head:{dog:{p:0,s:{atk:1},t:{n:'Howl Beam',m:1.7,e:5}},hawk:{p:300,s:{atk:3,spd:2},t:{n:'Laser Eye',m:2,e:7,pierce:1}},mantis:{p:480,s:{atk:5},t:{n:'Twin Slice',m:1.25,e:6,hits:2}},rhino:{p:900,s:{atk:6,def:3},t:{n:'Horn Rush',m:2.6,e:9}},cheetah:{p:600,s:{atk:2,spd:4},t:{n:'Pounce',m:1.9,e:5}},turtle:{p:450,s:{def:4,hp:15},t:{n:'Shell Ping',m:1.5,e:3}},pom:{p:200,s:{atk:2,spd:1},t:{n:'Yap Blast',m:1.8,e:5}},goose:{p:1000,s:{atk:5,def:3,spd:2},t:{n:'HONK',m:.9,e:8,all:1,stun:1}},coon:{p:700,s:{hp:20,def:2},t:{n:'Power Nap',heal:.5,e:9}},gorilla:{p:1800,r:1,s:{atk:8,hp:25,def:2},t:{n:'Chest Slam',m:2.2,e:8,all:1}},scorpion:{p:2200,r:1,s:{atk:10,spd:2},t:{n:'Venom Sting',m:3.2,e:11}}},
 core:{dog:{p:0,s:{def:2,en:10}},turtle:{p:300,s:{hp:30,def:6,en:8}},gorilla:{p:700,s:{hp:45,def:4,atk:4,en:12}},rhino:{p:1200,s:{hp:70,def:9,en:10}},cheetah:{p:650,s:{hp:15,spd:5,en:14}},mantis:{p:550,s:{hp:10,atk:6,en:16}},pom:{p:200,s:{hp:12,def:3,en:12}},goose:{p:1300,s:{hp:55,atk:5,def:5,en:18}},coon:{p:850,s:{hp:40,def:3,spd:-2},pas:{shrug:.2}},hawk:{p:1900,r:1,s:{hp:35,spd:7,atk:5,en:16}},scorpion:{p:2600,r:1,s:{hp:60,atk:9,def:5,en:20}},over:{p:-1,s:{hp:90,def:9,atk:9,en:25}}},
 arms:{dog:{p:0,s:{atk:2},k:{n:'Bite',m:1.8,cd:3}},mantis:{p:400,s:{atk:6},k:{n:'Scythe',m:2.4,cd:3}},gorilla:{p:750,s:{atk:9},k:{n:'Ground Pound',m:1.5,cd:3,all:1}},scorpion:{p:1100,s:{atk:7},k:{n:'Tail Spear',m:3,cd:4}},hawk:{p:500,s:{atk:4,spd:2},k:{n:'Dive Talon',m:2,cd:2}},rhino:{p:950,s:{atk:5,def:3},k:{n:'Gore Charge',m:2.8,cd:4}},pom:{p:250,s:{atk:3},k:{n:'Fluff Frenzy',m:.8,hits:3,cd:3}},goose:{p:1100,s:{atk:8,spd:2},k:{n:'Wing Slap',m:1.8,cd:2,stun:1}},coon:{p:900,s:{atk:6},k:{n:'Casual Swat',m:2.2,cd:3,wild:1}},cheetah:{p:1700,r:1,s:{atk:7,spd:6},k:{n:'Rend',m:1.1,hits:3,cd:3}},turtle:{p:1500,r:1,s:{atk:4,def:8,hp:20},k:{n:'Shell Bash',m:2,cd:3,stun:1}}},
 legs:{dog:{p:0,s:{spd:3}},cheetah:{p:520,s:{spd:9}},turtle:{p:350,s:{spd:-2,def:6,hp:25}},hawk:{p:650,s:{spd:6,atk:3}},rhino:{p:800,s:{hp:35,def:4,atk:2,spd:-1}},mantis:{p:550,s:{spd:5,atk:4}},pom:{p:180,s:{spd:5}},goose:{p:900,s:{spd:8,def:4,hp:15}},coon:{p:650,s:{hp:20,def:3,spd:-1},pas:{shrug:.1}},gorilla:{p:1900,r:1,s:{hp:45,atk:6,def:5,spd:-1}},scorpion:{p:2400,r:1,s:{spd:7,atk:8,def:4}}}
};
Object.defineProperty(ANI.dog,'n',{get(){return S.g=='girl'?'Cat':'Dog'}});
Object.defineProperty(PARTS.head.dog.t,'n',{get(){return S.g=='girl'?'Hiss Beam':'Howl Beam'}});
Object.defineProperty(PARTS.arms.dog.k,'n',{get(){return S.g=='girl'?'Claw':'Bite'}});
const reqLv=p=>1;
const SETS={
 dog:{n:'Pet Set',t:[[2,{def:1,hp:8}],[4,{atk:3,def:2,hp:20}]]},
 hawk:{n:'Sky Hunter',t:[[2,{spd:3}],[4,{atk:6,spd:8}]]},
 mantis:{n:'Ambush Predator',t:[[2,{atk:3}],[4,{atk:8,spd:3}]]},
 rhino:{n:'Armoured Charge',t:[[2,{hp:20,def:2}],[4,{hp:50,def:6,atk:3}]]},
 cheetah:{n:'Sprinter',t:[[2,{spd:4}],[4,{spd:10,atk:5}]]},
 turtle:{n:'Fortress',t:[[2,{def:3,hp:10}],[4,{def:9,hp:45}]]},
 gorilla:{n:'Brute Force',t:[[2,{atk:5,hp:20}],[4,{atk:10,hp:50,def:3}]],},
 scorpion:{n:'Deadly Sting',t:[[2,{atk:5}],[4,{atk:12,spd:4,def:3}]]},
 pom:{n:'Fluff Squad',t:[[2,{spd:2,en:4}],[4,{atk:4,spd:4,en:10}]]},
 goose:{n:'Untitled Goose Game',t:[[2,{atk:3,def:2}],[4,{atk:8,def:6,spd:5,hp:40,en:10,shrug:.1}]]},
 coon:{n:'Unbothered',t:[[2,{hp:20}],[4,{hp:60,def:4,shrug:.15}]]}
};
function setBon(eq){eq=eq||S.eq;const c={},ts={},o=[];
 for(const k of SLOTS){const a=eq[k],f=ANI[a].fam;if(f){c[f]=(c[f]||0)+1;ts[f]=(ts[f]||0)+ANI[a].tier}else c[a]=(c[a]||0)+1}
 for(const a in c){if(TSETS[a]){let b=null;for(const [n,v] of TSETS[a].t)if(c[a]>=n)b=[n,v];if(b){const m=.6+.4*ts[a]/c[a],sc={};for(const q in b[1])sc[q]=q=='shrug'?b[1][q]*m:Math.round(b[1][q]*m);o.push({a,name:TSETS[a].n,c:c[a],n:b[0],b:sc,max:4})}continue}
  const st=SETS[a];if(!st)continue;let b=null;for(const [n,v] of st.t)if(c[a]>=n)b=[n,v];if(b)o.push({a,name:st.n,c:c[a],n:b[0],b:b[1],max:st.t[st.t.length-1][0]})}return o}
const bfmt=b=>Object.entries(b).map(([q,v])=>q=='shrug'?Math.round(v*100)+'% shrug':q.toUpperCase()+'+'+v).join(' ');
const setTxt=()=>setBon().map(x=>`${x.name} ${x.c}/${x.max}: ${bfmt(x.b)}`).join(' · ');
const SLOTS=['head','core','arms','legs'],SN={head:'Head',core:'Core',arms:'Arms',legs:'Legs'};
const TREES={
 bear:{n:'Bear',role:'Defence',blurb:'Tough frames: big HP and DEF, healing and stuns.',tc:['#8a5a3a','#8a8f98','#d4a93a','#7ae0ff'],dk:['#4a2f1c','#4d525a','#7a5a14','#2a6a8a']},
 tiger:{n:'Tiger',role:'Attack',blurb:'Raw damage: heavy hits and multi-strike claws.',tc:['#e08a2a','#e8a040','#f0c040','#ff6a3a'],dk:['#3a2a1a','#5a3a1a','#6a4a10','#7a1a0a']},
 sting:{n:'Scorpion',role:'Special',blurb:'Tricks: never-miss venom, stinging volleys on all foes, speed and energy.',tc:['#8a4aa0','#a050c0','#c060e0','#ff70ff'],dk:['#3a1a4a','#4a2060','#601a80','#80105a']}
};
const TI=['I','II','III','IV'],TM=[1,1.6,2.3,3.1],TP=[1,2.4,5,9],SP={head:260,core:300,arms:300,legs:240};
const TB={
 bear:{head:{def:2,hp:6},core:{hp:20,def:3,en:3},arms:{def:1,atk:1,hp:6},legs:{hp:10,def:2}},
 tiger:{head:{atk:3,spd:1},core:{atk:2,hp:8,en:4},arms:{atk:4},legs:{spd:3,atk:1}},
 sting:{head:{atk:2,spd:2,en:3,sa:4},core:{hp:10,en:8,spd:1,sd:4},arms:{atk:3,spd:1,sa:3},legs:{spd:3,def:1,en:2,sd:3}}};
const THD={bear:i=>({n:'Hibernate',heal:[.3,.4,.5,.65][i],e:[6,7,8,9][i]}),tiger:i=>({n:'Pounce Strike',m:[1.9,2.3,2.7,3.2][i],e:[6,7,8,9][i],ph:1}),sting:i=>({n:'Stinger Volley',m:[.9,1.1,1.3,1.5][i],e:[8,9,10,11][i],all:1,stun:i>=1?1:0})};
const ARM={bear:i=>({n:'Maul Slam',m:[1.3,1.5,1.8,2.1][i],cd:3,stun:1}),tiger:i=>({n:'Rending Claws',m:[.8,.9,1,1.1][i],hits:[2,2,3,3][i],cd:3}),sting:i=>({n:'Venom Spit',m:[1.5,1.8,2.1,2.5][i],cd:3,pierce:1,sp:1})};
for(const t in TREES)for(let i=0;i<4;i++){ANI[t+(i+1)]={n:TREES[t].n+' Mk '+TI[i],c:TREES[t].tc[i],d:TREES[t].dk[i],x:'#f2c94c',fam:t,tier:i+1};
 for(const sl of SLOTS){const st={};for(const q in TB[t][sl])st[q]=Math.max(1,Math.round(TB[t][sl][q]*TM[i]));const p={p:Math.round(SP[sl]*TP[i]/10)*10,s:st,tr:t,tier:i+1};
  if(sl=='head')p.t=THD[t](i);if(sl=='arms')p.k=ARM[t](i);if(sl=='core'&&t=='bear'&&i>0)p.pas={shrug:[0,.04,.08,.12][i]};PARTS[sl][t+(i+1)]=p}}
for(const t in TREES)for(let i=0;i<4;i++)for(const sl of SLOTS){const b=PARTS[sl][t+(i+1)],st={};for(const q in b.s)st[q]=Math.max(b.s[q]+1,Math.round(b.s[q]*1.35));
 const p={p:0,s:st,r:1,drop:1,tier:i+1,fam:t};if(b.t)p.t={...b.t};if(b.k)p.k={...b.k};if(b.pas)p.pas={...b.pas};PARTS[sl][t+(i+1)+'x']=p;
 if(!ANI[t+(i+1)+'x'])ANI[t+(i+1)+'x']={...ANI[t+(i+1)],n:'Prototype '+TREES[t].n+' Mk '+TI[i]}}
const TSETS={bear:{n:'Bear Fortress',t:[[2,{def:2,hp:8}],[4,{def:4,hp:22,shrug:.03}]]},tiger:{n:'Tiger Fury',t:[[2,{atk:2,spd:1}],[4,{atk:5,spd:3}]]},sting:{n:'Scorpion Venom',t:[[2,{spd:2,en:3}],[4,{atk:3,spd:3,en:8}]]}};
const FVIS=['hawk','mantis','rhino','turtle','gorilla','scorpion','cheetah','pom','goose','coon','bear','tiger'],FVN={hawk:'Hawk',mantis:'Mantis',rhino:'Rhino',turtle:'Turtle',gorilla:'Gorilla',scorpion:'Scorpion',cheetah:'Cheetah',pom:'Pom',goose:'Goose',coon:'Coon',bear:'Bear',tiger:'Tiger'},FADJ=['Ember','Frost','Storm','Neon','Iron','Velvet','Cobalt','Jade','Solar','Lunar','Rusty','Crimson','Golden','Shadow','Misty','Turbo','Cosmic','Mossy','Chrome','Sunset','Onyx','Coral','Static','Royal'],FROLE=['tiger','bear','sting'];
function regF(n){const k='F'+n;if(ANI[k])return k;const h=(n*47)%360,vis=FVIS[(n*5+(n>>2))%12],adj=FADJ[(n*7+3)%24],r=FROLE[n%3],nm=adj+' '+FVN[vis],M=3.4+.35*(n-1),gs=1+.1*(n-1);
 ANI[k]={n:nm,c:`hsl(${h},55%,52%)`,d:`hsl(${h},60%,26%)`,x:`hsl(${(h+40)%360},85%,68%)`,fam:k,role:r,vis,tier:4};
 for(const sl of SLOTS){const st={};for(const q in TB[r][sl])st[q]=Math.max(2,Math.round(TB[r][sl][q]*M));const p={p:Math.round(SP[sl]*9*(1+.3*(n-1))/10)*10,s:st,fl:n};if(sl=='head')p.t=THD[r](3);if(sl=='arms')p.k=ARM[r](3);PARTS[sl][k]=p}
 TSETS[k]={n:nm,t:TSETS[r].t.map(([c,b])=>[c,Object.fromEntries(Object.entries(b).map(([q,v])=>[q,q=='shrug'?v:Math.max(1,Math.round(v*gs))]))])};return k}
const LN=['Prism','Mythic','Apex','Omega','Eclipse','Zenith','Aurora','Nova'],HBN=['Rogue Terminal','Ghost in the Lift','Sentient Vending Rack','Phantom Admin','Forgotten Backup Bot','Mimic Locker','Broken Jukebox','Cursed Printer'];
function regL(n){const k='L'+n;if(ANI[k])return k;const sl=SLOTS[(n-1)%4],h=(n*83)%360,vis=FVIS[(n*7+2)%12],M=(3.4+.35*(n-1))*.6,st={};
 for(const r of FROLE)for(const q in TB[r][sl])st[q]=(st[q]||0)+TB[r][sl][q]*M;for(const q in st)st[q]=Math.max(2,Math.round(st[q]));
 ANI[k]={n:LN[(n-1)%8]+' '+FVN[vis],c:`hsl(${h},70%,60%)`,d:`hsl(${h},70%,30%)`,x:'#ffe066',vis,tier:4};
 const p={p:0,s:st,r:1,leg:1,fl:n};if(sl=='head')p.t={n:'Prism Burst',m:2,e:9,all:1};if(sl=='arms')p.k={n:'Prism Strike',m:2.4,cd:3,stun:1};if(sl=='core'||sl=='legs')p.pas={shrug:Math.min(.12,.05+.004*n)};
 PARTS[sl][k]=p;return k}
function regOwned(){for(const sl of SLOTS)for(const k of [...S.own[sl],S.eq[sl]]){const m=/^([FL])(\d+)$/.exec(k);if(m)(m[1]=='F'?regF:regL)(+m[2])}}
const fbon=k=>TSETS[k].t.map(([c,b])=>c+'pc: '+bfmt(Object.fromEntries(Object.entries(b).map(([q,v])=>[q,q=='shrug'?v*2.2:Math.round(v*2.2)])))).join(' · ');
const COS={bow:{n:'Bow Tie',p:1500,sl:'neck'},top:{n:'Top Hat',p:2500,sl:'hat'},shades:{n:'Cool Shades',p:3500,sl:'face'},crown:{n:'Royal Crown',p:8000,sl:'hat'}};
const setName=k=>{const f=ANI[k]&&ANI[k].fam;return f?TSETS[f].n:(SETS[k]&&SETS[k].n)};
const EN={
 vac:{n:'Vac-Bot',spr:'vac',c:'#d04a4a',hp:22,atk:7,def:2,spd:8,xp:6,cash:15},
 drone:{n:'Patrol Drone',spr:'drone',c:'#4a7bd0',hp:16,atk:8,def:1,spd:14,xp:6,cash:15},
 parcel:{n:'Parcel Bot',spr:'parcel',c:'#d08a3a',hp:30,atk:6,def:4,spd:6,xp:7,cash:18},
 mower:{n:'Mow-Bot',spr:'vac',c:'#3aa04a',hp:30,atk:9,def:4,spd:9,xp:7,cash:17},
 drone2:{n:'Hornet Drone',spr:'drone',c:'#e0b030',hp:22,atk:10,def:3,spd:16,xp:7,cash:17},
 sprink:{n:'Sprinkler Bot',spr:'parcel',c:'#3a9ad0',hp:34,atk:8,def:5,spd:7,xp:8,cash:19,big:1},
 fork:{n:'Forklift',spr:'parcel',c:'#e0c030',hp:40,atk:11,def:6,spd:7,xp:8,cash:20,big:1},
 crane:{n:'Crane Claw',spr:'sec',c:'#b07a3a',hp:34,atk:12,def:5,spd:10,xp:8,cash:20},
 drone3:{n:'Gull Drone',spr:'drone',c:'#d8d8e0',hp:26,atk:11,def:4,spd:17,xp:7,cash:19},
 sec:{n:'Sec-Unit',spr:'sec',c:'#5060a0',hp:40,atk:13,def:7,spd:11,xp:9,cash:22,big:1},
 riot:{n:'Riot Drone',spr:'drone',c:'#a03050',hp:30,atk:13,def:6,spd:18,xp:9,cash:22},
 vac3:{n:'Janitor Unit',spr:'vac',c:'#7a40a0',hp:44,atk:12,def:8,spd:10,xp:9,cash:22},
 halo:{n:'HALO-9',boss:'halo',L:22,hp:560,atk:34,def:17,spd:15,xp:1500,cash:3000,big:1,fixed:1,bn:'NOVA BURST',bm:3},
 forge:{n:'FORGE-3',boss:'forge',L:30,hp:1000,atk:58,def:34,spd:17,xp:5000,cash:8000,big:1,fixed:1,bn:'MELTDOWN',bm:3.2,pw:1.4},
 smelt:{n:'Smelt-Bot',spr:'sec',c:'#e0702a',hp:55,atk:16,def:11,spd:10,xp:12,cash:28,big:1,pw:1.5},
 welder:{n:'Welder Drone',spr:'drone',c:'#ffd040',hp:40,atk:18,def:9,spd:18,xp:12,cash:28,pw:1.5},
 slag:{n:'Slag Crawler',spr:'vac',c:'#a04020',hp:62,atk:15,def:13,spd:8,xp:13,cash:30,pw:1.5},
 rail:{n:'Rail Guard',spr:'sec',c:'#9040d0',hp:66,atk:20,def:14,spd:13,xp:15,cash:34,big:1,pw:1.6},
 arc:{n:'Arc Drone',spr:'drone',c:'#40e0ff',hp:48,atk:22,def:11,spd:20,xp:15,cash:34,pw:1.6},
 phase:{n:'Phase Bot',spr:'parcel',c:'#e040c0',hp:74,atk:19,def:16,spd:12,xp:16,cash:36,big:1,pw:1.6},
 vend:{n:'VEND-0',boss:'vend',L:22,hp:480,atk:40,def:21,spd:14,xp:1200,cash:1500,big:1,fixed:1,bn:'CAN BARRAGE',bm:3.5}
};
const ZN={
 n:{n:'Back Alleys',lv:[1,3],e:['vac','drone','parcel'],sky:['#3a2f5a','#d06a6a'],gr:'#4a4a58'},
 g:{n:'Greenway Park',lv:[3,6],e:['mower','drone2','sprink'],sky:['#6ab0e0','#cde8f0'],gr:'#5aa04a'},
 r:{n:'Dockyards',lv:[5,9],e:['fork','crane','drone3'],sky:['#e08a4a','#f0d08a'],gr:'#7a6a5a'},
 c:{n:'Spire Plaza',lv:[8,11],e:['sec','riot','vac3'],sky:['#1a2440','#5a4a8a'],gr:'#3a3a4a'},
 f:{n:'Ironworks',lv:[11,14],e:['smelt','welder','slag'],sky:['#3a1a14','#e0702a'],gr:'#4a3a36'},
 v:{n:'Neon Rail Yard',lv:[14,17],e:['rail','arc','phase'],sky:['#1a1040','#c040e0'],gr:'#2e2a48'}
};
const SPR={
 vac:["............","............","............","....kkkk....","..kkrrrrkk..",".krrrrrrrrk.","kreerrrreerk","krrrrrrrrrrk",".kmmmmmmmmk.","..kkkkkkkk..","...k....k...","............"],
 drone:["kk........kk","mmmm....mmmm","..k......k..","..kk....kk..","...krrrrk...","..krrrrrrk..","..kreeeerk..","..krrrrrrk..","...kkkkkk...","....k..k....","...k....k...","............"],
 parcel:["............","..kkkkkkkk..","..kyyyyyyk..","..kymmmmyk..","..kyyyyyyk..","..kkkkkkkk..","..krrrrrrk..","..kreerrek..","..krrrrrrk..","..kkkkkkkk..","..km....mk..","..kk....kk.."],
 sec:["....kkkk....","...krrrrk...","...keeeek...","...krrrrk...","..kkkkkkkk..",".kmrrrrrrmk.",".kmrrrrrrmk.",".km.rrrr.mk.","....kkkk....","....rr.rr...","....rr.rr...","...kkk.kkk.."],
 hero:["....hhhh....","...hhhhhh...","...hssssh...","...sksssk...","...ssssss...","....ssss....","..jjjjjjjj..",".jjjjjjjjjj.",".sjjjjjjjjs.",".s.jjjjjj.s.","...pppppp...","...pp..pp...","...pp..pp...","..ww....ww.."],
 heroG:["....hhhh....","...hhhhhh...","..hhhssshh..","..hsksssksh.","..hssssssh..","..h.ssss.h..","..hjjjjjjh..",".jjjjjjjjjj.",".sjjjjjjjjs.",".s.jjjjjj.s.","...pppppp...","...pp..pp...","...pp..pp...","..ww....ww.."],
 cat:["..t.....k.k.","..t....kgkgk","..tt...kgggk","...t...gegeg","...tgggggggk","...ggggggg..","...gtttttg..","...gg...gg..","...kk...kk.."],
 kip:["..........t.",".........tt.","........kggk","tt......gegg",".tgggggggggk","..gggggggg..","..gtttttttg.","..gg....gg..","..kk....kk.."]
};
const HPAL={k:KC,h:'#3b2a20',s:'#f1c27d',j:'#e8613a',p:'#34406b',w:'#f4f4f4'};
const HPALG=Object.assign({},HPAL,{h:'#6a2f1c',j:'#2fb5a6',p:'#3a2f5a'});
const heroSpr=()=>S.g=='girl'?[SPR.heroG,HPALG]:[SPR.hero,HPAL];
const KPAL={k:KC,g:'#c9d1d9',t:TE,e:'#7ff7e6'},CPAL={k:KC,g:'#e8a24a',t:'#fff0d6',e:'#7ff7e6'};
const petSpr=()=>S.g=='girl'?[SPR.cat,CPAL]:[SPR.kip,KPAL];

/* ---------- save ---------- */
const NEW=()=>({lv:1,xp:0,cash:0,own:{head:['dog'],core:['dog'],arms:['dog'],legs:['dog']},eq:{head:'dog',core:'dog',arms:'dog',legs:'dog'},x:6,y:6,f:{},kicks:0,dice:1,g:'boy',name:'',tr:{str:0,agi:0,tgh:0,foc:0},co:[],cw:{neck:'',hat:'',face:''},floor:0,best:1,q:null,hp:null,items:{potion:3},kit:{c:2,m:2}});
const nm=()=>(S.name||'Pilot');
let SET={fast:0};try{Object.assign(SET,JSON.parse(localStorage.getItem('fs-set')))}catch(e){}
const saveSet=()=>{try{localStorage.setItem('fs-set',JSON.stringify(SET))}catch(e){}};
const fastBtn=()=>`<button class="pb mb alt" data-a="fast">${SET.fast?'☑':'☐'} Autism mode (double speed)</button>`;
let S=NEW();
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const load=()=>{try{const v=JSON.parse(localStorage.getItem(KEY));if(v&&v.lv)return v}catch(e){}return null};
const need=l=>Math.round(22*l**1.65);
/* physical vs special split: bias = [phys atk, special atk, phys def, special def] multipliers on a part's atk/def */
const BIAS={bear:[.8,.5,1.1,.8],tiger:[1.3,.2,.9,.5],sting:[.4,1.4,.6,1.1],dog:[1,.6,1,.6],mantis:[1.2,.3,1,.4],rhino:[1.1,.3,1.2,.4],gorilla:[1.2,.3,1,.4],cheetah:[1,.5,.8,.6],turtle:[.8,.4,1.2,.8],hawk:[.7,1,.8,.8],scorpion:[.5,1.3,.7,1],goose:[.9,.8,.9,.9],coon:[.8,.6,1,1],pom:[.7,.8,.8,.9],over:[1,1,1,1]},BDEF=[1,.6,1,.6];
const lab2=q=>({sa:'SP.ATK',sd:'SP.DEF'}[q]||q.toUpperCase());
function pst(k,sl){const p=PARTS[sl][k],b=p.leg?[1,1,1,1]:(BIAS[ANI[k].role||ANI[k].fam||k]||BDEF),o={};for(const q in p.s){const v=p.s[q];if(q=='atk'){o.atk=(o.atk||0)+Math.round(v*b[0]);o.sa=(o.sa||0)+Math.round(v*b[1])}else if(q=='def'){o.def=(o.def||0)+Math.round(v*b[2]);o.sd=(o.sd||0)+Math.round(v*b[3])}else o[q]=(o[q]||0)+v}for(const q in o)if(!o[q])delete o[q];return o}
function stats(){const L=S.lv-1,s={hp:60+14*L,atk:8+2.5*L,sa:8+2.5*L,def:4+2*L,sd:4+2*L,spd:10+.7*L,en:20+2.5*L};for(const k of SLOTS){const p=pst(S.eq[k],k);for(const q in p)s[q]+=p[q]}const t=S.tr||{};s.atk+=.3*(t.str||0);s.spd+=.3*(t.agi||0);s.hp+=2.5*(t.tgh||0);s.sd+=.3*(t.tgh||0);s.en+=.8*(t.foc||0);s.sa+=.3*(t.foc||0);for(const x of setBon())for(const q in x.b)if(q!='shrug'){s[q]+=x.b[q];if(q=='atk')s.sa+=x.b[q]*.6;if(q=='def')s.sd+=x.b[q]*.6}for(const q in s)s[q]=Math.round(s[q]);return s}

const ITEMS={potion:{n:'Potion',p:50,t:'hp',v:100,lv:1,d:'Restores 100 HP'},hipotion:{n:'Hi-Potion',p:200,t:'hp',v:300,lv:6,d:'Restores 300 HP'},xpotion:{n:'X-Potion',p:700,t:'hp',v:800,lv:14,d:'Restores 800 HP'},ether:{n:'Ether',p:120,t:'en',v:15,lv:1,d:'Restores 15 EN'},hiether:{n:'Hi-Ether',p:450,t:'en',v:50,lv:8,d:'Restores 50 EN'},phoenix:{n:'Phoenix Down',p:500,t:'rev',lv:5,d:'Auto-revives you once at 30% HP when you are knocked out'},grenade:{n:'Grenade',p:150,t:'dmg',lv:3,d:'Blasts all foes for 50 + 10 per level'},smoke:{n:'Smoke Bomb',p:100,t:'esc',lv:2,d:'Guaranteed escape (not from bosses or duels)'},tent:{n:'Tent',p:350,t:'tent',lv:4,d:'Camp anywhere: full HP and EN (map only)'}};
const inv=()=>S.items||(S.items={});
const kit=()=>S.kit||(S.kit={c:2,m:2}),KH=.5;
const haveItems=()=>Object.keys(ITEMS).filter(k=>(inv()[k]||0)>0);
const curHp=()=>{const m=stats().hp;return S.hp==null?m:Math.max(1,Math.min(Math.round(S.hp),m))};
const curEn=()=>{const m=stats().en;return S.en==null?m:Math.min(m,Math.round(S.en))};
const shrug=()=>SLOTS.reduce((a,k)=>a+((PARTS[k][S.eq[k]].pas||{}).shrug||0),0)+setBon().reduce((a,x)=>a+(x.b.shrug||0),0);
/* ---------- map ---------- */
const M=[...Array(MH)].map(()=>Array(MW).fill('#'));
function buildCity(){M.forEach(r=>r.fill('#'));const R=(x0,y0,x1,y1,c)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)M[y][x]=c};
 R(2,6,21,15,'n');R(26,3,45,15,'g');R(2,20,21,33,'r');R(26,20,45,33,'c');
 R(1,16,46,19,'.');R(22,2,25,34,'.');R(1,17,46,18,'=');R(23,2,24,34,'=');
 R(2,6,21,7,'.');M[5][6]='A';M[5][14]='S';
 R(5,10,8,12,'#');R(13,11,17,13,'#');R(19,9,20,10,'#');
 R(31,8,35,11,'w');
 for(const [x,y] of [[27,4],[29,6],[38,5],[40,9],[28,13],[37,13],[42,12],[44,8],[33,4],[42,5],[43,4],[30,10],[39,14],[27,9]])M[y][x]='t';
 M[3][45]='V';
 R(2,31,21,33,'w');R(5,23,7,24,'X');R(11,26,14,27,'X');R(16,22,18,23,'X');R(4,28,6,28,'X');
 R(35,20,45,25,'T');M[25][40]='B';R(29,24,29,25,'#');R(31,29,32,30,'#');R(41,29,42,30,'#');
 R(22,35,25,54,'.');R(23,35,24,54,'=');R(1,36,46,39,'.');R(1,37,46,38,'=');
 R(2,40,21,53,'f');R(26,40,45,53,'v');
 R(5,43,7,44,'Y');R(12,47,15,48,'Y');R(17,42,18,43,'Y');R(4,50,6,50,'Y');R(8,52,15,53,'L');
 R(29,43,30,44,'Y');R(35,47,38,48,'Y');R(41,42,42,43,'Y');R(31,51,33,51,'Y');M[52][44]='G';
}
const SK=[
 {k:'str',n:'Strength',g:'Barbell Boogie',lv:2,fx:'+0.3 ATK per point',tip:'Mash A to heave the barbell overhead! 3 lifts to win.'},
 {k:'agi',n:'Agility',g:'Hurdle Hustle',lv:4,fx:'+0.3 SPD per point',tip:'Press A to jump each hurdle as it reaches you.'},
 {k:'tgh',n:'Toughness',g:'Brace Yourself',lv:6,fx:'+2.5 HP, +0.3 SP.DEF per point',tip:'Press A when the marker is in the green. 3 rounds.'},
 {k:'foc',n:'Focus',g:'Zen Blink',lv:8,fx:'+0.8 EN, +0.3 SP.ATK per point',tip:'Wait for GO, then press A fast. Not early! 3 rounds.'}];
const trP=k=>(S.tr&&S.tr[k])||0,trCap=sk=>Math.max(0,(S.lv-sk.lv+1)*2),trCost=sk=>{const p=trP(sk.k);return Math.round((250+60*p+14*p*p)/50)*50};
const NPCS=[
 {id:'nia',name:'Newbie Nia',x:10,y:9,g:'girl',pal:{j:'#e0409a',p:'#2a2a3a',h:'#2a1a40'},z:'n',L:2,es:['vac'],xpx:3,
  lines:["Hi! I'm Nia, and I'm a real bolt of lightning!","Get it? Bolt? Because we're robots? ...Fight me!"],win:"You nailed it! And bolted it! I'll stop now.",lose:"Looks like I'm the one who got screwed! Mechanic joke!",no:"Aw, nuts! ...Also a mechanic joke. I'm on a roll.",done:"Next time I'll bring my A-game. And my B-game. Alphabet jokes next!"},
 {id:'dash',name:'Courier Dash',x:17,y:8,g:'boy',pal:{j:'#f2c94c',p:'#34406b',h:'#5a3a1a'},z:'n',L:3,es:['parcel','drone'],xpx:2.5,
  lines:["Yo! Courier Dash! I deliver. Pain. Express shipping!","No returns, no refunds, no mercy! Let's duel!"],win:"Delivery failed. Please try again later.",lose:"Special delivery: a big fat L for you!",no:"No worries. I'll just stamp this one RETURN TO SENDER.",done:"I'm on my break. Lunch break. It's always lunch break."},
 {id:'gus',name:'Gardener Gus',x:38,y:8,g:'boy',pal:{j:'#3aa04a',p:'#6a4a2a',h:'#d0d0d0'},z:'g',L:5,es:['mower','sprink'],xpx:2.5,
  lines:["Howdy! I'm Gus. I'm here to turf you out!","Don't worry, I won't give you any grass about it. Lawn story short: fight me!"],win:"Wow. You really know how to mow 'em down.",lose:"You just got ROOT-ed out! I'm sorry. I'm not sorry.",no:"That's fine, I'll leaf you alone.",done:"I'm just going to stay here and photosynthesize."},
 {id:'flo',name:'Foreman Flo',x:9,y:24,g:'girl',pal:{j:'#f08a2a',p:'#3a3a4a',h:'#3b2a20'},z:'r',L:8,es:['fork','crane'],xpx:2.5,
  lines:["Foreman Flo, here! Welcome to the docks!","Let's get this show on the quay! Ha! ...Quay. Because docks. I'll see myself out. After I beat you."],win:"Well, that was a docking disaster. For me.",lose:"You've been shipped! Packed! Sealed! Delivered! ...To the floor!",no:"No fight? That's wharf it is, I guess!",done:"I'd say I'm tied up at the moment. Get it? Ropes? Docks? Anyone?"},
 {id:'dex',name:'Guard Dex',x:33,y:27,g:'boy',pal:{j:'#5060a0',p:'#1d1b26',h:'#2a2a2a'},z:'c',L:10,es:['sec','riot'],xpx:2.5,
  lines:["Halt! You have the right to remain... pun-ished!","Anything you say can and will be used against you. Especially puns. Let's duel!"],win:"I guess you're beyond my jurisdiction. Case closed!",lose:"You're under a-rest! ...Please. Lie down. Rest.",no:"Smart move. Discretion is the better part of valour. And dessert.",done:"I'm a cop-out. A cop who is out. Of ideas."},
 {id:'vic',name:'Welder Vic',x:8,y:42,g:'boy',pal:{j:'#ffd040',p:'#3a2a2a',h:'#1a1a1a'},z:'f',L:12,es:['smelt','welder'],xpx:2.5,
  lines:["Name's Vic. I'm a welder. I'm very attached to my work.","I'm going to fuse you into next week! Don't worry, it's a solid plan. Let's duel!"],win:"Well, that was a weld-deserved loss.",lose:"You got welded to the floor! ...Sorry. Spark of the moment.",no:"No worries. I'll just metal-ly note that.",done:"I'm on a flux break. Flux. Like welding. Never mind."},
 {id:'rae',name:'Conductor Rae',x:30,y:41,g:'girl',pal:{j:'#9040d0',p:'#1d1b26',h:'#e0e0e0'},z:'v',L:15,es:['rail','arc'],xpx:2.5,
  lines:["All aboard! I'm Conductor Rae, and you're on a collision course with fun!","I'll make this train-wreck quick. Let's duel!"],win:"Well, you've really derailed my plans.",lose:"End of the line for you! Please stand clear of the floor.",no:"No fight? That's a real ride-off-into-the-sunset moment.",done:"I'm just waiting on the platform. For my train of thought."}
];
let FL=null;const npcs=()=>FL?FL.npcs:NPCS;
const npcAt=(x,y)=>npcs().find(n=>n.x==x&&n.y==y);
const TAUNT={vac:'Prepare to get sucked in!',drone:'Smile! You\'re on candid camera!',parcel:'Special delivery: a knuckle sandwich!',mower:'Time to mow you down!',drone2:'Bee-ware! I\'m a real stinger!',sprink:'You\'re all wet! And about to be wetter!',fork:'Let me lift your spirits! Then drop them!',crane:'I\'ll crane you into next week!',drone3:'You\'re about to get gulled!',sec:'You have the right to remain defeated!',riot:'This is a riot! A riot of FUN!',vac3:'I\'m here to clean up! You!',smelt:'I smelt a challenger!',welder:'Sparks are going to fly!',slag:'Time to slag you off!',rail:'Next stop: Defeat Central!',arc:'Shocking news: you lose!',phase:'You\'ll phase out of existence!'};
const SOLID=new Set('#twTXVASBYLGUEH');
const tile=(x,y)=>(M[y]&&M[y][x])||'#';
const hash=(x,y)=>((x*73856093)^(y*19349663)^(x*y*83492791))>>>0;
const MC=document.createElement('canvas');MC.width=MW*T;MC.height=MH*T;let TF={a:'#3a3a4a',b:'#4a4a5a',c:'#e0409a'};
