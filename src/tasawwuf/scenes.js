const W=1080,H=1920,PI=Math.PI,TAU=PI*2,G='#f3c969',cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ss=(a,b,x)=>{x=cl((x-a)/(b-a));return x*x*(3-2*x)},lp=(a,b,t)=>a+(b-a)*t,R=i=>{const x=Math.sin(i*127.1+11.7)*43758.5453;return x-Math.floor(x)},spring=x=>x<=0?0:1-Math.exp(-6*x)*Math.cos(9*x);
let c;
const gr=(y0,y1,...s)=>{const g=c.createLinearGradient(0,y0,0,y1);s.forEach((k,i)=>g.addColorStop(i/(s.length-1),k));return g};
const bg=(...s)=>{c.fillStyle=gr(0,H,...s);c.fillRect(-200,-200,W+400,H+400)};
function glow(x,y,r,col,a=1){c.save();c.globalCompositeOperation='lighter';const g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,`rgba(${col},${a})`);g.addColorStop(.35,`rgba(${col},${a*.38})`);g.addColorStop(.7,`rgba(${col},${a*.09})`);g.addColorStop(1,`rgba(${col},0)`);c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r);c.restore()}
const el=(x,y,a,b,f,r=0)=>{c.beginPath();c.ellipse(x,y,Math.abs(a),Math.abs(b),r,0,TAU);if(f){c.fillStyle=f;c.fill()}};
const P=(d,f,s,w)=>{const p=new Path2D(d);if(f){c.fillStyle=f;c.fill(p)}if(s){c.strokeStyle=s;c.lineWidth=w||3;c.stroke(p)}};
const at=(x,y,s,f,r=0)=>{c.save();c.translate(x,y);c.rotate(r);if(Array.isArray(s))c.scale(...s);else c.scale(s,s);f();c.restore()};
const al=(a,f)=>{c.save();c.globalAlpha*=cl(a);f();c.restore()};
function stars(t,n=90,yM=1100){for(let i=0;i<n;i++){const a=.25+.6*Math.abs(Math.sin(t*(.4+R(i))+i));el(R(i+1)*W,R(i+300)*yM,1.2+2.2*R(i+7),1.2+2.2*R(i+7),`rgba(255,246,220,${a*(1-R(i+300)*.6)})`)}}
function dust(t,n=40,col='255,214,130',y0=500,y1=1700){for(let i=0;i<n;i++){const sp=20+40*R(i+5),y=y1-((t*sp+R(i)*(y1-y0))%(y1-y0)),x=R(i+40)*W+Math.sin(t*.6+i)*30,k=(y-y0)/(y1-y0),a=Math.sin(k*PI)*(.4+.5*R(i+3)),r=2+4*R(i+9);glow(x,y,r*5,col,a*.5);el(x,y,r*.6,r*.6,`rgba(255,240,205,${a})`)}}
function rays(x,y,t,a=.12,n=14,len=1700,col='255,222,150'){c.save();c.globalCompositeOperation='lighter';c.translate(x,y);for(let i=0;i<n;i++){const an=i/n*TAU+t*.05,w=.05+.05*R(i),g=c.createRadialGradient(0,0,20,0,0,len);g.addColorStop(0,`rgba(${col},${a*(.6+.4*Math.sin(t+i))})`);g.addColorStop(1,`rgba(${col},0)`);c.fillStyle=g;c.beginPath();c.moveTo(0,0);c.arc(0,0,len,an-w,an+w);c.fill()}c.restore()}
function rosette(r,p=1,col=G,w=3,n=16){c.strokeStyle=col;c.lineWidth=w;c.lineJoin='round';
 for(const[k,rr]of[[6,1],[5,.8],[7,1]]){const L=2*rr*r*Math.sin(PI*k/n);for(let i=0;i<n;i++){const q=cl(p*2.2-i/n);if(!q)continue;const a=i/n*TAU,b=(i+k)/n*TAU;c.beginPath();c.moveTo(Math.cos(a)*rr*r,Math.sin(a)*rr*r);c.lineTo(lp(Math.cos(a),Math.cos(b),q)*rr*r,lp(Math.sin(a),Math.sin(b),q)*rr*r);c.stroke()}}
 c.beginPath();c.arc(0,0,r*1.05,-PI/2,-PI/2+TAU*cl(p));c.stroke();c.beginPath();c.arc(0,0,r*1.1,-PI/2,-PI/2-TAU*cl(p),true);c.stroke()}
const archD=(w,h)=>`M${-w/2},0 L${-w/2},${-h*.58} C${-w/2},${-h*.8} ${-w*.22},${-h*.88} 0,${-h} C${w*.22},${-h*.88} ${w/2},${-h*.8} ${w/2},${-h*.58} L${w/2},0 Z`;
function txt(s,x,y,size,col=G,font='Amiri',w=700){c.font=`${w} ${size}px ${font}`;c.textAlign='center';c.direction='rtl';c.fillStyle=col;c.fillText(s,x,y)}
function lantern(x,y,s,t,len=600){const a=Math.sin(t*1.1+x)*.035;at(x,y-len,1,()=>{c.strokeStyle='#8a6a3a';c.lineWidth=3;c.beginPath();c.moveTo(0,0);c.lineTo(0,len);c.stroke();at(0,len,s,()=>{glow(0,50,260,'255,180,80',.5+.05*Math.sin(t*7));P('M-10,0 L10,0 L34,26 L-34,26Z','#b98a3e');P('M-34,26 L34,26 L26,92 L-26,92Z','#ffd98a');P('M-34,26 L-26,92 M-12,26 L-9,92 M12,26 L9,92 M34,26 L26,92',0,'#8c6428',4);P('M-28,92 L28,92 L10,112 L-10,112Z','#b98a3e')})},a)}
// ---------- figures (faceless). origin at feet, ~400 tall
function head(x,y,o){const sk=o.skin||'#d9a27a';if(o.back){el(x,y,31,36,'#2b1d1a')}else{el(x,y,31,37,sk);if(o.beard){P(`M${x-31},${y+2} C${x-33},${y+38} ${x-14},${y+(o.long?78:54)} ${x},${y+(o.long?82:56)} C${x+14},${y+(o.long?78:54)} ${x+33},${y+38} ${x+31},${y+2} C${x+20},${y+20} ${x-20},${y+20} ${x-31},${y+2}Z`,o.beard)}}
 if(o.hat=='sikke')P(`M${x-32},${y-10} L${x-25},${y-84} Q${x},${y-98} ${x+25},${y-84} L${x+32},${y-10} Q${x},${y+2} ${x-32},${y-10}Z`,'#b98f5e'),P(`M${x+6},${y-92} L${x+25},${y-84} L${x+32},${y-10} L${x+12},${y-5}Z`,'rgba(60,30,10,.25)');
 else if(o.hat=='turban'){const q=o.tc||'#f2ead8';P(`M${x-24},${y-34} Q${x},${y-72} ${x+24},${y-34}Z`,o.tcap||'#9c2f2f');el(x,y-24,43,20,q);P(`M${x-42},${y-22} Q${x-6},${y-46} ${x+38},${y-32} M${x-38},${y-14} Q${x+6},${y-34} ${x+42},${y-22}`,0,'rgba(70,50,40,.28)',4)}
 else if(o.hat=='cap')P(`M${x-32},${y-8} C${x-32},${y-46} ${x+32},${y-46} ${x+32},${y-8} Q${x},${y-18} ${x-32},${y-8}Z`,'#f3efe6')}
