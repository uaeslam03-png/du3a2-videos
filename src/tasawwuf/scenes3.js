Object.assign(CAM,{split:[.93,1060],early:[.95,1110],hulul:[.93,1060],wahda:[.93,1060],names:[.86,1130],clash:[.86,1050]});
const MOON='M12,-40 A42,42 0 1 0 40,14 A34,34 0 0 1 12,-40Z';
function disc(x,y,r,rgb,s,o={}){glow(x,y,r*2,rgb,o.g??.35);const g=c.createRadialGradient(x-r*.3,y-r*.4,r*.1,x,y,r);g.addColorStop(0,`rgba(${rgb},${o.a??.55})`);g.addColorStop(1,`rgba(${rgb},${(o.a??.55)*.35})`);el(x,y,r,r,g);c.lineWidth=6;c.strokeStyle=`rgb(${rgb})`;c.stroke();if(s){c.shadowColor='rgba(5,5,25,.9)';c.shadowBlur=18;txt(s,x,y+r*.13,o.f||72,'#fffaf0','"Aref Ruqaa"');c.shadowBlur=0}}
function column(x,y,s,tilt=0){at(x,y,s,()=>{P('M-70,0 L70,0 L70,-26 L-70,-26Z M-56,-26 L56,-26 L50,-48 L-50,-48Z','#cfc3da');P('M-44,-48 L44,-48 L38,-330 L-38,-330Z','#e6dcef');P('M10,-48 L44,-48 L38,-330 L10,-330Z','rgba(60,30,90,.28)');for(const q of[-24,-8,8,24])P(`M${q},-52 L${q*.9},-326`,0,'rgba(90,60,120,.45)',5);P('M-74,-362 L74,-362 L56,-330 L-56,-330Z','#cfc3da');P('M-84,-386 L84,-386 L84,-362 L-84,-362Z','#e6dcef')},tilt)}
function book(x,y,s,col='#7a2a50',r=0,op=1){at(x,y,s,()=>{for(const q of[-1,1])at(0,0,[q*op,1],()=>{P('M0,14 L92,-10 L94,2 L0,28Z',col);P('M0,8 C26,-22 60,-30 90,-24 L92,-10 C60,-16 26,-6 0,16Z','#fff4d8');for(let i=0;i<3;i++)P(`M12,${-6+i*5} C32,${-20+i*5} 58,${-24+i*5} 82,${-19+i*5}`,0,'rgba(110,70,50,.45)',2)})},r)}
const bez=(a,b,e,z,u)=>{const v=1-u;return[0,1].map(n=>v*v*v*a[n]+3*v*v*u*b[n]+3*v*u*u*e[n]+u*u*u*z[n])};
function stream(pts,p,w,rgb,t,seed=0){c.lineCap='round';for(const[k,al2]of[[3.2,.10],[1.7,.22],[1,.9]]){c.lineWidth=w*k;c.strokeStyle=`rgba(${rgb},${al2})`;c.beginPath();for(let i=0;i<=80*p;i++)c.lineTo(...bez(...pts,i/80));c.stroke()}for(let j=-2;j<=2;j++){c.lineWidth=3;c.strokeStyle='rgba(255,255,245,.45)';c.setLineDash([60,90]);c.lineDashOffset=-t*170+j*50+seed;c.beginPath();for(let i=0;i<=80*p;i++){const q=bez(...pts,i/80);c.lineTo(q[0],q[1]+j*w*.17)}c.stroke();c.setLineDash([])}}

