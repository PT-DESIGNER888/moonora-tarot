import {deck} from './deck.mjs';
import {planets,taksa,dayKey,zodiacYear,rasi,birthCard} from './astro.mjs';
import {tropicalSign,siderealSign} from './sky.mjs';

const dayTraits={
sun:'มีความเป็นผู้นำ รักศักดิ์ศรี ใจกว้าง ทำอะไรชอบให้เห็นผลชัด แต่บางครั้งใจร้อนและไม่ชอบให้ใครมาสั่ง',
moon:'อ่อนโยน มีเสน่ห์ เข้าใจคน ช่างสังเกต อารมณ์ละเอียดอ่อนและขึ้นลงง่ายเมื่อเหนื่อย',
mars:'กล้า ขยัน พูดตรง ทำงานเร็ว ชอบการแข่งขัน ข้อควรระวังคือความหุนหันและการใช้คำแรงโดยไม่ตั้งใจ',
mercury:'หัวไว พูดเก่ง เจรจาเก่ง ปรับตัวเร็ว เหมาะกับงานสื่อสารและค้าขาย แต่ใจลอยและเปลี่ยนใจง่าย',
rahu:'คิดนอกกรอบ กล้าเสี่ยง มีเสน่ห์ลึกลับ ชีวิตมักมีเรื่องพลิกผันที่กลายเป็นโอกาส ต้องระวังความหลงใหลจนเกินพอดี',
jupiter:'สุขุม มีหลักการ ชอบเรียนรู้ ผู้ใหญ่เมตตา เป็นที่ปรึกษาที่ดี บางครั้งดื้อเงียบและยึดความคิดตัวเอง',
venus:'รักสวยรักงาม มีศิลปะ เข้าสังคมเก่ง ใช้ชีวิตเป็น โชคเรื่องคนและความรัก ต้องระวังการใช้จ่ายตามใจ',
saturn:'อดทน จริงจัง รับผิดชอบสูง สร้างทุกอย่างด้วยตัวเองแบบค่อยเป็นค่อยไปแต่มั่นคง มักเก็บความรู้สึกไว้คนเดียว'};

const monthNames=['มกราคม','กุมภาพันธ์','มีนาคม','เมษายน','พฤษภาคม','มิถุนายน','กรกฎาคม','สิงหาคม','กันยายน','ตุลาคม','พฤศจิกายน','ธันวาคม'];
const monthTraits=['มุ่งมั่น มีเป้าหมาย จริงจังกับชีวิต','คิดต่าง มีโลกส่วนตัว แต่เป็นมิตรกับทุกคน','อ่อนโยน ช่างฝัน เข้าใจความรู้สึกคนอื่น','กล้าเริ่มก่อน ใจร้อนนิด ๆ แต่จริงใจ','หนักแน่น รักความมั่นคง ใช้ชีวิตมีรสนิยม','หัวไว ช่างคุย อยากรู้อยากเห็น','อบอุ่น รักครอบครัว ความรู้สึกไว','มั่นใจ ใจกว้าง มีเสน่ห์แบบผู้นำ','ละเอียด รอบคอบ ชอบช่วยเหลือแบบลงมือจริง','รักความสวยงามและความยุติธรรม เข้ากับคนง่าย','ลึกซึ้ง มุ่งมั่น อ่านคนเก่ง','รักอิสระ มองโลกบวก ชอบเรียนรู้'];
export const birthMonth=d=>({name:monthNames[d.getMonth()],trait:monthTraits[d.getMonth()]});

// มหาทักษา: ปีที่แต่ละดาวเสวยอายุ เรียงตามลำดับทักษา เริ่มจากดาววันเกิด
const mahaYears={sun:6,moon:15,mars:8,mercury:17,saturn:10,jupiter:19,rahu:12,venus:21};

