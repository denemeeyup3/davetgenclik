(()=>{
  const root=document.documentElement;
  let saved; try{saved=localStorage.getItem('theme')}catch(e){}
  root.dataset.theme=saved||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
  document.addEventListener('DOMContentLoaded',()=>{
    const b=document.createElement('button');
    b.type='button';b.className='theme';
    const label=()=>b.textContent=root.dataset.theme==='dark'?'☀️ Açık':'🌙 Koyu';
    b.onclick=()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';try{localStorage.setItem('theme',root.dataset.theme)}catch(e){}label()};
    label();document.querySelector('nav').append(b);
  });
})();
