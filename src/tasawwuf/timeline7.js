const SEG=[
 {s:'zawya',c:['فمن رحم *الزوايا الصوفية*|3.4']},
 {s:'mukhtar',c:['خرج *أسد الصحراء عمر المختار* في ليبيا|3.8','*الطريقة السنوسية*|2.0']},
 {s:'qadir',c:['والأمير *عبد القادر الجزائري*|3.0','*الطريقة القادرية*|2.0']},
 {s:'shamil',c:['والإمام *شامل* في القوقاز|3.0','*الطريقة النقشبندية*|2.0']},
 {s:'qassam',c:['*وعز الدين القسام* في فلسطين|3.6']},
 {s:'battle',c:['فضلاً عن دور *علماء الشاذلية*|2.8','كالعز بن عبد السلام وأبي الحسن الشاذلي|3.8','في معركتي *المنصورة* *وعين جالوت*|3.8']},
 {s:'soul',c:['وغيرهم من الأبطال اللي فهموا التصوف على أنه *تحرير للروح*|4.8']},
 {s:'charge',c:['فاسترخصوا دماءهم في *ميادين الجهاد*|3.8']},
 {s:'spread',c:['كما لا ينسى التاريخ أن *الإسلام انتشر* في أدغال *أفريقيا*|5.0','وفي ربوع *الهند* *وجنوب شرق آسيا*|4.0']},
 {s:'trader',c:['بفضل *أخلاق* *وتسامح* التجار المتصوفة|4.0','اللي قدموا نموذج راقي في *القدوة الحسنة*|4.6']},
];
let T=0;const CH=[];
for(const g of SEG){g.t0=T;for(const k of g.c){const[x,d,m]=k.split('|');let gold=false;
 const ws=x.split(' ').map(w=>{const n=(w.match(/\*/g)||[]).length;const parts=[];let cur='';for(const ch of w){if(ch=='*'){if(cur)parts.push([cur,gold]);cur='';gold=!gold}else cur+=ch}if(cur)parts.push([cur,gold]);
  return{t:w.replace(/\*/g,''),gold:parts.some(p=>p[1])}});
 const L=ws.reduce((a,w)=>a+w.t.length+2,0);let a=T+.12;const span=(+d)*.74;for(const w of ws){w.a=a;a+=span*(w.t.length+2)/L}
 CH.push({t0:T,t1:T+ +d,ws,hero:m=='hero'});T+= +d}g.t1=T}
const DUR=T;
