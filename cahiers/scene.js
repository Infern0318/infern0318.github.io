/* Scène WebGL : un nuage de points qui prend la forme de chaque matière. SCENE.pos est la position du swipe (0, 1, 1,4…). */
window.PAL={ma:['#070b26','#5f80ff','#8fe6ff'],ph:['#220b04','#ff7a3c','#ffd494'],me:['#111b04','#b9ee45','#f6ffd6'],ch:['#25051b','#ff4f97','#ffbda6'],bi:['#031b11','#36d98a','#dcfa86'],in:['#130830','#9c70ff','#ffa3ea'],ig:['#1e1503','#ffc043','#fff1c4'],an:['#240706','#ff5c4d','#ffe2cf'],sc:['#15130f','#d8c7a4','#ffffff'],en:['#260a02','#ff5f2b','#ffd84f'],mb:['#080c30','#8291ff','#ffc9ef'],lu:['#02171f','#48d9ff','#ffffff'],co:['#021c1a','#2ed3c1','#cfffee'],pe:['#101014','#a9a9bd','#ffffff']};
{
const N=innerWidth<700?11000:16000,{sin,cos,PI,random:R,sqrt,abs,floor,hypot}=Math,TT=2*PI,g=()=>(R()+R()+R()-1.5)/1.5;
const tube=(p,r)=>{const a=R()*TT,b=Math.acos(2*R()-1),q=r*Math.cbrt(R());return[p[0]+q*sin(b)*cos(a),p[1]+q*sin(b)*sin(a),p[2]+q*cos(b)]};
const boule=(r,c=[0,0,0])=>{const a=R()*TT,z=2*R()-1,q=sqrt(1-z*z);return[c[0]+r*q*cos(a),c[1]+r*z,c[2]+r*q*sin(a)]};
const seg=(a,b,u)=>a.map((x,i)=>x+(b[i]-x)*u);
const arete=(s,e)=>{const x=floor(R()*3),v=[0,0,0].map(()=>R()<.5?-s:s);v[x]=(2*R()-1)*s;return tube(v,e)};
const ech=(r,s,p=[0,0,0])=>boule(1).map((x,i)=>x*r*(s[i]??1)+p[i]),cer=(r,e,z=0)=>{const a=R()*TT;return tube([r*cos(a),r*sin(a),z],e)},pen=(p,a)=>[p[0],p[1]*cos(a)-p[2]*sin(a),p[1]*sin(a)+p[2]*cos(a)];
/* Chaque forme renvoie [x, y, z, teinte 0..1 (ou 1+teinte pour l'arc-en-ciel), pièce]. La pièce (1 à 9) reçoit son mouvement dans BOUGE ; 10 = vague, 11 = lumière qui file, 12 = étoiles qui tombent. */
const F={
ma(i){const n=floor(sqrt(N)),x=(i%n)/n*2-1,z=floor(i/n)/n*2-1,d=hypot(x,z)*11,y=d<.01?1:sin(d)/d;return hypot(x,z)>1.02?[...boule(1.35+R()*.5),R()]:[x*1.15,y*.95-.18,z*1.15,Math.min(1,abs(y)*1.7),10]},
ph(){const u=R();if(u<.46){const p=boule(.56),k=sin(p[1]*13+sin(p[0]*5)*.7);return[...p,k>.35?.75:hypot(p[0]-.35,p[1]+.12)<.16&&p[2]>0?1:.12+R()*.15,1]}if(u<.53)return[...boule(.12),1,3];const v=R(),a=(v<.3?floor(R()*7)/7+R()*.05:R())*TT,b=u<.72?.78+R()*.13:u<.96?.97+R()*.2:1.24+R()*.015;return[b*cos(a),g()*.008,b*sin(a),u<.72?.9:.45+R()*.4,2]},
me(){const u=R(),k=floor(R()*5),px=(k-2)*.36,l=1.15,by=.72-l;if(u<.62)return[...boule(.175,[px,by,0]),k==4||k==0?1:.15+k*.12,k+1];if(u<.8){const z=R()<.5?-.34:.34;return[...tube(seg([px,.72,z],[px,by+.1,0],R()),.007),.6,k+1]}const z=R()<.5?-.34:.34,v=R();return v<.5?[...tube([(R()*2-1)*1.0,.72,z],.016),.9]:[...tube([R()<.5?-1:1,-.72+R()*1.44,z],.016),.9]},
ch(){const u=R();if(u<.2){const k=floor(R()*9),a=k*2.4,d=.15*sqrt(k/9);return[...boule(.085,[d*cos(a),d*sin(a),((k*5)%9/9-.5)*.2]),k%2?1:.35,1]}const k=floor(R()*3);if(u>.86)return[...boule(.085),1,2+k*2+floor(R()*2)];const a=R()*TT,p=tube([1.08*cos(a),.4*sin(a),0],.012),w=k*PI/3;return[p[0]*cos(w)-p[1]*sin(w),p[0]*sin(w)+p[1]*cos(w),p[2]+sin(a+k)*.35,.15+.3*R()]},
bi(){const u=R(),y=(R()*2-1)*1.25;if(u<.68){const s=u<.34?0:PI,a=y*4.4+s;return[...tube([.48*cos(a),y,.48*sin(a)],.055),s?.95:.1,1]}const q=(floor((y+1.25)*8)+.5)/8-1.25,a=q*4.4,v=R()*2-1;return[...tube([.48*cos(a)*v,q,.48*sin(a)*v],.018),v>0?.3:.75,1]},
in(){const u=R();if(u<.55)return[...arete(.82,.017),.15,1];if(u<.82)return[...arete(.44,.02),1,2];const s=()=>(floor(R()*5)-2)*.12;return[...tube([s(),s(),s()],.02),.7,3]},
ig(){const G=(r,n,cx,cy,o,h,k)=>{const a=R()*TT,d=sin(n*(a+o))>0?1:.8,u=R();let q=u<.45?r*d:u<.6?r*.3:r*(.3+R()*(d-.3));if(u>=.6&&u<.8&&abs(((a/TT*5)%1)-.5)>.36)q=r*(.3+R()*.45);else if(u>=.6&&u<.8)q=r*(.72+R()*(d-.72));return[cx+q*cos(a),cy+q*sin(a),u<.6?(R()*2-1)*h:(R()<.5?-h:h),u<.45?.9:u<.6?.6:.25,k]};return R()<.7?G(.82,11,-.26,-.2,0,.15,1):G(.42,6,.62,.571,-2.0375,.13,2)},
an(){const B=(cx,cy,cz,w,h,k)=>{const u=R(),r=.24;let x,y;if(u<.78){const a=R()*TT,e=.28,c=cos(a),s=sin(a);x=Math.sign(c)*abs(c)**e*w;y=Math.sign(s)*abs(s)**e*h;return[...tube([cx+x,cy+y,cz+(R()*2-1)*.1],.012),k]}if(u<.88){const v=R();return[...tube([cx-w*.55*(k>.5?-1:1)+v*.05,cy-h-v*.28*(1-0),cz],.05*(1-v)+.006),k]}const d=floor(R()*3)-1;return[...boule(.07,[cx+d*w*.45,cy,cz]),1-k*.4]};const o=R()<.62,p=o?B(-.2,.26,.12,.84,.5,.1):B(.4,-.5,-.25,.6,.34,1),pt=abs(p[3]-(o?.96:.6))<.001;return[...p,pt?(o?3:6)+Math.max(0,Math.min(2,Math.round((p[0]-(o?-.2:.4))/((o?.84:.6)*.45))+1)):o?1:2]},
sc(){const u=R(),a=R()*TT;if(u<.36){const x=R()*2-1,y=.62*(1-x*x)*(R()<.5?1:-1);return[...tube([x*1.2,y,-x*x*.3],.016),.3,2]}if(u<.8){const n=floor(a/TT*64)/64*TT,q=.2+R()*.27;return[q*cos(n),q*sin(n),.1-q*.2,.4+q,1]}if(u<.9)return[...tube([.48*cos(a),.48*sin(a),.02],.014),1,1];return[...boule(.15*sqrt(R()),[0,0,.1]),.05,1]},
en(){const u=R();if(u<.5)return[...boule(.52+g()*.02),.35+R()*.5,1];const k=floor(R()*18),p=boule(1),v=R()**1.6,a=k*2.399,z=1-2*(k+.5)/18,q=sqrt(1-z*z),d=[q*cos(a),z,q*sin(a)],l=.54+v*.75;return[d[0]*l+p[0]*.075*(1-v),d[1]*l+p[1]*.075*(1-v),d[2]*l+p[2]*.075*(1-v),1-v*.95,2+k%4]},
mb(){const a=R()*TT,r=.62+.27*cos(3*a);return[...tube([r*cos(2*a)*1.12,r*sin(2*a)*1.12,.4*sin(3*a)],.115+g()*.01),.5+.5*sin(a*3),1]},
lu(){const u=R();if(u<.46){const P=[[0,.72],[-.68,-.45],[.68,-.45]],k=floor(R()*3),s=R(),A=P[k],B=P[(k+1)%3],z=R()<.6?(R()<.5?-.28:.28):(R()*2-1)*.28,w=z===.28||z===-.28?s:R()<.8?floor(s*2):s;return[...tube([A[0]+(B[0]-A[0])*w,A[1]+(B[1]-A[1])*w,z],.013),1]}if(u<.6)return[...tube(seg([-1.5,-.32,0],[-.3,.12,0],R()),.014),1,11];const c=R(),v=R();return[.3+v*1.2,.12+v*(.12-c*.72)+g()*.01,g()*.03,1+c*.8,11]},
co(){const k=floor(R()*72),a=k/72*TT,h=.16+.34*abs(sin(k*.61)*cos(k*.23)+.35*sin(k*1.7)),u=R(),q=.52+h*u;if(R()<.12)return[...tube([.46*cos(a+R()*.1),.46*sin(a+R()*.1),0],.01),1,9];return[q*cos(a)*1.12+g()*.012,q*sin(a)*1.12+g()*.012,sin(a*2)*.18+g()*.04,u,1+k%8]},
pe(){const k=floor(R()*4),e=R()<.6;let x=R()*2-1,z=R()*2-1;if(e)R()<.5?x=Math.sign(x):z=Math.sign(z);else z=(floor((z+1)*4)+.5)/4-1;return[x*.62,(k-1.5)*.3,z*.8*(e?1:.8),k==3?1:.2+k*.15,k+1]},
/* Formes en plus */
ea(){const u=R();if(u<.3)return[...boule(.34),1,1];if(u<.5)return[...boule(.22),.15,R()<.5?2:3];if(u<.72)return[...cer(.68,.01),.6,4];if(u<.8)return[...boule(.062,(k=>[.68*cos(k),.68*sin(k),0])(floor(R()*6)*PI/3)),1,4];const k=R()<.5?5:6;return u<.93?[...cer(.46,.01),.25,k]:[...boule(.062,[.46,0,0]),1,k]},
so(){const u=R(),O=[.5,.72,.95,1.25];if(u<.26)return[...boule(.27+(R()<.25?R()*.05:0)),1,1];if(u<.56){const q=O[floor(R()*4)],a=R()*TT;return[...pen(tube([q*cos(a),0,q*sin(a)],.005),.5),.4]}const k=floor(R()*4);if(k==3&&R()<.45){const a=R()*TT,b=.17+R()*.06;return[b*cos(a),b*sin(a)*.3,b*sin(a),.9,5]}return[...boule([.055,.085,.075,.12][k]),[.3,.55,.15,.7][k],k+2]},
ga(){const u=R();if(u<.2)return[...ech(.26*Math.cbrt(R()),[1,.7,1]),1,1];const k=floor(R()*3),q=.12+R()**.8*1.2,a=k*TT/3+q*3.1+g()*.32;return[q*cos(a)+g()*.03,g()*.05*(1.4-q),q*sin(a)+g()*.03,Math.max(0,.75-q*.5+g()*.15),2]},
cr(){const a=R()*TT,z=2*R()-1,q=sqrt(1-z*z);return[.98*q*sin(a)**3*1.02,(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a))/16.500*q+.06,z*.42,.2+.7*R()*(z>0?1:.5),1]},
ho(){const u=R();if(u<.34)return[...cer(1.02,.022,R()<.5?-.07:.07),.3];if(u<.58){const k=floor(R()*12),a=k*PI/6,b=k%3?.88:.8;return[...tube([seg([b,0,0],[.95,0,0],R())[0]*sin(a),seg([b,0,0],[.95,0,0],R())[0]*cos(a),0],k%3?.014:.026),.85]}if(u<.7)return[...tube([0,R()*.5,0],.034),.6,1];if(u<.85)return[...tube([0,R()*.76,.02],.022),.75,2];if(u<.94)return[...tube([0,-.16+R()*1.0,.05],.008),1,3];return[...boule(.055),1]},
pa(){const u=R();if(u<.1)return[...tube([0,-.45+R()*.85,0],.05),1,3];if(u<.15){const v=R(),s=R()<.5?-1:1;return[...tube([s*v*.26,.4+v*.42-v*v*.08,.05],.01),1,3]}const s=R()<.5?1:-1,h=R()<.6,e=R(),q=e<.35?.96+R()*.04:sqrt(R()),a=R()*TT;let x=h?.52+.5*q*cos(a):.38+.36*q*cos(a),y=h?.4+.4*q*sin(a)+.32*(x-.5):-.38+.36*q*sin(a)-.25*(x-.3);x=Math.max(.03,x);const oc=h?hypot(x-.72,y-.52)<.13:hypot(x-.45,y+.42)<.1;return[s*x,y,g()*.01,oc?1:e<.35?.9:.15+.25*q,s>0?1:2]},
eo(){const u=R();if(u<.22)return[...tube([0,-1.25+R()*1.65,0],.045),.25];if(u<.3)return[...ech(.1,[1,1,1.8],[0,.4,.02]),1];if(u<.38){const a=R()*TT,q=sqrt(R())*.75;return[q*cos(a),-1.25+g()*.02,q*sin(a)*.6,.1]}const k=floor(R()*3)*TT/3,v=R(),w=.13*(1-v*.8)*(v<.08?v/.08:1),x=(R()-.35)*w,l=.08+v*.86;return[l*sin(k)+x*cos(k),l*cos(k)-x*sin(k),.2+x*.3,.55+.45*v,1]},
sa(){const u=R(),a=R()*TT,W=y=>.07+.5*Math.min(1,abs(y)/.8)**.75;if(u<.2){const y=R()<.5?-.88:.88,q=.64*sqrt(R());return[q*cos(a),y+g()*.03,q*sin(a),.35,1]}if(u<.28){const k=floor(R()*3)*TT/3;return[...tube([.6*cos(k),(R()*2-1)*.85,.6*sin(k)],.018),.35,1]}if(u<.5){const y=(R()*2-1)*.82;return[W(y)*cos(a),y,W(y)*sin(a),.15,1]}if(u<.72){const y=Math.cbrt(R())*.7,q=sqrt(R())*.62*y;return[q*cos(a),y,q*sin(a),1,2]}if(u<.94){const h=1-Math.cbrt(R()),q=sqrt(R())*.52*(1-h);return[q*cos(a),-.84+h*.45,q*sin(a),1,3]}return[g()*.012,-R()*.8,g()*.012,1,4]},
fu(){const u=R(),a=R()*TT;if(u<.16)return[(R()*2-1)*1.3,(R()*2-1)*1.4,(R()*2-1)*.7,R(),12];if(u<.62){const y=-.5+R()*1.4,q=.26*(y<.35?1-.12*((.35-y)/.85)**2:sqrt(Math.max(0,1-((y-.35)/.56)**2)));return[q*cos(a),y,q*sin(a),y>.5?1:hypot(q*cos(a),y-.28)<.11&&sin(a)>0?.95:.25,1]}if(u<.76){const k=floor(R()*3)*TT/3,v=R(),w=R();return[(.22+v*.27)*cos(k),-.5-v*.2+w*.42*(1-v),(.22+v*.27)*sin(k),.9,1]}const v=R(),q=.18*(1-v)*sqrt(R())+.01;return[q*cos(a),-.54-v*.75,q*sin(a),1-v*.5,2]},
li(){const u=R();if(u<.62){const s=R()<.5?-1:1,x=R(),e=R()<.45,z=e&&R()<.5?Math.sign(R()-.5):(R()*2-1),X=e&&R()<.5?1:x,l=(floor((z+1)*5)+.5)/5-1,c=floor(R()*4);return[...pen([s*X*.95,.16*sin(X*PI*.75)-.09*(1-X)-c*.022,(e?z:l*.86)*.68],.75),e?.25:.7]}if(u<.68)return[...pen(tube([0,-.09,(R()*2-1)*.68],.02),.75),1];const e=R()<.4,x=R(),z=R()*2-1;return[e&&R()<.5?.9:x*.9,.012,(e?(x<.5?Math.sign(z):z):((floor((z+1)*5)+.5)/5-1)*.86)*.66,e?.9:1,1+floor(R()*3)]},
fl(){const u=R();if(u<.13){const a=R()*TT,q=.24*sqrt(R());return[q*cos(a),q*sin(a)+.3,.06+.1*sqrt(Math.max(0,1-(q/.24)**2)),1,9]}if(u<.22){const v=R();return[...tube([.12*sin(v*2.6),.2-v*1.45,-.05],.022),.08]}if(u<.28){const v=R(),w=(R()*2-1)*.1*sin(v*PI),s=R()<.5?1:-1;return[s*(.1+v*.48),-.75+v*.26+w,-.03,.08]}const k=floor(R()*8),v=R(),e=R()<.35?Math.sign(R()-.5):R()*2-1,w=.2*sin(Math.min(1,v*1.02)*PI)**.7*e;return[.2+v*.66,w,.1*v*v-.12*w*w/.04*.3,.15+.6*(1-v)+.15*abs(e),k+1]},
ba(){const u=R();if(u<.18){const a=R()*TT,q=.55*sqrt(R());return[q*cos(a),-1.02,q*sin(a),.1,2]}const k=floor(R()*4),a=R()*TT,z=.5;if(u<.5){const p=k==0?[cos(a),sin(a),0]:k==1?[0,cos(a),sin(a)]:[cos(a)*sqrt(1-.3),(k==2?1:-1)*sqrt(.3),sin(a)*sqrt(1-.3)];return[...tube(p.map(x=>x*.56),.013),1,1]}return[...boule(.55),.2+R()*.25,1]},
no(){const u=R(),s=R()<.6;if(s){if(u<.45){const c=R()<.5?-.42:.34,p=ech(.2*Math.cbrt(R()),[1.15,.8,.6]);return[p[0]*.94-p[1]*.34+c,p[1]*.94+p[0]*.34-.5+(c>0?.12:0),p[2],1,1]}if(u<.75){const k=R()<.5,x=k?-.2:.56;return[...tube([x,-.46+(k?0:.12)+R()*1.15,0],.022),.4,1]}const v=R();return[-.2+v*.76,.69+v*.12-R()*.17,(R()*2-1)*.04,.7,1]}if(u<.5){const p=ech(.13*Math.cbrt(R()),[1.15,.8,.6]);return[p[0]*.94-p[1]*.34-.86,p[1]*.94+p[0]*.34+.1,p[2],.6,2]}if(u<.8)return[...tube([-.72,.13+R()*.72,0],.016),.2,2];const v=R();return[...tube([-.72+.26*sin(v*2.2),.85-v*.45,0],.02*(1.2-v)),.5,2]},
to(){const v=R()**.8,k=Math.min(7,floor(v*8)),q=(.07+.85*v**1.6)*(.9+R()*.12),a=R()*TT;if(R()<.06){const b=R()*TT,w=.3+R()*.5;return[w*cos(b),-1.05+R()*.12,w*sin(b),.3,1]}const n=floor(a/TT*3)/3*TT+(a%(TT/3))*.75;return[q*cos(n),-1.05+v*2.05+.06*sin(n*2),q*sin(n)*.8,.15+.8*v*(.6+.4*R()),k+1]}
};
/* Mouvement de chaque pièce à l'instant t : matrices 4 × 4 en colonnes */
const G=10,I4=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],mul=(...l)=>l.reduce((a,b)=>{const o=new Array(16);for(let c=0;c<4;c++)for(let r=0;r<4;r++)o[c*4+r]=a[r]*b[c*4]+a[4+r]*b[c*4+1]+a[8+r]*b[c*4+2]+a[12+r]*b[c*4+3];return o});
const dep=(x,y=0,z=0)=>[1,0,0,0,0,1,0,0,0,0,1,0,x,y,z,1],gr=(x,y=x,z=x)=>[x,0,0,0,0,y,0,0,0,0,z,0,0,0,0,1],tx=a=>{const c=cos(a),s=sin(a);return[1,0,0,0,0,c,s,0,0,-s,c,0,0,0,0,1]},ty=a=>{const c=cos(a),s=sin(a);return[c,0,-s,0,0,1,0,0,s,0,c,0,0,0,0,1]},tz=a=>{const c=cos(a),s=sin(a);return[c,s,0,0,-s,c,0,0,0,0,1,0,0,0,0,1]},aut=(x,y,z,m)=>mul(dep(x,y,z),m,dep(-x,-y,-z)),mx=Math.max,doux=x=>{x=mx(0,Math.min(1,x));return x*x*(3-2*x)};
const BOUGE={
ph:t=>[,mul(tz(-.25),ty(t*.7)),mul(tz(.27),ty(-t*.45)),dep(1.32*cos(t*.9),.35*sin(t*.9+.6),1.05*sin(t*.9))],
me:t=>{const c=cos(t*3.2),m=k=>aut((k-2)*.36,.72,0,tz(k==0?-.78*mx(0,-c):k==4?.78*mx(0,c):(abs(c)<.12?.012*sin(t*60+k):0)));return[,...[0,1,2,3,4].map(m)]},
ch:t=>[,mul(ty(t*1.4),tx(t*.9),gr(1+.05*sin(t*7))),...[0,1,2].flatMap(k=>[0,1].map(j=>{const a=t*(2.1+k*.35)*(k%2?-1:1)+j*PI+k*2.1,w=k*PI/3,x=1.08*cos(a),y=.4*sin(a);return dep(x*cos(w)-y*sin(w),x*sin(w)+y*cos(w),sin(a+k)*.35)}))],
bi:t=>[,ty(t*1.1)],
in:t=>[,mul(tx(.25*sin(t*.5)),ty(t*.45)),mul(ty(-t*.9),tx(t*.6)),mul(ty(t*.7),gr(1+.22*sin(t*2)))],
ig:t=>[,aut(-.26,-.2,0,tz(t*.6)),aut(.62,.571,0,tz(-t*1.1))],
an:t=>{const p=(t*.5)%2<1,k=(i,on)=>dep(0,on?.09*mx(0,sin(t*7-i*.9)):0),A=dep(0,.05*sin(t*1.3)),B=dep(0,.05*sin(t*1.3+2));return[,aut(-.2,.26,0,mul(A,gr(1+(p?.02*sin(t*9):0)))),B,...[0,1,2].map(i=>mul(A,k(i,p))),...[0,1,2].map(i=>mul(B,k(i,!p)))]},
sc:t=>{const u=t%4.2,b=u<.24?mx(.06,abs(u/.12-1)):1,q=(k)=>sin(k*12.9)*.22,n=floor(t/1.6),e=doux(((t/1.6)%1)*5),x=q(n)+(q(n+1)-q(n))*e,y=.4*(q(n+7)+(q(n+8)-q(n+7))*e);return[,mul(gr(1,b,1),dep(x,y,0)),gr(1,b,1)]},
en:t=>[,mul(ty(t*.5),gr(1+.03*sin(t*2.4))),...[0,1,2,3].map(k=>mul(ty(t*.5),gr(1+.11*sin(t*2.4+k*1.57))))],
mb:t=>[,mul(tz(t*.55),tx(.3*sin(t*.7)))],
co:t=>[,...[0,1,2,3,4,5,6,7].map(k=>{const e=1+.17*abs(sin(t*(2.1+k*.37)+k))*abs(sin(t*.9+k*2));return mul(tz(t*.12),gr(e,e,1))}),tz(t*.12)],
pe:t=>[,...[0,1,2,3].map(k=>mul(dep(.05*sin(t*.9+k),.07*sin(t*1.3+k*.9)),ty(.16*sin(t*.6+k*.8)),tz(.07*sin(t*1.1+k*1.3))))],
ea:t=>{const b=.912+.08*sin(t*2.3),d=.98+.05*sin(t*3.7),h=s=>dep(s*d*sin(b),.42-d*cos(b)),O=dep(0,.42+.02*sin(t*3.7));return[,O,h(1),h(-1),mul(O,tx(.35),tz(t*1.1)),mul(h(1),tx(.35),tz(-t*2.2)),mul(h(-1),tx(.35),tz(t*2.2+PI))]},
so:t=>{const p=(q,v,o)=>{const a=t*v+o;return dep(...pen([q*cos(a),0,q*sin(a)],.5))};return[,mul(ty(t*.4),gr(1+.03*sin(t*3))),p(.5,1.9,0),p(.72,1.25,2),p(.95,.85,4),mul(p(1.25,.5,1),tx(.5))]},
ga:t=>[,mul(tx(.55),ty(t*.5)),mul(tx(.55),ty(t*.28))],
cr:t=>{const u=t%1.05,b=1+.13*Math.exp(-(((u-.14)/.07)**2))+.07*Math.exp(-(((u-.38)/.08)**2));return[,mul(ty(.35*sin(t*.8)),gr(b))]},
ho:t=>{const d=new Date(),s=d.getSeconds()+(k=>k<.12?k/.12:1)(d.getMilliseconds()/1000)-1,m=d.getMinutes()+s/60,h=d.getHours()%12+m/60;return[,tz(-h/12*TT),tz(-m/60*TT),tz(-s/60*TT)]},
pa:t=>{const f=.25+.95*(.5+.5*sin(t*5.2)),h=dep(.08*sin(t*.8),.09*sin(t*1.7)-.04*sin(t*5.2)),i=tx(-.35);return[,mul(h,i,ty(-f)),mul(h,i,ty(f)),mul(h,i)]},
eo:t=>[,mul(dep(0,.4),tz(-t*1.5))],
sa:t=>{const D=9,u=t%D,k=Math.min(1,u/7.2),f=tz(doux((u-7.8)/1.1)*PI),h=mul(f,gr(mx(.001,Math.cbrt(1-k)))),b=mx(.001,Math.cbrt(k));return[,f,h,mul(f,aut(0,-.84,0,gr(b))),k<1?f:gr(.0001)]},
fu:t=>{const h=mul(dep(.04*sin(t*1.9),.06*sin(t*1.3)),tz(-.28+.04*sin(t*1.1)));return[,mul(h,ty(t*.6)),mul(h,aut(0,-.54,0,gr(1+.1*sin(t*31),.85+.3*abs(sin(t*13)+.4*sin(t*29)),1)))]},
li:t=>[,...[0,1,2].map(k=>{const u=((t*.28+k/3)%1);return mul(tx(.75),dep(0,-.03),tz(doux(u*1.5)*(PI-.3)+.1),gr(u>.97?.0001:1))})],
fl:t=>{const o=.32+.42*sin(t*.9),w=tz(.04*sin(t*1.1));return[,...Array.from({length:8},(_,k)=>mul(w,dep(0,.3),tz(k*PI/4+.1*sin(t*.9)),aut(.2,0,0,ty(-o)))),w]},
ba:t=>{const p=abs(sin(t*2.6)),q=mx(0,1-p*7)*.2,y=-.47+p*1.0;return[,mul(dep(0,y-q*.5),gr(1+q*.6,1-q,1+q*.6),tz(-t*.9),ty(t*1.6)),aut(0,-1.02,0,gr(1.05-.55*p,1,1.05-.55*p))]},
no:t=>[,mul(dep(.12,.12*abs(sin(t*3.4))),tz(.12*sin(t*3.4))),mul(dep(0,.16*abs(sin(t*3.4+1.2))),aut(-.8,.3,0,tz(-.2*sin(t*3.4+1.2))))],
to:t=>[,...Array.from({length:8},(_,k)=>mul(dep(.16*sin(t*1.7-k*.5)*(k/7+.15),0,.1*cos(t*1.4-k*.5)*(k/7)),ty(-t*(5.2-k*.42))))]
};
const pieces=(id,t)=>{const m=BOUGE[id]?.(t)||[],o=new Float32Array(G*16);for(let i=0;i<G;i++)o.set(m[i]||I4,i*16);return o};
/* La même forme dans sa pose de départ, pour les aperçus */
const FP={};for(const k in F){let m;FP[k]=i=>{const p=F[k](i),g=p[4]||0;m??=pieces(k,k==='sa'?2.4:.62);if(!g||g>=G)return p;const o=g*16,[x,y,z]=p;return[0,1,2].map(j=>m[o+j]*x+m[o+4+j]*y+m[o+8+j]*z+m[o+12+j]).concat(p[3])}}
const cache={},forme=id=>cache[id]??=(()=>{const a=new Float32Array(N*5),f=F[id.split('|')[0]]||F.pe;for(let i=0;i<N;i++){const p=f(i);p[4]??=0;a.set(p,i*5)}return a})();window.FORMES=FP;window.FN=N;
const rgb=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255),mix=(a,b,t)=>a.map((x,i)=>sqrt(x*x+(b[i]*b[i]-x*x)*t));
const css=c=>'rgb('+c.map(x=>Math.round(x*255)).join(' ')+')';
const S=window.SCENE={ids:['ma'],pos:0,mode:0,on:false,couleurs(p=S.pos){const i=Math.max(0,Math.min(S.ids.length-1,floor(p))),j=Math.min(S.ids.length-1,i+1),t=Math.max(0,Math.min(1,p-i)),A=PAL[S.ids[i]],B=PAL[S.ids[j]];return[0,1,2].map(k=>mix(rgb(A[k]),rgb(B[k]),t))},css,scroll:0};
const cv=document.getElementById('scene'),gl=cv.getContext('webgl',{antialias:false,alpha:false,powerPreference:'low-power'});
const pref=matchMedia('(prefers-reduced-motion:reduce)'),calme={get matches(){return pref.matches&&!S.force}};
if(gl){
const prog=(v,f)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(h));gl.attachShader(p,h)}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))console.error(gl.getProgramInfoLog(p));return p};
const fond=prog(`attribute vec2 q;void main(){gl_Position=vec4(q,0.,1.);}`,`precision highp float;uniform vec2 r;uniform vec3 d,c,e;uniform float t,o,h;
void main(){vec2 u=gl_FragCoord.xy/r;float a=r.x/r.y;vec2 p=vec2((u.x-.5)*a,u.y-.5);p+=.07*vec2(sin(p.y*5.+t*.35),cos(p.x*6.-t*.28));
float g1=exp(-dot(p-vec2(0.,h),p-vec2(0.,h))*7.);vec2 b=p-vec2(.28*sin(t*.17)*a,-.42+.06*cos(t*.2));float g2=exp(-dot(b,b)*9.);vec2 k=p-vec2(-.3*a,.5);float g3=exp(-dot(k,k)*8.);
vec3 x=d*.85+c*g1*.19+mix(c,d,.35)*g2*.24+e*g3*.05;x*=1.-.7*smoothstep(.2,.8,length(p));
float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);gl_FragColor=vec4(x*o+(n-.5)/160.,1.);}`);
const pts=prog(`attribute vec4 a,b;attribute float s,ga,gb;uniform float m,t,z,ry,w;uniform vec2 k,o;uniform mat4 A[10],B[10];varying float v,f,g;
vec3 bouge(vec3 p,mat4 M){return(M*vec4(p,1.)).xyz;}
vec3 autre(vec3 p,float n){if(n<10.5&&n>9.5){float d=length(p.xz)/1.15*11.;float e=1./(1.+d*.32);p.y=.62*e*cos(d-t*3.2)-.12;}else if(n>11.5)p.y=mod(p.y-t*1.5+1.4,2.8)-1.4;return p;}
void main(){float q=clamp(m*1.6-s*.6,0.,1.);q=q*q*(3.-2.*q);float e=sin(q*3.14159);vec3 pa=ga<9.5?bouge(a.xyz,A[int(ga+.5)]):autre(a.xyz,ga),pb=gb<9.5?bouge(b.xyz,B[int(gb+.5)]):autre(b.xyz,gb);vec3 p=mix(pa,pb,q);
p+=e*.5*vec3(sin(s*41.+p.y*3.),cos(s*57.+p.x*3.),sin(s*91.));p+=w*sin(p.yzx*3.7+vec3(t*1.1,t*.9,t*1.3));p*=1.+.018*sin(t*1.6);
float c=cos(ry),n=sin(ry);p=vec3(c*p.x+n*p.z,p.y,-n*p.x+c*p.z);float x=.32+.08*sin(t*.4);p=vec3(p.x,cos(x)*p.y-sin(x)*p.z,sin(x)*p.y+cos(x)*p.z);
float l=3.6/(3.6-p.z);gl_Position=vec4(p.xy*k*l+o,0.,1.);f=clamp(.5+p.z*.42,0.08,1.);gl_PointSize=z*l*(.65+f*.75)*(.7+.6*fract(s*17.));v=mix(a.w,b.w,q);g=.75+.25*sin(t*2.+s*90.);float pc=q<.5?ga:gb;if(pc>10.5&&pc<11.5)g*=.45+1.5*pow(.5+.5*sin(p.x*9.-t*6.),3.);}`,
`precision mediump float;uniform vec3 c,e;uniform float al;varying float v,f,g;vec3 hue(float h){return clamp(abs(fract(h+vec3(0.,.667,.333))*6.-3.)-1.,0.,1.);}
void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,.08,d);vec3 x=v>1.?mix(hue((v-1.)),vec3(1.),.18):mix(c,e,v);gl_FragColor=vec4(x,a*al*g*(.12+f*f*.8));}`);
const U=(p,n)=>gl.getUniformLocation(p,n),B=()=>gl.createBuffer(),quad=B(),ba=B(),bb=B(),bs=B();
gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
const sd=new Float32Array(N).map(R);gl.bindBuffer(gl.ARRAY_BUFFER,bs);gl.bufferData(gl.ARRAY_BUFFER,sd,gl.STATIC_DRAW);
const uf={},up={};for(const n of['r','d','c','e','t','o','h'])uf[n]=U(fond,n);for(const n of['m','t','z','ry','w','k','o','c','e','A','B'])up[n]=U(pts,n);const upo=U(pts,'al');
let la='',lb='',md=0,raf=0,t0=0,T=.62,p0=0,vit=0;
const taille=()=>{const d=Math.min(devicePixelRatio||1,2);cv.width=innerWidth*d;cv.height=innerHeight*d};
const vb=(p,n,b,k,pas=0,dec=0)=>{const l=gl.getAttribLocation(p,n);if(l<0)return;gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,k,gl.FLOAT,false,pas,dec)};
const dessine=now=>{raf=0;if(!S.on)return;const dt=Math.min(.05,(now-t0)/1000||0);t0=now;if(!calme.matches&&!S.fige)T+=dt;md+=(S.mode-md)*(calme.matches?1:1-Math.exp(-dt*6));vit+=(Math.max(-1,Math.min(1,(S.pos-p0)*9))-vit)*.12;p0=S.pos;
const W=cv.width,H=cv.height,i=Math.max(0,Math.min(S.ids.length-1,floor(S.pos))),j=Math.min(S.ids.length-1,i+1),m=Math.max(0,Math.min(1,S.pos-i));const A=S.ids[i],Bn=S.ids[j];
if(A!=la){gl.bindBuffer(gl.ARRAY_BUFFER,ba);gl.bufferData(gl.ARRAY_BUFFER,forme(A),gl.DYNAMIC_DRAW);la=A}if(Bn!=lb){gl.bindBuffer(gl.ARRAY_BUFFER,bb);gl.bufferData(gl.ARRAY_BUFFER,forme(Bn),gl.DYNAMIC_DRAW);lb=Bn}
const[d,c,e]=S.couleurs(),fade=1-md*Math.min(1,S.scroll/(innerHeight*.38)),cy=.33+md*.23;
gl.viewport(0,0,W,H);gl.disable(gl.BLEND);if(S.clair){const k=c.map(x=>.93+(x-.93)*.16);gl.clearColor(...k,1);gl.clear(gl.COLOR_BUFFER_BIT)}else{gl.useProgram(fond);for(let l=0;l<6;l++)gl.disableVertexAttribArray(l);vb(fond,'q',quad,2);gl.uniform2f(uf.r,W,H);gl.uniform3fv(uf.d,d);gl.uniform3fv(uf.c,c);gl.uniform3fv(uf.e,e);gl.uniform1f(uf.t,T);gl.uniform1f(uf.o,S.noir?.12:.45+.55*fade);gl.uniform1f(uf.h,cy/2);gl.drawArrays(gl.TRIANGLES,0,3)}
if(fade>.02){gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,S.clair?gl.ONE_MINUS_SRC_ALPHA:gl.ONE);gl.useProgram(pts);vb(pts,'a',ba,4,20);vb(pts,'ga',ba,1,20,16);vb(pts,'b',bb,4,20);vb(pts,'gb',bb,1,20,16);gl.uniformMatrix4fv(up.A,false,pieces(A.split('|')[0],T));gl.uniformMatrix4fv(up.B,false,pieces(Bn.split('|')[0],T));vb(pts,'s',bs,1);const u=Math.min(W*.37,H*.215)*(1-md*.36);gl.uniform1f(up.m,m);gl.uniform1f(up.t,T);gl.uniform1f(up.z,Math.max(2.2,u/72));gl.uniform1f(up.ry,sin(T*.32)*.42+S.pos*TT*0+vit*1.1);gl.uniform1f(up.w,.022+abs(vit)*.05);gl.uniform2f(up.k,2*u/W,2*u/H);gl.uniform2f(up.o,0,cy+S.scroll/innerHeight*md*1.2);gl.uniform3fv(up.c,S.clair?c.map(x=>x*.8):c);gl.uniform3fv(up.e,S.clair?c.map(x=>x*.35):e);gl.uniform1f(upo,fade);gl.drawArrays(gl.POINTS,0,N)}
if(!calme.matches||abs(S.mode-md)>.01)raf=requestAnimationFrame(dessine)};
S.go=()=>{if(!raf&&S.on&&!document.hidden){t0=performance.now();raf=requestAnimationFrame(dessine)}};
S.saut=()=>{md=S.mode;p0=S.pos};
taille();addEventListener('resize',()=>{taille();S.go()});document.addEventListener('visibilitychange',S.go);
cv.addEventListener('webglcontextlost',()=>{S.on=false;cv.style.display='none'});
/* Prépare les autres formes sans bloquer le premier affichage */
S.prepare=()=>{const q=S.ids.filter(k=>!cache[k]);const f=()=>{const k=q.shift();if(k){forme(k);setTimeout(f,30)}};setTimeout(f,200)};
}else{cv.style.display='none';S.go=S.saut=S.prepare=()=>{}}
}
