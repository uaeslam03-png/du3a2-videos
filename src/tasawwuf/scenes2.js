Object.assign(CAM,{three:[.86,1090],sufi:[.95,1080],seeker:[.92,1090],fake:[.95,1110],throne:[.9,1090],path:[.92,1085],shop:[.92,1090],source:[.92,1080]});
const wt=(g,ci,wi)=>{const ks=CH.filter(k=>k.t0>=g+.3&&k.t0<g+40);return ks[ci].ws[wi].a-g};
function label(num,s,x,y,t,a,rgb,size=150){const k=spring((t-a)*1.1),q=cl((t-a)*2.5);if(q<=0)return;al(q,()=>at(x,y,.75+.25*k,()=>{glow(0,-40,380,rgb,.4);c.shadowColor='rgba(0,0,0,.6)';c.shadowBlur=24;txt(s,0,0,size,gr(-110,40,'#fffaf0',`rgb(${rgb})`),'"Aref Ruqaa"');c.shadowBlur=0;const w=170*ss(a+.2,a+1.2,t);c.strokeStyle=`rgb(${rgb})`;c.lineWidth=4;c.beginPath();c.moveTo(-w,92);c.lineTo(-34,92);c.moveTo(34,92);c.lineTo(w,92);c.stroke();at(0,92,1,()=>{c.rotate(PI/4);c.fillStyle=`rgb(${rgb})`;c.fillRect(-15,-15,30,30)});txt(num,0,104,34,'#1a1030')}))}
// the pretender, standing. k = how far the cloak is on
function cloak(k){const g=c.createLinearGradient(-110,0,110,0);g.addColorStop(0,'#4f1836');g.addColorStop(.3,'#8a2f5a');g.addColorStop(.7,'#8a2f5a');g.addColorStop(1,'#4f1836');
 al(cl(k*1.4),()=>at(0,-(1-k)*330,1,()=>{for(const s of[-1,1])at(0,0,[s,1],()=>{P('M8,-318 Q52,-322 66,-286 C92,-180 112,-90 124,2 Q80,14 40,4 C46,-110 30,-220 8,-318Z',g);P('M8,-318 C30,-220 46,-110 40,4',0,'#e8b93c',9);P('M124,2 Q80,14 40,4',0,'#e8b93c',7);for(let i=0;i<4;i++)at(66+i*9,-210+i*58,1,()=>{c.rotate(PI/4);c.fillStyle='rgba(232,185,60,.75)';c.fillRect(-7,-7,14,14)})})}))}
function faker(k=1,b=1){stander({robe:'#b9b2a6',beard:'#1d1418',long:k>.5?1:0});for(const s of[-1,1])limb([[s*44,-282],[s*88,-205],[s*30,-188]],25,k>.6?'#7a2a50':'#a8a196');cloak(k);
 if(b>0){al(b,()=>{for(let i=0;i<=20;i++){const a=i/20*PI;el(Math.cos(a)*30,-296+Math.sin(a)*120,5.5,5.5,'#ffd76b')}at(0,-(1-b)*200,1,()=>{const y=-348;P(`M-26,${y-36} Q0,${y-84} 26,${y-36}Z`,'#5a1f4a');el(0,y-26,50,24,'#c9a03c');P(`M-48,${y-24} Q-6,${y-54} 44,${y-36} M-44,${y-14} Q6,${y-38} 48,${y-24}`,0,'rgba(70,40,20,.4)',4);el(0,y-40,8,10,'#e0405a')})})}}
function strings(t,y=-900){c.strokeStyle='rgba(255,200,205,.4)';c.lineWidth=2.5;for(const x of[-88,0,88]){c.beginPath();c.moveTo(x*.6+Math.sin(t*1.5)*12,y);c.lineTo(x,x?-215:-415);c.stroke()}}
const coin=(x,y,r,f)=>at(x,y,[f,1],()=>{el(0,0,r,r,'#ffcf4a');el(0,0,r*.62,r*.62,'#d99a22')});
function cloud(x,y,s,col){at(x,y,s,()=>{for(const[a,b,r]of[[-120,10,60],[-50,-24,84],[40,-30,92],[120,6,66]])el(a,b,r*1.15,r,col);c.fillStyle=col;c.beginPath();c.roundRect(-190,0,380,74,37);c.fill()})}
function walker(o){stander(o);const r=o.robe;limb([[42,-282],[80,-222],[90,-198]],24,r);P('M96,-330 L104,8',0,'#5a3520',9)}

