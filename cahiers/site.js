/* Ce qui est propre au site : installation, mode hors ligne, enregistrement des fichiers. */
window.SITE=({el,show,dlg,toast,$,pret})=>{
  navigator.storage?.persist?.().catch(()=>{});
  if('serviceWorker'in navigator){const sw=navigator.serviceWorker,avant=!!sw.controller;let maj=false;
    sw.register('sw.js').then(r=>document.addEventListener('visibilitychange',()=>document.hidden||r.update().catch(()=>{}))).catch(()=>{});
    /* Nouvelle version prête : on recharge tout seul, sauf si un cahier est ouvert */
    const recharge=()=>{if(maj&&$('ed').hidden&&$('cours').hidden&&!dlg.open){maj=false;location.reload()}};
    sw.addEventListener('controllerchange',()=>{if(!avant)return;maj=true;if(!$('ed').hidden)toast('Mise à jour prête : elle s’installe quand tu quittes ce cahier');recharge()});
    $('back').addEventListener('click',()=>setTimeout(recharge,900))}
  /* iPad n'ouvre la feuille de partage que juste après un toucher : on prépare le fichier, puis on propose un bouton. */
  pret({save:({filename,data})=>new Promise((ok,non)=>{
    const f=new File([data],filename,{type:{png:'image/png',pdf:'application/pdf',json:'application/json'}[filename.split('.').pop()]||''});
    const d=el('<div><h2>Fichier prêt</h2><p></p><div class="row foot"><button class="b">Annuler</button><button class="b c">Enregistrer</button></div></div>'),[a,b]=d.querySelectorAll('button');d.querySelector('p').textContent=filename;let fini=false;
    const fin=(g,x)=>{if(!fini){fini=true;dlg.removeEventListener('close',ferme);g(x)}},ferme=()=>fin(non,{code:'declined'});dlg.addEventListener('close',ferme);
    a.onclick=()=>dlg.close();
    b.onclick=async()=>{if(matchMedia('(pointer:coarse)').matches&&navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f]});fin(ok,{status:'saved'})}catch(e){if(e.name!=='AbortError')fin(non,e)}}
      else{const l=document.createElement('a');l.href=URL.createObjectURL(f);l.download=filename;l.click();setTimeout(()=>URL.revokeObjectURL(l.href),6e4);fin(ok,{status:'saved'})}};
    show(d)})});
  const app=navigator.standalone||matchMedia('(display-mode:standalone)').matches,b=$('inst');
  if(!app&&'standalone'in navigator){b.hidden=false;b.onclick=()=>{const d=el('<div><h2>Mettre sur l’écran d’accueil</h2><ol style="margin:0;padding-left:22px;line-height:2"><li>Ouvre cette page dans Safari.</li><li>Touche le bouton Partager (le carré avec une flèche).</li><li>Choisis « Sur l’écran d’accueil », puis « Ajouter ».</li></ol><p style="margin-top:14px">Crée tes cahiers dans l’app installée : elle ne partage pas ses notes avec Safari.</p><div class="row foot"><button class="b c">OK</button></div></div>');d.querySelector('button').onclick=()=>dlg.close();show(d)}}
};
