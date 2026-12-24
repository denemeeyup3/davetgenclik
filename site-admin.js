let V={};
const F={name:'Site başlığı',slogan:'Slogan',welcome:'Karşılama metni',notice:'Duyuru (boşsa görünmez)',address:'Açık adres (haritada aranır)',phone:'Telefon',hours:'Çalışma saatleri',instagram:'Instagram (https://...)',footer:'Alt yazı'};
const inp=(k,val,ph,type='text')=>`<input type="${type}" data-k="${k}" value="${esc(val)}" placeholder="${ph}" aria-label="${ph}">`;
const pic=(k,val,label)=>`<label>${label}<input type="file" accept="image/*" data-pic="${k}"></label>${img(val)?`<img class="prev" src="${img(val)}" alt=""><button class="ghost" data-rm="${k}">Görseli kaldır</button>`:''}`;
const del=k=>`<button class="bad" data-del="${k}">Sil</button>`;
function draw(){
  $('#p3').innerHTML=`<div class="card flat"><b>Görünüm</b><label>Tema<select data-k="skin">${['gece','ferah','turkuaz','cini','enerji'].map((s,i)=>`<option value="${s}" ${(V.skin||'turkuaz')===s?'selected':''}>${i+1}. ${s}</option>`).join('')}</select></label>${pic('logo',V.logo,'Logo')}</div>
  <div class="card flat"><b>Yazılar ve iletişim</b>${Object.entries(F).map(([k,l])=>inp(k,V[k],l)).join('')}</div>
  <div class="card flat"><b>Etkinlikler</b>${V.events.map((e,i)=>`<div class="card flat">${inp(`events.${i}.t`,e.t,'Etkinlik adı')}${inp(`events.${i}.d`,e.d,'Tarih','date')}${inp(`events.${i}.h`,e.h,'Saat','time')}${inp(`events.${i}.p`,e.p,'Yer')}${inp(`events.${i}.x`,e.x,'Açıklama')}${pic(`events.${i}.img`,e.img,'Afiş')}${del('events.'+i)}</div>`).join('')}<button class="ghost" data-add="events">+ Etkinlik ekle</button></div>
  <div class="card flat"><b>Ana sayfaya ek bölümler</b>${V.sections.map((c,i)=>`<div class="card flat">${inp(`sections.${i}.t`,c.t,'Başlık')}<textarea rows="3" data-k="sections.${i}.x" placeholder="Metin">${esc(c.x)}</textarea>${inp(`sections.${i}.u`,c.u,'Bağlantı (https://..., isteğe bağlı)')}${pic(`sections.${i}.img`,c.img,'Fotoğraf')}${del('sections.'+i)}</div>`).join('')}<button class="ghost" data-add="sections">+ Bölüm ekle</button></div>
  <button class="go" id="ssave">Hepsini kaydet</button><p id="ssmsg" class="err"></p>`;
}
const put=(k,val)=>{const p=k.split('.'),last=p.pop();p.reduce((o,x)=>o[x],V)[last]=val};
function shrink(file,max,png){return new Promise((ok,no)=>{const i=new Image();i.onload=()=>{const r=Math.min(1,max/Math.max(i.width,i.height)),c=document.createElement('canvas');c.width=i.width*r;c.height=i.height*r;const g=c.getContext('2d');if(!png){g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height)}g.drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(i.src);ok(c.toDataURL(png?'image/png':'image/jpeg',.82))};i.onerror=no;i.src=URL.createObjectURL(file)})}
function siteAdmin(){
  const p=$('#p3');
  p.oninput=e=>{const k=e.target.dataset.k;if(k)put(k,e.target.value)};
  p.onchange=async e=>{const k=e.target.dataset.pic,f=e.target.files&&e.target.files[0];if(!k||!f)return;
    try{put(k,await shrink(f,k==='logo'?800:1100,k==='logo'));draw()}catch(x){alert('Bu görsel açılamadı. JPG veya PNG dene.')}};
  p.onclick=e=>{const d=e.target.dataset;
    if(d.add){V[d.add].push({t:'',d:'',h:'',p:'',x:'',u:'',img:''});draw()}
    if(d.rm){put(d.rm,'');draw()}
    if(d.del&&confirm('Silinsin mi?')){const [a,i]=d.del.split('.');V[a].splice(+i,1);draw()}
    if(e.target.id==='ssave'){const msg=(t,ok)=>{$('#ssmsg').className=ok?'err ok':'err';$('#ssmsg').textContent=t};
      if(V.events.some(x=>!x.t.trim()||!x.d))return msg('Her etkinlikte ad ve tarih olmalı.');
      db.ref('site').set(V).then(()=>{setSkin(V.skin||'turkuaz');msg('Kaydedildi.',1)}).catch(()=>msg('Kaydedilemedi.'))}};
  db.ref('site').once('value').then(s=>{V=s.val()||{};V.events=Object.values(V.events||{});V.sections=Object.values(V.sections||{});draw()}).catch(()=>{p.textContent='Ayarlar yüklenemedi, sayfayı yenile.'});
}
