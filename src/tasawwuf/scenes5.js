for(const k of['eyes','photo','book','board','mirage','build','corner'])CAM[k]=[1,460];
const INK='#3a1f12',RED='#b3201e';
const face=new Image();let faceOK=false;face.onload=()=>faceOK=true;face.src='garaudy.jpg';
// ---- the manuscript: one big sheet, drawn once, camera drifts over it
let SHEET;function sheet(){if(SHEET)return SHEET;const w=2900,h=1700,o=c;SHEET=Object.assign(document.createElement('canvas'),{width:w,height:h});c=SHEET.getContext('2d');
 c.fillStyle='#e0c896';c.fillRect(0,0,w,h);for(let i=0;i<520;i++){const x=R(i*2.1)*w,y=R(i*3.3+4)*h,r=40+R(i+9)*260,g=c.createRadialGradient(x,y,0,x,y,r),d=R(i+77)>.5;g.addColorStop(0,d?'rgba(120,72,28,.075)':'rgba(255,240,200,.10)');g.addColorStop(1,'rgba(0,0,0,0)');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)}
 for(let i=0;i<9000;i++){c.fillStyle=`rgba(${R(i)>.5?'90,52,20':'255,246,215'},${.05+.10*R(i+3)})`;c.fillRect(R(i*1.7)*w,R(i*2.9)*h,1+R(i)*9,1+R(i+1)*1.6)}
 for(let i=0;i<9;i++){const x=R(i+401)*w,y=R(i+431)*h,r=60+R(i+5)*90;c.lineWidth=5+R(i)*7;c.strokeStyle='rgba(110,60,20,.10)';c.beginPath();c.ellipse(x,y,r,r*.94,i,0,TAU);c.stroke()}
 const T1='هذا العلم من العلوم الشرعية الحادثة في الملة وأصله أن طريقة هؤلاء القوم لم تزل عند سلف الأمة وكبارها من الصحابة والتابعين ومن بعدهم طريقة الحق والهداية وأصلها العكوف على العبادة والانقطاع إلى الله تعالى والإعراض عن زخرف الدنيا وزينتها'.split(' ');
 c.direction='rtl';c.textAlign='right';for(let p=0;p<2;p++){const X=p?1330:2720,L=1190;c.strokeStyle='rgba(150,40,25,.55)';c.lineWidth=5;c.strokeRect(X-L-26,110,L+52,h-220);c.strokeStyle='rgba(170,120,30,.6)';c.lineWidth=9;c.strokeRect(X-L-44,92,L+88,h-184);c.strokeStyle='rgba(40,60,120,.45)';c.lineWidth=3;c.strokeRect(X-L-58,78,L+116,h-156);
  let wi=p*17;c.font='400 56px Amiri';for(let y=330;y<h-150;y+=104){let ln=[],tw=0;while(1){const q=T1[wi%T1.length],m=c.measureText(q).width+18;if(tw+m>L)break;ln.push([q,m]);tw+=m;wi++}const ex=(L-tw)/Math.max(1,ln.length-1);let x=X;ln.forEach(([q,m],i)=>{c.fillStyle=(wi+i)%23==0?'rgba(160,35,25,.62)':`rgba(62,34,18,${.42+.16*R(wi+i)})`;c.fillText(q,x,y);x-=m+ex})}
  c.fillStyle='rgba(40,70,120,.28)';c.fillRect(X-L,138,L,96);c.strokeStyle='rgba(180,130,40,.8)';c.lineWidth=4;c.strokeRect(X-L,138,L,96);for(let i=0;i<9;i++)at(X-L+70+i*(L-140)/8,186,1,()=>rosette(38,1,'rgba(180,125,35,.85)',2,8))}
 const e=(x0,y0,x1,y1)=>{const g=c.createLinearGradient(x0,y0,x1,y1);g.addColorStop(0,'rgba(50,22,8,.85)');g.addColorStop(1,'rgba(50,22,8,0)');c.fillStyle=g;c.fillRect(0,0,w,h)};e(0,0,130,0);e(w,0,w-130,0);e(0,0,0,110);e(0,h,0,h-110);const z=c.createLinearGradient(w/2-90,0,w/2+90,0);z.addColorStop(0,'rgba(50,25,10,0)');z.addColorStop(.5,'rgba(50,25,10,.5)');z.addColorStop(1,'rgba(50,25,10,0)');c.fillStyle=z;c.fillRect(w/2-90,0,180,h);c=o;return SHEET}
