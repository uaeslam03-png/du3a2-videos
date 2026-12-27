const SEG=[
 {s:'split',c:['كانت بداية الانحراف ده ظهور ما يُعرف بـ *«التصوف الفلسفي»*|5.8']},
 {s:'early',c:['فبرزت *مفاهيم خطيرة* لم يعرفها *الرعيل الأول*|5.0']},
 {s:'hulul',c:['زي عقيدة *«الحلول»*|2.4','أي حلول الخالق في المخلوق|3.4']},
 {s:'wahda',c:['و*«وحدة الوجود»*|2.3','اللي بتنفي *الفاصل* بين الخالق والمخلوق|3.7','وتعتبر أن كل ما في الكون هو *تجلٍّ لذات واحدة*|4.8']},
 {s:'names',c:['الأفكار دي روّج لها *أقطاب الصوفية*|3.0','زي *ابن عربي* و*ابن سبعين* و*السهروردي*|4.8']},
 {s:'clash',c:['وفتحت *باب واسع*|2.4','*للصدام العنيف* مع *الفقهاء وعلماء الكلام*|5.8']},
];
let T=0;const CH=[];
for(const g of SEG){g.t0=T;for(const k of g.c){const[x,d,m]=k.split('|');let gold=false;
 const ws=x.split(' ').map(w=>{const n=(w.match(/\*/g)||[]).length;const parts=[];let cur='';for(const ch of w){if(ch=='*'){if(cur)parts.push([cur,gold]);cur='';gold=!gold}else cur+=ch}if(cur)parts.push([cur,gold]);
  return{t:w.replace(/\*/g,''),gold:parts.some(p=>p[1])}});
 const L=ws.reduce((a,w)=>a+w.t.length+2,0);let a=T+.12;const span=(+d)*.74;for(const w of ws){w.a=a;a+=span*(w.t.length+2)/L}
 CH.push({t0:T,t1:T+ +d,ws,hero:m=='hero'});T+= +d}g.t1=T}
const DUR=T;
