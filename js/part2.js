
function renderMap(){const g=MC.getContext('2d');g.clearRect(0,0,MC.width,MC.height);
 for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const t=M[y][x],px=x*T,py=y*T,h=hash(x,y);
  const F=(c,a,b,w,hh)=>{g.fillStyle=c;g.fillRect(px+a,py+b,w,hh)};
  const grass=()=>{F('#5fae4e',0,0,16,16);if(h%3==0){F('#4e9a40',h%13,(h>>4)%13,1,3);F('#4e9a40',h%13+2,(h>>4)%13+1,1,2)}};
  const bld=()=>{F('#2f3542',0,0,16,16);for(let i=0;i<2;i++)for(let j=0;j<2;j++)F((h>>(i*2+j))&1&&h%3?'#f2d16b':'#1f2430',3+i*7,3+j*7,3,4)};
  switch(t){
   case '.':F('#b8b2a6',0,0,16,16);F('#a59f93',0,15,16,1);F('#a59f93',15,0,1,16);break;
   case '=':F('#3d3d46',0,0,16,16);if((y==17||y==37)&&x%2==0&&(x<22||x>25))F('#e8d36a',4,15,8,2);if(x==23&&y%2==0&&(y<16||(y>19&&y<36)||y>39))F('#e8d36a',15,4,2,8);break;
   case 'n':F('#55516a',0,0,16,16);if(h%5==0)F('#6a6682',h%12,(h>>4)%12,2,2);if(h%13==0)F('#e0409a',(h>>3)%14,(h>>6)%14,1,1);break;
   case 'g':grass();if(h%19==0)F('#f2e66a',(h>>2)%14,(h>>5)%14,2,2);break;
   case 'r':F('#8a7e70',0,0,16,16);F('#7a6f62',0,0,16,1);F('#7a6f62',0,0,1,16);if(h%9==0)F('#e0c030',2,6,12,2);break;
   case 'c':F('#3f3d55',0,0,16,16);F('#4c4a66',1,1,14,14);if(h%11==0)F('#5ad1e0',7,7,2,2);break;
   case '#':bld();break;
   case 'f':F('#4a3a36',0,0,16,16);F('#3a2c28',0,0,16,1);F('#3a2c28',0,0,1,16);if(h%7==0)F('#e0702a',h%12,(h>>4)%12,2,2);break;
   case 'v':F('#2e2a48',0,0,16,16);F('#3c3862',1,1,14,14);if(h%9==0)F('#ff70ff',h%12,(h>>4)%12,2,2);break;
   case 'Y':F('#2a2024',0,0,16,16);F('#5a4048',1,1,14,14);F('#e0702a',4,6,8,6);F('#ffd040',6,8,4,2);break;
   case 'L':F('#e0501a',0,0,16,16);F('#ffb030',(h>>2)%10,(h>>5)%10,4,2);break;
   case 'G':F('#24304d',0,0,16,16);F(KC,2,1,12,15);F('#e0702a',3,2,10,14);F('#ffd040',6,5,4,9);break;
   case 'Z':F(TF.a,0,0,16,16);F(TF.b,1,1,14,14);if(h%9==0)F(TF.c,h%12,(h>>4)%12,2,2);break;
   case 'E':F('#24304d',0,0,16,16);F(KC,2,1,12,15);F('#5ad1e0',3,2,10,14);F('#fff',6,6,4,2);break;
   case 'U':F('#24304d',0,0,16,16);F(KC,1,1,14,15);F('#ffd040',3,3,10,3);F('#ffd040',3,8,10,3);F('#fff',6,12,4,2);break;
   case 'T':F('#24304d',0,0,16,16);F((h>>1)&3?'#5ad1e0':'#1a2238',2,2,5,5);F((h>>3)&3?'#5ad1e0':'#1a2238',9,2,5,5);F((h>>5)&3?'#5ad1e0':'#1a2238',2,9,5,5);F((h>>7)&3?'#5ad1e0':'#1a2238',9,9,5,5);break;
   case 'X':{const c=['#c4553a','#3a7ac4','#3aa06a'][h%3];F(KC,0,1,16,15);F(c,1,2,14,13);for(let i=0;i<4;i++)F('#00000033',i*4+2,3,1,11);break}
   case 't':grass();F('#2e5e20',2,2,12,11);F('#3f7a2a',3,1,10,9);F('#5a9a3a',5,2,4,3);F('#6a4a2a',7,12,2,4);break;
   case 'w':F('#2f6fb0',0,0,16,16);F('#5a9ad8',h%10,(h>>4)%12,4,1);break;
   case 'A':bld();F(KC,2,3,12,13);F('#e8613a',3,4,10,12);F('#ffd2bd',5,6,6,4);F('#7a2a12',10,11,2,2);F(TE,1,0,14,2);break;
   case 'S':bld();F('#fff',0,1,16,5);for(let i=0;i<4;i++)F(TE,i*4,1,2,5);F(KC,3,7,10,9);F('#f2d16b',5,9,6,4);break;
   case 'V':grass();F(KC,2,0,12,16);F('#c4553a',3,1,10,14);F('#9fe0f0',4,3,6,7);F('#f2d16b',11,4,1,2);F(KC,4,12,6,2);break;
   case 'H':F(TF.a,0,0,16,16);F(TF.b,1,1,14,14);F(KC,2,1,12,15);F('#2a1030',3,2,10,13);F('#ff3bd0',4,3,8,6);F('#fff',7,4,2,3);F('#fff',7,8,2,1);F('#ff3bd0',3,11,10,1);if(h%2)F('#5ad1e0',4,13,2,1);break;
   case 'B':F('#24304d',0,0,16,16);F(KC,2,2,12,14);F('#e0409a',3,3,10,13);F('#ffb3dc',5,5,6,11);break;
  }}}

