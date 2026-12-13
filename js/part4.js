
function hurtP(e,mult,big){const p=B.p;mult*=(e.d.pw||1);
 if(!big&&Math.random()<.05){fl(60,100,'MISS','#aab');return{d:0,note:'missed'}}
 if(Math.random()<shrug()){fl(60,100,'MEH','#9be070');return{d:0,note:"Kip couldn't care less. No damage."}}
 const crit=!big&&Math.random()<1/16;let dm=pdmg(e.L||1,50*mult,e.atk,p.def);if(crit)dm=Math.round(dm*1.5);if(p.df)dm=Math.max(1,Math.round(dm*(big?.25:.5)));
 p.hp=Math.max(0,p.hp-dm);B.shake=.35;fl(60,100,dm,'#ff6b6b');return{d:dm,note:crit?'Critical hit!':''}}
function act(type,tg,extra){const p=B.p,es=alive();let m='',r=[];
 if(type=='atk'){r.push([tg,hitE(tg,1)]);m='Kip strikes!'}
 else if(type=='def'){p.df=1;p.ct=1.5;p.en=Math.min(p.emax,p.en+7);m='Kip braces for impact. (+7 EN, next hit +50%)'}
 else if(type=='skl'){const k=PARTS.arms[S.eq.arms].k;p.cd=k.cd;let mm=k.m;if(k.wild){mm=pick([.5,1,3]);m=mm==3?'Casual Swat... suddenly cares a LOT! ':mm==.5?'Casual Swat... half-hearted. ':'Casual Swat! '}else m=k.n+'! ';
  for(const e of (k.all?es:[tg]))for(let i=0;i<(k.hits||1);i++)r.push([e,hitE(e,mm,{stun:k.stun})])}
 else if(type=='tech'){if(extra=='patch'){p.en-=6;const h=Math.round(p.max*.3);p.hp=Math.min(p.max,p.hp+h);fl(60,100,'+'+h,'#7be08a');m='KIP: Patching you up!'}
  else{const t=PARTS.head[S.eq.head].t;p.en-=t.e;m=t.n+'! ';
   if(t.heal){const h=Math.round(p.max*t.heal);p.hp=Math.min(p.max,p.hp+h);fl(60,100,'+'+h,'#7be08a');m='Kip curls up for a Power Nap. Purr.'}
   else for(const e of (t.all?es:[tg]))for(let i=0;i<(t.hits||1);i++)r.push([e,hitE(e,t.m,{pierce:t.pierce,stun:t.stun})])}}
 if(type!='def')p.ct=0;
 const gm=new Map();for(const [e,x] of r){if(!x)continue;if(!gm.has(e))gm.set(e,[]);gm.get(e).push(x)}
 const out=[...gm].map(([e,l])=>(B.es.length>1?lab(e)+': ':'')+l.join(', ')+(e.hp<=0?' (DEFEATED)':'')).join(' | ');
 msg(m+(out?' '+out:''));B.hl=null;p.g=0;B.lunge=type=='def'||extra=='patch'?0:1;B.ph='anim';B.t=1+.3*Math.max(0,gm.size-1);cmdState(0)}
function enemyAct(e){const d=e.d;e.acts++;let m;
 if(e.ch){e.ch=0;const h=hurtP(e,d.bm||2.5,1);m=`${lab(e)} unleashes ${d.bn||'OVERDRIVE'}! ${h.d} damage${B.p.df?' (blocked most of it)':''}`}
 else if(d.big&&e.acts%3==0){e.ch=1;m=`${lab(e)} is charging up... Defend!`}
 else{const h=hurtP(e,1,0);m=h.d?`${lab(e)} attacks for ${h.d}.${h.note?' '+h.note:''}`:`${lab(e)} attacks... ${h.note}`}
 e.fl=.15;e.mk=1;msg(m);B.ph='anim';B.t=1;
 if(!B.warned&&B.p.hp>0&&B.p.hp<B.p.max*.3){B.warned=1;setTimeout(()=>B&&msg('KIP: Hang in there! Try Patch Up!'),900)}}
function turnStart(){const p=B.p;p.g=100;if(p.cd>0)p.cd--;p.df=0;p.en=Math.min(p.emax,p.en+3);B.ph='menu';cmdState(1)}
function updBattle(dt){if(!B)return;const p=B.p;B.shake=Math.max(0,B.shake-dt);B.lunge=Math.max(0,B.lunge-dt*2.5);
 for(const e of B.es){e.fl=Math.max(0,e.fl-dt);if(e.mk>0)e.mk-=dt}for(const f of B.fl){f.t-=dt;f.y-=dt*20}B.fl=B.fl.filter(f=>f.t>0);
 if(B.ph=='intro'){B.t-=dt;if(B.t<=0)B.ph='run'}
 else if(B.ph=='anim'){B.t-=dt;if(B.t<=0){if(!alive().length)return win();if(p.hp<=0){if(inv().phoenix>0){inv().phoenix--;p.hp=Math.round(p.max*.3);p.g=30;fl(60,100,'REVIVED','#ffe066');msg('Phoenix Down! Kip reboots with '+p.hp+' HP.')}else return lose()}B.ph='run'}}
 else if(B.ph=='run'){p.g+=(p.spd+10)*2.2*dt*(S.f.oc?1.25:1);for(const e of alive()){if(e.stun>0){e.stun-=dt;continue}e.g+=(e.spd+10)*2.2*dt}
  if(p.g>=100)return turnStart();const e=alive().find(e=>e.g>=100);if(e){e.g=0;enemyAct(e)}}
 bars()}
