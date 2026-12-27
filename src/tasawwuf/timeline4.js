const SEG=[
 {s:'grip',c:['والأخطر من كل ده،|2.0','هو ترسيخ *السلطة المطلقة* لـ *«شيخ الطريقة»* على أتباعه|4.8']},
 {s:'ghusl',c:['تحت القاعدة الصارمة:|2.2','*«كن بين يدي شيخك* *كالميت بين يدي المُغسِّل»*|5.6']},
 {s:'mind',c:['هذا *الإلغاء التام* *للعقل والإرادة*|4.2']},
 {s:'mass',c:['حوّل ملايين الأتباع إلى *كتلة بشرية*|3.6','قابلة *للتوجيه الأعمى*|3.0']},
 {s:'chain',c:['وهو ما استغلته *السلطة السياسية* بذكاء|4.2']},
 {s:'base',c:['واستثمرته *لتدعيم حكمها*|5.4']},
];
let T=0;const CH=[];
for(const g of SEG){g.t0=T;for(const k of g.c){const[x,d,m]=k.split('|');let gold=false;
 const ws=x.split(' ').map(w=>{const n=(w.match(/\*/g)||[]).length;const parts=[];let cur='';for(const ch of w){if(ch=='*'){if(cur)parts.push([cur,gold]);cur='';gold=!gold}else cur+=ch}if(cur)parts.push([cur,gold]);
  return{t:w.replace(/\*/g,''),gold:parts.some(p=>p[1])}});
 const L=ws.reduce((a,w)=>a+w.t.length+2,0);let a=T+.12;const span=(+d)*.74;for(const w of ws){w.a=a;a+=span*(w.t.length+2)/L}
 CH.push({t0:T,t1:T+ +d,ws,hero:m=='hero'});T+= +d}g.t1=T}
const DUR=T;
