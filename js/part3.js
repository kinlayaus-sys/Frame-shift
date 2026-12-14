
function buyList(note){let h=`<h3>Buy parts</h3><p class="sub">${note?esc(note)+' · ':''}You have $${S.cash}<br>Pick a line, buy its Mk I part, then upgrade it step by step to Mk IV. Each upgrade replaces the old part. Two or four matching pieces give a set bonus.</p>`;
 for(const t in TREES){const tt=TREES[t];h+=`<p class="sub" style="margin:12px 0 2px;opacity:1"><b>${tt.n} line · ${tt.role}</b><br>${tt.blurb}</p>`;
  for(const sl of SLOTS){let top=0;for(let i=4;i>=1;i--)if(S.own[sl].includes(t+i)){top=i;break}
   if(top>=4){h+=`<div class="row">${pic({...S.eq,[sl]:t+4},1,62,66)}<div style="flex:1"><b>${ANI[t+4].n} ${SN[sl]}</b><small>${pdesc(sl,t+4)}</small></div><button class="pb alt" disabled>Maxed</button></div>`;continue}
   const k=t+(top+1),p=PARTS[sl][k];
   h+=`<div class="row">${pic({...S.eq,[sl]:k},1,62,66)}<div style="flex:1"><b>${ANI[k].n} ${SN[sl]} · $${p.p}</b><small>${pdesc(sl,k)}<br>${sdiff(sl,k)}</small></div><button class="pb" data-a="buy" data-s="${sl}" data-k="${k}" ${S.cash<p.p?'disabled':''}>${top?'Upgrade':'Buy'}</button></div>`}}
 if(S.floor){const fk=regF(S.floor);h+=`<p class="sub" style="margin:14px 0 2px;opacity:1"><b>Floor ${S.floor} set · ${esc(ANI[fk].n)}</b><br>Only sold on this floor. Set bonus: ${fbon(fk)}. The floor boss and its bots can drop pieces too.</p>`;
  for(const sl of SLOTS){const p=PARTS[sl][fk],own=S.own[sl].includes(fk);h+=`<div class="row">${pic({...S.eq,[sl]:fk},1,62,66)}<div style="flex:1"><b>${esc(ANI[fk].n)} ${SN[sl]} · $${p.p}</b><small>${pdesc(sl,fk)}<br>${sdiff(sl,fk)}</small></div><button class="pb${own?' alt':''}" data-a="fbuy" data-s="${sl}" data-k="${fk}" ${own||S.cash<p.p?'disabled':''}>${own?'Owned':'Buy'}</button></div>`}}
 showPanel(h+`<button class="pb mb" data-a="equip" style="margin-top:10px">Equip parts</button><button class="pb mb alt" data-a="shop">Back</button>`)}
function status(){let h=`<h3>Status</h3><p class="sub">${esc(nm())} · Lv ${S.lv} · XP ${S.xp}/${need(S.lv)} · $${S.cash}</p>`;const s=stats();
 h+=`<div style="text-align:center">${pic(S.eq,1.6,100,100,'display:inline-block')}</div>`;
 if(setTxt())h+=`<div class="row"><div><b style="color:#ffe066">Set bonus</b><small>${setTxt()}</small></div></div>`;
 h+=`<div class="row" style="flex-wrap:wrap;justify-content:flex-start;gap:6px 16px">${['hp','atk','sa','def','sd','spd','en'].map(k=>`<span><b>${lab2(k)}</b> ${s[k]}</span>`).join('')}${S.f.oc?'<span><b>OVERCLOCKED</b> +25% ATB</span>':''}</div>`;
 for(const sl of SLOTS){const k=S.eq[sl];h+=`<div class="row"><div><b>${SN[sl]}: ${ANI[k].n}</b><small>${pdesc(sl,k)}</small></div></div>`}
 if(SK.some(q=>trP(q.k)))h+=`<div class="row"><div><b>Pilot skills</b><small>${SK.filter(q=>trP(q.k)).map(q=>q.n+' '+trP(q.k)).join(' · ')} (work with any frame)</small></div></div>`;
 {const st3=stats();h+=`<div class="row"><div><b>Maintenance Kit ${kit().c}/${kit().m}</b><small>Heals ${Math.round(KH*100)}% HP per charge. Refills at your home dock. Rarely refills from fights. Every boss you beat adds a max charge.</small></div><button class="pb" data-a="usekit" ${kit().c>0&&curHp()<st3.hp?'':'disabled'}>Use</button></div>`}
 {const hv=haveItems();h+=`<div class="row"><div><b>Items</b><small>${hv.length?'Use these here, or in battle with the Item command.':'None yet. Buy some at the Item shop, or win them from bots.'}</small></div></div>`;
  for(const k of hv){const it=ITEMS[k],st2=stats(),can=it.t=='hp'?curHp()<st2.hp:it.t=='en'?curEn()<st2.en:it.t=='tent'?(curHp()<st2.hp||curEn()<st2.en):0;
   h+=`<div class="row"><div><b>${it.n} ×${inv()[k]}</b><small>${it.d}</small></div>${['hp','en','tent'].includes(it.t)?`<button class="pb" data-a="useit" data-k="${k}" ${can?'':'disabled'}>Use</button>`:''}</div>`}}
 h+=`<div class="row"><div><b>Techniques</b><small>Patch Up (6 EN, heal 30%) · ${PARTS.head[S.eq.head].t.n}</small></div></div>`;
 if(shrug())h+=`<div class="row"><div><b>Unbothered</b><small>${Math.round(shrug()*100)}% chance to shrug off any hit</small></div></div>`;
 showPanel(h+`<p class="sub" style="margin-top:8px">Change parts at home or Rustbucket Parts. Game autosaves.</p>`+'<button class="pb mb" data-a="help">How to play</button>'+fastBtn()+'<button class="pb mb alt" data-a="close">Close</button>')}