S.three=(t,d,g)=>{bg('#080a24','#1b1a4c','#2c1a44','#0e0a1c');stars(t,70,1500);c.fillStyle=gr(1450,1920,'#33244c','#100a1e');c.fillRect(-1200,1450,W+2400,900);const m=wt(g,1,0);
 const A=[[1130,['#fff0c0','#f0b860','#a8623a'],'250,205,110','١',()=>{rays(0,-700,t*.6,.35,16,900);glow(0,-640,380,'255,240,190',.7);at(0,-20,1.12,()=>{stander({robe:'#fbf5e8',hat:'turban',beard:'#5a4638'});for(const s of[-1,1])limb([[s*42,-282],[s*84,-205],[s*26,-222]],24,'#fbf5e8')})}],
  [540,['#0f1c4c','#3c5a9c','#9cb4d8'],'130,185,255','٢',()=>{glow(0,-620,360,'200,220,255',.6);for(let i=0;i<5;i++){c.fillStyle=`rgba(20,30,80,${.5-.07*i})`;c.fillRect(-190+i*34,-i*34-34,380-i*68,34)}at(0,-24,1.06,()=>walker({robe:'#3f6f8f',back:1,hat:'cap'}))}],
  [-50,['#2a0f2c','#5a1a3c','#8a2a3a'],'225,80,100','٣',()=>{at(0,-20,1.08,()=>{strings(t);faker(1,1)});for(let i=0;i<10;i++){const k=(R(i+3)+t*.4)%1;coin(-180+R(i+8)*360,-800+k*800,14,Math.cos(t*6+i))}}]];
 A.forEach(([x,cols,rgb,n,f],i)=>{const on=lp(.16,1,ss(m-.1+i*.42,m+.6+i*.42,t)),up=spring((t-.15-i*.2)*1.2);at(x,1450,[1,cl(up,0,1.06)],()=>{const p=new Path2D(archD(420,800));glow(0,-400,620,rgb,.5*on);c.save();c.clip(p);c.fillStyle=gr(-800,0,...cols);c.fillRect(-250,-820,500,830);f();c.fillStyle=`rgba(8,8,26,${.95*(1-on)})`;c.fillRect(-250,-820,500,830);c.restore();c.lineWidth=20;c.strokeStyle='#5a4326';c.stroke(p);c.lineWidth=11;c.strokeStyle=on>.4?`rgb(${rgb})`:'#8a6a3a';c.stroke(p);
  al(on*.5,()=>{const q=c.createLinearGradient(0,0,0,300);q.addColorStop(0,`rgba(${rgb},.5)`);q.addColorStop(1,`rgba(${rgb},0)`);c.fillStyle=q;c.beginPath();c.moveTo(-210,8);c.lineTo(210,8);c.lineTo(280,300);c.lineTo(-280,300);c.fill()});
  if(on>.4)al((on-.4)*1.6,()=>at(0,-800,1,()=>{el(0,0,46,46,'#1a1030');c.lineWidth=6;c.strokeStyle=`rgb(${rgb})`;c.stroke();txt(n,0,18,54,'#fff6df')}))})});
 // seeing glass sweeping, "distinguish precisely"
 const q=1-ss(m-.1,m+.5,t),lx=lp(1200,-120,ss(.3,m+.2,t));al(q*ss(.2,.7,t),()=>{glow(lx,1130,330,'255,235,180',.55);P(`M${lx+118},1248 L${lx+210},1340`,0,'#a8752e',30);el(lx,1130,160,160);c.lineWidth=20;c.strokeStyle='#e3b65a';c.stroke();el(lx,1130,150,150,'rgba(255,245,210,.10)')});dust(t,22)};