function bars(){const p=B.p;$('#hp i').style.width=p.hp/p.max*100+'%';$('#hpt').textContent=p.hp+'/'+p.max;$('#en i').style.width=p.en/p.emax*100+'%';$('#ent').textContent=p.en+'/'+p.emax;$('#atb i').style.width=Math.min(100,p.g)+'%';$('#atb').classList.toggle('full',p.g>=100)}
function cmdState(on){const p=B.p,k=PARTS.arms[S.eq.arms].k;document.querySelector('[data-c=def] small').textContent='halve damage, +7 EN, boost next hit';$('#sub').style.display='none';$('#cg').style.display='grid';
 document.querySelectorAll('.cb').forEach(b=>b.disabled=!on);const sb=$('#sklb');sb.innerHTML=`${k.n}<small>${p.cd>0?'ready in '+p.cd:'skill · ready'}</small>`;if(p.cd>0)sb.disabled=true}
function sub(h){$('#cg').style.display='none';const s=$('#sub');s.innerHTML=h+'<button class="pb alt" data-x="back">Back</button>';s.style.display='grid'}
let pend=null;
function choose(type,extra){const es=alive(),ht=PARTS.head[S.eq.head].t,single=type=='atk'||(type=='skl'&&!PARTS.arms[S.eq.arms].k.all)||(type=='tech'&&extra!='patch'&&!ht.all&&!ht.heal);
 if(single&&es.length>1){pend={type,extra};sub(es.map((e,i)=>`<button class="pb" data-x="tg" data-i="${B.es.indexOf(e)}">${esc(lab(e))} · ${e.hp}/${e.max} HP</button>`).join(''))}
 else act(type,es[0],extra)}
$('#cg').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled||!B||B.ph!='menu')return;const c=b.dataset.c;
 if(c=='tech'){const t=PARTS.head[S.eq.head].t,p=B.p;sub(`<button class="pb" data-x="tech" data-t="patch" ${p.en<6?'disabled':''}>Patch Up · 6 EN · heal 30%</button><button class="pb" data-x="tech" data-t="head" ${p.en<t.e?'disabled':''}>${t.n} · ${t.e} EN</button>`)}
 else if(c=='run')run();
 else if(c=='item'){const ks=haveItems().filter(k=>!['tent','rev'].includes(ITEMS[k].t)),kk=kit();
  sub(`<button class="pb" data-x="kit" ${kk.c>0&&B.p.hp<B.p.max?'':'disabled'}>Maintenance Kit ${kk.c}/${kk.m} · heal ${Math.round(KH*100)}% HP</button>`+ks.map(k=>{const it=ITEMS[k],p=B.p,ok=it.t=='hp'?p.hp<p.max:it.t=='en'?p.en<p.emax:it.t=='esc'?!(B.boss||B.npc):true;return `<button class="pb" data-x="item" data-k="${k}" ${ok?'':'disabled'}>${it.n} ×${inv()[k]} · ${it.d}</button>`}).join(''))}
 else choose(c)});
$('#sub').addEventListener('mouseover',e=>{const b=e.target.closest('button[data-x=tg]');if(B)B.hl=b?+b.dataset.i:null});
$('#sub').addEventListener('mouseleave',()=>{if(B)B.hl=null});
$('#sub').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.disabled||!B||B.ph!='menu')return;const x=b.dataset.x;
 if(x=='back'){pend=null;cmdState(1)}else if(x=='tech')choose('tech',b.dataset.t);else if(x=='item')useItem(b.dataset.k);else if(x=='kit')useKit();else if(x=='tg'&&pend){const t=B.es[+b.dataset.i];const q=pend;pend=null;act(q.type,t,q.extra)}});
