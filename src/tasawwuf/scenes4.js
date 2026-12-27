Object.assign(CAM,{grip:[.9,1070],ghusl:[.9,1080],mind:[.93,1090],mass:[.92,1100],chain:[.88,1065],base:[.9,1080]});
const mix=(a,b,k)=>{const h=s=>[1,3,5].map(i=>parseInt(s.substr(i,2),16)),A=h(a),B=h(b);return`rgb(${A.map((v,i)=>Math.round(lp(v,B[i],k)))})`};
const COL=['#4f86a8','#5f9a6e','#b08a4a','#a8604a','#7a62a8','#4a9a98','#b87a98'];
function mini(x,y,s,col,o={}){at(x,y,s,()=>{P('M-34,-128 Q0,-150 34,-128 L48,0 L-48,0Z',col);P('M8,-138 Q24,-136 34,-128 L48,0 L18,0Z','rgba(0,0,0,.18)');el(0,-166,24,28,o.skin||'#d2a07a');P('M-25,-172 C-25,-204 25,-204 25,-172 Q0,-180 -25,-172Z',o.cap||'#e8e2d4');if(o.blind>0)al(o.blind,()=>{P('M-26,-172 L26,-172 L26,-156 L-26,-156Z','#14060f')})},o.lean||0)}
const str=(x0,y0,x1,y1,sag,a=.6,rgb='255,205,205',w=3)=>{c.strokeStyle=`rgba(${rgb},${a})`;c.lineWidth=w;c.beginPath();c.moveTo(x0,y0);c.quadraticCurveTo((x0+x1)/2,(y0+y1)/2+sag,x1,y1);c.stroke()};

S.grip=(t,d,g)=>{bg('#10040f','#35102c','#6a1f34','#14060e');const m=wt(g,1,2),q=ss(m-.4,m+.7,t),gw=ss(0,d*.8,t),sc=lp(1.75,2.2,gw),fy=1590;
 rays(540,900,t,.08,18,1700,'255,110,110');glow(540,960,900,'230,60,70',.5);for(let i=0;i<20;i++){const k=(R(i)+t*.07)%1;const x=R(i+9)*2300-600,y=1700-k*900,r=150+120*R(i);const z=c.createRadialGradient(x,y,0,x,y,r);z.addColorStop(0,`rgba(20,4,16,${.45*Math.sin(k*PI)})`);z.addColorStop(1,'rgba(20,4,16,0)');c.fillStyle=z;c.fillRect(x-r,y-r,2*r,2*r)}
 const mv=Math.sin(t*2.1)*18*q,HX=lp(230,560,q),HY=s=>lp(1290,960,q)+mv*s;
 // reaching arms go behind the cloak
 for(const s of[-1,1]){const sx=540+s*60*sc,sy=fy-270*sc,hx=540+s*HX,hy=HY(s);c.lineCap='round';c.lineWidth=92;c.strokeStyle='#5a1c40';c.beginPath();c.moveTo(sx,sy);c.quadraticCurveTo(540+s*HX*.62,sy-10,hx,hy);c.stroke();c.lineWidth=70;c.strokeStyle='#7a2a50';c.stroke();el(hx,hy,48,48,'#e8b93c');el(hx+s*26,hy+14,36,34,'#d9a27a');for(let i=0;i<5;i++)limb([[hx+s*26+(i-2)*13,hy+30],[hx+s*26+(i-2)*22,hy+66]],12,'#d9a27a','#d9a27a')}
 at(540,fy,sc,()=>faker(1,1));glow(540,fy-390*sc,260,'255,90,90',.28);
 c.fillStyle=gr(1380,1700,'rgba(16,4,14,0)','rgba(16,4,14,.92)');c.fillRect(-1200,1380,W+2400,1300);
 for(let r=0;r<2;r++)for(const s of[-1,1])for(let i=0;i<5;i++){const x=540+s*(290+i*178+r*85),y=1545+r*85-Math.max(0,mv*s)*(.8+.3*R(i+r*5)),sc2=.72+r*.14,hx=540+s*(HX+26)+(i-2)*22*1,hy=HY(s)+72;
   al(ss(.1+i*.08,.8+i*.08,t),()=>at(x,y,sc2,()=>seated({robe:mix(COL[(i+r*3)%7],'#5a5060',q*.7),hat:['cap','turban'][(i+r)%2],back:1,lean:s*(-.10-.12*q)+Math.sin(t*2.1)*.04*q})));
   if(q>0)al(q,()=>{str(hx,hy,lp(hx,x,q),lp(hy,y-270*sc2,q),-10,.75);glow(lp(hx,x,q),lp(hy,y-270*sc2,q),26,'255,170,170',.7)})}
 dust(t,18,'255,140,130')};

