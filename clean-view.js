(()=>{document.body.classList.add('toza');
addEventListener('keydown',e=>{if(e.code==='Backquote'&&!e.repeat)document.body.classList.toggle('toza')});
})()