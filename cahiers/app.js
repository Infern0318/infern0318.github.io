{
for(const k of Object.keys(PAL))Object.freeze(PAL[k]);
const $=i=>document.getElementById(i),uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7),root=document.documentElement;
const el=(h)=>{const t=document.createElement('template');t.innerHTML=h.trim();return t.content.firstChild};
const PW=1240,PH0=1754,MM=PW/210;let PH=PH0; // la page s'allonge toute seule quand on écrit en bas

/* ---------- Couleurs ---------- */
const hx=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),mixc=(a,b,t)=>{const A=hx(a),B=hx(b);return'#'+A.map((x,i)=>Math.round(x+(B[i]-x)*t).toString(16).padStart(2,'0')).join('')};
const lum=h=>{const[r,g,b]=hx(h);return(r*.3+g*.59+b*.11)/255},okHex=h=>/^#[0-9a-f]{6}$/i.test(h);
const PAL0=Object.values(PAL).map(p=>[...p]),TEINTES=['#5f80ff','#48d9ff','#2ed3c1','#36d98a','#b9ee45','#ffc043','#ff7a3c','#ff5c4d','#ff4f97','#9c70ff','#d8c7a4','#a9a9bd'];
/* [fond, couleur, éclat] : les palettes du site de révision, ou une palette calculée pour une couleur libre */
const palette=h=>{if(!okHex(h))h=TEINTES[0];const p=PAL0.find(p=>p[1]===h);if(p)return p;if(lum(h)<.3)h=mixc(h,'#ffffff',.4);return[mixc(h,'#000000',.86),h,mixc(h,'#ffffff',.6)]};
const FORMES_N={ma:'Vague',ph:'Planète',me:'Pendule',ch:'Atome',bi:'ADN',in:'Cube',ig:'Engrenages',an:'Bulles',sc:'Œil',en:'Cellule',mb:'Nœud',lu:'Prisme',co:'Halo',pe:'Feuilles',ea:'Molécule d’eau',so:'Système solaire',ga:'Galaxie',cr:'Cœur',ho:'Montre',pa:'Papillon',eo:'Éolienne',sa:'Sablier',fu:'Fusée',li:'Livre',fl:'Fleur',ba:'Ballon',no:'Musique',to:'Tornade'};

/* ---------- Réglages ---------- */
const INKS0=['ink','#7f9cff','#ff7d72','#4fdc94','#b48cff','#ffb15c','#ff8fc6','#5fdcee'],FLUO=['#ffe03d','#8ff07c','#ff9ad5','#7fd8ff','#ffb066'];
const R0={theme:'sombre',acc:'',font:'Syne',dock:'bas',anim:true,motif:1,hide:[],inks:INKS0,p:'points',t:'auto',g:1,lang:'fr-FR',plus:['italique'],droit:true,tri:'recent',u:0};let R={...R0};
const T={
 plume:{n:'Plume',w:7,a:2,b:26,c:'ink'},bille:{n:'Stylo',w:4,a:1,b:14,c:'#7f9cff'},feutre:{n:'Marqueur',w:14,a:6,b:50,c:'#ff7d72'},
 pinceau:{n:'Pinceau',w:20,a:6,b:70,c:'ink'},crayon:{n:'Crayon',w:7,a:2,b:40,c:'ink'},fluo:{n:'Surligneur',w:38,a:14,b:90,c:'#ffe03d'},
 gomme:{n:'Gomme',w:36,a:10,b:140},forme:{n:'Formes',w:5,a:1,b:30,c:'ink',k:'rect'},schema:{n:'Schémas'},texte:{n:'Texte',w:36,a:16,b:110,c:'ink'},lasso:{n:'Lasso'},
 gel:{n:'Stylo gel',w:6,a:2,b:20,c:'#b48cff'},fin:{n:'Feutre fin',w:3,a:1,b:10,c:'ink'},
 italique:{n:'Plume italique',w:18,a:6,b:60,c:'ink',ang:42},gothique:{n:'Plume gothique',w:30,a:10,b:80,c:'ink',ang:32},calame:{n:'Calame',w:22,a:8,b:70,c:'ink',ang:118},
 anglaise:{n:'Plume anglaise',w:14,a:4,b:44,c:'ink'},ronde:{n:'Ronde',w:12,a:4,b:40,c:'ink'},encre:{n:'Pinceau à encre',w:24,a:8,b:80,c:'ink'},
 couleur:{n:'Crayon de couleur',w:14,a:4,b:50,c:'#ff7d72'},fusain:{n:'Fusain',w:22,a:8,b:80,c:'ink'},craie:{n:'Craie',w:18,a:6,b:60,c:'#ffb15c'},aqua:{n:'Aquarelle',w:44,a:14,b:140,c:'#5fdcee'},
 neon:{n:'Néon',w:9,a:3,b:36,c:'#ff8fc6'},arc:{n:'Arc-en-ciel',w:10,a:3,b:50,c:'ink'},double:{n:'Double trait',w:14,a:6,b:50,c:'#7f9cff'},tirets:{n:'Tirets',w:5,a:2,b:20,c:'ink'},perles:{n:'Pointillés',w:7,a:3,b:30,c:'#4fdc94'},
 regle:{n:'Règle'},cache:{n:'Cache'}};
/* Stylos cachés de la barre au départ : on les choisit dans « Tous les stylos » */
const PLUS=['gel','fin','italique','gothique','calame','anglaise','ronde','encre','couleur','fusain','craie','aqua','neon','arc','double','tirets','perles'];if(window.SITE)T.dictee={n:'Dictée'};
let tool='plume',exact=true,finger=true,penSeen=false;
try{const p=JSON.parse(localStorage.getItem('cahiers-reglages-2')||'{}');for(const k in p.t||{})if(T[k])Object.assign(T[k],p.t[k]);if(T[p.tool]&&p.tool!=='schema')tool=p.tool;finger=p.finger??true;penSeen=!!p.penSeen;exact=p.exact??true;R={...R0,...p.R}}catch{}
const keep=()=>{try{const t={};for(const k in T)t[k]={w:T[k].w,c:T[k].c,k:T[k].k,fill:T[k].fill,dash:T[k].dash,ang:T[k].ang};localStorage.setItem('cahiers-reglages-2',JSON.stringify({t,tool,finger,penSeen,exact,R}))}catch{}};
let regT;const saveR=()=>{R.u=Date.now();keep();applyR();clearTimeout(regT);regT=setTimeout(pushR,900)};
const pushR=()=>ucol&&serial('reglages',()=>ucol.doc('reglages').set({reg:JSON.stringify(R),u:R.u})).catch(()=>{});
let ACC='#5f80ff';
function setAcc(h,anim=true){const p=palette(R.acc||h),st=root.style;root.classList.toggle('anim',anim);ACC=p[1];st.setProperty('--c',p[1]);st.setProperty('--c2',p[2]);st.setProperty('--d',R.theme==='clair'?mixc(p[1],'#f4f3f8',.8):R.theme==='noir'?'#000000':p[0]);st.setProperty('--e',lum(p[1])<.38?'#ffffff':'#0a0a12')}
const FONTS=['Syne','Figtree','Space Grotesk','Unbounded','Instrument Serif','Caveat'];
function applyR(){root.classList.toggle('clair',R.theme==='clair');root.classList.toggle('noir',R.theme==='noir');root.style.setProperty('--ft',`"${FONTS.includes(R.font)?R.font:'Syne'}"`);SCENE.clair=R.theme==='clair';SCENE.noir=R.theme==='noir';SCENE.fige=!R.anim;SCENE.force=!!R.animf;$('dock').className={haut:'haut2',gauche:'gauche',droite:'droite'}[R.dock]||'';
  if(book){setAcc(book.color);size();clamp();options();redraw()}else{if(vue==='hub')teinte();else setAcc(books.values().next().value?.color);options()}}

/* ---------- Papier numérique ---------- */
const PAPERS={points:'Points',croix:'Croix',lignes:'Lignes',grille:'Grille',blanc:'Uni',cornell:'Cornell',iso:'Isométrique',hexa:'Hexagones',plan:'Repère',musique:'Portées'};
const ANCIEN={seyes:'points',ligne:'lignes',petits:'grille',milli:'grille'},pat=p=>PAPERS[p]?p:ANCIEN[p]||'points';
const TINTS={auto:'Teinte du cahier',graphite:'Graphite',nuit:'Noir pur',ardoise:'Ardoise',brume:'Brume',papier:'Blanc'},FIX={graphite:'#1f1f26',nuit:'#000000',ardoise:'#17222c',brume:'#e9eaf0',papier:'#ffffff'};
const surf=(t,c)=>FIX[t]||(okHex(t)?t:mixc('#111117',palette(c)[1],.07)),isDark=(t,c)=>lum(surf(t,c))<.5;
function paper(c,type,tint,acc,gap=1){
  const bg=surf(tint,acc),d=lum(bg)<.5,k=[.55,1,1.9][R.motif]??1,A=(o)=>(d?`rgb(255 255 255/${o*k})`:`rgb(20 20 40/${o*k*1.2})`),p=pat(type),G=[36,48,64][gap]??48;
  c.fillStyle=bg;c.fillRect(0,0,PW,PH);const x0=(PW%G)/2;
  const L=(a,s,w=1.2)=>{c.beginPath();for(const[x,y,X,Y]of a){c.moveTo(x,y);c.lineTo(X,Y)}c.strokeStyle=s;c.lineWidth=w;c.stroke()};
  const H=(g=G,o=g,e=PH)=>{const a=[];for(let y=o;y<e;y+=g)a.push([0,y,PW,y]);return a},V=(g=G)=>{const a=[];for(let x=x0;x<PW;x+=g)a.push([x,0,x,PH]);return a};
  if(p==='points'){c.fillStyle=A(.2);c.beginPath();for(let y=G/2;y<PH;y+=G)for(let x=x0;x<PW;x+=G){c.moveTo(x+2.3,y);c.arc(x,y,2.3,0,7)}c.fill()}
  else if(p==='croix'){const a=[];for(let y=G;y<PH;y+=2*G)for(let x=x0+G;x<PW;x+=2*G)a.push([x-7,y,x+7,y],[x,y-7,x,y+7]);L(a,A(.24),1.6)}
  else if(p==='lignes')L(H(G*1.15,G*2.5),A(.1),1.4);
  else if(p==='grille')L([...H(),...V()],A(.07));
  else if(p==='cornell'){c.fillStyle=A(.035);c.fillRect(0,0,PW,150);c.fillRect(0,150,330,PH-460);c.fillRect(0,PH-310,PW,310);L(H(G,150+G,PH-320).map(l=>[330,l[1],PW,l[1]]),A(.07));L([[0,150,PW,150],[330,150,330,PH-310],[0,PH-310,PW,PH-310]],palette(acc)[1]+'88',2)}
  else if(p==='iso'){const t=Math.tan(Math.PI/6),a=V();for(let y=-PW*t;y<PH+PW*t;y+=2*G*t)a.push([0,y,PW,y+PW*t],[0,y,PW,y-PW*t]);L(a,A(.07))}
  else if(p==='hexa'){const r=G*.75,h=r*Math.sqrt(3);c.beginPath();for(let q=0,x=0;x<PW+r;q++,x+=1.5*r)for(let y=q%2?h/2:0;y<PH+h;y+=h){c.moveTo(x-r/2,y-h/2);c.lineTo(x+r/2,y-h/2);c.lineTo(x+r,y);c.lineTo(x+r/2,y+h/2)}c.strokeStyle=A(.1);c.lineWidth=1.2;c.stroke()}
  else if(p==='plan'){const cx=PW/2,cy=PH0/2,a=[];for(let i=-60;i<=60;i++){const x=cx+i*G,y=cy+i*G;if(x>0&&x<PW)a.push([x,0,x,PH]);if(y>0&&y<PH)a.push([0,y,PW,y])}L(a,A(.06));L([[cx,0,cx,PH],[0,cy,PW,cy]],palette(acc)[1]+'aa',2.4)}
  else if(p==='musique'){const a=[];for(let y=150;y<PH-100;y+=G*3.6)for(let i=0;i<5;i++)a.push([70,y+i*15,PW-70,y+i*15]);L(a,A(.22),1.4)}
}

/* ---------- Dessin des éléments ---------- */
let dark=true;const cc={};
/* Les encres s'adaptent au papier : une couleur trop proche du fond est éclaircie ou assombrie */
const col=c=>c==='ink'?(dark?'#f4f2ff':'#1c1830'):!okHex(c)?'#888888':cc[c+dark]??=dark?(lum(c)<.42?mixc(c,'#ffffff',.42):c):(lum(c)>.62?mixc(c,'#000000',.38):c);
const arc=(cx,cy,rx,ry,a=0,b=Math.PI*2,n=56)=>Array.from({length:n+1},(_,i)=>{const t=a+(b-a)*i/n;return[cx+rx*Math.cos(t),cy+ry*Math.sin(t)]});
const head=(x,y,X,Y,w)=>{const a=Math.atan2(Y-y,X-x),l=Math.min(14+w*3,Math.hypot(X-x,Y-y)*.5+4);return[[X-l*Math.cos(a-.5),Y-l*Math.sin(a-.5)],[X,Y],[X-l*Math.cos(a+.5),Y-l*Math.sin(a+.5)]]};
const poly=(n,x,y,X,Y,o=-Math.PI/2,k=1)=>{const p=[];for(let i=0;i<=n;i++){const r=i%2?k:1,t=o+i*2*Math.PI/n;p.push([(x+X)/2+(X-x)/2*r*Math.cos(t),(y+Y)/2+(Y-y)/2*r*Math.sin(t)])}return p};
const SH={rect:'Rectangle',rond:'Arrondi',ellipse:'Ellipse',tri:'Triangle',trir:'Tri. rectangle',losange:'Losange',hexa:'Hexagone',etoile:'Étoile',ligne:'Ligne',fleche:'Flèche',fleche2:'Double flèche',axes:'Repère',cyl:'Cylindre',acc:'Accolade'};
const OPEN={ligne:1,fleche:1,fleche2:1,axes:1,acc:1};
function lines({k,x,y,X,Y,w}){const mx=(x+X)/2,my=(y+Y)/2;switch(k){
  case'ligne':return[[[x,y],[X,Y]]];case'fleche':return[[[x,y],[X,Y]],head(x,y,X,Y,w)];case'fleche2':return[[[x,y],[X,Y]],head(x,y,X,Y,w),head(X,Y,x,y,w)];
  case'ellipse':return[arc(mx,my,(X-x)/2,(Y-y)/2)];case'tri':return[[[mx,y],[X,Y],[x,Y],[mx,y]]];case'trir':return[[[x,y],[X,Y],[x,Y],[x,y]]];
  case'losange':return[[[mx,y],[X,my],[mx,Y],[x,my],[mx,y]]];case'hexa':return[poly(6,x,y,X,Y)];case'etoile':return[poly(10,x,y,X,Y,-Math.PI/2,.42)];
  case'axes':{const l=Math.min(x,X),r=Math.max(x,X),t=Math.min(y,Y),b=Math.max(y,Y);return[[[l,b],[l,t]],head(l,b,l,t,w),[[l,b],[r,b]],head(l,b,r,b,w)]}
  case'cyl':{const e=(Y-y)*.1,rx=(X-x)/2;return[[...arc(mx,y+e,rx,e,Math.PI,2*Math.PI,20),...arc(mx,Y-e,rx,e,0,Math.PI,20),[x,y+e]],arc(mx,y+e,rx,e,0,Math.PI,20)]}
  case'acc':{const p=[];const h=(Y-y)/2,W=X-x;for(let i=0;i<=20;i++){const t=i/20;p.push([X-W/2*Math.sin(Math.min(1,t*4)*Math.PI/2)-W/2*(1-Math.cos(Math.max(0,t*4-3)*Math.PI/2)),y+h*t])}return[[...p,...p.slice().reverse().map(([a,b])=>[a,2*my-b])]]}
  case'rond':{const r=Math.min(Math.abs(X-x),Math.abs(Y-y))*.2,l=Math.min(x,X),R=Math.max(x,X),t=Math.min(y,Y),b=Math.max(y,Y),q=Math.PI/2;return[[...arc(l+r,t+r,r,r,2*q,3*q,8),...arc(R-r,t+r,r,r,3*q,4*q,8),...arc(R-r,b-r,r,r,0,q,8),...arc(l+r,b-r,r,r,q,2*q,8),[l,t+r]]]}
  default:return formeX(k,x,y,X,Y,w)||[[[x,y],[X,y],[X,Y],[x,Y],[x,y]]]}}
const grain={};
function pattern(c,color,g0='fin'){const key=color+g0,[seuil,pas,fort]={fin:[.28,1,.6],doux:[.42,1,.45],gros:[.45,2,.75],craie:[.36,3,.7],sec:[.72,2,.5]}[g0];
  if(!grain[key]){const g=document.createElement('canvas');g.width=g.height=128;const x=g.getContext('2d');x.fillStyle=color;for(let i=0;i<128*128;i+=1){const u=i%128,v=i>>7;if(u%pas||v%pas)continue;const a=Math.random();if(a>seuil){x.globalAlpha=.25+a*fort;x.fillRect(u,v,pas,pas)}}grain[key]=g}
  return c.createPattern(grain[key],'repeat')}
function trace(c,p){c.moveTo(p[0],p[1]);let i=3;for(;i<p.length-3;i+=3)c.quadraticCurveTo(p[i],p[i+1],(p[i]+p[i+3])/2,(p[i+1]+p[i+4])/2);c.lineTo(p[p.length-3],p[p.length-2])}
const M=document.createElement('canvas').getContext('2d');
function wrap(it){M.font=`500 ${it.s}px Figtree,sans-serif`;const out=[];for(const ln of it.v.split('\n')){let cur='';for(const w of ln.match(/[^ ]* ?/g)){if(cur&&M.measureText((cur+w).trimEnd()).width>it.W){out.push(cur);cur=w}else cur+=w}out.push(cur)}return out}
function draw(c,it){
  c.save();c.lineCap=c.lineJoin='round';const k=col(it.c);c.strokeStyle=c.fillStyle=it.k==='fluo'&&okHex(it.c)?it.c:k;c.lineWidth=it.w;
  if(it.t==='s'){const p=it.p,n=p.length;
    if(it.k==='fluo'){c.globalAlpha=dark?.45:.6;c.globalCompositeOperation=dark?'source-over':'multiply';c.lineCap='butt'}
    if(it.k==='crayon')c.strokeStyle=c.fillStyle=pattern(c,k);
    if(n<=3){c.beginPath();c.arc(p[0],p[1],it.w/2,0,7);c.fill()}
    else if(PENX[it.k])PENX[it.k](c,it,k);
    else if(it.k==='plume'||it.k==='pinceau'){
      const br=it.k==='pinceau';let lw=null,px=p[0],py=p[1];
      for(let i=3;i<n;i+=3){const x=p[i],y=p[i+1],pr=p[i+2],l=i>=n-3,mx=l?x:(x+p[i+3])/2,my=l?y:(y+p[i+4])/2;let w;
        if(br){const e=Math.min(1,i/21,(n-i)/21+.12);w=it.w*(.12+1.35*pr)*e}
        else w=it.w*(.3+.85*Math.abs(Math.sin(Math.atan2(y-p[i-2],x-p[i-3])+.7)))*(.55+.9*pr);
        lw=lw===null?w:lw+(w-lw)*.35;c.lineWidth=Math.max(.6,lw);c.beginPath();c.moveTo(px,py);c.quadraticCurveTo(x,y,mx,my);c.stroke();px=mx;py=my}
    }else{c.beginPath();trace(c,p);c.stroke()}
  }else if(it.t==='f'){
    if(it.d)c.setLineDash([it.w*3+6,it.w*2+6]);
    lines(it).forEach((l,i)=>{c.beginPath();l.forEach(([x,y],j)=>j?c.lineTo(x,y):c.moveTo(x,y));if(i)c.setLineDash(l.h?[it.w*2+5,it.w*2+5]:[]);if(it.f&&!i&&!OPEN[it.k]){c.globalAlpha=it.o||.22;c.fill();c.globalAlpha=1}c.stroke()})
  }else if(it.t==='a'){ANIM.trace(c,it,TV??it.pz)
  }else if(it.t==='m'){dessineCache(c,it)
  }else if(it.t==='i'){const g=poses.get(it.id);if(g)c.drawImage(g,it.x,it.y,it.X-it.x,it.Y-it.y);else{c.globalAlpha=.3;c.strokeRect(it.x,it.y,it.X-it.x,it.Y-it.y)}
  }else if(it.t==='t'){c.font=`500 ${it.s}px Figtree,sans-serif`;c.textBaseline='middle';c.textAlign=it.a?'center':'left';wrap(it).forEach((l,i)=>c.fillText(it.a?l.trim():l,it.a?it.x+it.W/2:it.x,it.y+it.s*1.3*(i+.5)))}
  c.restore()}
const boxes=new WeakMap();
function bb(it){let b=boxes.get(it);if(b)return b;
  if(it.t==='s'){b=[1e9,1e9,-1e9,-1e9];for(let i=0;i<it.p.length;i+=3){b[0]=Math.min(b[0],it.p[i]);b[1]=Math.min(b[1],it.p[i+1]);b[2]=Math.max(b[2],it.p[i]);b[3]=Math.max(b[3],it.p[i+1])}}
  else if(it.t==='f'||it.t==='i'||it.t==='m'||it.t==='a')b=[Math.min(it.x,it.X),Math.min(it.y,it.Y),Math.max(it.x,it.X),Math.max(it.y,it.Y)];
  else{const l=wrap(it);const w=it.a?it.W:Math.max(20,...l.map(s=>M.measureText(s).width));b=[it.x,it.y,it.x+w,it.y+l.length*it.s*1.3]}
  const m=(it.w||0)*(it.k==='neon'?1.6:it.t==='s'?.95:.7);b=[b[0]-m,b[1]-m,b[2]+m,b[3]+m];boxes.set(it,b);return b}
const union=a=>a.map(bb).reduce((u,b)=>[Math.min(u[0],b[0]),Math.min(u[1],b[1]),Math.max(u[2],b[2]),Math.max(u[3],b[3])]);
function move(it,ax,ay,sx,sy,dx,dy){const fx=x=>ax+(x-ax)*sx+dx,fy=y=>ay+(y-ay)*sy+dy,s=Math.sqrt(Math.abs(sx*sy))||1,o={...it};if(it.an)o.an={...it.an,b:[fx(it.an.b[0]),fy(it.an.b[1]),fx(it.an.b[2]),fy(it.an.b[3])]};
  if(it.t==='s'){o.p=it.p.map((v,i)=>i%3===0?fx(v):i%3===1?fy(v):v);o.w=it.w*s}
  else if(it.t==='f'||it.t==='i'||it.t==='m'||it.t==='a')Object.assign(o,{x:fx(it.x),y:fy(it.y),X:fx(it.X),Y:fy(it.Y)});
  else Object.assign(o,{x:fx(it.x),y:fy(it.y),W:it.W*s,s:it.s*s});return o}

/* ---------- Schémas prêts à l'emploi (boîte 700 × 500) ---------- */
const F=(k,x,y,X,Y,o={})=>({t:'f',k,x,y,X,Y,...o}),X=(x,y,W,v,s=26)=>({t:'t',x,y,W,v,s,a:1});
const bx=(x,y,w,h,v,k='rond')=>[F(k,x,y,x+w,y+h,{f:1}),X(x,y+h/2-17,w,v)];
const SC={
 'Carte mentale':()=>[F('ligne',296,206,200,130),F('ligne',404,206,500,130),F('ligne',296,294,200,370),F('ligne',404,294,500,370),...bx(240,200,220,100,'Sujet','ellipse'),...bx(50,50,190,80,'Idée 1'),...bx(460,50,190,80,'Idée 2'),...bx(50,370,190,80,'Idée 3'),...bx(460,370,190,80,'Idée 4')],
 'Organigramme':()=>[...bx(250,0,200,70,'Début'),F('fleche',350,70,350,120),...bx(250,120,200,80,'Étape','rect'),F('fleche',350,200,350,250),...bx(225,250,250,130,'Test ?','losange'),F('fleche',350,380,350,430),...bx(250,430,200,70,'Fin'),X(355,384,80,'oui',24),F('ligne',475,315,590,315),F('ligne',590,315,590,160),F('fleche',590,160,450,160),X(480,275,100,'non',24)],
 'Cycle':()=>[...bx(250,0,200,90,'1'),...bx(480,205,200,90,'2'),...bx(250,410,200,90,'3'),...bx(20,205,200,90,'4'),F('fleche',455,60,570,195),F('fleche',570,305,455,440),F('fleche',245,440,130,305),F('fleche',130,195,245,60)],
 'Arbre':()=>[...bx(250,0,200,80,'Origine'),F('ligne',350,80,150,210),F('ligne',350,80,550,210),...bx(60,210,180,80,'A'),...bx(460,210,180,80,'B'),...[[150,60],[150,240],[550,460],[550,640]].flatMap(([a,b],i)=>[F('ligne',a,290,b,420),...bx(b-55,420,110,70,['A1','A2','B1','B2'][i])])],
 'Frise':()=>[F('fleche',0,250,700,250),...[80,240,400,560].flatMap((x,i)=>[F('ligne',x,225,x,275),X(x-70,285,140,'Date '+(i+1),24),...bx(x-68,i%2?70:110,136,80,'Fait'),F('ligne',x,i%2?150:190,x,225,{d:1})])],
 'Venn':()=>[F('ellipse',30,60,430,460,{f:1}),F('ellipse',270,60,670,460,{f:1,c:'#d3203f'}),X(50,230,200,'A',34),X(450,230,200,'B',34),X(280,230,140,'A et B',26)],
 'Tableau':()=>[F('rect',0,0,700,400),F('rect',0,0,700,80,{f:1}),...[80,160,240,320].map(y=>F('ligne',0,y,700,y)),...[175,350,525].map(x=>F('ligne',x,0,x,400))],
 'Courbe':()=>[F('axes',60,20,660,440),X(560,452,120,'x'),X(0,20,50,'y'),...[160,260,360,460,560].map(x=>F('ligne',x,432,x,448)),...[340,240,140].map(y=>F('ligne',52,y,68,y)),{t:'s',k:'feutre',c:'#d3203f',p:Array.from({length:41},(_,i)=>[60+i*13.5,440-370*(1-Math.exp(-i/11)),.5]).flat()}],
 'Pyramide':()=>[F('tri',100,0,600,480,{f:1}),F('ligne',267,160,433,160),F('ligne',183,320,517,320),X(250,95,200,'1',30),X(250,222,200,'2',30),X(250,382,200,'3',30)],
 'Cycle benzénique':()=>[F('hexa',206,50,494,382),F('ellipse',262,128,438,304),F('ligne',494,133,590,78),X(585,45,80,'R',36)],
 'Bécher':()=>[F('ligne',190,30,210,60),F('ligne',210,60,210,450),F('ligne',210,450,490,450),F('ligne',490,450,490,60),F('ligne',490,60,510,30),F('rect',213,220,487,447,{f:1,c:'#2b4fd0'}),...[120,170,270,320,370].map(y=>F('ligne',210,y,250,y)),F('fleche',620,300,460,320),X(560,250,140,'solution',26)],
 'Cellule':()=>[F('ellipse',20,20,680,480,{f:1}),F('ellipse',250,140,470,340,{f:1,c:'#7a3cc2'}),F('ellipse',330,210,390,270,{f:1,c:'#7a3cc2'}),F('ellipse',100,180,200,240,{f:1,c:'#e67300'}),F('ellipse',500,300,600,360,{f:1,c:'#e67300'}),F('ellipse',170,350,250,400,{f:1,c:'#1f8a4c'}),X(260,100,200,'noyau',24),X(480,364,150,'mitochondrie',20)]};
const schema=(n,c='ink',w=4)=>SC[n]().map(i=>({...i,i:uid(),c:i.c||c,w:i.t==='t'?undefined:i.k==='feutre'?6:w}));

/* ---------- Stylos en plus ---------- */
/* Points lissés d'un trait : [x, y, pression] */
const flu=new WeakMap();
function fluide(p){let o=flu.get(p);if(o&&o.n===p.length)return o;o=[[p[0],p[1],p[2]]];const n=p.length;let a=p[0],b=p[1],r=p[2];
  for(let i=3;i<n;i+=3){const f=i>=n-3,X=f?p[i]:(p[i]+p[i+3])/2,Y=f?p[i+1]:(p[i+1]+p[i+4])/2,q=p[i+2],k=Math.max(1,Math.min(12,Math.ceil(Math.hypot(X-a,Y-b)/5)));for(let j=1;j<=k;j++){const t=j/k,u=1-t;o.push([u*u*a+2*u*t*p[i]+t*t*X,u*u*b+2*u*t*p[i+1]+t*t*Y,r+(q-r)*t])}a=X;b=Y;r=q}
  o.n=n;flu.set(p,o);return o}
/* Plume à bec plat : le trait est la trace d'un petit segment incliné, comme une vraie plume de calligraphie */
function becPlat(c,it,deg,min){const q=fluide(it.p),a=-(it.g??deg)*Math.PI/180,cx=Math.cos(a)*it.w/2,cy=Math.sin(a)*it.w/2;c.beginPath();
  for(let i=1;i<q.length;i++){const[x,y,r]=q[i-1],[X,Y,s]=q[i],k=.75+.5*r,l=.75+.5*s,P=[[x-cx*k,y-cy*k],[x+cx*k,y+cy*k],[X+cx*l,Y+cy*l],[X-cx*l,Y-cy*l]];let A=0;P.forEach((u,j)=>{const v=P[(j+1)%4];A+=u[0]*v[1]-v[0]*u[1]});if(A<0)P.reverse();P.forEach((u,j)=>j?c.lineTo(...u):c.moveTo(...u));c.closePath()}
  c.fill();c.lineWidth=Math.max(1,it.w*min);c.stroke()}
/* Trait à largeur variable */
function variable(c,it,f,lis=.3){const q=fluide(it.p);let w=null;for(let i=1;i<q.length;i++){const[x,y]=q[i-1],[X,Y,r]=q[i],v=f(X-x,Y-y,r,i/q.length,i,q.length);w=w===null?v:w+(v-w)*lis;c.lineWidth=Math.max(.7,w);c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()}}
const chemin=(c,p)=>{c.beginPath();trace(c,p);c.stroke()};
const PENX={
 italique:(c,it)=>becPlat(c,it,42,.09),gothique:(c,it)=>becPlat(c,it,32,.05),calame:(c,it)=>becPlat(c,it,118,.08),
 anglaise:(c,it)=>variable(c,it,(dx,dy,r)=>{const d=Math.hypot(dx,dy)||1,b=Math.max(0,dy/d);return it.w*(.1+b*(.35+1.1*r))},.16),
 ronde:(c,it)=>variable(c,it,(dx,dy,r)=>it.w*(.35+.75*Math.abs(Math.sin(Math.atan2(dy,dx)+.35)))*(.7+.6*r),.2),
 encre:(c,it)=>{const n=it.p.length;variable(c,it,(dx,dy,r,t,i,m)=>it.w*(.2+1.5*r)*Math.min(1,.35+i/9)*Math.min(1,(m-i)/14+.05),.22);if(n>30){c.globalAlpha=.5;c.strokeStyle=pattern(c,col(it.c),'sec');}},
 gel:(c,it)=>chemin(c,it.p),
 fin:(c,it)=>{c.lineWidth=it.w*.7;chemin(c,it.p)},
 couleur:(c,it,k)=>{c.strokeStyle=pattern(c,k,'doux');chemin(c,it.p)},
 fusain:(c,it,k)=>{c.strokeStyle=pattern(c,k,'gros');chemin(c,it.p);c.globalAlpha=.45;c.lineWidth=it.w*1.35;chemin(c,it.p)},
 craie:(c,it,k)=>{c.strokeStyle=pattern(c,k,'craie');c.lineCap='butt';chemin(c,it.p)},
 aqua:(c,it)=>{c.lineCap='round';for(const[l,a]of[[1,.2],[.86,.13],[.62,.12]]){c.globalAlpha=a;c.lineWidth=it.w*l;chemin(c,it.p)}},
 neon:(c,it,k)=>{for(const[l,a]of[[2.6,.09],[1.9,.14],[1.35,.28],[1,.9]]){c.globalAlpha=a;c.lineWidth=it.w*l;chemin(c,it.p)}c.globalAlpha=1;c.strokeStyle=mixc(okHex(k)?k:'#ffffff','#ffffff',.78);c.lineWidth=it.w*.38;chemin(c,it.p)},
 double:(c,it)=>{const q=fluide(it.p);c.lineWidth=Math.max(1,it.w*.22);for(const s of[-1,1]){c.beginPath();q.forEach(([x,y],i)=>{const a=q[Math.max(0,i-2)],b=q[Math.min(q.length-1,i+2)],dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||1,X=x-dy/d*it.w*.4*s,Y=y+dx/d*it.w*.4*s;i?c.lineTo(X,Y):c.moveTo(X,Y)});c.stroke()}},
 tirets:(c,it)=>{c.setLineDash([it.w*3,it.w*2.4]);chemin(c,it.p)},
 perles:(c,it)=>{c.setLineDash([.01,it.w*1.9]);chemin(c,it.p)},
 arc:(c,it)=>{const q=fluide(it.p);let l=0;for(let i=1;i<q.length;i++){l+=Math.hypot(q[i][0]-q[i-1][0],q[i][1]-q[i-1][1]);c.strokeStyle=`hsl(${l*.55%360} 85% ${dark?66:48}%)`;c.beginPath();c.moveTo(q[i-1][0],q[i-1][1]);c.lineTo(q[i][0],q[i][1]);c.stroke()}}
};