function limb(pts,w,col,hand='#d9a27a'){c.lineCap='round';c.lineJoin='round';c.strokeStyle=col;c.lineWidth=w;c.beginPath();c.moveTo(...pts[0]);if(pts.length==3)c.quadraticCurveTo(...pts[1],...pts[2]);else c.lineTo(...pts[1]);c.stroke();const e=pts[pts.length-1],f=pts[pts.length-2],d=Math.hypot(e[0]-f[0],e[1]-f[1])||1;if(hand)el(e[0]+(e[0]-f[0])/d*w*.55,e[1]+(e[1]-f[1])/d*w*.55,w*.42,w*.42,hand)}
function dervish(th,t,tone='#f6f0e4',sh='#cdbfae'){ // whirl: phase th
 el(0,6,205,26,'rgba(10,4,20,.35)');
 const N=22,rx=205+8*Math.sin(t*2),hem=-78;
 // feet
 el(-12,-6,20,9,'#3a2620');el(18,-2,20,9,'#3a2620');P('M-16,-90 L-18,-10 L-4,-10 L-2,-90Z M6,-90 L10,-6 L24,-6 L22,-90Z',sh);
 // back inside
 el(0,hem,rx,44,'#a3937f');
 const pt=i=>{const a=i/N*PI*1;return a};
 let d=`M-34,-238 C-52,-170 ${-rx*.7},-120 ${-rx},${hem}`;for(let i=0;i<=40;i++){const a=PI-i/40*PI;const wv=Math.sin(a*9+th*3)*9;d+=` L${Math.cos(a)*rx},${hem+Math.sin(a)*44+wv*Math.sin(a)}`}d+=` C${rx*.7},-120 52,-170 34,-238Z`;
 const g=c.createLinearGradient(-rx,0,rx,0);g.addColorStop(0,sh);g.addColorStop(.35,tone);g.addColorStop(.62,tone);g.addColorStop(1,sh);P(d,g);
 c.lineCap='round';for(let i=0;i<12;i++){let a=((i/12*PI*2+th)%TAU+TAU)%TAU;if(a>PI)continue;const x=Math.cos(a)*rx,y=hem+Math.sin(a)*44;c.strokeStyle='rgba(120,95,85,.38)';c.lineWidth=3+5*Math.sin(a);c.beginPath();c.moveTo(Math.cos(a)*30,-225);c.quadraticCurveTo(Math.cos(a)*62,-150,x*.97,y-3);c.stroke()}
 P('M-44,-352 Q0,-372 44,-352 L36,-232 Q0,-222 -36,-232Z',tone);P('M10,-360 L44,-352 L36,-232 L16,-228Z','rgba(110,80,80,.18)');P('M-37,-246 Q0,-234 37,-246 L36,-228 Q0,-216 -36,-228Z','#5b3a2e');
 const k=.72+.28*Math.cos(th*1);limb([[36*k+4,-338],[118*k,-350],[128*k,-452]],27,tone);limb([[-36*k-4,-338],[-120*k,-352],[-168*k,-296]],27,sh);
 at(0,-402,1,()=>head(0,0,{hat:'sikke',beard:'#4a332a'}),.14)}
function stander(o){const r=o.robe||'#2c3350';P('M-46,-300 Q0,-326 46,-300 L74,0 L-74,0Z',r);P('M8,-314 Q30,-312 46,-300 L74,0 L26,0Z','rgba(0,0,0,.2)');
 if(o.up){limb([[-40,-285],[-74,-340],[-52,-420-o.up*20]],26,r);limb([[40,-285],[74,-340],[52,-420-o.up*20]],26,r)}head(0,-348,o)}
function seated(o){const r=o.robe||'#e9e2d2',b=o.lean||0;el(0,4,128,22,'rgba(10,4,20,.35)');P('M-122,-14 C-130,-60 -60,-84 0,-84 C60,-84 130,-60 122,-14 C90,10 -90,10 -122,-14Z',r);P('M-122,-14 C-90,10 90,10 122,-14 C70,-26 40,-10 0,-8 C-40,-10 -70,-26 -122,-14Z','rgba(0,0,0,.16)');
 c.save();c.translate(0,-40);c.rotate(b);c.translate(0,40);P('M-56,-196 Q0,-222 56,-196 L72,-40 Q0,-20 -72,-40Z',r);P('M12,-210 Q40,-206 56,-196 L72,-40 L30,-32Z','rgba(0,0,0,.14)');
 if(!o.back){if(o.dua){limb([[-50,-180],[-82,-110],[-26,-150]],24,r);limb([[50,-180],[82,-110],[26,-150]],24,r)}else{limb([[-52,-180],[-84,-90],[-34,-62]],26,r);limb([[52,-180],[84,-90],[34,-62]],26,r)}
  if(o.vest)P('M-56,-196 Q-30,-212 -18,-212 L-26,-34 L-70,-42Z M56,-196 Q30,-212 18,-212 L26,-34 L70,-42Z',o.vest);
  if(o.beads){for(let i=0;i<=18;i++){const a=i/18*PI;el(Math.cos(a)*30,-190+Math.sin(a)*86,5,5,o.beads)}}}
 head(0,-246,o);c.restore()}
// ---------- buildings
function skyline(y,col,s=1){at(0,y,1,()=>{for(let i=-1;i<9;i++){const x=i*150+R(i+3)*40,h=60+R(i+9)*110;c.fillStyle=col;c.fillRect(x,-h,200,h+400);if(i%3==0)P(`M${x+20},${-h} C${x+10},${-h-80} ${x+70},${-h-90} ${x+80},${-h-130} C${x+90},${-h-90} ${x+150},${-h-80} ${x+140},${-h}Z`,col);if(i%3==1)P(`M${x+60},${-h} L${x+60},${-h-210} L${x+50},${-h-210} L${x+50},${-h-226} L${x+64},${-h-226} L${x+78},${-h-300} L${x+92},${-h-226} L${x+106},${-h-226} L${x+106},${-h-210} L${x+96},${-h-210} L${x+96},${-h}Z`,col)}})}
const S={};
// icons in medallions for title
function medal(x,y,s,t,k){at(x,y,s,()=>{glow(0,-150,330,'243,201,105',.28);const p=new Path2D(archD(270,340));c.save();c.clip(p);c.fillStyle=gr(-340,0,...[['#1d2a66','#5b3f7e'],['#0f3a3a','#2f6b55'],['#4a2a3c','#a5633f'],['#2a1a3c','#5b2f4a']][k]);c.fillRect(-150,-350,300,360);
 if(k==0)at(0,-22,.54,()=>dervish(t*4,t));if(k==1){glow(0,-130,200,'120,255,180',.4);shrineB(.36)}
 if(k==2){at(-72,-60,.5,()=>seated({robe:'#d8cdb8',hat:'cap'}));at(72,-60,.5,()=>seated({robe:'#d8cdb8',hat:'cap'}));at(0,-24,.72,()=>seated({robe:'#efe7d6',vest:'#2f6b4c',hat:'turban',tc:'#3f8a5e',beard:'#e8e2d8',long:1}))}
 if(k==3){at(0,-130,1,()=>{c.rotate(t*.4);rosette(92,1,'#f3c969',2,12)});glow(0,-130,120,'243,201,105',.5);txt('ﻩ',0,-108,60)}
 c.restore();c.lineWidth=9;c.strokeStyle='#e3b65a';c.stroke(p);c.lineWidth=2;c.strokeStyle='#fff0c4';c.stroke(p)})}