const signs=[
['เมษ (Aries)','ไฟ',[3,21],'กล้าเริ่มก่อน ตรงไปตรงมา พลังเยอะ'],
['พฤษภ (Taurus)','ดิน',[4,20],'หนักแน่น รักความมั่นคง ใช้ชีวิตอย่างมีรสนิยม'],
['เมถุน (Gemini)','ลม',[5,21],'ช่างคิด ช่างคุย อยากรู้อยากเห็น ปรับตัวเก่ง'],
['กรกฎ (Cancer)','น้ำ',[6,21],'อบอุ่น ห่วงใยคนใกล้ตัว ความรู้สึกไว'],
['สิงห์ (Leo)','ไฟ',[7,23],'มั่นใจ ใจกว้าง ชอบเป็นที่รัก มีออร่าผู้นำ'],
['กันย์ (Virgo)','ดิน',[8,23],'ละเอียด เป็นระบบ ชอบช่วยเหลือแบบลงมือจริง'],
['ตุลย์ (Libra)','ลม',[9,23],'รักความยุติธรรม เข้ากับคนง่าย มีรสนิยม'],
['พิจิก (Scorpio)','น้ำ',[10,23],'ลึกซึ้ง มุ่งมั่น อ่านใจคนเก่ง รักจริงเกลียดจริง'],
['ธนู (Sagittarius)','ไฟ',[11,22],'รักอิสระ มองโลกกว้าง ชอบเรียนรู้และเดินทาง'],
['มังกร (Capricorn)','ดิน',[12,22],'มีเป้าหมาย อดทน ทำงานหนักเพื่อความสำเร็จระยะยาว'],
['กุมภ์ (Aquarius)','ลม',[1,20],'คิดต่าง มีอุดมการณ์ เป็นตัวของตัวเองสูง'],
['มีน (Pisces)','น้ำ',[2,19],'จินตนาการสูง เห็นอกเห็นใจ มีสัญชาตญาณดี']];
const byCalendar=signs.map((s,i)=>[s[2][0],s[2][1],i]).sort((a,b)=>a[0]-b[0]);
export function westernSign(date){const m=date.getMonth()+1,d=date.getDate();let idx=9;for(const [sm,sd,i] of byCalendar)if(m>sm||(m===sm&&d>=sd))idx=i;const [name,element,,trait]=signs[idx];return {name,element,trait,index:idx};}

const reduce=(n,keep=true)=>{while(n>9&&!(keep&&(n===11||n===22||n===33)))n=String(n).split('').reduce((a,b)=>a+Number(b),0);return n;};
const digits=n=>String(n).split('').reduce((a,b)=>a+Number(b),0);
export const lifePath=d=>reduce(reduce(d.getDate())+reduce(d.getMonth()+1)+reduce(digits(d.getFullYear())));
export const personalYear=(d,year)=>reduce(digits(d.getDate())+digits(d.getMonth()+1)+digits(year),false);
const lifeText={1:'ผู้บุกเบิก ชอบทำอะไรด้วยตัวเอง',2:'ผู้ประสาน ทำงานเป็นทีมและเข้าใจคนเก่ง',3:'นักสื่อสารและนักสร้างสรรค์',4:'นักสร้างระบบ มั่นคงและทำจริง',5:'นักผจญภัย รักอิสระและการเปลี่ยนแปลง',6:'ผู้ดูแล ให้ความสำคัญกับครอบครัวและความรับผิดชอบ',7:'นักคิดเชิงลึก ชอบหาความจริงและความรู้',8:'นักบริหาร เก่งเรื่องเงินและการจัดการ',9:'ผู้ให้ มีเมตตาและมองภาพใหญ่',11:'ผู้มีญาณและแรงบันดาลใจสูง (เลขมาสเตอร์)',22:'ผู้สร้างสิ่งใหญ่ให้เป็นจริง (เลขมาสเตอร์)',33:'ครูผู้เยียวยาและให้ความรัก (เลขมาสเตอร์)'};
const yearText={1:'ปีแห่งการเริ่มต้นรอบใหม่ เหมาะเปิดโปรเจกต์ เปลี่ยนงาน หรือเริ่มนิสัยใหม่',2:'ปีแห่งความร่วมมือและความอดทน ผลลัพธ์มาจากการรอจังหวะและสร้างความสัมพันธ์',3:'ปีแห่งการแสดงออกและสังคม งานสร้างสรรค์และการสื่อสารเด่น',4:'ปีแห่งการลงแรงสร้างฐาน งานหนักแต่คุ้ม เน้นวินัยและการเงินที่เป็นระบบ',5:'ปีแห่งการเปลี่ยนแปลงและการเดินทาง มีเรื่องใหม่เข้ามาเร็ว ต้องยืดหยุ่น',6:'ปีแห่งบ้าน ครอบครัว และความรัก ความรับผิดชอบต่อคนใกล้ตัวเพิ่มขึ้น',7:'ปีแห่งการทบทวนและเรียนรู้ เหมาะพัฒนาตัวเองมากกว่าเร่งขยายงาน',8:'ปีแห่งผลงาน เงิน และอำนาจ สิ่งที่สร้างไว้เริ่มให้ผลตอบแทน',9:'ปีแห่งการปิดวงจร ปล่อยสิ่งที่หมดเวลา เพื่อเตรียมรอบใหม่ปีหน้า'};
const animals=['ชวด (หนู)','ฉลู (วัว)','ขาล (เสือ)','เถาะ (กระต่าย)','มะโรง (งูใหญ่)','มะเส็ง (งูเล็ก)','มะเมีย (ม้า)','มะแม (แพะ)','วอก (ลิง)','ระกา (ไก่)','จอ (สุนัข)','กุน (หมู)'];
export function clash(birth,today){const a=animals.indexOf(zodiacYear(birth)),b=animals.indexOf(zodiacYear(today));if(a===b)return {level:1,text:`ปีนี้เป็นปี${animals[b]} ตรงกับปีเกิดของคุณ ตำราจีนถือเป็นปีชงตัวเอง ควรรอบคอบเรื่องสุขภาพและการตัดสินใจใหญ่`};if((a+6)%12===b)return {level:2,text:`ปีนี้เป็นปี${animals[b]} ซึ่งอยู่ตรงข้ามปีเกิด (${animals[a]}) ตำราจีนถือเป็นปีชงหลัก ควรเลี่ยงการเสี่ยงสูงและทำบุญเสริมกำลังใจ`};return {level:0,text:`ปีนี้เป็นปี${animals[b]} ไม่ชงกับปีเกิดของคุณ (${animals[a]}) เดินหน้าตามแผนได้`};}

