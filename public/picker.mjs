const TOTAL=78;
const wait=ms=>new Promise(r=>setTimeout(r,ms));

export function openPicker(root,{count,labels,shuffle,calm,onDone}){
  let pool=shuffle(),picked=[],busy=false,focusIdx=0;
  const ringCards=Array.from({length:TOTAL},(_,i)=>{const row=Math.floor(i/26),col=i%26;return `<button type="button" class="pk-card" style="--i:${i};--row:${row};--col:${col};--odd:${row%2}" data-i="${i}" data-row="${row}" tabindex="${i?-1:0}" aria-label="ไพ่คว่ำใบที่ ${i+1}" aria-pressed="false"></button>`;}).join('');
  const slots=labels.map((l,i)=>`<li class="pk-slot" data-slot="${i}"><span class="pk-mini"><b>${i+1}</b></span><small>${l}</small></li>`).join('');
  root.innerHTML=`<div class="pk-stage"><div class="pk-ring" role="group" aria-label="ไพ่ 78 ใบ เรียงสามแถว เลื่อนซ้ายขวาแล้วแตะใบที่ต้องการ">${ringCards}</div></div><div class="pk-center"><p class="pk-count" aria-live="polite"><b>0</b><span>/${count}</span></p><p class="pk-tip">เลื่อนแถวไพ่ แล้วแตะเลือก ${count} ใบ</p><div class="pk-tools"><button type="button" data-act="shuffle">สับไพ่</button><button type="button" data-act="cut">ตัดไพ่</button><button type="button" data-act="auto">เลือกให้</button><button type="button" data-act="reset" disabled>เลือกใหม่</button></div><button type="button" class="button gold pk-go" data-act="go" disabled>ทำนาย ✦</button></div><ol class="pk-tray">${slots}</ol>`;
  root.hidden=false;
  const ring=root.querySelector('.pk-ring'),stage=root.querySelector('.pk-stage'),cards=[...root.querySelectorAll('.pk-card')];
  const $=s=>root.querySelector(s);

  function sync(){
    $('.pk-count b').textContent=picked.length;
    $('[data-act=go]').disabled=picked.length!==count;
    $('[data-act=reset]').disabled=!picked.length;
    $('[data-act=auto]').disabled=picked.length===count;
    root.classList.toggle('is-full',picked.length===count);
    root.querySelectorAll('.pk-slot').forEach((s,i)=>s.classList.toggle('is-filled',i<picked.length));
    cards.forEach(c=>{const k=picked.indexOf(+c.dataset.i);c.classList.toggle('is-picked',k>=0);c.setAttribute('aria-pressed',String(k>=0));c.dataset.order=k>=0?k+1:'';});
  }
  function toggle(i){
    if(busy)return;
    const k=picked.indexOf(i);
    if(k>=0)picked.splice(k,1);
    else if(picked.length<count)picked.push(i);
    else{root.classList.remove('nudge');void root.offsetWidth;root.classList.add('nudge');return;}
    sync();
  }
  async function animate(cls,ms){busy=true;root.classList.add('busy');ring.classList.add(cls);await wait(calm?0:ms);ring.classList.remove(cls);await wait(calm?0:ms*.8);root.classList.remove('busy');busy=false;}

  let drag=null,moved=false;
  stage.addEventListener('pointerdown',e=>{drag={x:e.clientX,left:stage.scrollLeft};moved=false;});
  stage.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.x;if(Math.abs(dx)<=8)return;moved=true;stage.scrollLeft=drag.left-dx;});
  stage.addEventListener('pointerup',()=>{drag=null;});
  stage.addEventListener('pointercancel',()=>{drag=null;});
  ring.addEventListener('click',e=>{if(moved){moved=false;return;}const c=e.target.closest('.pk-card');if(c)toggle(+c.dataset.i);});
  ring.addEventListener('keydown',e=>{
    const step={ArrowRight:1,ArrowDown:1,ArrowLeft:-1,ArrowUp:-1}[e.key];if(!step)return;
    e.preventDefault();cards[focusIdx].tabIndex=-1;focusIdx=(focusIdx+step+TOTAL)%TOTAL;cards[focusIdx].tabIndex=0;cards[focusIdx].focus();
  });
  root.querySelector('.pk-center').addEventListener('click',async e=>{
    const act=e.target.closest('button[data-act]')?.dataset.act;if(!act||busy)return;
    if(act==='shuffle'){picked=[];sync();pool=shuffle();await animate('gather',520);}
    else if(act==='cut'){const k=8+Math.floor(Math.random()*(TOTAL-16));pool=[...pool.slice(k),...pool.slice(0,k)];await animate('cutting',420);}
    else if(act==='reset'){picked=[];sync();}
    else if(act==='auto'){busy=true;const free=cards.map((_,i)=>i).filter(i=>!picked.includes(i));while(picked.length<count&&free.length){picked.push(free.splice(Math.floor(Math.random()*free.length),1)[0]);sync();await wait(calm?0:count>5?90:220);}busy=false;}
    else if(act==='go'){const chosen=picked.map(i=>pool[i]);root.hidden=true;onDone(chosen);}
  });
  sync();
  stage.scrollLeft=Math.max(0,(stage.scrollWidth-stage.clientWidth)/2);
}