function shroud(){P('M-218,0 C-232,-44 -206,-72 -168,-72 C-136,-72 -122,-54 -98,-58 C-20,-78 110,-68 186,-48 C214,-46 236,-30 228,0Z','#f7f4ec');P('M-218,0 C-120,-22 100,-24 228,0Z','rgba(110,120,160,.25)');for(const x of[-112,10,128])P(`M${x},-62 Q${x+12},-30 ${x+2},0`,0,'#cfc6b4',8);P('M-60,-60 C-10,-46 60,-50 100,-62 M-190,-50 C-176,-34 -160,-30 -140,-34 M40,-20 C90,-28 140,-26 180,-34',0,'rgba(120,125,160,.35)',4)}
S.ghusl=(t,d,g)=>{bg('#0a0e24','#1c2444','#3a3050','#0e0a16');const a=wt(g,1,0),b=wt(g,1,4),A=ss(a-.4,a+.4,t),B=ss(b-.3,b+.5,t),E=ss(b+1.1,d-.2,t);
 // the rule itself, engraved
 const panel=(x,on,cols,rgb,f)=>{at(x,1500,1,()=>{const p=new Path2D();p.roundRect(-440,-690,880,690,26);glow(0,-340,640,rgb,.35*on);c.save();c.clip(p);c.fillStyle=gr(-690,0,...cols);c.fillRect(-450,-700,900,710);f();c.fillStyle=`rgba(8,8,22,${.93*(1-on)})`;c.fillRect(-450,-700,900,710);c.restore();c.lineWidth=16;c.strokeStyle='#4a3626';c.stroke(p);c.lineWidth=8;c.strokeStyle=on>.4?`rgb(${rgb})`:'#8a6a3a';c.stroke(p)})};
 panel(1010,A,['#3a1230','#7a2a3c','#3a1420'],'240,120,120',()=>{glow(190,-330,420,'255,150,100',.5);for(let i=0;i<3;i++){c.fillStyle=['#8a2438','#a8324a','#8a2438'][i];c.fillRect(40+i*28,-44-i*42,400,46);c.fillStyle='#e8b93c';c.fillRect(40+i*28,-44-i*42,400,6)}at(255,-126,1.42,()=>seated({robe:'#7b2f52',vest:'#b98a2e',hat:'turban',tc:'#c9a03c',tcap:'#5a1f4a',beard:'#1d1418',long:1,beads:'#ffd76b'}));
   limb([[170,-360],[60,-400],[-60,-352]],36,'#7a2a50');
   // follower, drained of colour until he is as white and still as the shroud
   at(-190,-26,1.25,()=>{seated({robe:mix('#4f86a8','#f4f1ea',E),hat:'cap',back:1,skin:'#d2a07a',lean:lp(.12+.03*Math.sin(t*1.6),.34,E)})});for(let i=0;i<4;i++)str(-62+i*8,-332,-150-i*34,lp(-300,-250,E)+i*30,12,.55*A)});
 panel(70,B,['#101c3a','#2f4a78','#1a2444'],'150,200,255',()=>{glow(-20,-480,420,'200,225,255',.5);
   at(40,-130,1.35,()=>{stander({robe:'#e4ebf2',hat:'cap',beard:'#5a4a40'});P('M-34,-258 L34,-258 L46,-60 L-46,-60Z','#7fa6c8');limb([[42,-282],[92,-236],[104,-190]],24,'#e4ebf2');limb([[-42,-282],[-92,-240],[-120,-214]],24,'#e4ebf2')});
   at(-134,-430,1,()=>{c.rotate(-.55);P('M-34,-34 L34,-34 Q46,20 24,52 L-24,52 Q-46,20 -34,-34Z','#c9a25a');P('M-34,-20 L-78,-44 L-70,-56 L-30,-38Z','#c9a25a');P('M34,-20 Q74,-10 34,30',0,'#c9a25a',9)});
   c.fillStyle='#7a5434';c.fillRect(-330,-160,660,32);P('M-290,-128 L-250,-128 L-262,0 L-300,0Z M250,-128 L290,-128 L300,0 L262,0Z','#5a3a24');c.fillStyle='#9a6e46';c.fillRect(-330,-160,660,8);
   at(-10,-160,1.38,shroud);
   // water
   c.lineCap='round';for(let i=0;i<4;i++){c.strokeStyle=`rgba(190,225,255,${.75-.13*i})`;c.lineWidth=7-i;c.setLineDash([26,14]);c.lineDashOffset=-t*260+i*13;c.beginPath();c.moveTo(-206+i*4,-444);c.quadraticCurveTo(-240+i*7,-420,-236+i*9,-262);c.stroke();c.setLineDash([])}for(let i=0;i<10;i++){const k=(R(i)+t*1.3)%1;el(-232+Math.cos(i*2)*70*k,-262-Math.sin(k*PI)*34,4,4,`rgba(205,232,255,${1-k})`)}});
 const Q=(s,x,o,col)=>al(o,()=>{c.shadowColor='#000';c.shadowBlur=22;txt(s,x,735+(1-o)*20,86,col,'"Aref Ruqaa"');c.shadowBlur=0});Q('كن بين يدي شيخك',1010,A,'#ffd9b0');Q('كالميت بين يدي المُغسِّل',70,B,'#d4e8ff');
 const I=1-ss(a-.5,a+.1,t);if(I>0)al(I,()=>{glow(540,1130,460,'255,200,130',.5);at(540,1130,1,()=>{rosette(230,ss(0,1.4,t),'#e3b65a',4);P('M0,-150 L110,-104 L110,20 C110,100 40,140 0,160 C-40,140 -110,100 -110,20 L-110,-104Z','#2a1430','#e3b65a',10);txt('قاعدة',0,24,86,'#ffe3a0','"Aref Ruqaa"')})});dust(t,18)};