function useKit(){const p=B.p,kk=kit();if(kk.c<=0||p.hp>=p.max)return;kk.c--;const h=Math.min(Math.round(p.max*KH),p.max-p.hp);p.hp+=h;fl(60,100,'+'+h,'#7be08a');B.hl=null;p.g=0;B.ph='anim';B.t=1;msg('Maintenance Kit: +'+h+' HP. '+kk.c+' charge'+(kk.c==1?'':'s')+' left.');cmdState(0)}
function useItem(k){const it=ITEMS[k],p=B.p;if(!it||!(inv()[k]>0))return;let m='';
 if(it.t=='hp'){const h=Math.min(it.v,p.max-p.hp);p.hp+=h;fl(60,100,'+'+h,'#7be08a');m='Used '+it.n+': +'+h+' HP.'}
 else if(it.t=='en'){const h=Math.min(it.v,p.emax-p.en);p.en+=h;fl(60,100,'+'+h+' EN','#5ad1e0');m='Used '+it.n+': +'+h+' EN.'}
 else if(it.t=='dmg'){const dm=50+10*S.lv;for(const e of alive()){e.hp=Math.max(0,e.hp-dm);e.fl=.3;fl(e.x,e.y-30,dm,'#ffb040')}m='Grenade! '+dm+' damage to every foe.'}
 else if(it.t=='esc'){if(B.boss||B.npc){msg("Can't escape from this one!");return}inv()[k]--;S.en=p.en;S.hp=p.hp;B.ph='end';cmdState(0);save();dialog(['You vanish in a cloud of smoke.'],toMap);return}
 else return;
 inv()[k]--;B.hl=null;p.g=0;B.ph='anim';B.t=1;msg(m);cmdState(0)}
function run(){const p=B.p;if(B.boss||B.npc){msg(B.npc?"KIP: No running from a duel!":"KIP: Can't run from this one!");p.g=0;B.ph='anim';B.t=.8;cmdState(0);return}
 if(Math.random()<.75){S.en=B.p.en;S.hp=B.p.hp;B.ph='end';cmdState(0);dialog(['You got away safely.'],toMap)}else{msg("Couldn't get away!");p.g=0;B.ph='anim';B.t=.8;cmdState(0)}}