function kipLine(){const L=[];
 if(S.lv<4)L.push('Every fight nets us scrap cash, win or lose. Spend it next door at Rustbucket Parts.','Skills are free but need a few turns to cool down. Techniques cost energy. Defending refills a little energy.');
 if(!S.f.halo)L.push(`The signal's coming from Spire Tower, south-east. I'd want us around Lv 9 before we knock.`,'When something starts charging up, Defend. Trust me on this one.');
 if(S.lv>=4&&!S.f.vend)L.push('Weird forum post: the busted vending machine in Greenway Park "fights back if you annoy it enough". Probably nothing. Probably.');
 L.push('Did you eat today? Real food. Not a protein bar from 2039.','I like this, '+nm()+'. Just us. No sidekicks, no drama.');
 if(S.f.halo&&!S.f.forge)L.push('New signals south of the Dockyards: the Ironworks first, then the Neon Rail Yard. Bring upgrades.');
 if(S.f.halo)L.push('The city is quiet. You did that. Well, we did.');
 return pick(L)}
panel.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled)return;const a=b.dataset.a,sl=b.dataset.s,k=b.dataset.k;
 if(a=='close'){closePanel();shopMode=0}
 else if(a=='equip')equip();else if(a=='home'){shopMode=0;home()}else if(a=='shop')shop();
 else if(a=='talk'){closePanel();dialog(['KIP: '+kipLine()],home)}
 else if(a=='save'){save();closePanel();dialog(['Game saved. Kip gives you a thumbs up. Well, a paw up.'],home)}
 else if(a=='eq'){S.eq[sl]=k;save();equip()}
 else if(a=='buyl')buyList();
 else if(a=='buy'){const p=PARTS[sl][k];if(p&&p.tr&&S.cash>=p.p&&(p.tier==1||S.own[sl].includes(p.tr+(p.tier-1)))){const old=p.tr+(p.tier-1);S.cash-=p.p;S.own[sl]=S.own[sl].filter(x=>x!=old);S.own[sl].push(k);S.eq[sl]=k;save();buyList(`${ANI[k].n} ${SN[sl]} ${p.tier>1?'upgraded':'bought'}${S.eq[sl]==k?' and equipped':''}!`)}}
 else if(a=='fbuy'){const p=PARTS[sl]&&PARTS[sl][k];if(p&&p.fl&&p.fl==S.floor&&S.cash>=p.p&&!S.own[sl].includes(k)){S.cash-=p.p;S.own[sl].push(k);S.eq[sl]=k;save();buyList(ANI[k].n+' '+SN[sl]+' bought and equipped!')}}
 else if(a=='new')pickLook();
 else if(a=='pick')nameScreen(1,k)
 else if(a=='rename')nameScreen(0)
 else if(a=='name'){const v=(document.getElementById('nm').value||'').replace(/\s+/g,' ').trim().slice(0,12)||'Pilot';if(nameCtx.fresh){S=NEW();S.g=nameCtx.g;S.name=v;save();start(true)}else{S.name=v;save();home()}}
 else if(a=='look'){S.g=S.g=='girl'?'boy':'girl';save();home()}else if(a=='cont'){start(false)}
 else if(a=='help'){closePanel();notes.hidden=false;notes.scrollIntoView({behavior:'smooth'})}
 else if(a=='tower'){closePanel();startBattle('c','halo')}
 else if(a=='forge'){closePanel();startBattle('v','forge')}
 else if(a=='climb'){closePanel();genFloor(S.best||1);dialog(['KIP: Floor '+S.floor+'. Up we go. There is a shop and a home dock right here.'])}
 else if(a=='lift'){liftSel=S.floor||S.best||1;lift()}
 else if(a=='lfl'){liftSel+=+k;lift()}
 else if(a=='lgo'){closePanel();genFloor(Math.max(1,Math.min(S.best||1,liftSel)));dialog(['KIP: Floor '+S.floor+'. There is a shop and a home dock right here.'],()=>hud())}
 else if(a=='leavet'){closePanel();leaveTower()}
 else if(a=='hfight'){closePanel();dialog(['The screen flickers. '+EN.hboss.n.toUpperCase()+' BOOTS UP.'],()=>startBattle('Z','hboss'))}
 else if(a=='fboss'){closePanel();startBattle('Z','fboss')}
 else if(a=='qacc'){const n=npcs().find(q=>q.id==k);S.q={id:k,n:S.floor,kills:0,need:8,reward:S.floor*800};closePanel();dialog([(n?n.name:'Resident')+': "Wonderful! Take down 8 bots on this floor and come back."'])}
 else if(a=='qdone'){S.cash+=S.q.reward;S.f['n_'+S.q.id]=1;closePanel();dialog(['Quest complete! +$'+S.q.reward+'.']);S.q=null;save()}
 else if(a=='fast'){SET.fast=SET.fast?0:1;saveSet();if(mode=='title')title();else status()}
 else if(a=='trainm')trainMenu();
 else if(a=='itemshop')itemShop();
 else if(a=='sellc'){const sp=sellPrice(sl,k);if(sp&&S.eq[sl]!=k&&S.own[sl].includes(k))showPanel(`<h3>Sell part?</h3><p class="sub">${PARTS[sl][k].r?'★ ':''}${ANI[k].n} ${SN[sl]} for $${sp}. This can't be undone.</p><button class="pb mb" data-a="sell" data-s="${sl}" data-k="${k}">Yes, sell it</button><button class="pb mb alt" data-a="equip">No, keep it</button>`)}
 else if(a=='sell'){const sp=sellPrice(sl,k);if(sp&&S.eq[sl]!=k&&S.own[sl].includes(k)){S.own[sl]=S.own[sl].filter(x=>x!=k);S.cash+=sp;save();equip()}}
 else if(a=='pup'){const up=protoUp(sl,k);if(up&&S.cash>=up.c&&S.own[sl].includes(k)&&!S.own[sl].includes(up.k)){S.cash-=up.c;S.own[sl]=S.own[sl].filter(x=>x!=k);S.own[sl].push(up.k);if(S.eq[sl]==k)S.eq[sl]=up.k;save();equip()}}
 else if(a=='ibuy'){const it=ITEMS[k],n=+b.dataset.q||1;if(it&&S.lv>=it.lv&&S.cash>=it.p*n&&(inv()[k]||0)+n<=99){S.cash-=it.p*n;inv()[k]=(inv()[k]||0)+n;save();itemShop('Bought '+n+' '+it.n)}}
 else if(a=='useit')useMap(k);
 else if(a=='usekit'){const st=stats();if(kit().c>0&&curHp()<st.hp){kit().c--;S.hp=Math.min(st.hp,curHp()+Math.round(st.hp*KH));save();hud();status()}}
 else if(a=='rest'){S.hp=null;S.en=null;kit().c=kit().m;save();closePanel();dialog(['You sleep like a rock. HP and EN fully restored, and the Maintenance Kit is topped up.'],home)}
 else if(a=='ward')wardrobe();
 else if(a=='cbuy'){const c=COS[k];if(c&&S.cash>=c.p&&!(S.co||[]).includes(k)){S.cash-=c.p;(S.co=S.co||[]).push(k);S.cw=S.cw||{};S.cw[c.sl]=k;save();wardrobe(c.n+' bought and worn!')}}
 else if(a=='cwear'){const c=COS[k];S.cw=S.cw||{};S.cw[c.sl]=S.cw[c.sl]==k?'':k;save();wardrobe()}
 else if(a=='train'){startTrain(SK.find(q=>q.k==k))}
 else if(a=='duel'){const n=npcs().find(q=>q.id==k);closePanel();startBattle(n.z,null,n)}
 else if(a=='nope'){const n=npcs().find(q=>q.id==k);closePanel();dialog([n.name+': "'+n.no+'"'])}
 hud()});

