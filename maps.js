(()=>{let box=null,wasPlaying=false,busy=false;
const get=(s,k)=>{try{return s.getItem(k)}catch(_){return null}};
const cur=()=>get(localStorage,'cvMap')==='1'?1:2;
const NAMES={1:'MAP 1 — Shahar',2:'MAP 2 — Qishloq va dacha',3:'MAP 3 — Tog‘ arena'};
const here=()=>window.cvArena?.on()?3:cur();
const css=document.createElement('style');css.textContent=`
.tpO{position:fixed;inset:0;z-index:100000;display:flex;flex-direction:column;gap:18px;align-items:center;justify-content:center;background:radial-gradient(circle,#1b1440,#03040c 70%);color:#fff;font:600 18px system-ui,sans-serif;text-align:center}
.tpO svg{width:min(80vmin,520px);height:min(80vmin,520px)}
.tpP{cursor:pointer}.tpP:hover circle,.tpP:focus circle{fill:#fff}
.tpLand{animation:tpSpin 24s linear infinite}@keyframes tpSpin{to{transform:translateX(-400px)}}
.tpRing{width:170px;height:170px;border-radius:50%;border:6px solid transparent;border-top-color:#8fe3ff;border-bottom-color:#c58bff;animation:tpTurn .7s linear infinite}@keyframes tpTurn{to{transform:rotate(360deg)}}
.tpO button{font:700 20px system-ui;padding:14px 30px;border-radius:10px;border:2px solid #8fe3ff;background:#1b1530;color:#fff;cursor:pointer}`;document.head.appendChild(css);
const land='<path d="M40 90q40-40 80-10t40 40q-30 30-60 10t-60-40zM180 200q50-20 70 20t-20 70q-40 10-30-30t-20-60zM290 70q50-30 90 10t-10 50q-30-10-50 10t-30-70z" fill="#3f9d6a"/>';
const pin=(n,x,y)=>`<g class="tpP" data-map="${n}" tabindex="0" role="button" aria-label="${NAMES[n]}"><circle cx="${x}" cy="${y}" r="16" fill="${n===here()?'#7dff9b':'#ffcf8a'}" stroke="#fff" stroke-width="3"/><text x="${x}" y="${y+6}" text-anchor="middle" font-size="17" font-weight="800" fill="#1b1530">${n}</text><text x="${x}" y="${y+38}" text-anchor="middle" font-size="14" fill="#fff" stroke="#000" stroke-width="3" paint-order="stroke">${NAMES[n]}${n===here()?' ✓':''}</text></g>`;
const overlay=html=>{const d=document.createElement('div');d.className='tpO';d.innerHTML=html;document.body.appendChild(d);return d};
const close=resume=>{if(!box)return;box.remove();box=null;if(resume&&wasPlaying)document.getElementById('play').click()};
const open=()=>{wasPlaying=!!document.pointerLockElement;document.exitPointerLock?.();
 box=overlay(`<div>Qayerga teleport bo‘lamiz?</div><svg viewBox="0 0 400 400"><defs><clipPath id="tpC"><circle cx="200" cy="200" r="180"/></clipPath><radialGradient id="tpG" cx=".35" cy=".3"><stop offset="0" stop-color="#fff" stop-opacity=".25"/><stop offset="1" stop-color="#000" stop-opacity=".65"/></radialGradient></defs><g clip-path="url(#tpC)"><rect width="400" height="400" fill="#1e5fa8"/><g class="tpLand">${land}<g transform="translate(400)">${land}</g></g><circle cx="200" cy="200" r="180" fill="url(#tpG)"/></g><circle cx="200" cy="200" r="181" fill="none" stroke="#8fe3ff" stroke-width="3" opacity=".7"/>${pin(1,130,160)}${pin(2,270,240)}${pin(3,275,105)}</svg><div style="font-size:13px;opacity:.7">1, 2 yoki 3 · yopish: M</div>`);
 box.querySelectorAll('.tpP').forEach(g=>g.onclick=()=>pick(+g.dataset.map))};
const pick=n=>{if(busy)return;if(n===here())return close(true);
 // Arena shahar xaritasi ichida: shaharda bo'lsak qayta yuklamasdan o'tamiz
 if(window.cvArena&&(n===3||n===1)&&cur()===1){close(true);window.cvArena.go();return}
 try{localStorage.setItem('cvMap',n===3?1:n);if(n===3)sessionStorage.setItem('cvArena','1');else sessionStorage.removeItem('cvArena');sessionStorage.setItem('cvTp',n);sessionStorage.setItem('cvQ',document.getElementById('quality').value)}catch(_){return alert('Brauzer xaritani saqlashga ruxsat bermadi')}
 busy=true;box.innerHTML='<div class="tpRing"></div><div>TELEPORT… '+NAMES[n]+'</div>';setTimeout(()=>location.reload(),600)};
addEventListener('keydown',e=>{if(e.code==='KeyM'){e.stopImmediatePropagation();if(!e.repeat&&!busy)box?close(true):open()}else if(box){e.stopImmediatePropagation();if(e.code==='Digit1')pick(1);if(e.code==='Digit2')pick(2);if(e.code==='Digit3')pick(3);if(e.code==='Escape')close(false)}},true);
// Yangi xaritaga yetib kelish: menyu o'rniga teleport ekrani
const to=get(sessionStorage,'cvTp');
if(to){busy=true;const d=overlay('<div class="tpRing"></div><div>TELEPORT… '+NAMES[to]+'</div><div class="tpMsg"></div>'),t0=Date.now();
 const done=()=>{try{sessionStorage.removeItem('cvTp')}catch(_){}d.remove();busy=false};
 const wait=setInterval(()=>{const play=document.getElementById('play'),q=document.getElementById('quality');
  if(!window.__cvReady||!play||play.disabled){if(Date.now()-t0>30000&&!d.querySelector('button')){d.querySelector('.tpMsg').textContent='Yuklanish cho‘zilyapti…';const x=document.createElement('button');x.textContent='Menyuni ko‘rsatish';x.onclick=()=>{clearInterval(wait);done()};d.appendChild(x)}return}
  clearInterval(wait);q.value=get(sessionStorage,'cvQ')||'Auto';q.dispatchEvent(new Event('change'));play.click();done()},100)}
})()