const xpf=e=>{const d=(e.L||1)-S.lv;return d>=0?Math.min(1.5,1+.1*d):Math.max(.1,1+.2*d)};
function win(){S.hp=B.p.hp;S.en=Math.min(B.p.emax,B.p.en+Math.round(B.p.emax*.3));const xp=B.es.reduce((a,e)=>a+Math.max(1,Math.round(e.xp*xpf(e))),0),cash=B.es.reduce((a,e)=>a+Math.round(e.cash*Math.max(.3,xpf(e))),0),boss=B.boss,weak=B.es.some(e=>xpf(e)<.7);B.ph='end';
 S.xp+=xp;S.cash+=cash;if(S.q&&S.floor&&S.q.n==S.floor&&S.q.kills<S.q.need)S.q.kills=Math.min(S.q.need,S.q.kills+B.es.length);const L=[`Victory! +${xp} XP, +$${cash}.`];if(S.q&&S.q.kills>=S.q.need&&!S.q.told){S.q.told=1;L.push('Quest target reached! Go and see the quest giver.')}if(weak)L.push('These foes were well below your level, so they gave less XP and cash. Seek tougher fights!');if(B.npc){S.f['n_'+B.npc.id]=1;L.push(B.npc.win,`Bonus for beating ${B.npc.name}!`)}
 {const Lv=Math.max(...B.es.map(e=>e.L||1)),base=Lv<=8?1:Lv<=16?2:Lv<=26?3:4,ch=boss?.35:B.npc?.04:.012;
  if(Math.random()<ch){const tier=Math.min(4,base+(Math.random()<.15?1:0)),t=['bear','tiger','sting'][Math.floor(Math.random()*3)],sl=SLOTS[Math.floor(Math.random()*4)],k=t+tier+'x';
   if(S.own[sl].includes(k)){const c=Math.round(SP[sl]*TP[tier-1]*.4/10)*10;S.cash+=c;L.push('RARE DROP: a duplicate '+ANI[k].n+' '+SN[sl]+'. Scrapped for $'+c+'.')}
   else{S.own[sl].push(k);L.push('RARE DROP! '+ANI[k].n+' '+SN[sl]+' ★ (about 35% stronger than the shop version). Check Equip parts!')}}}
 if(S.floor&&(boss=='fboss'||Math.random()<(B.npc?.04:.012))){const fk=regF(S.floor),un=SLOTS.filter(x=>!S.own[x].includes(fk)),pl=boss=='fboss'&&un.length?un:SLOTS,sl=pl[Math.floor(Math.random()*pl.length)];
  if(S.own[sl].includes(fk)){const c=Math.round(PARTS[sl][fk].p*.3/10)*10;S.cash+=c;L.push('FLOOR SET DROP: a duplicate '+ANI[fk].n+' '+SN[sl]+'. Scrapped for $'+c+'.')}else{S.own[sl].push(fk);L.push('FLOOR SET DROP! '+ANI[fk].n+' '+SN[sl]+' (Floor '+S.floor+' set). Check Equip parts!')}}
 {const Lx=Math.max(...B.es.map(e=>e.L||1)),tr=Lx<=10?0:Lx<=22?1:2,nd=boss?2:1,c2=boss?1:B.npc?.2:.05;
  for(let i=0;i<nd;i++)if(Math.random()<c2){const r=Math.random()*100,k=r<45?['potion','hipotion','xpotion'][tr]:r<68?['ether','ether','hiether'][tr]:r<80?'grenade':r<90?'phoenix':r<96?'smoke':'tent',a=inv();if((a[k]||0)<99){a[k]=(a[k]||0)+1;L.push('Item found: '+ITEMS[k].n+'!')}}}
 {const kk=kit();if(boss){kk.m=Math.min(12,kk.m+1);kk.c=kk.m;L.push('Boss cleared! Maintenance Kit max charges +1 (now '+kk.m+'), fully recharged.')}else if(kk.c<kk.m&&Math.random()<(B.npc?.12:.03)){kk.c=kk.m;L.push('You salvaged parts: Maintenance Kit fully recharged!')}}
 const s0=stats();let up=0;while(S.xp>=need(S.lv)){S.xp-=need(S.lv);S.lv++;up++}
 if(up){const s1=stats();S.hp+=s1.hp-s0.hp;L.push(`Level up! Kip's frame is now Lv ${S.lv}.`,['hp','atk','def','spd','en'].map(q=>q.toUpperCase()+' +'+(s1[q]-s0[q])).join('  '));const nw=[];for(const sl of SLOTS)for(const k in PARTS[sl]){const p=PARTS[sl][k].p;if(p>0&&reqLv(p)>S.lv-up&&reqLv(p)<=S.lv)nw.push(ANI[k].n+' '+SN[sl])}if(nw.length)L.push('New parts unlocked at the shop: '+nw.join(', ')+'.')}
 if(boss=='vend'){S.f.vend=1;S.f.oc=1;if(!S.own.core.includes('over'))S.own.core.push('over');L.push('VEND-0 sputters and drops something heavy: the OVERCLOCK CORE.','KIP: Whoa. I feel... fast. Like, permanently fast. (+25% ATB speed, forever)','Equip the Overclock Core at home. It is not sold anywhere.')}
 if(boss=='halo'){S.f.halo=1;L.push('HALO-9 powers down. Across Harbour City, the glitched machines go quiet.','KIP: We did it, '+nm()+'. You and me. No party, no sidekicks.','KIP: Wait. More signals, further south. Past the Dockyards, the road keeps going...')}
 if(boss=='hboss'){S.f['hb'+S.floor]=1;const lk=regL(S.floor),sl=SLOTS[(S.floor-1)%4];if(S.own[sl].includes(lk)){const c=2000*S.floor;S.cash+=c;L.push('The hidden boss drops a duplicate legendary. Scrapped for $'+c+'.')}else{S.own[sl].push(lk);L.push('LEGENDARY DROP! '+ANI[lk].n+' '+SN[sl]+' ★ (better than the floor set, good for any build). Check Equip parts!')}}
 if(boss=='fboss'){S.f['fb'+S.floor]=1;S.best=Math.max(S.best||1,S.floor+1);L.push('The floor boss crashes down. The stairs up are open! Floor '+(S.floor+1)+' awaits.')}
 if(boss=='forge'){S.f.forge=1;L.push('FORGE-3 cools to a dull grey. The Ironworks and the Rail Yard fall silent.','KIP: Another one down. You and me, '+nm()+'. Nothing can stop us.','THE END... for now. More is coming.')}
 save();dialog(L,toMap)}
function lose(){S.en=null;S.hp=null;kit().c=kit().m;const boss=B.boss||B.npc,cash=boss?50:Math.round(B.es.reduce((a,e)=>a+e.cash,0)*.25)+5;B.ph='end';S.cash+=cash;S.x=S.floor?23:6;S.y=S.floor?27:6;save();
 dialog([...(B.npc?[B.npc.name+': "'+B.npc.lose+'"']:[]),'Kip\'s frame shuts down...',`You wake up at home. Kip dragged you back and salvaged $${cash} on the way.`,'KIP: Losing still pays. A bit. Let\'s gear up and try again, '+nm()+'.'],()=>{P.x=P.fx=K.x=K.fx=S.x;P.y=P.fy=S.y;K.y=K.fy=S.y-1;toMap()})}