const KEY=[[0,380,-.03,1.02],[5.6,900,.012,1.12],[10.4,300,-.015,1.06],[14.8,560,.01,1.0],[24,820,-.012,1.1],[29,420,.012,1.04],[35.4,640,-.02,1.0],[42.6,480,0,1.1]];
function page(t,g,dim=0){const T=t+g;let i=0;while(i<KEY.length-2&&T>KEY[i+1][0])i++;const a=KEY[i],b=KEY[i+1],u=ss(a[0],b[0],T),v=n=>lp(a[n],b[n],u);const im=sheet();c.save();c.translate(960,540);c.rotate(v(2));c.scale(v(3),v(3));c.drawImage(im,-960-v(1)+ -20,-540-160-Math.sin(T*.2)*60);c.restore();
 c.fillStyle='rgba(236,208,150,.34)';c.fillRect(-100,-100,2200,1300);if(dim){c.fillStyle=`rgba(34,14,6,${dim})`;c.fillRect(-100,-100,2200,1300)}
 // dust and warm lamp
 const l=c.createRadialGradient(1250,260,60,1250,260,1100);l.addColorStop(0,'rgba(255,240,195,.42)');l.addColorStop(1,'rgba(255,240,195,0)');c.fillStyle=l;c.fillRect(-100,-100,2200,1300)}
