/* Lien avec l'app Mes cahiers (dossier cahiers/) : même site, donc mêmes données sur un même appareil.
   Ajoute « Mes notes » dans chaque matière et chaque chapitre. */
{
const vue=document.querySelector('#vue'),nav=document.querySelector('#nav'),dedans=self!==top;
if(dedans)document.documentElement.classList.add('dansnotes');
document.head.append(Object.assign(document.createElement('style'),{textContent:`.dansnotes nav{padding-bottom:10px}.nt{margin:26px 0 8px}.nt h2{margin-bottom:12px}.nts{display:flex;gap:12px;overflow-x:auto;margin:0 -18px 14px;padding:2px 18px;scrollbar-width:none}.nts button{flex:none;width:132px;font-size:14px;font-weight:600;line-height:1.3}.nts .v{display:block;width:132px;height:165px;border-radius:14px;margin-bottom:6px;background:var(--pan) center top/cover;box-shadow:0 0 0 1px rgb(255 255 255/.12) inset}nav button{min-width:0}.cn{display:block;max-width:100%;max-height:min(38vh,300px);margin:auto;border-radius:10px}`}));
const lire=()=>new Promise(ok=>{try{const q=indexedDB.open('cahiers',1);q.onupgradeneeded=()=>q.result.createObjectStore('kv');q.onerror=()=>ok([]);q.onsuccess=()=>{const d=q.result,s=d.transaction('kv').objectStore('kv'),l=[];s.get('index').onsuccess=e=>{const ids=e.target.result||[];for(const i of ids)s.get('nb:'+i).onsuccess=x=>x.target.result&&!x.target.result.del&&l.push(x.target.result)};s.transaction.oncomplete=()=>{const t=d.transaction('kv').objectStore('kv');t.transaction.oncomplete=()=>{d.close();ok(l.sort((a,b)=>b.u-a.u))};for(const b of l)for(const p of b.pages)t.get('min:'+p.id).onsuccess=x=>p.min=x.target.result;t.get('index')}}}catch{ok([])}});
const aller=(h,titre='')=>{if(dedans)return parent.postMessage({cahiers:h,titre},location.origin);try{localStorage.setItem('cahiers-titre',titre)}catch{}location.href='cahiers/'+(h?'#'+h:'')};
const E=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x)e.textContent=x;return e};
/* Cartes créées au lasso dans Mes cahiers, rangées par chapitre */
let parCh=new Map(),nbC=0;const face=f=>f?.img?(/^data:image\/(png|jpeg);base64,[\w+/=]+$/.test(f.img)?`<img class="cn" alt="Extrait de tes notes" src="${f.img}">`:''):String(f?.txt||'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';').replace(/\n/g,'<br>');
window.CARTES_NOTES=c=>parCh.get(c.id)?.map(k=>({...k,c}));
const chargeCartes=()=>new Promise(ok=>{try{const q=indexedDB.open('cahiers',1);q.onupgradeneeded=()=>q.result.createObjectStore('kv');q.onerror=()=>ok();q.onsuccess=()=>{const d=q.result,t=d.transaction('kv'),s=t.objectStore('kv'),l=[];s.get('cartes').onsuccess=e=>{for(const i of e.target.result||[])s.get('carte:'+i).onsuccess=x=>x.target.result&&l.push(x.target.result)};t.oncomplete=()=>{d.close();parCh=new Map();nbC=l.length;for(const k of l){const a=parCh.get(k.ch)||[];a.push({id:'note-'+k.id,s:'',r:face(k.q),v:face(k.r),note:1});parCh.set(k.ch,a)}ok()}}}catch{ok()}});
const majC=(tj)=>chargeCartes().then(()=>{if(nbC||tj){window.majCartes?.();if(!vue.querySelector('.nt'))ajoute()}});
let tour=0;
const ajoute=async()=>{const m=location.hash.slice(1).match(/^([mc])-(.+)$/),n=++tour;if(location.hash=='#cartes'){if(!nbC||vue.querySelector('.nt')||vue.querySelector('h1')?.textContent!='Cartes')return;const b=E('button','b s w nt','Mes cartes de cours ('+nbC+')');b.dataset.a='session';b.dataset.n='1';b.style.margin='0 0 14px';vue.querySelector('.mat')?.before(b);return}if(!m||m[2].startsWith('pe'))return;
  const chap=m[1]=='c'?m[2]:'',mat=chap?vue.querySelector('[data-go^="m-"]')?.dataset.go.slice(2):m[2],titre=vue.querySelector('h1')?.textContent||'';if(!mat||mat=='pe')return;
  const bs=await lire();if(n!=tour||vue.querySelector('.nt'))return;
  const pages=bs.flatMap(b=>b.pages.map((p,i)=>({...p,b,i}))).filter(p=>chap?p.ch==chap:p.b.mat==mat).slice(0,30);
  const s=E('section','nt');s.append(E('h2','',chap?'Mes notes sur ce chapitre':'Mes notes'));
  if(pages.length){const l=E('div','nts');for(const p of pages){const b=E('button'),v=E('span','v');if(/^data:image\/jpeg;base64,[\w+/=]+$/.test(p.min||''))v.style.backgroundImage=`url(${p.min})`;b.append(v,p.ct&&!chap?p.ct:p.b.name+', page '+(p.i+1));b.onclick=()=>aller('p-'+p.id);l.append(b)}s.append(l)}
  else{const p=E('p','m',chap?'Aucune page liée pour l’instant.':'Aucun cahier pour cette matière.');p.style.marginBottom='12px';s.append(p)}
  const nk=chap?parCh.get(chap)?.length||0:0;if(nk){const p=E('p','m',nk+(nk>1?' cartes créées':' carte créée')+' depuis tes notes, dans l’onglet Cartes.');p.style.marginBottom='12px';s.append(p)}
  const go=E('button','b s w',chap?(pages.length?'Continuer mes notes':'Prendre des notes sur ce chapitre'):bs.some(b=>b.mat==mat)?'Ouvrir mon cahier':'Créer le cahier de '+titre);go.onclick=()=>aller(chap?`e-${mat}-${chap}`:'n-'+mat,titre);s.append(go);
  (vue.firstElementChild||vue).append(s)};
const bouton=()=>{if(dedans||nav.querySelector('.vn'))return;const b=E('button','vn');b.innerHTML='<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l5 9-3 6h-4l-3-6zM12 3v8M9 21h6"/></svg>Notes';b.onclick=()=>aller('');nav.append(b)};
const ov=new MutationObserver(()=>{if(!vue.querySelector('.nt'))ajoute()}),on=new MutationObserver(bouton);ov.observe(vue,{childList:true});on.observe(nav,{childList:true});ajoute();bouton();majC();
addEventListener('message',e=>{if(e.origin===location.origin&&e.data?.cartes)majC(true)});
addEventListener('pageshow',e=>{if(e.persisted){majC(true);vue.querySelector('.nt')?.remove();ajoute()}});
}