S.split=(t,d,g)=>{bg('#0a0c2c','#1f1f56','#3f2a58','#140c22');stars(t,110,1700);const a=wt(g,0,2),m=wt(g,0,7);
 const O=[1560,1010],K=[640,1040];rays(O[0],O[1],t,.13,16);glow(O[0],O[1],700,'255,225,150',.8);
 const p0=ss(-.2,1.1,t),p1=ss(a-.3,a+1.6,t);
 // straight course continues, thinner; the branch falls away and darkens
 stream([O,[1250,990],[950,1040],K],p0,62,'243,196,96',t);
 if(t>.9)stream([K,[330,1040],[0,960],[-560,930]],ss(.9,2.2,t),46,'243,196,96',t);
 if(p1>0){stream([K,[400,1060],[330,1330],[-40,1400]],Math.min(1,p1*1.6),50,'214,66,96',t,30);if(p1>.6)stream([[-40,1400],[-240,1440],[-360,1400],[-640,1470]],(p1-.6)/.4,50,'150,40,110',t,60)}
 const f=ss(a-.2,a+.4,t);glow(K[0],K[1],240,'255,140,110',.7*f);at(K[0],K[1],f,()=>{c.rotate(t*.3);rosette(80,1,'#ffe6b0',4,8);el(0,0,26,26,'#fff3d0')});
 const q=spring((t-m+1.1)*.9);if(t>m-1.1)al(ss(m-1.1,m-.5,t),()=>{column(-60,1440+(1-q)*200,.98,-.03);column(-290,1455+(1-q)*200,.8,.05);book(130,1420+Math.sin(t*1.6)*8+(1-q)*200,1.15,'#4a3a8a',-.1);for(let i=0;i<12;i++){const k=(R(i)+t*.16)%1;al(Math.sin(k*PI)*.7,()=>txt('αβγδθλμπφψωΣ'[i],-430+R(i+9)*640,1400-k*420,40+R(i)*26,'#d9b8ff','serif'))}});
 if(t>m-.15)label('','التصوف الفلسفي',560,790,t,m-.15,'235,170,215',140);dust(t,28)};

S.early=(t,d,g)=>{bg('#0a1238','#2a3a78','#b0785e','#5a3428');stars(t,100,950);const m=wt(g,0,5),b=wt(g,0,1);
 glow(1230,950,820,'255,215,140',.75);at(1290,800,1.75,()=>P(MOON,'#fff3cf'));
 const dn=(y,a,f,ph,c0,c1)=>{c.fillStyle=gr(y-a,y+420,c0,c1);c.beginPath();c.moveTo(-900,2300);for(let x=-900;x<=1900;x+=20)c.lineTo(x,y+Math.sin(x*f+ph)*a);c.lineTo(1900,2300);c.fill()};dn(1290,36,.005,1,'#c08a62','#5a3428');dn(1410,26,.004,3,'#a06a48','#3a2018');
 // simple early mosque: mud walls, palm trunks, frond roof. No people shown.
 at(1080,1440,1.12,()=>{glow(0,-120,420,'255,205,120',.55*lp(.6,1,ss(m-.5,m+.5,t)));P('M-300,0 L-300,-210 L300,-210 L300,0Z','#c99a68');for(let r=0;r<6;r++)for(let i=-7;i<8;i++)P(`M${i*42+(r%2)*21-20},${-r*34-4} l36,0 l0,-27 l-36,0Z`,'rgba(110,65,35,.16)');P('M160,-210 L300,-210 L300,0 L160,0Z','rgba(70,30,20,.2)');for(const x of[-200,-70,70,200]){P(`M${x-15},0 L${x-11},-232 L${x+11},-232 L${x+15},0Z`,'#6a4226');for(let i=1;i<9;i++)P(`M${x-13},${-i*26} L${x+13},${-i*26-7}`,0,'rgba(30,14,8,.4)',3)}P(archD(104,170),'#ffe3a0');glow(0,-80,190,'255,225,150',.8);
  for(let i=0;i<30;i++){const x=-330+i*22.7;P(`M${x},-218 Q${x+34},-262 ${x+72},-216 Q${x+34},-242 ${x},-218Z`,i%2?'#6f8a48':'#577238')}P('M-330,-224 L330,-224 L330,-208 L-330,-208Z','#4e331e')});
 for(const[x,s,l]of[[1480,1.25,-.05],[620,1.05,.07]])at(x,1450,s,()=>{P('M-16,0 Q-4,-200 -14,-400 L14,-400 Q18,-200 18,0Z','#5f3c24');for(let i=0;i<9;i++)at(0,-400,1,()=>{P('M0,0 Q80,-74 178,18 Q90,-24 0,16Z',i%2?'#4f7a44':'#3f6638')},-PI*1.02+i*PI*1.05/8+.03*Math.sin(t*1.3+i))},l);
 // dome of light protecting it, dark notions breaking against it
 const sh=ss(m-.5,m+.3,t);c.save();c.globalCompositeOperation='lighter';c.strokeStyle=`rgba(255,225,150,${.75*sh})`;c.lineWidth=8;c.beginPath();c.ellipse(1060,1440,690,620,0,PI,TAU);c.stroke();c.fillStyle=`rgba(255,215,130,${.09*sh})`;c.fill();c.restore();
 const w=ss(b-.2,b+1.2,t);for(let i=0;i<60;i++){const u=R(i*2+5),k=(R(i)+t*.10)%1,x=lp(-760,230+110*Math.sin(u*4),ss(0,1,k)*w),y=640+u*860+Math.sin(t+i)*24,r=70+80*R(i+3);const gg=c.createRadialGradient(x,y,0,x,y,r*1.5);gg.addColorStop(0,`rgba(42,8,38,${.6*w*Math.sin(k*PI)})`);gg.addColorStop(1,'rgba(42,8,38,0)');c.fillStyle=gg;c.fillRect(x-r*1.5,y-r*1.5,r*3,r*3)}
 ['الحلول','وحدة الوجود'].forEach((s,i)=>{const q=ss(b+i*.25,b+.7+i*.25,t);al(q*.95,()=>{const x=-190+[-40,90][i]+Math.sin(t*.9+i)*16,y=900+i*230;c.shadowColor='#ff3050';c.shadowBlur=26;txt(s,x,y,110,'#ffb0b8','"Aref Ruqaa"');c.shadowBlur=0})});dust(t,22)};