function shrineB(s){at(0,0,s,()=>{const w='#d9c39a',w2='#b89a6c';
 P('M-300,0 L-300,-360 L300,-360 L300,0Z',w);P('M120,-360 L300,-360 L300,0 L120,0Z','rgba(80,40,30,.2)');P('M-324,-360 L324,-360 L324,-396 L-324,-396Z',w2);for(let i=-7;i<=7;i++)P(`M${i*43-15},-396 L${i*43-15},-420 L${i*43},-436 L${i*43+15},-420 L${i*43+15},-396Z`,w);
 P('M-150,-420 L150,-420 L150,-480 L-150,-480Z',w2);for(let i=-3;i<=3;i++)at(i*42,-424,1,()=>P(archD(24,48),'#ffd98a'));
 P('M-164,-480 C-210,-640 -70,-700 0,-800 C70,-700 210,-640 164,-480Z','#2f8a5f');P('M30,-760 C90,-690 210,-640 164,-480 L80,-480 C120,-620 60,-690 30,-760Z','rgba(0,30,30,.28)');P('M-120,-500 C-150,-620 -60,-690 -14,-760',0,'rgba(190,255,210,.35)',9);
 P('M-4,-800 L4,-800 L4,-850 L-4,-850Z',G);el(0,-878,24,24,G);el(9,-884,20,20,'#1c4f5c');
 for(const x of[-208,208])at(x,-70,1,()=>{P(archD(104,230),'#3b2b3a');P(archD(80,205),'#79d6a0');for(let i=-3;i<=3;i++)P(`M${i*13},0 L${i*13},-200`,0,'#3b2b3a',3);for(let i=1;i<9;i++)P(`M-42,${-i*24} L42,${-i*24}`,0,'#3b2b3a',3)});
 P(archD(210,330),'#7a5a3a');at(0,0,1,()=>P(archD(172,300),gr(-300,0,'#eafff0','#6fd39a')));});}
S.title=(t,d,g)=>{bg('#070a24','#161a4e','#3a2358','#1a1030');stars(t,110,1700);const h=CH[1].t0-g,ph=ss(h-.1,h+1,t),m=CH[2].t0-g;
 rays(540,900,t,.10*ph);glow(540,900,760,'243,190,95',.42*ph);
 at(540,900,1+t*.012,()=>{al(.30+.25*ph,()=>rosette(430,ss(0,3,t),'#e3b65a',2.5))},t*.05);
 const up=ss(m,m+.8,t),k=spring((t-h)*1.1);if(ph>0)al(ph,()=>at(540,930-0*up,(.8+.2*k)*(1-.22*up),()=>{glow(0,-40,420,'255,200,100',.45);c.shadowColor='rgba(0,0,0,.6)';c.shadowBlur=30;txt('الصوفية',0,30,250,gr(-160,80,'#fff3cf','#f3c969','#c88a34'),'"Aref Ruqaa"');c.shadowBlur=0}));
 [[250,760],[830,760],[250,1400],[830,1400]].forEach(([x,y],i)=>{const q=spring((t-m-.15-i*.28)*1.2);if(q>0.01){const e=cl(q,0,1);medal(lp(540,x,e),lp(1000,y+Math.sin(t*1.5+i*2)*10,e),q*.98,t,i)}});dust(t,30)};
S.dervish=(t)=>{bg('#0a1036','#26276a','#6a3f7a','#c9785a');stars(t,100,900);
 glow(540,850,720,'255,205,140',.6);el(540,850,250,250,'#fbe7bd');el(470,790,46,40,'rgba(214,180,130,.35)');el(620,900,64,54,'rgba(214,180,130,.3)');el(560,740,26,22,'rgba(214,180,130,.3)');
 skyline(1190,'#2a1c4c');c.fillStyle=gr(1180,1920,'#51315f','#1d1233');c.fillRect(-100,1180,W+200,900);
 at(540,1330,[1,.34],()=>{c.rotate(t*.12);al(.55,()=>rosette(520,ss(0,2,t+.6),'#f3c969',4))});
 const o=t*.28,L=[];for(let i=0;i<4;i++){const a=o+i/4*TAU;L.push([540+Math.cos(a)*350,1310+Math.sin(a)*95,.52+.13*Math.sin(a),i])}L.push([540,1360,1.12,9]);L.sort((a,b)=>a[1]-b[1]);
 for(const[x,y,s,i]of L)at(x,y,s,()=>{if(i==9)glow(0,-240,430,'255,230,180',.3);dervish(t*4.2+i,t+i,i==9?'#fbf6ea':'#e6d8d2',i==9?'#d5c4b2':'#a88fa0')});
 // light spiral
 for(let i=0;i<70;i++){const k=(i/70+t*.09)%1,a=k*14+t*1.2,r=260*(1-k*.6);const x=540+Math.cos(a)*r,y=1290-k*950;glow(x,y,16,'255,220,150',Math.sin(k*PI)*.8)}};
S.shrine=(t)=>{bg('#071b2a','#0f3a4a','#1f5a58','#2c4038');stars(t,70,800);glow(540,900,900,'90,230,160',.38);
 const z=1+t*.02;at(540,1300,z*.8,()=>{glow(0,-160,480,'150,255,190',.5);shrineB(1);glow(0,-140,300,'190,255,210',.45+.1*Math.sin(t*2))});
 for(let r=0;r<2;r++){c.strokeStyle='#c9a65a';c.lineWidth=2;c.beginPath();c.moveTo(-20,560+r*60);c.quadraticCurveTo(540,760+r*70,1100,540+r*70);c.stroke();for(let i=1;i<14;i++){const u=i/14,y=(1-u)**2*(560+r*60)+2*u*(1-u)*(760+r*70)+u*u*(540+r*70);el(u*1120-20,y+8,8,11,['#ffd36b','#ff8f6b','#8bf0b5'][i%3]);glow(u*1120-20,y+8,36,'255,200,110',.5)}}
 c.fillStyle=gr(1290,1500,'#3d5f55','#16302f');c.fillRect(-100,1298,W+200,800);const rb=['#1e3140','#33283f','#25403c','#3f3337','#1b2538','#4a3a34'],hs=['cap','turban','','turban'];
 for(let r=0;r<4;r++){const n=9-r,s=.48+r*.17;for(let i=0;i<n;i++){const id=r*20+i,side=(i-(n-1)/2)/(n/2),x=540+side*(660)+(R(id)-.5)*50-side*ss(0,5,t)*55,y=1385+r*122+Math.sin(t*3.2+id*1.7)*9;at(x,y+60,s,()=>stander({robe:rb[(id*5+r)%6],back:1,hat:hs[id%4],tc:['#d9d0bd','#7fae93','#e8e0d0'][id%3],tcap:'#5a2a2a',up:R(id+50)>.42?.5+.5*Math.sin(t*2.6+id):0}))}}
 c.fillStyle=gr(1500,1920,'rgba(6,18,24,0)','rgba(6,18,24,.85)');c.fillRect(-100,1500,W+200,500)};