/* ---------- title / start ---------- */
function title(){mode='title';ctl(0);const has=load();
 showPanel(`<div style="display:flex;flex-direction:column;justify-content:flex-end;height:100%;background:none"><h3 style="font-size:30px">FRAME SHIFT</h3><p class="sub">You and your robot vs the city.</p>${has?'<button class="pb mb" data-a="cont">Continue</button>':''}<button class="pb mb ${has?'alt':''}" data-a="new">New game</button>${fastBtn()}</div>`);
 panel.style.background='linear-gradient(transparent 30%,#1d1b26ee 70%)'}
function start(fresh){try{localStorage.setItem('fs-help','1')}catch(e){}panel.style.background='';closePanel();if(!fresh){const v=load();if(v)S=Object.assign(NEW(),v)}regOwned();
 if(S.floor)genFloor(S.floor,true);else{FL=null;buildCity();renderMap()}
 P.x=P.fx=K.x=K.fx=S.x;P.y=P.fy=S.y;K.y=K.fy=S.y-1;mode='map';hud();
 if(fresh)dialog(['Harbour City, 2041. Your tiny apartment, 6:12 am.','Last night every smart machine in the city glitched at the same moment. The news is calling it the Fork.','KIP: Morning, '+nm()+'! Don\'t panic, but the toaster tried to fight me.','KIP: Good news: the frame upgrades we bolted on actually work. I can shift into battle mode. Small, scrappy battle mode.','KIP: Glitched bots roam the alleys. Beat them for cash. Even if we lose, we salvage something.','KIP: Our dock is the orange door, the parts shop is next door. Let\'s go fix this city. Just you and me, '+nm()+', yeah?'])}