buildCity();renderMap();
/* ---------- drawing helpers ---------- */
function spr(rows,pal,x,y,s=1,flip=0){for(let j=0;j<rows.length;j++){const r=rows[j];for(let i=0;i<r.length;i++){const ch=r[i];if(ch=='.')continue;X.fillStyle=pal[ch];X.fillRect(x+(flip?r.length-1-i:i)*s,y+j*s,s,s)}}}
function txt(s,x,y,c='#fff',al='center',sz=8){X.font=sz+'px "Pixelify Sans",monospace';X.textAlign=al;X.fillStyle='#000';X.fillText(s,x+1,y+1);X.fillStyle=c;X.fillText(s,x,y)}
function drawMech(x,y,eq,sc=1,t=0){
 X.save();X.translate(Math.round(x),Math.round(y));X.scale(sc,sc);
 const R=(c,a,b,w,h)=>{X.fillStyle=c;X.fillRect(a,b,w,h)};
 const Tr=(c,...p)=>{X.fillStyle=c;X.beginPath();X.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)X.lineTo(p[i],p[i+1]);X.closePath();X.fill()};
 const a=eq.arms,A=ANI[a],L=eq.legs,LA=ANI[L],Co=eq.core,CA=ANI[Co],H=eq.head,HA=ANI[H];const ff=k=>{const f=ANI[k].vis||ANI[k].fam||k;return f=='sting'?'scorpion':f},fa=ff(a),fL=ff(L),fCo=ff(Co),fH=ff(H);
 const Fz=(c,x0,y0,w,h)=>{X.fillStyle=c;for(let i=0;i<w;i+=2){X.fillRect(x0+i,y0-1-((i>>1)%2),1,1+((i>>1)%2));X.fillRect(x0+i+1,y0+h,1,1+((i>>1)%2))}for(let j=0;j<h;j+=2){X.fillRect(x0-1-((j>>1)%2),y0+j,1+((j>>1)%2),1);X.fillRect(x0+w,y0+j+1,1+((j>>1)%2),1)}};
 if(fCo=='coon'){for(const [px,py] of [[-15,-20],[-19,-24],[-22,-30],[-22,-37],[-19,-42]]){R(KC,px-1,py-1,8,8);R(CA.c,px,py,6,6);R(CA.d,px+1,py+2,4,1)}}
 if(fa=='scorpion'){for(const [px,py] of [[-14,-24],[-18,-30],[-20,-38],[-18,-46],[-12,-51],[-5,-54]]){R(KC,px-1,py-1,7,7);R(A.c,px,py,5,5)}Tr(A.d,1,-56,6,-52,0,-49)}
 if(fL=='turtle'){for(const o of [-12,2]){R(KC,o,-15,10,15);R(LA.c,o+1,-14,8,13);R(LA.d,o,-2,10,2)}}
 else if(fL=='cheetah'){for(const o of [-8,3]){R(KC,o-1,-15,7,8);R(LA.c,o,-14,5,6);R(KC,o+1,-8,5,8);R(LA.c,o+2,-8,3,7);R(LA.d,o+1,-12,1,1);R(LA.d,o+3,-5,1,1);R(KC,o,-1,7,1)}}
 else if(fL=='pom'){for(const o of [-8,3]){R(KC,o-1,-12,7,13);R(LA.c,o,-11,5,11);Fz(LA.d,o,-11,5,4);R(LA.d,o-1,-2,7,2)}}
 else if(fL=='goose'){for(const o of [-6,4]){R(LA.x,o,-15,2,13);R(KC,o-3,-2,8,2);R(LA.x,o-2,-2,6,1)}}
 else if(fL=='coon'){for(const o of [-10,2]){R(KC,o-1,-15,10,16);R(LA.c,o,-14,8,13);R(LA.d,o,-11,8,1);R(LA.d,o,-7,8,1);R('#e8dcc8',o,-3,8,3)}}
 else if(fL=='hawk'){for(const o of [-7,3]){R(KC,o-1,-15,6,12);R(LA.c,o,-14,4,10);R(LA.x,o,-4,2,4);R(LA.x,o-2,-1,8,1);R(LA.x,o+3,-2,2,2)}}
 else if(fL=='bear'){for(const o of [-11,2]){R(KC,o-1,-15,11,16);R(LA.c,o,-14,9,13);R(LA.d,o-1,-3,11,3);R('#e8dcc8',o+1,-1,2,1);R('#e8dcc8',o+5,-1,2,1)}}
 else if(fL=='tiger'){for(const o of [-9,3]){R(KC,o-1,-15,7,16);R(LA.c,o,-14,5,13);R(LA.d,o,-11,5,1);R(LA.d,o,-7,5,1);R(KC,o-1,-2,8,2);R('#fff0d6',o,-2,6,1)}}
 else if(fL=='scorpion'){for(const o of [-13,-7,2,8]){R(KC,o,-14,4,15);R(LA.c,o+1,-13,2,13);R(LA.d,o-1,-1,6,1)}}
 else {for(const o of [-8,3]){R(KC,o-1,-15,7,16);R(LA.c,o,-14,5,13);R(LA.d,o-1,-2,7,2);R(TE,o+1,-9,3,2)}}
 if(fCo=='turtle'){R(KC,-13,-32,26,19);R(CA.d,-12,-31,24,17);for(let i=0;i<3;i++)for(let j=0;j<2;j++)R(CA.c,-10+i*7+j*3,-29+j*7,5,5)}
 else if(fCo=='pom'){R(KC,-13,-32,26,19);R(CA.c,-12,-31,24,17);R(CA.d,-7,-31,14,9);Fz(CA.d,-7,-31,14,9);Fz(CA.c,-12,-31,24,17);R(TE,-2,-21,4,3)}
 else if(fCo=='goose'){R(KC,-13,-31,26,18);R(CA.c,-12,-30,24,16);R(CA.d,-10,-26,14,7);R('#c9ced4',-8,-24,10,3);R(KC,-14,-29,3,3)}
 else if(fCo=='coon'){R(KC,-13,-32,26,19);R(CA.c,-12,-31,24,17);for(let i=0;i<4;i++)R(CA.d,-10+i*6,-31,2,10);R('#e8dcc8',-5,-24,10,9)}
 else if(fCo=='gorilla'){R(KC,-14,-32,28,19);R(CA.c,-13,-31,26,17);R(CA.d,-10,-28,9,7);R(CA.d,1,-28,9,7);R(TE,-2,-19,4,3)}
 else if(fCo=='rhino'){R(KC,-13,-32,26,19);R(CA.c,-12,-31,24,17);R(CA.d,-12,-25,24,2);R(CA.d,-12,-19,24,2);R(TE,4,-29,4,3)}
 else if(fCo=='over'){R(KC,-13,-32,26,19);R(CA.c,-12,-31,24,17);X.globalAlpha=.55+.45*(Math.sin(t*6)*.5+.5);R(CA.d,-5,-28,10,10);X.globalAlpha=1;R('#ffb3dc',-2,-25,4,4);R(CA.d,-12,-17,24,1)}
 else if(fCo=='bear'){R(KC,-14,-33,28,20);R(CA.c,-13,-32,26,18);R(CA.d,-6,-26,12,10);if(CA.tier>1)R(CA.x,-13,-24,26,1);if(CA.tier>2)R(CA.x,-13,-18,26,1);R(TE,-2,-22,4,3)}
 else if(fCo=='tiger'){R(KC,-13,-32,26,19);R(CA.c,-12,-31,24,17);for(let i=0;i<4;i++)R(CA.d,-9+i*6,-31,2,17);if(CA.tier>2)R(CA.x,-12,-24,24,1);R(TE,-2,-24,4,3)}
 else if(fCo=='scorpion'){R(KC,-13,-31,26,18);R(CA.c,-12,-30,24,16);for(let i=0;i<3;i++)R(CA.d,-10+i*8,-30,2,16);R(CA.tier>2?'#ffffff':'#ff70ff',-1,-26,3,3)}
 else {R(KC,-12,-32,24,19);R(CA.c,-11,-31,22,17);R(CA.d,-11,-17,22,2);R(TE,-3,-27,6,4)}
 if(fa=='mantis'){R(KC,6,-31,6,12);R(A.c,7,-30,4,10);Tr(KC,7,-23,28,-32,10,-17);Tr('#e8ffe0',9,-22,25,-30,11,-19)}
 else if(fa=='pom'){R(KC,6,-31,7,14);R(A.c,7,-30,5,12);Fz(A.d,7,-22,5,4);R(A.d,6,-19,8,3)}
 else if(fa=='goose'){Tr(KC,4,-32,22,-24,6,-14);Tr(A.c,6,-30,19,-24,7,-16);R(A.d,9,-24,8,1);R(A.d,8,-21,6,1)}
 else if(fa=='coon'){R(KC,5,-31,9,15);R(A.c,6,-30,7,13);R(A.d,6,-26,7,1);R(A.d,6,-22,7,1);R('#e8dcc8',5,-19,10,4);R(KC,14,-18,1,2);R(KC,12,-18,1,2)}
 else if(fa=='gorilla'){R(KC,6,-32,9,14);R(A.c,7,-31,7,12);R(KC,5,-20,13,10);R(A.d,6,-19,11,8);R(A.c,7,-18,9,2)}
 else if(fa=='scorpion'){R(KC,6,-31,6,12);R(A.c,7,-30,4,10);R(KC,7,-22,13,5);R(A.d,8,-21,11,3);R(A.d,16,-25,3,4)}
 else if(fa=='bear'){R(KC,5,-32,10,15);R(A.c,6,-31,8,13);R(KC,4,-19,14,10);R(A.c,5,-18,12,8);R('#fff',17,-16,2,1);R('#fff',17,-13,2,1)}
 else if(fa=='tiger'){R(KC,6,-31,7,14);R(A.c,7,-30,5,12);R(A.d,7,-26,5,1);Tr('#f4f4f4',10,-19,22,-24,11,-15);Tr('#f4f4f4',10,-17,23,-19,11,-13)}
 else {R(KC,6,-31,6,14);R(A.c,7,-30,4,12);R(A.d,6,-19,7,4)}
 if(fH=='hawk'){R(KC,-6,-45,15,14);R(HA.c,-5,-44,13,12);Tr(HA.x,8,-41,15,-38,8,-35);R(TE,3,-41,3,2)}
 else if(fH=='pom'){R(KC,-7,-45,17,15);R(HA.c,-6,-44,15,13);Fz(HA.c,-6,-44,15,13);Tr(HA.c,-5,-44,-3,-49,0,-44);Tr(HA.c,3,-44,5,-49,8,-44);R(HA.d,7,-37,5,4);R(KC,11,-37,2,2);R(KC,3,-41,2,2);R('#ff9db0',8,-34,3,1)}
 else if(fH=='goose'){R(KC,2,-52,6,22);R(HA.c,3,-51,4,21);R(KC,0,-58,11,8);R(HA.c,1,-57,9,6);Tr(HA.x,9,-55,16,-53,9,-51);R(KC,6,-56,2,2)}
 else if(fH=='coon'){R(KC,-7,-45,18,15);R(HA.c,-6,-44,16,13);Tr(KC,-7,-44,-4,-53,-1,-44);Tr(KC,4,-44,7,-53,10,-44);R(HA.d,-5,-48,1,4);R(HA.d,6,-48,1,4);R(HA.d,-2,-44,8,2);R('#e8dcc8',5,-37,7,5);R(HA.x,3,-41,3,2);R(KC,4,-41,1,2);R('#fff',12,-37,4,1);R('#fff',12,-35,4,1)}
 else if(fH=='mantis'){Tr(KC,-8,-47,12,-47,2,-30);Tr(HA.c,-5,-45,9,-45,2,-33);R('#e8ffe0',4,-43,3,3);R(KC,-4,-53,1,7);R(KC,6,-53,1,7)}
 else if(fH=='rhino'){R(KC,-6,-44,16,13);R(HA.c,-5,-43,14,11);Tr('#e8e2d0',9,-38,16,-49,12,-36);R(TE,2,-40,3,2)}
 else if(fH=='bear'){R(KC,-7,-44,17,15);R(HA.c,-6,-43,15,13);R(KC,-7,-47,5,4);R(HA.c,-6,-46,3,3);R(KC,3,-47,5,4);R(HA.c,4,-46,3,3);R(HA.d,8,-37,5,5);R(KC,12,-38,2,2);R(TE,2,-40,3,2)}
 else if(fH=='tiger'){R(KC,-8,-45,19,15);R(HA.c,-7,-44,17,13);R(KC,-7,-50,6,6);R(HA.c,-6,-49,4,5);R('#ffb3a0',-5,-48,2,3);R(KC,3,-50,6,6);R(HA.c,4,-49,4,5);R('#ffb3a0',5,-48,2,3);R(HA.d,-3,-44,1,4);R(HA.d,0,-44,1,3);R(HA.d,3,-44,1,4);R(HA.d,-7,-38,3,1);R(HA.d,-7,-35,3,1);R('#fff0d6',4,-37,7,6);R('#e0708a',9,-38,2,1);R(KC,7,-33,3,1);R('#fff',9,-32,1,2);R(TE,0,-41,5,2);R(KC,2,-41,1,2);R('#fff',11,-36,5,1);R('#fff',11,-34,5,1)}
 else if(fH=='scorpion'){R(KC,-6,-43,16,13);R(HA.c,-5,-42,14,11);R(KC,9,-41,8,3);R(HA.c,10,-40,7,1);R(KC,9,-36,8,3);R(HA.c,10,-35,6,1);R('#ff3b3b',2,-39,2,2);R('#ff3b3b',6,-39,2,2)}
 else if(fH=='dog'&&S.g=='girl'){R(KC,-6,-44,15,13);R(HA.c,-5,-43,13,11);Tr(KC,-6,-44,-4,-53,0,-44);Tr(KC,3,-44,7,-53,9,-44);Tr(HA.c,-5,-44,-4,-51,-1,-44);Tr(HA.c,4,-44,6,-51,8,-44);R('#ffb3dc',-4,-47,1,2);R('#ffb3dc',5,-47,1,2);R(KC,7,-40,2,2);R(TE,3,-40,3,2);R('#ffb3dc',10,-37,2,1);R('#fff',9,-35,5,1);R('#fff',9,-33,5,1)}
 else {R(KC,-6,-44,15,13);R(HA.c,-5,-43,13,11);Tr(HA.d,-5,-43,-2,-49,1,-43);Tr(HA.d,2,-43,5,-49,7,-43);R(KC,7,-39,7,7);R(HA.c,8,-38,5,5);R(KC,12,-38,1,2);R(TE,3,-40,3,2)}
 {const cw=S.cw||{},ty={goose:-58,mantis:-53,coon:-53,tiger:-51,bear:-47}[fH]||-49,hx=fH=='goose'?5:0;
  if(cw.neck){R('#d02a4a',-4,-34,4,5);R('#d02a4a',4,-34,4,5);R('#ff6a8a',0,-33,4,3)}
  if(cw.face&&fH!='goose'){R('#111',2,-41,10,3);R('#9fe0f0',3,-40,3,1);R('#9fe0f0',8,-40,3,1)}
  if(cw.hat=='top'){R('#111',-5+hx,ty+1,13,2);R('#111',-2+hx,ty-8,8,9);R('#d02a4a',-2+hx,ty-1,8,2)}
  if(cw.hat=='crown'){R('#f2c94c',-5+hx,ty,13,3);for(const o of [-5,-1,3,7])R('#f2c94c',o+hx,ty-4,2,4);R('#d02a4a',0+hx,ty,2,2);R('#5ad1e0',4+hx,ty,2,2)}}
 X.restore();
}
function petCos(x,y,f){const cw=S.cw||{},g=S.g=='girl',w=12,P2=(c,a,b,ww,h)=>{X.fillStyle=c;X.fillRect(x+(f?w-a-ww:a),y+b,ww,h)},nx=g?5:6,hy=g?0:1;
 if(cw.neck){P2('#d02a4a',nx,4,2,2);P2('#d02a4a',nx+3,4,2,2);P2('#ff6a8a',nx+2,4,1,2)}
 if(cw.face)P2('#111',g?7:8,3,5,1);
 if(cw.hat=='top'){P2('#111',7,hy,6,1);P2('#111',8,hy-3,4,3);P2('#d02a4a',8,hy-1,4,1)}
 if(cw.hat=='crown'){P2('#f2c94c',7,hy,5,2);P2('#f2c94c',7,hy-1,1,1);P2('#f2c94c',9,hy-1,1,1);P2('#f2c94c',11,hy-1,1,1)}}