function toMap(){B=null;mode='map';ctl(0);steps=0;hud()}
function drawBattle(t){const z=ZN[B.z]||ZN.n,g=X.createLinearGradient(0,0,0,130);g.addColorStop(0,z.sky[0]);g.addColorStop(1,z.sky[1]);X.fillStyle=g;X.fillRect(0,0,256,130);
 X.fillStyle='#00000040';for(let i=0;i<14;i++){const h=20+(hash(i,B.z.charCodeAt(0))%40);X.fillRect(i*19,130-h,16,h)}
 X.fillStyle=z.gr;X.fillRect(0,128,256,96);X.fillStyle='#00000022';for(let i=0;i<6;i++)X.fillRect(0,140+i*15,256,1);
 const sx=B.shake>0?ri(-2,2):0,lx=Math.sin(B.lunge*Math.PI)*24;
 X.fillStyle='#00000040';X.fillRect(38,171,50,4);
 drawMech(62+sx+lx,172,S.eq,1.6,t);
 if(B.p.df){X.strokeStyle='#5ad1e0';X.lineWidth=2;X.beginPath();X.arc(66+lx,128,44,-.9,.9);X.stroke()}
 for(const e of B.es){if(e.hp<=0)continue;
  if(e.d.boss){drawBoss(e.d.boss,e.x,e.y-20,t,e.fl>0,e.d.col)}
  else{const pal={k:KC,r:e.d.c,e:'#ff3b3b',m:'#9aa1aa',y:'#d8b07a'};X.save();if(e.fl>0)X.filter='brightness(3)';const bob=e.d.spr=='drone'?Math.round(Math.sin(t*5+e.x)*2):0;X.fillStyle='#00000040';X.fillRect(e.x-14,e.y+2,28,3);spr(SPR[e.d.spr],pal,e.x-18,e.y-36+bob,3);X.restore()}
  if(e.ch&&Math.sin(t*14)>0){X.strokeStyle='#ff3b3b';X.lineWidth=2;X.strokeRect(e.x-(e.d.boss?32:20),e.y-(e.d.boss?72:40),e.d.boss?64:40,e.d.boss?100:44)}
  if(e.stun>0)for(let i=0;i<3;i++){const a=t*4+i*2.1;txt('*',e.x+Math.cos(a)*12,e.y-(e.d.boss?70:42)+Math.sin(a)*3,'#ffe066','center',10)}
  if(B.es.length>1){const i=B.es.indexOf(e);txt('ABC'[i],e.x,e.y-(e.d.boss?76:42),'#ffe066','center',10)}
  if(B.hl===B.es.indexOf(e))txt('▼',e.x,e.y-(e.d.boss?88:54)+Math.round(Math.sin(t*10)*2),'#ffe066','center',12);
  if(e.mk>0&&Math.sin(t*20)>-.3)txt('!',e.x,e.y-(e.d.boss?88:54),'#ff6b6b','center',12);
  const w=e.d.boss?60:28;X.fillStyle='#000a';X.fillRect(e.x-w/2,e.y+7,w,4);X.fillStyle=e.hp/e.max>.3?'#7be08a':'#ff6b6b';X.fillRect(e.x-w/2,e.y+7,w*e.hp/e.max,4)}
 for(const f of B.fl){X.globalAlpha=Math.min(1,f.t*2);txt(String(f.s),f.x,f.y,f.c,'center',10);X.globalAlpha=1}}
function drawTitle(t){const g=X.createLinearGradient(0,0,0,224);g.addColorStop(0,'#2a1f4a');g.addColorStop(.6,'#e8613a');g.addColorStop(1,'#f2c94c');X.fillStyle=g;X.fillRect(0,0,256,224);
 for(let i=0;i<20;i++){const h=30+hash(i,7)%70;X.fillStyle='#1d1b26';X.fillRect(i*14-4,150-h,13,h+80);X.fillStyle='#f2d16b';if(hash(i,3)%2)X.fillRect(i*14,156-h,2,2)}
 X.fillStyle='#1d1b26';X.fillRect(0,150,256,80);drawMech(128,120,{head:'dog',core:'dog',arms:'dog',legs:'dog'},1.8,t)}

/* ---------- pilot training ---------- */
let TR=null;
function startTrain(sk){const cost=trCost(sk);if(S.cash<cost||S.lv<sk.lv||trP(sk.k)>=trCap(sk))return;S.cash-=cost;save();closePanel();mode='train';hud();
 const d={};if(sk.k=='str'){d.m=0;d.reps=0;d.t=0}
 if(sk.k=='agi'){d.x=[300,430,550,690];d.done=[0,0,0,0];d.cleared=0;d.jump=0;d.stumble=0}
 if(sk.k=='tgh'){d.pos=0;d.dir=1;d.round=0;d.hits=0;d.zc=rnd(.25,.75);d.fb=''}
 if(sk.k=='foc'){d.round=0;d.st='wait';d.w=rnd(1,2.4);d.t=0;d.hits=0;d.fb=''}
 TR={sk,ph:'ready',t:2.2,pts:0,d,s:0}}
