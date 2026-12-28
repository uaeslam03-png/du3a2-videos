const SEG=[
 {s:'islands',c:['علشان كده *الشيعة* بينظروا *للصوفية*|3.0','على إنهم *امتداد طبيعي* ليهم|2.6','داخل *المجتمعات السنية*|2.6']},
 {s:'bridge',c:['وإنهم في الحقيقة *جسر* يمهد *للتشيع*|4.4']},
 {s:'tanta',c:['ومن أبرز النماذج اللي أثارت *جدل واسع* في المسألة دي|4.2','قصة *السيد أحمد البدوي* في مصر|4.2']},
 {s:'qutb',c:['فبينما يراه أتباع الطرق الصوفية *قطب من أقطاب الولاية*|5.2']},
 {s:'witness',c:['تشير *شهادات تاريخية* ومؤرخون معاصرون له|4.4']},
 {s:'dai',c:['إلى أنه كان *داعية شيعي باطني*|4.0']},
 {s:'fatimid',c:['جاء *لتهيئة المجتمع المصري*|3.0','لعودة *الدولة الفاطمية*|3.6']},
 {s:'abaya',c:['متستراً بعباءة *الزهد والتصوف*|5.0']},
];
let T=0;const CH=[];
for(const g of SEG){g.t0=T;for(const k of g.c){const[x,d,m]=k.split('|');let gold=false;
 const ws=x.split(' ').map(w=>{const n=(w.match(/\*/g)||[]).length;const parts=[];let cur='';for(const ch of w){if(ch=='*'){if(cur)parts.push([cur,gold]);cur='';gold=!gold}else cur+=ch}if(cur)parts.push([cur,gold]);
  return{t:w.replace(/\*/g,''),gold:parts.some(p=>p[1])}});
 const L=ws.reduce((a,w)=>a+w.t.length+2,0);let a=T+.12;const span=(+d)*.74;for(const w of ws){w.a=a;a+=span*(w.t.length+2)/L}
 CH.push({t0:T,t1:T+ +d,ws,hero:m=='hero'});T+= +d}g.t1=T}
const DUR=T;