const begin=()=>{c.save();c.translate(-420,0)};
const pop=(t,a)=>{const x=(t-a)*1.5;return x<=0?0:1-Math.exp(-5.5*x)*Math.cos(6*x)};
function sepia(x,y,w,h,a=.62){c.save();c.globalCompositeOperation='color';c.globalAlpha*=a;c.fillStyle='#a8743c';c.fillRect(x,y,w,h);c.restore();c.fillStyle='rgba(255,226,170,.10)';c.fillRect(x,y,w,h)}
function tape(x,y,r=0,w=150){at(x,y,1,()=>{c.fillStyle='rgba(236,214,150,.78)';c.fillRect(-w/2,-22,w,44);c.fillStyle='rgba(255,255,255,.22)';c.fillRect(-w/2,-22,w,9);for(const s of[-1,1])for(let i=0;i<5;i++){c.fillStyle='rgba(120,80,30,.18)';c.fillRect(s*w/2-(s>0?5:0),-22+i*9,5,4)}},r)}
function card(x,y,w,h,r,t,a,f,o={}){const k=pop(t,a);if(k<=0)return;at(x,y+(1-cl(k))*90,.72+.28*k,()=>{c.globalAlpha*=cl((t-a)*5);c.save();c.shadowColor='rgba(30,10,0,.6)';c.shadowBlur=36;c.shadowOffsetX=10;c.shadowOffsetY=18;c.fillStyle='#f4e8cc';c.fillRect(-w/2-18,-h/2-18,w+36,h+36+(o.cap?64:0));c.restore();c.save();c.beginPath();c.rect(-w/2,-h/2,w,h);c.clip();f();sepia(-w/2,-h/2,w,h,o.sep??.45);c.restore();c.strokeStyle='rgba(60,30,10,.55)';c.lineWidth=2;c.strokeRect(-w/2,-h/2,w,h);if(o.cap)txt(o.cap,0,h/2+52,o.cs||52,INK,'"Aref Ruqaa"');if(o.tape!==0)tape(0,-h/2-20,-.05);if(o.pin){el(4,-h/2+2,15,15,'rgba(0,0,0,.35)');el(0,-h/2-6,16,16,RED);el(-5,-h/2-11,5,5,'rgba(255,255,255,.7)')}},r+(1-cl(k))*.12)}
// hand-drawn marker strokes
function loop(x,y,a,b,p,col=RED,w=9){if(p<=0)return;c.strokeStyle=col;c.lineWidth=w;c.lineCap='round';c.lineJoin='round';c.globalAlpha*=.9;c.beginPath();const n=90*cl(p);for(let i=0;i<=n;i++){const u=i/90*TAU*1.12-2.2,k=1+.035*Math.sin(u*2.3+1)+i*.0006;c.lineTo(x+Math.cos(u)*a*k,y+Math.sin(u)*b*k)}c.stroke();c.globalAlpha/=.9}
function under(x,y,w,p,col=RED,lw=9){if(p<=0)return;c.strokeStyle=col;c.lineWidth=lw;c.lineCap='round';c.beginPath();for(let i=0;i<=40*cl(p);i++){const u=i/40;c.lineTo(x+w/2-u*w,y+Math.sin(u*5+1)*6-u*6)}c.stroke();if(p>.75){c.beginPath();for(let i=0;i<=30*cl((p-.75)*4);i++){const u=i/30;c.lineTo(x-w*.42+u*w*.75,y+18+Math.sin(u*4)*4)}c.stroke()}}
function thread(x0,y0,x1,y1,p){if(p<=0)return;const n=40*cl(p);for(const[dx,col,w]of[[6,'rgba(40,10,0,.3)',6],[0,'#c22a26',6]]){c.strokeStyle=col;c.lineWidth=w;c.beginPath();for(let i=0;i<=n;i++){const u=i/40;c.lineTo(lp(x0,x1,u)+dx,lp(y0,y1,u)+Math.sin(u*PI)*34+dx)}c.stroke()}el(x0,y0,13,13,RED);if(p>=1)el(x1,y1,13,13,RED)}
const hi=(s,x,y,z,a,t,col=INK,f='"Aref Ruqaa"')=>{const k=cl((t-a)*3);if(k<=0)return;c.save();c.font=`700 ${z}px ${f}`;const w=c.measureText(s).width;c.beginPath();c.rect(x+w/2+30-(w+60)*k,y-z*1.4,(w+60)*k,z*2.4);c.clip();txt(s,x,y,z,col,f);c.restore();return w};
function portrait(w,h){c.fillStyle='#b9a27c';c.fillRect(-w/2,-h/2,w,h);if(faceOK){const s=Math.max(w/face.width,h/face.height);c.drawImage(face,-face.width*s/2,-face.height*s*(window.FY??.5)+(h*((window.FY??.5)-.5)),face.width*s,face.height*s)}}
function bookObj(x,y,s,ang,o=1){ // ang: 0 = facing us
 const w=470,h=680,sp=78,cs=Math.cos(ang),sn=Math.sin(ang);at(x,y,s,()=>{c.save();c.globalAlpha*=.5;c.filter='blur(18px)';el(20,h/2+14,w*.55,30,'#2a0e02');c.filter='none';c.restore();const fw=w*cs,sw=sp*sn,x0=-(fw+sw)/2;
  // spine on the right (Arabic binding)
  c.save();c.translate(x0+fw,0);c.transform(1,-.05*sn,0,1,0,0);c.fillStyle='#1c3a34';c.fillRect(0,-h/2,sw,h);c.fillStyle='#d9ab4a';for(const q of[-.4,-.33,.33,.4])c.fillRect(0,h*q,sw,7);c.restore();
  c.save();c.translate(x0,0);c.transform(cs,.05*sn,0,1,0,0);const g=c.createLinearGradient(0,-h/2,w,h/2);g.addColorStop(0,'#2f5f55');g.addColorStop(1,'#1f443d');c.fillStyle=g;c.fillRect(0,-h/2,w,h);c.fillStyle='rgba(0,0,0,.22)';c.fillRect(w-26,-h/2,7,h);c.strokeStyle='#d9ab4a';c.lineWidth=7;c.strokeRect(24,-h/2+24,w-76,h-48);c.lineWidth=2;c.strokeRect(36,-h/2+36,w-100,h-72);
  const cx=(w-28)/2;c.save();c.beginPath();c.rect(38,40,w-104,h/2-80);c.clip();c.fillStyle=gr(40,260,'#e9b45c','#c8713a');c.fillRect(38,40,w-104,300);el(cx,118,52,52,'#fff0c4');for(let i=0;i<3;i++){c.fillStyle=['#a8562e','#8a4226','#6a2f1e'][i];c.beginPath();c.moveTo(0,400);for(let q=0;q<=w;q+=12)c.lineTo(q,165+i*36+Math.sin(q*.014+i*2)*15);c.lineTo(w,400);c.fill()}c.restore();
  txt('غارودي وسراب',cx,-170,66,'#fff2cf','"Aref Ruqaa"');txt('الحل الصوفي',cx,-66,76,'#fff2cf','"Aref Ruqaa"');c.fillStyle='#d9ab4a';c.fillRect(cx-90,-14,180,4);const sh=c.createLinearGradient(0,0,w,0);sh.addColorStop(0,`rgba(255,255,255,${.16*(1-sn)})`);sh.addColorStop(.5,'rgba(255,255,255,0)');sh.addColorStop(1,`rgba(0,0,0,${.35*sn})`);c.fillStyle=sh;c.fillRect(0,-h/2,w,h);c.restore()})}

