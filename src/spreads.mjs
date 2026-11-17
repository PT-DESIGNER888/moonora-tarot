const thaiMonths=['มกราคม','กุมภาพันธ์','มีนาคม','เมษายน','พฤษภาคม','มิถุนายน','กรกฎาคม','สิงหาคม','กันยายน','ตุลาคม','พฤศจิกายน','ธันวาคม'];
const nineRows=['อดีต','ปัจจุบัน','อนาคต'],nineCols=['ใจและตัวตน','ความรักและผู้คน','งานและเงิน'];

export const spreads={
one:{name:'ไพ่ 1 ใบ',count:1,group:'เริ่มง่าย',desc:'ข้อความเดียวที่ตรงประเด็น',positions:['ข้อความถึงคุณ']},
three:{name:'อดีต · ปัจจุบัน · อนาคต',count:3,group:'เริ่มง่าย',desc:'เห็นเส้นทางของเรื่องที่ถาม',positions:['อดีตที่ส่งผลถึงตอนนี้','สถานการณ์ปัจจุบัน','แนวโน้มข้างหน้า']},
love3:{name:'ความรัก 3 ใบ',count:3,group:'เริ่มง่าย',topic:'love',desc:'ใจคุณ · มุมของเขา · แนวโน้ม',positions:['ใจของคุณ','มุมของอีกฝ่ายตามที่คุณรับรู้','แนวโน้มความสัมพันธ์']},
work3:{name:'การงาน 3 ใบ',count:3,group:'เริ่มง่าย',topic:'work',desc:'สถานการณ์ · อุปสรรค · ก้าวถัดไป',positions:['สถานการณ์งานตอนนี้','อุปสรรคที่ต้องจัดการ','คำแนะนำและก้าวถัดไป']},
month:{name:'ดวงรายเดือน',count:5,group:'ตามช่วงเวลา',desc:'ภาพรวมเดือน + 4 สัปดาห์',positions:['ภาพรวมเดือนนี้','สัปดาห์ที่ 1 · ช่วงตั้งต้น','สัปดาห์ที่ 2 · ช่วงลงมือ','สัปดาห์ที่ 3 · จุดพีคและบททดสอบ','สัปดาห์ที่ 4 · บทสรุปปลายเดือน']},
week:{name:'ดวงรายสัปดาห์',count:7,group:'ตามช่วงเวลา',desc:'วันละใบ จันทร์ถึงอาทิตย์',positions:['วันจันทร์','วันอังคาร','วันพุธ','วันพฤหัสบดี','วันศุกร์','วันเสาร์','วันอาทิตย์']},
year:{name:'ดวงทั้งปี',count:13,group:'ตามช่วงเวลา',topic:'year',desc:'ไพ่ธีมของปี + 12 เดือนข้างหน้า',positions:null},
nine:{name:'ชีวิต 3 ด้าน 9 ใบ',count:9,group:'เจาะลึก',desc:'อดีต ปัจจุบัน อนาคต ของใจ ความรัก และงาน',positions:nineRows.flatMap(r=>nineCols.map(c=>`${c} · ${r}`))},
celtic:{name:'เซลติกครอส 10 ใบ',count:10,group:'เจาะลึก',desc:'ผังคลาสสิกที่ละเอียดที่สุด',positions:['แก่นของเรื่องตอนนี้','สิ่งที่ขวางอยู่','รากของเรื่องในอดีต','สิ่งที่กำลังจะมาถึง','เป้าหมายที่คุณตั้งใจ','สิ่งที่ซ่อนอยู่ในใจ','คำแนะนำสำหรับคุณ','คนรอบข้างและสภาพแวดล้อม','ความหวังและความกังวล','ทิศทางปลายทาง']},
houses:{name:'12 เรือนชะตา',count:12,group:'เจาะลึก',desc:'ไพ่ 1 ใบต่อ 1 เรือนตามโหราศาสตร์ไทย',positions:['เรือนตนุ · ตัวตนและบุคลิก','เรือนกดุมภะ · เงินและทรัพย์สิน','เรือนสหัชชะ · พี่น้อง เพื่อน การสื่อสาร','เรือนพันธุ · บ้านและครอบครัว','เรือนปุตตะ · ความรักและความสุข','เรือนอริ · อุปสรรคและสุขภาพ','เรือนปัตนิ · คู่ครองและหุ้นส่วน','เรือนมรณะ · การเปลี่ยนแปลงครั้งใหญ่','เรือนศุภะ · โชค ผู้ใหญ่ การเรียน','เรือนกัมมะ · การงานและชื่อเสียง','เรือนลาภะ · ลาภผลและเพื่อนฝูง','เรือนวินาศ · สิ่งที่ซ่อนอยู่และการพักใจ']}};