/* ---------- Formes en plus : coordonnées de 0 à 1 dans le cadre ---------- */
const cach=a=>Object.assign(a,{h:1});
function formeX(k,x,y,X,Y,w){const n=(u,v)=>[x+(X-x)*u,y+(Y-y)*v],N=(...a)=>{const o=[];for(let i=0;i<a.length;i+=2)o.push(n(a[i],a[i+1]));return o},D=(...a)=>{const o=N(...a);o.push(o[0]);return o},E=(cx,cy,rx,ry=rx,a=0,b=360,m=48)=>arc(cx,cy,rx,ry,a*Math.PI/180,b*Math.PI/180,m).map(([u,v])=>n(u,v)),pol=m=>[poly(m,x,y,X,Y)],et=(m,r)=>[poly(m*2,x,y,X,Y,-Math.PI/2,r)],tete=(a,b,c,d)=>head(...n(a,b),...n(c,d),w),K=Math.PI;
 switch(k){
 case'carre':{const s=Math.min(Math.abs(X-x),Math.abs(Y-y)),a=x+s*Math.sign(X-x||1),b=y+s*Math.sign(Y-y||1);return[[[x,y],[a,y],[a,b],[x,b],[x,y]]]}
 case'cercle':{const r=Math.min(Math.abs(X-x),Math.abs(Y-y))/2;return[arc(x+r*Math.sign(X-x||1),y+r*Math.sign(Y-y||1),r,r)]}
 case'para':return[D(.25,0,1,0,.75,1,0,1)];case'trap':return[D(.25,0,.75,0,1,1,0,1)];case'trapr':return[D(0,0,.65,0,1,1,0,1)];case'cerf':return[D(.5,0,1,.35,.5,1,0,.35)];
 case'penta':return pol(5);case'hepta':return pol(7);case'octo':return[D(.29,0,.71,0,1,.29,1,.71,.71,1,.29,1,0,.71,0,.29)];case'deca':return pol(10);case'dodeca':return pol(12);
 case'et4':return et(4,.38);case'et6':return et(6,.58);case'et8':return et(8,.6);case'soleil':return et(16,.78);
 case'croix':return[D(.33,0,.67,0,.67,.33,1,.33,1,.67,.67,.67,.67,1,.33,1,.33,.67,0,.67,0,.33,.33,.33)];
 case'demi':return[[...E(.5,1,.5,1,180,360),n(0,1)]];case'quart':return[[n(0,1),...E(0,1,1,1,270,360,24),n(0,1)]];case'part':return[[n(.5,.5),...E(.5,.5,.5,.5,-60,240),n(.5,.5)]];
 case'arcc':return[E(.5,1,.5,1,180,360)];case'anneau':return[E(.5,.5,.5),E(.5,.5,.28)];case'lune':return[[...E(.6,.5,.6,.5,90,270),...E(.72,.5,.42,.5,270,90)]];
 case'coeur':{const p=[];for(let i=0;i<=48;i++){const t=i/48*2*K;p.push(n(.5+.5*Math.sin(t)**3,.45-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))/29))}return[p]}
 case'goutte':return[[n(.5,0),...E(.5,.66,.42,.34,-35,215),n(.5,0)]];
 case'nuage':return[[...E(.25,.62,.22,.3,100,250,14),...E(.42,.34,.22,.32,195,320,14),...E(.72,.42,.2,.28,240,380,14),...E(.82,.7,.18,.24,290,450,14),n(.21,.92)]];
 case'eclair':return[D(.58,0,.1,.58,.45,.58,.32,1,.9,.4,.54,.4,.76,0)];
 case'onde':{const p=[];for(let i=0;i<=96;i++)p.push(n(i/96,.5-.5*Math.sin(i/96*4*K)));return[p]}case'carree':return[N(0,1,0,0,.25,0,.25,1,.5,1,.5,0,.75,0,.75,1,1,1)];case'scie':return[N(0,1,.33,0,.33,1,.66,0,.66,1,1,0,1,1)];
 case'parab':{const p=[];for(let i=0;i<=40;i++){const u=i/20-1;p.push(n((u+1)/2,u*u))}return[p]}case'hyper':{const p=[];for(let i=0;i<=40;i++){const u=.08+i/40*.92;p.push(n(u,1-.08/u))}return[p]}case'expo':{const p=[];for(let i=0;i<=40;i++)p.push(n(i/40,1-(Math.exp(i/40*3.2)-1)/(Math.exp(3.2)-1)));return[p]}
 case'gauss':{const p=[];for(let i=0;i<=60;i++){const u=i/60*2-1;p.push(n(i/60,1-Math.exp(-u*u*6)))}return[p]}case'spirale':{const p=[];for(let i=0;i<=120;i++){const t=i/120;p.push(n(.5+.5*t*Math.cos(t*6*K),.5+.5*t*Math.sin(t*6*K)))}return[p]}
 case'ressort':{const p=N(0,.5,.12,.5);for(let i=0;i<=80;i++){const t=i/80;p.push(n(.14+.7*t+.05*(1-Math.cos(t*14*K)),.5-.5*Math.sin(t*14*K)))}p.push(n(1,.5));return[p]}
 case'cube':return[D(0,.28,.72,.28,.72,1,0,1),N(0,.28,.28,0,1,0,1,.72,.72,1),N(.72,.28,1,0),cach(N(0,1,.28,.72,1,.72)),cach(N(.28,.72,.28,0))];
 case'cone':return[[n(.5,0),n(1,.86),...E(.5,.86,.5,.14,0,180,24),n(.5,0)],cach(E(.5,.86,.5,.14,180,360,24))];
 case'sphere':return[E(.5,.5,.5),E(.5,.5,.5,.16,0,180,24),cach(E(.5,.5,.5,.16,180,360,24))];case'demis':return[[...E(.5,.5,.5,.5,0,180),...E(.5,.5,.5,.14,180,360,24)],E(.5,.5,.5,.14,0,180,24)];
 case'pyr':return[D(.5,0,1,.78,.68,1,0,.8),N(.5,0,.68,1),cach(N(0,.8,.32,.58,1,.78)),cach(N(.32,.58,.5,0))];case'tetra':return[D(.45,0,1,.75,.4,1,0,.72),N(.45,0,.4,1),cach(N(0,.72,1,.75))];
 case'prisme':return[D(0,1,.3,.25,.6,1),N(.3,.25,.7,0,1,.75,.6,1),cach(N(0,1,.4,.75,1,.75)),cach(N(.4,.75,.7,0))];case'tore':return[E(.5,.5,.5),E(.5,.46,.24,.13,10,170,24),E(.5,.56,.2,.12,190,350,24)];
 case'tronc':return[[...E(.5,.12,.3,.12,180,360,20),...E(.5,.86,.5,.14,0,180,24),n(.2,.12)],E(.5,.12,.3,.12,0,180,20),cach(E(.5,.86,.5,.14,180,360,24))];
 case'bloc':return[D(0,.28,.62,.28,.62,0,1,.5,.62,1,.62,.72,0,.72)];case'bloc2':return[D(0,.5,.22,0,.22,.28,.78,.28,.78,0,1,.5,.78,1,.78,.72,.22,.72,.22,1)];case'chevron':return[D(0,0,.72,0,1,.5,.72,1,0,1,.28,.5)];
 case'courbe':{const p=E(.5,1,.5,1,180,358,30);return[p,head(...p[24],...p[30],w)]}case'coude':return[N(0,0,0,1,1,1),tete(0,1,1,1)];case'cyclef':{const p=E(.5,.5,.5,.5,-60,240,40);return[p,head(...p[37],...p[40],w)]}
 case'equil':return[N(0,.35,1,.35),N(1,.35,.82,0),N(0,.65,1,.65),N(0,.65,.18,1)];case'reson':return[N(0,.5,1,.5),tete(0,.5,1,.5),tete(1,.5,0,.5)];case'cote':return[N(0,.5,1,.5),tete(0,.5,1,.5),tete(1,.5,0,.5),N(0,0,0,1),N(1,0,1,1)];
 case'angle':{const p=E(0,1,.38,.38,-35,0,14);return[N(.95,.05,0,1,1,1),p]}case'droit':return[N(0,0,0,1,1,1),N(0,.78,.22,.78,.22,1)];case'para2':return[N(0,1,.7,0),N(.3,1,1,0)];case'perp':return[N(0,1,1,1),N(.5,0,.5,1),N(.5,.8,.7,.8,.7,1)];
 case'crochet':return[N(1,0,0,0,0,1,1,1)];case'parenth':return[E(1,.5,1,.5,90,270,24)];case'accol2':return[D(0,0,1,0,1,1,0,1)];
 case'bulle':return[D(0,0,1,0,1,.75,.42,.75,.2,1,.22,.75,0,.75)];case'buller':return[[...E(.5,.4,.5,.4,130,470,48),n(.12,1)].concat([E(.5,.4,.5,.4,130,131,1)[0]])];case'pensee':return[E(.55,.36,.45,.36),E(.2,.82,.09,.08),E(.06,.96,.05,.04)];
 case'ruban':return[D(0,.2,.2,.2,.2,0,.8,0,.8,.2,1,.2,.9,.6,1,1,.7,1,.7,.8,.3,.8,.3,1,0,1,.1,.6)];case'fiche':return[D(0,0,.78,0,1,.22,1,1,0,1),N(.78,0,.78,.22,1,.22)];case'coche':return[N(0,.55,.35,1,1,0)];case'fois':return[N(0,0,1,1),N(1,0,0,1)];
 case'interr':return[[...E(.5,.27,.42,.27,190,400,24),n(.5,.6),n(.5,.72)],E(.5,.94,.06,.06,0,360,12)];case'excl':return[N(.5,0,.5,.7),E(.5,.94,.07,.06,0,360,12)];
 case'maison':return[D(.5,0,1,.45,.87,.45,.87,1,.13,1,.13,.45,0,.45),N(.4,1,.4,.64,.6,.64,.6,1)];case'drapeau':return[D(.08,.04,1,.04,.8,.31,1,.58,.08,.58),N(.08,0,.08,1)];case'livre':return[D(.5,.16,.25,.02,0,.08,0,.9,.25,.84,.5,1,.75,.84,1,.9,1,.08,.75,.02),N(.5,.16,.5,1)];
 case'ampoule':return[[...E(.5,.36,.36,.36,125,415),n(.66,.8),n(.34,.8),E(.5,.36,.36,.36,125,126,1)[0]],N(.38,.9,.62,.9),N(.43,.99,.57,.99),N(.5,.8,.5,.55,.38,.42),N(.5,.55,.62,.42)];
 case'cadenas':return[D(.08,.44,.92,.44,.92,1,.08,1),[n(.24,.44),...E(.5,.27,.26,.27,180,360,20),n(.76,.44)],E(.5,.66,.07,.06),N(.5,.72,.5,.85)];case'cle':return[E(.2,.5,.2,.42),N(.4,.5,1,.5,1,.86),N(.84,.5,.84,.78)];
 case'cloche':return[[n(.02,.84),n(.18,.68),...E(.5,.4,.32,.36,180,360,24),n(.82,.68),n(.98,.84),n(.02,.84)],E(.5,.84,.13,.14,0,180,12),N(.5,.04,.5,0)];case'etiq':return[D(0,.5,.28,0,1,0,1,1,.28,1),E(.27,.5,.06,.1)];
 case'lieu':return[[n(.5,1),...E(.5,.37,.42,.37,150,390),n(.5,1)],E(.5,.37,.16,.14)];case'loupe':return[E(.4,.4,.38),N(.67,.67,1,1)];case'horl':return[E(.5,.5,.5),N(.5,.5,.5,.15),N(.5,.5,.75,.62)];
 case'medaille':return[E(.5,.35,.35,.35),N(.3,.64,.18,1,.5,.84,.82,1,.7,.64),E(.5,.35,.2,.2)];case'note':return[E(.2,.86,.2,.13),N(.4,.86,.4,.02,.95,.16,.95,.4,.4,.24)];case'enveloppe':return[D(0,0,1,0,1,1,0,1),N(0,0,.5,.55,1,0)];case'calendrier':return[D(0,.12,1,.12,1,1,0,1),N(0,.38,1,.38),N(.25,0,.25,.22),N(.75,0,.75,.22)];
 case'fleur':{const p=[];for(let i=0;i<=120;i++){const t=i/120*2*K,r=.24+.26*Math.abs(Math.cos(2.5*t));p.push(n(.5+r*Math.cos(t-K/2),.5+r*Math.sin(t-K/2)))}return[p,E(.5,.5,.13)]}
 case'trefle':{const p=[];for(let i=0;i<=120;i++){const t=i/120*2*K,r=.18+.3*Math.abs(Math.cos(1.5*t));p.push(n(.5+r*Math.cos(t-K/2),.42+.86*r*Math.sin(t-K/2)))}return[p,N(.5,.5,.56,1)]}
 case'feuille':{const p=[];for(let i=0;i<=30;i++){const t=i/30;p.push(n(t,.5-.5*Math.sin(t*K)**1.2))}for(let i=30;i>=0;i--){const t=i/30;p.push(n(t,.5+.5*Math.sin(t*K)**1.2))}return[p,N(0,.5,1,.5),N(.3,.5,.45,.22),N(.3,.5,.45,.78),N(.55,.5,.7,.26),N(.55,.5,.7,.74)]}
 case'flocon':return[0,1,2].map(i=>{const a=i*K/3+K/2,c=Math.cos(a)/2,s=Math.sin(a)/2;return N(.5-c,.5-s,.5+c,.5+s)}).concat([0,1,2,3,4,5].map(i=>{const a=i*K/3+K/2,q=(r,b)=>[.5+r*Math.cos(a+b),.5+r*Math.sin(a+b)];return N(...q(.46,.32),...q(.3,0),...q(.46,-.32))}));
 case'flamme':return[[[.5,0],[.62,.2],[.86,.42],[.95,.66],[.82,.9],[.5,1],[.18,.9],[.05,.66],[.14,.42],[.28,.52],[.36,.3],[.5,0]].map(([u,v])=>n(u,v)),N(.5,1,.34,.86,.4,.7,.52,.56,.62,.74,.64,.88,.5,1)];
 case'montagne':return[D(0,1,.34,.12,.55,.6,.7,.34,1,1),N(.24,.38,.34,.5,.44,.36)];case'poisson':return[[...E(.4,.5,.4,.4,25,335),n(1,.05),n(.88,.5),n(1,.95),E(.4,.5,.4,.4,25,26,1)[0]],E(.2,.42,.03,.05)];case'oeil':{const p=[];for(let i=0;i<=24;i++)p.push(n(i/24,.5-.4*Math.sin(i/24*K)));for(let i=24;i>=0;i--)p.push(n(i/24,.5+.4*Math.sin(i/24*K)));return[p,E(.5,.5,.2,.24),E(.5,.5,.08,.1)]}
 case'patte':return[E(.5,.72,.27,.27),E(.13,.45,.1,.15),E(.36,.18,.11,.17),E(.64,.18,.11,.17),E(.87,.45,.1,.15)];case'arbre':return[[...E(.5,.36,.42,.36,0,360)],N(.5,.36,.5,1),N(.5,.62,.3,.42),N(.5,.52,.68,.34)];
 case'eprouv':return[[n(.22,0),n(.22,.8),...E(.5,.8,.28,.2,180,0,16),n(.78,0)],N(.1,0,.9,0),N(.22,.45,.78,.45)];case'fiole':return[D(.36,0,.64,0,.64,.36,1,1,0,1,.36,.36),N(.28,0,.72,0),N(.17,.7,.83,.7)];case'becher':return[N(0,0,.08,.06,.08,1,.92,1,.92,.06,1,0),N(.08,.4,.92,.4),N(.08,.55,.24,.55),N(.08,.7,.24,.7),N(.08,.85,.24,.85)];case'ballon':return[[n(.38,0),n(.38,.34),...E(.5,.66,.4,.34,-107,-433,40),n(.62,0)],N(.3,0,.7,0),N(.11,.7,.89,.7)];
 case'aimant':return[[n(0,0),n(.3,0),n(.3,.5),...E(.5,.5,.2,.2,180,0,16),n(.7,0),n(1,0),n(1,.5),...E(.5,.5,.5,.5,0,180,24),n(0,0)],N(0,.22,.3,.22),N(.7,.22,1,.22)];case'batterie':return[D(0,.1,.9,.1,.9,.9,0,.9),D(.9,.34,1,.34,1,.66,.9,.66),N(.18,.3,.18,.7),N(.38,.3,.38,.7),N(.58,.3,.58,.7)];
 case'lentc':case'lentd':{const p=[],m=k==='lentc'?v=>.5*Math.sin(v*K)**.9:v=>.5-.34*Math.sin(v*K);for(let i=0;i<=24;i++)p.push(n(.5-m(i/24),i/24));for(let i=24;i>=0;i--)p.push(n(.5+m(i/24),i/24));p.push(p[0]);return[p]}
 case'benz':return[poly(6,x,y,X,Y),E(.5,.5,.3)];case'chaise':return[D(0,.9,.2,.25,.62,.5,1,.1,.8,.75,.38,.5)];case'orbs':return[E(.5,.5,.5),N(.42,.5,.58,.5),N(.5,.42,.5,.58)];case'orbp':{const p=[];for(let i=0;i<=80;i++){const t=i/80*2*K,r=Math.abs(Math.sin(t));p.push(n(.5+.62*r*Math.cos(t),.5+.5*r*Math.sin(t)))}return[p,N(.5,-.06,.5,1.06)]}
 case'repere4':return[N(0,.5,1,.5),tete(0,.5,1,.5),N(.5,1,.5,0),tete(.5,1,.5,0)];case'grille':return[D(0,0,1,0,1,1,0,1),...[.2,.4,.6,.8].flatMap(v=>[N(v,0,v,1),N(0,v,1,v)])];case'cible':return[E(.5,.5,.5),E(.5,.5,.33),E(.5,.5,.16),N(.5,-.06,.5,1.06),N(-.06,.5,1.06,.5)];case'inscrit':return[D(0,0,1,0,1,1,0,1),E(.5,.5,.5)];case'circ':return[E(.5,.5,.5),D(.5,0,.933,.75,.067,.75)];
 case'integ':return[[...E(.72,.12,.18,.12,-20,-180,14),...E(.28,.88,.18,.12,0,160,14)]];case'somme':return[N(1,.14,1,0,0,0,.55,.5,0,1,1,1,1,.86)];case'racine':return[N(0,.6,.1,.52,.24,1,.4,0,1,0)];case'infini':{const p=[];for(let i=0;i<=80;i++){const t=i/80*2*K,q=1+Math.sin(t)**2;p.push(n(.5+.5*Math.cos(t)/q,.5+1.4*Math.sin(t)*Math.cos(t)/q))}return[p]}
 case'cubique':{const p=[];for(let i=0;i<=50;i++){const u=i/25-1;p.push(n((u+1)/2,.5-.5*(4*u**3-3*u)))}return[p]}case'logn':{const p=[];for(let i=0;i<=50;i++){const u=.01+i/50*.99;p.push(n(u,-Math.log(u)/4.6))}return[p]}case'valabs':return[N(0,0,.5,1,1,0)];case'tang':{const p=[];for(let i=0;i<=50;i++){const u=(i/25-1)*1.33;p.push(n((i/50),.5-.5*Math.tan(u)/Math.tan(1.33)))}return[p]}case'amorti':{const p=[];for(let i=0;i<=120;i++){const u=i/120;p.push(n(u,.5-.5*Math.exp(-3*u)*Math.cos(u*10*K)))}return[p]}
 case'octa':return[D(.5,0,1,.5,.5,1,0,.5),N(0,.5,.38,.62,1,.5),N(.5,0,.38,.62,.5,1),cach(N(0,.5,.62,.38,1,.5)),cach(N(.5,0,.62,.38,.5,1))];case'prhexa':return[D(0,.16,.25,.03,.75,.03,1,.16,1,.84,.75,.97,.25,.97,0,.84),N(0,.16,.25,.29,.75,.29,1,.16),N(.25,.29,.25,.97),N(.75,.29,.75,.97),cach(N(0,.84,.25,.71,.75,.71,1,.84))];case'oeuf':{const p=[];for(let i=0;i<=60;i++){const t=i/60*2*K;p.push(n(.5+.5*Math.sin(t)*(1-.18*Math.cos(t)),.5-.5*Math.cos(t)))}return[p]}
 case'haut':return[D(.5,0,1,.42,.72,.42,.72,1,.28,1,.28,.42,0,.42)];case'demit':{const p=E(.5,.4,.5,.4,180,360,24);return[[n(0,1),...p,n(1,1)],tete(1,.4,1,1)]}case'zigf':return[N(0,.2,.3,.8,.5,.2,.7,.8,1,.2),tete(.7,.8,1,.2)];case'quatre':return[N(0,.5,1,.5),N(.5,0,.5,1),tete(0,.5,1,.5),tete(1,.5,0,.5),tete(.5,0,.5,1),tete(.5,1,.5,0)];
 case'eclate':{const p=[];for(let i=0;i<=28;i++){const t=i/28*2*K,r=i%2?.33:.42+.08*((i*7)%3)/2;p.push(n(.5+r*Math.cos(t),.5+r*Math.sin(t)))}return[p]}case'smile':return[E(.5,.5,.5),E(.33,.38,.045,.07),E(.67,.38,.045,.07),E(.5,.55,.27,.25,15,165,18)];
 case'engr':{const p=[];for(let i=0;i<=96;i++){const t=i/96*2*K,r=Math.sin(t*10)>0?.5:.39;p.push(n(.5+r*Math.cos(t),.5+r*Math.sin(t)))}return[p,E(.5,.5,.16)]}}
 return null}
const FAM={'De base':{rect:'Rectangle',carre:'Carré',rond:'Arrondi',ellipse:'Ellipse',cercle:'Cercle',tri:'Triangle',trir:'Tri. rectangle',losange:'Losange',para:'Parallélo­gramme',trap:'Trapèze',trapr:'Trapèze rectangle',cerf:'Cerf-volant'},
 'Lignes et flèches':{ligne:'Ligne',fleche:'Flèche',fleche2:'Double flèche',courbe:'Flèche courbe',coude:'Flèche coudée',cyclef:'Flèche cycle',bloc:'Flèche pleine',bloc2:'Pleine double',haut:'Vers le haut',demit:'Demi-tour',zigf:'Zigzag',quatre:'4 directions',chevron:'Chevron',equil:'Équilibre',cote:'Cote'},
 'Géométrie et maths':{axes:'Repère',angle:'Angle',droit:'Angle droit',para2:'Parallèles',perp:'Perpendi­culaires',acc:'Accolade',crochet:'Crochet',parenth:'Parenthèse',parab:'Parabole',hyper:'Hyperbole',expo:'Exponen­tielle',gauss:'Gaussienne',onde:'Sinusoïde',carree:'Signal carré',scie:'Dents de scie',spirale:'Spirale',ressort:'Ressort',repere4:'Repère centré',grille:'Quadrillage',cubique:'Cubique',logn:'Logarithme',valabs:'Valeur absolue',tang:'Fonction tangente',amorti:'Oscillation amortie',inscrit:'Cercle inscrit',circ:'Cercle circonscrit',cible:'Cible',integ:'Intégrale',somme:'Somme',racine:'Racine',infini:'Infini'},
 'Polygones et étoiles':{penta:'Pentagone',hexa:'Hexagone',hepta:'Heptagone',octo:'Octogone',deca:'Décagone',dodeca:'Dodécagone',et4:'Étoile à 4',etoile:'Étoile à 5',et6:'Étoile à 6',et8:'Étoile à 8',soleil:'Soleil',croix:'Croix'},
 'Solides':{cube:'Pavé',cyl:'Cylindre',cone:'Cône',tronc:'Tronc de cône',sphere:'Sphère',demis:'Demi-sphère',pyr:'Pyramide',tetra:'Tétraèdre',prisme:'Prisme',octa:'Octaèdre',prhexa:'Prisme hexagonal',tore:'Tore'},
 'Courbes et signes':{demi:'Demi-disque',quart:'Quart',part:'Secteur',arcc:'Arc',anneau:'Anneau',lune:'Lune',coeur:'Cœur',goutte:'Goutte',nuage:'Nuage',eclair:'Éclair',engr:'Engrenage',bulle:'Bulle',buller:'Bulle ronde',pensee:'Pensée',ruban:'Ruban',fiche:'Fiche',coche:'Coche',fois:'Croix fine',interr:'Question',excl:'Attention',eclate:'Éclat',oeuf:'Œuf'},
 'Sciences':{eprouv:'Tube à essai',fiole:'Erlenmeyer',becher:'Bécher',ballon:'Ballon',benz:'Benzène',chaise:'Cyclohexane chaise',orbs:'Orbitale s',orbp:'Orbitale p',aimant:'Aimant',batterie:'Batterie',lentc:'Lentille conv.',lentd:'Lentille div.',oeil:'Œil',flamme:'Flamme'},
 'Objets':{maison:'Maison',drapeau:'Drapeau',livre:'Livre',ampoule:'Ampoule',cadenas:'Cadenas',cle:'Clé',cloche:'Cloche',etiq:'Étiquette',lieu:'Lieu',loupe:'Loupe',horl:'Montre',medaille:'Médaille',note:'Musique',enveloppe:'Enveloppe',calendrier:'Calendrier',smile:'Sourire'},
 'Nature':{fleur:'Fleur',trefle:'Trèfle',feuille:'Feuille',arbre:'Arbre',flocon:'Flocon',montagne:'Montagne',poisson:'Poisson',patte:'Patte'}};
for(const f of Object.values(FAM))Object.assign(SH,f);
for(const k of['coude','equil','cote','angle','droit','para2','perp','crochet','parenth','parab','hyper','expo','gauss','onde','carree','scie','spirale','ressort','courbe','cyclef','arcc','coche','fois','interr','excl','reson','repere4','cubique','logn','valabs','tang','amorti','integ','somme','racine','demit','zigf','quatre','flocon','becher','eprouv','ballon'])OPEN[k]=1;

/* ---------- Schémas en plus ---------- */
const L=(x,y,X,Y,o)=>F('ligne',x,y,X,Y,o),A=(x,y,X,Y,o)=>F('fleche',x,y,X,Y,o),C=(x,y,r,o)=>F('ellipse',x-r,y-r,x+r,y+r,o),Tg=(x,y,W,v,s)=>({...X(x,y,W,v,s),a:0}),
 Z=(c,...a)=>{const p=[];for(let i=0;i<a.length;i+=2)p.push(a[i],a[i+1],.5,a[i],a[i+1],.5);return{t:'s',k:'bille',c,p}},Vf=(c,f,n=48)=>({t:'s',k:'bille',c,p:Array.from({length:n+1},(_,i)=>[...f(i/n),.5]).flat()}),
 RO='#d3203f',BL='#2b4fd0',VE='#1f8a4c',OR='#e67300',VI='#7a3cc2',PI=Math.PI,
 atome=(x,y,v,r=34,c)=>[C(x,y,r,{f:1,c}),X(x-r,y-17,2*r,v,26)],
 dipole=(x,y,v,o={})=>[F('rect',x-50,y-20,x+50,y+20,o),X(x-60,y-62,120,v,26)],
 encadre=(t,c)=>[F('rond',0,40,700,420,{f:1,c}),F('rond',30,0,330,80,{f:1,o:.9,c}),{...X(40,20,280,t,30),c:'#ffffff'},Tg(40,120,620,'Écris ici',30)];