function drawBoss(k,x,y,t,flash,col){
 X.save();if(flash)X.filter='brightness(3)';
 const R=(c,a,b,w,h)=>{X.fillStyle=c;X.fillRect(x+a,y+b,w,h)};
 if(k=='halo'){const fy=Math.round(Math.sin(t*2)*4);X.translate(0,fy);
  for(let i=0;i<8;i++){const an=t*1.5+i*Math.PI/4;R(i%2?'#5ad1e0':'#e0409a',Math.cos(an)*38-3,Math.sin(an)*14-3,6,6)}
  R(KC,-20,-22,40,44);R('#2a1f3a',-18,-20,36,40);R('#e0409a',-12,-14,24,28);R('#ffb3dc',-6,-8,12,16);R(KC,-3,-4,6,8);R('#fff',-1,-3,2,2);
  R('#5ad1e0',-24,-2,4,4);R('#5ad1e0',20,-2,4,4)}
 else if(k=='tboss'){const fy=Math.round(Math.sin(t*2)*3);X.translate(0,fy);R(KC,-26,-44,52,88);R(col||'#888',-24,-42,48,84);R('#00000040',-24,20,48,22);R(KC,-14,-30,28,22);R('#fff',-10,-26,8,12);R('#fff',2,-26,8,12);R(KC,-7,-22,3,6);R(KC,5,-22,3,6);R(KC,-18,6,36,6);for(let i=0;i<5;i++)R('#fff',-16+i*7,7,4,4);R(col||'#888',-34,-10,8,30);R(col||'#888',26,-10,8,30);R(KC,-35,-11,10,2);R(KC,25,-11,10,2)}
 else if(k=='forge'){const g=.6+.4*Math.sin(t*4);R(KC,-22,-66,12,24);R('#4a3a40',-21,-65,10,22);R(KC,10,-66,12,24);R('#4a3a40',11,-65,10,22);R(KC,-32,-46,64,92);R('#4a3a40',-30,-44,60,88);R('#2a2024',-30,30,60,14);R(KC,-18,-32,36,34);X.globalAlpha=g;R('#ff8a20',-16,-30,32,30);R('#ffd040',-10,-24,20,18);X.globalAlpha=1;R('#ff3b3b',-14,10,6,6);R('#ff3b3b',8,10,6,6)}
 else{const j=Math.round(Math.sin(t*20))*(Math.sin(t*1.3)>.6?1:0);X.translate(j,0);
  R(KC,-27,-46,54,92);R('#c4553a',-25,-44,50,88);R('#8f3422',-25,36,50,8);R(KC,-21,-38,30,52);R('#9fe0f0',-19,-36,26,48);
  const cans=['#f2d16b','#5ad1e0','#7cc354','#e0409a'];for(let r=0;r<4;r++)for(let c=0;c<4;c++)R(cans[(r+c)%4],-17+c*6,-33+r*12,4,8);
  R(KC,12,-34,9,22);R('#ff3b3b',14,-30,2,3);R('#ff3b3b',18,-30,2,3);R('#ff3b3b',13,-22,7,2);R(KC,-17,22,26,8);R('#fff',-12,-44,24,4)}
 X.restore();
}