export const topics={
daily:{label:'เรื่องทั่วไป',sub:'ดวงวันนี้ หรือเรื่องที่ค้างในใจ',icon:'☾',spreads:['one','three','nine','houses','celtic'],recommend:'one'},
love:{label:'ความรัก',sub:'คนคุย แฟน หรือคนที่คิดถึง',icon:'♡',spreads:['love3','one','celtic'],recommend:'love3'},
work:{label:'งานและเงิน',sub:'โอกาสใหม่ การตัดสินใจ รายได้',icon:'✧',spreads:['work3','one','celtic'],recommend:'work3'},
time:{label:'ดวงตามช่วงเวลา',sub:'สัปดาห์นี้ เดือนนี้ หรือทั้งปี',icon:'◷',spreads:['week','month','year'],recommend:'month'}};
export const readingTopic=(topic,spreadId)=>topic==='time'?(spreadId==='year'?'year':'daily'):topic;

export function positionsFor(id,now=new Date()){const s=spreads[id];if(!s)throw new RangeError('Unknown spread');if(id!=='year')return s.positions;const out=['ธีมของทั้งปี'];for(let i=0;i<12;i++){const d=new Date(now.getFullYear(),now.getMonth()+i,1);out.push(`${thaiMonths[d.getMonth()]} ${d.getFullYear()+543}`);}return out;}

export function readingAt(card){return `${card.meaning} ไพ่บอกต่อ: ${card.advice}`;}

const positiveMajor=[1,3,6,10,14,17,19,21],challengingMajor=[13,15,16,18];
const positiveMinor={Wands:[1,3,4,6],Cups:[1,2,3,6,9,10],Swords:[1,6],Pentacles:[1,3,6,8,9,10]};
const challengingMinor={Wands:[5,10],Cups:[5,8],Swords:[3,5,8,9,10],Pentacles:[4,5]};
export function tone(card){if(card.suit==='Major Arcana')return positiveMajor.includes(card.number)?1:challengingMajor.includes(card.number)?-1:0;return positiveMinor[card.suit].includes(card.number)?1:challengingMinor[card.suit].includes(card.number)?-1:0;}

const elements={Wands:['ไฟ','แรงบันดาลใจ ความกล้า และการลงมือ'],Cups:['น้ำ','อารมณ์ ความรัก และความสัมพันธ์'],Swords:['ลม','ความคิด การสื่อสาร และการตัดสินใจ'],Pentacles:['ดิน','เงิน งาน สุขภาพ และความมั่นคง']};
const rankThemes={1:'จุดเริ่มต้นใหม่',2:'การชั่งใจระหว่างสองทาง',3:'การเติบโตและความร่วมมือ',4:'การตั้งหลักให้มั่นคง',5:'บททดสอบที่ต้องผ่าน',6:'การคืนสมดุล',7:'การประเมินและความอดทน',8:'การเคลื่อนไหวและฝึกฝน',9:'ช่วงใกล้ปลายทาง',10:'การปิดวงจร',11:'การเรียนรู้สิ่งใหม่',12:'การลงมืออย่างมุ่งมั่น',13:'ความเข้าใจจากภายใน',14:'ความรับผิดชอบที่มั่นคง'};