function trainA(){if(!TR)return;const d=TR.d,k=TR.sk.k;if(TR.ph=='ready'){TR.t=Math.min(TR.t,.15);return}if(TR.ph!='play')return;
 if(k=='str')d.m+=.11;
 else if(k=='agi'){if(d.jump<=0)d.jump=.6}
 else if(k=='tgh'){const ok=Math.abs(d.pos-d.zc)<=.11;if(ok)d.hits++;d.fb=ok?'NICE!':'MISS';d.round++;d.zc=rnd(.2,.8);d.fl=.5;if(d.round>=3){TR.ph='wrap';TR.t=.9}}
 else if(k=='foc'){if(d.st=='wait'){d.fb='TOO EARLY!';d.st='show';d.t=.9;d.round++}else if(d.st=='go'){const ok=d.t<.5;if(ok)d.hits++;d.fb=ok?Math.round(d.t*1000)+' ms!':'TOO SLOW';d.st='show';d.t=.9;d.round++}}}
function trainEnd(){const k=TR.sk.k,sk=TR.sk;let pts=k=='str'?TR.d.reps:k=='agi'?Math.min(3,Math.max(0,TR.d.cleared-1)):TR.d.hits;pts=Math.min(3,pts);
 const gain=Math.min(pts,trCap(sk)-trP(k));S.tr[k]=trP(k)+gain;save();TR.ph='done';
 const CL={str:[['Coach Rusty: "That barbell barely noticed you."','Coach Rusty: "Did you lift it, or just say hello to it?"','Coach Rusty: "Zero reps. The barbell wins this round."'],['Coach Rusty: "One rep. The barbell is unimpressed."','Coach Rusty: "A single lift. Baby steps. Heavy baby steps."'],['Coach Rusty: "Two reps! Now we\'re sweating. Me too. Hologram sweat."','Coach Rusty: "Nearly there! The barbell is getting nervous."'],['Coach Rusty: "Three reps! You really are a lifter of spirits."','Coach Rusty: "Strong! I\'d flex back but I\'m a hologram."','Coach Rusty: "Clean sweep! Someone call a weightlifting hotline."']],
 agi:[['Coach Rusty: "You tripped over everything. Impressive, really."','Coach Rusty: "Those hurdles are laughing. Quietly."'],['Coach Rusty: "One hurdle. The rest were just suggestions."','Coach Rusty: "Hop, then flop. A classic."'],['Coach Rusty: "Two clean jumps. Spring in your step!"','Coach Rusty: "Nimble! Mostly. Sort of nimble."'],['Coach Rusty: "Flawless footwork! The hurdles want your autograph."','Coach Rusty: "Light as a feather. A very fast feather."']],
 tgh:[['Coach Rusty: "You got braced by the brace. Hard."','Coach Rusty: "Zero for three. The green zone missed you."'],['Coach Rusty: "One solid brace. Two soft ones."','Coach Rusty: "Tough-ish. Mostly -ish."'],['Coach Rusty: "Two for three! Solid as a rock. A smaller rock."','Coach Rusty: "Almost bulletproof. Almost."'],['Coach Rusty: "Perfect bracing! Nothing gets through that."','Coach Rusty: "Rock hard! Rock solid! Rock star!"']],
 foc:[['Coach Rusty: "Were you asleep? Be honest."','Coach Rusty: "Your focus took a coffee break."'],['Coach Rusty: "One good blink. The others blinked back."','Coach Rusty: "Slow and steady. Mostly slow."'],['Coach Rusty: "Two sharp reactions! Eyes on the prize."','Coach Rusty: "Zen-ish. Getting closer to inner peace."'],['Coach Rusty: "Lightning reflexes! Even my hologram flinched."','Coach Rusty: "Perfect focus! Have you considered being a ninja?"']]};
 const C=CL[k][pts];const cline=C[Math.floor(Math.random()*C.length)];
 dialog([cline,gain?`${sk.n} +${gain} (now ${trP(k)} pts). ${sk.fx.replace('per point','each')}.`:'No points this time. Try again!'],()=>{TR=null;mode='map';shopMode=1;hud();trainMenu()})}
