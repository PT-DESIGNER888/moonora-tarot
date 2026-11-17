const months=['มกราคม','กุมภาพันธ์','มีนาคม','เมษายน','พฤษภาคม','มิถุนายน','กรกฎาคม','สิงหาคม','กันยายน','ตุลาคม','พฤศจิกายน','ธันวาคม'];
const shortMonths=['ม.ค.','ก.พ.','มี.ค.','เม.ย.','พ.ค.','มิ.ย.','ก.ค.','ส.ค.','ก.ย.','ต.ค.','พ.ย.','ธ.ค.'];
const weekdays=['อา','จ','อ','พ','พฤ','ศ','ส'];
const pad=n=>String(n).padStart(2,'0');
const iso=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const be=y=>y+543;
const sameDay=(a,b)=>!!a&&!!b&&iso(a)===iso(b);
const display=d=>`${pad(d.getDate())}/${pad(d.getMonth()+1)}/${be(d.getFullYear())}`;
const fullLabel=d=>`${d.getDate()} ${months[d.getMonth()]} ${be(d.getFullYear())}`;

export function parseThaiDate(text){
  const m=text.trim().match(/^(\d{1,2})[/\-. ](\d{1,2})[/\-. ](\d{4})$/);
  if(!m)return null;
  const d=+m[1],mo=+m[2];let y=+m[3];
  if(y>2400)y-=543;
  const dt=new Date(y,mo-1,d);
  return dt.getFullYear()===y&&dt.getMonth()===mo-1&&dt.getDate()===d?dt:null;
}