S.circle=(t)=>{bg('#2a1626','#5a3038','#8a5240','#3a2028');
 for(const x of[130,540,950])at(x,1130,1,()=>{P(archD(360,640),'#3d2230');P(archD(310,600),gr(-600,0,'#1c2358','#5a3f78'))});al(1,()=>{for(let i=0;i<26;i++)el(R(i)*W,560+R(i+9)*330,2,2,'rgba(255,240,200,0)')});
 for(const x of[335,745]){c.fillStyle='#c79a6a';c.fillRect(x-24,700,48,430);c.fillStyle='rgba(60,20,20,.25)';c.fillRect(x+4,700,20,430);P(`M${x-46},700 L${x+46},700 L${x+28},740 L${x-28},740Z`,'#e0b985')}
 c.fillStyle=gr(1120,1920,'#7a3b36','#2a1420');c.fillRect(-100,1120,W+200,900);
 at(540,1320,[1,.36],()=>{el(0,0,500,500,'#8c2f34');c.lineWidth=16;c.strokeStyle='#e3b65a';el(0,0,470,470);c.stroke();al(.65,()=>rosette(420,1,'#e3b65a',5))});
 const pulse=t*1.35;for(let i=0;i<4;i++){const k=((pulse+i)/4)%1;c.save();c.globalCompositeOperation='lighter';c.strokeStyle=`rgba(255,215,130,${(1-k)*.55})`;c.lineWidth=5;c.beginPath();c.ellipse(540,1290,120+k*560,(120+k*560)*.36,0,0,TAU);c.stroke();c.restore()}
 const sw=Math.sin(t*1.35*TAU/2)*.13,L=[];const n=12;for(let i=0;i<n;i++){const a=(i+.5)/n*TAU;L.push([540+Math.cos(a)*420,1330+Math.sin(a)*165,.72+.24*Math.sin(a),i,Math.sin(a)>0.2])}L.push([540,1340,1.2,-1,0]);L.sort((a,b)=>a[1]-b[1]);
 glow(540,1050,620,'255,190,100',.42);
 for(const[x,y,s,i,b]of L)at(x,y,s,()=>i<0?(P('M-150,20 L150,20 L136,-20 L-136,-20Z','#2f6b4c'),at(0,-14,1,()=>seated({robe:'#f4ecdc',vest:'#2f7a55',hat:'turban',tc:'#3f9a68',beard:'#f0ece4',long:1,lean:sw*.35,beads:'#7a4a24'}))):seated({robe:['#efe5d2','#d9cbb4','#c9d3cc','#e2cdb8'][i%4],hat:i%3?'cap':'turban',back:b,lean:sw,beard:i%2?'#3a2620':'#6b5648'}));
 lantern(540,640,1.25,t,700);lantern(215,700,.8,t,700);lantern(865,700,.8,t,700);dust(t,24)};
S.script=(t)=>{bg('#140c1e','#2b1730','#4a2a2c','#1b0f16');for(let i=0;i<9;i++){c.fillStyle=i%2?'#4a2c22':'#54331f';c.fillRect(-100,1290+i*74,W+200,74);c.fillStyle='rgba(0,0,0,.25)';c.fillRect(-100,1290+i*74,W+200,4)}
 glow(910,1010,560,'255,170,80',.6+.05*Math.sin(t*9));
 // rising glyphs behind
 const L='ابجدهوزحطيكلمنسعفصق';for(let i=0;i<34;i++){const k=(R(i)+t*.07*(1+R(i+4)))%1;al(Math.sin(k*PI)*.5,()=>txt(L[i%19],R(i+20)*1000+40,1350-k*830,44+R(i+2)*50,'#e9b75f'))}
 const p=ss(.1,2.7,t);at(500,1040,1,()=>{at(14,18,1,()=>P('M-350,-430 L350,-430 L350,450 L-350,450Z','rgba(0,0,0,.4)'));P('M-350,-430 Q-200,-444 0,-430 Q200,-418 350,-432 Q340,-200 352,0 Q342,240 350,446 Q100,456 -60,444 Q-240,438 -350,450 Q-340,200 -354,0 Q-342,-220 -350,-430Z','#e6cf9f');glow(0,0,520,'255,210,130',.18);
  c.strokeStyle='#8a4a2a';c.lineWidth=5;c.strokeRect(-318,-398,636,812);c.lineWidth=2;c.strokeRect(-306,-386,612,788);
  const ink='#5a2a1e',rs=[262,205,140];rs.forEach((r,i)=>{const q=cl(p*3-i);c.strokeStyle=ink;c.lineWidth=5-i;c.beginPath();c.arc(0,-60,r,-PI/2,-PI/2+q*TAU);c.stroke()});
  [[233,16],[172,12]].forEach(([r,n],j)=>{for(let i=0;i<n;i++)if(p*3-j-.15>i/n)at(Math.cos(i/n*TAU-PI/2+.15)*r,-60+Math.sin(i/n*TAU-PI/2+.15)*r,1,()=>txt(L[(i+j*5)%19],0,12,38,j?'#9a3f2a':ink),i/n*TAU+.15)});
  const q8=cl(p*3-2);al(q8,()=>{at(0,-60,1,()=>rosette(134,q8,'rgba(120,60,35,.5)',2,8),t*.15)});
  [['٤','٩','٢'],['٣','٥','٧'],['٨','١','٦']].forEach((r,y)=>r.forEach((n,x)=>{if(p*9>x+y*3){for(const X of[-240,240]){c.strokeStyle=ink;c.lineWidth=2.5;c.strokeRect(X-60+x*40,258+y*40,40,40);txt(n,X-40+x*40,290+y*40,30,ink)}}}));
  for(let i=0;i<4;i++){const q=cl(p*4-i);c.strokeStyle='rgba(90,42,30,.65)';c.lineWidth=4;c.beginPath();for(let x=0;x<220*q;x+=4)c.lineTo(110-x,276+i*34+Math.sin(x*.21+i)*5+Math.sin(x*.07)*4);c.stroke()}
  const w=ss(2.6,3.5,t);al(w,()=>{glow(0,-60,300*w,'255,190,70',.55);c.shadowColor='#ffe9b0';c.shadowBlur=30;txt('وحدة',0,-68,84,'#7a1f16','"Aref Ruqaa"');txt('الوجود',0,8,84,'#7a1f16','"Aref Ruqaa"');c.shadowBlur=0});
  c.save();c.globalCompositeOperation='lighter';al(w*.8,()=>at(0,-60,1,()=>rosette(330+14*Math.sin(t*2),1,'rgba(255,190,80,.55)',3),-t*.2));c.restore();
  const i=Math.min(2,Math.floor(p*3)),q=cl(p*3-i),a=-PI/2+q*TAU,x=Math.cos(a)*rs[i],y=-60+Math.sin(a)*rs[i];
  const aw=ss(2.35,3.3,t);at(x+aw*420,y+aw*380,1,()=>{limb([[430,470],[250,330],[104,-22+14]],96,'#29465a',0);P('M70,-58 L156,18 L128,66 L52,2Z','#e9e0cc');el(58,-22,34,27,'#d9a27a',.7);limb([[44,-34],[22,-24]],15,'#d9a27a','#d9a27a');P('M0,0 L16,-26 C60,-120 110,-210 200,-300 C196,-200 130,-90 30,-18Z','#f7f1e4');P('M0,0 C60,-90 120,-190 200,-300',0,'#b79c74',4)})});
 at(935,1330,1,()=>{el(0,10,90,20,'#2a1712');P('M-60,0 L60,0 L44,26 L-44,26Z','#b98a3e');P('M-30,0 L-30,-230 Q0,-244 30,-230 L30,0Z','#f1e3c2');P('M8,-238 L30,-230 L30,0 L8,0Z','rgba(120,70,40,.2)');const f=Math.sin(t*11)*4;P(`M0,-330 C${26+f},-290 22,-250 0,-240 C-22,-250 ${-26+f},-290 0,-330Z`,'#ffb347');P(`M0,-300 C12,-276 10,-254 0,-248 C-10,-254 -12,-276 0,-300Z`,'#fff4cf')})};