S.eyes=(t,d,g)=>{begin();page(t,g,.10);const a=wt(g,0,5),b=wt(g,1,2);
 // torn print of the "strings" relation
 card(980,430,980,560,-.025,t,.25,()=>{c.fillStyle=gr(-280,280,'#2a2450','#7a4a5a');c.fillRect(-490,-280,980,560);for(let r=0;r<3;r++)for(let i=0;i<6;i++)mini(-450+i*70+(r%2)*30,170+r*46,.56+r*.06,'#6a6076',{blind:1,cap:'#b0a8b8'});at(10,250,.98,()=>faker(1,1));limb([[-46,-18],[-120,-50],[-170,0]],26,'#7a2a50');for(let i=0;i<6;i++)str(-178,8,-450+i*70,70,-20,.8);for(let i=0;i<3;i++){c.fillStyle='#203a68';c.fillRect(230+i*18,250-i*38,250-i*30,40)}at(350,170,.56,throne);at(350,176,.8,ruler);limb([[300,40],[240,20],[190,-10]],24,'#24508a');for(const q of[-120,-40,40])str(184,-16,20+q*.4,-130+Math.abs(q),-14,.95,'190,215,255',4)},{sep:.55});
 // eyes of the thinkers: reading glasses circle in, then danger marks
 loop(975,430,300,270,ss(1.1,2.1,t));
 const e=[[330,250,-.1],[1640,240,.08],[1680,690,-.06],[290,700,.07]];e.forEach(([x,y,r],i)=>{const k=pop(t,a-.35+i*.16);if(k>0)at(x,y,k,()=>{c.save();c.shadowColor='rgba(30,10,0,.45)';c.shadowBlur=20;c.shadowOffsetY=9;for(const s of[-1,1]){el(s*86,0,72,64,'rgba(255,250,232,.94)');}c.restore();for(const s of[-1,1]){const lx=(975-x)/60,ly=(430-y)/40;el(s*86+cl(lx,-24,24),cl(ly,-18,18),27,27,INK);el(s*86+cl(lx,-24,24)+8,cl(ly,-18,18)-9,8,8,'#fff');const bl=Math.sin(t*2.1+i)>.985?1:0;if(bl)el(s*86,0,70,62,'#e8cfa0');c.lineWidth=10;c.strokeStyle=INK;c.beginPath();c.ellipse(s*86,0,74,66,0,0,TAU);c.stroke()}P('M-14,-10 Q0,-26 14,-10',0,INK,10);P('M-158,-14 L-196,-40 M158,-14 L196,-40',0,INK,9)},r)});
 const z=pop(t,b-.25);if(z>0)at(975,770,z,()=>{c.save();c.shadowColor='rgba(40,0,0,.5)';c.shadowBlur=22;c.fillStyle=RED;c.beginPath();c.roundRect(-170,-70,340,124,12);c.fill();c.restore();c.lineWidth=5;c.strokeStyle='#ffe3c0';c.strokeRect(-154,-56,308,96);txt('خطر!',0,26,92,'#fff0d8','"Aref Ruqaa"')},-.06);c.restore()};

S.photo=(t,d,g)=>{begin();page(t,g,.12);const a=wt(g,0,5);
 card(560,455,560,720,-.035,t,.1,()=>{at(0,0,1.02+t*.018,()=>portrait(560,720))},{sep:.75});tape(300,130,-.7,130);tape(830,800,-.7,130);
 const k=ss(a-.2,a+.5,t);c.save();c.globalAlpha=.30*k;c.fillStyle='#e8b93c';c.fillRect(1000,290,820*k,0);c.restore();
 hi('مفكر فرنسي',1390,270,76,wt(g,0,2)-.1,t,'#7a3a1c');
 c.save();const hw=780*k;c.fillStyle='rgba(222,170,52,.62)';c.beginPath();c.moveTo(1390+390,350);c.lineTo(1390+390-hw,362);c.lineTo(1390+394-hw,520);c.lineTo(1390+384,508);c.fill();c.restore();
 hi('روجيه جارودي',1390,478,150,a-.1,t,INK);under(1390,560,700,ss(a+.6,a+1.3,t));
 al(ss(a+.5,a+1,t),()=>{c.save();c.direction='ltr';c.textAlign='center';c.font='italic 700 62px Georgia,"Liberation Serif",serif';c.fillStyle='#5a3420';c.fillText('Roger Garaudy',1390,665);c.restore();txt('١٩١٣ – ٢٠١٢',1390,755,62,'#7a3a1c')});
 at(1040,690,ss(.6,1.2,t),()=>{for(const[i,q]of['#27408b','#f4ecd8','#b3201e'].entries()){c.fillStyle=q;c.fillRect(-54+i*36,-36,36,72)}c.strokeStyle='rgba(60,30,10,.5)';c.lineWidth=2;c.strokeRect(-54,-36,108,72)},-.08);c.restore()};

