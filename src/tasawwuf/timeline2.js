const SEG=[
 {s:'three',c:['لكن يجب أن نميز *بدقة*|2.4','بين *ثلاثة نماذج*:|2.6']},
 {s:'sufi',c:['*«الصوفي»*|1.9','وهو اللي بلغ درجات سامية من *الصفاء واليقين والاستقامة*|6.0']},
 {s:'seeker',c:['و*«المُتَصَوِّف»*|1.9','وهو السالك المجتهد اللي بيروّض نفسه *ويجاهدها*|4.4','للوصول إلى *هذا الدرب*|2.8']},
 {s:'fake',c:['و*«المُتَمَصْوِف»*|2.0','وهو الشيخ *المدّعي* اللي بيرتدي *عباءة التصوف*|4.4']},
 {s:'throne',c:['وينسب إلى نفسه *الولاية*|2.8','طلباً *للوجاهة الاجتماعية* و*المكاسب المادية*|4.4']},
 {s:'path',c:['وتصدر منه أفعال وأقوال *تخالف الشرع*|4.6']},
 {s:'shop',c:['يخدع بها البسطاء ويبيع لهم *الزيف*|3.8','تحت لافتات *التفسير الباطني* و*العلم اللدني*|4.8']},
 {s:'source',c:['هذا *المُتَمَصْوِف* هو مصدر كل *الانحرافات*|4.0','اللي شوّهت *صورة التصوف*|5.0']},
];
let T=0;const CH=[];
for(const g of SEG){g.t0=T;for(const k of g.c){const[x,d,m]=k.split('|');let gold=false;
 const ws=x.split(' ').map(w=>{const n=(w.match(/\*/g)||[]).length;const parts=[];let cur='';for(const ch of w){if(ch=='*'){if(cur)parts.push([cur,gold]);cur='';gold=!gold}else cur+=ch}if(cur)parts.push([cur,gold]);
  return{t:w.replace(/\*/g,''),gold:parts.some(p=>p[1])}});
 const L=ws.reduce((a,w)=>a+w.t.length+2,0);let a=T+.12;const span=(+d)*.74;for(const w of ws){w.a=a;a+=span*(w.t.length+2)/L}
 CH.push({t0:T,t1:T+ +d,ws,hero:m=='hero'});T+= +d}g.t1=T}
const DUR=T;