function mechImg(eq,sc,w,h){const c=document.createElement('canvas');c.width=w;c.height=h;const old=X;X=c.getContext('2d');X.imageSmoothingEnabled=false;try{drawMech(w/2-2,h-3,eq,sc,0)}finally{X=old}return c.toDataURL()}
const pic=(eq,sc,w,h,st)=>`<img src="${mechImg(eq,sc,w,h)}" width="${w}" height="${h}" alt="" style="image-rendering:pixelated;flex:none;${st||''}">`;
/* ---------- state ---------- */
let mode='title',held=null,dlgQ=[],dlgCb=null,B=null,last=0,tm=0,steps=0;
const P={x:6,y:6,fx:6,fy:6,mv:0,flip:0};
const K={x:6,y:6,fx:6,fy:6};
const D={u:[0,-1],d:[0,1],l:[-1,0],r:[1,0]};
const msgEl=$('#msg'),dlgEl=$('#dlg'),panel=$('#panel');
let msgT=0;
const kn=()=>S.g=='girl'?'Mochi':'Kip',K2=t=>String(t).replace(/\bKIP\b/g,kn().toUpperCase()).replace(/\bKip\b/g,kn());
let logB=null;
function addLog(t){const l=document.getElementById('log');if(!l||!B)return;if(logB!==B){logB=B;const d=document.createElement('div');d.className='sep';d.textContent='Battle: '+(B.npc?B.npc.name:B.boss?EN[B.boss].n:B.es.map(e=>e.n).join(', '));l.appendChild(d)}
 const d=document.createElement('div');d.textContent=K2(t);l.appendChild(d);while(l.childElementCount>80)l.removeChild(l.firstChild);l.scrollTop=l.scrollHeight}