S.sufi=(t,d,g)=>{bg('#0a1038','#26307c','#8a5a8a','#e0a070');stars(t,90,900);const cx=540,cy=930;rays(cx,cy,t,.17,18);glow(cx,cy,820,'255,205,120',.5);at(cx,cy,1,()=>al(.7,()=>rosette(300,ss(0,2.4,t),'#fff0c0',3)),t*.08);
 for(let i=0;i<9;i++)cloud(((i*330+t*12)%2900)-900,1330+R(i)*50,1.1+R(i+4)*.4,'rgba(246,205,190,.55)');
 P('M-300,1960 L60,1560 L200,1500 L380,1270 L450,1238 L640,1238 L720,1290 L860,1480 L1060,1590 L1400,1960Z','#5b3f78');P('M640,1238 L720,1290 L860,1480 L1060,1590 L1400,1960 L700,1960 L600,1500Z','#42295e');P('M450,1238 L640,1238 L720,1290 L650,1300 L600,1340 L540,1290 L470,1320 L380,1270Z','#fbe9c8');
 at(cx,1236+Math.sin(t*1.1)*5-6,1.12,()=>{glow(0,-160,260,'255,215,130',.35);seated({robe:'#fffaf0',hat:'turban',tc:'#fffaf0',tcap:'#e8dcc0',beard:'#cfc6b8',long:1,dua:1})});
 for(let i=0;i<9;i++)cloud(((i*360+t*26+200)%3240)-1050,1560+R(i+7)*70,1.5+R(i+2)*.5,'rgba(255,236,220,.72)');
 label('١','الصوفي',1190,870,t,wt(g,0,0)-.1,'255,215,120',170);
 ['الصفاء','اليقين','الاستقامة'].forEach((s,i)=>{const a=wt(g,1,6+i),k=spring((t-a)*1.1);if(t<a)return;const x=-120,y=830+i*165+Math.sin(t*1.4+i)*7;at(x,y,k,()=>{glow(150,0,110,'255,220,140',.45);at(150,0,1,()=>rosette(44,1,'#fff3c8',3,8),t*.4);el(150,0,13,13,'#fff');c.shadowColor='rgba(40,10,50,.7)';c.shadowBlur=18;txt(s,-40,24,72,'#fff8e4','"Aref Ruqaa"');c.shadowBlur=0})});dust(t,36,'255,240,200')};

S.seeker=(t,d,g)=>{bg('#070b2c','#1c2a68','#3f5a96','#1a2350');stars(t,110,1500);const lx=-150,ly=800;rays(lx,ly,t,.13,18);glow(lx,ly,820,'255,225,160',.8);at(lx,ly+190,1,()=>{const p=archD(230,330);P(p,'#fff4d0',G,10)});glow(lx,ly,330,'255,245,210',.7);
 const X=i=>1330-i*140,Y=i=>1610-i*68;for(let i=-3;i<10;i++){c.fillStyle=gr(Y(i),Y(i)+620,i%2?'#4a5f9c':'#445892','#121a44');c.fillRect(X(i)-70,Y(i),141,900);c.fillStyle='rgba(255,235,180,.55)';c.fillRect(X(i)-70,Y(i),141,6)}c.fillStyle=gr(990,1700,'#4a5f9c','#121a44');c.fillRect(-1200,Y(9),X(9)-70+1200,1200);
 const m=wt(g,2,0),prog=1.6+5.4*ss(.3,d-.2,t)+.16*Math.sin(t*2.1)*(1-ss(m-.4,m+.6,t)),st=v=>{const i=Math.floor(v),f=v-i,e=ss(.35,.9,f);return[X(i+e),Y(i+ss(.2,.75,f))-Math.sin(PI*cl((f-.2)/.7))*14]};
 const tame=ss(m-.3,m+1.3,t),[mx,my]=st(prog),[sx,sy]=st(prog-lp(2.5,1.5,tame)),tug=Math.sin(t*2.1);
 // the self: a dark double hauling back, then calmed and following in light
 c.lineCap='round';for(let i=0;i<=13;i++){const u=i/13,x=lp(mx+34,sx-30,u),y=lp(my-190,sy-190,u)+Math.sin(u*PI)*lp(14,80,tame);el(x,y,11,7,0,Math.atan2(sy-my,sx-mx)+(i%2?PI/2*.6:0));c.lineWidth=5;c.strokeStyle=`rgb(${lp(150,255,tame)},${lp(120,220,tame)},${lp(170,140,tame)})`;c.stroke()}
 at(sx,sy,1,()=>{c.rotate(lp(.24+.06*tug,0,tame));const col=tame>.5?`rgba(${lp(20,255,tame)|0},${lp(10,225,tame)|0},${lp(40,160,tame)|0},.75)`:'#120a26';glow(0,-200,330,tame>.5?'255,215,140':'120,40,150',.5);stander({robe:col,back:1});el(0,-348,33,38,col);for(const s of[-1,1])limb([[s*36,-270],[-60,-225],[-86,-196]],24,col,col);if(tame<.5)for(let i=0;i<6;i++){const k=(R(i)+t*.6)%1;el(Math.sin(i*4)*70,-60-k*380,18*(1-k),26*(1-k),`rgba(18,8,38,${.6*(1-k)})`)}});
 at(mx,my,1,()=>{c.rotate(lp(-.16-.05*tug,-.03,tame));glow(0,-220,260,'255,225,160',.4);stander({robe:'#4f86a8',back:1,hat:'cap'});P('M-52,-196 L56,-196 L58,-172 L-54,-172Z','#2c5068');limb([[-42,-282],[-92,-232],[-104,-206]],24,'#4f86a8');P('M-108,-330 L-112,14',0,'#5a3520',9)});
 label('٢','المُتَصَوِّف',1130,870,t,wt(g,0,0)-.1,'140,195,255',150);dust(t,30,'200,220,255')};