/* ---------- map logic ---------- */
function bump(t){
 if(t=='A'){home()}
 else if(t=='S'){shop()}
 else if(t=='B'){if(S.f.halo)showPanel(`<h3>Spire Tower</h3><p class="sub">KIP: HALO-9 is gone, but the Spire keeps going up. Every floor has a boss, a shop and a home dock. Your best floor: ${S.best||1}.</p><button class="pb mb" data-a="lift">Take the lift (pick a floor)</button><button class="pb mb alt" data-a="close">Not now</button>`);else showPanel(`<h3>Spire Tower</h3><p class="sub">KIP: HALO-9 is up there. My readings say Lv 9 or higher. You sure?</p><button class="pb mb" data-a="tower">Go in</button><button class="pb mb alt" data-a="close">Not yet</button>`)}
 else if(t=='U'){if(S.f['fb'+S.floor]){S.best=Math.max(S.best||1,S.floor+1);dialog(['The way up is clear. Onward to floor '+(S.floor+1)+'!'],()=>{genFloor(S.floor+1);hud()})}else{const b=EN.fboss;showPanel(`<h3>${esc(b.n)}</h3><p class="sub">KIP: This floor's boss seals the stairs. Level ${b.L}. Fight?</p><button class="pb mb" data-a="fboss">Fight!</button><button class="pb mb alt" data-a="close">Not yet</button>`)}}
 else if(t=='E'){showPanel(`<h3>Tower exit</h3><p class="sub">Head back down to the city? Your best floor is saved.</p><button class="pb mb" data-a="lift">Take the lift (pick a floor)</button><button class="pb mb" data-a="leavet">Leave the tower</button><button class="pb mb alt" data-a="close">Stay</button>`)}
 else if(t=='H'){if(S.f['hb'+S.floor])dialog(['The glitched terminal is dead. Whatever lived in it is scrap now.']);else showPanel(`<h3>Glitched terminal</h3><p class="sub">KIP: This thing is screaming static. Something hidden is wired into it. It is going to be tougher than the floor boss. Poke it?</p><button class="pb mb" data-a="hfight">Poke it</button><button class="pb mb alt" data-a="close">Back away</button>`)}
 else if(t=='G'){if(S.f.forge)dialog(['The core gate is cold and silent. FORGE-3 is scrap.']);else showPanel(`<h3>Core Gate</h3><p class="sub">KIP: Something huge is humming behind this door. FORGE-3. Lv 14 or higher, please. You sure?</p><button class="pb mb" data-a="forge">Go in</button><button class="pb mb alt" data-a="close">Not yet</button>`)}
 else if(t=='V'){if(S.f.vend){dialog(['The vending machine hums contentedly. Somehow, it seems proud of '+nm()+'.']);return}
  S.kicks++;const L=['An old vending machine. A sign says OUT OF ORDER.','You give it a kick. Nothing happens.','KIP: Are we... picking a fight with a vending machine?','Kick. The little display flickers: N0T T0DAY.','Kick. Something deep inside starts whirring.','The machine\'s lights turn red. KIP: Oh no. Oh no no no.'];
  if(S.kicks<=L.length)dialog([L[S.kicks-1]]);else{S.kicks=L.length;dialog(['VEND-0 AWAKENS. "EXACT CHANGE ONLY."'],()=>startBattle('g','vend'))}}
}
function talkNpc(n){if(n.quest)return questTalk(n);if(S.f['n_'+n.id]){dialog([n.name+': "'+n.done+'"']);return}
 const bonus=Math.round(n.xpx*100)/100;dialog(n.lines.map(l=>n.name+': "'+l+'"'),()=>showPanel(`<h3>${esc(n.name)}</h3><p class="sub">Lv ${n.L} duelist · bonus XP and cash if you win. No pressure, you can say no!</p><button class="pb mb" data-a="duel" data-k="${n.id}">Fight!</button><button class="pb mb alt" data-a="nope" data-k="${n.id}">No thanks</button>`))}
