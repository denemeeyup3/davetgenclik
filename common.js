firebase.initializeApp(FIREBASE_CONFIG);
const auth=firebase.auth(), db=firebase.database();
const G=db.ref('game'), TS=firebase.database.ServerValue.TIMESTAMP;
const $=s=>document.querySelector(s);
const SHAPES=['▲','◆','●','■'];
let off=0; db.ref('.info/serverTimeOffset').on('value',s=>off=s.val()||0);
const now=()=>Date.now()+off;
const esc=s=>String(s==null?'':s).replace(/&/g,'&amp;').replace(/"/g,'&quot;').replace(/</g,'&lt;');
function show(id,cls='view'){document.querySelectorAll('.'+cls).forEach(v=>v.hidden=v.id!==id)}