S.fake=(t,d,g)=>{bg('#1a0820','#4a1636','#6a2238','#1c0a18');for(let i=-9;i<15;i++){c.fillStyle=i%2?'rgba(20,5,20,.25)':'rgba(255,140,140,.03)';c.fillRect(i*110,300,110,1200)}c.fillStyle=gr(1510,1920,'#3a1428','#12060e');c.fillRect(-1200,1510,W+2400,900);
 const k0=wt(g,1,4),k=ss(k0-.1,k0+.8,t),b=ss(k0+.7,k0+1.3,t);
 glow(540,1050,760,'255,110,110',.4);el(540,1545,250,36,'rgba(0,0,0,.45)');
 // shadow on the wall: reaching hands
 at(690,1530,1.55,()=>al(.38*b,()=>{const s='#12040f';P('M-60,-300 Q0,-330 60,-300 L130,0 L-130,0Z',s);el(0,-350,46,46,s);el(0,-382,66,32,s);for(const q of[-1,1]){limb([[q*50,-280],[q*140,-330],[q*150,-420-Math.sin(t*2)*12]],26,s,0);for(let i=-1;i<2;i++)limb([[q*150,-420-Math.sin(t*2)*12],[q*150+i*20,-468-Math.sin(t*2+i)*12]],11,s,0)}}));
 at(540,1545,1.55,()=>{faker(k,b)});
 if(b>0)at(540,1545,1.55,()=>al(b,()=>strings(t)));
 // mirror flatters him
 at(-120,1140,1,()=>{al(ss(.2,.9,t),()=>{P('M-20,300 L20,300 L60,400 L-60,400Z','#a8752e');el(0,0,222,312,'#a8752e');el(0,0,206,296,'#f0c65c');const m=new Path2D();m.ellipse(0,0,184,274,0,0,TAU);c.save();c.clip(m);c.fillStyle=gr(-280,280,'#fff3c8','#f0b860','#b87a48');c.fillRect(-200,-300,400,600);al(lp(.25,1,b),()=>{rays(0,-90,t,.4,16,500);glow(0,-110,240,'255,250,220',.9)});if(b>.05){el(0,-90,104*b,104*b);c.lineWidth=11;c.strokeStyle='#fffbe6';c.stroke()}at(0,330,1.15,()=>faker(k,b));P('M-150,-260 L-60,-280 L-170,60 L-210,60Z','rgba(255,255,255,.22)');c.restore()})});
 label('٣','المُتَمَصْوِف',1190,870,t,wt(g,0,0)-.1,'255,120,130',150);dust(t,18,'255,150,140')};