S.book=(t,d,g)=>{begin();page(t,g,.16);const a=wt(g,0,3);
 card(330,440,330,430,-.07,t,-.2,()=>portrait(330,430),{sep:.75,cap:'جارودي',cs:50});
 const e=1-Math.exp(-2.6*Math.max(0,t-.15)),y=lp(-500,455,cl(e*1.02));const l=c.createRadialGradient(1010,450,40,1010,450,620);l.addColorStop(0,'rgba(255,244,205,.75)');l.addColorStop(1,'rgba(255,244,205,0)');c.fillStyle=l;c.fillRect(300,-200,1500,1300);
 bookObj(1010,y,1.02,lp(1.25,.24+.06*Math.sin(t*1.1),cl(e)));
 thread(500,330,770,400,ss(1.2,1.9,t));
 const p=ss(a+.3,a+1.3,t);loop(985,335,265,130,p);
 const an=(s,x,y,b)=>hi(s,x,y,64,b,t,'#7a2018');an('سراب',1580,330,a+.1);an('الحل',1580,440,a+.35);an('الصوفي',1580,550,a+.55);under(1580,600,300,ss(a+1,a+1.6,t));c.restore()};

const dervCard=t=>{c.fillStyle=gr(-230,230,'#262a6a','#a8604a');c.fillRect(-300,-260,600,520);el(0,-40,150,150,'#f6e2b4');at(0,205,.92,()=>dervish(t*4,t))};
S.board=(t,d,g)=>{begin();page(t,g,.14);const w=wt(g,0,3),r=wt(g,0,4),n=wt(g,0,7),m=wt(g,1,0),q=wt(g,1,3);
 const mv=ss(m-.2,m+.8,t);
 card(1560,205,400,280,.04,t,w-.2,()=>{c.fillStyle=gr(-150,150,'#8fb0c8','#e8d8b0');c.fillRect(-210,-150,420,300);P('M-170,-40 L0,-120 L170,-40Z','#efe6d2','#8a7a60',4);c.fillStyle='#d8ccb0';c.fillRect(-170,-40,340,18);for(let i=0;i<6;i++){c.fillStyle='#f4ecd8';c.fillRect(-152+i*56,-22,26,120);c.fillStyle='rgba(60,40,20,.22)';c.fillRect(-136+i*56,-22,10,120)}c.fillStyle='#cfc2a4';c.fillRect(-190,98,380,52)},{cap:'الغرب',pin:1,tape:0});
 card(1560,600,400,280,-.04,t,r-.2,()=>{c.fillStyle=gr(-150,150,'#1c2c5e','#7a4a5a');c.fillRect(-210,-150,420,300);at(0,110,.46,throne);at(0,115,.68,ruler)},{cap:'الأنظمة الحاكمة',pin:1,tape:0,cs:46});
 // civilisational Islam card sits first, then gets covered
 card(430,450,620,500,.03,t,m-.35,()=>{c.fillStyle=gr(-250,250,'#f0c878','#d99a5a');c.fillRect(-320,-260,640,520);rays(0,-20,t,.4,16,600,'255,250,220');at(-190,240,.62,()=>{P('M-120,0 L-120,-240 C-150,-330 -60,-380 0,-450 C60,-380 150,-330 120,-240 L120,0Z','#2f7a6a');P(archD(90,170),'#f6e6b8')});P('M110,240 L110,-90 L100,-90 L125,-170 L150,-90 L140,-90 L140,240Z','#2f7a6a');book(30,170,1.35,'#8a4a2a');at(205,60,1,()=>{for(let i=0;i<10;i++)at(0,0,1,()=>{c.fillStyle='#7a5a2a';c.fillRect(-12,-84,24,30)},i*TAU/10);el(0,0,64,64,'#7a5a2a');el(0,0,26,26,'#e9c07a')},t*.5);at(10,-40,1,()=>{el(0,0,80,80,'rgba(200,150,50,.9)');c.strokeStyle='#6a4318';c.lineWidth=5;for(const R0 of[78,52,26]){c.beginPath();c.arc(0,0,R0,0,TAU);c.stroke()}c.rotate(t*.8);c.beginPath();c.moveTo(-74,0);c.lineTo(74,0);c.stroke()})},{cap:'الإسلام الحضاري الفاعل',pin:1,tape:0,cs:50});
 const sl=ss(q+.75,q+1.45,t),dx=lp(lp(760,1010,mv),450,sl),dy=lp(440,455,mv)-Math.sin(sl*PI)*60;
 thread(1375,200,dx+225,dy-130,ss(n-1.0,n-.3,t));thread(1375,600,dx+225,dy+110,ss(n-.8,n-.1,t));
 card(dx,dy,470,430,-.03+sl*.07,t,n-.7,()=>dervCard(t),{cap:'نمط معين من التصوف',pin:1,tape:0,cs:44});
 if(t>q+1.5)at(dx+30,dy-10,pop(t,q+1.5),()=>{c.strokeStyle=RED;c.lineWidth=9;c.strokeRect(-170,-62,340,120);txt('بديل',0,30,100,RED,'"Aref Ruqaa"')},-.16);c.restore()};