const sep=(x,y0,y1,a,t)=>{al(a,()=>{glow(x,(y0+y1)/2,240,'255,240,190',.5);c.lineCap='round';for(const[w,q]of[[26,.2],[8,1]]){c.lineWidth=w;c.strokeStyle=`rgba(255,240,195,${q})`;c.beginPath();c.moveTo(x,y0);c.lineTo(x,y1);c.stroke()}})};
S.hulul=(t,d,g)=>{bg('#0a0a26','#221640','#451c3c','#160a18');stars(t,70,1700);al(.10,()=>{for(let y=0;y<4;y++)for(let x=-3;x<7;x++)at(x*330+45,y*330+520,1,()=>rosette(170,1,'#e3b65a',2,8))});
 const m=wt(g,1,1),e=ss(m+.1,m+1.5,t),al0=ss(.2,.9,t),y=1140,x1=lp(1080,130,e),r=lp(170,112,e);
 label('','الحلول',540,790,t,wt(g,0,2)-.1,'255,140,150',170);
 al(al0,()=>{sep(600,920,1370,1-ss(m+.2,m+.9,t),t);disc(110,y,210,'120,165,235',e>.6?'':'المخلوق',{f:78});disc(x1,e>.6?y:y,r,'250,205,110','الخالق',{f:lp(78,56,e),a:.8});
  if(e>.6)al((e-.6)*2.5,()=>{c.shadowColor='#000';c.shadowBlur=14;txt('المخلوق',110,y+292,76,'#bcd6ff','"Aref Ruqaa"');c.shadowBlur=0});
  if(e<.98)for(let i=0;i<6;i++)glow(lp(x1,1080,i/6*.5),y,60,'250,205,110',.25*(e>0?1:0)*(1-i/6))});
 // rejected: red ring, cracks and a clear statement mark
 const z=ss(m+1.4,m+1.9,t);if(z>0)al(z,()=>{glow(120,y,420,'235,50,70',.45+.15*Math.sin(t*6));for(let i=0;i<10;i++){let a=i/10*TAU,x=110+Math.cos(a)*212,yy=y+Math.sin(a)*212;c.beginPath();c.moveTo(x,yy);for(let j=0;j<4*z;j++){a+=(R(i*7+j)-.5)*.8;x+=Math.cos(a)*36;yy+=Math.sin(a)*36;c.lineTo(x,yy)}c.strokeStyle='#ff6a78';c.lineWidth=5;c.stroke()}
  at(900,y,lp(1.5,1,spring((t-m-1.4)*1.2)),()=>{glow(0,0,300,'235,50,70',.5);c.fillStyle='#3a0a18';c.beginPath();c.roundRect(-290,-92,580,184,26);c.fill();c.lineWidth=8;c.strokeStyle='#ff5a6c';c.stroke();txt('مفهوم خطير',0,30,92,'#ffd9dc','"Aref Ruqaa"')},-.05)});dust(t,16,'255,150,150')};

