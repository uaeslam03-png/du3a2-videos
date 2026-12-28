const SEG=[
 {s:'eyes',c:['العلاقة المريبة دي لفتت أنظار *مفكرين كبار*|3.4','حذروا من *خطورتها*|2.2']},
 {s:'photo',c:['كان أبرزهم المفكر الفرنسي الراحل *روجيه جارودي*|4.8']},
 {s:'book',c:['في كتابه الشهير *«سراب الحل الصوفي»*|4.4']},
 {s:'board',c:['جارودي شاف أن *الغرب* *والأنظمة الحاكمة* بتدعم *نمط معين من التصوف*|5.4','ليكون بديل عن *الإسلام الحضاري الفاعل*|3.8']},
 {s:'mirage',c:['وأكد أن الحل الصوفي المزعوم ما هو إلا *«سراب»*|5.0']},
 {s:'build',c:['لأنه بينسحب من معركة *بناء الحضارة*|3.4','وتغيير الواقع *المادي والسياسي*|3.0']},
 {s:'corner',c:['وبيكتفي *بالدندنة* *وتطويح الأجساد*|3.4','في *الزوايا المنعزلة*|3.8']},
];
let T=0;const CH=[];
for(const g of SEG){g.t0=T;for(const k of g.c){const[x,d,m]=k.split('|');let gold=false;
 const ws=x.split(' ').map(w=>{const n=(w.match(/\*/g)||[]).length;const parts=[];let cur='';for(const ch of w){if(ch=='*'){if(cur)parts.push([cur,gold]);cur='';gold=!gold}else cur+=ch}if(cur)parts.push([cur,gold]);
  return{t:w.replace(/\*/g,''),gold:parts.some(p=>p[1])}});
 const L=ws.reduce((a,w)=>a+w.t.length+2,0);let a=T+.12;const span=(+d)*.74;for(const w of ws){w.a=a;a+=span*(w.t.length+2)/L}
 CH.push({t0:T,t1:T+ +d,ws,hero:m=='hero'});T+= +d}g.t1=T}
const DUR=T;