S.mirage=(t,d,g)=>{begin();page(t,g,.10);const a=wt(g,0,8),v=ss(a-.1,a+1.4,t);
 c.save();c.shadowColor='rgba(30,10,0,.6)';c.shadowBlur=40;c.shadowOffsetY=16;c.fillStyle='#efe0ba';c.fillRect(170,70,1580,790);c.restore();
 // draw desert to a layer, then ripple it like heat
 const o=c,L=S.mirage.L||(S.mirage.L=Object.assign(document.createElement('canvas'),{width:1520,height:730}));c=L.getContext('2d');c.setTransform(1,0,0,1,0,0);c.globalAlpha=1;c.fillStyle=gr(0,470,'#e8b868','#f8e6b8');c.fillRect(0,0,1520,730);el(1090,150,72,72,'#fff6d8');glow(1090,150,300,'255,240,190',.6);
 c.fillStyle=gr(440,730,'#d99a54','#8a4a26');c.fillRect(0,440,1520,300);for(let i=0;i<3;i++){c.fillStyle=['#cf8c4a','#b87440','#9a5a32'][i];c.beginPath();c.moveTo(0,740);for(let x=0;x<=1520;x+=20)c.lineTo(x,500+i*70+Math.sin(x*.006+i*2.2)*26);c.lineTo(1520,740);c.fill()}
 al(1-v,()=>{c.fillStyle='#6fc4d8';c.beginPath();c.ellipse(430,472,300,34,0,0,TAU);c.fill();for(const[x,s]of[[250,.62],[560,.7],[640,.5]])at(x,470,s,()=>{P('M-14,0 Q-4,-160 -12,-300 L12,-300 Q16,-160 16,0Z','#6a4226');for(let i=0;i<8;i++)at(0,-300,1,()=>P('M0,0 Q80,-70 160,18 Q90,-20 0,16Z','#4f8a4c'),-PI+i*PI/7)});at(420,466,.44,()=>{P('M-130,0 L-130,-230 C-160,-320 -60,-370 0,-440 C60,-370 160,-320 130,-230 L130,0Z','#3a8a78');P(archD(100,180),'#fff0c0')})});
 const wx=lp(1330,880,ss(0,d,t));at(wx,650-Math.abs(Math.sin(t*3))*5,.86,()=>{stander({robe:'#e9dcc4',back:1,hat:'turban'});limb([[-42,-282],[-110,-290],[-150,-300]],24,'#e9dcc4');P('M70,-320 L84,10',0,'#5a3520',9)});c=o;
 for(let y=0;y<730;y+=5){const k=Math.exp(-(((y-455)/110)**2)),amp=k*(5+34*v*(1-v*.5));c.drawImage(L,0,y,1520,5,200+Math.sin(y*.085+t*5)*amp,100+y,1520,5.5)}
 c.save();c.beginPath();c.rect(200,100,1520,730);c.clip();c.save();c.globalCompositeOperation='color';c.globalAlpha=.28;c.fillStyle='#a8743c';c.fillRect(200,100,1520,730);c.restore();
 if(t>a-.1){const k=ss(a-.1,a+.5,t);al(k,()=>{const M=S.mirage.M||(S.mirage.M=Object.assign(document.createElement('canvas'),{width:1000,height:420})),o2=c;c=M.getContext('2d');c.clearRect(0,0,1000,420);txt('سراب',500,265,290,'#8a1f14','"Aref Ruqaa"');c=o2;for(let y=0;y<420;y+=4)c.drawImage(M,0,y,1000,4,190+Math.sin(y*.05+t*4.5)*(7+9*Math.sin(t*1.3)),150+y,1000,4.6)})}c.restore();
 c.strokeStyle=INK;c.lineWidth=5;c.strokeRect(200,100,1520,730);tape(300,82,-.5);tape(1630,82,.5);c.restore()};