const COS=[
 ()=>{P('M-60,46 L-14,-44 L12,2 L30,-24 L66,46Z','#9fb2e6');P('M-14,-44 L-30,-12 L-14,-20 L0,-14Z','#fff')},
 ()=>{P('M-8,50 L-8,0 L8,0 L8,50Z','#8a5a34');el(0,-22,44,40,'#5fae72');el(-22,-4,26,24,'#4c9560');el(24,-4,26,24,'#6fc084')},
 ()=>{P(MOON,'#ffe9b0')},
 ()=>{P('M-60,-10 Q-26,-40 0,0 Q26,-40 60,-10 Q26,-18 0,20 Q-26,-18 -60,-10Z','#f0f4ff')},
 ()=>{at(0,54,.27,()=>stander({robe:'#d8b48a',back:1,hat:'cap'}))},
 ()=>{for(let i=0;i<3;i++)P(`M-56,${-20+i*24} q14,-18 28,0 t28,0 t28,0 t28,0`,0,'#7fd0f0',8)},
 ()=>{let q='';for(let i=0;i<10;i++){const a=i/10*TAU-PI/2,r=i%2?20:50;q+=(i?'L':'M')+Math.cos(a)*r+','+Math.sin(a)*r}P(q+'Z','#ffd76b')},
 ()=>{el(0,0,34,34,'#e08a6a');c.lineWidth=7;c.strokeStyle='#f6d8a8';c.beginPath();c.ellipse(0,0,62,16,-.3,0,TAU);c.stroke()}];
S.wahda=(t,d,g)=>{bg('#070a2a','#1b1650','#46205a','#120a24');stars(t,130,1800);const m=wt(g,1,2),n=CH.filter(k=>k.t0>=g+.3)[2].t0-g,pull=wt(g,2,6),u=ss(m-.1,m+1.5,t),q2=ss(n-.4,n+.4,t),y=1150;
 al(1-q2,()=>{label('','وحدة الوجود',540,790,t,wt(g,0,0)-.1,'205,160,255',165);
  al(ss(.6,1.3,t),()=>{const dx=lp(300,95,u);
  c.save();disc(540+dx+0,y,205,`${lp(250,205,u)|0},${lp(205,165,u)|0},${lp(110,190,u)|0}`,'',{});disc(540-dx,y,205,`${lp(120,185,u)|0},${lp(165,150,u)|0},${lp(235,215,u)|0}`,'',{});c.restore();
  al(1-ss(.55,.95,u),()=>{c.shadowColor='#000';c.shadowBlur=16;txt('الخالق',540+dx,y+26,80,'#fffaf0','"Aref Ruqaa"');txt('المخلوق',540-dx,y+26,80,'#fffaf0','"Aref Ruqaa"');c.shadowBlur=0});
  // separator shatters
  if(u<.02)sep(540,945,1400,1,t);else for(let i=0;i<22;i++){const s=i/22,k=ss(0,.9,u),a=R(i)*TAU;al(1-k,()=>{at(540+Math.cos(a)*k*330,lp(945,1400,s)+Math.sin(a)*k*240,1,()=>{c.fillStyle='#fff0c3';c.fillRect(-5,-13,10,26)},a*k*3)})}
  if(u>.7)al((u-.7)*3.3,()=>{c.shadowColor='#000';c.shadowBlur=16;txt('لا فاصل؟!',540,y+28,96,'#ffc2cc','"Aref Ruqaa"');c.shadowBlur=0})})});
 al(q2,()=>{const k=ss(pull-.3,pull+1.9,t),cy=1080;glow(540,cy,lp(300,620,k),'205,160,255',.55);at(540,cy,1,()=>al(.7,()=>rosette(lp(150,230,k),1,'#e6c8ff',3)),t*.3);
  for(let r=0;r<3;r++){c.strokeStyle='rgba(205,170,255,.22)';c.lineWidth=2;c.beginPath();c.ellipse(540,cy,(300+r*210)*lp(1,.35,k),(170+r*100)*lp(1,.35,k),0,0,TAU);c.stroke()}
  for(let i=0;i<16;i++){const ring=i%2,a=i/16*TAU+t*.22+k*k*2.6,rx=(ring?720:430)*lp(1,.12,k),ry=(ring?345:235)*lp(1,.12,k),x=540+Math.cos(a)*rx,yy=cy+Math.sin(a)*ry;
   c.strokeStyle=`rgba(225,190,255,${.35+.4*k})`;c.lineWidth=3;c.beginPath();c.moveTo(x,yy);c.quadraticCurveTo(540+Math.cos(a+.6)*rx*.5,cy+Math.sin(a+.6)*ry*.5,540,cy);c.stroke();
   al(1-ss(.75,1,k),()=>at(x,yy,lp(1.15,.5,k),()=>{glow(0,0,110,'205,170,255',.35);COS[i%8]()}))}
  glow(540,cy,lp(90,260,k),'240,225,255',.5+.4*k);al(ss(.7,1,k),()=>{c.shadowColor='#1a0838';c.shadowBlur=30;txt('ذات واحدة؟',540,cy+34,130,'#fff2ff','"Aref Ruqaa"');c.shadowBlur=0})});dust(t,20,'215,190,255')};