export function summarize(cards,spreadId,topic='daily',now=new Date()){
const positions=positionsFor(spreadId,now),n=cards.length,score=cards.reduce((a,c)=>a+tone(c),0)/n;
const paragraphs=[];
paragraphs.push(score>.3?'พลังงานโดยรวมของการเปิดครั้งนี้ค่อนข้างเปิดทางและเป็นมิตร เป็นจังหวะที่ลงมือกับสิ่งที่ตั้งใจได้':score<-.3?'การเปิดครั้งนี้มีเรื่องให้ทบทวนและดูแลใจมากกว่าปกติ ไม่ได้แปลว่าเรื่องร้ายจะเกิด แต่เป็นสัญญาณให้ชะลอและเลือกอย่างรอบคอบ':'พลังงานโดยรวมผสมกัน มีทั้งโอกาสและบทเรียน สิ่งที่ตัดสินผลมากที่สุดคือวิธีที่คุณตอบสนอง');
const majors=cards.filter(c=>c.suit==='Major Arcana').length;
if(n>1&&majors/n>=.4)paragraphs.push(`มีไพ่ชุดใหญ่ถึง ${majors} จาก ${n} ใบ เรื่องนี้จึงมีน้ำหนักระดับบทเรียนชีวิต ไม่ใช่แค่เรื่องเฉพาะหน้า`);
else if(n>=5&&majors===0)paragraphs.push('ไม่มีไพ่ชุดใหญ่เลย เรื่องนี้อยู่ในมือคุณเกือบทั้งหมด ปรับได้ด้วยการตัดสินใจในชีวิตประจำวัน');
if(n>=3){const counts=Object.keys(elements).map(s=>[s,cards.filter(c=>c.suit===s).length]).sort((a,b)=>b[1]-a[1]);const [top,topN]=counts[0];if(topN>=2&&topN>counts[1][1])paragraphs.push(`ธาตุ${elements[top][0]}เด่นที่สุด (${topN} ใบ) พลังงานหลักจึงอยู่ที่${elements[top][1]}`);const missing=counts.filter(([,k])=>k===0).map(([s])=>elements[s][0]);if(n>=7&&missing.length&&missing.length<4)paragraphs.push(`ยังไม่มีธาตุ${missing.join(' ธาตุ')} อาจเป็นด้านที่ควรเติมให้ชีวิตสมดุลขึ้น`);
const ranks={};cards.filter(c=>c.suit!=='Major Arcana').forEach(c=>ranks[c.number]=(ranks[c.number]||0)+1);const repeated=Object.entries(ranks).filter(([,k])=>k>=2).map(([r,k])=>`${rankThemes[r]} (${k} ใบ)`);if(repeated.length)paragraphs.push(`เลขไพ่ที่ซ้ำกันชี้ธีมเรื่อง${repeated.join(' และ')}`);
paragraphs.push(cards[0].keyword===cards[n-1].keyword?`ต้นเรื่องและปลายทางวนกลับมาที่${cards[0].keyword} เป็นบทเรียนที่ชีวิตอยากให้คุณเข้าใจให้ลึกขึ้น`:`เรื่องราวเริ่มจาก${cards[0].keyword} แล้วไปจบที่${cards[n-1].keyword}`);}
const marked=cards.map((c,i)=>({c,i,t:tone(c)}));const skip=spreadId==='year'?1:0;
const bright=marked.filter(m=>m.t>0&&m.i>=skip).map(m=>positions[m.i]),careful=marked.filter(m=>m.t<0&&m.i>=skip).map(m=>positions[m.i]);
const adviceIndex=spreadId==='celtic'?6:spreadId==='year'?0:n-1;
return {headline:n===1?cards[0].keyword:score>.3?'ทางเปิด ใจพร้อม':score<-.3?'ช่วงทบทวน ค่อย ๆ เดิน':'มีทั้งโอกาสและบทเรียน',paragraphs,bright:n>=5?bright:[],careful:n>=5?careful:[],keywords:[...new Set(cards.map(c=>c.keyword))],advice:cards[adviceIndex].advice,positions};}