S.doors=(t,d,g)=>{const m=CH.find(k=>k.t0>g+1).t0-g,a=ss(.1,1,t),b=ss(m,m+.9,t);bg('#0a0c26','#191a44','#241838','#0e0a1c');stars(t,60,1500);
 c.fillStyle=gr(1370,1920,'#2d2146','#100a1e');c.fillRect(-100,1370,W+200,700);
 const door=(x,on,f,cols,rgb)=>at(x,1400,1,()=>{const p=new Path2D(archD(420,800));glow(0,-400,620,rgb,.5*on);c.save();c.clip(p);c.fillStyle=gr(-800,0,...cols);c.fillRect(-250,-820,500,830);f();c.fillStyle=`rgba(8,8,26,${.93*(1-on)})`;c.fillRect(-250,-820,500,830);c.restore();c.lineWidth=20;c.strokeStyle='#5a4326';c.stroke(p);c.lineWidth=12;c.strokeStyle=on>.3?`rgb(${rgb})`:'#8a6a3a';c.stroke(p);
   al(on*.5,()=>{const gg=c.createLinearGradient(0,0,0,330);gg.addColorStop(0,`rgba(${rgb},.55)`);gg.addColorStop(1,`rgba(${rgb},0)`);c.fillStyle=gg;c.beginPath();c.moveTo(-210,8);c.lineTo(210,8);c.lineTo(290,330);c.lineTo(-290,330);c.fill()})});
 door(800,a*(1-.45*b),()=>{c.save();c.translate(0,-820);rays(0,0,t*.6,.4,18,1000);c.restore();glow(0,-700,460,'255,240,190',.8);P('M-250,-120 Q0,-160 250,-120 L250,10 L-250,10Z','#8a5a3a');P('M-170,-30 L170,-30 L200,0 L-200,0Z','#2f7a55');at(0,-26,1.05,()=>seated({robe:'#fbf5e8',hat:'cap',beard:'#3a2620',dua:1}));for(let i=0;i<16;i++){const k=(R(i)+t*.12)%1;glow(Math.sin(i*3)*150,-120-k*600,18,'255,225,150',Math.sin(k*PI))}},['#fff0c0','#f0b860','#b06a3e'],'250,205,110');
 door(280,b,()=>{for(let i=0;i<12;i++){const k=(R(i)+t*.1)%1;const r=90+80*k;const gg=c.createRadialGradient(Math.sin(i*5)*170,-k*760,0,Math.sin(i*5)*170,-k*760,r);gg.addColorStop(0,`rgba(190,70,110,${.4*Math.sin(k*PI)})`);gg.addColorStop(1,'rgba(190,70,110,0)');c.fillStyle=gg;c.fillRect(-250,-900,500,920)}
  P('M-150,0 L150,0 L130,-60 L-130,-60Z','#8a2438');const pr=Math.sin(t*1.6)*.05;
  c.strokeStyle='rgba(255,210,210,.55)';c.lineWidth=2.5;for(const x of[-84,0,84]){c.beginPath();c.moveTo(x*.5,-830);c.lineTo(x+pr*300,x?-160:-330);c.stroke()}
  at(0,-56,1.02,()=>seated({robe:'#7b2f52',vest:'#b98a2e',hat:'turban',tc:'#c9a03c',tcap:'#5a1f4a',beard:'#1d1418',long:1,lean:pr,beads:'#ffd76b'}));
  P('M-34,-298 C-34,-270 -20,-262 0,-262 C20,-262 34,-270 34,-298 C10,-306 -10,-306 -34,-298Z','rgba(0,0,0,0)');
  for(let i=0;i<14;i++){const k=(R(i+3)+t*.45)%1,x=-190+R(i+8)*380;at(x,-800+k*800,[Math.cos(t*6+i),1],()=>{el(0,0,15,15,'#ffcf4a');el(0,0,9,9,'#d99a22')})}},['#2a0f2c','#5a1a3c','#8a2a3a'],'225,80,100');
 al(a,()=>{txt('الحقيقي',800,545+10*(1-a),66,'#ffe3a0','"Aref Ruqaa"')});al(b,()=>{txt('المزيف',280,545,66,'#ff9aa4','"Aref Ruqaa"')});
 // seeker
 at(540+lp(60,-60,ss(m-.3,m+1,t))*.6,1660,.72,()=>{el(0,0,95,18,'rgba(0,0,0,.4)');stander({robe:'#3f6f8f',back:1,hat:'cap'})})};