export function mahaTaksa(birthKey,age){const order=taksa(birthKey).map(t=>t.key);let from=0;for(let round=0;round<3;round++)for(const k of order){const to=from+mahaYears[k];if(age<to)return {key:k,from,to};from=to;}return {key:order[0],from,to:from+mahaYears[order[0]]};}

const ageOf=(birth,today)=>{let a=today.getFullYear()-birth.getFullYear();if(today.getMonth()<birth.getMonth()||(today.getMonth()===birth.getMonth()&&today.getDate()<birth.getDate()))a--;return a;};
const thaiDayNumber={sun:1,moon:2,mars:3,mercury:4,jupiter:5,venus:6,saturn:7,rahu:8};

export function yearCard(birth,year){let n=birth.getDate()+birth.getMonth()+1+year;while(n>22)n=digits(n);return deck[n===22?0:n];}

// อันตรทักษา: แบ่งช่วงมหาทักษาเป็น 8 ช่วงย่อยตามลำดับทักษา ยาวตามสัดส่วน ปีดาวใหญ่ × ปีดาวย่อย ÷ 108
export function subPeriod(major,age){const order=taksa(major.key).map(t=>t.key);let from=major.from;for(const k of order){const to=from+mahaYears[major.key]*mahaYears[k]/108;if(age<to)return {key:k,from,to};from=to;}return {key:order[7],from,to:major.to};}