const THEMES=[
 {n:'Skyline Gardens',sky:['#6ab0e0','#e8f4d0'],gr:'#5aa04a',tf:{a:'#4f9a46',b:'#5fae4e',c:'#f2e66a'},col:'#3aa04a',boss:'Head Gardener GX',en:[['Bonsai-Bot','vac','#3aa04a',0],['Bumble Drone','drone','#e0b030',0],['Planter Tank','sec','#8a5a3a',1]]},
 {n:'Data Vault',sky:['#0a1a30','#2a6a8a'],gr:'#1c2c3c',tf:{a:'#1a2a3a',b:'#243a4e',c:'#5ad1e0'},col:'#5ad1e0',boss:'ROOT-ADMIN',en:[['Packet Rat','drone','#40e0ff',0],['Glitch Ghost','vac','#9aa1aa',0],['Firewall','sec','#e04a2a',1]]},
 {n:'Neon Bazaar',sky:['#3a0a40','#e0409a'],gr:'#3a2a3a',tf:{a:'#3a2438',b:'#4a2e48',c:'#ffd040'},col:'#e0409a',boss:'Grand Bazaar Bot',en:[['Haggle-Bot','parcel','#d08a3a',0],['Pickpocket Drone','drone','#e0409a',0],['Gong Guard','sec','#c4a030',1]]},
 {n:'Cryo Lab',sky:['#a0d0f0','#f0fbff'],gr:'#8ab0c8',tf:{a:'#9ac0d8',b:'#aed0e4',c:'#ffffff'},col:'#7ab8e8',boss:'Absolute Zero',en:[['Frost Vac','vac','#7ab8e8',0],['Icicle Drone','drone','#cfefff',0],['Cryo Sentinel','sec','#4a6aa0',1]]}];
const FD=[
 {name:'Lift Operator Lou',lines:["Going up? I'm Lou, and I'm on a different level!","Let's raise the stakes. Fight me!"],win:"That's a lift-time achievement.",lose:"You've hit rock bottom! Floor puns. I'm on a roll.",no:"Fair enough. That's my elevator pitch: ignored.",done:"I just press buttons. It's a high-rise career."},
 {name:'Janitor Jo',lines:["I'm here to clean up!","Starting with the floor. With you. Let's duel!"],win:"Well, that's a clean sweep. For you.",lose:"You've been mopped! Sorry. It's a wipe-out.",no:"No problem. I'll just brush it off.",done:"I'm on my broom break. Sweeping statements only."},
 {name:'Chef Cog',lines:["I'm cooking up a fight!","Don't worry, it's only a light roast. Let's duel!"],win:"You really cooked me. Well done.",lose:"You're toast! ...Medium rare toast.",no:"Fine. It's not like I'm raw about it.",done:"I'm simmering down. Just stewing here."},
 {name:'Archivist Ash',lines:["I'm going to throw the book at you!","Hope you've read the fine print. It says: duel!"],win:"That's the end of my chapter.",lose:"I've closed the book on you!",no:"No problem. I'll just shelve it.",done:"I'm re-reading my own fight. It's a page-turner."},
 {name:'Pilot Pip',lines:["Your fight is cleared for take-off!","Please keep your arms and legs inside the mech. Let's duel!"],win:"I've been grounded. Fair enough.",lose:"Turbulence! You've crashed and burned.",no:"No worries. I'll just wing it elsewhere.",done:"I'm on a layover. It's a long story. Mostly runway."},
 {name:'Barista Bo',lines:["I'm brew-tal in a duel.","Espresso yourself! Fight me!"],win:"You really ground me down.",lose:"You've been percolated! Decaf-eated!",no:"Fine. Latte know if you change your mind.",done:"I'm just taking a quick latte break."},
 {name:'DJ Dax',lines:["Let's drop the bass! And you!","Time to remix your face. Duel!"],win:"You really know how to sample a win.",lose:"I'll be bassing you out of here!",no:"No fight? That's a real vinyl countdown.",done:"I'm spinning this one on repeat. Record-breaking."},
 {name:'Tailor Tess',lines:["Let me size you up!","I'm sure we can stitch up a fight. Duel?"],win:"You've really unravelled me.",lose:"You're all sewn up!",no:"I'll just thread lightly, then.",done:"I'm hemming and hawing. Pins and needles."}];