S.journey=(t)=>{bg('#060a28','#1a2260','#5a3a80','#e08a5a');stars(t,140,1100);const hx=540,hy=950;rays(hx,hy,t,.13,16);glow(hx,hy,900,'255,215,140',.75);glow(hx,hy,300,'255,250,225',1);
 const dune=(y,a,f,ph,c0,c1)=>{c.fillStyle=gr(y-a,y+420,c0,c1);c.beginPath();c.moveTo(-50,H);for(let x=-50;x<=W+50;x+=20)c.lineTo(x,y+Math.sin(x*f+ph)*a+Math.sin(x*f*2.3+ph*1.7)*a*.3);c.lineTo(W+50,H);c.fill()};
 dune(1080,34,.006,1-t*.03,'#b8687a','#6a3a6a');dune(1190,46,.0052,3.3-t*.07,'#8f4a68','#4a2858');
 c.save();c.translate(-t*10,0);c.restore();dune(1330,40,.004,.6-t*.12,'#6b3560','#241238');
 // light path
 for(let i=0;i<8;i++){const k=(i+t*1.4)%8;const y=1420+k*38;al(cl(1-k/8)*.6,()=>el(555-k*4+(Math.floor(i)%2?16:-16),y,9+k,5+k*.5,'#1d0f2c'))}
 const b=Math.abs(Math.sin(t*2.9))*8,s=lp(1.02,.86,ss(0,6,t));at(560,1420,s,()=>{c.save();c.fillStyle='rgba(20,8,30,.4)';P('M-70,0 L70,0 L110,330 L-110,330Z','rgba(20,8,30,.35)');c.restore();at(0,-b,1,()=>{const sw=Math.sin(t*2.9)*10;P(`M-46,-300 Q0,-326 46,-300 L${72+sw},-6 Q${sw},10 ${-72+sw},-6Z`,'#e9dcc4');P(`M10,-314 Q32,-312 46,-300 L${72+sw},-6 L${24+sw},2Z`,'rgba(90,40,70,.3)');P(`M-46,-300 L${-72+sw},-6`,0,'rgba(255,240,200,.9)',5);P('M-50,-296 Q0,-250 50,-296 L58,-190 Q0,-150 -58,-190Z','#8a6a4a');limb([[44,-280],[84,-220],[92,-196]],24,'#e9dcc4');head(0,-348,{back:1,hat:'turban',tc:'#f6efe0'});P(`M96,-330 L${104},10`,0,'#5a3520',9)});glow(0,-240,220,'255,235,180',.35+.15*Math.sin(t*2))});
 dust(t,45,'255,225,160',600,1700)};
const IC={
 a(){P('M-44,-44 L44,-44 L36,-28 L-36,-28Z M-26,-24 L26,-24 L26,30 L-26,30Z M-44,46 L44,46 L36,34 L-36,34Z',G);P('M-13,-22 L-13,28 M0,-22 L0,28 M13,-22 L13,28',0,'#1d1236',5)},
 b(){P('M-46,0 Q0,-46 46,0 Q0,46 -46,0Z',0,'#ff9a8a',5);el(0,0,17,17,'#ff9a8a');el(0,0,7,7,'#3a1430');P('M-20,34 L-26,50 M0,38 L0,56 M20,34 L26,50',0,'#ff9a8a',4)},
 c(){for(const r of[14,28,43]){el(0,0,r,r);c.strokeStyle='#c9a6ff';c.lineWidth=4;c.stroke()}for(let i=0;i<7;i++)el(Math.cos(i/7*TAU)*43,Math.sin(i/7*TAU)*43,6,6,'#eadcff')},
 d(){P('M0,-22 Q-24,-38 -50,-28 L-50,26 Q-24,16 0,32 Q24,16 50,26 L50,-28 Q24,-38 0,-22Z','#8ff0bd');P('M0,-22 L0,32 M-40,-14 Q-24,-20 -10,-10 M-40,2 Q-24,-4 -10,6 M40,-14 Q24,-20 10,-10 M40,2 Q24,-4 10,6',0,'#1f5a48',4)},
 e(){P('M-44,28 L-50,-22 L-22,2 L0,-38 L22,2 L50,-22 L44,28Z','#ffb65a');P('M-44,36 L44,36 L44,44 L-44,44Z','#ffb65a')},
 f(){P('M-48,40 L-40,-6 L40,-6 L48,40Z','#e9e0ff');P('M-52,-4 L0,-48 L52,-4Z','#e0607a');P('M-14,40 L0,0 L14,40Z','#5a2a5a');P('M0,-48 L0,-64 L18,-57 L0,-50',G)}};
S.threads=(t,d,g)=>{bg('#0b0a24','#231642','#3f1f4a','#170d22');const ks=CH.filter(k=>k.t0>=g-.01&&k.t0<g+d-.01);
 al(.16,()=>{for(let y=0;y<5;y++)for(let x=0;x<4;x++)at(x*330+45,y*330+430,1,()=>rosette(170,ss(0,3,t+.5),'#e3b65a',2,8),t*.03*(x+y&1?1:-1))});
 rays(540,1030,t,.05);
 const rows=[['الفلسفة','الخرافة','a','b','243,201,105','255,130,120',[ks[0].ws[5].a,ks[0].ws[6].a]],['العرفانية الغنوصية','الشريعة','c','d','190,150,255','120,235,175',[ks[1].ws[0].a,ks[1].ws[2].a]],['السياسة','الموالد والشطحات','e','f','255,170,80','235,110,150',[ks[2].ws[0].a,ks[2].ws[2].a]]];
 // opening knot: one luminous path tangling, then giving way to the three pairs
 {const e=rows[0][6][0]-g,out=1-ss(e-.5,e+.5,t),p=ss(0,2.2,t);if(out>0)al(out,()=>at(540,1040,1+.03*t,()=>{glow(0,0,520,'255,200,110',.4);const cs=['243,201,105','190,150,255','235,110,150'];cs.forEach((cc,j)=>{for(const[w,al2]of[[24,.12],[7,.95]]){c.lineWidth=w;c.lineCap='round';c.strokeStyle=`rgba(${cc},${al2})`;c.beginPath();const M=Math.floor(420*p);for(let i=0;i<=M;i++){const u=i/420*TAU,r=230+120*Math.cos(u*(5+j)+t*.4+j*2);c.lineTo(Math.cos(u*(2+j)+j*2.1)*r,Math.sin(u*(2+j)+j*2.1)*r)}c.stroke()}})}))}
 // tangled threads
 rows.forEach((r,j)=>{const y=720+j*290,p=ss(r[6][0]-g-.4,r[6][0]-g+1.6,t);if(p<=0)return;const amp=x=>Math.sin(cl((x-190)/700)*PI)*(62+14*Math.sin(t*1.3+j)),n=4+j;
  const line=(col,sg,k)=>{c.beginPath();const N=130,m=Math.floor(N*p);for(let i=0;i<=m;i++){const u=i/N,x=sg>0?890-u*700:190+u*700;c.lineTo(x,y+sg*k*amp(x)*Math.sin((x-190)/700*PI*n+t*.7)*1)}c.stroke()};
  for(const[k,w,a]of[[1,26,.13],[1,8,1],[.55,3,.6]]){c.lineCap='round';c.lineWidth=w;c.strokeStyle=`rgba(${r[4]},${a})`;line(0,1,k);c.strokeStyle=`rgba(${r[5]},${a})`;line(0,-1,k)}
  if(j){al(.35*p,()=>{c.lineWidth=3;for(let q=0;q<3;q++){c.strokeStyle=`rgba(${q%2?r[4]:r[5]},.8)`;c.beginPath();c.moveTo(330+q*200,y-40);c.bezierCurveTo(200+q*260+40*Math.sin(t+q),y-120,650-q*180,y-170,400+q*140,y-255);c.stroke()}})}
  glow(540,y,190,r[4],.35*p*(.8+.2*Math.sin(t*3)));
  [[890,r[0],r[2],r[6][0],r[4]],[190,r[1],r[3],r[6][1],r[5]]].forEach(([x,s,ic,a,col])=>{const q=spring((t-(a-g)+.15)*1.2);if(q>.01)at(x,y,q,()=>{glow(0,0,180,col,.45);el(0,0,84,84,'#1d1236');c.strokeStyle=`rgb(${col})`;c.lineWidth=6;c.stroke();at(0,-2,1.02,IC[ic]);c.shadowColor='#0b0a24';c.shadowBlur=14;const S=s.split(' ');if(S.length>1){txt(S[0],0,128,44,'#fff6df');txt(S.slice(1).join(' '),0,172,44,'#fff6df')}else txt(s,0,132,50,'#fff6df');c.shadowBlur=0})})});
 dust(t,20)};