Object.assign(SC,{
 'Définition':()=>encadre('Définition',BL),'Théorème':()=>encadre('Théorème',VI),'Exemple':()=>encadre('Exemple',VE),'Attention':()=>encadre('Attention',RO),'À retenir':()=>encadre('À retenir',OR),
 'Post-it':()=>[F('fiche',100,0,560,440,{f:1,o:.8,c:'#ffd84a'}),{...Tg(135,60,390,'Note',32),c:'#33290a'}],
 'Liste à cocher':()=>[0,1,2,3,4].flatMap(i=>[F('rond',40,20+i*90,90,70+i*90),Tg(115,28+i*90,500,'À faire '+(i+1),28)]).concat([F('coche',48,30,86,62,{c:VE})]),
 'Pour et contre':()=>[L(350,0,350,480),L(0,80,700,80),X(0,20,350,'Pour',32),X(350,20,350,'Contre',32)],
 'SWOT':()=>[['Forces',VE,0,0],['Faiblesses',RO,355,0],['Opportunités',BL,0,250],['Menaces',OR,355,250]].flatMap(([t,c,x,y])=>[F('rond',x,y,x+345,y+240,{f:1,c}),X(x,y+16,345,t,28)]),
 'Causes (Ishikawa)':()=>[A(20,250,520,250),...bx(525,200,170,100,'Effet','rect'),...[[90,1],[230,1],[370,1],[90,-1],[230,-1],[370,-1]].flatMap(([x,s],i)=>[L(x,250-190*s,x+90,250),X(x-70,s>0?20:446,140,'Cause '+(i+1),22)])],
 'Entonnoir':()=>[0,1,2,3].flatMap(i=>[F('trap',60+i*70,i*118+108,640-i*70,i*118,{f:1,c:[BL,VI,OR,RO][i]}),X(150,i*118+34,400,'Étape '+(i+1),28)]),
 'Escalier':()=>[0,1,2,3].flatMap(i=>[F('rect',i*175,380-i*110,(i+1)*175,480,{f:1}),X(i*175,400-i*110,175,'Niveau '+(i+1),24)]),
 'Semaine':()=>[F('rect',0,0,700,440),L(0,64,700,64),...[1,2,3,4,5,6].map(i=>L(i*100,0,i*100,440)),...['Lun','Mar','Mer','Jeu','Ven','Sam','Dim'].map((d,i)=>X(i*100,15,100,d,26))],
 'Kanban':()=>['À faire','En cours','Fait'].flatMap((t,i)=>[F('rond',i*237,0,i*237+225,480,{f:1,c:[BL,OR,VE][i]}),X(i*237,16,225,t,28),F('rond',i*237+20,80,i*237+205,170)]),
 'Tableau comparatif':()=>[F('rect',0,0,700,420),F('rect',0,0,700,84,{f:1}),L(230,0,230,420),L(465,0,465,420),L(0,196,700,196),L(0,308,700,308),X(230,24,235,'A',30),X(465,24,235,'B',30),X(0,120,230,'Critère 1',24),X(0,232,230,'Critère 2',24),X(0,344,230,'Critère 3',24)],
 'Cercle trigonométrique':()=>[C(350,250,190),A(110,250,600,250),A(350,480,350,15),L(350,250,484,116,{c:RO}),L(484,116,484,250,{d:1}),L(484,116,350,116,{d:1}),F('cercle',476,108,492,124,{f:1,c:RO}),X(470,262,60,'cos',22),X(285,100,60,'sin',22),X(395,205,50,'θ',26),X(545,262,50,'1',22)],
 'Tableau de signes':()=>[F('rect',0,0,700,300),L(0,75,700,75),L(0,150,700,150),L(0,225,700,225),L(150,0,150,300),L(420,75,420,300),X(0,20,150,'x',28),X(155,20,70,'−∞',26),X(385,20,70,'a',26),X(625,20,70,'+∞',26),X(0,96,150,'f ′(x)',26),X(240,96,80,'−',30),X(520,96,80,'+',30),X(395,96,50,'0',26)],
 'Tableau de variations':()=>[F('rect',0,0,700,360),L(0,70,700,70),L(0,140,700,140),L(140,0,140,360),X(0,18,140,'x',28),X(150,18,60,'−∞',26),X(390,18,60,'a',26),X(635,18,60,'+∞',26),X(0,88,140,'f ′(x)',26),X(240,88,80,'+',30),X(395,88,50,'0',26),X(530,88,80,'−',30),X(0,232,140,'f(x)',26),A(190,330,380,190),A(460,190,650,330),X(370,152,100,'max',24)],
 'Repère 3D':()=>[A(300,300,300,20),A(300,300,640,300),A(300,300,90,470),X(310,10,40,'z',28),X(640,310,40,'y',28),X(50,440,40,'x',28),A(300,300,480,130,{c:RO}),L(480,130,480,390,{d:1}),L(300,300,480,390,{d:1}),X(485,95,60,'M',26)],
 'Aire sous la courbe':()=>[F('axes',60,20,660,440),Vf(BL,t=>[80+540*t,330-240*Math.sin(t*2.6)*.9]),...Array.from({length:9},(_,i)=>{const t=.25+i*.055;return L(80+540*t,440,80+540*t,330-216*Math.sin(t*2.6),{c:BL})}),X(185,450,60,'a',26),X(425,450,60,'b',26),X(560,60,110,'f(x)',26)],
 'Tangente':()=>[F('axes',60,20,660,440),Vf(BL,t=>[80+540*t,430-380*t*t]),L(220,430,600,120,{c:RO}),F('cercle',412,252,432,272,{f:1,c:RO}),X(420,275,130,'M(a ; f(a))',22)],
 'Addition de vecteurs':()=>[A(80,420,360,340,{c:BL}),A(360,340,560,100,{c:VE}),A(80,420,560,100,{c:RO}),X(190,390,60,'u',30),X(480,220,60,'v',30),X(240,200,120,'u + v',30)],
 'Matrice 3 × 3':()=>[F('crochet',130,60,170,420),F('crochet',570,60,530,420),...[0,1,2].flatMap(i=>[0,1,2].map(j=>X(170+j*120,85+i*115,120,'a'+(i+1)+(j+1),30)))],
 'Gaussienne':()=>[F('axes',40,20,680,440),F('gauss',70,90,640,440,{c:BL}),L(355,90,355,440,{d:1}),L(265,220,265,440,{d:1}),L(445,220,445,440,{d:1}),X(325,450,60,'μ',28),X(225,450,80,'μ−σ',22),X(405,450,80,'μ+σ',22)],
 'Plan incliné':()=>[F('trir',620,60,60,440),F('rect',300,195,390,265,{f:1,c:OR}),A(345,232,345,420,{c:RO}),A(345,232,265,90,{c:BL}),X(355,380,60,'P',28),X(215,80,60,'N',28),A(345,232,455,170,{c:VE}),X(440,120,60,'f',28),X(110,400,60,'α',28)],
 'Bilan des forces':()=>[F('rect',290,190,410,290,{f:1}),A(350,240,350,440,{c:RO}),A(350,240,350,40,{c:BL}),A(350,240,570,240,{c:VE}),A(350,240,150,240,{c:OR}),X(365,400,60,'P',28),X(365,40,60,'N',28),X(560,200,60,'F',28),X(110,200,60,'f',28)],
 'Pendule':()=>[F('rect',200,20,500,40,{f:1}),L(350,40,350,420,{d:1}),L(350,40,520,340),C(530,362,28,{f:1,c:BL}),A(530,362,530,490,{c:RO}),A(530,362,455,232,{c:VE}),F('arcc',350,130,402,150),X(355,165,50,'θ',28),X(445,150,50,'L',28),X(540,460,50,'P',28)],
 'Masse et ressort':()=>[L(40,120,40,360),L(40,360,660,360),F('ressort',40,220,360,300,{c:BL}),F('rect',360,200,500,358,{f:1,c:OR}),X(360,262,140,'m',30),X(170,160,60,'k',30),A(430,150,600,150),X(600,130,60,'x',28)],
 'Poulie':()=>[F('rect',250,0,450,18,{f:1}),L(350,18,350,110),C(350,150,55),C(350,150,6,{f:1}),L(295,150,295,330),L(405,150,405,250),...bx(245,330,100,90,'m₁','rect'),...bx(355,250,100,90,'m₂','rect')],
 'Lentille convergente':()=>[A(20,250,690,250),F('fleche2',350,40,350,460,{c:BL}),A(140,250,140,150,{c:VE}),L(140,150,350,150,{c:RO}),L(350,150,650,364,{c:RO}),L(140,150,650,393,{c:OR}),A(580,250,580,352,{c:VE}),X(465,258,60,'F′',24),X(200,258,50,'F',24),X(310,256,40,'O',24),X(80,110,60,'B',24),X(80,256,60,'A',24),X(585,350,60,'B′',24)],
 'Réfraction':()=>[L(40,250,660,250),L(350,20,350,480,{d:1}),A(160,60,350,250,{c:RO}),A(350,250,450,470,{c:RO}),A(350,250,540,60,{c:OR,d:1}),X(275,125,60,'i₁',26),X(372,345,60,'i₂',26),X(40,200,120,'n₁',26),X(40,265,120,'n₂',26)],
 'Onde':()=>[A(40,250,680,250),A(60,460,60,30),F('onde',60,130,620,370,{c:BL}),F('cote',130,70,410,100),X(200,30,140,'λ',30),F('fleche2',430,250,430,130),X(440,170,50,'A',26)],
 'Circuit RC':()=>[L(100,120,100,190),L(100,250,100,400),C(100,220,34),X(20,205,40,'E',28),X(74,203,52,'G',26),L(100,120,220,120),L(220,120,290,85),L(295,120,370,120),...dipole(420,120,'R'),L(470,120,600,120),L(600,120,600,240),L(555,240,645,240,{c:BL}),L(555,265,645,265,{c:BL}),X(650,232,50,'C',28),L(600,265,600,400),L(100,400,600,400),A(200,440,320,440,{c:RO}),X(330,424,50,'i',26)],
 'Circuit série':()=>[F('rect',90,100,610,400),...dipole(350,100,'R₁'),...dipole(350,400,'R₂'),F('rect',300,380,400,420,{f:1}),F('rect',300,80,400,120,{f:1}),C(90,250,36,{f:1}),X(20,190,50,'G',26),C(610,250,36,{f:1}),F('fois',585,225,635,275),X(650,235,50,'L',26)],
 'Circuit parallèle':()=>[F('rect',80,60,620,440),L(260,60,260,440),L(440,60,440,440),...[260,440,620].flatMap((x,i)=>[F('rect',x-20,200,x+20,300,{f:1}),X(x+22,232,50,'R'+'₁₂₃'[i],24)]),C(80,250,36,{f:1}),X(56,233,48,'G',26)],
 'Composants':()=>[['Résistance',0],['Condensateur',1],['Bobine',2],['Lampe',3],['Interrupteur',4],['Pile',5],['Ampèremètre',6],['Voltmètre',7],['Diode',8]].flatMap(([t,i])=>{const x=(i%3)*235+20,y=Math.floor(i/3)*165+45,m=x+95,l=(a,b)=>[L(x,y,a,y),L(b,y,x+190,y)];return[X(x-10,y+48,210,t,22),...[()=>[...l(m-40,m+40),F('rect',m-40,y-16,m+40,y+16)],()=>[...l(m-9,m+9),L(m-9,y-32,m-9,y+32),L(m+9,y-32,m+9,y+32)],()=>[...l(m-48,m+48),F('ressort',m-48,y-20,m+48,y+20)],()=>[...l(m-28,m+28),C(m,y,28),F('fois',m-19,y-19,m+19,y+19)],()=>[...l(m-35,m+35),L(m-35,y,m+30,y-34)],()=>[...l(m-8,m+8),L(m-8,y-36,m-8,y+36),L(m+8,y-18,m+8,y+18)],()=>[...l(m-28,m+28),C(m,y,28),X(m-28,y-18,56,'A',28)],()=>[...l(m-28,m+28),C(m,y,28),X(m-28,y-18,56,'V',28)],()=>[...l(m-26,m+26),F('tri',m-26,y-26,m+26,y+26),L(m+28,y-28,m+28,y+28)]][i]()]}),
 'Atome (Bohr)':()=>[C(350,250,48,{f:1,c:RO}),X(302,234,96,'noyau',22),C(350,250,110,{d:1}),C(350,250,180,{d:1}),...[0,180].map(a=>C(350+110*Math.cos(a*PI/180),250+110*Math.sin(a*PI/180),14,{f:1,o:.9,c:BL})),...[20,65,110,155,200,245,290,335].map(a=>C(350+180*Math.cos(a*PI/180),250+180*Math.sin(a*PI/180),14,{f:1,o:.9,c:BL}))],
 'Molécule d’eau':()=>[L(350,190,210,330),L(350,190,490,330),...atome(350,180,'O',58,RO),...atome(200,345,'H',44,BL),...atome(500,345,'H',44,BL),F('arcc',310,250,390,285),X(290,295,120,'104,5°',26)],
 'Méthane':()=>[L(350,230,350,70),L(350,230,190,330),Z(RO,350,230,430,425,480,405,350,230),L(350,230,540,300,{d:1}),...atome(350,230,'C',40),...atome(350,55,'H',34,BL),...atome(165,345,'H',34,BL),...atome(465,445,'H',34,BL),...atome(570,315,'H',34,BL)],
 'Polymère':()=>[F('crochet',170,110,200,390),F('crochet',530,110,500,390),L(100,250,280,250),L(320,250,380,250),L(420,250,600,250),X(270,232,60,'CH₂',28),X(370,232,60,'CH',28),L(400,275,400,340),X(370,345,60,'R',30),X(535,370,50,'n',30)],
 'Liaison peptidique':()=>[Z('ink',60,280,150,230),X(150,200,60,'C',32),L(208,215,280,215),L(178,200,178,130),L(188,200,188,130),X(153,85,60,'O',32),X(280,200,60,'N',32),L(308,240,308,310),X(278,312,60,'H',32),Z('ink',340,225,430,280),F('rect',140,75,350,360,{d:1,c:RO}),X(120,380,260,'liaison peptidique',26)],
 'Erlenmeyer':()=>[Z('ink',300,30,300,170,170,440,530,440,400,170,400,30),L(285,30,415,30),F('trap',247,280,453,280),Z(BL,247,280,453,280),F('trap',245,285,530,438,{f:1,c:BL}),X(260,345,180,'solution',26)],
 'Ballon':()=>[Z('ink',315,30,315,190),Z('ink',385,30,385,190),L(300,30,400,30),F('arcc',210,190,490,330),C(350,320,130),F('demi',228,450,472,340,{f:1,c:BL}),X(260,370,180,'mélange',26)],
 'Dosage':()=>[F('rect',330,0,370,240),L(350,240,350,275),F('fois',335,235,365,255),F('rect',331,60,369,238,{f:1,c:BL}),L(180,0,180,480),L(180,100,330,100),F('rect',100,470,560,488,{f:1}),Z('ink',320,290,320,340,260,460,440,460,380,340,380,290),F('trap',285,400,440,458,{f:1,c:RO}),X(385,60,220,'solution titrante',22),X(450,400,220,'solution à doser',22)],
 'Tableau d’avancement':()=>[F('rect',0,0,700,400),F('rect',0,0,700,80,{f:1}),...[80,160,240,320].map(y=>L(0,y,700,y)),...[180,310,440,570].map(x=>L(x,80,x,400)),X(180,22,520,'a A  +  b B  →  c C  +  d D',28),X(0,22,180,'Équation',24),X(0,102,180,'État',24),X(0,182,180,'Initial',24),X(0,262,180,'En cours',24),X(0,342,180,'Final',24),...['n(A)','n(B)','n(C)','n(D)'].map((t,i)=>X(180+i*130,102,130,t,24))],
 'Échelle de pH':()=>[...Array.from({length:14},(_,i)=>F('rect',i*50,160,i*50+50,240,{f:1,o:.75,c:mixc(i<7?'#d3203f':'#1f8a4c',i<7?'#1f8a4c':'#7a3cc2',i<7?i/7:(i-7)/7)})),...[0,7,14].map(i=>X(i*50-30,250,60,String(i),28)),X(0,100,230,'acide',28),X(270,100,160,'neutre',28),X(470,100,230,'basique',28)],
 'Profil réactionnel':()=>[F('axes',60,20,660,440),Vf(BL,t=>[90+530*t,300+80*t*t*(3-2*t)-190*Math.exp(-(((t-.5)/.14)**2))]),X(80,310,130,'réactifs',22),X(530,390,130,'produits',22),L(90,300,370,300,{d:1}),F('fleche2',355,298,355,160,{c:RO}),X(365,215,60,'Ea',26),X(0,20,60,'E',26)],
 'ADN':()=>[Vf(BL,t=>[30+640*t,250+110*Math.sin(t*4*PI)]),Vf(RO,t=>[30+640*t,250-110*Math.sin(t*4*PI)]),...Array.from({length:23},(_,i)=>(i+1)/24).filter(t=>Math.abs(Math.sin(t*4*PI))>.25).map(t=>L(30+640*t,250+106*Math.sin(t*4*PI),30+640*t,250-106*Math.sin(t*4*PI)))],
 'Bicouche lipidique':()=>[...Array.from({length:11},(_,i)=>45+i*61).filter((_,i)=>i!==5).flatMap(x=>[C(x,130,24,{f:1,c:OR}),L(x-8,153,x-8,235),L(x+8,153,x+8,235),C(x,360,24,{f:1,c:OR}),L(x-8,337,x-8,255),L(x+8,337,x+8,255)]),F('rond',320,90,380,400,{f:1,c:VI}),X(0,50,300,'milieu extérieur',24),X(0,410,300,'cytoplasme',24),X(390,410,220,'protéine',24)],
 'Neurone':()=>[C(150,220,60,{f:1,c:VI}),C(150,220,22,{f:1}),Z('ink',105,180,40,120,20,130),Z('ink',40,120,50,80),Z('ink',130,163,110,80,85,55),Z('ink',110,80,140,45),Z('ink',95,245,30,280),Z('ink',125,275,90,350),L(210,220,560,220),...[0,1,2,3].map(i=>F('rond',240+i*78,200,302+i*78,240,{f:1,c:OR})),Z('ink',560,220,630,160,660,170),Z('ink',560,220,650,225),Z('ink',560,220,630,290,660,280),X(60,370,180,'corps cellulaire',22),X(300,250,200,'axone',22),X(550,310,150,'synapses',22)],
 'Bactérie':()=>[F('rond',120,120,560,360,{f:1,c:VE}),F('rond',135,135,545,345),Vf(VI,t=>[340+(110+20*Math.sin(t*18*PI))*Math.cos(t*2*PI),240+(50+14*Math.cos(t*14*PI))*Math.sin(t*2*PI)],120),C(200,290,20,{c:RO}),Vf('ink',t=>[560+130*t,240+26*Math.sin(t*5*PI)]),X(250,225,180,'ADN',24),X(150,375,130,'plasmide',22),X(570,280,130,'flagelle',22)],
 'Mitose':()=>['Prophase','Métaphase','Anaphase','Télophase'].flatMap((t,i)=>{const x=(i%2)*350+175,y=Math.floor(i/2)*250+100;return[F('ellipse',x-120,y-88,x+120,y+88,{f:1}),X(x-120,y+94,240,t,24),...[[[-40,-20],[10,25],[40,-25]],[[0,-45],[0,0],[0,45]],[[-55,-25],[-55,25],[55,-25],[55,25]],[[-70,-12],[-70,18],[70,-12],[70,18]]][i].map(([a,b],j)=>F('fois',x+a-13,y+b-16,x+a+13,y+b+16,{c:j%2?BL:RO}))]}),
 'Portes logiques':()=>[['ET',0],['OU',1],['NON',2],['NON-ET',3],['OU EXCLUSIF',4],['NON-OU',5]].flatMap(([t,i])=>{const x=(i%3)*235+45,y=Math.floor(i/2.999)*230+40,un=t==='NON',s=['&','≥1','1','&','=1','≥1'][i],inv=[2,3,5].includes(i);return[F('rect',x+30,y,x+120,y+110),X(x+30,y+36,90,s,32),...(un?[L(x-10,y+55,x+30,y+55)]:[L(x-10,y+30,x+30,y+30),L(x-10,y+80,x+30,y+80)]),...(inv?[C(x+130,y+55,10)]:[]),L(x+(inv?140:120),y+55,x+170,y+55),X(x-30,y+122,220,t,22)]}),
 'Table de vérité':()=>[F('rect',100,0,600,450),F('rect',100,0,600,90,{f:1}),L(267,0,267,450),L(434,0,434,450),...[90,180,270,360].map(y=>L(100,y,600,y)),...['A','B','S'].map((t,i)=>X(100+i*167,28,167,t,30)),...['00','01','10','11'].flatMap((v,i)=>[X(100,118+i*90,167,v[0],28),X(267,118+i*90,167,v[1],28)])],
 'Liste chaînée':()=>[0,1,2].flatMap(i=>[F('rect',20+i*220,190,160+i*220,270,{f:1}),L(110+i*220,190,110+i*220,270),X(20+i*220,214,90,'v'+(i+1),28),A(135+i*220,230,238+i*220,230)]).concat([X(655,212,50,'∅',32)]),
 'Boucle':()=>[...bx(230,0,240,70,'Initialiser'),A(350,70,350,130),...bx(210,130,280,130,'Condition ?','losange'),A(350,260,350,330),X(358,275,70,'vrai',22),...bx(230,330,240,80,'Instructions','rect'),L(230,370,110,370),L(110,370,110,195),A(110,195,210,195),L(490,195,600,195),A(600,195,600,440),X(500,155,90,'faux',22),...bx(520,440,160,60,'Fin')],
 'Pile et file':()=>[Z('ink',80,60,80,440,240,440,240,60),...[0,1,2].map(i=>F('rect',90,360-i*85,230,432-i*85,{f:1})),A(160,40,160,170),X(80,450,160,'pile',26),...[0,1,2].map(i=>F('rect',360+i*85,200,435+i*85,280,{f:1})),L(350,190,620,190),L(350,290,620,290),A(690,240,625,240),A(350,240,290,240),X(390,310,190,'file',26)]
});
const CAT={'Encadrés':['Définition','Théorème','Exemple','Attention','À retenir','Post-it','Liste à cocher'],'Organiser':['Carte mentale','Organigramme','Cycle','Arbre','Frise','Venn','Tableau','Tableau comparatif','Pour et contre','SWOT','Causes (Ishikawa)','Pyramide','Entonnoir','Escalier','Semaine','Kanban'],
 'Maths':['Courbe','Cercle trigonométrique','Tableau de signes','Tableau de variations','Repère 3D','Aire sous la courbe','Tangente','Addition de vecteurs','Matrice 3 × 3','Gaussienne'],'Physique':['Bilan des forces','Plan incliné','Pendule','Masse et ressort','Poulie','Onde','Lentille convergente','Réfraction','Circuit série','Circuit parallèle','Circuit RC','Composants'],
 'Chimie':['Cycle benzénique','Atome (Bohr)','Molécule d’eau','Méthane','Polymère','Liaison peptidique','Bécher','Erlenmeyer','Ballon','Dosage','Tableau d’avancement','Échelle de pH','Profil réactionnel'],'Biologie':['Cellule','Bactérie','Neurone','ADN','Bicouche lipidique','Mitose'],'Informatique':['Boucle','Portes logiques','Table de vérité','Liste chaînée','Pile et file']};

/* ---------- Stockage : copie locale puis espace privé ---------- */
const mem=new Map();let idb=null;
const openDB=new Promise(r=>{try{const q=indexedDB.open('cahiers',1);q.onupgradeneeded=()=>q.result.createObjectStore('kv');q.onsuccess=()=>{idb=q.result;r()};q.onerror=()=>r();setTimeout(r,2500)}catch{r()}});
const kv=(m,f)=>new Promise(r=>{if(!idb)return r();try{const q=f(idb.transaction('kv',m).objectStore('kv'));q.onsuccess=()=>r(q.result);q.onerror=()=>r()}catch{r()}});
const lget=async k=>mem.get(k)??await kv('readonly',s=>s.get(k)),lset=(k,v)=>{mem.set(k,v);return kv('readwrite',s=>s.put(v,k))},ldel=k=>{mem.delete(k);return kv('readwrite',s=>s.delete(k))};
const enc=it=>{if(it.t!=='s')return JSON.stringify(it);let a=0,b=0,c=0;const o=[];for(let i=0;i<it.p.length;i+=3){const x=Math.round(it.p[i]*10),y=Math.round(it.p[i+1]*10),z=Math.round(it.p[i+2]*20);o.push(x-a,y-b,z-c);a=x;b=y;c=z}return JSON.stringify({...it,p:o.join()})};
const dec=s=>{const it=s;if(it.t!=='s')return it;let a=0,b=0,c=0;const o=it.p.split(',').map(Number);for(let i=0;i<o.length;i+=3){o[i]=(a+=o[i])/10;o[i+1]=(b+=o[i+1])/10;o[i+2]=(c+=o[i+2])/20}return{...it,p:o}};
const chunks=items=>{const out=[];let cur=[],n=0;for(const it of items){const s=enc(it);if(n+s.length>150000&&cur.length){out.push('['+cur+']');cur=[];n=0}cur.push(s);n+=s.length}out.push('['+cur+']');return out};
const books=new Map();let cloud=null,ucol=null,pcol=null,sent={},busy={},cloudErr=false;
const say=t=>$('save').textContent=t;
const okTxt=()=>cloudErr?'Enregistré ici, synchro en attente':ucol?'Enregistré':'Enregistré sur cet appareil';
async function serial(k,f){while(busy[k])await busy[k];const p=f();busy[k]=p.catch(()=>{});try{return await p}finally{busy[k]=null}}
async function pushBook(b){if(!ucol)return;try{await serial(b.id,()=>ucol.doc(b.id).set(JSON.parse(JSON.stringify(b))));b.sent=b.u;cloudErr=false}catch(e){fail(e)}}
function fail(e){cloudErr=true;say(e?.code==='quota_exceeded'?'Espace en ligne plein, enregistré ici':okTxt())}
function putBook(b,push=true){if(push)b.u=Date.now();books.set(b.id,b);lset('nb:'+b.id,{...b});lset('index',[...books.keys()]);if(push)pushBook(b)}
async function pushPage(id){if(!pcol)return;await serial('p'+id,async()=>{const r=await lget('pg:'+id);if(!r||!r.dirty)return;const u=r.u,cs=chunks(r.items),old=sent[id]||[];
  try{for(let i=cs.length-1;i>=0;i--)if(i===0||old[i]!==cs[i])await pcol.doc(id+'-'+i).set({n:cs.length,u,d:cs[i]});sent[id]=cs;cloudErr=false;const now=await lget('pg:'+id);if(now&&now.u===u)await lset('pg:'+id,{...now,dirty:false})}catch(e){fail(e)}})}
async function pullPage(id,first){const f=first||(await pcol.doc(id+'-0').get());if(!f.exists)return null;const h=f.data(),ds=[h.d];for(let i=1;i<h.n;i++){const s=await pcol.doc(id+'-'+i).get();if(!s.exists)return null;ds.push(s.data().d)}
  const seen=new Set(),items=ds.flatMap(d=>JSON.parse(d)).filter(i=>!seen.has(i.i)&&seen.add(i.i)).map(dec);sent[id]=ds;const r={items,u:h.u,dirty:false};await lset('pg:'+id,r);return r}
async function getPage(id){let r=await lget('pg:'+id);if(!r&&pcol)try{r=await pullPage(id)}catch{}return r}
async function connect(){
  if(!window.claude?.use)return;const[db,user]=await Promise.all([claude.use('db'),claude.use('user')]);const me=await user?.id();if(!db||!me)return;
  ucol=db.collection('data/users/'+me);pcol=db.collection('data/users/'+me+'/pages/x');
  ucol.onSnapshot(s=>{let ch=false;const got=new Set();for(const d of s.docs){const r=d.data();if(d.id==='reglages'){try{if(r.u>R.u){R={...R0,...JSON.parse(r.reg)};keep();applyR()}else if(R.u>r.u&&!s.metadata.fromCache)pushR()}catch{}continue}if(!Array.isArray(r.pages))continue;got.add(r.id);const l=books.get(r.id);if(!l||r.u>l.u){const b={...JSON.parse(JSON.stringify(r)),sent:r.u};books.set(b.id,b);lset('nb:'+b.id,{...b});ch=true;if(book?.id===b.id){book=b;if(b.del)leave();else{pi=Math.max(0,b.pages.findIndex(p=>p.id===pid));if(b.pages[pi].id!==pid)openPage(pi);else{head2();PH=meta().h||PH0;dark=isDark(meta().t,b.color);redraw()}}}}else if(l.u>r.u&&!s.metadata.fromCache&&l.sent!==l.u){l.sent=l.u;pushBook(l)}}
    if(ch)lset('index',[...books.keys()]);
    if(!s.metadata.fromCache&&!connect.done){connect.done=true;for(const b of books.values()){if(!got.has(b.id))pushBook(b);for(const p of b.pages)lget('pg:'+p.id).then(r=>r?.dirty&&pushPage(p.id))}}
    if(ch)shelf()},()=>{cloudErr=true});
  if(pid)watch()}
let unwatch=null;
function watch(){unwatch?.();unwatch=null;if(!pcol||!pid)return;const id=pid;unwatch=pcol.doc(id+'-0').onSnapshot(async s=>{
  if(!s.exists||s.metadata.hasPendingWrites||s.metadata.fromCache)return;const l=await lget('pg:'+id);if(l&&(l.dirty||l.u>=s.data().u))return;
  try{const r=await pullPage(id,s);if(r&&id===pid&&!act&&!dirty){items=r.items;past=[];future=[];pick([]);redraw();hist()}}catch{}},()=>{cloudErr=true})}

/* ---------- Bibliothèque : swipe entre les cahiers ---------- */
let vue='hub',hubL=[];const S=SCENE,hub=$('hub');
const actifs=()=>[...books.values()].filter(b=>!b.del).sort((a,b)=>(b.pin?1:0)-(a.pin?1:0)||(R.tri==='nom'?a.name.localeCompare(b.name,'fr',{numeric:true}):R.tri==='matiere'?(MATN[a.mat]||'zz').localeCompare(MATN[b.mat]||'zz','fr'):0)||b.u-a.u),pal=b=>palette(b?.color),forme=b=>FORMES_N[b?.forme]?b.forme:Object.keys(FORMES_N)[[...(b?.id||'x')].reduce((s,c)=>s+c.charCodeAt(0),0)%13];
const quand=u=>{const j=Math.round((new Date().setHours(0,0,0,0)-new Date(u).setHours(0,0,0,0))/864e5);return j<=0?"aujourd’hui":j===1?'hier':'il y a '+j+' jours'},infos=b=>b.pages.length+(b.pages.length>1?' pages':' page')+' · modifié '+quand(b.u);
function shelf(){if(book)return;const at=hubL[Math.round(S.pos)]?.id;hubL=actifs();
  S.ids=[...hubL.map(b=>{const k=forme(b)+'|'+pal(b)[1];PAL[k]=pal(b);return k}),'co'];
  hub.replaceChildren(...hubL.map(b=>{const n=el('<div class="sl"><div><h2></h2><p></p><button class="b c">Ouvrir</button><button class="b">Personnaliser</button></div></div>');n.querySelector('h2').textContent=b.name;n.querySelector('p').textContent=infos(b);const[o,m]=n.querySelectorAll('button');m.onclick=e=>{e.stopPropagation();edit(b)};n.onclick=()=>enter(b);return n}),
    (()=>{const n=el(`<div class="sl"><div><h2>${hubL.length?'Nouveau cahier':'Premier cahier'}</h2><p>Choisis sa couleur, sa forme et son papier</p><button class="b c">Créer</button>${window.SITE?'<button class="b">Importer un PDF ou un cahier</button>':''}</div></div>`);n.onclick=()=>edit();const im=n.querySelectorAll('button')[1];if(im)im.onclick=e=>{e.stopPropagation();const k=actifs().length;choisir(fs=>importer(fs,{c:TEINTES[k%TEINTES.length],f:'pe',m:'',p:R.p,t:R.t,g:R.g}))};return n})());
  $('pts').replaceChildren(...S.ids.map((_,i)=>{const b=el(`<button aria-label="${hubL[i]?'':'Nouveau cahier'}"><i></i></button>`);if(hubL[i])b.setAttribute('aria-label',hubL[i].name);b.onclick=()=>hub.scrollTo({left:i*hub.clientWidth,behavior:'smooth'});return b}));$('pts').hidden=S.ids.length>14;
  const i=Math.max(0,hubL.findIndex(b=>b.id===at));hub.scrollLeft=i*hub.clientWidth;S.pos=i;glisse();S.prepare();rows();rappel()}
function rows(){chercheDans($('find').value.trim());$('tri').replaceChildren();chipset($('tri'),{recent:'Récents',nom:'Nom',matiere:'Matière'},R.tri,v=>{R.tri=v;saveR();shelf()});$('tri').hidden=false;if(window.SITE){const c=el('<button class="chip">Mes cartes</button>');c.onclick=mesCartes;$('tri').append(c)}{const c=el('<button class="chip">Transférer</button>');c.onclick=transferer;$('tri').append(c)}const q=$('find').value.trim().toLowerCase(),l=hubL.filter(b=>b.name.toLowerCase().includes(q));
  $('rows').replaceChildren(...l.map(b=>{const p=pal(b),n=el(`<div class="mat"><button class="orb" style="--o:${p[1]};--o2:${p[2]};--o3:${p[0]}"></button><button><b></b><span></span></button><button class="ic pin" aria-label="Épingler" aria-pressed="${!!b.pin}"><svg class="i" viewBox="0 0 24 24"><path d="M12 3l2.700 5.800 6.300.7-4.700 4.300 1.300 6.200-5.600-3.200-5.600 3.200 1.300-6.200L3 9.500l6.300-.7z"/></svg></button><button class="ic" aria-label="Personnaliser"><svg class="i"><path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="4"/></svg></button></div>`);const[o,t,s,m]=n.children;s.onclick=()=>{b.pin=!b.pin;const u=b.u;putBook(b);shelf()};o.setAttribute('aria-label','Ouvrir '+b.name);t.querySelector('b').textContent=b.name;t.querySelector('span').textContent=infos(b);o.onclick=t.onclick=()=>enter(b);m.onclick=()=>edit(b);return n}));
  if(!l.length&&!q)$('rows').append(el(`<p style="padding:30px 0;color:var(--mut)">${hubL.length?'Aucun cahier avec ce nom.':'Pas encore de cahier. Touche Nouveau pour commencer.'}</p>`))}
function teinte(){const[d,c,e]=S.couleurs(),st=root.style;root.classList.remove('anim');const x=c[0]*.3+c[1]*.59+c[2]*.11;if(R.acc){setAcc(R.acc,false)}else{st.setProperty('--c',S.css(c));st.setProperty('--c2',S.css(e));st.setProperty('--e',x<.38?'#ffffff':'#0a0a12');st.setProperty('--d',S.clair?S.css(c.map(v=>v+(.96-v)*.8)):S.noir?'#000000':S.css(d))}}
function glisse(){const w=hub.clientWidth||1;S.pos=Math.max(0,Math.min(S.ids.length-1,hub.scrollLeft/w));teinte();[...hub.children].forEach((n,i)=>{const d=i-S.pos,x=n.firstChild;if(Math.abs(d)<1.2){x.style.transform=`translateX(${-d*w*.32}px) scale(${1-Math.abs(d)*.12})`;x.style.opacity=Math.max(0,1-Math.abs(d)*1.7)}});[...$('pts').children].forEach((n,i)=>n.style.setProperty('--v2',Math.max(0,1-Math.abs(i-S.pos))));S.go()}
hub.addEventListener('scroll',()=>vue==='hub'&&!book&&glisse(),{passive:true});addEventListener('resize',()=>{if(!book){hub.scrollLeft=Math.round(S.pos)*hub.clientWidth;glisse()}});
addEventListener('keydown',e=>{if(book||vue!=='hub'||$('dlg').open)return;const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d)hub.scrollTo({left:(Math.round(S.pos)+d)*hub.clientWidth,behavior:'smooth'})});
function voir(v){vue=v;const h=v==='hub'&&!book;hub.hidden=!h;$('pts').hidden=!h||S.ids.length>14;$('liste').hidden=v!=='liste';$('nHub').toggleAttribute('aria-current',false);for(const[k,n]of[['hub','nHub'],['liste','nListe']])v===k?$(n).setAttribute('aria-current','page'):$(n).removeAttribute('aria-current');S.on=h;$('scene').classList.toggle('on',h);if($('cours')&&!$('cours').hidden)fermerCours();if(h){hub.scrollLeft=Math.round(S.pos)*hub.clientWidth;S.saut();glisse()}else if(!book)setAcc(hubL[Math.round(S.pos)]?.color)}
$('nHub').onclick=()=>voir('hub');$('nListe').onclick=()=>voir('liste');$('nNew').onclick=()=>edit();$('nReg').onclick=$('bReg').onclick=()=>reglages();$('find').oninput=rows;