const msg=s=>{if(mode=='battle'&&B)addLog(s);msgEl.textContent=K2(s);msgEl.style.display='block';msgT=Math.max(2.2,s.length/22)/(SET.fast?1.6:1)};
function dialog(lines,cb){if(mode=='battle'&&B)lines.forEach(addLog);dlgQ=lines.slice();dlgCb=cb||null;held=null;nextDlg()}
function nextDlg(){if(!dlgQ.length){dlgEl.style.display='none';const c=dlgCb;dlgCb=null;if(c)c();return}dlgEl.textContent=K2(dlgQ.shift());dlgEl.style.display='block'}
const dlgOpen=()=>dlgEl.style.display=='block';
const panelOpen=()=>panel.style.display=='block';
function showPanel(h){panel.innerHTML=K2(h);panel.style.display='block';panel.scrollTop=0;held=null}
function closePanel(){panel.style.display='none'}
function hud(){const z=ZN[tile(P.x,P.y)];$('#h1').textContent=`Lv ${S.lv} · XP ${S.xp}/${need(S.lv)}`;{const st=stats();$('#h2').textContent=`HP ${curHp()}/${st.hp} · EN ${curEn()}/${st.en} · Kit ${kit().c}/${kit().m} · $${S.cash}`}$('#h3').textContent=z?z.n:(S.floor?'Floor '+S.floor+' hub':(P.y<16&&P.x<22?'Home block':'Streets'))}
function ctl(b){$('#kbh').hidden=!!b;$('#pad').style.display=b?'none':'flex';$('#cmd').style.display=b?'block':'none';$('#hud').style.display=b?'none':'flex';$('#stbtn').style.display=b?'none':'block'}