function genFloor(n,keep){S.floor=n;S.best=Math.max(S.best||1,n);regF(n);const th=THEMES[(n-1)%4],lo=8+4*n,hi=12+4*n,cyc=Math.floor((n-1)/4),pw=1.4+.1*(n-1),hm=1+.12*(n-1);
 M.forEach(r=>r.fill('#'));const Rr=(x0,y0,x1,y1,c)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)M[y][x]=c};
 Rr(2,2,45,19,'Z');Rr(2,20,45,21,'#');Rr(23,20,24,21,'.');Rr(2,22,45,29,'.');
 for(let i=0;i<12;i++){const x=3+hash(n,i)%40,y=4+hash(i,n)%12;if(!(x>=21&&x<=26))M[y][x]='Y'}
 M[2][23]='U';M[21][8]='A';M[21][16]='S';M[30][23]='E';
 th.en.forEach(([nm,sp,co,bg],i)=>{EN['t'+i]={n:nm,spr:sp,c:co,hp:bg?72:i==1?42:56,atk:bg?17:i==1?20:16,def:bg?15:i==1?9:11,spd:bg?8:i==1?19:11,xp:12+n,cash:28+2*n,big:bg,pw,hm}});
 ZN.Z={n:'Floor '+n+' · '+th.n,lv:[lo,hi],e:['t0','t1','t2'],sky:th.sky,gr:th.gr};TF=th.tf;
 const bn=th.boss+(cyc?' '+['II','III','IV','V','VI','VII','VIII','IX','X'][Math.min(8,cyc-1)]:'');
 EN.fboss={n:bn,boss:'tboss',col:th.col,L:hi+4,hp:Math.round((800+300*(n-1))*(1+.12*(n-1))),atk:36+7*(n-1),def:22+4*(n-1),spd:15+(n-1),xp:600+400*n,cash:1000+500*n,big:1,fixed:1,bn:'OVERLOAD',bm:3,pw:1.4+.06*(n-1)};
 {const hb=EN.fboss,hn=HBN[(n-1)%8]+(n>8?' Mk'+(1+Math.floor((n-1)/8)):'');EN.hboss={n:hn,boss:'tboss',col:`hsl(${(n*83)%360},75%,50%)`,L:hi+6,hp:Math.round(hb.hp*1.3),atk:Math.round(hb.atk*1.2),def:hb.def+4,spd:hb.spd+2,xp:hb.xp,cash:hb.cash,big:1,fixed:1,bn:'GLITCH STORM',bm:3.2,pw:hb.pw}}
 const d=FD[(n-1)%FD.length];let dx=8+hash(n,1)%28,dy=6+hash(1,n)%10;while(M[dy][dx]!='Z'){dx++;if(dx>43){dx=4;dy++}}
 const pj=['#e8613a','#2fb5a6','#e0409a','#f2c94c','#5060a0'],ph=['#3b2a20','#6a2f1c','#2a2a2a','#d0d0d0'];
 const npcs2=[{id:'fd'+n,name:d.name,x:dx,y:dy,g:n%2?'boy':'girl',pal:{j:pj[hash(n,3)%5],p:'#34406b',h:ph[hash(3,n)%4]},z:'Z',L:hi+1,es:['t0','t1'],xpx:2.5,lines:d.lines,win:d.win,lose:d.lose,no:d.no,done:d.done}];
 if(n%3==0)npcs2.push({id:'q'+n,name:'Resident Rue',quest:1,x:30,y:25,g:'girl',pal:{j:'#9040d0',p:'#1d1b26',h:'#e0e0e0'}});
 {let hx=4+hash(n,5)%40,hy=4+hash(5,n)%14,g=0;const bad=()=>M[hy][hx]!='Z'||(hx>=21&&hx<=26)||npcs2.some(q=>Math.abs(q.x-hx)+Math.abs(q.y-hy)<3);while(bad()&&g++<400){hx++;if(hx>43){hx=4;hy=hy>=17?4:hy+1}}M[hy][hx]='H'}
 FL={n,npcs:npcs2};renderMap();
 if(!keep||M[S.y]==null||SOLID.has(tile(S.x,S.y))){S.x=23;S.y=27}
 P.x=P.fx=K.x=K.fx=S.x;P.y=P.fy=S.y;K.y=K.fy=S.y+1;save();if(!keep&&!S.f['hb'+n])setTimeout(()=>{if(S.floor==n&&mode=='map')msg('KIP: My scanner is picking up something odd hiding on this floor...')},900)}