const dlg=$('dlg');dlg.addEventListener('click',e=>{if(e.target===dlg){const r=dlg.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dlg.close()}});
const show=(...n)=>{dlg.replaceChildren(...n);if(!dlg.open)dlg.showModal();dlg.scrollTop=0};
const press=(box,v)=>box.querySelectorAll('[data-v]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.v===String(v)));
function mini(w,h,f){const c=document.createElement('canvas');c.width=w*2;c.height=h*2;const x=c.getContext('2d');x.scale(2,2);f(x);return c}
function chipset(box,o,v,f){box.append(...Object.entries(o).map(([k,n])=>{const b=el(`<button class="chip" data-v="${k}"></button>`);b.textContent=n;b.onclick=()=>{press(box,k);f(k)};return b}));press(box,v)}
/* Choix d'une couleur : palettes du site + couleur libre */
function couleurs(box,v,f,auto){box.classList.add('row');const m=el('<input type="color" class="libre" aria-label="Couleur libre" title="Couleur libre">');m.value=okHex(v)?v:ACC;
  if(auto){const b=el(`<button class="chip" data-v="">${auto}</button>`);b.onclick=()=>{press(box,'');f('')};box.append(b)}
  box.append(...TEINTES.map((c,i)=>{const p=palette(c),b=el(`<button class="cl" data-v="${c}" style="--o:${p[1]};--o2:${p[2]}" aria-label="Couleur ${i+1}"></button>`);b.onclick=()=>{press(box,c);f(c)};return b}),m);m.oninput=()=>{press(box,m.value);f(m.value)};press(box,v)}
const nuage=(c,k,p,w,h,n=900,s=1)=>{c.clearRect(0,0,w,h);const r=Math.min(w,h)*.37;for(let i=0;i<n;i++){const[x,y,z,v]=FORMES[k](Math.floor(Math.random()*FN)),a=.55,b=.32,X=x*Math.cos(a)+z*Math.sin(a),Z=z*Math.cos(a)-x*Math.sin(a),Y=y*Math.cos(b)-Z*Math.sin(b);c.globalAlpha=Math.max(.25,Math.min(1,.65+Z*.4));c.fillStyle=(v>1?v-1:v)>.5?S.clair?mixc(p[1],'#000000',.5):p[2]:p[1];c.fillRect(w/2+X*r,h/2-Y*r,s,s)}};
function paperPick(st,acc,on){const d=el('<div><h3>Papier</h3><div class="grid"></div><h3>Fond</h3><div class="chips"></div><h3>Espacement</h3><div class="chips"></div></div>'),[g]=d.querySelectorAll('.grid'),[r,e]=d.querySelectorAll('.chips');st.t=FIX[st.t]?st.t:'auto';st.g??=1;
  const fill=()=>{g.replaceChildren(...Object.entries(PAPERS).map(([k,n])=>{const b=el(`<button class="opt" data-v="${k}"></button>`);b.append(mini(100,76,c=>{const o=PH;PH=PH0;c.scale(.26,.26);if(k==='plan')c.translate(-430,-720);if(k==='musique')c.translate(-40,-100);if(k==='cornell'){c.scale(.31,.31);c.translate(0,-0)}paper(c,k,st.t,acc(),st.g);PH=o}),n);b.onclick=()=>{st.p=k;press(g,k);on?.()};return b}));press(g,pat(st.p))};
  r.append(...Object.entries(TINTS).map(([k,n])=>{const b=el(`<button class="chip" data-v="${k}"><i></i>${n}</button>`);b.onclick=()=>{st.t=k;press(r,k);fill();on?.()};return b}));press(r,st.t);chipset(e,{0:'Serré',1:'Normal',2:'Large'},st.g,k=>{st.g=+k;fill();on?.()});
  d.maj=()=>{r.querySelectorAll('[data-v]').forEach(b=>b.firstChild.style.background=surf(b.dataset.v,acc()));fill()};d.maj();return d}
function edit(b){const st={p:b?pat(b.p):R.p,t:b?b.t:R.t,g:b?b.g??1:R.g,m:b?.mat||'',c:b?pal(b)[1]:TEINTES[actifs().length%TEINTES.length],f:b?forme(b):Object.keys(FORMES_N)[actifs().length%13]};
  const d=el(`<div><h2>${b?'Personnaliser le cahier':'Nouveau cahier'}</h2><div class="apercu"><canvas width="300" height="260" aria-hidden="true"></canvas><input type="text" id="bname" maxlength="60" placeholder="Nom du cahier" aria-label="Nom du cahier"></div>${window.SITE?'<h3>Matière</h3><div class="chips" id="mats"></div>':''}<h3>Couleur</h3><div id="cols"></div><h3>Forme</h3><div class="grid"></div></div>`),i=d.querySelector('input'),cx=d.querySelector('canvas').getContext('2d'),g=d.querySelector('.grid');i.value=b?.name||'';
  const pp=paperPick(st,()=>st.c),forms=()=>{nuage(cx,st.f,palette(st.c),300,260,3600,2);g.replaceChildren(...Object.entries(FORMES_N).map(([k,n])=>{const x=el(`<button class="opt" data-v="${k}"></button>`);x.append(mini(90,66,c=>nuage(c,k,palette(st.c),90,66)),n);x.onclick=()=>{st.f=k;press(g,k);nuage(cx,k,palette(st.c),300,260,3600,2)};return x}));press(g,st.f)};forms();
  /* Choisir une matière reprend sa couleur, sa forme et son nom dans Partiels L1 */
  if(window.SITE)chipset(d.querySelector('#mats'),{'':'Aucune',...MATN},st.m,m=>{const av=i.value.trim();st.m=m;if(m){st.c=PAL[m][1];st.f=m;if(!av||Object.values(MATN).includes(av))i.value=MATN[m];press(d.querySelector('#cols'),st.c);forms();pp.maj()}});
  let ct;couleurs(d.querySelector('#cols'),st.c,c=>{st.c=c;clearTimeout(ct);ct=setTimeout(()=>{forms();pp.maj()},60)});
  if(!b&&window.SITE){const im=el('<div style="margin-top:14px"><button class="chip">Importer un PDF ou une image</button></div>');im.firstChild.onclick=()=>choisir(fs=>importer(fs,{...st,name:i.value.trim()}));d.querySelector('.apercu').after(im)}
  const f=el(`<div class="row foot"><button class="b ko" ${b?'':'hidden'} style="margin-right:auto">Supprimer</button><button class="b">Annuler</button><button class="b c">${b?'Enregistrer':'Créer'}</button></div>`),[del,no,ok]=f.children;
  no.onclick=()=>dlg.close();ok.onclick=()=>{const name=i.value.trim()||'Cahier sans nom',v={name,mat:st.m,color:st.c,forme:st.f,p:st.p,t:st.t,g:st.g};dlg.close();if(b){Object.assign(b,v);putBook(b);if(book){setAcc(b.color);head2();dark=isDark(meta().t,b.color);options();redraw()}else shelf()}else{const n={id:uid(),...v,pages:[{id:uid(),p:st.p,t:st.t,g:st.g}]};putBook(n);enter(n)}};
  i.onkeydown=e=>{if(e.key==='Enter')ok.click()};
  del.onclick=()=>ask(`Supprimer « ${b.name} » ?`,'Toutes ses pages seront effacées définitivement.','Supprimer',()=>{b.del=true;const ps=b.pages;b.pages=[ps[0]];putBook(b);clearTimeout(pushT);dirty=false;if(book)leave();else shelf();for(const p of ps)wipe(p.id)});
  if(b)pp.querySelector('h3').textContent='Papier des prochaines pages';show(d,pp,f)}
async function wipe(id){const r=await lget('pg:'+id);await ldel('pg:'+id);ldel('img:'+id);ldel('min:'+id);ldel('txt:'+id);if(pcol)try{const f=await pcol.doc(id+'-0').get(),n=f.exists?f.data().n:r?1:0;for(let i=0;i<n;i++)await pcol.doc(id+'-'+i).delete()}catch{}}
function ask(t,p,yes,f){const d=el('<div><h2></h2><p></p><div class="row foot"><button class="b">Annuler</button><button class="b c"></button></div></div>');d.querySelector('h2').textContent=t;d.querySelector('p').textContent=p;const[a,b]=d.querySelectorAll('button');b.textContent=yes;a.onclick=()=>dlg.close();b.onclick=()=>{dlg.close();f()};show(d)}
/* Petit rappel sur l'accueil si la dernière sauvegarde a plus d'une semaine */
function rappel(){if(!window.SITE)return;if(!R.sauv){R.sauv=Date.now();keep()}$('rappel').hidden=!hubL.length||Date.now()-R.sauv<7*864e5}
$('rappel').onclick=()=>dl?sauver():reglages();
/* Sauvegarde complète dans un fichier, à garder dans Fichiers ou iCloud, ou à rouvrir sur un autre appareil */
async function sauver(liste,avecPartiels=true){const tout=!liste;commitText();if(dirty)await store();toast('Préparation…');const o={app:'mes-cahiers',v:1,books:liste||actifs(),pages:{}},im=[],vus=new Set(),b64=async(id,g)=>JSON.stringify(id)+':'+JSON.stringify(await new Promise(k=>{const l=new FileReader();l.onload=()=>k(l.result);l.readAsDataURL(g)}));let manque=0;for(const b of o.books)for(const p of b.pages){const r=await getPage(p.id);if(r)o.pages[p.id]={u:r.u,d:chunks(r.items)};else manque++;if(p.bg){const g=await getImg(p.id);if(g)im.push(await b64(p.id,g))}const tx=await lget('txt:'+p.id);if(tx)(o.txt??={})[p.id]=tx;for(const i of r?.items||[])if(i.t==='i'&&!vus.has(i.id)){vus.add(i.id);const g=await getImg(i.id);if(g)im.push(await b64(i.id,g))}}
  const ids=new Set(o.books.flatMap(b=>b.pages.map(p=>p.id)));o.cartes=(await lesCartes()).filter(k=>tout||ids.has(k.p));
  /* Progression et cours personnels de Partiels L1 : même site, donc même stockage */
  if(window.SITE&&avecPartiels)try{const j=localStorage.getItem('partiels-l1');if(j)o.partiels={j:JSON.parse(j),p:JSON.parse(localStorage.getItem('partiels-l1-perso')||'[]')}}catch{}
  const d=new Date(),n=`${!tout&&o.books.length===1?o.books[0].name.replace(/[^\p{L}\p{N} _.-]/gu,'').trim()||'Cahier':'Mes cahiers'} ${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}.json`;try{await dl.save({filename:n,data:new Blob([JSON.stringify(o).slice(0,-1),',"img":{',im.flatMap((x,i)=>i?[',',x]:[x]).join(''),'}}'],{type:'application/json'})});if(tout){R.sauv=Date.now();saveR();rappel()}if(dlg.open)dlg.close();toast(manque&&cloudErr?'Fichier créé, mais des pages en ligne manquent':tout?'Sauvegarde faite':'Fichier prêt à importer sur l’autre appareil')}catch(e){toast(e?.code==='declined'?'Sauvegarde annulée':'La sauvegarde n’a pas marché')}}
async function restaurer(f){let n=0;try{const o=JSON.parse(await f.text());if(o.app!=='mes-cahiers'||!Array.isArray(o.books))throw 0;
    for(const[k,v]of Object.entries(o.img||{}))if(/^[\w]+$/.test(k)&&/^data:image\//.test(v)&&!await getImg(k))await putImg(k,await(await fetch(v)).blob());for(const[k,v]of Object.entries(o.txt||{}))if(typeof v==='string')await lset('txt:'+k,v);for(const k of o.cartes||[])if(/^\w+$/.test(k?.id)&&/^\w+$/.test(k.ch)&&!await lget('carte:'+k.id))await gardeCarte(k);
    for(const b of o.books){if(!b.id||!Array.isArray(b.pages)||!b.pages.length)continue;const l=books.get(b.id);for(const p of b.pages){if(p.bg&&/^data:image\//.test(o.img?.[p.id]||'')&&!await getImg(p.id))await putImg(p.id,await(await fetch(o.img[p.id])).blob());const r=o.pages[p.id];if(!r)continue;const a=await getPage(p.id);if(a&&a.u>=r.u&&!l?.del)continue;await lset('pg:'+p.id,{items:r.d.flatMap(x=>JSON.parse(x)).map(dec),u:r.u,dirty:true});pushPage(p.id)}
      const a2=l&&!l.del?l.pages.filter(p=>!b.pages.some(q=>q.id===p.id)):[];
      if(!l||l.del||b.u>l.u){const c={...b,sent:0,pages:[...b.pages,...a2]};if(l?.del||a2.length)c.u=Date.now();putBook(c,false);pushBook(c);if(book?.id===c.id)book=c}else{const m=b.pages.filter(p=>!l.pages.some(q=>q.id===p.id));if(m.length){l.pages.push(...m);putBook(l)}}n++}
    if(window.SITE&&o.partiels?.j&&typeof o.partiels.j==='object')try{localStorage.setItem('partiels-import',JSON.stringify(o.partiels));cadre.contentWindow?.postMessage({importe:1},location.origin)}catch{}
    dlg.close();if(book){toast(n+(n>1?' cahiers importés':' cahier importé'));pid&&(dirty=false);openPage(Math.min(pi,book.pages.length-1))}else{shelf();voir(vue);toast(n+(n>1?' cahiers importés':' cahier importé'))}}catch(e){toast(e?.code==='place'?'Plus assez de place sur cet appareil':'Ce fichier ne vient pas de Mes cahiers')}}
/* Choisir ce qui part vers un autre iPad ou un autre site */
function transferer(){const l=actifs(),pris=new Set(l.map(b=>b.id)),d=el('<div><h2>Transférer mes cours</h2><h3>Envoyer</h3><p style="margin-bottom:12px">Choisis les cahiers, puis envoie le fichier par AirDrop ou garde-le dans Fichiers.</p><div class="chips"></div><div class="row" style="margin-top:16px"><button class="b c" id="tEnv">Envoyer</button></div><h3>Recevoir</h3><p style="margin-bottom:12px">Sur l’autre appareil, ouvre Mes cahiers, reviens ici et choisis le fichier reçu. Rien n’est effacé : les cahiers s’ajoutent, et la version la plus récente est gardée.</p><div class="row"><button class="b" id="tRec">Choisir le fichier</button><input type="file" accept=".json,application/json" hidden></div></div>'),h=d.querySelector('.chips'),env=d.querySelector('#tEnv'),fi=d.querySelector('input');let part=true;
  const maj=()=>{const n=pris.size;env.disabled=!n||!dl;env.textContent=n===l.length&&n?'Envoyer tout':n>1?`Envoyer ${n} cahiers`:'Envoyer le cahier';h.querySelectorAll('[data-id]').forEach(b=>b.setAttribute('aria-pressed',pris.has(b.dataset.id)))};
  h.append(...l.map(b=>{const c=el(`<button class="chip"><i style="background:${pal(b)[1]}"></i><span></span></button>`);c.dataset.id=b.id;c.querySelector('span').textContent=b.name;c.onclick=()=>{pris.has(b.id)?pris.delete(b.id):pris.add(b.id);maj()};return c}));
  if(l.length>1){const a=el('<button class="chip">Tout ou rien</button>');a.onclick=()=>{pris.size?pris.clear():l.forEach(b=>pris.add(b.id));maj()};h.prepend(a)}
  if(window.SITE){const p=el('<button class="chip" aria-pressed="true">Ma progression Partiels L1</button>');p.onclick=()=>{part=!part;p.setAttribute('aria-pressed',part)};env.after(p)}
  env.onclick=()=>pris.size===l.length&&part?sauver():sauver(l.filter(b=>pris.has(b.id)),part);d.querySelector('#tRec').onclick=()=>fi.click();fi.onchange=()=>fi.files[0]&&restaurer(fi.files[0]);maj();show(d)}
function reglages(){const d=el('<div><h2>Réglages</h2></div>'),sec=t=>{const x=el('<div class="chips"></div>');d.append(el(`<h3>${t}</h3>`),x);return x},set=(k,v)=>{R[k]=v;saveR()};
  chipset(sec('Thème'),{sombre:'Sombre',noir:'Noir pur',clair:'Clair'},R.theme,v=>set('theme',v));
  couleurs(sec('Couleur de l’app'),R.acc,v=>set('acc',v),'Celle du cahier');
  const f=sec('Police des titres');chipset(f,Object.fromEntries(FONTS.map(x=>[x,x])),R.font,v=>set('font',v));f.querySelectorAll('button').forEach(b=>b.style.fontFamily=`"${b.dataset.v}"`);
  chipset(sec('Barre d’outils'),{bas:'En bas',haut:'En haut',gauche:'À gauche',droite:'À droite'},R.dock,v=>set('dock',v));
  const o=sec('Outils affichés');o.append(...Object.keys(T).filter(k=>!PLUS.includes(k)).map(k=>{const b=el(`<button class="chip" aria-pressed="${!R.hide.includes(k)}">${T[k].n}</button>`);b.onclick=()=>{const h=new Set(R.hide);if(h.has(k))h.delete(k);else if(h.size<Object.keys(T).length-1)h.add(k);if(h.has(tool))tool=Object.keys(T).find(x=>!h.has(x)&&T[x].w)||tool;set('hide',[...h]);b.setAttribute('aria-pressed',!h.has(k))};return b}));
  const ks=sec('Tes couleurs d’encre (touche pour changer)');ks.classList.add('row');R.inks.forEach((c,i)=>{if(c==='ink')return;const m=el(`<input type="color" aria-label="Encre ${i+1}">`);m.value=c;m.onchange=()=>{const n=[...R.inks];n[i]=m.value;set('inks',n)};ks.append(m)});const z0=el('<button class="chip">Remettre celles de base</button>');z0.onclick=()=>{set('inks',INKS0);reglages()};ks.append(z0);
  chipset(sec('Motif du papier'),{0:'Discret',1:'Normal',2:'Marqué'},R.motif,v=>set('motif',+v));
  const st={p:R.p,t:R.t,g:R.g},pp=paperPick(st,()=>ACC,()=>{Object.assign(R,st);saveR()});pp.querySelector('h3').textContent='Papier des nouveaux cahiers';d.append(pp);
  chipset(sec('Schémas et formes animés'),{1:'Bougent',0:'Figés'},+enVie(),v=>{set('vie',v==='1');if(book)redraw()});
  chipset(sec('Animation 3D de l’accueil'),{1:'Active',0:'Figée'},+(R.anim&&(R.animf||!REDUIT())),v=>{R.animf=v==='1';set('anim',v==='1');applyR();SCENE.go()});
  chipset(sec('Le doigt'),{1:'Écrit',0:'Déplace la page'},+finger,v=>{finger=v==='1';keep();options()});
  const sv=sec('Sauvegarde et transfert'),s1=el('<button class="chip">Sauvegarder tous mes cahiers</button>'),s2=el('<button class="chip">Importer un fichier</button>'),fi=el('<input type="file" accept=".json,application/json" hidden>');s1.disabled=!dl;s1.onclick=()=>sauver();s2.onclick=()=>fi.click();const s3=el('<button class="chip">Transférer des cahiers</button>');s3.onclick=transferer;sv.append(s3);fi.onchange=()=>fi.files[0]&&restaurer(fi.files[0]);sv.append(s1,s2,fi);
  const e=el('<div class="row foot"><button class="b" style="margin-right:auto">Tout remettre par défaut</button><button class="b c">OK</button></div>');e.firstChild.onclick=()=>{R={...R0};saveR();reglages()};e.lastChild.onclick=()=>dlg.close();show(d,e)}

/* ---------- Page ouverte ---------- */
let touche=false,book=null,pi=0,pid=null,items=[],past=[],future=[],dirty=false,saveT=0,pushT=0;
let z=1,ox=0,oy=0,W=0,H=0,act=null,sel=[],clip=null;
const stage=$('stage'),base=$('base'),live=$('live'),B=base.getContext('2d'),V=live.getContext('2d'),dpr=Math.min(2,window.devicePixelRatio||1);
const meta=()=>book.pages[pi];
function enter(b,n=0){book=b;$('lib').hidden=true;$('ed').hidden=false;voir(vue);setAcc(b.color);size();openPage(Math.min(b.at??n,b.pages.length-1))}
async function leave(){revi.on=false;suite=null;finDictee();commitText();await flush();unwatch?.();unwatch=null;book=pid=null;$('ed').hidden=true;$('lib').hidden=false;shelf();voir(vue)}
async function openPage(i){commitText();if(pid)await flush();pi=i;const id=pid=meta().id;book.at=i;items=[];past=[];future=[];pick([]);PH=meta().h||PH0;dark=isDark(meta().t,book.color);revi.vus.clear();options();fit();head2();hist();redraw();
  const r=await getPage(id);await fond(meta());await images(r?.items);if(id!==pid)return;if(r&&!dirty)items=r.items;if(revi.on)options();say(okTxt());redraw();watch();if(!cours.hidden)entete()}
function head2(){$('title').textContent=book.name;$('title').title=meta().nom||meta().ct||'';if(meta().nom||meta().ct)$('title').textContent=book.name+' · '+(meta().nom||meta().ct);$('num').textContent=`${pi+1} / ${book.pages.length}`;$('prev').disabled=!pi}
function hist(){$('undo').disabled=!past.length;$('redo').disabled=!future.length}
function grandir(n){if(meta().bg)return;const b=n.length?bb(n[n.length-1])[3]:0;if(b>PH-420&&PH<5200){PH=meta().h=Math.min(5200,Math.round(Math.max(PH,b)+900));requestAnimationFrame(()=>redraw())}}
function setItems(n,skip){if(!skip&&n.length>items.length)grandir(n);if(!skip){past.push(items);if(past.length>80)past.shift();future=[]}items=n;hist();dirty=touche=true;say('…');clearTimeout(saveT);saveT=setTimeout(store,350)}
async function store(){clearTimeout(saveT);if(!dirty||!pid)return;dirty=false;const id=pid,b=book;const w=lset('pg:'+id,{items,u:Date.now(),dirty:true});b.u=Date.now();await w;await lset('nb:'+b.id,{...b});if(pid===id&&!dirty)say(okTxt());clearTimeout(pushT);pushT=setTimeout(()=>send(id,b),1800)}
async function send(id,b){clearTimeout(pushT);await pushPage(id);if(pid===id&&!dirty)say(okTxt());pushBook(b)}
async function flush(){const id=pid,b=book;if(!id)return;const d=dirty;if(touche||!mem.has('min:'+id))miniature();if(d)await store();const r=await lget('pg:'+id);if(r?.dirty)send(id,b)}
document.addEventListener('visibilitychange',()=>{if(document.hidden){commitText();flush()}});addEventListener('pagehide',()=>store());
function undo(){if(!past.length)return;future.push(items);const p=past.pop();pick([]);setItems(p,1);redraw()}
function redo(){if(!future.length)return;past.push(items);const p=future.pop();pick([]);setItems(p,1);redraw()}
$('undo').onclick=undo;$('redo').onclick=redo;$('back').onclick=leave;$('title').onclick=()=>edit(book);
$('prev').onclick=()=>openPage(pi-1);$('next').onclick=()=>pi<book.pages.length-1?openPage(pi+1):addPage();
function addPage(){const m=meta();book.pages.splice(pi+1,0,(m.bg?{id:uid(),p:book.p,t:book.t,g:book.g}:{id:uid(),p:m.p,t:m.t,g:m.g}));putBook(book);openPage(pi+1);toast('Nouvelle page ajoutée')}
let toT;function toast(t){$('toast').textContent=t;$('toast').hidden=false;clearTimeout(toT);toT=setTimeout(()=>$('toast').hidden=true,1800)}

function size(){const r=stage.getBoundingClientRect();if(!r.width)return;W=r.width;H=r.height;for(const c of[base,live,calque]){c.width=W*dpr;c.height=H*dpr}}
function fit(){z=Math.min(W/PW,1.1);ox=(W-PW*z)/2;oy=padT()}
const padT=()=>$('top').offsetTop+(R.dock==='haut'?194:60),padB=()=>R.dock==='haut'?30:150;
function clamp(){z=Math.max(Math.min(.25,W/PW),Math.min(6,z));const w=PW*z,h=PH*z;ox=w<W?(W-w)/2:Math.min(60,Math.max(W-w-60,ox));oy=Math.min(padT(),Math.max(Math.min(padT(),H-h-padB()),oy))}
new ResizeObserver(()=>{if(!book)return;const c=z*PW/W,o=oy/z;size();if(!act)z=c*W/PW;oy=o*z;clamp();redraw();if(ta)placeText()}).observe(stage);
function view(c){c.setTransform(dpr*z,0,0,dpr*z,dpr*ox,dpr*oy)}
function redraw(hide){base.style.transform=live.style.transform='';B.setTransform(1,0,0,1,0,0);B.clearRect(0,0,base.width,base.height);if(!book)return;$('ed').style.setProperty('--sf',mixc(surf(meta().t,book.color),dark?'#000000':'#9a9ab0',.28));view(B);
  B.save();B.beginPath();B.rect(0,0,PW,PH);B.clip();paper(B,meta().p,meta().t,book.color,meta().g);dessineFond(B,meta());const x0=-ox/z,y0=-oy/z,x1=x0+W/z,y1=y0+H/z,hs=hide&&new Set(hide);
  for(const it of dessous(items)){if(hs?.has(it)||ta?.old===it||estVivant(it))continue;const b=bb(it);if(b[2]<x0||b[0]>x1||b[3]<y0||b[1]>y1)continue;draw(B,it)}B.restore();over();placeRegle();vus0=null;reveille()}
function clr(){V.setTransform(1,0,0,1,0,0);V.clearRect(0,0,live.width,live.height);live.style.mixBlendMode=act?.it?.k==='fluo'&&!dark?'multiply':'';view(V)}
function over(){clr();const a=act;
  if(a?.it){V.save();V.beginPath();V.rect(0,0,PW,PH);V.clip();draw(V,a.it);V.restore()}
  if(a?.loop){V.beginPath();a.loop.forEach(([x,y],i)=>i?V.lineTo(x,y):V.moveTo(x,y));V.setLineDash([8/z,6/z]);V.lineWidth=2/z;V.strokeStyle=ACC;V.stroke();V.setLineDash([])}
  if(a?.m==='gomme'){V.beginPath();V.arc(a.x,a.y,T.gomme.w/2,0,7);V.fillStyle='#ffffff99';V.fill();V.lineWidth=2/z;V.strokeStyle='#33248a';V.stroke()}
  let s=sel;if(a?.tmp){s=a.tmp;s.forEach(i=>estVivant(i)||draw(V,i))}
  if(s.length){const b=union(s),p=8/z;V.setLineDash([7/z,5/z]);V.lineWidth=2/z;V.strokeStyle=ACC;V.strokeRect(b[0]-p,b[1]-p,b[2]-b[0]+2*p,b[3]-b[1]+2*p);V.setLineDash([]);V.beginPath();V.arc(b[2]+p,b[3]+p,11/z,0,7);V.fillStyle=ACC;V.fill();V.lineWidth=3/z;V.strokeStyle='#fff';V.stroke();
    placeSel(b)}else if(zone&&!a){const b=zone;V.setLineDash([7/z,5/z]);V.lineWidth=2/z;V.strokeStyle=ACC;V.strokeRect(b[0],b[1],b[2]-b[0],b[3]-b[1]);V.setLineDash([]);placeSel(b,true)}else $('sel').hidden=true}
function placeSel(b,zn){const n=$('sel');n.classList.toggle('zone',!!zn);n.hidden=!!act;const l=n.offsetWidth/2+6;n.style.left=Math.max(Math.min(l,W/2),Math.min(W-l,ox+(b[0]+b[2])/2*z))+'px';const t=oy+b[1]*z-62;n.style.top=Math.max(6,t<6?Math.min(H-54,oy+b[3]*z+26):t)+'px'}
let raf=0;const tick=f=>{if(!raf)raf=requestAnimationFrame(()=>{raf=0;(f||over)()})};
function pick(a){sel=a;zone=null;boucle=null}
$('sel').onclick=e=>{const a=e.target.dataset.a;if(!a)return;if(a==='anime')return mouvement();if(a==='carte')return carte();if(a==='cache')return cacher();const s=new Set(sel);
  if(a==='copy'){clip=sel;toast('Copié. Colle avec le lasso, sur n’importe quelle page');options();return}
  if(a==='del'){setItems(items.filter(i=>!s.has(i)));pick([])}
  if(a==='dup')paste(sel);
  if(a==='color'){const m=new Map(sel.map(i=>[i,{...i,c:T[lastInk].c}]));setItems(items.map(i=>m.get(i)||i));pick([...m.values()])}
  redraw()};
function paste(a){const n=a.map(i=>({...move(i,0,0,1,1,40,40),i:uid()}));setItems([...items,...n]);pick(n);redraw()}

/* ---------- Gomme, lasso, reconnaissance ---------- */
const segD=(px,py,x,y,X,Y)=>{const dx=X-x,dy=Y-y,l=dx*dx+dy*dy,t=l?Math.max(0,Math.min(1,((px-x)*dx+(py-y)*dy)/l)):0;return Math.hypot(px-x-t*dx,py-y-t*dy)};
function hit(it,x,y,r){const b=bb(it);if(x<b[0]-r||x>b[2]+r||y<b[1]-r||y>b[3]+r)return false;if(it.t!=='s'&&it.t!=='f')return true;const R=r+it.w/2;
  if(it.t==='s'){const p=it.p;if(p.length<=3)return Math.hypot(p[0]-x,p[1]-y)<R;for(let i=3;i<p.length;i+=3)if(segD(x,y,p[i-3],p[i-2],p[i],p[i+1])<R)return true;return false}
  return lines(it).some(l=>l.some((q,i)=>i&&segD(x,y,...l[i-1],...q)<R))}
function erase(x,y){const r=T.gomme.w/2;let ch=false;const out=[];for(const it of items){if(it.t==='i'||it.t==='a'||(T.gomme.fs&&it.k!=='fluo')||!hit(it,x,y,r)){out.push(it);continue}ch=true;if(!exact||it.t!=='s'||it.p.length<=3)continue;
    const p=it.p,step=Math.max(2,r/3),R=r+it.w/4;let cur=[];const end=()=>{if(cur.length>3)out.push({...it,i:uid(),p:cur});cur=[]};
    const put=(a,b,c)=>{if(Math.hypot(a-x,b-y)<R)end();else cur.push(a,b,c)};put(p[0],p[1],p[2]);
    for(let i=3;i<p.length;i+=3){const d=Math.hypot(p[i]-p[i-3],p[i+1]-p[i-2]),near=segD(x,y,p[i-3],p[i-2],p[i],p[i+1])<R,n=near?Math.ceil(d/step)||1:1;for(let j=1;j<=n;j++){const t=j/n;put(p[i-3]+(p[i]-p[i-3])*t,p[i-2]+(p[i+1]-p[i-2])*t,p[i-1]+(p[i+2]-p[i-1])*t)}}end()}
  if(ch){items=out;act.ch=true}return ch}
const inside=(x,y,l)=>{let c=false;for(let i=0,j=l.length-1;i<l.length;j=i++){const[a,b]=l[i],[d,e]=l[j];if(b>y!==e>y&&x<(d-a)*(y-b)/(e-b)+a)c=!c}return c};
function caught(l){return items.filter(it=>{if(it.t==='s'){let n=0;for(let i=0;i<it.p.length;i+=3)n+=inside(it.p[i],it.p[i+1],l);return n>it.p.length/3*.6}const b=bb(it);return inside((b[0]+b[2])/2,(b[1]+b[3])/2,l)})}
function rdp(a,e){if(a.length<3)return a;let m=0,k=0;for(let i=1;i<a.length-1;i++){const d=segD(...a[i],...a[0],...a[a.length-1]);if(d>m){m=d;k=i}}return m<e?[a[0],a[a.length-1]]:[...rdp(a.slice(0,k+1),e).slice(0,-1),...rdp(a.slice(k),e)]}
function tidy(it){const q=[];let len=0;for(let i=0;i<it.p.length;i+=3){q.push([it.p[i],it.p[i+1]]);if(i)len+=Math.hypot(it.p[i]-it.p[i-3],it.p[i+1]-it.p[i-2])}
  if(len<60)return null;const a=q[0],b=q[q.length-1],gap=Math.hypot(a[0]-b[0],a[1]-b[1]),line=l=>({...it,p:l.flatMap(([x,y])=>[x,y,.5,x,y,.5])});
  if(gap/len>.93)return line([a,b]);if(gap>len*.2)return null;
  const xs=q.map(p=>p[0]),ys=q.map(p=>p[1]),x=Math.min(...xs),y=Math.min(...ys),X=Math.max(...xs),Y=Math.max(...ys),far=q.reduce((m,p,i)=>Math.hypot(p[0]-a[0],p[1]-a[1])>m[0]?[Math.hypot(p[0]-a[0],p[1]-a[1]),i]:m,[0,0])[1],e=Math.hypot(X-x,Y-y)*.075;
  let c=[...rdp(q.slice(0,far+1),e).slice(0,-1),...rdp(q.slice(far),e).slice(0,-1)];
  c=c.filter((p,i)=>{const u=c[(i+c.length-1)%c.length],v=c[(i+1)%c.length];return segD(...p,...u,...v)>e*.9});
  if(c.length===3)return line([...c,c[0]]);
  if(c.length===4){const box=[[x,y],[X,y],[X,Y],[x,Y]],d=Math.hypot(X-x,Y-y)*.16;if(box.every(k=>c.some(p=>Math.hypot(p[0]-k[0],p[1]-k[1])<d)))c=box;return line([...c,c[0]])}
  return{...it,p:arc((x+X)/2,(y+Y)/2,(X-x)/2,(Y-y)/2).flatMap(([a,b])=>[a,b,.5])}}

/* ---------- Texte ---------- */
let ta=null;
function placeText(){const o=ta.o,e=ta.e;Object.assign(e.style,{left:ox+o.x*z+'px',top:oy+o.y*z+'px',width:o.W*z+4+'px',fontSize:o.s*z+'px',color:col(o.c),textAlign:o.a?'center':'left'});e.style.height='0';e.style.height=e.scrollHeight+'px'}
function openText(x,y,old,larg){const o=old?{...old}:{t:'t',i:uid(),x,y:y-T.texte.w*.65,W:larg||Math.max(160,Math.min(760,PW-x-40)),s:T.texte.w,c:T.texte.c,v:''};const e=el('<textarea id="ta" aria-label="Texte" autocapitalize="sentences"></textarea>');e.value=o.v;ta={e,o,old};stage.append(e);redraw();placeText();e.focus();
  e.oninput=()=>{o.v=e.value;placeText()};e.onpointerdown=ev=>ev.stopPropagation();e.ontouchstart=ev=>ev.stopPropagation();e.onblur=()=>setTimeout(()=>ta?.e===e&&!document.activeElement?.closest?.('#dock')&&commitText(),150)}
function commitText(){if(!ta)return;const{e,o,old}=ta;ta=null;e.remove();if(old?old.v!==o.v||old.c!==o.c||old.s!==o.s:o.v.trim())setItems(o.v.trim()?old?items.map(i=>i===old?o:i):[...items,o]:items.filter(i=>i!==old));redraw()}

/* ---------- Doigt, Pencil, souris ---------- */
const pts=new Map();let gest=null,lastInk='plume',hold=0;
const at=e=>{const r=stage.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]},pg=([x,y])=>[(x-ox)/z,(y-oy)/z];
for(const n of['touchstart','touchmove'])stage.addEventListener(n,e=>{if(!e.target.closest('#ta,#sel,#regle button'))e.preventDefault()},{passive:false});
stage.addEventListener('contextmenu',e=>e.preventDefault());
stage.onpointerdown=e=>{if(e.target.closest('#sel,#ta,#regle button'))return;e.preventDefault();const p=at(e);
  if(revi.on&&toucheCache(...pg(p)))return;
  if(e.pointerType==='pen'&&!penSeen){penSeen=true;finger=false;keep();options();toast('Pencil détecté : le doigt sert à déplacer la page')}
  if(e.pointerType==='touch'){if(act?.pen)return;pts.set(e.pointerId,p);if(pts.size===2){cancel();startGest();return}if(pts.size>2)return;if((revi.on||!finger)&&!(tool==='lasso'&&sel.length&&onSel(pg(p)))&&tool!=='texte'){startGest();return}}
  else if(e.pointerType==='pen'){pts.clear();endGest()}
  if(act)return;if(e.button>1)return;try{stage.setPointerCapture(e.pointerId)}catch{}
  if(ta){commitText();return}
  if(revi.on)return;
  begin(e,p)};
function onSel([x,y]){const b=union(sel),p=16/z;return Math.hypot(x-b[2]-8/z,y-b[3]-8/z)<26/z?'scale':x>b[0]-p&&x<b[2]+p&&y>b[1]-p&&y<b[3]+p?'move':null}
function begin(e,p){const[x,y]=pg(p),t=T[tool];act={id:e.pointerId,m:tool,pen:e.pointerType==='pen',x,y,x0:x,y0:y,s0:p,t:e.timeStamp};
  if(tool==='lasso'){const h=sel.length&&onSel([x,y]);if(h){act.m=h;act.box=union(sel);act.tmp=sel;redraw(sel);return}pick([]);act.loop=[[x,y]];over()}
  else if(tool==='gomme'){act.before=items;if(erase(x,y))redraw();else over()}
  else if(tool==='texte'){}
  else if(tool==='cache'){act.ca=1;act.lg=ligneSous(x,y);act.it={t:'m',i:uid(),x,y,X:x,Y:y};etendCache(x,y);over()}
  else if(tool==='forme'){act.it={t:'f',i:uid(),k:t.k,x,y,X:x,Y:y,c:t.c,w:t.w,f:t.fill?1:0,d:t.dash?1:0};over()}
  else{act.pr=act.pen?e.pressure:.45;act.it={t:'s',i:uid(),k:tool,c:t.c,w:t.w,p:[x,y,act.pr]};if(t.ang!=null)act.it.g=t.ang;act.rg=bord(x,y,t.w);if(!act.rg&&tool==='fluo'&&R.droit){act.dr=1;act.lg=ligneSous(x,y)}over()}}
stage.onpointermove=e=>{const p=at(e);if(e.pointerType==='touch'&&pts.has(e.pointerId)){pts.set(e.pointerId,p);if(gest){moveGest();return}}
  if(!act||e.pointerId!==act.id)return;
  if(act.m==='texte')return;
  if(act.it?.t==='s'){if(act.fixed)return;if(act.rg||act.dr){tracer(e);tick();return}const ev=e.getCoalescedEvents?.()||[];for(const q of ev.length?ev:[e]){const[x,y]=pg(at(q)),a=act,d=Math.hypot(x-a.x,y-a.y);if(d<1.2/z)continue;const dt=Math.max(1,q.timeStamp-a.t);a.t=q.timeStamp;const pr=a.pen&&q.pressure?q.pressure:Math.max(.15,Math.min(.8,.8-d*z/dt*.28));a.pr+=(pr-a.pr)*(a.pen?.5:.2);a.x+=(x-a.x)*.75;a.y+=(y-a.y)*.75;a.it.p.push(a.x,a.y,a.pr);
      if(!a.hp||Math.hypot(p[0]-a.hp[0],p[1]-a.hp[1])>5){a.hp=p;clearTimeout(hold);hold=setTimeout(()=>{if(act!==a||a.m==='fluo'&&0)return;const n=tidy(a.it);if(n){a.it=n;a.fixed=true;over()}},600)}}
    tick();return}
  const[x,y]=pg(p);
  if(act.ca){etendCache(x,y);tick();return}
  if(act.it){let X=x,Y=y;const o=act.it,dx=x-o.x,dy=y-o.y;if(/ligne|fleche/.test(o.k)){const l=Math.hypot(dx,dy),a=Math.atan2(dy,dx),s=Math.round(a/(Math.PI/4))*Math.PI/4;if(Math.abs(a-s)<.05){X=o.x+l*Math.cos(s);Y=o.y+l*Math.sin(s)}}else if(e.shiftKey||Math.abs(Math.abs(dx)-Math.abs(dy))<9/z){const m=Math.max(Math.abs(dx),Math.abs(dy));X=o.x+m*Math.sign(dx||1);Y=o.y+m*Math.sign(dy||1)}act.it={...o,X,Y};tick()}
  else if(act.loop){act.loop.push([x,y]);tick()}
  else if(act.m==='gomme'){const n=Math.ceil(Math.hypot(x-act.x,y-act.y)/(T.gomme.w/3))||1,a=act.x,b=act.y;let c=false;for(let i=1;i<=n;i++)c=erase(a+(x-a)*i/n,b+(y-b)*i/n)||c;act.x=x;act.y=y;if(c)act.re=true;tick(()=>{if(act?.re){act.re=false;redraw()}else over()})}
  else if(act.tmp){const b=act.box;if(act.m==='move')act.tmp=sel.map(i=>move(i,0,0,1,1,x-act.x0,y-act.y0));else{const w=b[2]-b[0]||1,h=b[3]-b[1]||1;let sx=Math.max(.05,(x-b[0])/w),sy=Math.max(.05,(y-b[1])/h);if(!(sel.length===1&&sel[0].t==='f'))sx=sy=Math.max(.08,(sx*w*w+sy*h*h)/(w*w+h*h));act.tmp=sel.map(i=>move(i,b[0],b[1],sx,sy,0,0))}tick()}};
stage.onpointerup=e=>{if(e.pointerType==='touch'){pts.delete(e.pointerId);if(gest){if(pts.size)startGest(1);else endGest(1);return}}if(!act||e.pointerId!==act.id)return;clearTimeout(hold);const a=act;act=null;if(a.rg)placeRegle();
  if(a.m==='texte'){const h=[...items].reverse().find(i=>i.t==='t'&&hit(i,a.x,a.y,4));openText(a.x,a.y,h);return}
  if(a.it){if((a.it.t==='f'||a.it.t==='m')&&Math.hypot(a.it.X-a.it.x,a.it.Y-a.it.y)<6/z){over();return}const p=a.it.p;if(p&&!a.fixed&&!a.rg&&!a.dr&&p.length>3){const[x,y]=pg(at(e));p.push(x,y,a.pr)}boxes.delete(a.it);setItems([...items,a.it]);if(dark&&a.it.k==='fluo'){redraw();return}B.save();view(B);B.beginPath();B.rect(0,0,PW,PH);B.clip();draw(B,a.it);B.restore();over()}
  else if(a.loop){let s=a.loop.length>6?caught(a.loop):[];if(!s.length&&Math.hypot(a.loop.at(-1)[0]-a.x0,a.loop.at(-1)[1]-a.y0)<12/z){const h=[...items].reverse().find(i=>hit(i,a.x0,a.y0,10/z));if(h)s=[h]}pick(s);if(a.loop.length>6&&meta().bg){const u=a.loop.map(p=>p[0]),v=a.loop.map(p=>p[1]),b=[Math.max(0,Math.min(...u)),Math.max(0,Math.min(...v)),Math.min(PW,Math.max(...u)),Math.min(PH,Math.max(...v))];if(b[2]-b[0]>20/z&&b[3]-b[1]>14/z){boucle=b;if(!s.length)zone=b}}over()}
  else if(a.m==='gomme'){if(a.ch){const n=items;items=a.before;setItems(n)}redraw()}
  else if(a.tmp){if(a.tmp!==sel){const m=new Map(sel.map((i,n)=>[i,a.tmp[n]]));setItems(items.map(i=>m.get(i)||i));pick(a.tmp)}redraw()}};
function cancel(){clearTimeout(hold);if(!act)return;const a=act;act=null;if(a.before){items=a.before}redraw()}
stage.onpointercancel=e=>{pts.delete(e.pointerId);if(gest&&!pts.size)endGest();if(act?.id===e.pointerId)cancel()};
function mid(){const a=[...pts.values()],n=a.length;const c=[a.reduce((s,p)=>s+p[0],0)/n,a.reduce((s,p)=>s+p[1],0)/n];return{c,d:n>1?Math.hypot(a[0][0]-a[1][0],a[0][1]-a[1][1]):0}}
function startGest(cont){const m=mid();gest={...m,z,ox,oy,t:cont?gest?.t:performance.now(),n:Math.max(pts.size,cont?gest?.n||0:0),mv:cont?gest?.mv:0,bz:cont?gest?.bz:z,bx:cont?gest?.bx:ox,by:cont?gest?.by:oy};$('sel').hidden=true}
function moveGest(){const m=mid(),g=gest,k=g.d&&m.d?m.d/g.d:1;g.mv=Math.max(g.mv||0,Math.hypot(m.c[0]-g.c[0],m.c[1]-g.c[1]),Math.abs(m.d-g.d));z=Math.max(.2,Math.min(6,g.z*k));const r=z/g.z;ox=m.c[0]-(g.c[0]-g.ox)*r;oy=m.c[1]-(g.c[1]-g.oy)*r;slide(g.bz,g.bx,g.by)}
function slide(bz,bx,by){const s=z/bz;base.style.transform=live.style.transform=`translate(${ox-bx*s}px,${oy-by*s}px) scale(${s})`;placeRegle();if(ta)placeText()}
function endGest(up){if(!gest)return;const g=gest;gest=null;clamp();redraw();if(ta)placeText();if(up&&g.n===2&&g.mv<9&&performance.now()-g.t<300){undo();toast('Annulé')}}
let wt;stage.addEventListener('wheel',e=>{e.preventDefault();if(act)return;const[x,y]=at(e);if(e.ctrlKey||e.metaKey){const k=Math.exp(-e.deltaY*.008),n=Math.max(.2,Math.min(6,z*k));ox=x-(x-ox)*n/z;oy=y-(y-oy)*n/z;z=n}else{ox-=e.deltaX;oy-=e.deltaY}clamp();tick(redraw)},{passive:false});
addEventListener('keydown',e=>{if(!book||dlg.open||e.target.matches('input,textarea'))return;const k=e.key.toLowerCase();if((e.metaKey||e.ctrlKey)&&k==='z'){e.preventDefault();e.shiftKey?redo():undo()}else if((e.metaKey||e.ctrlKey)&&k==='c'&&sel.length)clip=sel;else if((e.metaKey||e.ctrlKey)&&k==='v'&&clip){setTool('lasso');paste(clip)}else if((k==='delete'||k==='backspace')&&sel.length)$('sel').querySelector('[data-a=del]').click()});

/* Sur papier sombre, le surligneur passe sous l'encre */
const dessous=l=>{const f=dark&&l.some(i=>i.k==='fluo'),m=l.some(i=>i.t==='m');if(!f&&!m)return l;const r=i=>i.t==='m'?2:f&&i.k==='fluo'?0:1;return[...l].sort((a,b)=>r(a)-r(b))};
/* ---------- Règle ---------- */
const LR=20*10*MM,rg={on:false,x:PW/2,y:700,a:0},regle=$('regle'),demiR=()=>42/z;
{let s='';for(let i=0;i<=200;i++){const x=(i*MM).toFixed(2),h=i%10?i%5?11:17:24;s+=`M${x} 0v${h}`;}
 regle.innerHTML=`<svg viewBox="0 0 ${LR} 60" width="${LR}" height="60" class="gr1"><path d="${s}"/>${Array.from({length:21},(_,i)=>`<text x="${Math.min(LR-16,Math.max(12,i*10*MM))}" y="46">${i}</text>`).join('')}</svg><svg viewBox="0 0 ${LR} 60" width="${LR}" height="60" class="gr2"><path d="${s}"/></svg><span id="rAng"></span><button id="rTour" aria-label="Tourner la règle"><svg class="i"><path d="M19 12a7 7 0 11-2-5M19 3v5h-5"/></svg></button><button id="rX" aria-label="Ranger la règle"><svg class="i"><path d="M6 6l12 12M18 6L6 18"/></svg></button>`}
function placeRegle(){regle.hidden=!rg.on||!book;if(regle.hidden)return;const w=LR*z;regle.style.width=w+'px';regle.style.transform=`translate(${ox+rg.x*z-w/2}px,${oy+rg.y*z-42}px) rotate(${rg.a}deg)`;regle.style.setProperty('--ra',rg.a);for(const g of regle.querySelectorAll('svg:not(.i)'))g.style.transform=`scale(${z},${Math.min(1,z*1.15)})`;if(!act)$('rAng').textContent=Math.round(((-rg.a%180)+180)%180)+'°'}
function basculeRegle(){rg.on=!rg.on;if(rg.on){rg.x=Math.max(100,Math.min(PW-100,(W/2-ox)/z));rg.y=(H*.45-oy)/z;rg.a=0;toast('Écris le long du bord. Deux doigts pour la tourner')}placeRegle();options()}
const cale=a=>{const r=Math.round(a/15)*15;return Math.abs(a-r)<2.5?r:a};
{const P=new Map();let d=null;const deb=()=>{const v=[...P.values()];d={c:v.length>1?[(v[0][0]+v[1][0])/2,(v[0][1]+v[1][1])/2]:v[0],an:v.length>1?Math.atan2(v[1][1]-v[0][1],v[1][0]-v[0][0]):0,...rg}};
 regle.addEventListener('pointerdown',e=>{if(e.target.closest('#rX')){e.stopPropagation();return}if(e.pointerType==='pen'&&!e.target.closest('button'))return;e.stopPropagation();e.preventDefault();regle.setPointerCapture(e.pointerId);if(e.target.closest('#rTour')){P.clear();P.set(e.pointerId,at(e));d={tour:1};return}if(d?.tour)return;P.set(e.pointerId,at(e));deb()});
 regle.addEventListener('pointermove',e=>{if(!P.has(e.pointerId))return;e.stopPropagation();P.set(e.pointerId,at(e));const v=[...P.values()];
   if(d.tour){const[x,y]=pg(v[0]);rg.a=cale(Math.atan2(y-rg.y,x-rg.x)*180/Math.PI)}else{const c=v.length>1?[(v[0][0]+v[1][0])/2,(v[0][1]+v[1][1])/2]:v[0];let x=d.x,y=d.y;if(v.length>1){const t=Math.atan2(v[1][1]-v[0][1],v[1][0]-v[0][0])-d.an;rg.a=cale(d.a+t*180/Math.PI);const[u,w]=pg(d.c),r=(rg.a-d.a)*Math.PI/180;x=u+(d.x-u)*Math.cos(r)-(d.y-w)*Math.sin(r);y=w+(d.x-u)*Math.sin(r)+(d.y-w)*Math.cos(r)}rg.x=x+(c[0]-d.c[0])/z;rg.y=y+(c[1]-d.c[1])/z}placeRegle()});
 const fin=e=>{if(!P.delete(e.pointerId))return;e.stopPropagation();if(P.size&&!d.tour)deb();else d=null};regle.addEventListener('pointerup',fin);regle.addEventListener('pointercancel',fin);
 $('rX').onclick=basculeRegle}
/* Un trait qui commence près d'un bord suit ce bord */
function bord(x,y,w){if(!rg.on)return null;const a=rg.a*Math.PI/180,c=Math.cos(a),s=Math.sin(a),u=(x-rg.x)*c+(y-rg.y)*s,v=(y-rg.y)*c-(x-rg.x)*s,h=demiR();if(Math.abs(u)>LR/2+30/z||Math.abs(v)>h+34/z)return null;const g=v<0?-1:1,V=g*(h+w/2),k=t=>Math.max(-LR/2,Math.min(LR/2,t));return(X,Y)=>{const t=k((X-rg.x)*c+(Y-rg.y)*s);return[rg.x+t*c-V*s,rg.y+t*s+V*c]}}
const droite=(a,b,p)=>{const n=Math.max(2,Math.min(160,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/12))),o=[];for(let i=0;i<=n;i++)o.push(a[0]+(b[0]-a[0])*i/n,a[1]+(b[1]-a[1])*i/n,p);return o};

/* ---------- Surligneur droit : cherche la ligne d'écriture sous le stylet (PDF, texte ou écriture à la main) ---------- */
const loupe=document.createElement('canvas').getContext('2d',{willReadFrequently:true});
function ligneSous(x,y){const w=340,h=130,x0=Math.max(0,x-80),y0=y-h,c=loupe,m=meta();c.canvas.width=w;c.canvas.height=h;c.save();c.scale(.5,.5);c.translate(-x0,-y0);c.fillStyle=surf(m.t,book.color);c.fillRect(x0,y0,w*2,h*2);dessineFond(c,m);
  for(const it of items){if(it.k==='fluo'||it.t==='i'||it.t==='m'||it.t==='a')continue;const b=bb(it);if(b[2]<x0||b[0]>x0+w*2||b[3]<y0||b[1]>y0+h*2)continue;draw(c,it)}c.restore();
  const D=c.getImageData(0,0,w,h).data,L=new Uint8Array(w*h),hist=new Array(17).fill(0);for(let i=0;i<L.length;i++){L[i]=(D[i*4]*3+D[i*4+1]*6+D[i*4+2])/10;hist[L[i]>>4]++}const f=hist.indexOf(Math.max(...hist))*16+8,n=[];for(let r=0;r<h;r++){let k=0;for(let i=0;i<w;i++)if(Math.abs(L[r*w+i]-f)>62)k++;n.push(k)}
  const s=[...n].sort((a,b)=>a-b)[h/10|0]+2,z=[];let d=-1,last=-9;for(let r=0;r<=h;r++){if(r<h&&n[r]>s){if(d<0)d=r;last=r}else if(d>=0&&(r-last>2||r===h)){z.push([d,last]);d=-1}}
  const mil=h/2,q=z.filter(([a,b])=>b-a>4&&b-a<62&&a>0&&b<h-1).map(([a,b])=>[a,b,mil<a?a-mil:mil>b?mil-b:0]).sort((a,b)=>a[2]-b[2])[0];return q&&q[2]<=12?{y:y0+(q[0]+q[1]+1),h:(q[1]-q[0]+1)*2}:null}
/* Trait guidé par la règle ou par la ligne */
function tracer(e){const a=act,[x,y]=pg(at(e));if(a.pen&&e.pressure)a.pr+=(e.pressure-a.pr)*.2;let p,q,w=a.it.w;
  if(a.rg){p=a.rg(a.x0,a.y0);q=a.rg(x,y);$('rAng').textContent=(Math.hypot(q[0]-p[0],q[1]-p[1])/MM/10).toFixed(1).replace('.',',')+' cm'}
  else{const dx=x-a.x0,dy=y-a.y0,l=a.lg;p=[a.x0,a.y0];q=[x,y];w=T.fluo.w;if(l&&Math.abs(dy)<Math.abs(dx)*.45+l.h*.9){p[1]=q[1]=l.y;w=Math.max(16,l.h*1.14)}else if(Math.abs(dy)<Math.abs(dx)*.25+8/z)q[1]=p[1];else if(Math.abs(dx)<Math.abs(dy)*.12)q[0]=p[0]}
  a.it={...a.it,w,p:droite(p,q,a.pr)}}

/* ---------- Schémas vivants : un seul élément { t:'a', k:nom, x,y,X,Y } dessiné à l'instant t dans une boîte 700 × 500 ---------- */
let TV=null;
const SYMB='H He Li Be B C N O F Ne Na Mg Al Si P S Cl Ar K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr'.split(' ');
const couches=Z=>Z<=2?[Z]:Z<=10?[2,Z-2]:Z<=18?[2,8,Z-10]:Z<=20?[2,8,8,Z-18]:Z===24?[2,8,13,1]:Z===29?[2,8,18,1]:Z<=30?[2,8,Z-12,2]:[2,8,18,Z-28];
const ANIM=(()=>{let c,W=4,ACx;const P2=Math.PI*2,sin=Math.sin,cos=Math.cos,q=v=>v==='ac'?ACx:col(v||'ink'),fond=()=>dark?'#101016':'#ffffff';
 const li=(p,k,w=1,d,al=1)=>{c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=q(k);c.lineWidth=W*w;c.globalAlpha=al;c.setLineDash(d?[W*2.5,W*2.5]:[]);c.stroke();c.setLineDash([]);c.globalAlpha=1};
 const l=(x,y,X,Y,k,w,d,al)=>li([[x,y],[X,Y]],k,w,d,al),aire=(p,k,al=.22)=>{c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.fillStyle=q(k);c.globalAlpha=al;c.fill();c.globalAlpha=1};
 const rd=(x,y,r,k,w=1,d,al=1)=>{c.beginPath();c.arc(x,y,Math.max(0,r),0,P2);c.strokeStyle=q(k);c.lineWidth=W*w;c.globalAlpha=al;c.setLineDash(d?[W*2.5,W*2.5]:[]);c.stroke();c.setLineDash([]);c.globalAlpha=1};
 const pt=(x,y,r,k,al=1)=>{c.beginPath();c.arc(x,y,Math.max(0,r),0,P2);c.fillStyle=q(k);c.globalAlpha=al;c.fill();c.globalAlpha=1};
 const bille=(x,y,r,k,s,ts)=>{pt(x,y,r,k);pt(x-r*.32,y-r*.34,r*.26,'#ffffff',.35);if(s)tx(s,x,y,ts||r*.95,lum(q(k))>.45?'#14121f':'#ffffff',1,'center',700)};
 const tx=(s,x,y,t=26,k,al=1,a='center',g=500)=>{c.font=`${g} ${t}px Figtree,sans-serif`;c.textAlign=a;c.textBaseline='middle';c.fillStyle=/^#/.test(k||'')&&(k==='#ffffff'||k==='#14121f')?k:q(k);c.globalAlpha=al;c.fillText(s,x,y);c.globalAlpha=1};
 const fl=(x,y,X,Y,k,w=1)=>{const d=Math.hypot(X-x,Y-y);if(d<6)return;l(x,y,X,Y,k,w);const a=Math.atan2(Y-y,X-x),h=Math.min(22,d*.45);li([[X-h*cos(a-.5),Y-h*sin(a-.5)],[X,Y],[X-h*cos(a+.5),Y-h*sin(a+.5)]],k,w)};
 const bo=(x,y,w,h,k,al=.22,r=10)=>{c.beginPath();c.roundRect?c.roundRect(x,y,w,h,r):c.rect(x,y,w,h);c.fillStyle=c.strokeStyle=q(k);c.globalAlpha=al;c.fill();c.globalAlpha=1;c.lineWidth=W;c.stroke()};
 const cb=(f,a,b,k,w,n=70,d)=>li(Array.from({length:n+1},(_,i)=>f(a+(b-a)*i/n)),k,w,d);
 const el2=(x,y,a,b,rot,k,w,al)=>{c.beginPath();c.ellipse(x,y,a,b,rot,0,P2);c.strokeStyle=q(k);c.lineWidth=W*(w||1);c.globalAlpha=al??1;c.stroke();c.globalAlpha=1};
 const zig=(v,a,b)=>{const d=b-a,m=((v-a)%(2*d)+2*d)%(2*d);return a+(m<d?m:2*d-m)};
 const res=(x,X,y,h,n,k)=>{const p=[[x,y]];for(let i=0;i<=n*12;i++){const u=i/(n*12);p.push([x+14+(X-x-28)*u+6*(1-cos(u*n*P2)),y-h*sin(u*n*P2)])}p.push([X,y]);li(p,k)};
 const R3=(p,a,b)=>{const[x,y,z]=p,X=x*cos(a)+z*sin(a),Z=-x*sin(a)+z*cos(a);return[X,y*cos(b)-Z*sin(b),y*sin(b)+Z*cos(b)]},PJ=(p,s,x=350,y=250)=>{const k=5/(5-p[2]);return[x+p[0]*s*k,y+p[1]*s*k,p[2],k]};
 const roue=(x,y,r,n,a,k)=>{const p=[];for(let i=0;i<=n*8;i++){const u=i/(n*8)*P2,h=Math.max(-1,Math.min(1,2.4*sin(u*n)));p.push([x+(r+h*11)*cos(u+a),y+(r+h*11)*sin(u+a)])}aire(p,k,.25);li(p,k);rd(x,y,r*.22,k);for(let i=0;i<4;i++){const u=a+i*P2/4;l(x+r*.22*cos(u),y+r*.22*sin(u),x+r*.72*cos(u),y+r*.72*sin(u),k)}};
 const noyau=(x,y,r,Z,t)=>{pt(x,y,r*1.25,RO,.18);const n=Math.min(15,Math.max(2,Z*2));for(let i=0;i<n;i++){const a=i*2.4,d=r*.72*Math.sqrt((i+.3)/n);pt(x+d*cos(a)+1.6*sin(t*9+i*2),y+d*sin(a)+1.6*cos(t*8+i*3),r*(n<4?.5:.36),i%2?RO:'#8a8aa0')}};
 const D={};const def=(n,cat,f,o={})=>D[n]={cat,f,...o};

 /* Physique */
 def('Pendule','Physique',(t)=>{const A=.62,w=2.5,th=A*cos(w*t),v=-A*w*sin(w*t),x=350+320*sin(th),y=50+320*cos(th);bo(230,20,240,26,null,.25,6);l(350,50,350,430,null,.6,1,.6);cb(a=>[350+320*sin(a),50+320*cos(a)],-A,A,null,.6,30,1);l(350,50,x,y);
   cb(a=>[350+95*sin(a),50+95*cos(a)],0,th,OR,1);tx('θ',350+122*sin(th/2),50+124*cos(th/2)+4,28,OR);fl(x,y,x,y+92,RO);tx('P',x+22,y+84,28,RO);fl(x,y,x-100*sin(th),y-100*cos(th),VE);tx('T',x-100*sin(th)+(th>0?-24:24),y-100*cos(th),28,VE);if(Math.abs(v)>.15)fl(x,y,x+72*v*cos(th),y-72*v*sin(th),VI);bille(x,y,30,'ac')});
 def('Pendule de Newton','Physique',(t,o)=>{const n=o.n||1,w=3.1,s=cos(w*t),r=33,x0=350-2*2*r,tape=Math.abs(s)<.16;bo(110,26,480,22,null,.25,8);
   for(let i=0;i<5;i++){let a=0;if(i<n&&s>0)a=-.66*s;if(i>=5-n&&s<0)a=-.66*s;const X=x0+i*2*r,x=X+300*sin(a),y=48+300*cos(a);l(X,48,x,y,null,.7);bille(x,y,r-1,a?'ac':'#8a8aa0')}
   if(tape){const x=sin(w*t)>0?x0+(n-.5)*2*r:x0+(4.5-n)*2*r,k=1-Math.abs(s)/.16;for(let i=0;i<5;i++){const a=-PI/2+(i-2)*.42;l(x+(40+8*(1-k))*cos(a),348+(40+8*(1-k))*sin(a),x+(48+26*(1-k))*cos(a),348+(48+26*(1-k))*sin(a),OR,1.2,0,.3+.7*k)}}},
  {n:'n',l:'Billes lancées',o:{1:'1',2:'2',3:'3'},d:1});
 def('Masse et ressort','Physique',(t)=>{const X=300+95*cos(2.6*t);l(30,60,30,250);l(30,250,420+60,250);res(30,X,195,34,8,'ac');bo(X,145,100,102,OR);tx('m',X+50,196,32);l(350,270,350,110,null,.6,1,.6);
   fl(60,400,680,400,null,.8);cb(u=>[60+u*95,400-62*cos(2.6*(t-u))],0,6,'ac',1);pt(60,400-62*cos(2.6*t),9,'ac');tx('x(t)',60,310,26);tx('t',678,428,26)});
 def('Onde','Physique',(t)=>{fl(30,250,680,250,null,.7);const f=x=>250-105*sin(x/280*P2-t*2.6);cb(x=>[x,f(x)],40,640,'ac',1.2,110);for(let i=0;i<13;i++)pt(40+i*50,f(40+i*50),i===4?13:7,i===4?RO:'ac');l(240,130,240,370,RO,.7,1,.7);const u=((t*2.6/P2*280+70-40)%280)+40;fl(u,95,u+280,95);fl(u+280,95,u,95);tx('λ',u+140,68,32);fl(480,440,620,440,VE);tx('v',550,412,28,VE)});
 def('Onde stationnaire','Physique',(t,o)=>{const n=o.n||3,A=cos(3.4*t);l(50,120,50,380);l(650,120,650,380);for(const s of[1,-1])cb(x=>[x,250-105*s*sin((x-50)/600*n*PI)],50,650,null,.5,90,1);cb(x=>[x,250-105*A*sin((x-50)/600*n*PI)],50,650,'ac',1.4,90);for(let i=0;i<=n;i++)pt(50+600*i/n,250,9,RO);tx('N',50+600/n,215,26,RO);tx('V',50+300/n,410,26,'ac');tx('n = '+n,350,455,28)},{n:'n',l:'Nombre de ventres',o:{1:'1',2:'2',3:'3',4:'4',5:'5'},d:3});
 def('Tir parabolique','Physique',(t)=>{const T=2.6,u=Math.min(1,(t%(T+.7))/T),f=u=>[70+540*u,430-4*330*u*(1-u)],[x,y]=f(u);fl(50,430,680,430,null,.8);fl(50,430,50,30,null,.8);cb(f,0,1,null,.6,50,1);cb(f,0,Math.max(.01,u),'ac',1.2,50);const vy=-(1-2*u)*120;fl(x,y,x+80,y,BL);fl(x,y,x,y+vy,VE);fl(x,y,x+80,y+vy,RO);bille(x,y,19,'ac');tx('vₓ',x+100,y+(vy<0?18:-18),24,BL);tx('v',x+98,y+vy,26,RO)});
 def('Circuit','Physique',(t)=>{const L0=[[110,110],[590,110],[590,390],[110,390]],per=1520,pos=s=>{s=((s%per)+per)%per;return s<480?[110+s,110]:s<760?[590,110+s-480]:s<1240?[590-(s-760),390]:[110,390-(s-1240)]};li([...L0,L0[0]]);
   for(let i=0;i<19;i++){const[x,y]=pos(-t*80+i*80);pt(x,y,10,BL);l(x-5,y,x+5,y,null,.5)}
   c.fillStyle=fond();c.fillRect(290,82,120,56);bo(290,82,120,56,OR);tx('R',350,111,28);c.fillStyle=fond();c.fillRect(98,232,24,36);l(74,232,146,232,null,1.3);l(92,268,128,268,null,2.6);tx('+',50,222,30,RO);tx('−',50,274,30,BL);const b=.55+.12*sin(t*7);pt(590,250,62,'#ffd84a',b*.35);c.beginPath();c.arc(590,250,38,0,P2);c.fillStyle=fond();c.fill();pt(590,250,38,'#ffd84a',b);rd(590,250,38);l(563,223,617,277);l(617,223,563,277);fl(180,62,265,62,RO);tx('i',222,38,28,RO);tx('e⁻',350,425,26,BL)});
 def('Orbite et loi des aires','Physique',(t)=>{const a=260,e=.55,b=a*Math.sqrt(1-e*e),E=M=>{let x=M;for(let i=0;i<6;i++)x-=(x-e*sin(x)-M)/(1-e*cos(x));return x},p=M=>{const x=E(M);return[350+a*cos(x),250+b*sin(x)]},S0=[350+a*e,250],M=t*1.1;el2(350,250,a,b,0,null,.7,.6);for(const[m,k]of[[0,OR],[PI,VE]])aire([S0,...Array.from({length:15},(_,i)=>p(m-.3+.6*i/14))],k,.35);pt(S0[0],250,62+3*sin(t*4),'#ffd84a',.18);bille(S0[0],250,36,'#ffc21a');const[x,y]=p(M),[X,Y]=p(M+.09);fl(x,y,x+(X-x)*3.2,y+(Y-y)*3.2,RO);bille(x,y,20,'ac');tx('aires égales en temps égaux',350,484,24)});
 def('Engrenages','Physique',(t)=>{const a=t*.8;roue(235,265,136,16,a,'ac');roue(463,265,82,10,-a*1.6,OR);roue(463,109,64,8,a*2+PI/8,VE)});
 def('Lentille convergente','Physique',(t)=>{const f=120,d=290+70*sin(t*.8),h=85,di=f*d/(d-f),hi=h*di/d,x=330,o=x-d,X=x+di;fl(15,250,690,250,null,.7);fl(x,250,x,45,BL);fl(x,250,x,455,BL);for(const[p,n]of[[x-f,'F'],[x+f,'F′']]){pt(p,250,6);tx(n,p,280,24)}tx('O',x-18,272,24);fl(o,250,o,250-h,VE,1.2);l(o,250-h,x,250-h,RO,.8);l(x,250-h,X,250+hi,RO,.8);l(o,250-h,X,250+hi,OR,.8);l(o,250-h,x,250+hi,VI,.8);l(x,250+hi,X,250+hi,VI,.8);fl(X,250,X,250+hi,VE,1.2);tx('objet',o,280,22,VE);tx('image',X,222,22,VE)});
 def('Réfraction','Physique',(t)=>{const i=.62+.36*sin(t*.9),r=Math.asin(sin(i)/1.5),L=215;c.fillStyle=q(BL);c.globalAlpha=.16;c.fillRect(30,250,640,220);c.globalAlpha=1;l(30,250,670,250);l(350,30,350,470,null,.6,1,.6);fl(350-L*sin(i),250-L*cos(i),350,250,RO);fl(350,250,350+L*sin(r),250+L*cos(r),RO);c.globalAlpha=.4;fl(350,250,350+L*.8*sin(i),250-L*.8*cos(i),OR);c.globalAlpha=1;cb(a=>[350-80*sin(a),250-80*cos(a)],0,i,'ac',1,16);cb(a=>[350+90*sin(a),250+90*cos(a)],0,r,'ac',1,16);tx('i₁ = '+Math.round(i*180/PI)+'°',130,60,26,'ac');tx('i₂ = '+Math.round(r*180/PI)+'°',560,440,26,'ac');tx('air, n = 1,0',560,205,22);tx('verre, n = 1,5',140,290,22)});
 def('Poulie','Physique',(t)=>{const s=62*sin(t*1.2),a=s/62;bo(220,14,260,22,null,.25,6);l(350,36,350,120);rd(350,120,62);for(let i=0;i<3;i++){const u=a+i*PI/3;l(350-52*cos(u),120-52*sin(u),350+52*cos(u),120+52*sin(u),null,.7)}pt(350,120,9);l(288,120,288,300-s);l(412,120,412,300+s);bo(243,300-s,90,82,'ac');tx('m₁',288,341-s,28);bo(367,300+s,90,82,OR);tx('m₂',412,341+s,28)});

 /* Chimie */
 def('Atome (Bohr)','Chimie',(t,o)=>{const Z=o.n||6,s=couches(Z),R0=58,p=s.length>3?46:s.length>2?58:78;noyau(350,240,R0*.6,Z,t);s.forEach((n,i)=>{const r=R0+p*(i+.65);rd(350,240,r,null,.6,0,.45);for(let j=0;j<n;j++){const a=j/n*P2+(i%2?-1:1)*t*(1.9/(i+1)),x=350+r*cos(a),y=240+r*sin(a);pt(x,y,17,BL,.22);bille(x,y,s.length>3?9:11,BL)}});tx(SYMB[Z-1]+'  Z = '+Z,14,30,34,'ac',1,'left',700);tx(s.map((n,i)=>'KLMN'[i]+' '+n).join('   '),14,68,24,null,1,'left')},{n:'n',l:'Élément',o:Object.fromEntries(SYMB.map((x,i)=>[i+1,x])),d:6});
 def('Atome 3D','Chimie',(t)=>{const e=[0,1,2].map(i=>{const rot=i*PI/3+.1*sin(t*.6),a=t*2.4+i*2.1,x=235*cos(a),y=78*sin(a);return{rot,x:350+x*cos(rot)-y*sin(rot),y:250+x*sin(rot)+y*cos(rot),z:sin(a),a}});e.forEach(v=>el2(350,250,235,78,v.rot,'ac',1,.7));const el=v=>{for(let k=1;k<9;k++){const a=v.a-k*.06,x=235*cos(a),y=78*sin(a);pt(350+x*cos(v.rot)-y*sin(v.rot),250+x*sin(v.rot)+y*cos(v.rot),13-k,BL,.3-k*.03)}bille(v.x,v.y,15+3*v.z,BL)};e.filter(v=>v.z<0).forEach(el);noyau(350,250,46,7,t);e.filter(v=>v.z>=0).forEach(el)});
 def('Molécule d’eau','Chimie',(t)=>{const O=[350,190],b=(104.5+7*sin(t*2.2))*PI/360,d=178+9*sin(t*3.1),H=[-1,1].map(s=>[350+s*d*sin(b),190+d*cos(b)]);rd(...O,112,RO,.7,0,.55);H.forEach(h=>rd(...h,84,BL,.7,0,.55));H.forEach((h,i)=>{l(...O,...h,null,1.4,0,.5);const u=.6,x=O[0]+(h[0]-O[0])*u,y=O[1]+(h[1]-O[1])*u,a=t*3.4*(i?1:-1);el2(x,y,26,26,0,null,.4,.35);for(const s of[0,PI])bille(x+20*cos(a+s),y+20*sin(a+s),9,s?BL:RO)});
   for(const[m,s]of[[-2.25,1],[-.9,-1]])for(const g of[-.13,.13]){const a=m+g+.1*sin(t*2+s);bille(O[0]+112*cos(a),O[1]+112*sin(a),9,RO)}bille(...O,52,RO,'O');H.forEach(h=>bille(...h,36,BL,'H'));tx('2δ−',350,45,28,RO);tx('δ+',H[0][0]-105,H[0][1]+30,28,BL);tx('δ+',H[1][0]+105,H[1][1]+30,28,BL);cb(a=>[350+78*sin(a),190+78*cos(a)],-b,b,OR,1,20);tx('104,5°',350,335,24,OR)});
 const mol3=(n,at,li0,o={})=>def(n,'Chimie',(t)=>{const a=t*.8,b=o.b??.35,Q=at.map(([s,k,r,...p])=>({s,k,r,p:PJ(R3(p,a,b),o.s||125,350,o.y||250)})),L1=li0.map(([i,j,m=1])=>({i,j,m,z:(Q[i].p[2]+Q[j].p[2])/2-.05}));[...Q.map(v=>({z:v.p[2],f(){bille(v.p[0],v.p[1],v.r*v.p[3],v.k,v.s)}})),...L1.map(v=>({z:v.z,f(){const A=Q[v.i].p,B=Q[v.j].p,d=Math.hypot(B[0]-A[0],B[1]-A[1])||1,ux=(B[0]-A[0])/d,uy=(B[1]-A[1])/d,nx=-uy*7,ny=ux*7,ra=Q[v.i].r*A[3]*.9,rb=Q[v.j].r*B[3]*.9;if(d<ra+rb)return;for(let s=0;s<v.m;s++){const g=v.m>1?s*2-1:0;l(A[0]+ux*ra+nx*g,A[1]+uy*ra+ny*g,B[0]-ux*rb+nx*g,B[1]-uy*rb+ny*g,null,v.m>1?1.3:2.4)}}}))].sort((x,y)=>x.z-y.z).forEach(v=>v.f());if(o.t)tx(o.t,350,474,28)},{cl:1});
 const G='#8a8aa0',T3=.94;mol3('Méthane',[['C',G,40,0,0,0],['H',BL,28,0,-1.5,0],['H',BL,28,1.41,.5,0],['H',BL,28,-.71,.5,1.22],['H',BL,28,-.71,.5,-1.22]],[[0,1],[0,2],[0,3],[0,4]],{t:'CH₄, tétraédrique, 109,5°'});
 mol3('Ammoniac',[['N',VI,42,0,-.25,0],['H',BL,28,1.35,.4,0],['H',BL,28,-.68,.4,1.17],['H',BL,28,-.68,.4,-1.17]],[[0,1],[0,2],[0,3]],{t:'NH₃, pyramide trigonale, 107°'});
 mol3('Éthène',[['C',G,38,-.62,0,0],['C',G,38,.62,0,0],['H',BL,26,-1.25,0,1.05],['H',BL,26,-1.25,0,-1.05],['H',BL,26,1.25,0,1.05],['H',BL,26,1.25,0,-1.05]],[[0,1,2],[0,2],[0,3],[1,4],[1,5]],{t:'C₂H₄, plan, 120°',b:.6,s:120,y:225});
 {const at=[],bn=[];for(let i=0;i<6;i++){const a=i*PI/3;at.push(['C',G,30,1.15*cos(a),0,1.15*sin(a)])}for(let i=0;i<6;i++){const a=i*PI/3;at.push(['H',BL,21,1.95*cos(a),0,1.95*sin(a)]);bn.push([i,(i+1)%6,i%2?1:2],[i,i+6])}mol3('Benzène 3D',at,bn,{t:'C₆H₆, plan',b:.7,s:92,y:225});}
 def('Benzène, électrons π','Chimie',(t)=>{const p=Array.from({length:6},(_,i)=>[350+150*cos(i*PI/3-PI/2),250+150*sin(i*PI/3-PI/2)]);li([...p,p[0]],null,1.3);p.forEach(([x,y],i)=>{const a=i*PI/3-PI/2;l(x,y,x+46*cos(a),y+46*sin(a));tx('H',350+216*cos(a),250+216*sin(a),26)});rd(350,250,96,'ac',.7,0,.6);for(let i=0;i<6;i++){const a=t*1.5+i*PI/3;for(let k=1;k<7;k++)pt(350+96*cos(a-k*.07),250+96*sin(a-k*.07),11-k,BL,.28-k*.035);bille(350+96*cos(a),250+96*sin(a),12,BL)}tx('6 e⁻ π',350,250,30,'ac')});
 def('Vibrations de CO₂','Chimie',(t,o)=>{const m=o.n||1,s=sin(t*6),y=230,d=165;let C0=[350,y],a=[350-d,y],b=[350+d,y];if(m===1){a[0]-=26*s;b[0]+=26*s}else if(m===2){C0[0]-=26*s;a[0]+=20*s;b[0]+=20*s}else{C0[1]-=26*s;a[1]+=20*s;b[1]+=20*s}for(const p of[a,b])for(const g of[-9,9])l(C0[0],C0[1]+g,p[0],p[1]+g,null,1.3);bille(...a,50,RO,'O');bille(...b,50,RO,'O');bille(...C0,42,G,'C');tx(['élongation symétrique','élongation antisymétrique','déformation'][m-1],350,400,30)},{n:'n',l:'Mode',o:{1:'Symétrique',2:'Antisymétrique',3:'Déformation'},d:1});
 def('Cristal NaCl','Chimie',(t)=>{const a=t*.45,Q=[];for(let i=-1;i<2;i++)for(let j=-1;j<2;j++)for(let k=-1;k<2;k++)Q.push({i,j,k,p:PJ(R3([i,j,k],a,.42),128,350,240)});const m=(i,j,k)=>Q[(i+1)*9+(j+1)*3+k+1].p;const E=[];for(const v of Q)for(const[u,w,x]of[[1,0,0],[0,1,0],[0,0,1]])if(v.i+u<2&&v.j+w<2&&v.k+x<2){const B=m(v.i+u,v.j+w,v.k+x);E.push({z:Math.min(v.p[2],B[2])-.02,f(){l(v.p[0],v.p[1],B[0],B[1],null,.7,0,.45)}})}[...E,...Q.map(v=>({z:v.p[2],f(){const n=(v.i+v.j+v.k)&1;bille(v.p[0],v.p[1],(n?17:29)*v.p[3],n?VI:VE,n?'+':'−',26)}}))].sort((x,y)=>x.z-y.z).forEach(v=>v.f());tx('Na⁺',270,474,28,VI);tx('Cl⁻',430,474,28,VE)});
 def('États de la matière','Chimie',(t)=>{['solide','liquide','gaz'].forEach((n,b)=>{const x=20+b*230;bo(x,60,200,320,null,.05);tx(n,x+100,420,30);for(let i=0;i<(b===2?9:20);i++){let X,Y;if(b===0){X=x+36+(i%5)*32+2.5*sin(t*17+i*2);Y=362-Math.floor(i/5)*32+2.5*cos(t*19+i*3)}else if(b===1){X=zig(x+30+(i%5)*35+14*sin(t*1.5+i)+t*(i%2?11:-11),x+18,x+182);Y=360-Math.floor(i/5)*31+9*sin(t*2.1+i*1.7)}else{X=zig(x+20+i*31+t*(90+i*17)*(i%2?1:-1),x+16,x+184);Y=zig(80+i*47+t*(110-i*9)*(i%3?1:-1),77,363)}bille(X,Y,14,[BL,VE,OR][b])}})});
 def('Dosage','Chimie',(t)=>{const T=9,u=(t%T)/T,g=(t*1.6)%1,v=u*140,eq=u>.55;l(180,20,180,470);l(180,70,328,70);bo(90,462,470,20,null,.25,5);aire([[330,40+v],[370,40+v],[370,230],[330,230]],BL,.45);li([[328,20],[328,234],[344,250],[344,268]]);li([[372,20],[372,234],[356,250],[356,268]]);for(let i=0;i<9;i++)l(328,40+i*22,340,40+i*22,null,.6);if(u<.94)pt(350,272+g*g*118,7,BL);const h=60+u*26;aire([[290-h*.55+8,452-h],[410+h*.55-8,452-h],[452,452],[248,452]],eq?'#e0468f':'#8a8aa0',eq?.6:.28);li([[318,290],[318,330],[242,456],[458,456],[382,330],[382,290]]);const w=t*7;li([[330+16*cos(w),450],[370-16*cos(w),450]],null,2.4);fl(490,250,690,250,null,.6);fl(490,250,490,60,null,.6);const f=x=>[495+x*175,235-60/(1+0)*.35-120/(1+Math.exp(-(x-.55)*32))];cb(f,0,1,null,.5,50,1);cb(f,0,Math.max(.01,u),'ac',1.2,50);pt(...f(u),8,RO);tx('pH',520,52,24);tx('V',680,276,24);tx(eq?'équivalence dépassée':'avant l’équivalence',560,330,22,eq?'#e0468f':null)});
 def('Pile Daniell','Chimie',(t)=>{const r=(x,k)=>{aire([[x+2,250],[x+198,250],[x+198,428],[x+2,428]],k,.25);li([[x,200],[x,430],[x+200,430],[x+200,200]])};r(70,G);r(430,BL);bo(140,120,34,250,G,.55,4);bo(526,120,34,250,OR,.6,4);li([[230,400],[230,170],[470,170],[470,400]],VI,3.2,0,.45);li([[157,120],[157,50],[543,50],[543,120]]);for(let i=0;i<9;i++){const s=((t*70+i*59)%526);const[x,y]=s<70?[157,120-s]:s<456?[157+s-70,50]:[543,50+s-456];bille(x,y,10,BL)}c.beginPath();c.arc(350,50,30,0,P2);c.fillStyle=fond();c.fill();rd(350,50,30);tx('V',350,51,28);for(let i=0;i<3;i++){const u=(t*.3+i/3)%1;bille(178+44*u,285+i*42+10*sin(u*6),11,G,'+',18);bille(522-44*(1-u)-6,275+i*46,11,BL,'+',18)}tx('Zn',157,398,26);tx('Cu',543,398,26);tx('anode −',150,466,26);tx('cathode +',545,466,26);tx('e⁻',255,84,28,BL)});
 def('Polymérisation','Chimie',(t)=>{const T=8,n=Math.min(7,Math.floor((t%T)/T*8.4)),u=((t%T)/T*8.4)%1,p=i=>[80+i*82,250+(i%2?-34:34)+7*sin(t*2+i)];for(let i=1;i<=n;i++)l(...p(i-1),...p(i),null,2.2);if(n<7){const[X,Y]=p(n+1>7?7:n+1),k=1-(1-u)**2,x=X+190*(1-k),y=Y-150*(1-k);if(u>.9)l(...p(n),X,Y,null,2.2);bille(x,y,30,OR,'M')}for(let i=0;i<=n;i++)bille(...p(i),30,i===n&&n<7?RO:'ac','M');if(n<7)tx('•',p(n)[0]+38,p(n)[1]-26,44,RO);tx('n = '+(n+1),350,430,32)});

 /* Biologie */
 def('ADN','Biologie',(t)=>{const f=(x,s)=>{const a=x/92-t*1.5+(s?PI:0);return[x,250+120*sin(a),cos(a)]},B=[];for(let i=0;i<22;i++){const x=35+i*30,A=f(x,0),C2=f(x,1),k=[[RO,VE],[BL,OR],[VE,RO],[OR,BL]][i*7%4],m=(A[1]+C2[1])/2;l(x,A[1],x,m,k[0],1.5);l(x,m,x,C2[1],k[1],1.5)}for(const v of[-1,1])for(const s of[0,1])for(let x=20;x<680;x+=8){const a=f(x,s),b=f(x+8,s);if((a[2]>0?1:-1)===v)l(a[0],a[1],b[0]+1,b[1],s?VI:'ac',v>0?3.4:1.8,0,v>0?1:.55)}});
 def('Cœur et ECG','Biologie',(t)=>{const T=.95,u=(t%T)/T,s=1+.13*Math.exp(-(((u-.18)/.07)**2))+.07*Math.exp(-(((u-.42)/.07)**2));const p=[];for(let i=0;i<=60;i++){const a=i/60*P2;p.push([350+112*s*sin(a)**3,140-7.3*s*(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a))])}aire(p,RO,.45);li(p,RO,1.4);const e=x=>{const g=(m,w,h)=>h*Math.exp(-(((x-m)/w)**2));return g(.12,.035,14)-g(.23,.012,16)+g(.26,.014,120)-g(.295,.014,32)+g(.52,.05,26)};const v=(t/T/3.4)%1;for(let i=0;i<220;i++){const a=i/220,b=(i+1)/220,d=((v-a)%1+1)%1;if(d>.94)continue;l(30+640*a,440-e((a*3.4)%1),30+640*b,440-e((b*3.4)%1),VE,1.2,0,1-d*.8)}pt(30+640*v,440-e((v*3.4)%1),8,VE)});
 def('Cellule vivante','Biologie',(t)=>{const m=Array.from({length:61},(_,i)=>{const a=i/60*P2;return[350+(300+6*sin(a*5+t*1.6))*cos(a),250+(212+6*sin(a*4-t*1.4))*sin(a)]});aire(m,VE,.16);li(m,VE,1.6);const n=[355+5*sin(t*.8),240+4*cos(t*.7)];pt(...n,88,VI,.25);rd(...n,88,VI);pt(n[0]+18,n[1]+10,26,VI,.6);[[150,210,.4],[520,340,-.6],[250,390,.2],[540,170,.9]].forEach(([x,y,r],i)=>{x+=12*sin(t*.7+i*2);y+=10*cos(t*.6+i);c.save();c.translate(x,y);c.rotate(r+.15*sin(t+i));c.beginPath();c.ellipse(0,0,46,23,0,0,P2);c.fillStyle=q(OR);c.globalAlpha=.4;c.fill();c.globalAlpha=1;c.strokeStyle=q(OR);c.lineWidth=W;c.stroke();li(Array.from({length:19},(_,j)=>[-34+j*3.8,j%2?11:-11]),OR,.6);c.restore()});for(let i=0;i<16;i++)pt(350+(170+(i*37%90))*cos(i*1.7+t*.12)*1.15,250+(120+(i*23%60))*sin(i*1.7+t*.12),6,BL);tx('noyau',n[0],n[1]-52,22);});
 def('Influx nerveux','Biologie',(t)=>{const u=(t*.42)%1.25,x0=185+430*u;[[-2.3,85],[2.4,90],[-1.5,85],[1.6,80],[3.1,80]].forEach(([a,r])=>li([[105,170],[105+r*.7*cos(a),170+r*.7*sin(a)],[105+r*cos(a+.2),170+r*sin(a+.2)]],VI));pt(105,170,50,VI,.3);rd(105,170,50,VI);pt(105,170,17,VI);l(155,170,620,170,null,1.4);for(let i=0;i<5;i++)bo(178+i*88,148,70,44,OR,.3,20);for(const s of[-1,0,1]){l(620,170,668,170+s*46);pt(672,170+s*46,9,VI)}if(u<1){pt(x0,170,40,'#ffd84a',.3);pt(x0,170,17,'#ffd84a')}else for(let i=0;i<7;i++)pt(680+ (u-1)*60,122+i*16+8*sin(t*9+i),5,RO);const v=x=>{const g=(m,w,h)=>h*Math.exp(-(((x-m)/w)**2));return 410-g(0,17,105)+g(-46,26,22)};fl(40,460,680,460,null,.6);l(40,410,660,410,null,.5,1,.5);cb(x=>[x,v(x-x0)],50,650,RO,1.3,150);tx('−70 mV',95,436,20);tx('potentiel d’action',350,262,24)});
 def('Bactérie','Biologie',(t)=>{const y=250+12*sin(t*1.3),x=8*sin(t*.9);aire(Array.from({length:49},(_,i)=>{const a=i/48*P2;return[330+x+Math.sign(cos(a))*110+82*cos(a),y+82*sin(a)]}),VE,.28);li(Array.from({length:49},(_,i)=>{const a=i/48*P2;return[330+x+Math.sign(cos(a))*110+82*cos(a),y+82*sin(a)]}),VE,1.8);cb(a=>[330+x+(95+18*sin(a*9+t))*cos(a),y+(38+12*cos(a*7-t))*sin(a)],0,P2,VI,1,140);rd(205+x,y+34,16,RO);cb(u=>[522+x+u*150,y+30*Math.min(1,u*3)*sin(u*13-t*12)],0,1,null,1.5,60);for(let i=0;i<14;i++){const a=i*PI/7+.2;const X=330+x+Math.sign(cos(a))*110+84*cos(a),Y=y+84*sin(a);l(X,Y,X+22*cos(a+.2*sin(t*5+i)),Y+22*sin(a+.2*sin(t*5+i)),VE,.6)}});
 def('Transport membranaire','Biologie',(t)=>{for(let i=0;i<12;i++){if(i===5||i===6)continue;const x=38+i*57,d=4*sin(t*2+i);pt(x,190+d,19,OR);pt(x,310-d,19,OR);for(const s of[-7,7]){cb(u=>[x+s+4*sin(u*6+t*3+i),208+d+u*38],0,1,null,.7,8);cb(u=>[x+s+4*sin(u*6-t*3+i),292-d-u*38],0,1,null,.7,8)}}bo(300,168,34,164,VI,.45,16);bo(376,168,34,164,VI,.45,16);for(let i=0;i<6;i++){const u=((t*.22+i/6)%1);const k=u<.35?0:u>.65?1:(u-.35)/.3,s=Math.max(0,Math.abs(u-.5)-.15);bille(355+(i%2?1:-1)*s*560*(.6+(i%3)*.3),u<.35?60+u*330:u>.65?330+(u-.65)*330:175.500+k*154.500,14,BL)}for(let i=0;i<5;i++)bille(zig(60+i*140+t*(30+i*9),30,670),70+22*sin(t+i*2),14,BL);tx('milieu extérieur',560,26,22);tx('cytoplasme',600,474,22);fl(355,380,355,455,RO)});
 def('Mitose','Biologie',(t)=>{const T=12,u=(t%T)/T,S=(a,b)=>{const k=Math.max(0,Math.min(1,(u-a)/(b-a)));return k*k*(3-2*k)},al=S(.2,.34),an=S(.48,.66),cy=S(.7,.88),d=cy*150;const g=s=>350+s*d,r=170-cy*42;if(cy<.02){c.beginPath();c.ellipse(350,230,200,165,0,0,P2);c.fillStyle=q('ac');c.globalAlpha=.16;c.fill();c.globalAlpha=1;c.strokeStyle=q('ac');c.lineWidth=W*1.4;c.stroke()}else for(const s of[-1,1]){c.beginPath();c.ellipse(g(s),230,200-cy*70,165-cy*25,0,0,P2);c.fillStyle=q('ac');c.globalAlpha=.16;c.fill();c.globalAlpha=1;const p=[];for(let i=0;i<=80;i++){const a=i/80*P2,x=g(s)+(200-cy*70)*cos(a),y=230+(165-cy*25)*sin(a);p.push((s<0?x<=350:x>=350)?[x,y]:null)}for(let i=1;i<p.length;i++)if(p[i]&&p[i-1])l(...p[i-1],...p[i],'ac',1.4)}if(u<.2)rd(350,230,105,null,1,1,1-u/.2);if(al>.1&&cy<.6)for(const s of[-1,1])for(let j=0;j<4;j++)l(350+s*175,230,350+s*an*95,150+j*53,null,.5,0,.4*al);[[-55,-40,BL],[40,-55,RO],[-30,50,RO],[60,35,BL]].forEach(([x,y,k],j)=>{const X=350+x*(1-al)+3*sin(t*2+j),Y=230+y*(1-al)+al*(-80+j*53),h=24;for(const s of[-1,1]){const ox=s*(6+an*(100+d*.35)),b=an*13*(1-cy);li([[X+ox-s*b,Y-h],[X+ox,Y],[X+ox-s*b,Y+h]],k,2.6)}if(an<.05)pt(X,Y,7)});tx(u<.2?'prophase':u<.48?'métaphase':u<.68?'anaphase':'télophase',350,460,32)},{t0:4.6});

 /* Maths */
 def('Cercle et sinus','Maths',(t)=>{const a=t*1.2,x=160+110*cos(a),y=230-110*sin(a);rd(160,230,110);l(30,230,690,230,null,.6,0,.6);l(160,100,160,360,null,.6,0,.6);l(160,230,x,y,RO,1.2);l(x,y,x,230,VE,1.2);l(160,230,x,230,BL,1.6);cb(u=>[160+34*cos(u),230-34*sin(u)],0,a%P2,OR,1,30);cb(u=>[320+u*52,230-110*sin(a-u)],0,6.9,VE,1.2,90);l(x,y,320,y,VE,.6,1,.7);bille(x,y,12,RO);pt(320,y,9,VE);tx('cos θ = '+cos(a).toFixed(2).replace('.',',').replace('-','−'),160,410,26,BL);tx('sin θ = '+sin(a).toFixed(2).replace('.',',').replace('-','−'),500,410,26,VE)});
 def('Tangente mobile','Maths',(t)=>{const f=x=>.5*x*x*x-1.5*x,g=x=>1.5*x*x-1.5,a=1.7*sin(t*.7),X=x=>350+x*140,Y=y=>250-y*105;fl(40,250,680,250,null,.7);fl(350,470,350,25,null,.7);cb(x=>[X(x),Y(f(x))],-2.2,2.2,'ac',1.4,80);const m=g(a),d=1.1/Math.sqrt(1+m*m*.56);l(X(a-d),Y(f(a)-m*d),X(a+d),Y(f(a)+m*d),RO,1.4);bille(X(a),Y(f(a)),12,RO);tx('pente = '+m.toFixed(1).replace('.',',').replace('-','−'),130,60,28,RO);tx(Math.abs(m)<.15?'tangente horizontale':m>0?'f croissante':'f décroissante',560,455,26)});
 def('Solide 3D','Maths',(t,o)=>{const k=o.n||1,g=1.618,S={1:[[-1,-1,-1],[1,-1,-1],[1,1,-1],[-1,1,-1],[-1,-1,1],[1,-1,1],[1,1,1],[-1,1,1]],2:[[1,1,1],[1,-1,-1],[-1,1,-1],[-1,-1,1]],3:[[1.5,0,0],[-1.5,0,0],[0,1.5,0],[0,-1.5,0],[0,0,1.5],[0,0,-1.5]],4:[0,1,2].flatMap(i=>[[1,g],[1,-g],[-1,g],[-1,-g]].map(([a,b])=>{const v=[0,a,b];return[v[i],v[(i+1)%3],v[(i+2)%3]].map(x=>x*.86)})),5:[[-1.2,1,-1.2],[1.2,1,-1.2],[1.2,1,1.2],[-1.2,1,1.2],[0,-1.4,0]]}[k],n=S.length,ds=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1],a[2]-b[2]),mi=Math.min(...S.flatMap((a,i)=>S.slice(i+1).map(b=>ds(a,b)))),Q=S.map(p=>PJ(R3(p,t*.7,.4+.15*sin(t*.4)),k===2?150:128));const E=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)if(ds(S[i],S[j])<mi*(k===5?1.16:1.05))E.push([i,j,Q[i][2]+Q[j][2]]);E.sort((a,b)=>a[2]-b[2]).forEach(([i,j,z])=>l(Q[i][0],Q[i][1],Q[j][0],Q[j][1],z<-.3?null:'ac',z<-.3?.8:1.6,0,z<-.3?.4:1));Q.forEach(p=>pt(p[0],p[1],7*p[3],p[2]<-.2?null:'ac',p[2]<-.2?.5:1));tx({1:'Cube : 8 sommets, 12 arêtes, 6 faces',2:'Tétraèdre : 4 sommets, 6 arêtes, 4 faces',3:'Octaèdre : 6 sommets, 12 arêtes, 8 faces',4:'Icosaèdre : 12 sommets, 30 arêtes, 20 faces',5:'Pyramide : 5 sommets, 8 arêtes, 5 faces'}[k],350,478,24)},{n:'n',l:'Solide',o:{1:'Cube',2:'Tétraèdre',3:'Octaèdre',4:'Icosaèdre',5:'Pyramide'},d:1});
 def('Somme de Riemann','Maths',(t)=>{const s=[3,5,8,13,21,34],n=s[Math.floor(t/1.3)%6],f=x=>1.1+.75*sin(x*1.6),Y=y=>430-y*170,X=x=>70+x*145;let A=0;for(let i=0;i<n;i++){const x=i*4/n,w=4/n,y=f(x+w/2);A+=y*w;const r=[[X(x),Y(0)],[X(x),Y(y)],[X(x+w),Y(y)],[X(x+w),Y(0)]];aire(r,BL,.3);li(r,BL,.7)}cb(x=>[X(x),Y(f(x))],0,4,RO,1.5,80);fl(50,430,690,430,null,.8);fl(70,450,70,40,null,.8);tx('n = '+n+'     aire ≈ '+A.toFixed(3).replace('.',','),380,472,28)});
 def('Série de Fourier','Maths',(t,o)=>{const N=o.n||3,a=t*1.3;let x=150,y=240;for(let i=0;i<N;i++){const k=2*i+1,r=100/k*1.2;rd(x,y,r,null,.6,0,.5);const X=x+r*cos(k*a),Y=y-r*sin(k*a);l(x,y,X,Y,'ac',1);x=X;y=Y}pt(x,y,9,RO);l(x,y,330,y,RO,.6,1);cb(u=>{let s=0;for(let i=0;i<N;i++){const k=2*i+1;s+=120/k*sin(k*(a-u))}return[330+u*36,240-s]},0,9.6,RO,1.2,220);fl(320,240,690,240,null,.5);tx(N+(N>1?' harmoniques':' harmonique'),350,440,28)},{n:'n',l:'Harmoniques',o:{1:'1',2:'2',3:'3',5:'5',9:'9'},d:3});

 /* Informatique et divers */
 {const v=[5,2,8,1,9,4,7,3],F0=[];{const a=[...v];F0.push([[...a],-1,8]);for(let i=0;i<8;i++)for(let j=0;j<7-i;j++){F0.push([[...a],j,8-i]);if(a[j]>a[j+1]){[a[j],a[j+1]]=[a[j+1],a[j]];F0.push([[...a],j,8-i])}}for(let i=0;i<5;i++)F0.push([[...a],-1,0])}
 def('Tri à bulles','Informatique',(t)=>{const[a,j,k]=F0[Math.floor(t*3.2)%F0.length];a.forEach((n,i)=>{bo(45+i*78,420-n*38,64,n*38,i>=k?VE:i===j||i===j+1?RO:'ac',.4,8);tx(String(n),77+i*78,450,28)});tx(j<0?(k?'départ':'trié'):'compare '+a[j]+' et '+a[j+1],350,36,28)},{t0:3});}
 def('Compteur binaire','Informatique',(t)=>{const n=Math.floor(t*1.5)%256;for(let i=0;i<8;i++){const on=n>>(7-i)&1;bo(20+i*84,170,72,104,on?'ac':null,on?.65:.06,12);tx(String(on),56+i*84,223,46,null,1,'center',700);tx(String(2**(7-i)),56+i*84,142,24)}tx('décimal '+n+'     hexa '+n.toString(16).toUpperCase().padStart(2,'0'),350,340,34)},{t0:28});
 def('Horloge','Divers',(t,o,vrai)=>{const d=vrai?new Date():new Date(2026,0,1,10,8,36),s=d.getSeconds()+(vrai?d.getMilliseconds()/1000:0),m=d.getMinutes()+s/60,h=d.getHours()%12+m/60,X=(a,r)=>[350+r*sin(a*P2),250-r*cos(a*P2)];pt(350,250,215,'ac',.12);rd(350,250,215,'ac',1.8);for(let i=0;i<60;i++)l(...X(i/60,i%5?202:190),...X(i/60,208),null,i%5?.5:1.4);for(let i=1;i<=12;i++){const[x,y]=X(i/12,162);tx(String(i),x,y,30)}l(350,250,...X(h/12,105),null,3);l(350,250,...X(m/60,160),null,2);l(350,250,...X(s/60,175),RO,1);pt(350,250,11,RO)});
 def('Sablier','Divers',(t)=>{const T=14,u=(t%T)/T,k=Math.min(1,u/.93),r=u>.95?(u-.95)/.05*PI:0;c.save();c.translate(350,250);c.rotate(r);c.translate(-350,-250);bo(210,20,280,24,OR,.5,8);bo(210,456,280,24,OR,.5,8);const w=y=>y<250?14+110*Math.min(1,(250-y)/110)**.8:14+110*Math.min(1,(y-250)/110)**.8;const S=[];for(let y=44;y<=456;y+=8)S.push([350-w(y),y]);const Dr=S.map(([x,y])=>[700-x,y]);const h=70+(k**1.4)*175,H=[];for(let y=h;y<=250;y+=6)H.push([350-w(y)+3,y]);aire([...H,...H.map(([x,y])=>[700-x,y]).reverse()],'#ffc21a',.75);const b=k**.7*150;aire([[350,456-b],[350+Math.min(118,30+k*140),456-b*.25],[350+118,456],[350-118,456],[350-Math.min(118,30+k*140),456-b*.25]],'#ffc21a',.75);if(k<1)l(350,250,350,456-b,'#ffc21a',1);li(S);li(Dr);c.restore()});

 return{D,trace(g,it,t){const d=D[it.k];if(!d)return;const w=(it.X-it.x)/700;g.save();g.translate(it.x,it.y);g.scale(w,(it.Y-it.y)/500);g.lineCap=g.lineJoin='round';c=g;W=it.w||4;ACx=col(it.c&&it.c!=='ink'?it.c:BL);d.f(t??d.t0??.55,{n:it.n??d.d},t!=null);g.restore()}}})();

