CAM.road=[1,460];
const Wd=(k,w)=>CH[k].ws[w].a,GY=842,WX=1180;
// progress along the road: [time, distance]; eased between stops
const PK=[[0,0],[5.4,330],[12.4,1290],[14.2,1700],[17,1950],[20.6,2560],[24.2,2900],[25.4,3060],[27,3060],[31.2,4080],[33.2,4300],[35,4330],[37.4,4960],[40.6,5080],[45.2,6010],[49.4,6010],[52.4,6700],[57.4,6780],[64.4,8000],[80,8000]];
const prog=T=>{let i=0;while(i<PK.length-2&&T>PK[i+1][0])i++;const m=j=>{if(j<=0||j>=PK.length-1)return 0;const a=(PK[j][1]-PK[j-1][1])/(PK[j][0]-PK[j-1][0]),b=(PK[j+1][1]-PK[j][1])/(PK[j+1][0]-PK[j][0]);return a*b<=0?0:2*a*b/(a+b)};const[a,p]=PK[i],[b,q]=PK[i+1],h=b-a,u=cl((T-a)/h),u2=u*u,u3=u2*u;return(2*u3-3*u2+1)*p+(u3-2*u2+u)*h*m(i)+(3*u2-2*u3)*q+(u3-u2)*h*m(i+1)};
const hx=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16)),mx=(a,b,u)=>{const A=hx(a),B=hx(b);return'#'+A.map((v,i)=>Math.round(lp(v,B[i],u)).toString(16).padStart(2,0)).join('')};
// time, sky top, sky mid, horizon, far hill, near hill, ground
const SK=[[0,'#070b24','#16224e','#3c4a7c','#1b2650','#111a3a','#0b1026'],[12,'#070b24','#1a2652','#4a5484','#1b2650','#111a3a','#0b1026'],[15,'#071a1e','#12363a','#3f6a5e','#14383a','#0d2629','#081a1c'],[19.5,'#0e1230','#2a2a5a','#6a5a8a','#28285a','#191a3e','#0e1028'],[27,'#081a38','#1a4668','#5a90a0','#1c4660','#112f46','#0a1c2c'],[33,'#160c34','#46286a','#b0709a','#3c2660','#281a46','#170f2c'],[40,'#0a1c30','#1c4a5c','#80a090','#1e4654','#13303e','#0b1e28'],[47,'#1a1018','#4c2c2a','#b87848','#4a2c2a','#30201e','#1c1212'],[55,'#120408','#4a0e18','#9a2a2a','#380e18','#220a12','#14060a'],[61,'#060a22','#1c2c5e','#6a78a8','#1c2a56','#121c3e','#0a1026'],[69,'#080e30','#26346e','#c88c68','#3a4070','#262a4e','#141830'],[78,'#0c1644','#34407e','#eeb070','#5a5678','#3a3654','#201e34']];
const sky=T=>{let i=0;while(i<SK.length-2&&T>SK[i+1][0])i++;const u=ss(SK[i][0],SK[i+1][0],T);return SK[i].slice(1).map((v,k)=>mx(v,SK[i+1][k+1],u))};
const gt=(s,x,y,z,a,t,out=1e9,col='#ffe6a8',gl='rgba(255,190,90,.75)')=>{const k=ss(a,a+.7,t)*(1-ss(out,out+.7,t));if(k<=0)return;c.save();c.globalAlpha*=k;c.shadowColor=gl;c.shadowBlur=34;txt(s,x,y+(1-ss(a,a+.7,t))*22,z,col,'"Aref Ruqaa"');c.shadowBlur=8;c.shadowColor='rgba(0,0,10,.8)';txt(s,x,y+(1-ss(a,a+.7,t))*22,z,col,'"Aref Ruqaa"');c.restore()};
const hill=(y,a,f,sh,col)=>{c.fillStyle=col;c.beginPath();c.moveTo(-400,1500);for(let x=-400;x<=2320;x+=16){const q=x-sh;c.lineTo(x,y-Math.sin(q*f)*a-Math.sin(q*f*2.3+1.7)*a*.38)}c.lineTo(2320,1500);c.fill()};
const flame=(x,y,s,t,k=1)=>{glow(x,y,300*s*k,'255,185,85',.55*k+.05*Math.sin(t*9));glow(x,y,90*s,'255,235,170',.7*k);at(x,y,s,()=>{P('M-9,-46 L9,-46 L26,-28 L-26,-28Z','#c99a48');P('M-26,-28 L26,-28 L20,30 L-20,30Z',`rgba(255,214,130,${.35+.6*k})`);at(0,24,[k*(1+.08*Math.sin(t*13)),k*(1+.12*Math.sin(t*11+1))],()=>P('M-9,0 C-14,-16 -2,-20 0,-38 C4,-20 14,-16 9,0Z','#fff6d0'));P('M-26,-28 L-20,30 M0,-28 L0,30 M26,-28 L20,30',0,'#7c5a26',3);P('M-23,30 L23,30 L12,44 L-12,44Z','#c99a48')})};
function walker(p,t,{dua=0,still=0,guard=0,lk=1,wind=.2}={}){const ph=p/88*PI,sw=still?0:1,S=Math.sin(ph)*sw,b=Math.abs(Math.cos(ph))*5*sw;
 el(6,4,96,13,'rgba(0,0,10,.45)');for(const q of[1,-1]){const s=S*q,l=Math.max(0,Math.cos(ph)*q)*20*sw,fx=-s*50+q*8*(1-sw);c.strokeStyle=q>0?'#cbbfa6':'#8a806e';c.lineWidth=22;c.lineCap='round';c.beginPath();c.moveTo(0,-120);c.quadraticCurveTo(-s*22-8,-70,fx,-14-l);c.stroke();P(`M${fx+14},${-l} L${fx-30},${-l} Q${fx-30},${-l-15} ${fx-8},${-l-19} L${fx+13},${-l-19}Z`,'#4a2f1e')}
 // staff with the lantern, on the road ahead of him
 const sx=lp(-88+S*10,-150,dua);if(true){P(`M${sx},4 L${sx+4},-372 C${sx+4},-404 ${sx-44},-404 ${sx-44},-376`,0,'#7a4f2a',9);str(sx-44,-376,sx-44,-346,0,1,'190,150,80',3);flame(sx-44+Math.sin(t*2)*3,-298,1,t,lk)}
 at(0,-b,1,()=>{const w=Math.sin(t*2.4)*7+wind*46;
  P(`M20,-292 C62,-240 ${72+w},-120 ${88+w*1.6},-34 L${34+w},-26 L0,-150Z`,'#1f5a4a');
  P(`M-34,-290 Q4,-312 38,-288 L${60+S*8},-34 Q6,-18 ${-54+S*8},-36Z`,'#efe4cc');P(`M8,-300 Q28,-300 38,-288 L${60+S*8},-34 L${20+S*8},-27Z`,'rgba(60,40,60,.28)');
  P(`M34,-294 C10,-312 -20,-304 -36,-288 L-44,-200 L-26,-206 L-12,-284 L16,-284 L34,-40 L${62+S*6},-44Z`,'#2f7a62');
  el(-8,-326,27,31,'#d9a27a');P('M-37,-322 C-42,-290 -34,-262 -16,-262 C2,-262 16,-286 18,-318 C4,-304 -14,-306 -26,-316Z','#4a3a34');
  el(-6,-352,37,20,'#fbf4e2');el(-4,-364,29,16,'#efe4cc');P('M-40,-350 Q-6,-332 30,-350 M-36,-360 Q-4,-344 28,-362',0,'#cbbd9c',3);el(-2,-378,9,7,'#a8322a');
  if(dua>0){for(const q of[-1,1])limb([[q*26,-276],[lp(-40,-62+q*22,dua),lp(-220,-232,dua)],[lp(-80,-52+q*22,dua),lp(-240,-322,dua)]],22,q>0?'#e2d5b8':'#efe4cc')}
  else{limb([[22,-274],[lp(34+S*26,-30,guard),-214],[lp(34+S*48,-108,guard),lp(-168,-300,guard)]],22,'#e2d5b8');limb([[-20,-274],[-52,-222],[sx+4,-232]],23,'#efe4cc')}})}
