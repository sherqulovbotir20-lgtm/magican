(()=>{const L=document.getElementById('cvLoad');let w;
const done=old=>{clearInterval(w);if(old&&!document.getElementById('cvM')){L.textContent='Yuklashda xato. Sahifani qayta oching.';return}L.remove()};
w=setInterval(()=>{if(document.getElementById('cvM'))done()},100);
/* yuklanishda xato bo'lsa, xabar ko'rinishi uchun eski panel ochiladi */
addEventListener('error',()=>{if(!window.__cvReady&&L.isConnected)done(true)});
setTimeout(()=>{if(L.isConnected)done(true)},180000)})()