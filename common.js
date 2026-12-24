firebase.initializeApp(FIREBASE_CONFIG);
const auth=firebase.auth(), db=firebase.database();
const G=db.ref('game'), TS=firebase.database.ServerValue.TIMESTAMP;
const $=s=>document.querySelector(s);
const SHAPES=['▲','◆','●','■'];
let off=0; db.ref('.info/serverTimeOffset').on('value',s=>off=s.val()||0);
const now=()=>Date.now()+off;
const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
function show(id,cls='view'){document.querySelectorAll('.'+cls).forEach(v=>v.hidden=v.id!==id)}

const img=s=>/^(data:image\/|https:\/\/)/.test(s||'')?esc(s):'';
const AYLAR=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
const today=()=>new Date().toLocaleDateString('sv-SE');
const poster=(e,old)=>`<article class="poster${old?' old':''}">${img(e.img)?`<img src="${img(e.img)}" alt="${esc(e.t)} afişi">`:''}<div><time>${+e.d.slice(8)} ${AYLAR[+e.d.slice(5,7)-1]||''}${e.h?' · '+esc(e.h):''}</time><h3>${esc(e.t)}</h3>${e.p?'<p>📍 '+esc(e.p)+'</p>':''}${e.x?'<p>'+esc(e.x)+'</p>':''}</div></article>`;
document.addEventListener('click',e=>{if(!e.target.matches('.poster img'))return;const d=document.createElement('dialog');d.innerHTML=`<img src="${e.target.src}" alt="">`;d.onclick=()=>d.remove();d.onclose=()=>d.remove();document.body.append(d);d.showModal()});
db.ref('site').once('value').then(s=>{const v=s.val()||{};
  setSkin(v.skin||'turkuaz');
  if(img(v.logo))$('header img').src=v.logo;
  if(v.name){const h=$('.hero h1');if(h)h.textContent=v.name}
  if(v.slogan&&$('.hero .sl'))$('.hero .sl').textContent=v.slogan;
  if(v.footer&&$('footer'))$('footer').textContent=v.footer;
  const x=$('#extra');if(!x)return;
  const up=Object.values(v.events||{}).filter(e=>e.t&&e.d>=today()).sort((a,b)=>a.d.localeCompare(b.d)).slice(0,3);
  x.innerHTML=(up.length?'<h2 class="sec-t">Yaklaşan etkinlikler</h2><div class="posters">'+up.map(e=>poster(e)).join('')+'</div>':'')+
  Object.values(v.sections||{}).map(c=>`<section class="extra">${img(c.img)?`<img src="${img(c.img)}" alt="">`:''}<div><h3>${esc(c.t)}</h3><p style="white-space:pre-line">${esc(c.x)}</p>${/^https:\/\//.test(c.u||'')?`<a class="btnlink" href="${esc(c.u)}" target="_blank" rel="noopener">Aç</a>`:''}</div></section>`).join('');
}).catch(()=>{});