export function datePicker(root,{min,max,onChange}){
  const input=root.querySelector('.dp-input'),hidden=root.querySelector('input[type=hidden]'),panel=root.querySelector('.dp-panel'),clear=root.querySelector('.dp-clear');
  let value=null,view='year',cursor=new Date(2000,0,1);
  const clamp=d=>d<min?new Date(min):d>max?new Date(max):d;
  const yearStart=y=>y-((y-1900)%12+12)%12;
  const select=(d,close=true)=>{value=d;hidden.value=d?iso(d):'';if(close||!d)input.value=d?display(d):input.value;input.setCustomValidity('');clear.hidden=!input.value;onChange?.(d);if(close)hide(true);};

  const cell=(label,{act,val,focus,disabled,selected,today,muted,aria})=>`<button type="button" class="dp-cell${selected?' is-selected':''}${today?' is-today':''}${muted?' is-muted':''}" data-act="${act}" data-val="${val}" tabindex="${focus?0:-1}"${focus?' data-focus':''}${disabled?' disabled':''}${aria?` aria-label="${aria}"`:''}${selected?' aria-pressed="true"':''}><span>${label}</span></button>`;

  function render(){
    const y=cursor.getFullYear(),mo=cursor.getMonth();
    let title,grid,step;
    if(view==='date'){
      title=`<button type="button" class="dp-title" data-act="view" data-val="month">${months[mo]}</button><button type="button" class="dp-title" data-act="view" data-val="year">${be(y)}</button>`;
      const first=new Date(y,mo,1),start=new Date(y,mo,1-first.getDay()),now=new Date();
      grid=weekdays.map(w=>`<span class="dp-week">${w}</span>`).join('')+Array.from({length:42},(_,i)=>{const d=new Date(start.getFullYear(),start.getMonth(),start.getDate()+i);return cell(d.getDate(),{act:'day',val:iso(d),focus:sameDay(d,cursor),disabled:d<min||d>max,selected:sameDay(d,value),today:sameDay(d,now),muted:d.getMonth()!==mo,aria:fullLabel(d)});}).join('');
      step='month';
    }else if(view==='month'){
      title=`<button type="button" class="dp-title" data-act="view" data-val="year">${be(y)}</button>`;
      grid=shortMonths.map((m,i)=>cell(m,{act:'month',val:i,focus:i===mo,disabled:new Date(y,i+1,0)<min||new Date(y,i,1)>max,selected:value&&value.getFullYear()===y&&value.getMonth()===i,aria:`${months[i]} ${be(y)}`})).join('');
      step='year';
    }else{
      const s=yearStart(y);
      title=`<span class="dp-title is-static">${be(s)} – ${be(s+11)}</span>`;
      grid=Array.from({length:12},(_,i)=>s+i).map(v=>cell(be(v),{act:'year',val:v,focus:v===y,disabled:v<min.getFullYear()||v>max.getFullYear(),selected:value&&value.getFullYear()===v})).join('');
      step='decade';
    }
    const hint={date:'เลือกวัน',month:'เลือกเดือนเกิด',year:'เลือกปีเกิด (พ.ศ.)'}[view];
    panel.innerHTML=`<div class="dp-head"><button type="button" class="dp-nav" data-act="prev" data-val="${step}" aria-label="ก่อนหน้า">‹</button><div class="dp-titles">${title}</div><button type="button" class="dp-nav" data-act="next" data-val="${step}" aria-label="ถัดไป">›</button></div><div class="dp-grid dp-${view}">${grid}</div><div class="dp-foot"><span>${hint}</span>${view!=='date'&&value?'<button type="button" class="dp-link" data-act="view" data-val="date">กลับไปที่วันที่เลือก</button>':''}</div>`;
  }
  const focusCell=()=>panel.querySelector('[data-focus]')?.focus();
  const move=(unit,n)=>{const y=cursor.getFullYear(),mo=cursor.getMonth(),d=cursor.getDate();cursor=clamp(unit==='day'?new Date(y,mo,d+n):unit==='month'?new Date(y,mo+n,Math.min(d,28)):new Date(y+n,mo,Math.min(d,28)));};

  function show(){if(!panel.hidden)return;view=value?'date':'year';cursor=new Date(value||clamp(new Date(1995,0,1)));render();panel.hidden=false;root.classList.add('is-open');input.setAttribute('aria-expanded','true');}
  function hide(refocus){if(panel.hidden)return;panel.hidden=true;root.classList.remove('is-open');input.setAttribute('aria-expanded','false');if(refocus)input.focus();}

  panel.addEventListener('mousedown',e=>e.preventDefault());
  panel.addEventListener('click',e=>{
    const b=e.target.closest('button[data-act]');if(!b||b.disabled)return;
    const {act,val}=b.dataset,y=cursor.getFullYear();
    if(act==='day'){const [yy,mm,dd]=val.split('-').map(Number);select(new Date(yy,mm-1,dd));return;}
    if(act==='month'){cursor=clamp(new Date(y,+val,Math.min(cursor.getDate(),28)));view='date';}
    else if(act==='year'){cursor=clamp(new Date(+val,cursor.getMonth(),1));view='month';}
    else if(act==='view'){if(val==='date'&&value)cursor=new Date(value);view=val;}
    else{const n=act==='prev'?-1:1;val==='month'?move('month',n):val==='year'?move('year',n):move('year',12*n);}
    render();focusCell();
  });
  panel.addEventListener('keydown',e=>{
    const step={ArrowLeft:-1,ArrowRight:1,ArrowUp:view==='date'?-7:-3,ArrowDown:view==='date'?7:3}[e.key];
    if(step===undefined||!e.target.closest('.dp-grid'))return;
    e.preventDefault();move(view==='date'?'day':view==='month'?'month':'year',step);render();focusCell();
  });
  input.addEventListener('click',show);
  input.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){e.preventDefault();show();focusCell();}});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){e.preventDefault();hide(root.contains(document.activeElement));}});
  input.addEventListener('input',()=>{
    const d=parseThaiDate(input.value);clear.hidden=!input.value;
    if(d&&d>=min&&d<=max){select(d,false);cursor=new Date(d);view='date';if(!panel.hidden)render();}
    else{value=null;hidden.value='';onChange?.(null);input.setCustomValidity(input.value?'กรอกวันที่เป็น วว/ดด/ปปปป เช่น 14/07/2533 และต้องไม่เกินวันนี้':'');}
  });
  input.addEventListener('blur',()=>{if(value)input.value=display(value);});
  clear.addEventListener('click',()=>{input.value='';select(null,false);clear.hidden=true;input.focus();});
  document.addEventListener('pointerdown',e=>{if(!root.contains(e.target))hide();});
  root.addEventListener('focusout',e=>{if(e.relatedTarget&&!root.contains(e.relatedTarget))hide();});
}