S.names=(t,d,g)=>{bg('#120c26','#33204a','#6a3f4a','#1c0f1a');const ks=CH.filter(k=>k.t0>=g+.3)[1],ax=[1,2,3];
 // library
 for(let s=0;s<6;s++){const y=640+s*150;for(let i=0;i<62;i++){const h=78+R(i+s*70)*44,x=-780+i*43;c.fillStyle=['#5a2a3a','#2f3f5e','#6a4a2a','#33513f','#4a2f5a'][Math.floor(R(i*3+s*11)*5)];c.fillRect(x,y-h,38,h);c.fillStyle='rgba(240,200,110,.35)';c.fillRect(x+6,y-h+14,26,4)}c.fillStyle='#3a2018';c.fillRect(-1200,y,W+2400,18)}
 c.fillStyle='rgba(18,8,28,.62)';c.fillRect(-1200,-400,W+2400,3000);c.fillStyle=gr(1490,1920,'#4a2a30','#140a10');c.fillRect(-1200,1490,W+2400,900);
 // leaves of paper carrying the ideas outward
 for(let i=0;i<20;i++){const k=(R(i)+t*.13)%1,x0=[1150,540,-70][i%3],s=R(i+5)-.5;al(Math.sin(k*PI)*.85*ss(.6,1.6,t),()=>at(x0+s*900*k,1050-k*620,[Math.cos(t*2+i),1],()=>{c.fillStyle='#f6e6c0';c.fillRect(-26,-34,52,68);for(let j=0;j<4;j++){c.fillStyle='rgba(110,60,50,.6)';c.fillRect(-18,-22+j*13,36-(j==3?14:0),4)}},s+t*.4))}
 [['ابن عربي',1150,'#3f5f56','#e9dfc8','#4a3a30','',1],['ابن سبعين',540,'#4f4a7a','#d8d0e6','#2e2430','',2],['السهروردي',-70,'#7a5a34','#f0d9a8','#3a2a20','المقتول',3]].forEach(([s,x,rb,tc,bd,sub,wi],i)=>{const a=ks.ws[wi].a-g,on=ss(a-.25,a+.4,t),e=spring((t-.2-i*.2)*1.1);at(x,1480,[1,cl(e,0,1.05)],()=>{const p=new Path2D(archD(480,800));c.save();c.clip(p);c.fillStyle=gr(-800,0,'#2a1c4a','#7a4a5a','#c98a5a');c.fillRect(-250,-820,500,830);glow(0,-420,400,'255,200,120',.5);for(let j=0;j<8;j++)for(let q=0;q<3;q++)at(-160+q*160,-760+j*120,1,()=>al(.13,()=>rosette(66,1,'#ffe0a0',2,8)));
   at(0,-104,1.5,()=>{seated({robe:rb,hat:'turban',tc,tcap:'#4a2f2a',beard:bd,long:i==0})});P('M-150,0 L-92,-128 L92,-128 L150,0Z','#6f4426');P('M-120,-140 L120,-140 L120,-120 L-120,-120Z','#a86f3a');book(0,-160,1.15,['#2f6b55','#4a3a8a','#8a4a2a'][i]);glow(0,-180,170,'255,225,160',.5);
   c.fillStyle=`rgba(10,6,22,${.8*(1-on)})`;c.fillRect(-250,-820,500,830);c.restore();c.lineWidth=18;c.strokeStyle='#5a4326';c.stroke(p);c.lineWidth=10;c.strokeStyle=on>.4?'#f3c969':'#8a6a3a';c.stroke(p)});
  al(on,()=>at(x,1548,1,()=>{c.fillStyle='#24122c';c.beginPath();c.roundRect(-205,-64,410,sub?138:112,20);c.fill();c.lineWidth=6;c.strokeStyle='#f3c969';c.stroke();txt(s,0,sub?6:14,72,'#fff0c8','"Aref Ruqaa"');if(sub)txt(sub,0,56,40,'#e6c9a0')}))});
 dust(t,24)};