function leaveTower(){S.floor=0;FL=null;buildCity();renderMap();S.x=40;S.y=26;P.x=P.fx=K.x=K.fx=40;P.y=P.fy=26;K.y=K.fy=27;save();hud()}
function questTalk(n){const q=S.q;
 if(S.f['n_'+n.id]){dialog([n.name+': "Thanks again! The cables are safe, mostly."'])}
 else if(q&&q.id==n.id){if(q.kills>=q.need)showPanel(`<h3>${esc(n.name)}</h3><p class="sub">"You got them all! Here is your reward: $${q.reward}."</p><button class="pb mb" data-a="qdone">Claim reward</button>`);else dialog([n.name+': "Bots down so far: '+q.kills+'/'+q.need+'. Keep going!"'])}
 else if(q&&q.n!=S.floor)dialog([n.name+': "You already have a job on floor '+q.n+'. Finish that first!"'])
 else showPanel(`<h3>${esc(n.name)}</h3><p class="sub">"Bots keep chewing the cables on this floor. Take out 8 of them and I'll pay $${S.floor*800}."</p><button class="pb mb" data-a="qacc" data-k="${n.id}">Accept</button><button class="pb mb alt" data-a="close">Not now</button>`)}
let lastZ='';
function arrive(){S.x=P.x;S.y=P.y;if(S.en!=null)S.en=Math.min(stats().en,S.en+.4);hud();{const z=tile(P.x,P.y),Z=ZN[z];if(Z&&z!=lastZ){if(Z.lv[0]>S.lv)msg(`KIP: Careful! ${Z.n} bots are Lv ${Z.lv[0]}-${Z.lv[1]}. We're Lv ${S.lv}.`);else if(S.lv>Z.lv[1]+2)msg(`${Z.n}: easy pickings now.`)}if(Z||z=='.'||z=='=')lastZ=Z?z:''}if(!SOLID.has(tile(P.x,P.y)))save();const z=tile(P.x,P.y);
 if(ZN[z]){steps++;if(steps>5&&Math.random()<1/12){steps=0;startBattle(z)}}}
function updMap(dt){
 if(P.mv>0){P.mv-=dt*7;if(P.mv<=0){P.mv=0;arrive()}return}
 if(!held||dlgOpen()||panelOpen())return;
 const [dx,dy]=D[held],nx=P.x+dx,ny=P.y+dy,t=tile(nx,ny);if(dx)P.flip=dx<0;
 const nn=npcAt(nx,ny);if(nn){held=null;document.querySelectorAll('.dp .on').forEach(b=>b.classList.remove('on'));talkNpc(nn);return}
 if(SOLID.has(t)){if('ASBVGUEH'.includes(t)){held=null;document.querySelectorAll('.dp .on').forEach(b=>b.classList.remove('on'));bump(t)}return}
 K.fx=K.x;K.fy=K.y;K.x=P.x;K.y=P.y;P.fx=P.x;P.fy=P.y;P.x=nx;P.y=ny;P.mv=1}
function drawMap(){
 const k=1-P.mv,px=(P.fx+(P.x-P.fx)*k)*T,py=(P.fy+(P.y-P.fy)*k)*T,kx=(K.fx+(K.x-K.fx)*k)*T,ky=(K.fy+(K.y-K.fy)*k)*T;
 const cx=Math.round(Math.max(0,Math.min(MW*T-256,px+8-128))),cy=Math.round(Math.max(0,Math.min(MH*T-224,py+8-112)));
 X.drawImage(MC,cx,cy,256,224,0,0,256,224);
 const bob=P.mv>0?Math.round(Math.sin(P.mv*Math.PI)):0;
 const kf=()=>K.x<K.fx||(K.x==K.fx&&P.flip),kip=()=>{spr(petSpr()[0],petSpr()[1],Math.round(kx-cx+2),Math.round(ky-cy+6-bob),1,kf());petCos(Math.round(kx-cx+2),Math.round(ky-cy+6-bob),kf())},hero=()=>spr(heroSpr()[0],heroSpr()[1],Math.round(px-cx+2),Math.round(py-cy+1-bob),1,P.flip);
 for(const n of npcs()){const nx=n.x*T-cx,ny=n.y*T-cy;if(nx<-16||nx>256||ny<-16||ny>224)continue;const pal=Object.assign({},n.g=='girl'?HPALG:HPAL,n.pal);spr(n.g=='girl'?SPR.heroG:SPR.hero,pal,nx+2,ny+1,1,0);if(!S.f['n_'+n.id])txt('!',nx+8,ny-1,'#ffe066','center',9)}
 if(canUp())txt('$',14*T-cx+8,5*T-cy-3+Math.round(Math.sin(tm*5)*2),'#ffe066','center',12);
 if(ky<py){kip();hero()}else{hero();kip()}
}