S.mind=(t,d,g)=>{const a=wt(g,0,3),b=wt(g,0,4),A=ss(a-.25,a+.35,t),B=ss(b-.2,b+.5,t),D=(A+B)/2;bg('#0a0e2c','#232a5e','#4a3560','#120c1e');stars(t,70,1700);c.fillStyle=`rgba(8,6,14,${.55*D})`;c.fillRect(-1200,-400,W+2400,3000);
 const bx=560,by=920,wx=560,wy=1400;rays(bx,by,t,.17*(1-A),20,1600);glow(bx,by,720,'255,215,130',.7*(1-A)+.05);
 for(let i=0;i<26;i++){const k=(R(i)+t*.14)%1,an=-PI*R(i+30),r=300+k*520;al(Math.sin(k*PI)*(1-A),()=>txt(['؟','∴','√','∞','ﻉ','◌','+','△'][i%8],bx+Math.cos(an)*r*1.5,by+Math.sin(an)*r*.55+60,52,'#ffe3a0'))}
 at(540,1240,1.15,()=>{const hd='M-330,360 C-320,170 -190,130 -110,95 L-118,10 C-150,20 -190,14 -200,-20 C-206,-44 -196,-56 -204,-70 C-214,-78 -212,-90 -202,-98 C-214,-104 -212,-118 -206,-128 C-210,-140 -236,-150 -244,-162 C-250,-174 -220,-206 -214,-236 C-220,-380 -110,-450 10,-450 C150,-450 230,-350 214,-220 C204,-130 150,-90 140,-10 C140,60 160,100 220,130 C330,170 380,260 390,360 L390,900 L-330,900Z';
  P(hd,gr(-450,360,mix('#4a5fa8','#3a3640',D),mix('#2a3570','#221e28',D)));P(hd,0,mix('#ffe3a0','#6a6270',D),6)});
 al(1-A*.94,()=>{at(bx,by,1,()=>rosette(170*(1+.02*Math.sin(t*4)),1,'#ffe9b0',5),t*.5);glow(bx,by,250,'255,235,170',.95)});al(1-A,()=>{el(bx,by,112,112,'#fff0b8');c.lineWidth=6;c.strokeStyle='#e3b65a';c.stroke();txt('العقل',bx,by+24,92,'#2a1a50','"Aref Ruqaa"')});
 // will: flame in the chest
 const fl=Math.sin(t*9)*8;al(1-B,()=>{glow(wx,wy,270,'255,140,70',.85);P(`M${wx},${wy-150} C${wx+80+fl},${wy-70} ${wx+84},${wy+20} ${wx},${wy+40} C${wx-84},${wy+20} ${wx-80+fl},${wy-70} ${wx},${wy-150}Z`,'#ff9a48');P(`M${wx},${wy-84} C${wx+40},${wy-40} ${wx+42},${wy+16} ${wx},${wy+30} C${wx-42},${wy+16} ${wx-40},${wy-40} ${wx},${wy-84}Z`,'#ffe6a0');c.shadowColor='#2a1030';c.shadowBlur=20;txt('الإرادة',wx,wy+112,92,'#fff3dc','"Aref Ruqaa"');c.shadowBlur=0});
 // iron cap comes down
 const ky=lp(250,1010,ss(a-.75,a+.1,t))+(t>a+.1?Math.exp(-(t-a-.1)*7)*Math.sin((t-a-.1)*34)*12:0);at(546,ky,1,()=>{str(0,-300,0,-2000,0,1,'120,110,130',14);P('M-296,0 C-300,-210 -170,-318 0,-318 C170,-318 300,-210 296,0Z',gr(-318,0,'#8a8698','#4a4658'));P('M60,-312 C200,-290 300,-200 296,0 L170,0 C180,-150 140,-260 60,-312Z','rgba(10,8,22,.35)');P('M-318,-8 L318,-8 L318,46 L-318,46Z','#6a6678');for(let i=-6;i<=6;i++)el(i*48,19,10,10,'#c4c0d0');P('M-200,-60 C-196,-170 -110,-250 -30,-268',0,'rgba(255,255,255,.35)',14);el(0,-130,46,46,'#2a2634');el(0,-142,17,17,'#c9a25a');P('M-9,-140 L9,-140 L14,-98 L-14,-98Z','#c9a25a')});
 if(t>a)for(let i=0;i<14;i++){const k=((t-a)*.5+R(i))%1;if((t-a)*.5+R(i)<1&&0)continue;const s=i%2?1:-1;al(A*(1-k)*.5,()=>el(546+s*(320+k*120+R(i)*40),1010-k*420,24+50*k,20+44*k,'rgba(170,165,190,.7)'))}
 // chains across the chest
 if(B>0)for(const s of[-1,1])for(let i=0;i<26*B;i++){const u=i/25,x=lp(540-s*560,540+s*560,u),y=lp(1270,1530,u)+Math.sin(u*PI)*26;at(x,y,1,()=>{c.lineWidth=11;c.strokeStyle=i%2?'#8f8ba0':'#b4b0c4';c.beginPath();c.ellipse(0,0,29,i%2?9:17,0,0,TAU);c.stroke()},s*.23)}
 if(B>.7)al((B-.7)*3.3,()=>at(540,1408,1,()=>{P('M-34,-34 L-34,-62 Q-34,-102 0,-102 Q34,-102 34,-62 L34,-34',0,'#b4b0c4',16);c.fillStyle='#c9a25a';c.beginPath();c.roundRect(-58,-40,116,96,14);c.fill();el(0,0,13,13,'#2a1a14');c.fillStyle='#2a1a14';c.fillRect(-5,0,10,30)}));dust(t,20)};