function updTrain(dt){if(!TR)return;const d=TR.d,k=TR.sk.k;TR.s+=dt;if(TR.ph=='done')return;
 if(TR.ph=='ready'){TR.t-=dt;if(TR.t<=0){TR.ph='play';TR.t=0}return}
 if(TR.ph=='wrap'){TR.t-=dt;if(TR.t<=0)trainEnd();return}
 if(d.fl>0)d.fl-=dt;
 if(k=='str'){d.t+=dt;d.m=Math.max(0,d.m-.3*dt);if(d.m>=1){d.reps++;d.m=.2;d.up=.5}if(d.up>0)d.up-=dt;if(d.reps>=3||d.t>9){TR.ph='wrap';TR.t=.7}}
 else if(k=='agi'){if(d.jump>0)d.jump-=dt;if(d.stumble>0)d.stumble-=dt;let alld=true;for(let i=0;i<4;i++){d.x[i]-=120*dt;if(!d.done[i]){alld=false;if(d.x[i]<=68){d.done[i]=1;if(d.jump>0)d.cleared++;else d.stumble=.5}}}if(alld&&TR.ph=='play'){TR.ph='wrap';TR.t=.8}}
 else if(k=='tgh'){d.pos+=d.dir*(1.0+.3*d.round)*dt;if(d.pos>=1){d.pos=1;d.dir=-1}if(d.pos<=0){d.pos=0;d.dir=1}}
 else if(k=='foc'){if(d.st!='show')d.t+=dt;if(d.st=='wait'&&d.t>=d.w){d.st='go';d.t=0}else if(d.st=='go'&&d.t>1.2){d.fb='TOO SLOW';d.st='show';d.t=.9;d.round++}else if(d.st=='show'&&d.t<=0){}
  if(d.st=='show'){d.t-=dt;if(d.t<=0){if(d.round>=3){TR.ph='wrap';TR.t=.3}else{d.st='wait';d.w=rnd(1,2.6);d.t=0;d.fb=''}}}}}
function drawTrain(t){if(!TR)return;const d=TR.d,k=TR.sk.k,R=(c,a,b,w,h)=>{X.fillStyle=c;X.fillRect(a,b,w,h)};
 const g=X.createLinearGradient(0,0,0,224);g.addColorStop(0,'#2a1f4a');g.addColorStop(1,'#4a3a6a');X.fillStyle=g;X.fillRect(0,0,256,224);
 for(let i=0;i<8;i++)R('#ffffff0d',i*34,0,12,150);R('#5a4a7a',0,150,256,74);R('#00000030',0,150,256,3);
 let my=172,mx=62;if(k=='agi'&&d.jump>0)my-=Math.round(Math.sin(d.jump/.6*Math.PI)*30);if(k=='agi'&&d.stumble>0)mx+=Math.round(Math.sin(TR.s*60)*2);
 X.fillStyle='#00000040';X.fillRect(36,171,50,4);drawMech(mx,my,S.eq,1.6,t);
 txt(TR.sk.g,128,16,'#ffe066','center',12);
 if(k=='str'){const by=108-Math.min(1,d.m)*34-(d.up>0?6:0);R('#9aa1aa',20,by,84,4);R('#e0409a',16,by-8,8,20);R('#e0409a',100,by-8,8,20);R('#00000055',34,200,188,8);R('#7be08a',34,200,188*Math.min(1,d.m),8);txt('Lifts '+d.reps+'/3',128,196,'#fff','center',10);txt('MASH A!',200,120,'#fff','center',12)}
 if(k=='agi'){for(let i=0;i<4;i++){const x=d.x[i];if(x<-10||x>270)continue;R('#fff',x,152,3,20);R('#fff',x+14,152,3,20);R(d.done[i]&&d.stumble>0&&i==d.done.lastIndexOf(1)?'#ff6b6b':'#ffe066',x,152,17,3)}txt('Cleared '+d.cleared+'/4',128,196,'#fff','center',10)}
 if(k=='tgh'){R('#00000066',28,60,200,16);R('#7be08a',28+d.zc*200-22,60,44,16);R('#fff',28+d.pos*200-2,54,4,28);txt('Round '+Math.min(3,d.round+1)+'/3  Hits '+d.hits,128,196,'#fff','center',10);if(d.fl>0)txt(d.fb,128,100,d.fb=='NICE!'?'#7be08a':'#ff6b6b','center',14)}
 if(k=='foc'){const c=d.st=='go'?'#7be08a':d.st=='wait'?'#ff6b6b':'#ffe066';X.fillStyle=c;X.beginPath();X.arc(190,90,26,0,7);X.fill();txt(d.st=='go'?'GO!':d.st=='wait'?'wait...':d.fb,190,94,'#000','center',10);txt('Round '+Math.min(3,d.round+1)+'/3  Hits '+d.hits,128,196,'#fff','center',10)}
 if(TR.ph=='ready'){X.fillStyle='#000a';X.fillRect(8,60,240,100);txt(TR.sk.n+' training',128,84,'#ffe066','center',13);const w=TR.sk.tip.match(/.{1,34}(\s|$)/g)||[TR.sk.tip];w.forEach((l,i)=>txt(l.trim(),128,106+i*14,'#fff','center',9));txt('Get ready...',128,150,'#9be070','center',10)}
 if(TR.ph=='wrap'||TR.ph=='done')txt('TIME!',128,60,'#ffe066','center',16)}

/* ---------- keyboard hotkeys ---------- */
function curBtns(){if(panelOpen())return[...panel.querySelectorAll('button')].filter(b=>!b.disabled);
 if(mode=='battle'&&B&&B.ph=='menu'){const s=$('#sub');if(s.style.display=='grid')return[...s.querySelectorAll('button')].filter(b=>!b.disabled);return[...document.querySelectorAll('#cg .cb')]}return[]}