/* ---------- battle ---------- */
function mkE(k,L){const d=EN[k];if(d.fixed){const fh=Math.round(d.hp*1.1);return{k,d,L:d.L,n:d.n,hp:fh,max:fh,atk:d.atk*1.15,def:d.def,spd:d.spd,g:0,acts:0,ch:0,fl:0,xp:d.xp,cash:d.cash}}
 if(0)return{k,d,L:d.L,n:d.n,hp:d.hp,max:d.hp,atk:d.atk,def:d.def,spd:d.spd,g:0,acts:0,ch:0,fl:0,xp:d.xp,cash:d.cash};
 const m=1+.3*(L-1),hp=Math.round(d.hp*m*Math.min(1.1,.85+.03*(L-1))*1.12*(d.hm||1));return{k,d,L,n:d.n+' L'+L,hp,max:hp,atk:(d.atk+1.6*(L-1))*Math.min(1.05,.8+.03*(L-1))*1.5,def:d.def+1.2*(L-1),spd:d.spd+.4*L,g:Math.random()*40,acts:0,ch:0,fl:0,xp:Math.max(2,Math.round(d.xp*L*.6)),cash:d.cash*L+ri(0,10)}}
function startBattle(z,boss,npc){const s=stats(),es=[];
 if(npc){for(const k of npc.es){const e=mkE(k,npc.L);e.xp=Math.round(e.xp*npc.xpx);e.cash=Math.round(e.cash*1.5);es.push(e)}}
 else if(boss)es.push(mkE(boss));else{const n=S.lv<3?1:z=='n'?1+(Math.random()<.15):1+(Math.random()<.25)+(Math.random()<.06);for(let i=0;i<n;i++)es.push(mkE(pick(ZN[z].e),ri(...ZN[z].lv)+Math.min(6,Math.floor(Math.max(0,S.lv-ZN[z].lv[1])*.6))))}
 const pos=boss?[[190,150]]:es.length==1?[[190,150]]:es.length==2?[[175,130],[215,165]]:[[170,120],[215,140],[180,172]];
 es.forEach((e,i)=>{e.x=pos[i][0];e.y=pos[i][1]});
 B={z,es,boss,npc,ph:'intro',t:1.1,fl:[],shake:0,lunge:0,warned:0,p:{hp:curHp(),max:s.hp,en:Math.min(s.en,Math.round(S.en==null?s.en:S.en)),emax:s.en,atk:s.atk,sa:s.sa,def:s.def,sd:s.sd,spd:s.spd,g:Math.random()*40,cd:0,df:0}};
 mode='battle';ctl(1);cmdState(0);msg(npc?npc.name+' challenges you to a duel!':boss?EN[boss].n+' blocks your path!':es.length>1?'Glitched bots ambush you!':es[0].d.n+': "'+(TAUNT[es[0].k]||'Bzzt!')+'"')}
const alive=()=>B.es.filter(e=>e.hp>0);
const lab=e=>B.es.length>1?'ABC'[B.es.indexOf(e)]+') '+e.n:e.n;
function fl(x,y,s,c){B.fl.push({x,y,s,c,t:1})}
const pdmg=(L,pow,A,D)=>Math.max(1,Math.floor(((2*L/5+2)*pow*A/Math.max(1,D)/50+2)*rnd(.85,1)));
const accOf=m=>m>=2.4?85:m>=1.8?90:100;
function hitE(e,m,o={}){const p=B.p;if(e.hp<=0)return'';
 if(!o.pierce&&Math.random()*100>=accOf(m)){fl(e.x,e.y-30,'MISS','#aab');return'missed'}
 const crit=Math.random()<1/16;let dm=Math.max(1,Math.round(pdmg(S.lv,50*m,o.sp?p.sa:p.atk,e.def)*1.2*(p.ct||1)));if(crit)dm=Math.round(dm*1.5);
 e.hp=Math.max(0,e.hp-dm);e.fl=.3;fl(e.x,e.y-30,(crit?'CRIT ':'')+dm,crit?'#ffe066':'#fff');
 if(o.stun&&e.hp>0){e.g=0;e.stun=e.d.boss?1.2:3}
 return (crit?'Critical hit! ':'')+dm+(o.stun&&e.hp>0?' (stunned)':'')}
function hurtP(e,mult,big){const p=B.p;mult*=(e.d.pw||1);
 if(!big&&Math.random()<.05){fl(60,100,'MISS','#aab');return{d:0,note:'missed'}}
 if(Math.random()<shrug()){fl(60,100,'MEH','#9be070');return{d:0,note:"Kip couldn't care less. No damage."}}
 const sp=!!(big||e.d.spr=='drone'),crit=!big&&Math.random()<1/16;let dm=pdmg(e.L||1,50*mult,e.atk,sp?p.sd:p.def);if(crit)dm=Math.round(dm*1.5);if(p.df)dm=Math.max(1,Math.round(dm*(big?.25:.5)));
 p.hp=Math.max(0,p.hp-dm);B.shake=.35;fl(60,100,dm,'#ff6b6b');return{d:dm,sp,note:crit?'Critical hit!':''}}