S.throne=(t,d,g)=>{bg('#14061c','#3f1232','#7a2a34','#1a0812');const a=wt(g,0,3),m1=wt(g,1,1),m2=wt(g,1,3);
 for(const x of[-560,-250,1330,1640]){c.fillStyle='#5a2432';c.fillRect(x-40,500,80,1000);c.fillStyle='rgba(0,0,0,.25)';c.fillRect(x+8,500,32,1000)}c.fillStyle=gr(1470,1920,'#4a1828','#12060c');c.fillRect(-1200,1470,W+2400,900);
 for(let i=0;i<4;i++){c.fillStyle=['#8a2438','#a8324a','#8a2438','#a8324a'][i];c.fillRect(540-(420-i*60),1500-i*42,(420-i*60)*2,46);c.fillStyle='#e8b93c';c.fillRect(540-(420-i*60),1500-i*42,(420-i*60)*2,6)}
 glow(540,1000,700,'255,170,90',.45);P('M370,1372 L370,900 Q370,800 450,780 Q540,700 630,780 Q710,800 710,900 L710,1372Z','#c08a2c');P('M400,1372 L400,910 Q400,830 460,810 Q540,745 620,810 Q680,830 680,910 L680,1372Z','#6a1c3a');
 at(540,1362,1.45,()=>{seated({robe:'#7b2f52',vest:'#b98a2e',hat:'turban',tc:'#c9a03c',tcap:'#5a1f4a',beard:'#1d1418',long:1,lean:Math.sin(t*1.5)*.03,beads:'#ffd76b'})});
 // counterfeit halo lowered on ropes: neon sign
 const h=ss(a-.7,a+.3,t),fl=(Math.sin(t*23)>.93||Math.sin(t*7.3)>.985)?.35:1;at(540+Math.sin(t*1.3)*8,lp(300,950,h),1,()=>{c.strokeStyle='#b89a7a';c.lineWidth=5;c.beginPath();c.moveTo(-100,-60);c.lineTo(-100,-900);c.moveTo(100,-60);c.lineTo(100,-900);c.stroke();al(fl,()=>{glow(0,0,330,'255,215,90',.75);el(0,0,130,130);c.lineWidth=20;c.strokeStyle='#ffcf3a';c.stroke();c.lineWidth=7;c.strokeStyle='#fffbe0';c.stroke()});at(0,-172,1,()=>{c.fillStyle='#2a0c1c';c.beginPath();c.roundRect(-130,-54,260,96,16);c.fill();c.lineWidth=6;c.strokeStyle='#ffcf3a';c.stroke();al(fl,()=>txt('وليّ الله',0,18,56,'#ffe98a'))})});
 // followers bowing
 for(let r=0;r<2;r++)for(const s of[-1,1])for(let i=0;i<4;i++){const q=ss(m1-.5+i*.12,m1+.4+i*.12,t);if(!q)continue;const x=540+s*(500+i*175+r*70)+s*(1-q)*300,b=.5+.5*Math.sin(t*2.2+i);al(q,()=>at(x,1540+r*115,.95+r*.14,()=>seated({robe:['#6b5a6a','#53607a','#6a6a55','#7a5a4a'][(i+r)%4],hat:['cap','turban'][i%2],back:1,lean:-s*(.28+.16*b)})))}
 // wealth
 const cn=ss(m2-.4,d,t);for(const s of[-1,1])for(let i=0;i<44*cn;i++){const row=Math.floor((Math.sqrt(8*(43-i)+1)-1)/2);const lay=8-row,ix=(43-i)-row*(row+1)/2;coin(540+s*330+(ix-row/2)*34,1555-lay*17,19,1)}
 if(t>m2-.5)for(let i=0;i<26;i++){const k=(R(i+3)+t*.6)%1;al(ss(m2-.5,m2,t)*(k>.92?0:1),()=>coin(540+(i%2?1:-1)*(330+(R(i)-.5)*240),620+k*960,17,Math.cos(t*7+i)))}dust(t,16,'255,190,110')};