const thaiSigns=['เมษ','พฤษภ','เมถุน','กรกฎ','สิงห์','กันย์','ตุลย์','พิจิก','ธนู','มังกร','กุมภ์','มีน'];
const shortSign=i=>signs[i][0].split(' ')[0];
const roleText={บริวาร:'ผู้คนรอบตัว ครอบครัว และลูกน้องมีบทบาทมาก ได้แรงช่วยจากคนใกล้ตัว',อายุ:'ชีวิตทรงตัว ต้องโฟกัสสุขภาพและความเป็นอยู่ พลังกายคือทุนสำคัญ',เดช:'อำนาจและความน่าเชื่อถือเด่น เหมาะเป็นผู้นำหรือรับตำแหน่ง',ศรี:'โชคและเสน่ห์ดีที่สุดในรอบ มีลาภและคนเอ็นดู',มูละ:'เหมาะสร้างฐานทรัพย์สิน ซื้อบ้าน ที่ดิน หรือเก็บออมระยะยาว',อุตสาหะ:'ต้องขยันและลงแรงมาก ผลงานมาจากความพยายามของตัวเอง',มนตรี:'ผู้ใหญ่อุปถัมภ์ มีที่ปรึกษาดีและคนคอยสนับสนุน',กาลกิณี:'ตำราถือว่าดวงตก มีอุปสรรคและคนไม่หวังดี ควรรอบคอบ ไม่เสี่ยงเกินตัว'};
const roleScore={บริวาร:{love:1},อายุ:{health:1},เดช:{work:1.5},ศรี:{money:1.5,love:.5},มูละ:{money:1},อุตสาหะ:{work:1,health:-.5},มนตรี:{work:.5,health:.5,love:.5},กาลกิณี:{work:-1,money:-1,love:-.5,health:-.5}};
const jupiterText=[,'จรเข้าราศีของคุณ เป็นรอบ 12 ปีที่ดวงเปิด คนเอ็นดู มีโอกาสใหม่','จรเรือนการเงิน รายได้และของมีค่าเพิ่ม เหมาะเริ่มออมหรือวางแผนการเงินระยะยาว','จรเรือนการสื่อสาร งานเรียน งานเขียน และการเดินทางใกล้ ๆ เด่น','จรเรือนบ้าน เหมาะเรื่องที่อยู่อาศัย ครอบครัว และความมั่นคงทางใจ','จรเรือนความรักและความสุข คนโสดมีเสน่ห์ คนมีคู่หวานขึ้น','จรเรือนงานประจำและสุขภาพ งานเยอะแต่จัดระบบได้ดี','จรเรือนคู่ครองและหุ้นส่วน มีคนดีเข้ามา เหมาะคบหาจริงจังหรือทำสัญญา','จรเรือนเงินร่วม อาจได้ทรัพย์จากผู้อื่น แต่ควรระวังหนี้และการค้ำประกัน','จรเรือนโชคและการเรียน เหมาะเรียนต่อ เดินทางไกล และมีผู้ใหญ่ชี้ทาง','จรเรือนการงาน ผลงานถูกมองเห็น มีโอกาสเลื่อนตำแหน่งหรือได้บทบาทใหม่','จรเรือนลาภและเพื่อน เป้าหมายมีคนช่วยผลักให้สำเร็จ มีรายได้พิเศษ','จรเรือนเบื้องหลัง เป็นปีพักและเตรียมตัว เหมาะปิดเรื่องค้างก่อนรอบใหม่'];
const saturnText=[,'จรทับราศีของคุณ ภาระและความรับผิดชอบหนัก อย่าแบกทุกอย่างคนเดียว','จรเรือนการเงิน รายจ่ายจำเป็นเพิ่ม ต้องวางงบให้รัดกุม','จรเรือนการสื่อสาร ความพยายามด้านทักษะเริ่มเห็นผลแบบมั่นคง','จรเรือนบ้าน มีภาระเรื่องครอบครัวหรือที่อยู่ ต้องใช้ความอดทน','จรเรือนความรัก ความสัมพันธ์จริงจังขึ้น อาจเหงาหรือเหนื่อยใจบ้าง','จรเรือนงานประจำ งานหนักแต่เอาชนะอุปสรรคได้ เหมาะสร้างวินัยสุขภาพ','จรเรือนคู่ครอง ความสัมพันธ์ถูกทดสอบ ต้องคุยกันตรง ๆ','จรเรือนเงินร่วม ระวังหนี้ ภาษี และความเครียดสะสม','จรเรือนการเรียน เหมาะสร้างความเชี่ยวชาญระยะยาว','จรเรือนการงาน ความกดดันสูง แต่สร้างชื่อจากความรับผิดชอบได้','จรเรือนลาภ เป้าหมายระยะยาวค่อย ๆ เป็นรูปเป็นร่าง','จรเรือนเบื้องหลัง เป็นช่วงเก็บตัวและปิดเรื่องเก่า ควรพักให้พอ'];
const jupiterScore=[,{health:1,love:.5,work:.5},{money:1.5},{work:.5},{love:.5,money:.5},{love:1.5},{work:.5,health:-.5},{love:1.5},{money:-.5},{work:.5,health:.5},{work:1.5},{money:1,love:.5},{health:-.5}];
const saturnScore=[,{health:-1},{money:-1},{work:.5},{love:-.5},{love:-.5},{work:.5,health:.5},{love:-1},{money:-1,health:-.5},{work:.5},{work:-.5},{money:.5},{health:-.5}];
const thaiSaturn={1:'ตามโหราศาสตร์ไทยถือเป็นช่วง “เสาร์ทับ” ราศีเกิด ไม่ควรตัดสินใจใหญ่แบบเร่งรีบ',4:'ตามโหราศาสตร์ไทยเสาร์เป็นจตุโกณกับราศีเกิด ภาระบ้านและใจเพิ่ม',7:'ตามโหราศาสตร์ไทยเสาร์เล็งราศีเกิด เรื่องคู่และหุ้นส่วนต้องระวัง',8:'ตามโหราศาสตร์ไทยเสาร์เป็นอัฏฐมะกับราศีเกิด ระวังสุขภาพและเงินรั่ว'};
const areaName={love:'ความรัก',work:'การงาน',money:'การเงิน',health:'สุขภาพ'};
const yearsOld=(birth,today)=>(today-birth)/(365.2425*864e5);
const ageText=y=>{const m=Math.floor((y%1)*12);return `${Math.floor(y)} ปี${m?` ${m} เดือน`:''}`;};