function icon(g){const rows=g=='girl'?SPR.heroG:SPR.hero,pal=g=='girl'?HPALG:HPAL,c=document.createElement('canvas');c.width=12*4;c.height=14*4;const x=c.getContext('2d');
 rows.forEach((r,j)=>{for(let i=0;i<r.length;i++){if(r[i]=='.')continue;x.fillStyle=pal[r[i]];x.fillRect(i*4,j*4,4,4)}});return c.toDataURL()}
/* ---------- menus ---------- */
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function pdesc(sl,k){const p=PARTS[sl][k],s=Object.entries(pst(k,sl)).map(([a,b])=>lab2(a)+(b>0?'+':'')+b).join(' ');let x='';
 if(p.t)x=p.t.heal?` · Tech: ${p.t.n} (${p.t.e} EN, heal ${p.t.heal*100}%)`:` · Tech: ${p.t.n} (${p.t.e} EN, ${p.t.hits?p.t.hits+'×'+p.t.m:p.t.m}×${p.t.all?' all foes':''}${p.t.pierce?', never misses':''}${p.t.stun?', stuns':''}${p.t.ph?', physical':''})`;
 if(p.k)x=` · Skill: ${p.k.n} (${p.k.hits?p.k.hits+'×':''}${p.k.m}×${p.k.all?' all foes':''}${p.k.stun?', stuns':''}${p.k.pierce?', never misses':''}${p.k.sp?', special':''}${p.k.wild?', wildly random':''}, ${p.k.cd}-turn cooldown)`;
 if(p.pas)x+=` · Passive: ${Math.round(p.pas.shrug*100)}% chance to shrug off a hit`;return s+x}