S.path=(t,d,g)=>{bg('#0b0d2c','#26225a','#7a5270','#2a1834');stars(t,80,1000);const hx=360,hy=1010;rays(hx,hy,t,.13,16);glow(hx,hy,620,'255,225,150',.8);c.fillStyle=gr(1010,1920,'#4a3355','#160c22');c.fillRect(-1200,1010,W+2400,1200);
 const z=c.createLinearGradient(700,0,1700,0);z.addColorStop(0,'rgba(20,2,14,0)');z.addColorStop(1,'rgba(20,2,14,.9)');c.fillStyle=z;c.fillRect(700,300,1300,1800);
 P('M340,1010 L380,1010 L760,1960 L-40,1960Z',gr(1010,1900,'#fff3c8','#f0c265','#a8752e'));P('M340,1010 L-40,1960 M380,1010 L760,1960',0,'#fff6d8',7);glow(360,1300,420,'255,225,150',.35);
 at(360,1010,1,()=>{P(archD(150,250),'#fffbe8',G,8)});at(360,1010,1,()=>{glow(0,-120,260,'255,245,200',.7)});c.shadowColor='rgba(60,20,40,.8)';c.shadowBlur=20;txt('الشرع',360,730,130,'#fff1c2','"Aref Ruqaa"');c.shadowBlur=0;
 // the crooked way
 const B=[[560,1580],[760,1640],[800,1470],[960,1430],[1130,1500],[1220,1370],[1400,1330],[1700,1360]],q=u=>{u=cl(u)*(B.length-1);const i=Math.min(B.length-2,Math.floor(u)),f=u-i,p=j=>B[cl(j,0,B.length-1)],h=n=>{const[a,b,e,z]=[p(i-1)[n],p(i)[n],p(i+1)[n],p(i+2)[n]];return .5*(2*b+(e-a)*f+(2*a-5*b+4*e-z)*f*f+(3*b-a-3*e+z)*f*f*f)};return[h(0),h(1)]};
 const u=.74*ss(.1,d+.3,t);for(const[w,col]of[[74,'#2a0a18'],[58,'#7a1f34'],[6,'rgba(255,120,120,.6)']]){c.lineCap=c.lineJoin='round';c.lineWidth=w;c.strokeStyle=col;if(w==6)c.setLineDash([26,26]);c.beginPath();for(let i=0;i<=120*Math.min(1,u+.28);i++)c.lineTo(...q(i/120));c.stroke();c.setLineDash([])}
 const[x,y]=q(u);for(let i=0;i<5;i++){const k=(i/5+t*.42)%1;c.strokeStyle=`rgba(255,80,95,${(1-k)*.65})`;c.lineWidth=7;c.beginPath();for(let j=0;j<=60;j++){const a=j/60*TAU,r=(70+k*430)*(1+.09*(j%2?1:-1));c.lineTo(x+Math.cos(a)*r,y-370+Math.sin(a)*r*.8)}c.closePath();c.stroke()}
 glow(x,y-240,360,'230,50,70',.5);at(x,y,1.22,()=>{el(0,2,130,20,'rgba(0,0,0,.45)');at(0,-Math.abs(Math.sin(t*3.4))*7,1,()=>faker(1,1),Math.sin(t*3.4)*.03);strings(t)});dust(t,20,'255,190,150')};

