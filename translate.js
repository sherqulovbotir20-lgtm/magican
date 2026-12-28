(()=>{
const box=document.getElementById('uzTr'),dict={hello:'salom',hi:'salom','thank you':'rahmat',yes:'ha',no:"yo'q",stop:"to'xta",help:'yordam bering',goodbye:'xayr',fire:'olov'},cache=new Map();
let last='',wait,hide;
async function tr(text){const k=text.toLowerCase().replace(/[.,!?]/g,'').trim();if(dict[k])return dict[k];if(cache.has(k))return cache.get(k);
 const r=await fetch('https://api.mymemory.translated.net/get?langpair=en|uz&q='+encodeURIComponent(text)),j=await r.json();
 if(j.responseStatus!=200)throw 0;const out=j.responseData.translatedText;cache.set(k,out);return out}
function seen(el){const lang=document.getElementById('micLanguage'),text=el.textContent.replace(/^\u2713\s*/,'').trim();
 if(!lang||!lang.value.startsWith('en')||!/[a-z]/i.test(text)||text===last)return;
 clearTimeout(wait);wait=setTimeout(async()=>{last=text;let uz;try{uz=await tr(text)}catch(e){uz='(tarjima uchun internet kerak)'}
  if(last!==text)return;box.textContent=text+' / '+uz;box.style.display='block';clearTimeout(hide);hide=setTimeout(()=>box.style.display='none',6000)},700)}
for(const id of ['heard','micTranscript']){const el=document.getElementById(id);if(el)new MutationObserver(()=>seen(el)).observe(el,{childList:true,characterData:true,subtree:true})}
})();