const ghost=(x,y,s,o,a,f=1)=>at(x,y,[s*f,s],()=>al(a,()=>stander(o)));
const mist=(t,sh,n,y,a,rgb)=>{for(let i=0;i<n;i++){const x=((R(i)*2600+sh*(.7+.5*R(i+9))+t*(14+R(i+3)*26))%2700)-380,g=c.createRadialGradient(0,0,10,0,0,300);g.addColorStop(0,`rgba(${rgb},${a*(.5+.5*R(i+5))})`);g.addColorStop(1,`rgba(${rgb},0)`);at(x,y+R(i+7)*190-60,[1.4,.42],()=>{c.fillStyle=g;c.fillRect(-300,-300,600,600)})}};
S.road=(t,d,g)=>{begin();const T=t+g,p=prog(T),K=sky(T),X=q=>WX-(q-p),vis=(q,m=700)=>{const x=X(q);return x>-m&&x<1920+m};
 const end=ss(Wd(18,0)-.6,Wd(19,0)+.2,T),z=lp(1,.74,end),oy=lp(0,64,end),dk=1-ss(49.9,51.7,T),ox=lp(0,-60,end);
 // sky
 c.fillStyle=gr(-60,GY,K[0],K[1],K[2]);c.fillRect(-200,-200,2400,1500);const st=1-.75*ss(13,15,T)*(1-ss(57,61,T))-.35*ss(74,79,T);
 for(let i=0;i<190;i++){const x=((R(i)*2100+p*.02)%2100)-90,y=R(i+200)*640,a=st*(.35+.65*Math.abs(Math.sin(T*(.5+R(i+50))+i)));el(x,y,1+R(i+80)*2.1,1+R(i+80)*2.1,`rgba(255,246,220,${a*(1-y/800)})`)}
 al(1-ss(13,15,T),()=>at(300+p*.03,190,1.5,()=>{glow(0,0,240,'200,215,255',.3);P(MOON,'#f4ecd0')}));
 // dawn that waits at the end of the road
 const dw=ss(58,78,T);if(dw>0){c.save();c.globalCompositeOperation='lighter';const l=c.createRadialGradient(960,GY+oy-40,20,960,GY+oy-40,1200);l.addColorStop(0,`rgba(255,196,116,${.5*dw})`);l.addColorStop(.4,`rgba(255,150,80,${.13*dw})`);l.addColorStop(1,'rgba(255,140,80,0)');c.fillStyle=l;c.fillRect(-200,-200,2400,1500);c.restore()}
 // the verse of guidance hangs above: Book and Sunnah
 c.save();c.translate(960+ox,GY+oy);c.scale(z,z);c.translate(-960,-GY);
 hill(690,70,.0021,p*.12,K[3]);hill(770,46,.0036,p*.3,K[4]);
 mist(T,p*.4,7,780,.10,'190,205,235');
 // graves in the murk
 const G0=2420;if(vis(G0,1100)){const x=X(G0),m=ss(12.6,14.6,T);glow(x-60,GY-160,560,'90,200,140',.34*m);at(x-140,GY+2,1.15,()=>{P('M-150,0 L-150,-170 L150,-170 L150,0Z','#1c4440');P('M-120,-170 C-150,-270 -50,-310 0,-360 C50,-310 150,-270 120,-170Z','#235a50');P(archD(96,130),'#8fe0a0');P('M0,-360 L0,-396',0,'#5a9a80',5);for(let i=0;i<5;i++)P(`M${-130+i*58},-170 l24,0 l-12,34Z`,['#8a4a3a','#8a7a3a','#3a6a8a'][i%3])});
  for(let i=0;i<4;i++)at(x+130+i*88+(i>1?50:0),GY+4,1,()=>{P('M-26,0 L-26,-64 Q0,-94 26,-64 L26,0Z',i%2?'#2a4a48':'#234240')});
  const bw=i=>.45+.16*Math.sin(T*2.2+i*1.3);for(let i=0;i<4;i++)at(x+60+i*84,GY+12,.72,()=>al(.96,()=>{stander({robe:['#33514c','#3d4a56','#4a4a44','#2f4a54'][i],hat:i%2?'cap':'turban',back:1});limb([[-30,-270],[-86,-262],[-118,-286]],22,'#33514c','#8a7a68')}),-bw(i));
  gt('جهالات العوام',x+30,GY-520,104,Wd(4,3)-.1,T,17,'#c8f0c8','rgba(60,160,110,.8)')}
 // ground, with the road
 hill(GY+4,5,.004,p,K[5]);
 const CH0=3170,CH1=4010;c.save();c.beginPath();c.rect(-400,GY-6,2800,34);c.clip();for(let i=-2;i<40;i++){const x=((i*74+p)%2960)-420;P(`M${x},${GY+18} l40,0`,0,'rgba(255,225,170,.16)',4)}c.restore();
 for(let i=0;i<26;i++){const q=((i*117+p)%3040)-460;el(q,GY+30+R(i)*60,6+R(i+4)*14,3+R(i+4)*5,'rgba(255,255,255,.05)')}
 // three lamps, three masters
 [[640,'الجنيد',Wd(2,1)],[1060,'الغزالي',Wd(2,2)],[1500,'ابن عطاء الله',Wd(3,0)]].forEach(([q,s,a],i)=>{if(!vis(q))return;const x=X(q),k=ss(a-.15,a+.6,T);P(`M${x-26},${GY+4} L${x+26},${GY+4} L${x+9},${GY-26} L${x-9},${GY-26}Z`,'#3a3044');P(`M${x},${GY-20} L${x},${GY-330}`,0,'#4a3c4c',11);P(`M${x-34},${GY-330} L${x+34},${GY-330}`,0,'#4a3c4c',8);if(k>0){const l=c.createLinearGradient(0,GY-370,0,GY);l.addColorStop(0,`rgba(255,205,120,${.34*k})`);l.addColorStop(1,'rgba(255,205,120,0)');P(`M${x-24},${GY-350} L${x+24},${GY-350} L${x+190},${GY+6} L${x-190},${GY+6}Z`,l)}flame(x,GY-378,1.25,T+i,k);gt(s,x,GY-480,100,a-.05,T)});
 // smoke that spells the ambiguous words, then thins out before the lamp
 {const a=Wd(5,4),o=20.3,x=X(2960)+140;for(const[s,dy,b]of[['الحلول',-430,a],['وحدة الوجود',-290,Wd(5,5)]]){const k=ss(b-.3,b+.5,T)*(1-ss(o-.4,o+.9,T));if(k>0){const e=ss(o-.4,o+1,T);c.save();c.globalAlpha=k;for(let i=0;i<5;i++){c.globalAlpha=k*(i?.16:.92-.5*e);const w=(i?14:0)+e*90;txt(s,x+Math.sin(T*1.3+i*2)*w,GY+dy+Math.cos(T*1.1+i*1.7)*w*.5-e*50,132+i*3,i?'#a99ad0':'#d8ccf0','"Aref Ruqaa"')}c.restore()}}
  const f=ss(16.4,18,T)*(1-ss(19.9,21.4,T));if(f>0){c.save();c.globalCompositeOperation='lighter';const q=ss(17,19.4,T),r=130;for(const[s,rgb]of[[-1,'150,110,230'],[1,'110,150,230']])glow(x+s*lp(260,40,q),GY-370,r*2.4,rgb,.32*f);c.restore()}}
 // wind against the flame
 const wd=ss(20.6,21.6,T)*(1-ss(23.6,24.6,T));if(wd>0)for(let i=0;i<22;i++){const x=((R(i)*2600+T*(900+R(i+3)*500))%2700)-400,y=300+R(i+6)*520;c.strokeStyle=`rgba(210,225,255,${.32*wd*R(i+2)+.05*wd})`;c.lineWidth=3;c.beginPath();c.moveTo(x,y);c.bezierCurveTo(x+80,y-16,x+160,y+16,x+260,y-4);c.stroke()}
 gt('سلامة دينه',620,300,150,Wd(6,6)-.1,T,24.5);
 // the balance bridge
 const cx=X((CH0+CH1)/2),hw=(CH1-CH0)/2,lev=ss(Wd(7,3)-.2,Wd(7,3)+1,T),wob=(1-lev)*(.16+.02*Math.sin(T*2.4))+Math.sin((T-Wd(7,3)-1)*5)*.014*lev*Math.exp(-Math.max(0,T-Wd(7,3)-1)*1.6);
 if(cx>-900&&cx<2800){c.fillStyle=gr(GY,GY+330,K[1],'#04060f');c.beginPath();c.moveTo(cx-hw,GY-10);c.lineTo(cx-hw+34,1500);c.lineTo(cx+hw-34,1500);c.lineTo(cx+hw,GY-10);c.fill();P(`M${cx-46},1500 L${cx-20},${GY+16} L${cx+20},${GY+16} L${cx+46},1500Z`,'#6a5030');
  P(`M${cx},${GY} L${cx},${GY-420}`,0,'#b8892e',16);el(cx,GY-436,20,20,'#ffd97a');glow(cx,GY-436,200*lev+40,'255,210,120',.5*lev);
  at(cx,GY-400,1,()=>{P('M-250,0 Q0,-26 250,0',0,'#d9ab4a',13);for(const s of[-1,1])at(s*250,0,1,()=>{P('M0,0 L-78,150 M0,0 L78,150',0,'#8a6a34',4);P('M-94,150 Q0,212 94,150Z','#d9ab4a');gt(s>0?'أقواله':'أفعاله',0,132,60,s>0?Wd(7,1)-.1:Wd(7,2)-.1,T)},wob)},-wob);
  at(cx,GY+2,1,()=>{P(`M${-hw-6},0 L${hw+6},0 L${hw+6},24 L${-hw-6},24Z`,'#b8862e');P(`M${-hw-6},0 L${hw+6},0`,0,'#ffd97a',5);for(let i=0;i<21;i++)P(`M${-hw+i*hw/10},2 l0,20`,0,'rgba(60,30,10,.45)',4)},-wob*.62);
  gt('ميزان الشرع',cx,GY-505,120,Wd(7,3)-.05,T)}
 // the glittering claim, outshone by Book and Sunnah
 {const a=Wd(8,7),b=Wd(9,1),x=X(4990),k=ss(28.8,30.6,T),o=ss(b+.5,b+1.7,T);if(x>-700&&k*(1-o)>0){al(k*(1-o),()=>at(x,GY-180,1+.25*o,()=>{glow(0,-120,460,'220,120,230',.4);for(let i=0;i<9;i++)at(0,-120,1,()=>{c.strokeStyle=`rgba(${i%2?'255,170,230':'150,220,255'},${.5+.3*Math.sin(T*3+i)})`;c.lineWidth=4;c.beginPath();c.ellipse(0,0,120+i*17+Math.sin(T*2+i)*10,200+i*9,0,0,TAU);c.stroke()},Math.sin(T*.8+i)*.09);P('M-100,60 L-100,-140 C-100,-250 -30,-280 0,-330 C30,-280 100,-250 100,-140 L100,60Z','rgba(255,220,250,.55)');for(let i=0;i<26;i++){const q=(T*.6+R(i))%1;el((R(i+7)-.5)*420,-350*q+80,4*(1-q)+1,4*(1-q)+1,'rgba(255,240,255,.9)')}}));gt('الكشف',x,GY-290,140,a-.15,T,b+.5,'#fff0ff','rgba(200,60,200,.9)')}
  if(o>0&&o<1&&x>-700)for(let i=0;i<34;i++){const an=R(i)*TAU,r=o*(160+R(i+3)*420);at(x+Math.cos(an)*r,GY-300+Math.sin(an)*r+o*o*160,1-o,()=>P('M-16,-10 L18,-4 L4,18Z',i%2?'#ffc0f0':'#b0e0ff'),an+o*5)}
  const h=ss(b-.5,b+.6,T)*(1-ss(35.6,37,T));if(h>0){const y=lp(420,250,ss(b-.5,b+.6,T));al(h,()=>{at(640,y,1,()=>rays(0,0,T,.42,20,1300,'255,232,160'));glow(640,y,420,'255,235,170',.7);book(640,y,2.5,'#2f6a5a')})}gt('الكتاب والسنة',640,480,130,Wd(9,2)-.15,T,35.6)}
 // obligations: pushed, tottering, and standing again
 [['الصلاة',5330],['الزكاة',5560],['الصيام',5790],['الحج',6020]].forEach(([s,q],i)=>{if(!vis(q)||dk<=0)return;const a=Wd(10,2)+i*.16,bk=Wd(11,0)+.1+i*.13,f=ss(a,a+1.1,T)*(1-ss(bk,bk+.8,T)),w=T>bk+.8?Math.sin((T-bk-.8)*9)*.03*Math.exp(-(T-bk-.8)*3):0,on=ss(bk+.3,bk+1,T);at(X(q)+58,GY+4,1,()=>at(-58,0,1,()=>{c.globalAlpha*=dk;glow(0,-240,300,'255,210,130',.4*on);P('M-66,0 L66,0 L58,-26 L-58,-26Z M-60,-400 L60,-400 L68,-430 L-68,-430Z','#d8c49a');c.fillStyle=gr(-400,-26,'#efe0b8','#b89c6a');c.fillRect(-46,-400,92,374);for(const e of[-26,0,26])P(`M${e},-392 L${e},-34`,0,'rgba(90,60,30,.25)',5);at(0,-212,1,()=>txt(s,0,22,76,'#5a2a10','"Aref Ruqaa"'),-PI/2)}),(f*.46+w))});
 {const a=Wd(10,2),k=Wd(11,0);gt('سقوط التكاليف؟',600,250,128,a-.1,T,k-.1,'#ffb8a0','rgba(200,40,20,.8)');gt('لا تسقط عن أحد',600,250,128,k+.45,T,42.2)}
 // Malik's rule cut in the rock
 {const q=6610,x=X(q),h=Wd(12,2),W3=[['من تصوف',Wd(13,0),-330],['ولم يتفقه',Wd(13,2),-190],['فقد تزندق',Wd(13,4),-50]];if(vis(q,800)&&dk>0)at(x,GY+4,1,()=>{c.globalAlpha*=dk;c.save();c.shadowColor='rgba(0,0,0,.6)';c.shadowBlur=40;P('M-470,0 L-490,-210 L-440,-420 L-330,-560 L-120,-610 L110,-590 L310,-560 L430,-430 L470,-210 L450,0Z','#6a4a3a');c.restore();P('M-440,-420 L-330,-560 L-120,-610 L110,-590 L310,-560 L280,-520 L-100,-560 L-300,-510Z','#a87a58');P('M430,-430 L470,-210 L450,0 L380,0 L400,-220Z','rgba(20,8,8,.35)');P('M-400,-300 l50,60 l-20,70 M330,-120 l-40,50 l20,50',0,'rgba(20,8,8,.4)',5);
   const cv=(s,y,z,a)=>{const k=ss(a-.1,a+.5,T);if(k<=0)return;al(k,()=>{txt(s,3,y+4,z,'rgba(255,200,140,.35)','"Aref Ruqaa"');c.save();c.shadowColor='rgba(255,170,70,.95)';c.shadowBlur=26*k;txt(s,0,y,z,'#ffdf9a','"Aref Ruqaa"');c.restore()});if(k<1)for(let i=0;i<12;i++)el((.5-k)*560+(R(i+T*30|0)-.5)*70,y-30+(R(i+9)*k*110),4,4,'rgba(255,210,120,.9)')};
   cv('الإمام مالك',-462,74,h);P(`M-160,-436 L160,-436`,0,`rgba(255,210,130,${.6*ss(h+.3,h+.9,T)})`,3);for(const[s,a,y]of W3)cv(s,y,128,a)})}
 // blind following: the throne's shadow and its strings
 const cut=Wd(16,0)-.15,fa=ss(50.6,53,T)*(1-ss(cut,cut+1.5,T));
 if(fa>0){const x=520;al(fa,()=>{glow(x,GY-420,620,'220,40,40',.34);at(x,GY+10,1.9,()=>{P('M-130,0 L-130,-250 L-150,-300 L-90,-280 L0,-350 L90,-280 L150,-300 L130,-250 L130,0Z','#1c060c');P('M-70,-6 C-90,-120 -60,-206 0,-210 C60,-206 90,-120 70,-6Z','#0c0206');el(0,-236,30,34,'#0c0206');el(0,-262,44,22,'#0c0206');limb([[40,-190],[110,-210],[128,-262]],24,'#0c0206','#0c0206');limb([[-40,-190],[-110,-210],[-128,-262]],24,'#0c0206','#0c0206');P('M66,-292 L196,-272 M-196,-272 L-66,-292',0,'#3a1016',9)})});
  const F=[[250,GY+6],[790,GY+6]];for(const[i,[q,y]]of F.entries())ghost(q,y,.74,{robe:'#2c1820',hat:i?'cap':'turban',back:1},fa*.95);
  const sp=ss(Wd(14,7)-.7,Wd(14,8)+.2,T),sn=ss(cut,cut+.7,T);const Q=[[620,GY-540,WX-6,GY-372],[700,GY-530,WX+24,GY-276],[800,GY-512,WX-80,GY-236],[330,GY-530,250,GY-250],[640,GY-520,790,GY-250]];c.lineCap='round';for(const[i,[a,b,e,f]]of Q.entries()){const u=i<3?sp:fa;if(u<=0)continue;const r=i<3?sn:sn*.9;c.strokeStyle=`rgba(255,${i<3?90:60},${i<3?80:60},${(1-r)*.95*(i<3?1:.6)})`;c.lineWidth=5;c.beginPath();const E=[lp(a,e,u),lp(b,f,u)];c.moveTo(a,b);c.quadraticCurveTo((a+E[0])/2,(b+E[1])/2-30+r*140,lp(E[0],a,r*.75),lp(E[1],b+260,r*.75));c.stroke();if(i<3&&sn>0&&sn<1)glow(e,f,150*(1-sn),'255,240,190',.9)}}
 gt('التبعية المطلقة',620,190,140,Wd(14,7)-.1,T,cut,'#ffc0b0','rgba(220,30,30,.9)');
 // people and saints are passed by, none is asked
 for(let i=0;i<5;i++){const q=7130+i*190,x=X(q);if(x>-300&&x<2300&&T>56)ghost(x,GY-4,.86,{robe:['#4a5688','#58608e','#3e4a7c'][i%3],hat:i%2?'cap':'turban',beard:'#8a90b8',long:i%2},.55*ss(57.8,59,T)*(1-ss(63.4,66,T)))}
 mist(T,p*1.1,9,870,.12+.16*ss(13,14.5,T)*(1-ss(19.5,21.5,T)),T>12&&T<17?'140,210,170':'200,205,235');
 // the traveller
 const v=(prog(T+.05)-prog(T-.05))/.1,du=ss(Wd(18,0)-.3,Wd(18,0)+1.1,T),gd=ss(21.3,22,T)*(1-ss(24,24.8,T)),lk=lp(1,.45,ss(20.9,21.5,T)*(1-ss(22.2,23.2,T))*(.8+.2*Math.sin(T*17)));
 const onB=p>CH0&&p<CH1;at(WX,GY+4,1,()=>{const k=cl(v/70);walker(p,T,{dua:du,still:k<.04,guard:gd,lk,wind:.2+.8*wd+k*.25})});
 c.restore();
 // the hadith, written in light
 if(end>0){const A=Wd(19,0),B=Wd(20,0);at(960,320,1,()=>rays(0,0,T,.10*ss(A-.5,A+2,T),22,1300,'255,226,160'));glow(960,380,760,'255,200,120',.12*ss(A-.6,A+1,T));
  const L=(s,y,z,a,d)=>{const k=cl((T-a)/d);if(k<=0)return;c.save();c.font=`700 ${z}px "Aref Ruqaa"`;const w=c.measureText(s).width,x0=960+w/2+40,e=x0-(w+80)*k;c.save();c.beginPath();c.rect(e,y-z*1.5,x0-e,z*2.6);c.clip();c.shadowColor='rgba(255,190,80,.95)';c.shadowBlur=46;txt(s,960,y,z,'#fff2cc','"Aref Ruqaa"');c.shadowBlur=14;txt(s,960,y,z,'#fffaf0','"Aref Ruqaa"');c.restore();if(k<1){glow(e,y-z*.25,170,'255,235,170',.9);for(let i=0;i<16;i++){const u=(T*1.4+R(i))%1;el(e+(R(i+3)-.1)*170*u,y-z*.3+(R(i+5)-.5)*190*u,4*(1-u)+1,4*(1-u)+1,`rgba(255,236,180,${1-u})`)}}c.restore()};
  al(ss(Wd(18,1),Wd(18,1)+.7,T),()=>{c.shadowColor='rgba(255,190,90,.8)';c.shadowBlur=26;txt('قال رسول الله ﷺ',960,96,62,'#ffe6a8')});L('إذا سألتَ فاسألِ اللهَ',322,166,A-.1,2.6);L('وإذا استعنتَ فاستعنْ باللهِ',518,166,B-.1,3.0);
  for(let i=0;i<40;i++){const u=(T*.09+R(i))%1;el(200+R(i+20)*1520+Math.sin(T+i)*20,900-u*860,2.4,2.4,`rgba(255,226,160,${.7*Math.sin(u*PI)*ss(A-1,A+1,T)})`)}}
 c.restore()};