/* Mouvements qu'on peut donner à n'importe quel élément : it.an = { k, v, b:[cadre commun], i, n } */
const MVT={balance:'Se balance',tourne:'Tourne',flotte:'Flotte',rebond:'Rebondit',vibre:'Vibre',pulse:'Pulse',orbite:'En orbite',va:'Va et vient',ecrit:'S’écrit tout seul',clignote:'Clignote'};
function bouger(c,an,t){const[x,y,X,Y]=an.b,mx=(x+X)/2,my=(y+Y)/2,h=Y-y,s=Math.sin,piv=(u,v,a)=>{c.translate(u,v);c.rotate(a);c.translate(-u,-v)};switch(an.k){
  case'balance':return piv(mx,y,.42*Math.cos(2.5*t));case'tourne':return piv(mx,my,t*1.2);case'flotte':c.translate(0,14*s(t*1.7));return piv(mx,my,.05*s(t*1.1));
  case'rebond':{const p=Math.abs(s(2.9*t)),k=1-.16*Math.max(0,1-p*5);c.translate(0,-Math.min(170,60+h*.4)*p);c.translate(mx,Y);c.scale(2-k,k);c.translate(-mx,-Y);return}
  case'vibre':return c.translate(3.5*s(41*t),3*s(53*t+1));case'pulse':{const k=1+.12*s(3.6*t);c.translate(mx,my);c.scale(k,k);return c.translate(-mx,-my)}
  case'orbite':{const r=Math.max(40,Math.min(130,(X-x+h)*.35));return c.translate(r*Math.cos(1.8*t),r*s(1.8*t))}case'va':return c.translate(Math.min(180,60+(X-x)*.5)*s(1.5*t),0);}}