S.mass=(t,d,g)=>{const a=wt(g,0,4),n=wt(g,1,1),G=ss(.5,a+.6,t),sw=ss(n-.25,n+.45,t),back=ss(n+1.05,n+1.7,t),dir=lp(lp(0,1,sw),-1,back);
 bg('#0e0c24','#33244c','#6a4450','#1a0e1a');glow(540,900,900,'255,160,120',.35);c.fillStyle=gr(1080,1920,'#4a3040','#120810');c.fillRect(-1200,1080,W+2400,1200);
 // beam from the pointing hand
 const hx=540+dir*60,hy=850,ax=hx+dir*150;c.save();c.globalCompositeOperation='lighter';const z=c.createRadialGradient(ax,hy,20,ax,hy,1100);z.addColorStop(0,`rgba(255,190,120,${.55*Math.abs(dir)})`);z.addColorStop(1,'rgba(255,190,120,0)');c.fillStyle=z;c.beginPath();c.moveTo(ax,hy);c.lineTo(540+dir*1150-420*dir,1700);c.lineTo(540+dir*1500,1100);c.fill();c.restore();
 for(let r=0;r<8;r++){const y=1130+r*r*6+r*36,s=.42+r*.105,st=s*112,n2=Math.ceil(1250/st);for(let i=-n2;i<=n2;i++){const id=r*61+i+30,off=(r%2)*st/2,w=1-G,x=540+i*st+off+(R(id)-.5)*70*w+dir*46,wv=ss(0,1,Math.abs(dir)*1.0),jy=Math.abs(Math.sin(t*(3+R(id))+id))*12*w+Math.abs(Math.sin(t*5))*7*Math.abs(dir);
   mini(x,y-jy+(R(id+7)-.5)*24*w,s,mix(COL[(id*5+r)%7],['#5d5468','#574e62'][id&1],G),{lean:dir*.17+(R(id+3)-.5)*.16*w,cap:mix(['#e8e2d4','#c9a25a','#8fb8a0','#d8b0a0'][id&3],'#a8a0b0',G),blind:ss(.35+R(id)*.3,.75+R(id)*.3,G)})}}
 // giant sleeve + pointing finger from above
 at(540,300,1,()=>{const e=ss(n-1.1,n-.2,t);c.translate(0,lp(-700,0,e));const ex=dir*60,ey=520;c.lineCap='butt';c.lineWidth=170;c.strokeStyle='#5a1c40';c.beginPath();c.moveTo(-dir*60,-500);c.quadraticCurveTo(-dir*90,220,ex,ey-60);c.stroke();c.lineWidth=130;c.strokeStyle='#7a2a50';c.stroke();at(ex,ey-56,1,()=>{c.fillStyle='#e8b93c';c.beginPath();c.roundRect(-98,-26,196,44,12);c.fill()},-dir*.25);el(ex,ey+24,68,60,'#d9a27a');const an=lp(PI/2,dir>0?.12:PI-.12,Math.abs(dir));limb([[ex,ey+26],[ex+Math.cos(an)*150,ey+26+Math.sin(an)*150]],36,'#d9a27a','#d9a27a');for(let i=0;i<3;i++)el(ex-dir*20+(i-1)*30,ey+66,22,20,'#c48c66')});
 dust(t,14,'255,190,150')};

