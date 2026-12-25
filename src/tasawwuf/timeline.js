// seg: scene, start, dur, chunks (each: words shown together). *x* = gold. times spread by word length; override with NARR
const SEG=[
 {s:'title',c:['حين تُذكر كلمة|1.9','*«الصوفية»*|1.9|hero','تتقافز إلى الأذهان *صورٌ متناقضة*|3.0']},
 {s:'dervish',c:['*دراويش* يدورون في *حلقات الذكر* تقرباً لله|4.6']},
 {s:'shrine',c:['وحشود تتزاحم حول *الأضرحة* طلباً *للمدد*|4.6']},
 {s:'circle',c:['ومريدون يلتفون حول *شيخ الطريقة* يجهرون *بالأوراد*|4.9']},
 {s:'script',c:['وشيوخ يكتبون *طلاسم باطنية* عن *«وحدة الوجود»*..|5.2']},
 {s:'doors',c:['فما هو *التصوف الحقيقي*؟|3.0','وكيف نميزه عن *التصوف المزيف*؟|3.6']},
 {s:'journey',c:['وكيف تحولت رحلة البحث عن *صفاء الروح* و*خلاص النفس*|5.6']},
 {s:'threads',c:['إلى قضية معقدة تتقاطع فيها *الفلسفة بالخرافة*|4.4','و*العرفانية الغنوصية* *بالشريعة*|3.4','و*السياسة* بطقوس *الموالد* وشطحات *الدراويش*|4.3']},
 {s:'scale',c:['بل وتتأرجح بين *خيانة الأمة*|3.0','و*الجهاد في سبيل الله*؟...|3.2']},
 {s:'eye',c:['*افتحوا بصائركم*|3.3']},
 {s:'book',c:['فهذه *الرسالة* قد تغير الكثير من *أفكاركم* و*تصوراتكم*|7.2']},
];
let T=0;const CH=[];
for(const g of SEG){g.t0=T;for(const k of g.c){const[x,d,m]=k.split('|');let gold=false;
 const ws=x.split(' ').map(w=>{const n=(w.match(/\*/g)||[]).length;const parts=[];let cur='';for(const ch of w){if(ch=='*'){if(cur)parts.push([cur,gold]);cur='';gold=!gold}else cur+=ch}if(cur)parts.push([cur,gold]);
  return{t:w.replace(/\*/g,''),gold:parts.some(p=>p[1])}});
 const L=ws.reduce((a,w)=>a+w.t.length+2,0);let a=T+.12;const span=(+d)*.74;for(const w of ws){w.a=a;a+=span*(w.t.length+2)/L}
 CH.push({t0:T,t1:T+ +d,ws,hero:m=='hero'});T+= +d}g.t1=T}
const DUR=T;