S.shop=(t,d,g)=>{bg('#0c0a26','#2a1840','#6a3a44','#1c0e1c');stars(t,60,900);skyline(1330,'#1c1030');c.fillStyle=gr(1320,1920,'#4a2c3a','#160a14');c.fillRect(-1200,1320,W+2400,900);
 const z=wt(g,0,4),s1=wt(g,1,2),s2=wt(g,1,4);glow(900,1000,700,'255,140,90',.5);
 for(const x of[470,1370]){c.fillStyle='#6a3f24';c.fillRect(x-16,740,32,780)}c.fillStyle='#331424';c.fillRect(486,760,868,600);glow(920,1080,430,'255,120,110',.45);
 at(920,1500,1.4,()=>{faker(1,1);strings(t)});
 for(let i=0;i<12;i++){const x=430+i*82;P(`M${x+20},690 L${x+74},690 L${x+82},800 Q${x+41},858 ${x},800Z`,i%2?'#f0dcb8':'#a82c48')}P('M446,676 L1400,676 L1400,700 L446,700Z','#e8b93c');
 P('M430,1300 L1410,1300 L1410,1560 L430,1560Z','#8a4f2a');P('M410,1282 L1430,1282 L1430,1318 L410,1318Z','#c07a3c');for(let i=0;i<6;i++)P(`M${470+i*160},1340 L${590+i*160},1340 L${590+i*160},1530 L${470+i*160},1530Z`,'rgba(50,20,10,.28)');
 for(let i=0;i<5;i++){const x=[560,640,1160,1250,1335][i],col=['140,90,220','90,200,170','230,90,130','240,180,70','110,140,240'][i];glow(x,1240,110,col,.6);P(`M${x-10},1168 L${x+10},1168 L${x+10},1198 L${x+32},1240 Q${x+34},1284 ${x},1284 Q${x-34},1284 ${x-32},1240 L${x-10},1198Z`,`rgba(${col},.85)`,'rgba(255,255,255,.5)',3);c.fillStyle='#8a5a30';c.fillRect(x-12,1152,24,18);for(let j=0;j<3;j++){const k=(j/3+t*.35+i*.2)%1;el(x+Math.sin(k*7+i)*14,1145-k*130,8+16*k,8+14*k,`rgba(${col},${.35*(1-k)})`)}}
 // signs
 [[ 'التفسير الباطني',680,s1],['العلم اللدني',1160,s2]].forEach(([s,x,a],i)=>{const k=spring((t-a+.1)*1.1);if(t<a-.1)return;at(x,800,[1,cl(k,0,1.2)],()=>{c.strokeStyle='#d9b066';c.lineWidth=5;c.beginPath();c.moveTo(-150,-10);c.lineTo(-150,50);c.moveTo(150,-10);c.lineTo(150,50);c.stroke();glow(0,95,300,'255,200,90',.45);c.fillStyle='#2a0f1e';c.beginPath();c.roundRect(-205,46,410,112,14);c.fill();c.lineWidth=7;c.strokeStyle='#ffcf4a';c.stroke();txt(s,0,122,60,'#ffe9a6')},Math.sin(t*1.8+i)*.025)});
 // simple folk
 for(let i=0;i<5;i++){const x=300-i*190-(1-ss(0,1.6+i*.2,t))*260,b=Math.abs(Math.sin(t*2+i))*5;at(x,1610+(i%2)*50-b,1.12+(i%2)*.06,()=>{el(0,b,90,16,'rgba(0,0,0,.4)');stander({robe:['#7a6a52','#5a6a70','#75604f','#5f6b58','#6a5a68'][i],back:1,hat:['cap','','turban','cap',''][i],tc:'#d8cdb8'});limb([[42,-282],[88,-255],[112,-262]],24,['#7a6a52','#5a6a70','#75604f','#5f6b58','#6a5a68'][i])})}
 // money across, smoke back
 for(let i=0;i<7;i++){const k=(i/7+t*.5)%1;coin(lp(430,830,k),1310-Math.sin(k*PI)*230-k*60,17,Math.cos(t*7+i))}
 if(t>z)for(let i=0;i<7;i++){const k=(i/7+t*.3)%1;al(ss(z,z+.6,t)*Math.sin(k*PI),()=>el(lp(640,-200,k),1180-Math.sin(k*3+i)*60,26+34*k,20+24*k,'rgba(190,90,170,.4)'))}dust(t,16)};

