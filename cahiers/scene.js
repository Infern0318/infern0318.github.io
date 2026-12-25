/* Scène WebGL : un nuage de points qui prend la forme de chaque matière. SCENE.pos est la position du swipe (0, 1, 1,4…). */
window.PAL={ma:['#070b26','#5f80ff','#8fe6ff'],ph:['#220b04','#ff7a3c','#ffd494'],me:['#111b04','#b9ee45','#f6ffd6'],ch:['#25051b','#ff4f97','#ffbda6'],bi:['#031b11','#36d98a','#dcfa86'],in:['#130830','#9c70ff','#ffa3ea'],ig:['#1e1503','#ffc043','#fff1c4'],an:['#240706','#ff5c4d','#ffe2cf'],sc:['#15130f','#d8c7a4','#ffffff'],en:['#260a02','#ff5f2b','#ffd84f'],mb:['#080c30','#8291ff','#ffc9ef'],lu:['#02171f','#48d9ff','#ffffff'],co:['#021c1a','#2ed3c1','#cfffee'],pe:['#101014','#a9a9bd','#ffffff']};
{
const N=innerWidth<700?11000:16000,{sin,cos,PI,random:R,sqrt,abs,floor,hypot}=Math,TT=2*PI,g=()=>(R()+R()+R()-1.5)/1.5;
const tube=(p,r)=>{const a=R()*TT,b=Math.acos(2*R()-1),q=r*Math.cbrt(R());return[p[0]+q*sin(b)*cos(a),p[1]+q*sin(b)*sin(a),p[2]+q*cos(b)]};
const boule=(r,c=[0,0,0])=>{const a=R()*TT,z=2*R()-1,q=sqrt(1-z*z);return[c[0]+r*q*cos(a),c[1]+r*z,c[2]+r*q*sin(a)]};
const seg=(a,b,u)=>a.map((x,i)=>x+(b[i]-x)*u);
const arete=(s,e)=>{const x=floor(R()*3),v=[0,0,0].map(()=>R()<.5?-s:s);v[x]=(2*R()-1)*s;return tube(v,e)};
/* Chaque forme renvoie [x, y, z, teinte 0..1, ou 1+teinte pour l'arc-en-ciel] */
const F={
ma(i){const n=floor(sqrt(N)),x=(i%n)/n*2-1,z=floor(i/n)/n*2-1,d=hypot(x,z)*11,y=d<.01?1:sin(d)/d;return hypot(x,z)>1.02?[...boule(1.35+R()*.5),R()]:[x*1.15,y*.95-.18,z*1.15,Math.min(1,abs(y)*1.7)]},
ph(){const u=R();if(u<.5)return[...boule(.56),.2+R()*.2];const a=R()*TT,b=u<.72?.78+R()*.13:u<.95?.97+R()*.2:1.24+R()*.015;return[b*cos(a),g()*.008+b*cos(a)*.28,b*sin(a),u<.72?.9:.45+R()*.4]},
me(){const u=R(),k=floor(R()*5),A=k==4?.72:0,px=(k-2)*.36,l=1.15,bx=px+l*sin(A),by=.72-l*cos(A);if(u<.62)return[...boule(.175,[bx,by,0]),k==4?1:.15+k*.12];if(u<.8){const z=R()<.5?-.34:.34;return[...tube(seg([px,.72,z],[bx,by+.1,0],R()),.007),.6]}const z=R()<.5?-.34:.34,v=R();return v<.5?[...tube([(R()*2-1)*1.0,.72,z],.016),.9]:[...tube([R()<.5?-1:1,-.72+R()*1.44,z],.016),.9]},
ch(){const u=R();if(u<.2)return[...boule(.2+g()*.03),1];const k=floor(R()*3),a=u>.9?(k*2.1+.7):R()*TT,p=tube([1.08*cos(a),.4*sin(a),0],u>.9?.085:.014),w=k*PI/3;return[p[0]*cos(w)-p[1]*sin(w),p[0]*sin(w)+p[1]*cos(w),p[2]+sin(a+k)*.35,u>.9?1:.15+.3*R()]},
bi(){const u=R(),y=(R()*2-1)*1.25;if(u<.68){const s=u<.34?0:PI,a=y*4.4+s;return[...tube([.48*cos(a),y,.48*sin(a)],.055),s?.95:.1]}const q=(floor((y+1.25)*8)+.5)/8-1.25,a=q*4.4,v=R()*2-1;return[...tube([.48*cos(a)*v,q,.48*sin(a)*v],.018),v>0?.3:.75]},
in(){const u=R();if(u<.5)return[...arete(.78,.017),.15];if(u<.72)return[...arete(.4,.02),1];if(u<.9){const s=[0,0,0].map(()=>R()<.5?-1:1);return[...tube(seg(s.map(x=>x*.4),s.map(x=>x*.78),R()),.01),.6]}const s=()=>(floor(R()*5)-2)*.16;return[...tube([s(),s(),s()],.02),.8]},
ig(){const G=(r,n,cx,cy,o,h)=>{const a=R()*TT,d=sin(n*(a+o))>0?1:.8,u=R();let q=u<.45?r*d:u<.7?r*.42:r*(.42+R()*(d-.42));return[cx+q*cos(a),cy+q*sin(a),u<.7?(R()*2-1)*h:(R()<.5?-h:h),u<.45?.9:.25]};return R()<.7?G(.82,11,-.22,-.16,0,.15):G(.42,6,.74,.68,.33,.13)},
an(){const B=(cx,cy,cz,w,h,k)=>{const u=R(),r=.24;let x,y;if(u<.78){const a=R()*TT,e=.28,c=cos(a),s=sin(a);x=Math.sign(c)*abs(c)**e*w;y=Math.sign(s)*abs(s)**e*h;return[...tube([cx+x,cy+y,cz+(R()*2-1)*.1],.012),k]}if(u<.88){const v=R();return[...tube([cx-w*.55*(k>.5?-1:1)+v*.05,cy-h-v*.28*(1-0),cz],.05*(1-v)+.006),k]}const d=floor(R()*3)-1;return[...boule(.07,[cx+d*w*.45,cy,cz]),1-k*.4]};return R()<.62?B(-.2,.26,.12,.84,.5,.1):B(.4,-.5,-.25,.6,.34,1)},
sc(){const u=R(),a=R()*TT;if(u<.36){const x=R()*2-1,y=.62*(1-x*x)*(R()<.5?1:-1);return[...tube([x*1.2,y,-x*x*.3],.016),.3]}if(u<.8){const n=floor(a/TT*64)/64*TT,q=.2+R()*.27;return[q*cos(n),q*sin(n),.1-q*.2,.4+q]}if(u<.9)return[...tube([.48*cos(a),.48*sin(a),.02],.014),1];return[...boule(.15*sqrt(R()),[0,0,.1]),.05]},
en(){const u=R();if(u<.5)return[...boule(.52+g()*.02),.35+R()*.5];const k=floor(R()*18),p=boule(1),v=R()**1.6,a=k*2.399,z=1-2*(k+.5)/18,q=sqrt(1-z*z),d=[q*cos(a),z,q*sin(a)],l=.54+v*.75;return[d[0]*l+p[0]*.075*(1-v),d[1]*l+p[1]*.075*(1-v),d[2]*l+p[2]*.075*(1-v),1-v*.95]},
mb(){const a=R()*TT,r=.62+.27*cos(3*a);return[...tube([r*cos(2*a)*1.12,r*sin(2*a)*1.12,.4*sin(3*a)],.115+g()*.01),.5+.5*sin(a*3)]},
lu(){const u=R();if(u<.46){const P=[[0,.72],[-.68,-.45],[.68,-.45]],k=floor(R()*3),s=R(),A=P[k],B=P[(k+1)%3],z=R()<.6?(R()<.5?-.28:.28):(R()*2-1)*.28,w=z===.28||z===-.28?s:R()<.8?floor(s*2):s;return[...tube([A[0]+(B[0]-A[0])*w,A[1]+(B[1]-A[1])*w,z],.013),1]}if(u<.6)return[...tube(seg([-1.5,-.32,0],[-.3,.12,0],R()),.014),1];const c=R(),v=R();return[.3+v*1.2,.12+v*(.12-c*.72)+g()*.01,g()*.03,1+c*.8]},
co(){const k=floor(R()*72),a=k/72*TT,h=.16+.34*abs(sin(k*.61)*cos(k*.23)+.35*sin(k*1.7)),u=R(),q=.52+h*u;if(R()<.12)return[...tube([.46*cos(a+R()*.1),.46*sin(a+R()*.1),0],.01),1];return[q*cos(a)*1.12+g()*.012,q*sin(a)*1.12+g()*.012,sin(a*2)*.18+g()*.04,u]},
pe(){const k=floor(R()*4),e=R()<.6;let x=R()*2-1,z=R()*2-1;if(e)R()<.5?x=Math.sign(x):z=Math.sign(z);else z=(floor((z+1)*4)+.5)/4-1;return[x*.62,(k-1.5)*.3,z*.8*(e?1:.8),k==3?1:.2+k*.15]}
};
const cache={},forme=id=>cache[id]??=(()=>{const a=new Float32Array(N*4);for(let i=0;i<N;i++)a.set((F[id.split('|')[0]]||F.pe)(i),i*4);return a})();window.FORMES=F;window.FN=N;
const rgb=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16)/255),mix=(a,b,t)=>a.map((x,i)=>sqrt(x*x+(b[i]*b[i]-x*x)*t));
const css=c=>'rgb('+c.map(x=>Math.round(x*255)).join(' ')+')';
const S=window.SCENE={ids:['ma'],pos:0,mode:0,on:false,couleurs(p=S.pos){const i=Math.max(0,Math.min(S.ids.length-1,floor(p))),j=Math.min(S.ids.length-1,i+1),t=Math.max(0,Math.min(1,p-i)),A=PAL[S.ids[i]],B=PAL[S.ids[j]];return[0,1,2].map(k=>mix(rgb(A[k]),rgb(B[k]),t))},css,scroll:0};
const cv=document.getElementById('scene'),gl=cv.getContext('webgl',{antialias:false,alpha:false,powerPreference:'low-power'});
const calme=matchMedia('(prefers-reduced-motion:reduce)');
if(gl){
const prog=(v,f)=>{const p=gl.createProgram();for(const[t,s]of[[gl.VERTEX_SHADER,v],[gl.FRAGMENT_SHADER,f]]){const h=gl.createShader(t);gl.shaderSource(h,s);gl.compileShader(h);if(!gl.getShaderParameter(h,gl.COMPILE_STATUS))console.error(gl.getShaderInfoLog(h));gl.attachShader(p,h)}gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))console.error(gl.getProgramInfoLog(p));return p};
const fond=prog(`attribute vec2 q;void main(){gl_Position=vec4(q,0.,1.);}`,`precision highp float;uniform vec2 r;uniform vec3 d,c,e;uniform float t,o,h;
void main(){vec2 u=gl_FragCoord.xy/r;float a=r.x/r.y;vec2 p=vec2((u.x-.5)*a,u.y-.5);p+=.07*vec2(sin(p.y*5.+t*.35),cos(p.x*6.-t*.28));
float g1=exp(-dot(p-vec2(0.,h),p-vec2(0.,h))*7.);vec2 b=p-vec2(.28*sin(t*.17)*a,-.42+.06*cos(t*.2));float g2=exp(-dot(b,b)*9.);vec2 k=p-vec2(-.3*a,.5);float g3=exp(-dot(k,k)*8.);
vec3 x=d*.85+c*g1*.19+mix(c,d,.35)*g2*.24+e*g3*.05;x*=1.-.7*smoothstep(.2,.8,length(p));
float n=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);gl_FragColor=vec4(x*o+(n-.5)/160.,1.);}`);
const pts=prog(`attribute vec4 a,b;attribute float s;uniform float m,t,z,ry,w;uniform vec2 k,o;varying float v,f,g;
void main(){float q=clamp(m*1.6-s*.6,0.,1.);q=q*q*(3.-2.*q);float e=sin(q*3.14159);vec3 p=mix(a.xyz,b.xyz,q);
p+=e*.5*vec3(sin(s*41.+p.y*3.),cos(s*57.+p.x*3.),sin(s*91.));p+=w*sin(p.yzx*3.7+vec3(t*1.1,t*.9,t*1.3));p*=1.+.018*sin(t*1.6);
float c=cos(ry),n=sin(ry);p=vec3(c*p.x+n*p.z,p.y,-n*p.x+c*p.z);float x=.32+.08*sin(t*.4);p=vec3(p.x,cos(x)*p.y-sin(x)*p.z,sin(x)*p.y+cos(x)*p.z);
float l=3.6/(3.6-p.z);gl_Position=vec4(p.xy*k*l+o,0.,1.);f=clamp(.5+p.z*.42,0.08,1.);gl_PointSize=z*l*(.65+f*.75)*(.7+.6*fract(s*17.));v=mix(a.w,b.w,q);g=.75+.25*sin(t*2.+s*90.);}`,
`precision mediump float;uniform vec3 c,e;uniform float al;varying float v,f,g;vec3 hue(float h){return clamp(abs(fract(h+vec3(0.,.667,.333))*6.-3.)-1.,0.,1.);}
void main(){float d=length(gl_PointCoord-.5);float a=smoothstep(.5,.08,d);vec3 x=v>1.?mix(hue((v-1.)),vec3(1.),.18):mix(c,e,v);gl_FragColor=vec4(x,a*al*g*(.12+f*f*.8));}`);
const U=(p,n)=>gl.getUniformLocation(p,n),B=()=>gl.createBuffer(),quad=B(),ba=B(),bb=B(),bs=B();
gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
const sd=new Float32Array(N).map(R);gl.bindBuffer(gl.ARRAY_BUFFER,bs);gl.bufferData(gl.ARRAY_BUFFER,sd,gl.STATIC_DRAW);
const uf={},up={};for(const n of['r','d','c','e','t','o','h'])uf[n]=U(fond,n);for(const n of['m','t','z','ry','w','k','o','c','e'])up[n]=U(pts,n);const upo=U(pts,'al');
let la='',lb='',md=0,raf=0,t0=0,T=0,p0=0,vit=0;
const taille=()=>{const d=Math.min(devicePixelRatio||1,2);cv.width=innerWidth*d;cv.height=innerHeight*d};
const vb=(p,n,b,k)=>{const l=gl.getAttribLocation(p,n);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,k,gl.FLOAT,false,0,0)};
const dessine=now=>{raf=0;if(!S.on)return;const dt=Math.min(.05,(now-t0)/1000||0);t0=now;if(!calme.matches&&!S.fige)T+=dt;md+=(S.mode-md)*(calme.matches?1:1-Math.exp(-dt*6));vit+=(Math.max(-1,Math.min(1,(S.pos-p0)*9))-vit)*.12;p0=S.pos;
const W=cv.width,H=cv.height,i=Math.max(0,Math.min(S.ids.length-1,floor(S.pos))),j=Math.min(S.ids.length-1,i+1),m=Math.max(0,Math.min(1,S.pos-i));const A=S.ids[i],Bn=S.ids[j];
if(A!=la){gl.bindBuffer(gl.ARRAY_BUFFER,ba);gl.bufferData(gl.ARRAY_BUFFER,forme(A),gl.DYNAMIC_DRAW);la=A}if(Bn!=lb){gl.bindBuffer(gl.ARRAY_BUFFER,bb);gl.bufferData(gl.ARRAY_BUFFER,forme(Bn),gl.DYNAMIC_DRAW);lb=Bn}
const[d,c,e]=S.couleurs(),fade=1-md*Math.min(1,S.scroll/(innerHeight*.38)),cy=.33+md*.23;
gl.viewport(0,0,W,H);gl.disable(gl.BLEND);if(S.clair){const k=c.map(x=>.93+(x-.93)*.16);gl.clearColor(...k,1);gl.clear(gl.COLOR_BUFFER_BIT)}else{gl.useProgram(fond);for(let l=0;l<4;l++)gl.disableVertexAttribArray(l);vb(fond,'q',quad,2);gl.uniform2f(uf.r,W,H);gl.uniform3fv(uf.d,d);gl.uniform3fv(uf.c,c);gl.uniform3fv(uf.e,e);gl.uniform1f(uf.t,T);gl.uniform1f(uf.o,S.noir?.12:.45+.55*fade);gl.uniform1f(uf.h,cy/2);gl.drawArrays(gl.TRIANGLES,0,3)}
if(fade>.02){gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,S.clair?gl.ONE_MINUS_SRC_ALPHA:gl.ONE);gl.useProgram(pts);vb(pts,'a',ba,4);vb(pts,'b',bb,4);vb(pts,'s',bs,1);const u=Math.min(W*.37,H*.215)*(1-md*.36);gl.uniform1f(up.m,m);gl.uniform1f(up.t,T);gl.uniform1f(up.z,Math.max(2.2,u/72));gl.uniform1f(up.ry,sin(T*.32)*.6+S.pos*TT*0+vit*1.1);gl.uniform1f(up.w,.022+abs(vit)*.05);gl.uniform2f(up.k,2*u/W,2*u/H);gl.uniform2f(up.o,0,cy+S.scroll/innerHeight*md*1.2);gl.uniform3fv(up.c,S.clair?c.map(x=>x*.8):c);gl.uniform3fv(up.e,S.clair?c.map(x=>x*.35):e);gl.uniform1f(upo,fade);gl.drawArrays(gl.POINTS,0,N)}
if(!calme.matches||abs(S.mode-md)>.01)raf=requestAnimationFrame(dessine)};
S.go=()=>{if(!raf&&S.on&&!document.hidden){t0=performance.now();raf=requestAnimationFrame(dessine)}};
S.saut=()=>{md=S.mode;p0=S.pos};
taille();addEventListener('resize',()=>{taille();S.go()});document.addEventListener('visibilitychange',S.go);
cv.addEventListener('webglcontextlost',()=>{S.on=false;cv.style.display='none'});
/* Prépare les autres formes sans bloquer le premier affichage */
S.prepare=()=>{const q=S.ids.filter(k=>!cache[k]);const f=()=>{const k=q.shift();if(k){forme(k);setTimeout(f,30)}};setTimeout(f,200)};
}else{cv.style.display='none';S.go=S.saut=S.prepare=()=>{}}
}