S.scale=(t,d,g)=>{const m=CH.find(k=>k.t0>g+1).t0-g;let a=Math.sin(t*1.5+2.6)*.10;a+=-.13*ss(.6,1.8,t)*(1-ss(m,m+1,t))+.13*ss(m+.1,m+1.3,t);bg('#0a0b22','#1c1838','#2a1a34','#0c0916');stars(t,50,1500);
 const L=a<0?1:0;glow(150,1000,760,'220,50,60',.28+cl(-a*3)*.6);glow(930,1000,760,'70,220,140',.28+cl(a*3)*.55);
 // smoke / rays
 at(540,690,1,()=>{c.save();c.shadowColor='rgba(0,0,0,.5)';c.shadowBlur=20;P('M-16,-20 L16,-20 L24,690 L-24,690Z',gr(0,690,'#ffe39a','#b27c30'));P('M-160,760 L160,760 L110,690 L-110,690Z','#c89240');P('M-190,790 L190,790 L190,760 L-190,760Z','#e3b65a');c.restore();
  c.save();c.rotate(a);P('M-305,-4 Q-160,-30 0,-16 Q160,-30 305,-4 L305,10 Q160,-6 0,18 Q-160,-6 -305,10Z','#f3c969');c.restore();el(0,0,36,36,'#ffe39a');at(0,0,1,()=>rosette(28,1,'#9a6424',2,8),t*.3);
  for(const s of[-1,1]){const x=Math.cos(a)*305*s,y=Math.sin(a)*305*s;at(x,y,1,()=>{const sw=Math.cos(t*1.5+2.6)*.05;c.rotate(sw);P('M0,0 L-150,330 M0,0 L150,330 M0,0 L0,330',0,'#d9ab52',4);
   if(s<0){// treason: broken blade + torn banner
    at(-20,322,1,()=>{P('M-14,0 L-14,-120 L-2,-150 L10,-112 L22,-138 L22,0Z','#aab0c4');P('M-46,-2 L54,-2 L54,14 L-46,14Z','#8a2a34');},-.35);at(66,318,1,()=>P('M-10,0 L-22,-66 L-2,-90 L8,-60 L24,-84 L12,0Z','#7f869c'),.7);
    for(let i=0;i<6;i++){const k=(i/6+t*.25)%1;glow(Math.sin(i*4+t)*70,300-k*190,60,'200,40,50',.3*Math.sin(k*PI))}}
   else{glow(0,230,200,'130,255,180',.4);P('M-6,326 L-6,96 L4,96 L4,326Z','#e9d6a0');let q='M4,104';for(let i=0;i<=20;i++)q+=` L${4+i*6.4},${104+Math.sin(i*.5-t*4)*i*.42}`;for(let i=20;i>=0;i--)q+=` L${4+i*6.4},${186+Math.sin(i*.5-t*4)*i*.42}`;P(q+'Z','#2fa56c');el(0,90,10,10,G);at(-52,326,1,()=>P('M-7,0 L-7,-132 L0,-158 L7,-132 L7,0Z M-28,-30 L28,-30 L28,-20 L-28,-20Z','#eef3ff'),-.12)}
   P('M-170,330 Q0,470 170,330Z',gr(330,410,'#ffe39a','#b27c30'));P('M-176,322 L176,322 L176,336 L-176,336Z','#fff0c0');
   txt(s<0?'خيانة الأمة':'الجهاد',0,382,46,'#4a2a12')})}});dust(t,18)};
S.eye=(t)=>{const o=ss(.35,2.1,t),y=1080;bg('#0e1440','#3a3a8a','#a8659a','#f0b878');stars(t,60,900);rays(540,y,t,.2*o,22,1500);glow(540,y,900,'255,225,150',.7*o);
 at(540,y,1+.02*Math.sin(t*2),()=>al(o,()=>rosette(400,ss(.6,2.6,t),'#ffe3a0',3)),t*.1);
 at(540,1560,1.55,()=>{el(0,4,120,20,'rgba(30,10,40,.4)');stander({robe:'#f1e6d0',hat:'cap',beard:'#3a2620'});limb([[-42,-282],[-78,-210],[-26,-206]],24,'#f1e6d0');limb([[42,-282],[78,-210],[26,-206]],24,'#dfcfb4');
  const b=1+.09*Math.max(0,Math.sin(t*4.4));at(0,-248,o*b,()=>{glow(0,0,170,'255,190,80',.5);P('M0,34 C-52,-4 -36,-42 -14,-36 C-5,-34 0,-24 0,-20 C0,-24 5,-34 14,-36 C36,-42 52,-4 0,34Z','#f0a52e');glow(0,-6,34,'255,255,230',.7)})});
 for(let i=0;i<4;i++){const k=(i/4+t*.28)%1;c.strokeStyle=`rgba(255,236,180,${(1-k)*.6*o})`;c.lineWidth=5;c.beginPath();c.arc(540,1176,60+k*560,0,TAU);c.stroke()}
 // veils part
 for(const s of[-1,1])at(540+s*560,0,[s,1],()=>{const w=lp(570,120,o),n=9;for(let i=0;i<n;i++){const x0=-w+i*w/n,sw=Math.sin(t*2+i)*8*(1-i/n);const g=c.createLinearGradient(x0,0,x0+w/n,0);g.addColorStop(0,'#2a0d2c');g.addColorStop(.45,'#7a2a55');g.addColorStop(1,'#1d0922');c.fillStyle=g;c.beginPath();c.moveTo(x0,-100);c.quadraticCurveTo(x0+sw*2,900,x0+sw,2000);c.lineTo(x0+w/n+2+sw,2000);c.quadraticCurveTo(x0+w/n+2+sw*2,900,x0+w/n+2,-100);c.fill()}
  c.strokeStyle='#e3b65a';c.lineWidth=7;c.beginPath();c.moveTo(-w,-100);const q=Math.sin(t*2)*8;c.quadraticCurveTo(-w+q*2,900,-w+q,2000);c.stroke()});
 dust(t,40)};