// ink architecture that draws itself
const inkP=(d,p,w=6,col=INK)=>{if(p<=0)return;c.save();c.strokeStyle=col;c.lineWidth=w;c.lineCap=c.lineJoin='round';c.setLineDash([2600*p,9000]);c.stroke(new Path2D(d));c.restore()};
function city(p,fill){const q=i=>cl(p*1.9-i*.13);const B=[['M0,0 L0,-250 L190,-250 L190,0Z','#c9a066'],['M10,-250 C-20,-350 60,-400 95,-470 C130,-400 210,-350 180,-250Z','#3f8a78'],['M250,0 L250,-430 L238,-430 L238,-450 L262,-450 L284,-540 L306,-450 L330,-450 L330,-430 L318,-430 L318,0Z','#d8b47a'],['M380,0 L380,-330 L560,-330 L560,0Z','#b88a5a'],['M600,0 L600,-190 Q690,-300 780,-190 L780,0 M600,0 L780,0','#c9a066'],['M830,0 L830,-380 L960,-380 L960,0Z','#a87a50']];B.forEach(([s,f],i)=>{al(fill*q(i),()=>P(s,f));inkP(s,q(i))});inkP('M420,-280 L420,-220 M470,-280 L470,-220 M520,-280 L520,-220 M420,-170 L420,-110 M470,-170 L470,-110 M520,-170 L520,-110 M870,-330 L920,-330 M870,-270 L920,-270 M870,-210 L920,-210 M870,-150 L920,-150 M640,0 L640,-90 Q690,-160 740,-90 L740,0 M60,0 L60,-110 Q95,-180 130,-110 L130,0',q(6))
 ;inkP('M1010,0 L1010,-560 M1040,0 L1040,-560 M1010,-560 L1040,-520 L1010,-480 L1040,-440 L1010,-400 L1040,-360 L1010,-320 L1040,-280 L1010,-240 L1040,-200 L1010,-160 L1040,-120 L1010,-80 L1040,-40 M1100,-560 L620,-560 L1025,-620 L1100,-560',q(5),5)}
S.build=(t,d,g)=>{begin();page(t,g,.05);const b=wt(g,0,1),m=wt(g,1,0),e=ss(b,d-.2,t),pr=ss(.1,2.3,t);
 // blueprint grid
 c.strokeStyle='rgba(60,31,18,.13)';c.lineWidth=2;for(let i=0;i<24;i++){c.beginPath();c.moveTo(300+i*56,130);c.lineTo(300+i*56,810);c.stroke()}for(let i=0;i<13;i++){c.beginPath();c.moveTo(300,130+i*56);c.lineTo(1600,130+i*56);c.stroke()}
 c.save();c.fillStyle='rgba(246,234,204,.66)';c.fillRect(180,150,1230,662);c.restore();at(250,800,1.08,()=>city(pr,.75*(1-.75*ss(m,m+1.4,t))));inkP('M120,802 L1800,802',ss(0,.8,t),7);
 // hanging load that never lands
 const sw=Math.sin(t*1.7)*.07;at(1010,196,1,()=>{inkP('M0,0 L0,190',ss(1,1.6,t),5);al(ss(1.4,1.8,t),()=>{P('M-60,190 L60,190 L60,262 L-60,262Z','#c08a52',INK,5)})},sw);
 hi('بناء الحضارة',800,122,86,wt(g,0,4)-.1,t,'#7a3a1c');
 // the one who withdraws, tools dropped
 const x=lp(1330,1770,e);at(x,806-Math.abs(Math.sin(t*3.2))*6,1.05,()=>{stander({robe:'#8a6a9a',back:1,hat:'sikke'})},Math.sin(t*3.2)*.02);
 al(ss(b,b+.5,t),()=>{P('M1300,796 L1420,764',0,'#6a4226',13);P('M1405,744 L1446,734 L1456,780 L1414,790Z','#6a6a72',INK,3);for(let i=0;i<5;i++)el(1420+i*62,806,16,6,`rgba(60,31,18,${x>1440+i*62?.4:0})`)});
 // words struck out
 const f=(s,y,wi)=>{const a=wt(g,1,wi);hi(s,1580,y,72,a-.1,t,'#8a1f14');under(1580,y-24,250,ss(a+.5,a+.9,t),RED,8)};f('المادي',250,2);f('والسياسي',360,3);c.restore()};