function ruler(){seated({robe:'#24508a',hat:'',beard:'#2a1c18',vest:'#16315a'});P('M-10,-206 L30,-206 L-22,-40 L-58,-44Z','#e8b93c');el(20,-150,20,20,'#fff0b0');P('M-38,-262 L-46,-322 L-20,-296 L0,-336 L20,-296 L46,-322 L38,-262 Q0,-250 -38,-262Z','#ffcf4a');P('M-38,-272 Q0,-260 38,-272',0,'#b8801c',6);el(0,-284,8,8,'#e0405a')}
function throne(){P('M-190,40 L-190,-420 Q-190,-520 -90,-520 Q0,-640 90,-520 Q190,-520 190,-420 L190,40Z','#c08a2c');P('M-156,40 L-156,-410 Q-156,-480 -80,-484 Q0,-580 80,-484 Q156,-480 156,-410 L156,40Z','#173058');for(const x of[-190,190]){el(x,-440,24,24,'#ffe39a')}at(0,-430,1,()=>rosette(56,1,'#e8b93c',3,8))}
const tag=(s,x,y,a,t,rgb,z=76)=>{const k=spring((t-a)*1.1);if(t>a)at(x,y,k,()=>{glow(0,-20,240,rgb,.3);c.shadowColor='#000';c.shadowBlur=20;txt(s,0,0,z,`rgb(${rgb})`,'"Aref Ruqaa"');c.shadowBlur=0})};
S.chain=(t,d,g)=>{const a=wt(g,0,3),L=ss(a-.5,a+.5,t);bg('#0a0a22','#1e1c48','#3a2446','#0e0814');stars(t,40,1000);c.fillStyle=gr(1500,1920,'#2c1c38','#0c0610');c.fillRect(-1200,1500,W+2400,900);
 const P0=Math.sin(t*2.2),pull=P0*14;
 // ruler, revealed last
 al(lp(.10,1,L),()=>{glow(1220,1000,620,'110,160,255',.55*L);for(let i=0;i<5;i++){c.fillStyle=i%2?'#2a4678':'#203a68';c.fillRect(1220-(330-i*34),1530-i*56,(330-i*34)*2,60);c.fillStyle='#e8b93c';c.fillRect(1220-(330-i*34),1530-i*56,(330-i*34)*2,6)}at(1220,1290,.92,throne);at(1220,1300,1.3,ruler);limb([[1155,1080],[1060,1070],[990,1010+pull]],36,'#24508a')});
 // sheikh
 const sx=440+pull*.8,sy=1560;glow(sx,1300,380,'230,60,80',.4);at(sx,sy,1.32,()=>faker(1,1),P0*.03);limb([[sx-62,sy-360],[sx-170,sy-400],[sx-240,sy-330+pull]],38,'#7a2a50');
 // crowd
 for(let r=0;r<4;r++)for(let i=0;i<8;i++){const x=-520+i*88+(r%2)*40+pull*.6,y=1470+r*52,s=.62+r*.07;mini(x,y,s,(i+r)&1?'#5d5468':'#574e62',{blind:1,cap:'#a8a0b0',lean:P0*.07});if(r==0||(r==1&&i%2))str(sx-250,sy-318+pull,x,y-195*s,-46,.5)}
 al(L,()=>{for(const[ox,oy]of[[0,-440],[-86,-290],[86,-290],[-60,-160]])str(978,1008+pull,sx+ox*1.2,sy+oy*1.25,-40,.95,'190,215,255',4);glow(978,1008+pull,90,'170,205,255',.8)});
 tag('الأتباع',-260,1190,.3,t,'205,196,220');tag('شيخ الطريقة',440,925,.6,t,'255,150,160');tag('السلطة السياسية',1200,685,a-.1,t,'165,205,255',88);dust(t,16)};