export function horoscope(birth,wednesdayNight=false,today=new Date()){
  const key=dayKey(birth,wednesdayNight),planet=planets.find(p=>p.key===key),own=taksa(key);
  const roleOf=k=>own.find(t=>t.key===k).role,planetOf=k=>planets.find(p=>p.key===k);
  const age=ageOf(birth,today),exact=yearsOld(birth,today);
  const period=mahaTaksa(key,exact),sub=subPeriod(period,exact),majorRole=roleOf(period.key),subRole=roleOf(sub.key);
  const sign=westernSign(birth),thaiRasi=rasi(birth),lp=lifePath(birth),py=personalYear(birth,today.getFullYear()),ch=clash(birth,today);
  const jup=tropicalSign('jupiter',today),sat=tropicalSign('saturn',today),satThai=siderealSign('saturn',today);
  const jh=(jup-sign.index+12)%12+1,sh=(sat-sign.index+12)%12+1,thaiH=(satThai-thaiSigns.indexOf(thaiRasi)+12)%12+1;

  const score={love:0,work:0,money:0,health:0},why={love:[],work:[],money:[],health:[]};
  const add=(o,w,reason)=>Object.entries(o||{}).forEach(([k,v])=>{score[k]+=v*w;why[k].push([v*w,reason]);});
  add(roleScore[majorRole],.6,`${planetOf(period.key).planet}เสวยอายุในตำแหน่ง${majorRole}`);
  add(roleScore[subRole],1,`${planetOf(sub.key).planet}แทรกในตำแหน่ง${subRole}`);
  add(jupiterScore[jh],1,`ดาวพฤหัสจรเรือน ${jh} ของราศี${shortSign(sign.index)}`);
  add(saturnScore[sh],1,`ดาวเสาร์จรเรือน ${sh} ของราศี${shortSign(sign.index)}`);
  if(ch.level){add({health:-ch.level*.75,money:ch.level>1?-.5:0},1,ch.level>1?'ปีชงหลัก':'ปีชงตัวเอง');}

  const stars=v=>Math.max(1,Math.min(5,Math.round(3+v)));
  const areas=Object.fromEntries(Object.keys(score).map(k=>[k,stars(score[k])]));
  const ranked=Object.keys(areas).sort((a,b)=>score[b]-score[a]),best=ranked[0],worst=ranked[3];
  const headline=score[best]-score[worst]<1?'ปีที่ทรงตัว ค่อย ๆ สร้างทีละขั้น':areas[worst]<=2?`ปีเด่นเรื่อง${areaName[best]} แต่ต้องดูแล${areaName[worst]}`:`ปีเด่นเรื่อง${areaName[best]}`;
  const reason=k=>{const pool=why[k].filter(([v])=>Math.sign(v)===Math.sign(score[k])&&v);if(!pool.length)return '';return ` · ${pool.sort((a,b)=>Math.abs(b[0])-Math.abs(a[0]))[0][1]}`;};
  const level={
    love:['ความรักต้องใช้ความเข้าใจมากกว่าปกติ พูดความต้องการตรง ๆ ลดการเดาใจ','ความรักทรงตัว ดูแลกันด้วยเรื่องเล็ก ๆ สม่ำเสมอ','ความรักเด่น คนโสดมีโอกาสเจอคนที่คุยถูกคอ คนมีคู่อบอุ่นขึ้น'],
    work:['การงานเหนื่อยและมีแรงกดดัน ทำสิ่งสำคัญให้เสร็จทีละเรื่อง','การงานเดินหน้าแบบมั่นคง ความสม่ำเสมอคือกุญแจ','การงานมีโอกาสเติบโต ผลงานถูกมองเห็น เหมาะรับบทบาทใหม่'],
    money:['การเงินควรรัดกุม แยกเงินสำรอง เลี่ยงการค้ำประกันและการเสี่ยงสูง','การเงินพอใช้ คุมรายจ่ายตามใจได้ก็เหลือเก็บ','การเงินคล่อง มีช่องทางรายได้เพิ่ม เหมาะออมหรือลงทุนอย่างมีแผน'],
    health:['สุขภาพต้องดูแลเป็นพิเศษ พักให้พอ และระวังอุบัติเหตุ','สุขภาพปกติดี อย่าให้ความเครียดสะสม','สุขภาพแข็งแรง พลังงานดี เหมาะเริ่มออกกำลังกายเป็นนิสัย']};
  const areaText=Object.fromEntries(Object.keys(areas).map(k=>[k,level[k][areas[k]>=4?2:areas[k]<=2?0:1]+reason(k)]));
  const pick=r=>own.find(t=>t.role===r);
  const thaiNote=thaiSaturn[thaiH]?` ${thaiSaturn[thaiH]} (เสาร์อยู่ราศี${thaiSigns[satThai]}แบบนิรายนะ)`:'';
  return {
    birthDay:planet,age,headline,areas,areaText,
    paragraphs:[
      `ตัวตน: เกิดวัน${planet.day} ดาวประจำวันคือ${planet.planet} ตำราไทยว่าเป็นคน${dayTraits[key]} ราศีตะวันตก${sign.name} ธาตุ${sign.element} ${sign.trait}`,
      `ช่วงชีวิตตามมหาทักษา: อายุ ${ageText(exact)} อยู่ในช่วง${planetOf(period.key).planet}เสวยอายุ (อายุ ${period.from}–${period.to} ปี) ดาวนี้อยู่ตำแหน่ง${majorRole}ของคนเกิดวัน${planet.day.replace(' (กลางวัน)','')} ${roleText[majorRole]} ช่วงย่อยตอนนี้${planetOf(sub.key).planet}แทรก ถึงอายุ ${ageText(sub.to)} อยู่ตำแหน่ง${subRole} ${roleText[subRole]}`,
      `ดาวจรตอนนี้: ดาวพฤหัสอยู่ราศี${shortSign(jup)} ${jupiterText[jh]} ดาวเสาร์อยู่ราศี${shortSign(sat)} ${saturnText[sh]}${thaiNote}`,
      `ปี ${today.getFullYear()+543}: ${ch.text} เลขปีส่วนตัว ${py} ${yearText[py]}`],
    clash:ch,lifePath:lp,personalYear:py,sign,period:{...period,planet:planetOf(period.key),role:majorRole},sub:{...sub,planet:planetOf(sub.key),role:subRole},transit:{jupiter:jup,saturn:sat,jupiterHouse:jh,saturnHouse:sh},
    boost:{color:pick('ศรี'),power:pick('เดช'),avoid:pick('กาลกิณี'),number:thaiDayNumber[key],luckyDay:pick('ศรี').day},
    rasi:thaiRasi,birthCard:birthCard(birth),yearCard:yearCard(birth,today.getFullYear())};
}

