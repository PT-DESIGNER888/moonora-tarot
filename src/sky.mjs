// ตำแหน่งดาวแบบความแม่นยำต่ำ (ราว 1°) จาก JPL Keplerian elements ช่วงปี 1800–2050 เพียงพอสำหรับระบุราศี
const rad=Math.PI/180,norm=x=>((x%360)+360)%360;
const elements={
  earth:[1.00000261,0.00000562,0.01671123,-0.00004392,-0.00001531,-0.01294668,100.46457166,35999.37244981,102.93768193,0.32327364,0,0],
  jupiter:[5.20288700,-0.00011607,0.04838624,-0.00013253,1.30439695,-0.00183714,34.39644051,3034.74612775,14.72847983,0.21252668,100.47390909,0.20469106],
  saturn:[9.53667594,-0.00125060,0.05386179,-0.00050991,2.48599187,0.00193609,49.95424423,1222.49362201,92.59887831,-0.41897216,113.66242448,-0.28867794]};

const centuries=date=>(date.getTime()/864e5+2440587.5-2451545)/36525;

function helio(name,T){
  const [a0,a1,e0,e1,i0,i1,L0,L1,w0,w1,O0,O1]=elements[name];
  const a=a0+a1*T,e=e0+e1*T,I=(i0+i1*T)*rad,L=L0+L1*T,varpi=w0+w1*T,O=(O0+O1*T)*rad,w=(varpi-(O0+O1*T))*rad;
  const M=norm(L-varpi)*rad;let E=M+e*Math.sin(M);
  for(let k=0;k<6;k++)E-=(E-e*Math.sin(E)-M)/(1-e*Math.cos(E));
  const x1=a*(Math.cos(E)-e),y1=a*Math.sqrt(1-e*e)*Math.sin(E);
  const cw=Math.cos(w),sw=Math.sin(w),cO=Math.cos(O),sO=Math.sin(O),cI=Math.cos(I);
  return [(cw*cO-sw*sO*cI)*x1+(-sw*cO-cw*sO*cI)*y1,(cw*sO+sw*cO*cI)*x1+(-sw*sO+cw*cO*cI)*y1];
}

// ลองจิจูดสุริยวิถีแบบ tropical (ตะวันตก) ณ วันที่ระบุ
export function longitude(name,date){
  const T=centuries(date),[ex,ey]=helio('earth',T),precession=1.3970*T;
  if(name==='sun')return norm(Math.atan2(-ey,-ex)/rad+precession);
  const [px,py]=helio(name,T);
  return norm(Math.atan2(py-ey,px-ex)/rad+precession);
}

// อายนางศ์แบบลาหิรี ใช้แปลงเป็นราศีแบบนิรายนะ (โหราศาสตร์ไทย)
export const ayanamsa=date=>23.853+50.28/3600*(date.getFullYear()+date.getMonth()/12-2000);
export const signOf=lon=>Math.floor(norm(lon)/30);
export const tropicalSign=(name,date)=>signOf(longitude(name,date));
export const siderealSign=(name,date)=>signOf(longitude(name,date)-ayanamsa(date));
