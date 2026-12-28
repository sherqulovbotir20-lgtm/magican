/* Ovoz sozlamasi (standart: o‘chiq). Menyudagi tugma sahifani qayta yuklamasdan yoqadi. */
(()=>{let on=false;try{on=localStorage.getItem('cvSound')==='1'}catch(_){}
const P=window.AudioNode&&AudioNode.prototype,masters=new Map(),muted=new Set();
if(P){const connect=P.connect,disconnect=P.disconnect;
 const live=d=>d instanceof AudioDestinationNode&&!(window.OfflineAudioContext&&d.context instanceof OfflineAudioContext);
 const master=d=>{let m=masters.get(d.context);if(!m){m=d.context.createGain();m.gain.value=on?1:0;connect.call(m,d);masters.set(d.context,m)}return m};
 P.connect=function(d,...a){if(live(d)&&this!==masters.get(d.context)){connect.call(this,master(d),...a);return d}return connect.call(this,d,...a)};
 P.disconnect=function(d,...a){if(d&&typeof d==='object'&&live(d))return disconnect.call(this,master(d),...a);return disconnect.apply(this,arguments)};}
const play=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){if(!on&&!this.muted){this.muted=true;muted.add(this)}return play.call(this)};
if(window.speechSynthesis){const speak=speechSynthesis.speak.bind(speechSynthesis);speechSynthesis.speak=u=>{if(on)speak(u)}}
window.cvSound={get on(){return on},set(v){on=!!v;try{localStorage.setItem('cvSound',on?'1':'0')}catch(_){}
 for(const m of masters.values())m.gain.value=on?1:0;
 if(on){for(const e of muted)e.muted=false;muted.clear()}else{window.speechSynthesis?.cancel();for(const e of document.querySelectorAll('audio,video'))if(!e.muted){e.muted=true;muted.add(e)}}}};
})();
