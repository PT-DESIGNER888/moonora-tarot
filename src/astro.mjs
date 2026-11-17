import {deck} from './deck.mjs';

// Order follows ทักษาปกรณ์: ๑ ๒ ๓ ๔ ๗ ๕ ๘ ๖
export const planets=[
{key:'sun',day:'อาทิตย์',planet:'พระอาทิตย์',color:'แดง',hex:'#ef3b36'},
{key:'moon',day:'จันทร์',planet:'พระจันทร์',color:'เหลือง ครีม',hex:'#ffd23f'},
{key:'mars',day:'อังคาร',planet:'พระอังคาร',color:'ชมพู',hex:'#ff5fa2'},
{key:'mercury',day:'พุธ (กลางวัน)',planet:'พระพุธ',color:'เขียว',hex:'#2fb35a'},
{key:'saturn',day:'เสาร์',planet:'พระเสาร์',color:'ม่วง ดำ',hex:'#7b3fd4'},
{key:'jupiter',day:'พฤหัสบดี',planet:'พระพฤหัสบดี',color:'ส้ม แสด',hex:'#ff7f11'},
{key:'rahu',day:'พุธ (กลางคืน)',planet:'พระราหู',color:'เทา ดำ',hex:'#6e6a78'},
{key:'venus',day:'ศุกร์',planet:'พระศุกร์',color:'ฟ้า น้ำเงิน',hex:'#1f6fe0'}];
export const taksaRoles=[['บริวาร','ผู้คนรอบตัว ครอบครัว และคนที่ช่วยงาน'],['อายุ','สุขภาพ ความเป็นอยู่ และกำลังวังชา'],['เดช','อำนาจ ความกล้า และความน่าเชื่อถือ'],['ศรี','โชค เสน่ห์ และความเป็นมงคล'],['มูละ','ทรัพย์สินและฐานที่มั่นคง'],['อุตสาหะ','ความขยันและการทำงานหนัก'],['มนตรี','ผู้ใหญ่อุปถัมภ์และการสนับสนุน'],['กาลกิณี','สิ่งที่ควรเลี่ยงในช่วงสำคัญ']];
const weekdayKeys=['sun','moon','mars','mercury','jupiter','venus','saturn'];

export const dayKey=(date,wednesdayNight=false)=>{const k=weekdayKeys[date.getDay()];return k==='mercury'&&wednesdayNight?'rahu':k;};
export function taksa(key){const start=planets.findIndex(p=>p.key===key);if(start<0)throw new RangeError('Unknown day');return taksaRoles.map(([role,desc],i)=>({role,desc,...planets[(start+i)%8]}));}

// ช่วงเข้าราศีตามปฏิทินโหราศาสตร์ไทยที่นิยมใช้ วันจริงอาจคลาดเคลื่อนตามปีประมาณหนึ่งวัน
const rasiTable=[[1,14,'มังกร'],[2,13,'กุมภ์'],[3,15,'มีน'],[4,13,'เมษ'],[5,15,'พฤษภ'],[6,15,'เมถุน'],[7,15,'กรกฎ'],[8,17,'สิงห์'],[9,17,'กันย์'],[10,17,'ตุลย์'],[11,16,'พิจิก'],[12,16,'ธนู']];
export function rasi(date){const m=date.getMonth()+1,d=date.getDate();let name='ธนู';for(const [mm,dd,n] of rasiTable)if(m>mm||(m===mm&&d>=dd))name=n;return name;}

const animals=['ชวด (หนู)','ฉลู (วัว)','ขาล (เสือ)','เถาะ (กระต่าย)','มะโรง (งูใหญ่)','มะเส็ง (งูเล็ก)','มะเมีย (ม้า)','มะแม (แพะ)','วอก (ลิง)','ระกา (ไก่)','จอ (สุนัข)','กุน (หมู)'];
// นับเปลี่ยนปีนักษัตรช่วงสงกรานต์ (16 เมษายน) แบบโหราศาสตร์ไทย
export function zodiacYear(date){let y=date.getFullYear();if(date.getMonth()<3||(date.getMonth()===3&&date.getDate()<16))y--;return animals[((y-4)%12+12)%12];}

const digitSum=n=>String(n).split('').reduce((a,d)=>a+Number(d),0);
export function birthCard(date){let n=date.getDate()+date.getMonth()+1+date.getFullYear();while(n>22)n=digitSum(n);return deck[n===22?0:n];}

export function dailyCard(birth,today=new Date()){const seed=`${birth.getFullYear()}-${birth.getMonth()}-${birth.getDate()}|${today.getFullYear()}-${today.getMonth()}-${today.getDate()}`;let h=2166136261;for(const ch of seed){h^=ch.charCodeAt(0);h=Math.imul(h,16777619);}return deck[(h>>>0)%deck.length];}

// สีแต่งตัวของวันหนึ่งสำหรับคนเกิดวันใด: ใช้ ศรี → เดช → มนตรี ของวันนั้น โดยข้ามสีที่เป็นกาลกิณีของวันเกิดตัวเอง
export function outfitFor(birthKey,date){const day=taksa(dayKey(date)),ownKali=taksa(birthKey)[7].key;const [pick,role]=[[day[3],'ศรี · โชค เสน่ห์'],[day[2],'เดช · งาน เจรจา'],[day[6],'มนตรี · ผู้ใหญ่ช่วย']].find(([p])=>p.key!==ownKali);const avoid=[...new Map([day[7],taksa(birthKey)[7]].map(p=>[p.key,p])).values()];return {day:planets.find(p=>p.key===dayKey(date)),pick,role,avoid};}

export function profile(birth,wednesdayNight=false,today=new Date()){const key=dayKey(birth,wednesdayNight);const own=taksa(key);const todays=taksa(dayKey(today));const pick=role=>own.find(t=>t.role===role);return {birthDay:planets.find(p=>p.key===key),taksa:own,lucky:{เดช:pick('เดช'),ศรี:pick('ศรี'),มนตรี:pick('มนตรี'),กาลกิณี:pick('กาลกิณี')},todayColors:{day:planets.find(p=>p.key===dayKey(today)),เดช:todays[2],ศรี:todays[3],มนตรี:todays[6],กาลกิณี:todays[7]},rasi:rasi(birth),zodiac:zodiacYear(birth),birthCard:birthCard(birth),dailyCard:dailyCard(birth,today)};}