S.book=(t,d)=>{bg('#0a1036','#2a2a70','#7a4a80','#e6a066');stars(t,100,1000);const x=540,y=1230,o=ss(.1,1.3,t);rays(x,y-40,t,.17*o,20,1500);glow(x,y-80,900,'255,220,150',.8*o);
 skyline(1420,'#2f1d4e');c.fillStyle=gr(1410,1920,'#3a2350','#150c26');c.fillRect(-100,1410,W+200,700);
 at(x,y-330,1+.05*Math.sin(t),()=>al(.6*o,()=>rosette(250,ss(.4,2.6,t),'#ffe3a0',3)),t*.12);
 // rising letters->birds
 const L='نوررحمةصفاءهدى';for(let i=0;i<46;i++){const k=(R(i)+t*.11*(1+R(i+4)))%1,s=(R(i+20)-.5),X=x+s*(160+k*1150)+Math.sin(t+i)*20,Y=y-70-k*720;al(Math.sin(k*PI)*o,()=>{if(k<.5&&i%2)txt(L[i%14],X,Y,34+30*R(i+1),'#fff0c4');else if(i%2){const f=Math.sin(t*9+i)*14;P(`M${X-30},${Y-f} Q${X-12},${Y-12} ${X},${Y} Q${X+12},${Y-12} ${X+30},${Y-f}`,0,'#fff3d0',5)}else glow(X,Y,26,'255,225,150',.9)})}
 P(`M${x-150},${y+30} L${x},${y+112} L${x+150},${y+30} L${x},${y}Z`,'#1a5a40');
 P(`M${x-230},${y+190} L${x+120},${y+20} L${x+160},${y+40} L${x-180},${y+210}Z M${x+230},${y+190} L${x-120},${y+20} L${x-160},${y+40} L${x+180},${y+210}Z`,'#8a5426');P(`M${x-230},${y+190} L${x+120},${y+20}`,0,'#d99a4e',5);P(`M${x+230},${y+190} L${x-120},${y+20}`,0,'#d99a4e',5);
 for(const s of[-1,1])at(x,y,[s*lp(.25,1,o),1],()=>{P('M0,40 L330,-56 L336,-30 L0,70Z','#1f6b4c');P('M0,34 C90,-50 210,-80 322,-70 L326,-46 C210,-56 90,-20 0,56Z','#d9c293');P('M0,20 C80,-76 210,-116 318,-104 L322,-70 C210,-80 90,-50 0,34Z',gr(-110,40,'#fffaf0','#f3dfb0'));c.lineWidth=3;c.strokeStyle='rgba(120,80,40,.4)';for(let i=0;i<4;i++){c.beginPath();c.moveTo(40+i*5,-14-i*1+i*10);c.bezierCurveTo(110,-72+i*9,200,-98+i*9,296,-92+i*8);c.stroke()}});
 P(`M${x-120},${y-52} Q${x},${y-34} ${x+120},${y-52} L${x+60},${y+20} L${x},${y+66} L${x-60},${y+20}Z`,'#ffedc2');glow(x,y-20,330,'255,245,205',.75*o);dust(t,30)};
// ---------- compositor
const logo=new Image();logo.src='logo.png';
function words(){for(const k of CH){if(k.hero)continue;c.font='700 78px Amiri';const sp=22,mx=930;let ln=[[]],w=0;for(const x of k.ws){x.w=c.measureText(x.t).width;if(w+x.w>mx&&ln[ln.length-1].length){ln.push([]);w=0}ln[ln.length-1].push(x);w+=x.w+sp}
 // balance two-line captions
 if(ln.length==2){let best=1e9,b=1;const n=k.ws.length,S=(a,z)=>k.ws.slice(a,z).reduce((s,x)=>s+x.w+sp,-sp);for(let i=1;i<n;i++){const v=Math.max(S(0,i),S(i,n));if(v<best){best=v;b=i}}ln=[k.ws.slice(0,b),k.ws.slice(b)]}
 k.ln=ln}}
function caption(T){for(const k of CH){if(k.hero||T<k.t0-.05||T>k.t1+.05)continue;const out=1-ss(k.t1-.28,k.t1,T);const y0=k.ln.length>1?262:320;c.font='700 78px Amiri';c.direction='rtl';c.textAlign='right';
 k.ln.forEach((l,i)=>{const tw=l.reduce((s,x)=>s+x.w+22,-22);let x=540+tw/2;for(const w of l){const a=ss(w.a,w.a+.38,T)*out;if(a>0){c.save();c.globalAlpha=a;c.shadowColor='rgba(0,0,10,.85)';c.shadowBlur=22;c.shadowOffsetY=4;c.fillStyle=w.gold?'#ffd97a':'#fff';c.fillText(w.t,x,y0+i*124+(1-a)*16);c.restore()}x-=w.w+22}})}}
let grain;
function init(cv){c=cv.getContext('2d',{willReadFrequently:false});words();grain=document.createElement('canvas');grain.width=grain.height=256;const q=grain.getContext('2d'),d=q.createImageData(256,256);for(let i=0;i<65536;i++){const v=R(i*.37)*255;d.data.set([v,v,v,13],i*4)}q.putImageData(d,0,0)}
const X=.35;
function frame(T){c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.fillStyle='#000';c.fillRect(0,0,W,H);
 SEG.forEach((g,i)=>{if(T<g.t0-X||T>=g.t1+X)return;const a=i?ss(g.t0-X,g.t0+X,T):1;if(i<SEG.length-1&&T>=g.t1+X)return;const d=g.t1-g.t0,t=T-g.t0+X,z=1.0+.035*t/(d+2*X)+.06*ss(d,d+2*X,t);
  // draw to layer for a true dissolve
  const main=c;if(a<1){const L=frame.L||(frame.L=Object.assign(document.createElement('canvas'),{width:W,height:H}));c=L.getContext('2d');c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,W,H);c.globalAlpha=1}
  c.save();c.translate(540,960);c.scale(z,z);c.translate(-540,-960);S[g.s](t,d+X,g.t0-X);c.restore();
  if(a<1){const l=c.canvas;c=main;c.globalAlpha=a;c.drawImage(l,0,0);c.globalAlpha=1}});
 let v=c.createLinearGradient(0,0,0,560);v.addColorStop(0,'rgba(4,4,18,.72)');v.addColorStop(.6,'rgba(4,4,18,.38)');v.addColorStop(1,'rgba(4,4,18,0)');c.fillStyle=v;c.fillRect(0,0,W,560);
 v=c.createRadialGradient(540,960,620,540,960,1200);v.addColorStop(0,'rgba(0,0,8,0)');v.addColorStop(1,'rgba(0,0,8,.62)');c.fillStyle=v;c.fillRect(0,0,W,H);
 caption(T);
 c.save();c.globalAlpha=.92;c.beginPath();c.arc(392,1722,47,0,TAU);c.save();c.clip();c.drawImage(logo,343,1673);c.restore();c.shadowColor='rgba(0,0,0,.7)';c.shadowBlur=12;c.font='700 34px Cairo';c.direction='ltr';c.textAlign='left';c.fillStyle='rgba(255,255,255,.85)';c.fillText('@du3a2.officel',452,1734);c.restore();
 c.save();c.globalCompositeOperation='overlay';c.fillStyle=c.createPattern(grain,'repeat');const f=Math.floor(T*15);c.translate(-R(f)*256,-R(f+9)*256);c.fillRect(0,0,W+256,H+256);c.restore();
 const fd=1-ss(0,.6,T)+ss(DUR-.9,DUR-.05,T);if(fd>0){c.fillStyle=`rgba(0,0,0,${cl(fd)})`;c.fillRect(0,0,W,H)}}