function sdiff(sl,k){const cur=pst(S.eq[sl],sl),nw=pst(k,sl),ks=new Set([...Object.keys(cur),...Object.keys(nw)]);const o=[];for(const q of ks){const d=(nw[q]||0)-(cur[q]||0);if(d)o.push(`<span style="color:${d>0?'#7be08a':'#ff8a8a'}">${lab2(q)} ${d>0?'+':''}${d}</span>`)}return o.length?'vs equipped: '+o.join(' '):'same stats as equipped'}
const sline=()=>{const s=stats();return `HP ${s.hp} · ATK ${s.atk} · SP.ATK ${s.sa} · DEF ${s.def} · SP.DEF ${s.sd} · SPD ${s.spd} · EN ${s.en}${S.f.oc?' · OVERCLOCKED':''}`};
function pickLook(){panel.style.background='';showPanel(`<h3>Who's the pilot?</h3><p class="sub">Boy gets Kip the robot dog, girl gets Mochi the robot cat. You can change it any time at home.</p><div style="display:flex;gap:10px"><button class="pb" data-a="pick" data-k="boy" style="flex:1;display:flex;flex-direction:column;align-items:center;gap:6px;padding:12px"><img src="${icon('boy')}" width="48" height="56" style="image-rendering:pixelated" alt="">Boy</button><button class="pb" data-a="pick" data-k="girl" style="flex:1;display:flex;flex-direction:column;align-items:center;gap:6px;padding:12px"><img src="${icon('girl')}" width="48" height="56" style="image-rendering:pixelated" alt="">Girl</button></div>`)}
let nameCtx={g:'boy',fresh:1};
function nameScreen(fresh,g){nameCtx={g,fresh};showPanel(`<h3>${fresh?"What's your name?":'Change name'}</h3><p class="sub">Kip and everyone in Harbour City will call you this. Up to 12 letters.</p><input id="nm" maxlength="12" value="${fresh?'':esc(S.name||'')}" placeholder="Pilot" autocomplete="off" autocapitalize="words" spellcheck="false" style="width:100%;font:inherit;font-size:20px;padding:10px 12px;border-radius:6px;border:2px solid #fff;background:#0d0c14;color:#fff;margin:0 0 10px"><button class="pb mb" data-a="name">${fresh?'Start game':'Save name'}</button>${fresh?'':'<button class="pb mb alt" data-a="home">Cancel</button>'}`);
 const i=document.getElementById('nm');i.addEventListener('keydown',e=>{if(e.key=='Enter'){e.preventDefault();document.querySelector('[data-a=name]').click()}});setTimeout(()=>{try{i.focus()}catch(e){}},50)}
function home(){showPanel(`<h3>Home dock</h3><p class="sub">${esc(nm())} · Lv ${S.lv} · $${S.cash}<br>${sline()}</p>
 <button class="pb mb" data-a="equip">Equip parts</button><button class="pb mb" data-a="rest">Rest (free): full HP, EN and Kit</button><button class="pb mb" data-a="talk">Talk to Kip</button><button class="pb mb" data-a="look">Change look: ${S.g=='girl'?'Girl':'Boy'}</button><button class="pb mb" data-a="rename">Change name: ${esc(nm())}</button><button class="pb mb" data-a="save">Save game</button><button class="pb mb alt" data-a="close">Leave</button>`)}
const sellPrice=(sl,k)=>{const p=PARTS[sl][k];if(!p||k=='dog'||k=='over')return 0;if(p.drop)return Math.round(SP[sl]*TP[p.tier-1]*.5*1.35/10)*10;if(p.tr)return Math.round(p.p*.5/10)*10;return p.p>0?Math.round(p.p*.4/10)*10:0};
const protoUp=(sl,k)=>{const p=PARTS[sl][k];return p&&p.drop&&p.tier<4?{k:p.fam+(p.tier+1)+'x',c:Math.round(SP[sl]*TP[p.tier]*1.2/10)*10}:null};
function equip(){let h=`<h3>Equip parts</h3><div style="display:flex;gap:12px;align-items:center;margin-bottom:6px">${pic(S.eq,1.6,100,100)}<p class="sub" style="margin:0">${sline()}${setTxt()?'<br><span style="color:#ffe066">Set bonus: '+setTxt()+'</span>':''}<br>Swap freely, lots of these are sidegrades.</p></div>`;
 for(const sl of SLOTS){h+=`<p class="sub" style="margin:10px 0 2px;opacity:1"><b>${SN[sl]}</b></p>`;
  for(const k of S.own[sl]){const on=S.eq[sl]==k;h+=`<div class="row">${pic({...S.eq,[sl]:k},1,62,66)}<div style="flex:1"><b>${PARTS[sl][k].r?'★ ':''}${ANI[k].n} ${SN[sl]}</b><small>${pdesc(sl,k)}${setName(k)?'<br>Set: '+setName(k):''}${on?'':'<br>'+sdiff(sl,k)}</small></div><div style="display:flex;flex-direction:column;gap:5px"><button class="pb${on?' alt':''}" data-a="eq" data-s="${sl}" data-k="${k}" ${on?'disabled':''}>${on?'On':'Equip'}</button>${(()=>{const up=protoUp(sl,k),sp=sellPrice(sl,k);let x='';if(up)x+=`<button class="pb" data-a="pup" data-s="${sl}" data-k="${k}" ${S.cash<up.c||S.own[sl].includes(up.k)?'disabled':''}>Upgrade $${up.c}</button>`;if(sp&&!on)x+=`<button class="pb alt" data-a="sellc" data-s="${sl}" data-k="${k}">Sell $${sp}</button>`;return x})()}</div></div>`}}
 showPanel(h+`<button class="pb mb alt" data-a="${shopMode?'shop':'home'}" style="margin-top:10px">Back</button>`)}
let shopMode=0;
function shop(){shopMode=1;showPanel(`<h3>Rustbucket Parts</h3><p class="sub">"Animal frames, fair prices, no refunds, ${esc(nm())}." · You have $${S.cash}<br>${sline()}</p>
 <button class="pb mb" data-a="buyl">Buy parts</button><button class="pb mb" data-a="equip">Equip parts</button><button class="pb mb" data-a="itemshop">Item shop</button><button class="pb mb" data-a="trainm">Pilot training</button><button class="pb mb" data-a="ward">Kip's wardrobe</button><button class="pb mb alt" data-a="close">Leave</button>`)}