S.source=(t,d,g)=>{bg('#0c0c28','#231c46','#33203c','#0e0812');stars(t,40,1500);c.fillStyle=gr(1530,1920,'#2c1c34','#0c0610');c.fillRect(-1200,1530,W+2400,900);const a=wt(g,0,3),m=wt(g,1,0),ink=ss(a-.4,d*.88,t),fx=330,fy=1030;
 glow(fx,fy,820,'255,215,130',.55-.25*ink);
 at(fx,fy,1,()=>{c.fillStyle='rgba(0,0,0,.4)';c.fillRect(-470,-400,970,830);c.fillStyle='#8a5a22';c.fillRect(-480,-410,960,820);c.fillStyle='#e8b93c';c.fillRect(-466,-396,932,792);c.fillStyle='#a8752e';c.fillRect(-440,-370,880,740);
  const p=new Path2D('M-425,-355 L425,-355 L425,355 L-425,355Z');c.save();c.clip(p);c.fillStyle=gr(-355,355,'#fff3c8','#f6cf8a','#d99a6a');c.fillRect(-430,-360,860,720);rays(0,-60,t,.3,18,800);at(0,-70,1,()=>rosette(270,1,'#c98a34',3),t*.08);glow(0,-60,430,'255,250,215',.8);P('M-430,250 Q0,180 430,250 L430,360 L-430,360Z','#8a5a78');at(0,300,1.35,()=>seated({robe:'#fffaf0',hat:'turban',tc:'#fffaf0',tcap:'#e8dcc0',beard:'#8a7a68',dua:1}));
  // ink invades from the right
  for(let i=0;i<46;i++){const s=R(i*3+1),x=430-s*880,y=-360+R(i*3+2)*720,k=ss(s*.75,s*.75+.3,ink*1.12);if(k<=0)continue;const dc=Math.hypot(x,y-60);const r=(70+80*R(i+60))*k*(dc<210?.35:1);el(x,y,r,r*.9,'rgba(18,6,20,.93)');for(let j=0;j<4;j++)el(x+Math.cos(j*1.7+i)*r*1.15,y+Math.sin(j*1.7+i)*r*1.1,r*.28,r*.28,'rgba(18,6,20,.93)');if(i%4==0){c.fillStyle='rgba(18,6,20,.93)';c.beginPath();c.roundRect(x-6,y,12,r+130*k,6);c.fill()}}
  const cr=ss(m-.2,m+.9,t);if(cr>0){for(let i=0;i<9;i++){let an=i/9*TAU+.3,x=300,y=-190;c.beginPath();c.moveTo(x,y);const n=8*cr;for(let j=0;j<n;j++){an+=(R(i*9+j)-.5)*.9;const l=70+50*R(i+j*5);x+=Math.cos(an)*l;y+=Math.sin(an)*l;c.lineTo(x,y)}c.strokeStyle='rgba(255,255,255,.75)';c.lineWidth=5;c.stroke();c.strokeStyle='rgba(20,5,20,.8)';c.lineWidth=2;c.stroke()}}
  glow(0,60,280,'255,240,190',.35+.12*Math.sin(t*2.4));c.restore()},.0-.035*ss(m-.1,m+.5,t));
 // tendrils from him
 for(let i=0;i<7;i++){const p=ss(a-.8+i*.07,a+.5+i*.07,t);if(!p)continue;c.lineCap='round';for(let j=0;j<40*p;j++){const u=j/40,x=lp(1240,745,u),y=lp(1540-i*58,1370-i*108,u)+Math.sin(u*7+i*2+t*1.6)*30*Math.sin(u*PI);el(x,y,lp(22,11,u),lp(22,11,u),'#12060f')}}
 glow(1250,1250,460,'225,60,80',.55);el(1250,1562,200,30,'#12060f');for(let i=0;i<14;i++){const k=(R(i)+t*.4)%1;el(1250+Math.sin(i*5)*150,1540-k*560,26*(1-k),30*(1-k),`rgba(18,6,16,${.7*(1-k)})`)}at(1250,1560,1.45,()=>{strings(t);faker(1,1)});dust(t,18)};

// one pass, two outputs: clean plate, then subtitles on top
CLEAN=1;function subs(T){c.setTransform(1,0,0,1,0,0);const f=1-cl(1-ss(0,.6,T)+ss(DUR-.9,DUR-.05,T));const v=c.createLinearGradient(0,800,0,1080);v.addColorStop(0,'rgba(4,4,18,0)');v.addColorStop(.6,'rgba(4,4,18,.6)');v.addColorStop(1,'rgba(4,4,18,.8)');c.fillStyle=v;c.fillRect(0,800,1920,280);c.globalAlpha=f;caption(T);c.globalAlpha=1}
window.shot=T=>{frame(T);subs(T);return k.toDataURL('image/jpeg',.93).slice(23)};
window.shot2=T=>{frame(T);const a=k.toDataURL('image/jpeg',.95).slice(23);subs(T);return[a,k.toDataURL('image/jpeg',.95).slice(23)]};
