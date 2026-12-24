(()=>{
  const root=document.documentElement;
  let saved; try{saved=localStorage.getItem('theme')}catch(e){}
  let skin='turkuaz'; try{skin=localStorage.getItem('skin')||skin}catch(e){}
  const auto=s=>s==='gece'||matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';
  root.dataset.skin=skin;root.dataset.theme=saved||auto(skin);
  window.setSkin=s=>{root.dataset.skin=s;try{localStorage.setItem('skin',s);saved=localStorage.getItem('theme')}catch(e){}
    if(!saved){root.dataset.theme=auto(s);const b=document.querySelector('.theme');if(b)b.textContent=root.dataset.theme==='dark'?'☀️ Açık':'🌙 Koyu'}};
  document.addEventListener('DOMContentLoaded',()=>{
    const b=document.createElement('button');
    b.type='button';b.className='theme';
    const label=()=>b.textContent=root.dataset.theme==='dark'?'☀️ Açık':'🌙 Koyu';
    b.onclick=()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('theme',root.dataset.theme)}catch(e){}label()};
    label();document.querySelector('nav').append(b);
  });
})();
