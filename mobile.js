/* Telefon/planshet boshqaruvi. PC'da faqat WebGL xato oynasi ishlaydi. */
(()=>{
addEventListener('webglcontextlost',()=>{const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;z-index:2147483647;display:grid;place-content:center;gap:14px;padding:24px;text-align:center;background:#090b12;color:#fff;font:16px system-ui';
 d.innerHTML='<div>Grafika to‘xtab qoldi. Qurilma xotirasi yetmagan bo‘lishi mumkin.</div><button style="padding:12px 20px">Qayta yuklash</button>';d.querySelector('button').onclick=()=>location.reload();document.body.appendChild(d)},true);
if(!matchMedia('(pointer:coarse)').matches)return;
document.documentElement.classList.add('touch');
try{if(!localStorage.getItem('cvSet'))localStorage.setItem('cvSet',JSON.stringify({quality:'Low',shadows:false,res:.7,debris:.4}))}catch(_){}
/* telefonda pointer lock yo‘q: o‘yin uchun taqlid qilinadi */
let lock=null;const changed=()=>setTimeout(()=>document.dispatchEvent(new Event('pointerlockchange')),0);
Object.defineProperty(document,'pointerLockElement',{configurable:true,get:()=>lock});
Element.prototype.requestPointerLock=function(){lock=this;changed()};
document.exitPointerLock=()=>{if(lock){lock=null;changed()}};
const held=new Set();
const key=(code,down)=>{down?held.add(code):held.delete(code);const k=code.startsWith('Digit')?code.slice(5):code.startsWith('Key')?code.slice(3).toLowerCase():code==='Space'?' ':code;
 document.dispatchEvent(new KeyboardEvent(down?'keydown':'keyup',{code,key:k,bubbles:true,cancelable:true}))};
const tap=code=>{key(code,true);setTimeout(()=>key(code,false),60)};
const mouse=(type,button)=>(lock||document.body).dispatchEvent(new MouseEvent(type,{button,bubbles:true,cancelable:true}));
addEventListener('DOMContentLoaded',()=>{
const css=document.createElement('style');css.textContent=`
.touch #help,.touch #voiceHud,.touch #camToggle,.touch #camWidget,.touch #konBtn,.touch #right,.touch #top .field,.touch #pointerHint,.touch #deck196,.touch #bookIcon,.touch #cvArenaBtn,.touch #gps122:not(.large122){display:none!important}
.touch #top{opacity:.55;transform:scale(.7);transform-origin:top left}
.touch #bottom{top:calc(8px + env(safe-area-inset-top));bottom:auto!important;width:min(230px,32vw)!important;left:50%!important;transform:translateX(-50%)!important}
.touch #cvPractice:not(.show){display:none!important}.touch #cvPractice{z-index:2002!important;position:fixed!important;left:8px!important;right:auto!important;top:50px!important;bottom:auto!important;max-height:calc(100% - 60px);overflow:auto}
.touch #cvPractice button{background:#2a2145!important;color:#fff!important;border:1px solid #8a5cc0;border-radius:5px;padding:6px 10px}
#tc{position:fixed;inset:0;z-index:2000;display:none;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;font:600 15px system-ui;color:#fff}
#tc button{position:absolute;width:48px;height:48px;border-radius:50%;border:1px solid #ffffff55;background:#10101c80;color:#fff;font:inherit;padding:0;touch-action:none}
#tc button.on{background:#a04470cc}
#tc .row{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(8px + env(safe-area-inset-bottom));display:flex;gap:8px}
#tc .row button,#tc .top button{position:static;width:44px;height:44px}
#tc .top{position:absolute;right:calc(10px + env(safe-area-inset-right));top:calc(8px + env(safe-area-inset-top));display:flex;gap:8px}
#tc .more{position:absolute;left:50%;transform:translateX(-50%);bottom:calc(60px + env(safe-area-inset-bottom));display:none;gap:8px;flex-wrap:wrap;justify-content:center;width:min(340px,70vw)}
#tc .more button{position:static;width:44px;height:44px}
#joy{position:absolute;left:calc(18px + env(safe-area-inset-left));bottom:calc(18px + env(safe-area-inset-bottom));width:120px;height:120px;border-radius:50%;border:2px solid #ffffff40;background:#10101c55}
#joy i{position:absolute;left:35px;top:35px;width:50px;height:50px;border-radius:50%;background:#ffffff70}
#rot{position:fixed;inset:0;z-index:2001;display:none;place-content:center;text-align:center;background:#090b12ee;color:#fff;font:18px system-ui;padding:30px}
@media(max-height:520px){#cvM{justify-content:flex-start!important;padding:8px 20px!important}#cvM h1{font-size:30px!important;line-height:1!important;margin:2px 0!important}#cvM nav{gap:6px!important}#cvM button{padding:7px 10px!important;min-height:0!important}#cvM .cover p{margin:3px 0!important}}
@media(max-width:430px){#tc .row{gap:4px}}`;
document.head.appendChild(css);
const el=(tag,attr,parent)=>{const e=document.createElement(tag);Object.assign(e,attr);parent.appendChild(e);return e};
const ui=el('div',{id:'tc'},document.body),look=el('div',{},ui);look.style.cssText='position:absolute;inset:0';
const joy=el('div',{id:'joy'},ui),knob=el('i',{},joy),rot=el('div',{id:'rot',textContent:'Telefonni yotiq (gorizontal) ushlang ⟳'},document.body);
const drag=(node,start,move,end)=>{let id=null;node.addEventListener('pointerdown',e=>{if(id!==null)return;id=e.pointerId;try{node.setPointerCapture(id)}catch(_){}e.preventDefault();e.stopPropagation();start(e)});
 node.addEventListener('pointermove',e=>{if(e.pointerId===id)move(e)});for(const n of ['pointerup','pointercancel','lostpointercapture'])node.addEventListener(n,e=>{if(e.pointerId===id){id=null;end()}})};
/* joystik: oxirigacha surilsa yuguradi */
const set=(code,on)=>{if(on!==held.has(code))key(code,on)};
const steer=e=>{const r=joy.getBoundingClientRect();let x=(e.clientX-r.left-60)/50,y=(e.clientY-r.top-60)/50;const l=Math.hypot(x,y);if(l>1){x/=l;y/=l}knob.style.transform=`translate(${x*35}px,${y*35}px)`;
 set('KeyW',y<-.35);set('KeyS',y>.35);set('KeyA',x<-.35);set('KeyD',x>.35);set('ShiftLeft',l>1.15)};
drag(joy,steer,steer,()=>{knob.style.transform='';for(const c of ['KeyW','KeyS','KeyA','KeyD','ShiftLeft'])set(c,false)});
/* ekranni surib qarash */
let px=0,py=0;drag(look,e=>{px=e.clientX;py=e.clientY},e=>{document.dispatchEvent(new MouseEvent('mousemove',{movementX:(e.clientX-px)*1.8,movementY:(e.clientY-py)*1.8,bubbles:true}));px=e.clientX;py=e.clientY},()=>{});
const btn=(parent,label,down,up,style)=>{const b=el('button',{type:'button',textContent:label},parent);if(style)b.style.cssText=style;drag(b,()=>{b.classList.add('on');down()},()=>{},()=>{b.classList.remove('on');up&&up()});return b};
const holdKey=(p,l,c,s)=>btn(p,l,()=>key(c,true),()=>key(c,false),s);
const right=(r,b,s=48)=>`right:calc(${r}px + env(safe-area-inset-right));bottom:calc(${b}px + env(safe-area-inset-bottom));width:${s}px;height:${s}px`;
btn(ui,'✦',()=>mouse('mousedown',0),()=>mouse('mouseup',0),right(18,28,76));
holdKey(ui,'⤒','Space',right(108,18,60));
btn(ui,'✕',()=>{mouse('mousedown',2);mouse('mouseup',2)},null,right(30,120));
const row=el('div',{className:'row'},ui),more=el('div',{className:'more'},ui);
for(const n of ['1','2','3','5'])holdKey(row,n,'Digit'+n);
holdKey(row,'📖','KeyQ');
btn(row,'⋯',()=>{more.style.display=more.style.display==='flex'?'none':'flex'});
for(const [l,c] of [['4','Digit4'],['6','Digit6'],['7','Digit7'],['8','Digit8'],['9','Digit9'],['0','Digit0'],['B','KeyB'],['F','KeyF'],['N','KeyN'],['J','KeyJ']])holdKey(more,l,c);
const top=el('div',{className:'top'},ui);
btn(top,'⚔',()=>document.getElementById('cvPractice')?.classList.toggle('show'));holdKey(top,'👁','KeyV');holdKey(top,'🗺','KeyM');holdKey(top,'☰','Escape');
let was=false;setInterval(()=>{const m=document.getElementById('cvM'),book=document.getElementById('bookOpen');
 const on=!!lock&&(!m||m.style.display==='none')&&(!book||book.hidden);ui.style.display=on?'block':'none';rot.style.display=on&&innerHeight>innerWidth?'grid':'none';
 if(was&&!on){for(const c of [...held])key(c,false);mouse('mouseup',0);knob.style.transform='';more.style.display='none';document.getElementById('cvPractice')?.classList.remove('show')}was=on},150);
});
})();