/* Écriture progressive : chaque élément apparaît à son tour */
function ecrire(c,it,t){const{i,n}=it.an,T=Math.min(12,1.2+n*.35),u=(t%(T+2.2))/T*n-i;if(u<=0)return;if(u>=1||it.t!=='s'){c.save();draw(c,it);c.restore();return}draw(c,{...it,p:it.p.slice(0,Math.max(2,Math.ceil(it.p.length/3*u))*3)})}

/* ---------- Le calque animé, posé au-dessus de la page ---------- */
const calque=$('vie'),Q2=calque.getContext('2d');let vraf=0,vus0=null,vusK=null,peint0=false;
const REDUIT=()=>matchMedia('(prefers-reduced-motion:reduce)').matches,enVie=()=>R.vie??!REDUIT();
/* iPad réglé sur « Réduire les animations » : on demande une seule fois */
function demandeAnim(){if(!REDUIT()||R.animf!==undefined||book||dlg.open)return;const d=el('<div><h2>Activer les animations ?</h2><p>Ton iPad est réglé sur « Réduire les animations », alors les formes et les schémas restent figés ici.</p><div class="row foot"><button class="b">Laisser figé</button><button class="b c">Activer ici</button></div></div>'),[a,b]=d.querySelectorAll('button'),f=v=>{R.animf=v;R.vie=v;if(v)R.anim=true;saveR();applyR();SCENE.go();dlg.close()};a.onclick=()=>f(false);b.onclick=()=>f(true);show(d)}
const bougeT=it=>(it.t==='a'||it.an)&&it.pz==null;
const estVivant=it=>bougeT(it)&&enVie();
const cadreV=it=>{const b=it.an?it.an.b:bb(it),m=it.an?200:0;return[b[0]-m,b[1]-m,b[2]+m,b[3]+m]},croise=(a,b)=>a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1];
/* Les vivants de la page, et ce qui est écrit par-dessus (à redessiner devant eux) */
function vivants(){if(vus0===items)return vusK;vus0=items;const v=[],o=[],m=new Map();for(const it of dessous(items)){if(estVivant(it)){v.push(cadreV(it));o.push(it);continue}if(!v.length||it.k==='fluo'||m.size>160)continue;const b=bb(it);if(v.some(q=>croise(q,b))){m.set(it,b);o.push(it)}}return vusK={v,s:m,o}}
function vie(){vraf=0;const ok=book&&!document.hidden&&!$('ed').hidden&&enVie(),L=ok&&vivants();if(peint0){Q2.setTransform(1,0,0,1,0,0);Q2.clearRect(0,0,calque.width,calque.height);peint0=false}if(!ok||!L.v.length)return;
  const x0=-ox/z,y0=-oy/z,E=[x0,y0,x0+W/z,y0+H/z],t=performance.now()/1000,tmp=act?.tmp&&act.tmp!==sel?new Map(sel.map((s,n)=>[s,act.tmp[n]])):null,cache=act?.tmp?new Set(sel):null;view(Q2);Q2.save();Q2.beginPath();Q2.rect(0,0,PW,PH);Q2.clip();
  for(let it of L.o){const b=L.s.get(it);if(b){if(cache?.has(it)||ta?.old===it||!croise(b,E))continue;peint0=true;draw(Q2,it);continue}it=tmp?.get(it)||it;if(!croise(cadreV(it),E))continue;peint0=true;animer(Q2,it,t)}
  Q2.restore();vraf=requestAnimationFrame(vie)}