S.base=(t,d,g)=>{const a=wt(g,0,1);bg('#0a1030','#22346e','#5a3a5a','#120a18');const cx=540;let lift=0;const T=[0,1,2].map(i=>ss(a-1.0+i*.6,a-.3+i*.6,t));lift=T[0]+T[1]+T[2];const base=1560,hh=128,top=base-lift*hh;
 rays(cx,900,t,.05+.10*T[2],20,1700,'255,205,120');glow(cx,top-240,760,'255,195,100',.35+.25*T[2]);skyline(1500,'#141438');c.fillStyle=gr(1480,1920,'#2c2040','#0c0610');c.fillRect(-1200,1500,W+2400,900);
 // tiers of people carrying the throne
 [0,1,2].forEach(k=>{const w=[650,490,340][k],y=base-k*hh,e=T[k];if(e<=0)return;for(const s of[-1,1]){const ox=s*(1-e)*900;c.save();c.beginPath();c.rect(s<0?cx-w+ox-60:cx+ox,y-hh-60,w+60,hh+80);c.clip();c.fillStyle='#3a3448';c.fillRect(s<0?cx-w+ox:cx+ox-2,y-hh+30,w+2,hh-14);for(let r=0;r<2;r++)for(let i=0;i<Math.ceil(w/54);i++)mini(cx+ox+s*(i*54+27+r*20),y+r*14-2,.62,(i+r)&1?'#5d5468':'#6a6076',{blind:1,cap:'#b0a8b8'});c.restore()}c.fillStyle='#b8842c';c.fillRect(cx-w*e,y-hh-2,2*w*e,16);c.fillStyle='#ffe39a';c.fillRect(cx-w*e,y-hh-2,2*w*e,5)});
 const sh=(t<d-.6&&lift<2.95)?Math.sin(t*40)*2*(lift%1>.05?1:0):0;at(cx+sh,top-14,.82,throne);at(cx+sh,top-2,1.12,ruler);glow(cx,top-370,130,'255,225,130',.6+.2*Math.sin(t*3));
 // sheikhs as the side pillars
 for(const s of[-1,1]){const e=ss(a+.5,a+1.3,t);al(e,()=>at(cx+s*(830+(1-e)*200),1560,1.38,()=>{glow(0,-220,260,'230,60,80',.45);faker(1,1);limb([[-s*56,-282],[-s*120,-330],[-s*150,-400]],25,'#7a2a50')}));if(e>0)for(let i=0;i<7;i++){const k=(i/7+t*.45)%1;al(e*Math.sin(k*PI),()=>coin(lp(cx+s*180,cx+s*740,k),lp(top-190,1130,k)-Math.sin(k*PI)*150,17,Math.cos(t*7+i)))}}
 dust(t,26,'255,215,140')};