let liftSel=1;
function lift(){const b=S.best||1;liftSel=Math.max(1,Math.min(b,liftSel));showPanel(`<h3>Spire lift</h3><p class="sub">Pick any floor you have reached (best: ${b}). Floors you already beat keep their boss down, so lower floors are good for grinding.</p><p style="text-align:center;font-size:30px;margin:8px 0">Floor ${liftSel}</p><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:6px;margin-bottom:8px"><button class="pb alt" data-a="lfl" data-k="-10">-10</button><button class="pb alt" data-a="lfl" data-k="-1">-1</button><button class="pb alt" data-a="lfl" data-k="1">+1</button><button class="pb alt" data-a="lfl" data-k="10">+10</button></div><button class="pb mb" data-a="lgo">Go to floor ${liftSel}</button><button class="pb mb alt" data-a="lfl" data-k="-999">Lowest floor</button><button class="pb mb alt" data-a="lfl" data-k="999">Highest floor (${b})</button><button class="pb mb alt" data-a="close">Cancel</button>`)}
function itemShop(note){let h=`<h3>Item shop</h3><p class="sub">${note?esc(note)+' · ':''}You have $${S.cash}<br>HP and EN carry over between fights, so stock up. Bots also drop items.</p>`;
 for(const k in ITEMS){const it=ITEMS[k],own=inv()[k]||0;if(S.lv<it.lv){h+=`<div class="row"><div><b>${it.n}</b><small>Unlocks at Lv ${it.lv}</small></div></div>`;continue}
  h+=`<div class="row"><div><b>${it.n} · $${it.p}</b><small>${it.d}<br>You have ${own}</small></div><div style="display:flex;gap:6px"><button class="pb" data-a="ibuy" data-k="${k}" data-q="1" ${S.cash<it.p||own>=99?'disabled':''}>Buy</button><button class="pb" data-a="ibuy" data-k="${k}" data-q="5" ${S.cash<it.p*5||own+5>99?'disabled':''}>x5</button></div></div>`}
 showPanel(h+`<button class="pb mb alt" data-a="shop" style="margin-top:10px">Back</button>`)}
function useMap(k){const it=ITEMS[k],st=stats();if(!it||!(inv()[k]>0))return;
 if(it.t=='hp'){if(curHp()>=st.hp)return;S.hp=Math.min(st.hp,curHp()+it.v)}
 else if(it.t=='en'){if(curEn()>=st.en)return;S.en=Math.min(st.en,curEn()+it.v)}
 else if(it.t=='tent'){if(curHp()>=st.hp&&curEn()>=st.en)return;S.hp=null;S.en=null}
 else return;
 inv()[k]--;save();hud();status()}
function wardrobe(note){const cw=S.cw||{};let h=`<h3>Kip's wardrobe</h3><p class="sub">${note?esc(note)+' · ':''}You have $${S.cash}<br>Posh outfits for your robot pet. Purely for style, and very expensive.</p><div style="text-align:center">${pic(S.eq,1.6,100,100,'display:inline-block')}</div>`;
 for(const k in COS){const c=COS[k],own=(S.co||[]).includes(k),on=cw[c.sl]==k;
  h+=`<div class="row"><div><b>${c.n}${own?'':' · $'+c.p}</b><small>${c.sl=='neck'?'Neck':c.sl=='hat'?'Hat':'Face'} slot</small></div>${own?`<button class="pb${on?' alt':''}" data-a="cwear" data-k="${k}">${on?'Take off':'Wear'}</button>`:`<button class="pb" data-a="cbuy" data-k="${k}" ${S.cash<c.p?'disabled':''}>Buy</button>`}</div>`}
 showPanel(h+`<button class="pb mb alt" data-a="shop" style="margin-top:10px">Back</button>`)}
function trainMenu(){let h=`<h3>Training Bay</h3><p class="sub">Coach Rusty: "Pilot skills go with you into any frame!" · You have $${S.cash}</p>`;
 for(const sk of SK){const p=trP(sk.k),cap=trCap(sk),lock=S.lv<sk.lv,max=!lock&&p>=cap,cost=trCost(sk);
  h+=`<div class="row"><div><b>${sk.n}: ${p}${lock?'':'/'+cap} pts</b><small>${sk.g} · ${sk.fx} · $${cost}${lock?'<br>Unlocks at Lv '+sk.lv:max?'<br>Maxed for your level. Level up to train more.':''}</small></div><button class="pb" data-a="train" data-k="${sk.k}" ${lock||max||S.cash<cost?'disabled':''}>${lock?'Lv '+sk.lv:max?'Max':'Train'}</button></div>`}
 showPanel(h+`<button class="pb mb alt" data-a="shop" style="margin-top:10px">Back</button>`)}
const canUp=()=>{for(const t in TREES)for(const sl of SLOTS){let top=0;for(let i=4;i>=1;i--)if(S.own[sl].includes(t+i)){top=i;break}if(top<4){const p=PARTS[sl][t+(top+1)];if(p&&S.cash>=p.p)return 1}}return 0};