function animer(c,it,t){const a=it.an,v=(a?a.v:it.v)||1;if(!a){TV=t*v;draw(c,it);TV=null;return}if(a.k==='ecrit')return ecrire(c,it,t*v);c.save();if(it.t==='a')TV=t*(it.v||1);if(a.k!=='clignote'||t*v%1.1<.7){bouger(c,a,t*v);draw(c,it)}TV=null;c.restore()}
const reveille=()=>{if(vraf)cancelAnimationFrame(vraf);vie()};
document.addEventListener('visibilitychange',()=>document.hidden||reveille());

/* ---------- Réglages d'un mouvement ---------- */
const VIT={'0.5':'Lent','1.0':'Normal','1.8':'Rapide'};
function mouvement(){if(!sel.length)return;const seul=sel.length===1&&sel[0].t==='a',b0=union(sel),maj=f=>{const m=new Map(sel.map((i,n)=>[i,f(i,n)]));setItems(items.map(i=>m.get(i)||i));pick([...m.values()]);redraw()};
  const d=el('<div><h2>Animer</h2><p></p></div>'),sec=(t,o,v,f)=>{const g=el('<div class="chips"></div>');d.append(el(`<h3>${t}</h3>`),g);chipset(g,o,v,f)},ref=sel[0];
  if(seul){const a=ANIM.D[ref.k];d.querySelector('h2').textContent=ref.k;d.querySelector('p').textContent='Règle ce schéma, ou fige-le à cet instant.';if(a?.n)sec(a.l,a.o,ref.n??a.d,v=>maj(i=>({...i,n:+v})));
    sec('Mouvement',{oui:'En marche',non:'En pause'},ref.pz==null?'oui':'non',v=>maj(i=>{const o={...i};if(v==='oui')delete o.pz;else o.pz=performance.now()/1000*(i.v||1);return o}));sec('Vitesse',VIT,(ref.v||1).toFixed(1),v=>maj(i=>({...i,v:+v})))}
  else{d.querySelector('p').textContent='Choisis comment la sélection bouge. Elle bouge d’un seul bloc.';let k=ref.an?.k||'',v=ref.an?.v||1;const f=()=>maj((i,n)=>{const o={...i};delete o.an;if(k)o.an={k,v,b:b0,i:n,n:sel.length};return o});sec('Mouvement',{'':'Aucun',...MVT},k,x=>{k=x;f()});sec('Vitesse',VIT,v.toFixed(1),x=>{v=+x;f()})}
  if(!enVie())d.append(el('<p style="margin-top:14px">Les animations sont coupées dans les réglages de l’app.</p>'));
  const e=el('<div class="row foot"><button class="b c">OK</button></div>');e.firstChild.onclick=()=>dlg.close();d.append(e);show(d)}

/* ---------- Choix des schémas animés, avec un aperçu qui bouge ---------- */
const CATA={'Animés':Object.keys(ANIM.D)};
function tuiles(g,noms){const l=noms.map(n=>{const b=el('<button class="opt"></button>'),k=mini(150,112,()=>{});b.append(k,n);b.onclick=()=>poserVivant(n);g.append(b);return{k,n,x:k.getContext('2d')}});let d=-99;
  const pas=t=>{if(!g.isConnected&&d>0||!l[0]?.k.isConnected&&d>0)return;if(t-d>32){d=t;const R1=dlg.getBoundingClientRect();for(const o of l){const r=o.k.getBoundingClientRect();if(t>400&&d!==t||r.bottom<R1.top||r.top>R1.bottom)continue;peint(o,enVie()?t/1000:null)}}if(enVie())requestAnimationFrame(pas)};
  const peint=(o,t)=>{o.x.setTransform(2,0,0,2,0,0);enP(()=>{fondP(o.x,150,112);ANIM.trace(o.x,{k:o.n,x:5,y:6,X:145,Y:106,c:BL,w:6},t)})};l.forEach(o=>peint(o,null));requestAnimationFrame(pas)}
function poserVivant(n){dlg.close();const s=Math.min(1,W/z*.8/700,H/z*.6/500),cx=Math.max(350*s+20,Math.min(PW-350*s-20,(W/2-ox)/z)),cy=Math.max(250*s+20,Math.min(PH-250*s-20,(H/2-oy)/z)),it={t:'a',i:uid(),k:n,x:cx-350*s,y:cy-250*s,X:cx+350*s,Y:cy+250*s,c:T.forme.c==='ink'?BL:T.forme.c,w:4};setTool('lasso');setItems([...items,it]);pick([it]);redraw();if(ANIM.D[n].n)toast('Touche « Animer » pour changer '+({'Atome (Bohr)':'l’élément','Solide 3D':'le solide'}[n]||'ses réglages'))}

/* ---------- Tous les stylos ---------- */
const FAMS={'Écrire':['plume','bille','gel','fin','feutre','fluo'],'Calligraphie':['italique','gothique','calame','anglaise','ronde','encre','pinceau'],'Dessiner':['crayon','couleur','fusain','craie','aqua'],'Effets':['neon','arc','double','tirets','perles']};
function echantillon(k,w,h){return mini(w,h,c=>enP(()=>{fondP(c,w,h);const p=[],s=w/170;for(let i=0;i<=70;i++){const t=i/70,a=t*4*Math.PI;p.push((14+t*112+9*Math.sin(a*1)*(k==='fluo'?0:1))*s,h/2-(k==='fluo'?0:15*Math.cos(a)*(1-t*.25))*s,.25+.45*Math.max(0,Math.sin(a)))}const W=Math.min(k==='fluo'||k==='aqua'?17:k==='gothique'?13:k==='calame'||k==='italique'||k==='encre'?10:8,T[k].w*(T[k].w<9?.55:.4))*s;draw(c,{t:'s',k,c:T[k].c,w:Math.max(1.3,W),p})}))}
function tousStylos(){const d=el('<div><h2>Stylos</h2><p>Touche un stylo pour l’utiliser, ou l’étoile pour le garder dans la barre.</p></div>');for(const[t,l]of Object.entries(FAMS)){const g=el('<div class="grid sty"></div>');d.append(el(`<h3>${t}</h3>`),g);for(const k of l){const vis=()=>PLUS.includes(k)?R.plus.includes(k):!R.hide.includes(k),b=el(`<div class="opt" data-v="${k}"><button class="ch"></button><button class="et" aria-label="Garder ${T[k].n} dans la barre" aria-pressed="${vis()}"><svg class="i" viewBox="0 0 24 24"><path d="M12 3l2.700 5.800 6.300.7-4.700 4.300 1.300 6.200-5.600-3.200-5.600 3.200 1.300-6.200L3 9.500l6.300-.7z"/></svg></button></div>`),[a,e]=b.children;a.append(echantillon(k,170,64),T[k].n);a.onclick=()=>{dlg.close();setTool(k)};e.onclick=()=>{const n=PLUS.includes(k)?'plus':'hide',s=new Set(R[n]);s.has(k)?s.delete(k):s.add(k);R[n]=[...s];saveR();e.setAttribute('aria-pressed',vis())};g.append(b)}}press(d,tool);show(d)}