S.clash=(t,d,g)=>{const m=wt(g,1,0),n=wt(g,1,3),o=ss(.4,m-.1,t),z=ss(m-.4,m+.5,t);bg('#0a0a24','#231a44','#4a2038','#120810');stars(t,60,1000);skyline(1430,'#160f2c');c.fillStyle=gr(1420,1920,'#3a2036','#10060e');c.fillRect(-1200,1420,W+2400,900);
 at(540,1450,1.05,()=>{const p=new Path2D(archD(560,860));glow(0,-420,800,'255,90,80',.75*o);c.save();c.clip(p);c.fillStyle=gr(-860,0,'#ffb070','#e0483e','#6a1430');c.fillRect(-300,-870,600,880);rays(0,-420,t*1.5,.35*o,20,900);for(let i=0;i<14;i++){const k=(R(i)+t*.3)%1;el(Math.sin(i*4)*250,-k*860,60+50*k,46+40*k,`rgba(60,8,24,${.4*Math.sin(k*PI)})`)}
  for(const s of[-1,1])at(s*284,0,[s*lp(1,.16,o),1],()=>{c.fillStyle='#6f4426';c.fillRect(-284,-870,284,880);for(let r=0;r<5;r++){c.fillStyle='#8a5a32';c.fillRect(-260,-165-r*168,236,140);at(-142,-95-r*168,1,()=>rosette(54,1,'#e3b65a',3,8))}el(-26,-380,14,14,G)});c.restore();c.lineWidth=30;c.strokeStyle='#5a4326';c.stroke(p);c.lineWidth=12;c.strokeStyle='#e3b65a';c.stroke(p)});
 // two camps
 const cy=1090+Math.sin(t*5)*8;if(z>0){for(const s of[1,-1]){const men=[[620,1500,1.0],[800,1480,.92],[960,1520,1.02],[470,1590,1.14],[690,1620,1.2],[900,1640,1.22]];men.forEach(([dx,y,sc],i)=>{const x=540+s*(dx+(1-z)*500)-s*34*Math.max(0,Math.sin(t*2.4+i*.4)),r=s>0?['#f0e6d0','#dccfb4','#e6dcc8','#f4ecda','#d2c8b0','#e8dcc2'][i]:['#4f4a7a','#6a3a66','#3f3a6a','#5a3a70','#4a3a6e','#6a3a5a'][i];at(x,y,sc,()=>{el(0,2,92,16,'rgba(0,0,0,.4)');stander({robe:r,hat:'turban',tc:s>0?'#fbf6ea':'#c9b6dc',tcap:s>0?'#2f6b4c':'#3a2050',beard:['#3a2a24','#6b5648','#d8d0c4'][i%3]});if(i>2||i==0){limb([[-s*42,-282],[-s*82,-300],[-s*96,-372]],25,r);book(-s*100,-392,.62,s>0?'#2f7a55':'#5a3a9a',-s*.1)}limb([[s*42,-282],[s*70,-210],[s*30,-190]],24,r)},-s*.05)})}
  // force of argument colliding: beams of script
  al(z,()=>{for(const s of[1,-1]){const rgb=s>0?'120,235,175':'190,130,255';for(let j=0;j<4;j++){const y0=1040+j*52;c.lineWidth=[7,4,9,5][j];c.strokeStyle=`rgba(${rgb},.75)`;c.beginPath();for(let i=0;i<=26;i++){const u=i/26;c.lineTo(540+s*lp(420,26,u),lp(y0,cy,u)+(R(i*3+j*50+Math.floor(t*14)*7+(s>0?9:0))-.5)*66*Math.sin(u*PI))}c.stroke()}}
   const pu=.75+.25*Math.sin(t*17);glow(540,cy,420,'255,240,210',.9*pu);glow(540,cy,150,'255,255,255',1);for(let i=0;i<28;i++){const k=(R(i)+t*1.1)%1,a=R(i+40)*TAU,r=k*420;at(540+Math.cos(a)*r,cy+Math.sin(a)*r*.8+k*k*90,1-k*.6,()=>{if(i%4==0){c.fillStyle='#f6e6c0';c.fillRect(-16,-21,32,42)}else el(0,0,7,7,['#8ff0bd','#d3a8ff','#ffe6a8'][i%3])},a+t*4)}});
  const nm=(s,x,a,rgb)=>{const k=spring((t-a)*1.1);if(t>a)at(x,745,k,()=>{glow(0,-20,260,rgb,.35);c.shadowColor='#000';c.shadowBlur=20;s.forEach((q,i)=>txt(q,0,i*88,82,`rgb(${rgb})`,'"Aref Ruqaa"'));c.shadowBlur=0})};
  nm(['الفقهاء','وعلماء الكلام'],1240,n-.1,'165,245,200');nm(['التصوف','الفلسفي'],-160,m+.1,'218,180,255')}dust(t,20,'255,170,140')};