let keySig='';
function refreshKeys(){const l=curBtns(),sig=mode+l.length+l.map(b=>b.textContent.slice(0,8)+b.disabled).join('|'),stale=l.slice(0,9).some((b,i)=>b.dataset.n!=i+1);if(sig==keySig&&!stale)return;keySig=sig;
 document.querySelectorAll('[data-n]').forEach(b=>b.removeAttribute('data-n'));l.slice(0,9).forEach((b,i)=>b.setAttribute('data-n',i+1))}
/* ---------- loop ---------- */
function loop(ts){const dt=Math.min(.05,(ts-last)/1000||0);last=ts;tm+=dt;
 if(msgT>0){msgT-=dt;if(msgT<=0)msgEl.style.display='none'}
 if(mode=='title')drawTitle(tm);else if(mode=='train'){updTrain(dt);drawTrain(tm)}else if(mode=='map'){updMap(dt*(SET.fast?1.6:1));drawMap()}else if(mode=='battle'&&B){if(!dlgOpen())updBattle(dt*(SET.fast?2:1));if(B)drawBattle(tm)}
 refreshKeys();requestAnimationFrame(loop)}

/* ---------- input ---------- */
dlgEl.addEventListener('click',nextDlg);
const pressA=()=>{if(dlgOpen())nextDlg();else if(mode=='train')trainA()};
C.addEventListener('pointerdown',e=>{if(mode=='train'&&!dlgOpen()){e.preventDefault();trainA()}});
const startBtn=()=>{if(mode!='map'||dlgOpen())return;if(panelOpen()){closePanel();shopMode=0}else status()};
$('#stbtn').addEventListener('pointerdown',e=>{e.preventDefault();startBtn()});
$('#abtn').addEventListener('pointerdown',e=>{e.preventDefault();pressA()});
document.querySelectorAll('.dp [data-d]').forEach(b=>{const d=b.dataset.d;
 b.addEventListener('pointerdown',e=>{e.preventDefault();held=d;b.classList.add('on');try{b.setPointerCapture(e.pointerId)}catch(_){}});
 const up=()=>{if(held==d)held=null;b.classList.remove('on')};b.addEventListener('pointerup',up);b.addEventListener('pointercancel',up)});
const KM={ArrowUp:'u',KeyW:'u',ArrowDown:'d',KeyS:'d',ArrowLeft:'l',KeyA:'l',ArrowRight:'r',KeyD:'r'};
addEventListener('keydown',e=>{if(e.target&&e.target.tagName=='INPUT')return;
 if(panelOpen()&&/^(ArrowUp|ArrowDown|KeyW|KeyS|PageUp|PageDown|Home|End)$/.test(e.code)){e.preventDefault();const c=e.code;if(c=='Home')panel.scrollTo({top:0});else if(c=='End')panel.scrollTo({top:1e5});else panel.scrollBy({top:(/Up|KeyW/.test(c)?-1:1)*(c.startsWith('Page')?panel.clientHeight*.8:60)});return}
 if(KM[e.code]){held=KM[e.code];e.preventDefault()}else if(e.code=='Enter'||e.code=='Space'){e.preventDefault();pressA()}
 else if(/^(Digit|Numpad)[1-9]$/.test(e.code)){const n=e.code.slice(-1),b=curBtns().find(x=>x.dataset.n==n);if(b)b.click()}
 else if((e.code=='Escape'||e.code=='Backspace')&&panelOpen()&&mode!='title'){const bs=[...panel.querySelectorAll('button')].filter(b=>!b.disabled),t=bs.find(b=>(b.dataset.a=='shop'||b.dataset.a=='home')&&/^(Back|Cancel)$/.test(b.textContent.trim()))||bs.reverse().find(b=>b.dataset.a=='close'||b.dataset.a=='nope');if(t)t.click();else if(e.code=='Escape')startBtn()}
 else if(e.code=='Escape'||e.code=='Backspace'){const bk=mode=='battle'&&$('#sub').style.display=='grid'&&document.querySelector('#sub [data-x=back]');if(bk)bk.click();else if(e.code=='Escape')startBtn()}
 else if(e.code=='KeyM'){startBtn()}});
addEventListener('keyup',e=>{if(e.target&&e.target.tagName=='INPUT')return;if(KM[e.code]==held)held=null});

const notes=$('#notes');try{if(!localStorage.getItem('fs-help'))notes.hidden=false}catch(e){notes.hidden=false}
$('#gotit').addEventListener('click',()=>{notes.hidden=true;try{localStorage.setItem('fs-help','1')}catch(e){}});
const bg=()=>{if(mode=='map'||mode=='battle')save()};addEventListener('pagehide',bg);document.addEventListener('visibilitychange',()=>{if(document.hidden)bg()});
title();requestAnimationFrame(loop);