/* ---------- Images posées sur la page ---------- */
const poses=new Map();
async function images(its){for(const i of its||[])if(i.t==='i'&&!poses.has(i.id)){const b=await getImg(i.id);if(b)try{poses.set(i.id,await bitmap(b))}catch{}}}
function insererImage(){choisir(async fs=>{const f=fs.find(f=>/^image\//.test(f.type));if(!f)return toast('Choisis une image. Pour un PDF, passe par Pages');try{const g=await bitmap(f),s=Math.min(1,1600/Math.max(g.width,g.height)),c=document.createElement('canvas');c.width=g.width*s;c.height=g.height*s;c.getContext('2d').drawImage(g,0,0,c.width,c.height);const b=await new Promise(r=>c.toBlob(r,/png|webp|gif/.test(f.type)?'image/png':'image/jpeg',.88)),id='x'+uid();await putImg(id,b);poses.set(id,g);const l=Math.min(PW*.6,W/z*.6,c.width),h=l*c.height/c.width,x=Math.max(20,Math.min(PW-l-20,(W/2-ox)/z-l/2)),y=Math.max(20,(H*.42-oy)/z-h/2),it={t:'i',i:uid(),id,x,y,X:x+l,Y:y+h};setTool('lasso');setItems([...items,it]);pick([it]);redraw()}catch(e){toast(e?.code==='place'?'Plus assez de place sur cet appareil':'Cette image n’a pas pu être lue')}})}
/* Efface les images qui ne servent plus à aucune page */
async function menage(){if(!idb)return;const k=await kv('readonly',s=>s.getAllKeys());if(!k)return;const u=new Set([...items,...past.flat(),...future.flat(),...(clip||[])].map(i=>i.id));for(const x of k)if(String(x).startsWith('pg:'))for(const i of(await lget(x))?.items||[])if(i.t==='i')u.add(i.id);for(const x of k)if(String(x).startsWith('img:x')&&!u.has(x.slice(4)))ldel(x)}

/* ---------- Pages : aperçu, rangement, envoi vers un autre cahier ---------- */
async function vignette(m){if(m.bg){const u=await lget('min:'+m.id),g=document.createElement('canvas');g.width=220;g.height=310;const y=g.getContext('2d');y.fillStyle=m.inv?'#000':'#fff';y.fillRect(0,0,220,310);if(/^data:image/.test(u||'')){const k=new Image();k.src=u;await k.decode().catch(()=>{});y.drawImage(k,0,0,220,275)}return g}const r=await getPage(m.id);await images(r?.items);return mini(110,155,c=>paint(c,m,r?.items||[],110/PW))}
const nomPage=(p,i)=>'Page '+(i+1)+(p.nom||p.ct?'\n'+(p.nom||p.ct):'');
async function pagesUI(ranger=false){commitText();if(dirty)await store();if(touche)miniature();const bk=book,d=el('<div><div class="row" style="justify-content:space-between"><h2 style="margin:0">Pages</h2><button class="chip" aria-pressed="false">Ranger</button></div><p id="pAide" style="margin:8px 0 14px"></p><div class="grid pgs"></div><div class="row foot"></div></div>'),g=d.querySelector('.pgs'),pied=d.querySelector('.foot'),mode=d.querySelector('.chip'),aide=d.querySelector('#pAide'),pris=new Set();let bouge=null;
  const carte=p=>{const b=el('<button class="opt"><span></span></button>');b.dataset.id=p.id;b.onclick=()=>{if(b.saute){b.saute=false;return}if(ranger){pris.has(p.id)?pris.delete(p.id):pris.add(p.id);maj()}else{dlg.close();openPage(bk.pages.indexOf(p))}};return b};
  const maj=()=>{[...g.children].forEach(b=>{const i=bk.pages.findIndex(p=>p.id===b.dataset.id);b.querySelector('span').textContent=nomPage(bk.pages[i],i);b.setAttribute('aria-pressed',ranger?pris.has(b.dataset.id):i===pi)});g.classList.toggle('range',ranger);mode.setAttribute('aria-pressed',ranger);aide.textContent=ranger?pris.size?pris.size+(pris.size>1?' pages choisies':' page choisie'):'Fais glisser une page pour la déplacer, ou touche des pages pour les choisir.':'Touche une page pour l’ouvrir.';
    const bt=(t,c,f,off)=>{const b=el(`<button class="b ${c}"></button>`);b.textContent=t;b.disabled=!!off;b.onclick=f;return b},z0=!pris.size;
    pied.replaceChildren(...(ranger?[bt('Supprimer','ko',suppr,z0),bt('← Avant','',()=>decale(-1),z0),bt('Après →','',()=>decale(1),z0),bt('Dupliquer','',()=>dupliquer([...pris]).then(()=>pagesUI(true)),z0),bt('Renommer','',nommer,pris.size!==1),bt('Autre cahier','c',envoi,z0)]:[...(window.SITE?[bt('Importer un PDF','',()=>choisir(fs=>importer(fs)))]:[]),bt('Dupliquer cette page','',()=>dupliquer([pid]).then(()=>{dlg.close();openPage(pi+1);toast('Page dupliquée')})),bt('Ajouter une page','c',()=>{dlg.close();addPage()})]))};
  const ordre=ids=>{const m=new Map(bk.pages.map(p=>[p.id,p]));bk.pages=ids.map(i=>m.get(i));if(bk===book){pi=Math.max(0,bk.pages.findIndex(p=>p.id===pid));bk.at=pi;head2()}putBook(bk);for(const i of ids)g.append(g.querySelector(`[data-id="${i}"]`));maj()};
  const decale=s=>{const a=bk.pages.map(p=>p.id);for(let i=s<0?1:a.length-2;i>=0&&i<a.length;i-=s)if(pris.has(a[i])&&!pris.has(a[i+s])&&a[i+s])[a[i],a[i+s]]=[a[i+s],a[i]];ordre(a)};
  const suppr=()=>{const l=[...pris];ask(l.length>1?`Supprimer ${l.length} pages ?`:'Supprimer cette page ?','Leur contenu sera effacé définitivement.','Supprimer',async()=>{await retire(l);for(const i of l)await wipe(i);menage();toast(l.length>1?'Pages supprimées':'Page supprimée')})};
  const nommer=()=>{const p=bk.pages.find(p=>pris.has(p.id)),n=el('<div><h2>Nom de la page</h2><input type="text" id="pnom" maxlength="60" placeholder="Par exemple : TD 3" aria-label="Nom de la page"><div class="row foot"><button class="b">Annuler</button><button class="b c">Enregistrer</button></div></div>'),i=n.querySelector('input'),[a,b]=n.querySelectorAll('button');i.value=p.nom||'';a.onclick=()=>pagesUI(true);b.onclick=()=>{p.nom=i.value.trim();if(!p.nom)delete p.nom;putBook(bk);head2();pagesUI(true)};i.onkeydown=e=>{if(e.key==='Enter')b.click()};show(n)};
  const envoi=()=>{const l=bk.pages.filter(p=>pris.has(p.id)).map(p=>p.id),n=el('<div><h2>Envoyer vers quel cahier ?</h2><div class="chips"></div><div class="row foot"><button class="b">Annuler</button></div></div>');n.querySelector('.foot button').onclick=()=>pagesUI(true);const go=async b=>{dlg.close();const ps=bk.pages.filter(p=>l.includes(p.id));await retire(l);b.pages.push(...ps);putBook(b);toast((ps.length>1?ps.length+' pages envoyées':'Page envoyée')+' vers '+b.name)};
    n.querySelector('.chips').append(...actifs().filter(b=>b!==bk).map(b=>{const c=el(`<button class="chip"><i style="background:${pal(b)[1]}"></i><span></span></button>`);c.querySelector('span').textContent=b.name;c.onclick=()=>go(b);return c}),(()=>{const c=el('<button class="chip">Nouveau cahier</button>');c.onclick=()=>go({id:uid(),name:bk.name+' (suite)',mat:bk.mat,color:bk.color,forme:forme(bk),p:bk.p,t:bk.t,g:bk.g,pages:[]});return c})());show(n)};
  mode.onclick=()=>{ranger=!ranger;pris.clear();maj()};
  /* Glisser-déposer au doigt, au stylet ou à la souris */
  g.addEventListener('pointerdown',e=>{const b=e.target.closest('.opt');if(!ranger||!b||bouge)return;bouge={b,x:e.clientX,y:e.clientY,id:e.pointerId}});
  const suit=e=>{const m=bouge;if(!m||e.pointerId!==m.id)return;if(!m.f){if(Math.hypot(e.clientX-m.x,e.clientY-m.y)<9)return;try{g.setPointerCapture(e.pointerId)}catch{}const r=m.b.getBoundingClientRect(),c=m.b.querySelector('canvas');m.f=el('<div class="ombre"></div>');if(c){const k=document.createElement('canvas');k.width=c.width;k.height=c.height;k.getContext('2d').drawImage(c,0,0);m.f.append(k)}m.f.style.width=r.width+'px';m.dx=m.x-r.left;m.dy=m.y-r.top;d.append(m.f);m.b.classList.add('part');navigator.vibrate?.(8)}
    m.f.style.transform=`translate(${e.clientX-m.dx}px,${e.clientY-m.dy}px)`;const R1=dlg.getBoundingClientRect();if(e.clientY>R1.bottom-50)dlg.scrollTop+=12;else if(e.clientY<R1.top+50)dlg.scrollTop-=12;
    for(const o of g.children){if(o===m.b)continue;const r=o.getBoundingClientRect();if(e.clientX>r.left&&e.clientX<r.right&&e.clientY>r.top&&e.clientY<r.bottom){const av=[...g.children],i=av.indexOf(m.b),j=av.indexOf(o);if(j>i?e.clientX>r.left+r.width*.35:e.clientX<r.left+r.width*.65)j>i?o.after(m.b):o.before(m.b);break}}};
  const lache=e=>{const m=bouge;if(!m||e.pointerId!==m.id)return;bouge=null;if(!m.f)return;m.f.remove();m.b.classList.remove('part');m.b.saute=true;setTimeout(()=>m.b.saute=false,60);let a=[...g.children].map(b=>b.dataset.id);const id=m.b.dataset.id;if(pris.has(id)&&pris.size>1){const l=bk.pages.map(p=>p.id).filter(i=>pris.has(i));a=a.filter(i=>i===id||!pris.has(i));a.splice(a.indexOf(id),1,...l)}ordre(a)};
  g.addEventListener('pointermove',suit);g.addEventListener('pointerup',lache);g.addEventListener('pointercancel',lache);
  g.append(...bk.pages.map(carte));maj();show(d);const cartes=[...g.children];for(const b of cartes){if(!dlg.open||!d.isConnected)break;const p=bk.pages.find(p=>p.id===b.dataset.id);if(p)b.prepend(await vignette(p))}}
/* Sort des pages du cahier ouvert (sans effacer leur contenu) */
async function retire(l){const ici=l.includes(pid);if(ici){await flush();clearTimeout(pushT);dirty=false}const n=book.pages.filter(p=>!l.includes(p.id));if(!n.length)n.push({id:uid(),p:book.p,t:book.t,g:book.g});book.pages=n;const i=n.findIndex(p=>p.id===pid);putBook(book);if(ici){pid=null;await openPage(Math.min(pi,n.length-1))}else{pi=Math.max(0,i);book.at=pi;head2()}}
async function dupliquer(l){if(dirty)await store();for(const id of l){const i=book.pages.findIndex(p=>p.id===id),m=book.pages[i],n={...m,id:uid()},r=await getPage(id);if(m.bg){const g=await getImg(id);if(g)await putImg(n.id,g)}for(const k of['min:','txt:']){const v=await lget(k+id);if(v)await lset(k+n.id,v)}await lset('pg:'+n.id,{items:(r?.items||[]).map(i=>({...i,i:uid()})),u:Date.now(),dirty:true});book.pages.splice(i+1,0,n);pushPage(n.id)}pi=Math.max(0,book.pages.findIndex(p=>p.id===pid));putBook(book);head2()}
$('bPages').onclick=()=>pagesUI();

/* ---------- Recherche dans le contenu ---------- */
const plat=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');let quete=0;
async function chercheDans(q){const n=++quete,o=$('trouve');if(q.length<2)return o.replaceChildren();await new Promise(r=>setTimeout(r,220));if(n!==quete)return;const f=plat(q),l=[];
  for(const b of actifs())for(let i=0;i<b.pages.length&&l.length<40;i++){const p=b.pages[i],r=await getPage(p.id),t=[p.nom,p.ct,...(r?.items||[]).filter(x=>x.t==='t').map(x=>x.v),await lget('txt:'+p.id)].filter(Boolean).join(' ').replace(/\s+/g,' '),k=plat(t).indexOf(f);if(n!==quete)return;if(k>=0)l.push([b,i,(k>30?'…':'')+t.slice(Math.max(0,k-30),k+70)])}
  o.replaceChildren(...(l.length?[el('<h3>Dans tes pages</h3>'),...l.map(([b,i,t])=>{const e=el('<button class="hitp"><b></b><span></span></button>');e.querySelector('b').textContent=b.name+', page '+(i+1);e.querySelector('span').textContent=t;e.onclick=()=>{b.at=i;enter(b)};return e})]:$('rows').children.length?[]:[el('<p style="padding:26px 0;color:var(--mut)">Rien trouvé dans tes cahiers.</p>')]))}

/* ---------- Mode cache : des caches posés sur les mots ou les schémas, à toucher pour vérifier ---------- */
const revi={on:false,vus:new Set()};let zone=null,boucle=null;
const caches=()=>items.filter(i=>i.t==='m');
function dessineCache(c,it){const b=ACC,l=lines({k:'rond',x:it.x,y:it.y,X:it.X,Y:it.Y,w:2})[0];c.beginPath();l.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();c.lineWidth=2.5;c.strokeStyle=c.fillStyle=b;
  if(revi.on&&!revi.vus.has(it.i)){c.fill();const h=Math.min(Math.abs(it.Y-it.y)*.62,60);if(Math.abs(it.X-it.x)>h){c.fillStyle=lum(b)<.38?'#fff':'#0a0a12';c.font=`700 ${h}px Figtree,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText('?',(it.x+it.X)/2,(it.y+it.Y)/2)}}
  else{if(!revi.on){c.globalAlpha=.4;c.fill();c.globalAlpha=1}else c.setLineDash([7,6]);c.stroke()}}
/* Le cache prend la hauteur de la ligne de texte sous le stylet */
function etendCache(x,y){const a=act,l=a.lg,dy=y-a.y0;let Y=a.y0,Y2=y;if(l&&Math.abs(dy)<l.h*1.3){Y=l.y-l.h/2-6;Y2=l.y+l.h/2+6}act.it={...a.it,x:Math.min(a.x0,x),X:Math.max(a.x0,x),y:Math.min(Y,Y2),Y:Math.max(Y,Y2)}}
function reviser(on){if(on&&!caches().length)return toast('Pose d’abord des caches sur cette page');commitText();pick([]);revi.on=on;revi.vus.clear();options();redraw();if(on)toast('Touche un cache pour voir la réponse')}
function toucheCache(x,y){const m=caches().reverse().find(i=>x>=i.x-6&&x<=i.X+6&&y>=i.y-6&&y<=i.Y+6);if(!m)return false;revi.vus.has(m.i)?revi.vus.delete(m.i):revi.vus.add(m.i);options();redraw();return true}
function optsRevision(){const n=caches().length,v=caches().filter(i=>revi.vus.has(i.i)).length;$('opts').replaceChildren(el('<b>Révision</b>'),el(`<span style="padding:0 10px;font-variant-numeric:tabular-nums">${v} sur ${n} dévoilés</span>`),chip('Tout cacher',null,()=>{revi.vus.clear();options();redraw()}),chip('Tout montrer',null,()=>{caches().forEach(i=>revi.vus.add(i.i));options();redraw()}),chip('Terminer',null,()=>reviser(false)))}
function cacher(){const b=sel.length?union(sel):zone;if(!b)return;const p=sel.length?6:0,it={t:'m',i:uid(),x:b[0]-p,y:b[1]-p,X:b[2]+p,Y:b[3]+p};pick([]);setItems([...items,it]);redraw();toast('Caché. Lance la révision avec l’outil Cache')}

/* ---------- Flashcards depuis les notes, révisées dans Partiels L1 ---------- */
const lesCartes=async()=>(await Promise.all((await lget('cartes')||[]).map(i=>lget('carte:'+i)))).filter(Boolean);
const previens=()=>{try{cadre.contentWindow?.postMessage({cartes:1},location.origin)}catch{}};
async function gardeCarte(k){await lset('carte:'+k.id,k);await lset('cartes',[...new Set([...(await lget('cartes')||[]),k.id])]);previens()}
async function jeteCarte(id){await lset('cartes',(await lget('cartes')||[]).filter(i=>i!==id));await ldel('carte:'+id);previens()}
/* Image d'un morceau de page : avec le PDF s'il y en a un, sinon l'encre seule sur fond transparent */
function decoupe(b,its){const m=meta(),p=12,x=Math.max(0,b[0]-p),y=Math.max(0,b[1]-p),w=Math.min(PW,b[2]+p)-x,h=b[3]+p-y,s=Math.min(2,900/w,900/h),c=document.createElement('canvas'),k=c.getContext('2d'),d=dark;c.width=Math.max(1,Math.round(w*s));c.height=Math.max(1,Math.round(h*s));k.scale(s,s);k.translate(-x,-y);
  if(m.bg){k.fillStyle=surf(m.t,book.color);k.fillRect(x,y,w,h);dessineFond(k,m)}else dark=true;
  dessous(its).filter(i=>i.t!=='m').forEach(i=>draw(k,i));dark=d;return c.toDataURL(m.bg?'image/jpeg':'image/png',.86)}
function face(){const l=sel.filter(i=>i.t!=='m'),m=meta();if(l.length&&l.every(i=>i.t==='t')&&!(m.bg&&boucle))return{txt:[...l].sort((a,b)=>a.y-b.y||a.x-b.x).map(i=>i.v.trim()).join('\n')};const b=m.bg?boucle||zone||union(l):l.length?union(l):zone;return b?{img:decoupe(b,m.bg?items:l)}:null}
const voirFace=(n,f)=>{n.replaceChildren();if(!f)return;if(f.img){const i=new Image();i.src=f.img;i.alt='Extrait de ta page';n.append(i)}else n.textContent=f.txt};
function carte(){const f=face();if(!f)return;let q={txt:''},r=f;if(suite){q=f;r=suite;suite=null}
  if(r.txt&&!q.img&&!q.txt){const m=r.txt.match(/^([^:=\n]{2,80}?)\s*[:=]\s*([\s\S]+)$/);if(m){q={txt:m[1].trim()};r={txt:m[2].trim()}}}
  const m=meta(),ch0=m.ch||'',mats=Object.keys(CHAPITRES);let mt=mats.find(k=>CHAPITRES[k].some(c=>c[0]===ch0))||(CHAPITRES[book.mat]?book.mat:'')||R.carteM||'';let ch=ch0||(R.carteC?.[mt])||'';
  const d=el(`<div><h2>Nouvelle carte</h2><h3>Question</h3><div class="face" id="cq"></div><div class="row"><input type="text" id="cqt" maxlength="300" placeholder="Écris la question" aria-label="Question"><button class="chip" id="cal">Prendre la question sur la page</button></div><h3>Réponse</h3><div class="face" id="cr"></div><input type="text" id="crt" maxlength="600" placeholder="Écris la réponse" aria-label="Réponse"><h3>Ranger dans Partiels L1</h3><div class="row"><select id="cm" aria-label="Matière"></select><select id="cc" aria-label="Chapitre"></select></div><p id="cerr" style="color:var(--ko);min-height:24px;margin-top:8px"></p><div class="row foot" style="margin-top:6px"><button class="b" id="cinv" style="margin-right:auto">Échanger</button><button class="b" id="cno">Annuler</button><button class="b c" id="cok">Créer la carte</button></div></div>`),g=i=>d.querySelector('#'+i);
  const maj=()=>{for(const[f,a,b]of[[q,'cq','cqt'],[r,'cr','crt']]){voirFace(g(a),f.img?f:null);g(a).hidden=!f.img;g(b).hidden=!!f.img;g(b).value=f.txt||''}};
  const chs=()=>{g('cc').replaceChildren(...(CHAPITRES[mt]||[]).map(([i,t])=>new Option(t,i)));if(![...g('cc').options].some(o=>o.value===ch))ch=g('cc').options[0]?.value||'';g('cc').value=ch;g('cc').hidden=!mt};
  g('cm').append(new Option('Choisis une matière',''),...mats.map(k=>new Option(MATN[k]||k,k)));g('cm').value=mt;chs();g('cm').onchange=()=>{mt=g('cm').value;ch=R.carteC?.[mt]||'';chs()};g('cc').onchange=()=>ch=g('cc').value;
  g('cqt').oninput=()=>q={txt:g('cqt').value};g('crt').oninput=()=>r={txt:g('crt').value};g('cinv').onclick=()=>{[q,r]=[r,q];maj()};g('cno').onclick=()=>dlg.close();
  g('cal').onclick=()=>{suite=r;dlg.close();pick([]);redraw();setTool('lasso');toast('Entoure la question, puis touche Carte')};
  g('cok').onclick=async()=>{const vide=f=>!f.img&&!(f.txt||'').trim();g('cerr').textContent=vide(q)?'Il manque la question.':vide(r)?'Il manque la réponse.':!ch?'Choisis une matière et un chapitre.':'';if(g('cerr').textContent)return;R.carteM=mt;(R.carteC??={})[mt]=ch;saveR();await gardeCarte({id:uid(),mat:mt,ch,q,r,p:pid,u:Date.now()});dlg.close();pick([]);redraw();toast('Carte ajoutée à tes révisions')};
  maj();show(d);if(!q.img&&!q.txt)g('cqt').focus()}
/* Quand la question est prise sur la page, la réponse déjà choisie attend dans « suite » */
let suite=null;
async function mesCartes(){const l=(await lesCartes()).sort((a,b)=>b.u-a.u),d=el('<div><h2>Mes cartes</h2><p style="margin-bottom:12px"></p><div class="lc"></div><div class="row foot"><button class="b">Fermer</button><button class="b c">Réviser</button></div></div>'),[f,v]=d.querySelectorAll('.foot button');d.querySelector('p').textContent=l.length?'Elles sont mélangées à celles de Partiels L1 et reviennent au bon moment.':'Entoure une définition ou un schéma avec le lasso, puis touche Carte.';f.onclick=()=>dlg.close();v.disabled=!l.length;v.onclick=()=>{dlg.close();ouvrirCours('cartes',true)};
  d.querySelector('.lc').append(...l.map(k=>{const n=el('<div class="uc"><div class="face"></div><div class="face"></div><span></span><button class="ic" aria-label="Supprimer la carte"><svg class="i" viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg></button></div>'),[a,b,t,x]=n.children;voirFace(a,k.q);voirFace(b,k.r);t.textContent=(CHAPITRES[k.mat]||[]).find(c=>c[0]===k.ch)?.[1]||'';x.onclick=()=>ask('Supprimer cette carte ?','Elle disparaîtra aussi de Partiels L1.','Supprimer',async()=>{await jeteCarte(k.id);mesCartes()});return n}));show(d)}

/* ---------- Barre d'outils ---------- */
const ICO={plume:'<path d="M12 3l5 9-3 6h-4l-3-6zM12 3v8M9 21h6"/>',bille:'<path d="M5 19l1-4L16 5l3 3L9 18z"/>',feutre:'<path d="M8 21v-8l2-3h4l2 3v8M10 10V5l4-2v7"/>',pinceau:'<path d="M20 3l-7 8M13 11c-6-2-5 5-9 8 5 3 12 0 11-6z"/>',crayon:'<path d="M4 20l2-6L17 3l4 4L10 18zM14 6l4 4"/>',fluo:'<path d="M9 11l7-8 5 5-8 7zM9 11l4 4-2 3H5zM3 22h12"/>',gomme:'<path d="M3 15L13 4l8 7-9 9H8zM8 10l7 7"/>',lasso:'<path d="M7 16c-6-3-5-12 5-12s13 9 4 12c-5 1-9-1-9 1s3 2 2 4" stroke-dasharray="3 3.500"/>',texte:'<path d="M5 7V4h14v3M12 4v16M9 20h6"/>',forme:'<path d="M3 12h9v9H3zM17 3l5 8H12z"/><circle cx="18" cy="17" r="3.500"/>',schema:'<path d="M8 3h8v5H8zM2 16h8v5H2zM14 16h8v5h-8zM12 8v4M6 16v-4h12v4"/>'};
ICO.dictee='<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0014 0M12 18v3"/>';
const PLAT='<path d="M8 2h8l-1.500 9h-5zM9.500 11v10h5V11M12 2v5"/>';Object.assign(ICO,{gel:ICO.bille,fin:ICO.bille,italique:PLAT,gothique:PLAT,calame:PLAT,anglaise:ICO.plume,ronde:ICO.plume,encre:ICO.pinceau,couleur:ICO.crayon,fusain:ICO.crayon,craie:ICO.crayon,aqua:'<path d="M12 3c4 5 6 8 6 11a6 6 0 01-12 0c0-3 2-6 6-11zM9 14a3 3 0 003 3"/>',neon:'<path d="M4 15c3-10 6-10 8-3s5 7 8-3M12 2v2M4 5l1.500 1.500M20 5l-1.500 1.500"/>',arc:'<path d="M3 18a9 9 0 0118 0M7 18a5 5 0 0110 0M11 18a1 1 0 012 0"/>',double:'<path d="M4 14c4-8 12 4 16-4M4 19c4-8 12 4 16-4"/>',tirets:'<path d="M3 17l4-3M10 12l4-3M17 7l4-3"/>',perles:'<path d="M5 17h.01M10 13h.01M15 9h.01M20 5h.01" stroke-width="4"/>',regle:'<path d="M3 16L16 3l5 5L8 21zM7 12l2 2M10 9l2 2M13 6l2 2"/>',cache:'<path d="M3 12s3.500-6 9-6 9 6 9 6-3.500 6-9 6-9-6-9-6zM4 20L20 4"/>',tous:'<path d="M12 5v14M5 12h14"/>'});
const pens=$('pens'),swc=c=>c==='ink'?(dark?'#f4f2ff':'#1c1830'):okHex(c)?c:'#888888';
pens.append(...['plume','bille','feutre','pinceau','crayon',...PLUS,'fluo','tous','gomme','regle','lasso','cache','texte','forme','schema','dictee'].filter(k=>T[k]||k==='tous').map(k=>el(`<button class="tl" data-v="${k}" aria-label="${T[k]?.n||'Tous les stylos'}" title="${T[k]?.n||'Tous les stylos'}"><svg class="i" viewBox="0 0 24 24">${ICO[k]}</svg>${T[k]?.c?'<i></i>':''}</button>`)));
pens.onclick=e=>{const b=e.target.closest('[data-v]');if(!b)return;const k=b.dataset.v;if(k==='schema')return schemas();if(k==='dictee')return dicter();if(k==='tous')return tousStylos();if(k==='regle')return basculeRegle();if(k==='forme'&&tool==='forme')return shapes();setTool(k)};
$('dock').addEventListener('mousedown',e=>{if(ta&&!e.target.closest('input'))e.preventDefault()});
function setTool(k){if(ta)commitText();if(revi.on){revi.on=false;redraw()}tool=k;if(k!=='lasso')suite=null;if(T[k].c)lastInk=k;if(k!=='lasso')pick([]);keep();options();over()}
const chip=(t,on,f)=>{const b=el('<button class="chip"></button>');b.textContent=t;if(on!==null)b.setAttribute('aria-pressed',on);b.onclick=f;return b};
function options(){press(pens,tool);for(const b of pens.children){const v=b.dataset.v;b.hidden=v!==tool&&(PLUS.includes(v)?!R.plus.includes(v):R.hide.includes(v));b.querySelector('i')?.style.setProperty('--k',swc(T[v].c))}pens.querySelector('[data-v=regle]').setAttribute('aria-pressed',rg.on);
  if(revi.on)return optsRevision();
  const o=$('opts'),t=T[tool],out=[el(`<b>${t.n}</b>`)],sc=o.scrollLeft;
  if(tool==='gomme')out.push(chip('Précise',exact,()=>{exact=true;keep();options()}),chip('Trait entier',!exact,()=>{exact=false;keep();options()}));
  if(tool==='gomme')out.push(chip('Surligneur seul',!!t.fs,()=>{t.fs=!t.fs;options()}),chip('Vider la page',null,()=>items.length&&ask('Vider la page ?','Tu pourras annuler avec la flèche.','Vider',()=>{setItems([]);pick([]);redraw()})));
  if(tool==='fluo')out.push(chip('Trait droit',!!R.droit,()=>{R.droit=!R.droit;saveR()}));
  if(tool==='forme')out.push(chip(SH[t.k]+' ▾',null,shapes),chip('Remplir',!!t.fill,()=>{t.fill=!t.fill;keep();options()}),chip('Pointillés',!!t.dash,()=>{t.dash=!t.dash;keep();options()}));
  if(tool==='cache')out.push(el('<span style="padding:0 8px;font-size:15px">Passe sur un mot pour le cacher</span>'),chip('Réviser la page',null,()=>reviser(true)));
  if(tool==='lasso'&&suite)out.push(el('<span style="padding:0 8px;font-size:15px">Entoure la question</span>'));
  if(tool==='lasso'&&clip)out.push(chip('Coller',null,()=>paste(clip)));
  const setC=c=>{t.c=c;if(ta){ta.o.c=c;placeText();ta.e.focus()}keep();options()};
  if(t.c||tool==='lasso'){const u=tool==='lasso'?T[lastInk]:t,list=tool==='fluo'?FLUO:R.inks,sw=tool==='lasso'?c=>{u.c=c;keep();options();if(sel.length)$('sel').querySelector('[data-a=color]').click()}:setC;
    out.push(...(list.includes(u.c)?list:[...list,u.c]).map(c=>{const b=el(`<button class="sw" style="--k:${swc(c)}" aria-label="${c==='ink'?'Encre automatique':'Couleur '+swc(c)}" aria-pressed="${u.c===c}"><i></i></button>`);b.onclick=()=>sw(c);return b}));
    const m=el('<input type="color" id="mix" aria-label="Autre couleur" title="Autre couleur">');m.value=swc(u.c);m.oninput=()=>{u.c=m.value;if(ta){ta.o.c=m.value;placeText()}};m.onchange=()=>sw(m.value);out.push(m)}
  if(t.w){const r=el(`<input type="range" id="wid" min="${t.a}" max="${t.b}" step="1" value="${t.w}" aria-label="Taille">`),d=el('<span id="dot"><i></i></span>'),f=()=>{const s=Math.min(40,Math.max(2,t.w*(tool==='texte'?.4:.5)));d.firstChild.style.cssText=`width:${s}px;height:${s}px`};r.oninput=()=>{t.w=+r.value;f();if(ta){ta.o.s=t.w;placeText()}};r.onchange=()=>{keep();ta?.e.focus()};f();out.push(r,d)}
  if(t.ang!=null){const r=el(`<label class="ang">Angle<input type="range" min="0" max="175" step="1" value="${t.ang}" aria-label="Angle du bec"></label>`),i=r.querySelector('input');i.oninput=()=>t.ang=+i.value;i.onchange=keep;out.push(r)}
  o.replaceChildren(...out);o.scrollLeft=sc}
const fondP=(c,w,h)=>{c.fillStyle=R.theme==='clair'?'#ffffff':'#101016';c.fillRect(0,0,w,h)},enP=f=>{const s=dark;dark=R.theme!=='clair';f();dark=s};
function shapes(){const d=el('<div><h2>Formes</h2></div>');for(const[t,l]of Object.entries(FAM)){const g=el('<div class="grid"></div>');d.append(el(`<h3>${t}</h3>`),g);g.append(...Object.entries(l).map(([k,n])=>{const b=el(`<button class="opt" data-v="${k}"></button>`),et=['acc','parenth','crochet','excl','interr'].includes(k),pl=['onde','ressort','equil','cote','ligne','fleche','fleche2','courbe'].includes(k);b.append(mini(90,64,c=>enP(()=>{fondP(c,90,64);draw(c,{t:'f',k,x:et?35:pl?14:20,y:pl&&!/ligne|fleche/.test(k)?20:10,X:et?55:pl?76:70,Y:pl&&!/ligne|fleche/.test(k)?44:54,c:T.forme.c,w:2.200,f:T.forme.fill})})),n);b.onclick=()=>{T.forme.k=k;dlg.close();setTool('forme')};return b}))}press(d,T.forme.k);show(d)}
let catS='Animés';
function schemas(){const d=el('<div><h2>Ajouter</h2><p style="margin:0 0 14px">Pose un modèle, déplace-le et redimensionne-le, puis touche Animer pour régler ceux qui bougent. Dans les modèles fixes, l’outil Texte change les mots.</p><div class="chips"></div><div class="grid" style="margin-top:16px;grid-template-columns:repeat(auto-fill,minmax(132px,1fr))"></div></div>'),h=d.querySelector('.chips'),g=d.querySelector('.grid');
  const im=el('<button class="chip">Une image</button>');im.onclick=()=>{dlg.close();insererImage()};
  const montre=k=>{catS=k;g.replaceChildren();if(k==='Animés')return tuiles(g,CATA['Animés']);const viv=Object.keys(ANIM.D).filter(n=>ANIM.D[n].cat===k);if(viv.length)tuiles(g,viv);g.append(...CAT[k].map(n=>{const b=el('<button class="opt"></button>');b.append(mini(150,112,c=>enP(()=>{fondP(c,150,112);c.translate(5,6);c.scale(.2,.2);schema(n,'ink',7).forEach(i=>draw(c,i))})),n);if(ANIM.D[n])b.lastChild.textContent=n+' (fixe)';b.onclick=()=>poserSchema(n);return b}))};
  chipset(h,Object.fromEntries(['Animés',...Object.keys(CAT)].map(k=>[k,k])),catS,montre);h.append(im);montre(catS);show(d)}
function poserSchema(n){dlg.close();const a=schema(n,T.forme.c),s=Math.min(1,W/z*.8/700,H/z*.6/500),cx=Math.max(350*s+20,Math.min(PW-350*s-20,(W/2-ox)/z)),cy=Math.max(250*s+20,Math.min(PH-250*s-20,(H/2-oy)/z)),m=a.map(i=>move(i,0,0,s,s,cx-350*s,cy-250*s));setTool('lasso');setItems([...items,...m]);pick(m);redraw()}

/* ---------- Pages, feuille, export ---------- */
$('bPaper').onclick=()=>{if(meta().bg)return papierPdf();const m=meta(),on=()=>{dark=isDark(m.t,book.color);putBook(book);redraw();options()};const f=el('<div class="row foot"><button class="b">Appliquer à tout le cahier</button><button class="b c">OK</button></div>');f.children[0].onclick=()=>{for(const p of book.pages){p.p=m.p;p.t=m.t;p.g=m.g}book.p=m.p;book.t=m.t;book.g=m.g;on();dlg.close();toast('Papier appliqué à toutes les pages')};f.children[1].onclick=()=>dlg.close();show(el('<h2>Papier de cette page</h2>'),paperPick(m,()=>book.color,on),f)};
function paint(c,m,its,s){const d=dark,o=PH;dark=isDark(m.t,book.color);PH=m.h||PH0;c.scale(s,s);c.beginPath();c.rect(0,0,PW,PH);c.clip();paper(c,m.p,m.t,book.color,m.g);dessineFond(c,m);dessous(its).forEach(i=>i.t!=='m'&&draw(c,i));dark=d;PH=o}
let clair=false;const shot=(m,its,s)=>{const c=document.createElement('canvas'),h=m.h||PH0;if(clair)m={...m,t:'papier',inv:0};s=Math.min(s,Math.sqrt(15e6/(PW*h)));c.width=Math.round(PW*s);c.height=Math.round(h*s);paint(c.getContext('2d'),m,its,s);return c};
const blob=(c,t,q)=>new Promise(r=>c.toBlob(r,t,q));
let dl=null;
$('bExp').onclick=()=>{commitText();const d=el('<div><h2>Exporter</h2><p></p><h3>Fond</h3><div class="chips"></div><div class="row foot"><button class="b c">Cette page en image</button><button class="b c">Tout le cahier en PDF</button></div><h3>Pour un autre iPad ou un autre site</h3><p style="margin-bottom:12px">Le cahier reste modifiable : on l’ouvre avec Transférer dans Mes cahiers.</p><button class="b" id="eMod">Cahier modifiable</button></div>'),[a,b]=d.querySelectorAll('.foot button'),msg=d.querySelector('p');chipset(d.querySelector('.chips'),{0:'Comme à l’écran',1:'Blanc, pour imprimer'},+clair,v=>clair=v==='1');if(!dl){msg.textContent='L’export n’est pas disponible dans cette vue. Ouvre la page dans Claude pour enregistrer un fichier.';a.disabled=b.disabled=true}
  const name=book.name.replace(/[^\p{L}\p{N} _.-]/gu,'').trim()||'Cahier';
  const go=async(f,n)=>{a.disabled=b.disabled=true;msg.textContent='Préparation…';try{await dl.save({filename:n,data:await f()});dlg.close();toast('Fichier exporté')}catch(e){msg.textContent=e?.code==='declined'?'Export annulé.':'L’export n’a pas marché. Réessaie dans un instant.';a.disabled=b.disabled=false}};
  const em=d.querySelector('#eMod');em.disabled=!dl;em.onclick=()=>sauver([book],false);
  a.onclick=()=>go(()=>blob(shot(meta(),items,1.600),'image/png'),`${name} page ${pi+1}.png`);
  b.onclick=()=>go(async()=>{const enc=new TextEncoder(),parts=[],off=[];let len=0;const w=x=>{const u=typeof x==='string'?enc.encode(x):x;parts.push(u);len+=u.length},obj=(n,s)=>{off[n]=len;w(n+' 0 obj\n'+s+'\nendobj\n')},N=book.pages.length;w('%PDF-1.4\n');
    obj(1,'<</Type/Catalog/Pages 2 0 R>>');obj(2,`<</Type/Pages/Count ${N}/Kids[${book.pages.map((_,i)=>3+i*3+' 0 R').join(' ')}]>>`);
    for(let i=0;i<N;i++){msg.textContent=`Page ${i+1} sur ${N}…`;const m=book.pages[i],its=i===pi?items:(await getPage(m.id))?.items;if(!its&&i!==pi&&(await lget('pg:'+m.id))===undefined&&cloudErr)throw 0;await fond(m);await images(its);const c=shot(m,its||[],1.500),j=new Uint8Array(await(await blob(c,'image/jpeg',.9)).arrayBuffer()),k=3+i*3,ht=Math.round(595*(m.h||PH0)/PW),s=`q 595 0 0 ${ht} 0 0 cm /I Do Q`;
      obj(k,`<</Type/Page/Parent 2 0 R/MediaBox[0 0 595 ${ht}]/Resources<</XObject<</I ${k+2} 0 R>>>>/Contents ${k+1} 0 R>>`);obj(k+1,`<</Length ${s.length}>>stream\n${s}\nendstream`);off[k+2]=len;w(`${k+2} 0 obj\n<</Type/XObject/Subtype/Image/Width ${c.width}/Height ${c.height}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${j.length}>>stream\n`);w(j);w('\nendstream\nendobj\n');c.width=0}
    const x=len,n=off.length;w(`xref\n0 ${n}\n0000000000 65535 f \n`+off.slice(1).map(o=>String(o).padStart(10,'0')+' 00000 n \n').join('')+`trailer<</Size ${n}/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`);return new Blob(parts,{type:'application/pdf'})},name+'.pdf');show(d)};

/* ---------- PDF et images : chaque page importée devient le fond d'une page de notes ---------- */
const imgs=new Map();
const putImg=(id,b)=>new Promise((ok,non)=>{if(!idb)return non({code:'place'});try{const t=idb.transaction('kv','readwrite');t.objectStore('kv').put(b,'img:'+id);t.oncomplete=()=>ok();t.onerror=t.onabort=()=>non({code:'place'})}catch{non({code:'place'})}});
const getImg=id=>kv('readonly',s=>s.get('img:'+id));
const bitmap=async b=>{try{return await createImageBitmap(b)}catch{const i=new Image();i.src=URL.createObjectURL(b);await i.decode();URL.revokeObjectURL(i.src);return i}};
async function fond(m){if(!m?.bg)return;const c=imgs.get(m.id);if(c){imgs.delete(m.id);imgs.set(m.id,c);return}const b=await getImg(m.id);if(!b)return;const g=await bitmap(b);imgs.set(m.id,g);for(const k of imgs.keys()){if(imgs.size<=3)break;if(k!==pid&&k!==m.id){imgs.get(k).close?.();imgs.delete(k)}}}
function dessineFond(c,m){const g=m.bg&&imgs.get(m.id);if(!g)return;c.save();c.drawImage(g,0,0,PW,m.bh);if(m.inv){c.globalCompositeOperation='difference';c.fillStyle='#fff';c.fillRect(0,0,PW,m.bh)}c.restore()}
let pdfLib=null;const chargerPdf=()=>pdfLib??=new Promise((ok,non)=>{const s=document.createElement('script');s.src='pdf/pdf.min.js';s.onload=()=>{pdfjsLib.GlobalWorkerOptions.workerSrc='pdf/pdf.worker.min.js';ok(pdfjsLib)};s.onerror=()=>{pdfLib=null;non({code:'reseau'})};document.head.append(s)});
const choisir=f=>{const i=el('<input type="file" accept="application/pdf,.pdf,image/*,.json,application/json" multiple hidden>');i.onchange=()=>{i.remove();if(i.files.length)f([...i.files])};i.addEventListener('cancel',()=>i.remove());document.body.append(i);i.click()};
async function importer(fs,st){const js=fs.find(f=>/\.json$/i.test(f.name));if(js)return restaurer(js);let stop=false;const d=el('<div><h2>Import en cours</h2><p></p><div class="row foot"><button class="b">Annuler</button></div></div>'),msg=d.querySelector('p'),arret=()=>stop=true;d.querySelector('button').onclick=()=>dlg.close();show(d);dlg.addEventListener('close',arret,{once:true});msg.textContent='Ouverture du fichier…';
  const faites=[],c=document.createElement('canvas'),x=c.getContext('2d');
  const garder=async()=>{const id=uid(),h=Math.round(PW*c.height/c.width),b=await new Promise(r=>c.toBlob(r,'image/jpeg',.86));if(!b)throw 0;await putImg(id,b);faites.push({id,p:'blanc',t:'papier',g:1,bg:1,bh:h,h});const m=document.createElement('canvas');m.width=240;m.height=300;const y=m.getContext('2d');y.fillStyle='#fff';y.fillRect(0,0,240,300);y.drawImage(c,0,0,240,240*c.height/c.width);await lset('min:'+id,m.toDataURL('image/jpeg',.8));return id};
  const taille=(w,h)=>{const s=Math.min(2200/w,Math.sqrt(12e6/(w*h)));c.width=Math.round(w*s);c.height=Math.round(h*s);x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);return s};
  try{for(const f of fs){if(stop)throw{code:'stop'};
      if(/pdf$/i.test(f.type)||/\.pdf$/i.test(f.name)){const L=await chargerPdf(),doc=await L.getDocument({data:new Uint8Array(await f.arrayBuffer()),isEvalSupported:false}).promise;
        for(let i=1;i<=doc.numPages;i++){if(stop)throw{code:'stop'};msg.textContent=`${f.name} : page ${i} sur ${doc.numPages}`;const p=await doc.getPage(i),v=p.getViewport({scale:1}),s=taille(v.width,v.height);await p.render({canvasContext:x,viewport:p.getViewport({scale:s})}).promise;const tx=(await p.getTextContent().catch(()=>({items:[]}))).items.map(i=>i.str).join(' ').trim(),gid=await garder();if(tx)await lset('txt:'+gid,tx);p.cleanup()}doc.destroy()}
      else{msg.textContent=f.name;const g=await bitmap(f);const s=taille(g.width,g.height);x.drawImage(g,0,0,c.width,c.height);g.close?.();await garder()}}
    if(stop)throw{code:'stop'};if(!faites.length)throw 0;dlg.removeEventListener('close',arret);dlg.close();c.width=0;const n=faites.length;
    if(st){const nom=st.name||fs[0].name.replace(/\.[^.]+$/,'').slice(0,60)||'PDF';const b={id:uid(),name:nom,mat:st.m,color:st.c,forme:st.f,p:st.p,t:st.t,g:st.g,pages:faites};putBook(b);enter(b)}
    else{book.pages.splice(pi+1,0,...faites);putBook(book);await openPage(pi+1)}
    toast(n+(n>1?' pages importées':' page importée')+', tu peux écrire dessus')
  }catch(e){dlg.removeEventListener('close',arret);for(const p of faites){ldel('img:'+p.id);ldel('min:'+p.id)}if(e?.code==='stop')return toast('Import annulé');
    msg.textContent=e?.name==='PasswordException'?'Ce PDF est protégé par un mot de passe. Enlève-le, puis réessaie.':e?.code==='place'?'Plus assez de place sur cet appareil pour ce fichier.':e?.code==='reseau'?'Le lecteur de PDF n’a pas pu se charger. Connecte-toi à Internet et réessaie.':'Ce fichier n’a pas pu être lu. Essaie un autre PDF ou une image.';d.querySelector('h2').textContent='Import impossible';d.querySelector('button').textContent='OK'}}
function papierPdf(){const m=meta(),d=el('<div><h2>Fond de cette page</h2><div class="chips"></div><div class="row foot"><button class="b">Appliquer à toutes les pages importées</button><button class="b c">OK</button></div></div>'),met=(p,v)=>{p.inv=v?1:0;p.t=v?'nuit':'papier'},[tout,ok]=d.querySelectorAll('.foot button'),maj=()=>{dark=isDark(m.t,book.color);putBook(book);touche=true;redraw();options()};
  chipset(d.querySelector('.chips'),{0:'Comme l’original',1:'Sombre (couleurs inversées)'},m.inv?1:0,v=>{met(m,v==='1');maj()});tout.onclick=()=>{for(const p of book.pages)if(p.bg)met(p,m.inv);maj();dlg.close();toast('Appliqué à tout le cahier')};ok.onclick=()=>dlg.close();show(d)}

/* ---------- Dictée ---------- */
/* Apple coupe la reconnaissance vocale dans les apps de l'écran d'accueil : là, on ouvre un texte et le micro du clavier prend le relais. */
let dic=null;const Reco=window.SpeechRecognition||window.webkitSpeechRecognition,auClavier=()=>!Reco||navigator.standalone===true||dicter.ko;
function placeDictee(){const m=meta(),bas=items.length&&!m.bg?Math.max(...items.map(i=>bb(i)[3]))+36:0;let y=bas;if(m.bg)y=(padT()+40-oy)/z;else if(!bas)y=110;y=Math.max(60,Math.min(PH-120,y));return{x:90,y}}
function dicter(){if(dic)return finDictee();commitText();pick([]);const{x,y}=placeDictee();if(auClavier()){const s=padT()+30;if(oy+y*z>H*.4||oy+y*z<s){oy=s-y*z;redraw()}openText(x,y+T.texte.w*.65,null,PW-180);toast('Touche le micro du clavier, puis parle');return}
  dic={x,y,fini:'',vu:'',id:null,page:pid,t0:0};$('dic').hidden=false;$('dicT').textContent='Je t’écoute…';$('dicL').textContent=R.lang==='en-US'?'EN':'FR';ecouter()}
function ecouter(){const D=dic,r=D.r=new Reco();r.lang=R.lang||'fr-FR';r.continuous=true;r.interimResults=true;D.vu='';D.t0=Date.now();
  r.onresult=e=>{if(dic!==D)return;let f='',t='';for(const q of e.results)q.isFinal?f+=q[0].transcript+' ':t+=q[0].transcript;D.vu=f+t;$('dicT').textContent=(t||f).trim().slice(-90);if(f)poser(D,f)};
  r.onerror=e=>{if(dic!==D)return;if(/not-allowed|service|language/.test(e.error)){dicter.ko=true;finDictee();toast('Micro bloqué ici. Touche encore Dictée pour passer par le clavier')}else if(e.error==='network'){finDictee();toast('La dictée a besoin d’Internet ici')}else if(e.error==='audio-capture'){finDictee();toast('Aucun micro trouvé')}};
  r.onend=()=>{if(D.vu){poser(D,D.vu);D.fini=D.txt;D.vu=''}if(dic===D&&!D.stop)Date.now()-D.t0<400?finDictee():ecouter()};
  try{r.start()}catch{dicter.ko=true;finDictee()}}
/* Le texte avance pendant que tu parles ; tu peux écrire au stylet en même temps */
function poser(D,brut){if(!book)return;if(pid!==D.page){if(D.stop)return;Object.assign(D,{page:pid,id:null,fini:'',...placeDictee()})}
  let t=(D.fini+' '+brut).replace(/(^|\s)(à la ligne|nouvelle ligne|new line)(?=[\s,.]|$)[\s,.]*/gi,'\n').replace(/[ \t]+/g,' ').trim();t=t.replace(/(^|\n)(\p{Ll})/gu,(m,a,b)=>a+b.toUpperCase());if(!t||t===D.txt&&D.id)return;D.txt=t;
  const o=items.find(i=>i.i===D.id),n={t:'t',i:D.id||uid(),x:D.x,y:D.y,W:PW-180,s:T.texte.w,c:T.texte.c,...o,v:t};if(o)setItems(items.map(i=>i===o?n:i),1);else{D.id=n.i=uid();setItems([...items,n])}if(!act)grandir([n]);redraw()}
function finDictee(){const D=dic;if(!D)return;D.stop=true;dic=null;$('dic').hidden=true;try{D.r.stop()}catch{}}
$('dicX').onclick=finDictee;$('dicL').onclick=()=>{R.lang=R.lang==='en-US'?'fr-FR':'en-US';saveR();$('dicL').textContent=R.lang==='en-US'?'EN':'FR';try{dic?.r.stop()}catch{}};

/* ---------- Lien avec Partiels L1 (seulement sur le site, où les deux apps partagent leurs données) ---------- */
const MATN={ma:'Mathématiques',ph:'Physique',me:'Mécanique',ch:'Chimie',bi:'Biologie',in:'Informatique',ig:'Ingénierie',an:'Anglais scientifique',sc:'Sens critique et méthode',mb:'Maths à son rythme',en:'Sciences et énergie',lu:'Sciences et lumière',co:'Codage et information'};
const cours=$('cours'),cadre=$('cadre');let plein=false,ici={};
/* Miniature lue par Partiels L1 pour montrer tes pages dans la matière ou le chapitre */
function miniature(){touche=false;if(!window.SITE||!book||!pid)return;try{const c=document.createElement('canvas');c.width=240;c.height=300;paint(c.getContext('2d'),meta(),items,240/PW);lset('min:'+pid,c.toDataURL('image/jpeg',.8))}catch{}}
function ouvrirCours(h,grand){if(!window.SITE)return;plein=!!grand;const u='../#'+(h||'accueil');cours.hidden=false;$('nCours').setAttribute('aria-current','page');
  try{if(cadre.contentWindow.location.pathname==='/'&&cadre.src)cadre.contentWindow.location.hash=h||'accueil';else cadre.src=u}catch{cadre.src=u}disposer()}
function fermerCours(){cours.hidden=true;$('nCours').removeAttribute('aria-current');disposer()}
function disposer(){const on=!cours.hidden;cours.classList.toggle('plein',plein||!book);$('ed').classList.toggle('partage',on&&!plein&&!!book);$('cGrand').hidden=!book;S.on=!on&&!book&&vue==='hub';S.go();cadre.contentDocument?.documentElement.classList.toggle('dansnotes',true);entete()}
/* Chapitre affiché dans le panneau */
function entete(){ici={};try{const d=cadre.contentDocument,h=cadre.contentWindow.location.hash.slice(1),m=h.match(/^([mc])-(.+)$/);if(m){const t=d.querySelector('#vue h1')?.textContent||'';if(m[1]==='c')ici={ch:m[2],titre:t,mat:d.querySelector('#vue [data-go^="m-"]')?.dataset.go.slice(2)};else ici={mat:m[2]}}}catch{}
  const l=$('cLier');l.hidden=!book&&!ici.mat;if(book){l.hidden=!ici.ch;l.textContent=meta().ch===ici.ch?'Chapitre lié':'Lier à cette page';l.setAttribute('aria-pressed',meta().ch===ici.ch)}else{l.textContent=ici.ch?'Prendre des notes':'Mes notes';l.setAttribute('aria-pressed','false')}}
$('cLier').onclick=()=>{if(!book)return demande(ici.ch?`e-${ici.mat}-${ici.ch}`:`n-${ici.mat}`,ici.titre);const m=meta();if(m.ch===ici.ch){delete m.ch;delete m.ct}else{m.ch=ici.ch;m.ct=ici.titre}putBook(book);head2();entete();toast(m.ch?'Page liée au chapitre':'Lien retiré')};
$('cX').onclick=fermerCours;$('cGrand').onclick=()=>{plein=!plein;disposer()};
cadre.addEventListener('load',()=>{try{cadre.contentWindow.addEventListener('hashchange',()=>setTimeout(entete,60))}catch{}setTimeout(disposer,120)});
$('nCours').onclick=()=>{const b=vue==='hub'&&hubL[Math.round(S.pos)];ouvrirCours(b?.mat?'m-'+b.mat:'',true)};
$('bCours').onclick=()=>{if(!cours.hidden)return fermerCours();ouvrirCours(meta().ch?'c-'+meta().ch:book.mat?'m-'+book.mat:'')};
const nouveauMat=m=>{const c=PAL[m][1];return{id:uid(),name:MATN[m],mat:m,color:c,forme:FORMES_N[m]?m:'pe',p:R.p,t:R.t,g:R.g,pages:[{id:uid(),p:R.p,t:R.t,g:R.g}]}};
/* Demandes venues de Partiels L1 : p-page, n-matière, e-matière-chapitre */
async function demande(h,titre){const m=h.match(/^(p|n|e)-([\w]+)(?:-([\w]+))?$/);if(!m)return;const[,k,a,ch]=m;commitText();
  if(k==='p'){const b=actifs().find(b=>b.pages.some(p=>p.id===a));if(!b)return toast('Cette page n’existe plus');fermerCours();b.at=b.pages.findIndex(p=>p.id===a);if(book===b)openPage(b.at);else{if(book)await leave();enter(b)}return}
  if(!MATN[a])return;let b=actifs().find(b=>b.mat===a),neuf=!b;if(neuf){b=nouveauMat(a);putBook(b)}
  if(k==='e'){let i=b.pages.findIndex(p=>p.ch===ch);if(i<0){const l=b.pages[b.pages.length-1],vide=neuf||(b.pages.length===1&&!(await getPage(l.id))?.items.length&&!l.ch);if(!vide)b.pages.push({id:uid(),p:b.p,t:b.t,g:b.g});i=b.pages.length-1;Object.assign(b.pages[i],{ch,ct:titre||''});putBook(b);toast('Nouvelle page liée au chapitre')}b.at=i}
  fermerCours();if(book===b)openPage(b.at||0);else{if(book)await leave();enter(b)}}
function lireLien(){const h=location.hash.slice(1);if(!/^[pne]-/.test(h))return;history.replaceState(null,'',location.pathname);let t='';try{t=localStorage.getItem('cahiers-titre')||''}catch{}demande(h,t)}
if(window.SITE){$('nCours').hidden=$('bCours').hidden=false;addEventListener('hashchange',lireLien);addEventListener('message',e=>{if(e.origin===location.origin&&typeof e.data?.cahiers==='string')demande(e.data.cahiers,String(e.data.titre||''))})}

/* ---------- Démarrage ---------- */
if(T[tool].c)lastInk=tool;
applyR();
document.fonts?.ready.then(()=>book&&redraw());document.fonts?.load?.('500 30px Figtree').catch(()=>{});
(async()=>{await openDB;for(const id of await lget('index')||[]){const b=await lget('nb:'+id);if(b)books.set(id,b)}shelf();voir('hub');if(window.SITE)lireLien();setTimeout(demandeAnim,600);
  const h=window.claude?.hot,start=d=>{const b=books.get(d?.b);if(b&&!b.del&&!book)enter(b)};h?.snapshot?.(()=>{store();return{b:book?.id}});h?.ready?h.ready(start):start(h?.data);
  if(window.SITE)SITE({el,show,dlg,toast,$,pret:x=>dl=x});
  connect().catch(()=>{cloudErr=true});window.claude?.use?.('downloads').then(x=>x&&(dl=x)).catch(()=>{})})();
}