S.corner=(t,d,g)=>{begin();const m=wt(g,1,1),iso=ss(m-.4,m+1.6,t);page(t,g,lp(.12,.60,iso));
 al(lp(.55,.9,iso),()=>at(80,820,.92,()=>{city(1,.12)}));al(iso,()=>{P('M200,560 L240,640 L215,700 L250,800 M560,470 L530,560 L570,640 M900,520 L930,620 L900,720',0,INK,7)});
 const s=lp(1.12,.80,iso),x=lp(960,1500,iso),y=lp(830,812,iso);
 at(x,y,s,()=>{const p=new Path2D(archD(860,790));c.save();c.shadowColor='rgba(20,6,0,.7)';c.shadowBlur=44;c.fillStyle='#4a2a1c';c.fill(p);c.restore();c.save();c.clip(p);c.fillStyle=gr(-790,0,'#2a1830','#7a4636','#b06a40');c.fillRect(-440,-800,880,810);const gg=c.createRadialGradient(0,-440,20,0,-440,460);gg.addColorStop(0,'rgba(255,205,120,.75)');gg.addColorStop(1,'rgba(255,205,120,0)');c.fillStyle=gg;c.fillRect(-440,-800,880,810);c.fillStyle='#5a2c2a';c.fillRect(-440,-90,880,100);lantern(0,-560,.8,t,300);
  const sw=Math.sin(t*3.3)*.22;for(let i=0;i<5;i++)at(-300+i*150,-86,.82,()=>stander({robe:['#e8dcc4','#c9d3cc','#d9cbb4','#cdbfd0','#e2cdb8'][i],hat:i%2?'cap':'turban',beard:['#3a2620','#8a7a68'][i%2]}),sw+(i-2)*.01);for(let i=0;i<4;i++)at(-240+i*160,-14,.95,()=>stander({robe:['#c9b894','#b8c4bc','#cbb8a0','#bfb0c4'][i],hat:i%2?'turban':'cap',back:1}),-sw);
  c.restore();c.lineWidth=26;c.strokeStyle='#6a4226';c.stroke(p);c.lineWidth=8;c.strokeStyle='#d9ab4a';c.stroke(p)});
 // humming, drawn as ink waves
 al((1-iso*.8)*ss(.4,1,t),()=>{for(const q of[-1,1])for(let i=0;i<4;i++){const k=(i/4+t*.35)%1;c.strokeStyle=`rgba(122,32,24,${Math.sin(k*PI)*.8})`;c.lineWidth=7;c.beginPath();for(let j=0;j<=36;j++){const u=j/36;c.lineTo(960+q*(540+k*300+Math.sin(u*TAU*1.5+t*5)*16),300+u*330)}c.stroke()}});
 al(1-iso,()=>{hi('دندنة',330,260,96,wt(g,0,1)-.1,t,'#7a2018');hi('تطويح',1600,260,96,wt(g,0,2)-.1,t,'#7a2018')});
 if(t>m-.1){const a=wt(g,1,1);al(ss(a,a+.5,t),()=>{c.shadowColor='#1a0804';c.shadowBlur=18;txt('زاوية منعزلة',560,240,120,'#ffe3b0','"Aref Ruqaa"');c.shadowBlur=0});loop(1480,470,365,380,ss(m+.5,m+1.7,t),'#e0483e',10)}c.restore()};
const _r=window.ready;window.ready=(async()=>{const d=await _r;await new Promise(r=>{if(face.complete)r();else{face.addEventListener('load',r);face.addEventListener('error',r)}});return d})();
