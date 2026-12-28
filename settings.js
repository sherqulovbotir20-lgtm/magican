/* Menyu ochiq paytda: ovoz va slotlar paneli tugmalari */
addEventListener('DOMContentLoaded',()=>{
 const box=document.createElement('div');box.id='cvExtra';document.body.appendChild(box);
 let slots=false;try{slots=localStorage.getItem('cvSlots')==='1'}catch(_){}
 const make=(label,get,set)=>{const b=document.createElement('button');b.type='button';const draw=()=>b.textContent=label+': '+(get()?'yoniq':'o‘chiq');
  b.onclick=()=>{set(!get());draw()};draw();box.appendChild(b)};
 const apply=()=>document.body.classList.toggle('show-slots',slots);apply();
 make('Ovoz',()=>window.cvSound.on,v=>window.cvSound.set(v));
 if(!document.documentElement.classList.contains('touch'))make('Slotlar',()=>slots,v=>{slots=v;try{localStorage.setItem('cvSlots',v?'1':'0')}catch(_){}apply()});
 setInterval(()=>{const m=document.getElementById('cvM');box.style.display=m&&m.style.display!=='none'?'flex':'none'},200);
});
