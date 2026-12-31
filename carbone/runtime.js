// Transforme les fichiers d'un projet en code exécutable : modules JS/TS/JSX, script seul, page d'aperçu.
// `files` est toujours un objet chemin -> texte (ou data: URL pour une image).

const JS_EXT = ['', '.js', '.ts', '.tsx', '.jsx', '.mjs', '.json', '/index.js', '/index.ts', '/index.tsx', '/index.jsx'];
const isJs = p => /\.(m?js|jsx|ts|tsx)$/.test(p);

function joinPath(from, rel) {
  const parts = rel.startsWith('/') ? [] : from.split('/').slice(0, -1);
  for (const s of rel.split('/')) if (s === '..') parts.pop(); else if (s && s !== '.') parts.push(s);
  return parts.join('/');
}
const localRef = (from, ref) => /^([a-z]+:|\/\/|#)/i.test(ref) ? null : joinPath(from, decodeURI(ref.split(/[?#]/)[0]));

function compile(path, src) {
  if (path.endsWith('.json')) return 'module.exports=' + src;
  const ts = /\.tsx?$/.test(path);
  const transforms = ['imports'];
  if (ts) transforms.push('typescript');
  if (!/\.ts$/.test(path)) transforms.push('jsx');
  return Lib.sucrase(src, { transforms, jsxRuntime: 'automatic', production: true, filePath: path }).code;
}

// Rassemble un point d'entrée et tout ce qu'il importe.
function bundle(files, entry) {
  const mods = {}, bare = new Set();
  const visit = path => {
    if (mods[path]) return;
    const code = compile(path, files[path]), deps = {};
    mods[path] = { code, deps };
    for (const m of code.matchAll(/\brequire\(\s*(['"])(.+?)\1\s*\)/g)) {
      const ref = m[2];
      if (/^[./]/.test(ref)) {
        const base = joinPath(path, ref);
        let hit = JS_EXT.map(e => base + e).find(p => p in files);
        if (!hit && /\.js$/.test(base)) hit = ['.ts', '.tsx', '.jsx'].map(e => base.replace(/\.js$/, e)).find(p => p in files);
        if (!hit) throw new Error(path + ' : « ' + ref + ' » est introuvable dans le projet');
        deps[ref] = hit;
        if (/\.css$/.test(hit)) mods[hit] = { css: files[hit], deps: {} };
        else if (isJs(hit) || hit.endsWith('.json')) visit(hit);
        else mods[hit] = { code: 'module.exports=' + JSON.stringify(files[hit]), deps: {} };
      } else bare.add(ref);
    }
  };
  visit(entry);
  return { entry, mods, bare: [...bare] };
}

// Tourne dans l'aperçu ou dans le worker. Ne dépend de rien d'extérieur.
async function startBundle(b, builtins) {
  const cache = {}, ext = {};
  for (const name of b.bare) {
    if (builtins[name]) { ext[name] = builtins[name]; continue; }
    let url = name;
    if (!/^https?:/.test(name) && !(b.mapped || []).some(k => name === k || (k.endsWith('/') && name.startsWith(k))))
      url = 'https://cdn.jsdelivr.net/npm/' + name + '/+esm';
    let ns;
    try { ns = await import(url); } catch (e) { throw new Error('Paquet « ' + name + ' » non chargé : ' + e.message); }
    ext[name] = Object.assign({ default: ns }, ns, { __esModule: true });
  }
  const run = (path, wrap) => {
    if (cache[path]) return cache[path].exports;
    const m = b.mods[path], module = cache[path] = { exports: {} };
    if (m.css !== undefined) {
      if (self.document) { const s = document.createElement('style'); s.textContent = m.css; document.head.append(s); }
      return module.exports;
    }
    const req = r => m.deps[r] ? run(m.deps[r]) : ext[r];
    const fn = (0, eval)('(' + (wrap || '') + 'function(module,exports,require){' + m.code + '\n})\n//# sourceURL=' + path);
    const res = fn(module, module.exports, req);
    return wrap ? res : module.exports;
  };
  await run(b.entry, 'async ');
}

// Affichage d'une valeur comme dans une console.
function inspect(v, depth, seen) {
  depth = depth || 0; seen = seen || [];
  if (typeof v === 'string') return depth ? JSON.stringify(v) : v;
  if (typeof v === 'bigint') return v + 'n';
  if (typeof v === 'symbol') return v.toString();
  if (typeof v === 'function') return '[Fonction ' + (v.name || 'anonyme') + ']';
  if (v === null || typeof v !== 'object') return Object.is(v, -0) ? '-0' : String(v);
  if (v instanceof Error) { const s = (v.stack || '').split('\n').filter(l => !/blob:|about:srcdoc/.test(l)).join('\n'); return s.includes(v.message) ? s : v.name + ': ' + v.message + '\n' + s; }
  if (seen.includes(v)) return '[Circulaire]';
  if (v instanceof Date) return isNaN(v) ? 'Invalid Date' : v.toISOString();
  if (v instanceof RegExp) return String(v);
  if (self.Element && v instanceof Element) return v.outerHTML.slice(0, 300);
  if (depth > 3) return Array.isArray(v) ? '[…]' : '{…}';
  seen = seen.concat([v]);
  const go = x => inspect(x, depth + 1, seen);
  let open = '{', close = '}', items;
  if (Array.isArray(v) || ArrayBuffer.isView(v) && v.length !== undefined) { open = '['; close = ']'; items = Array.from(v).slice(0, 100).map(go); if (v.length > 100) items.push('… ' + (v.length - 100) + ' de plus'); }
  else if (v instanceof Map) { open = 'Map {'; items = [...v].slice(0, 100).map(([k, x]) => go(k) + ' => ' + go(x)); }
  else if (v instanceof Set) { open = 'Set {'; items = [...v].slice(0, 100).map(go); }
  else {
    const c = v.constructor && v.constructor.name; if (c && c !== 'Object') open = c + ' {';
    items = Object.keys(v).slice(0, 60).map(k => { let x; try { x = go(v[k]); } catch (e) { x = '?'; } return (/^[\w$]+$/.test(k) ? k : JSON.stringify(k)) + ': ' + x; });
  }
  if (!items.length) return open + close;
  const one = open + ' ' + items.join(', ') + ' ' + close, pad = '  '.repeat(depth + 1);
  return one.length < 76 && !one.includes('\n') ? one : open + '\n' + items.map(i => pad + i).join(',\n') + '\n' + '  '.repeat(depth) + close;
}

function hookConsole(send) {
  const fmt = a => {
    if (typeof a[0] === 'string' && /%[sdifoOc]/.test(a[0])) {
      const rest = a.slice(1);
      a = [a[0].replace(/%([sdifoOc])/g, (m, k) => { if (!rest.length) return m; const x = rest.shift(); return k === 'c' ? '' : k === 'd' || k === 'i' ? parseInt(x) : k === 'f' ? +x : inspect(x); }), ...rest];
    }
    return a.map(x => inspect(x)).join(' ') + '\n';
  };
  const counts = {}, timers = {}; let pad = '';
  const put = (t, s) => send(t, pad ? s.replace(/^(?=.)/gm, pad) : s);
  for (const k of ['log', 'info', 'debug', 'dir']) console[k] = (...a) => put('out', fmt(k === 'dir' ? a.slice(0, 1) : a));
  console.warn = (...a) => put('warn', fmt(a));
  console.error = (...a) => put('err', fmt(a));
  console.trace = (...a) => put('out', fmt(a) + new Error().stack + '\n');
  console.assert = (ok, ...a) => { if (!ok) put('err', 'Assertion fausse ' + fmt(a)); };
  console.count = (l = 'default') => put('out', l + ': ' + (counts[l] = (counts[l] || 0) + 1) + '\n');
  console.time = (l = 'default') => { timers[l] = performance.now(); };
  console.timeEnd = console.timeLog = (l = 'default') => put('out', l + ': ' + (performance.now() - timers[l]).toFixed(1) + ' ms\n');
  console.group = (...a) => { put('out', fmt(a)); pad += '  '; }; console.groupCollapsed = console.group;
  console.groupEnd = () => { pad = pad.slice(2); };
  console.clear = () => send('clear', '');
  console.table = rows => {
    const list = Object.entries(rows || {}), cols = [...new Set(list.flatMap(([, r]) => r && typeof r === 'object' ? Object.keys(r) : ['valeur']))];
    const grid = [['', ...cols], ...list.map(([k, r]) => [k, ...cols.map(c => r && typeof r === 'object' ? (c in r ? inspect(r[c], 1) : '') : inspect(r, 1))])];
    const w = grid[0].map((_, i) => Math.max(...grid.map(r => r[i].length)));
    put('out', grid.map(r => r.map((c, i) => c.padEnd(w[i])).join('  ')).join('\n') + '\n');
  };
}

const RUNTIME = [inspect, hookConsole, startBundle].map(String).join('\n');
const inlineJson = v => JSON.stringify(v).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029');

// Un script seul, dans un worker. prompt() relance le programme avec les réponses déjà données.
function jsWorkerSource(b, inputs, skip, seed) {
  return RUNTIME + `
const __b=${inlineJson(b)},__in=${inlineJson(inputs)};let __skip=${skip},__seed=${seed},__left=0,__over=false,__buf=[],__last=0;
const __flush=()=>{if(__buf.length)postMessage(['batch',__buf]);__buf=[];__last=performance.now()};
const __send=(t,s)=>{if(__skip>0){__skip--;return}__buf.push([t,s]);if(__buf.length>200||performance.now()-__last>50)__flush()};
hookConsole(__send);
Math.random=()=>{__seed=__seed+0x6D2B79F5|0;let t=Math.imul(__seed^__seed>>>15,1|__seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const __ask={ask:true};
self.prompt=(m='')=>{if(!__in.length){__flush();postMessage(['ask',{prompt:String(m)}]);__over=true;throw __ask}const a=__in.shift();__send('out',m+' '+a+'\\n');return a};
self.alert=m=>console.log(m);self.confirm=m=>/^(o|oui|y|yes|1)$/i.test(self.prompt(m+' (o/n)'));
const __end=code=>{if(__over)return;__over=true;__flush();postMessage(['done',{code}])};
const __idle=()=>{__flush();if(__ready&&!__left)setTimeout0(()=>{if(!__left)__end(0)},30)};let __ready=false;
const setTimeout0=setTimeout.bind(self),clear0=clearTimeout.bind(self),int0=setInterval.bind(self),cint0=clearInterval.bind(self),live=new Set();
self.setTimeout=(f,ms,...a)=>{const id=setTimeout0(()=>{live.delete(id);__left=live.size;try{f(...a)}finally{__idle()}},ms);live.add(id);__left=live.size;return id};
self.setInterval=(f,ms,...a)=>{const id=int0(()=>{f(...a);__flush()},ms);live.add(id);__left=live.size;return id};
self.clearTimeout=self.clearInterval=id=>{clear0(id);cint0(id);live.delete(id);__left=live.size;__idle()};
const __fail=e=>{if(e===__ask||__over)return;__send('err',inspect(e)+'\\n');__end(1)};
self.process={env:{},argv:['node',__b.entry],exit:c=>{__end(c||0);self.close()}};
addEventListener('error',e=>{e.preventDefault();__fail(e.error||e.message)});
addEventListener('unhandledrejection',e=>{e.preventDefault();__fail(e.reason)});
startBundle(__b,{}).then(()=>{__ready=true;__idle()},__fail);
`;
}

// Script placé en tête de chaque page d'aperçu.
function previewHead(path, texts) {
  return RUNTIME + `
const __post=(t,s)=>parent.postMessage({carbone:1,t,s},'*');hookConsole(__post);
addEventListener('error',e=>{if(e.message)__post('err',(e.error?inspect(e.error):e.message)+(e.lineno&&!e.error?' (ligne '+e.lineno+')':'')+'\\n')});
addEventListener('unhandledrejection',e=>__post('err',inspect(e.reason)+'\\n'));
addEventListener('securitypolicyviolation',e=>{if(e.disposition==='enforce')__post('warn','Adresse bloquée dans cet aperçu : '+(e.blockedURI||'')+'\\n')});
self.alert=m=>__post('out','alert : '+inspect(m)+'\\n');self.confirm=m=>{__post('warn','confirm() répond toujours « oui » dans l’aperçu : '+m+'\\n');return true};
self.prompt=(m,d)=>{__post('warn','prompt() ne marche pas dans l’aperçu : '+m+'\\n');return d===undefined?null:d};
for(const n of ['localStorage','sessionStorage']){const m=new Map;Object.defineProperty(self,n,{configurable:true,value:new Proxy({getItem:k=>m.has(String(k))?m.get(String(k)):null,setItem:(k,v)=>{m.set(String(k),String(v))},removeItem:k=>{m.delete(String(k))},clear:()=>m.clear(),key:i=>[...m.keys()][i]??null},{get:(o,k)=>k==='length'?m.size:k in o?o[k]:m.get(k),set:(o,k,v)=>{m.set(k,String(v));return true},deleteProperty:(o,k)=>{m.delete(k);return true}})})}
{const files=${inlineJson(texts)},dir=${inlineJson(path)},real=self.fetch.bind(self),join=${joinPath};
self.fetch=(u,o)=>{const s=typeof u==='string'?u:u.url||String(u);if(!/^([a-z]+:|\\/\\/)/i.test(s)){const p=join(dir,s.split(/[?#]/)[0]);if(p in files){const f=files[p];if(/^data:/.test(f)){const[h,b]=f.split(',');return Promise.resolve(new Response(Uint8Array.from(atob(b),c=>c.charCodeAt(0)),{headers:{'content-type':h.slice(5).split(';')[0]}}))}return Promise.resolve(new Response(f,{headers:{'content-type':p.endsWith('.json')?'application/json':'text/plain'}}))}return Promise.resolve(new Response('',{status:404,statusText:'Introuvable'}))}return real(u,o)}}
addEventListener('click',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(!a)return;const h=a.getAttribute('href');if(h.startsWith('#')){e.preventDefault();const t=document.getElementById(h.slice(1));t&&t.scrollIntoView();return}if(!/^[a-z]+:|^\\/\\//i.test(h)){e.preventDefault();__post('nav',h)}});
addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key==='Enter')__post('key','run')});
`;
}

const svgUrl = t => 'data:image/svg+xml,' + encodeURIComponent(t);
function assetUrl(files, path) {
  const f = files[path];
  if (f === undefined) return null;
  return f.startsWith('data:') ? f : path.endsWith('.svg') ? svgUrl(f) : null;
}
function inlineCss(files, path, seen = []) {
  if (seen.includes(path)) return '';
  return files[path]
    .replace(/@import\s+(?:url\()?\s*['"]?([^'")\s;]+)['"]?\s*\)?\s*;/g, (m, r) => { const p = localRef(path, r); return p !== null && p in files ? inlineCss(files, p, [...seen, path]) : m; })
    .replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/g, (m, q, r) => { const p = localRef(path, r), u = p !== null && assetUrl(files, p); return u ? 'url("' + u + '")' : m; });
}

async function buildPreview(files, path, vendor) {
  const texts = {};
  let size = 0;
  for (const p in files) if ((size += files[p].length) < 3e6) texts[p] = files[p];
  const head = '<script>' + previewHead(path, texts).replace(/<\/script/gi, '<\\/script') + '<\/script>';
  const meta = '<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">';
  if (path.endsWith('.md')) return '<!DOCTYPE html><html><head>' + meta + head + '<style>body{font:17px/1.6 system-ui,sans-serif;max-width:720px;margin:0 auto;padding:28px 20px;color:#1d2020}pre,code{font-family:ui-monospace,monospace;background:#eeeeea;border-radius:4px}code{padding:2px 5px;font-size:.88em}pre{padding:14px;overflow:auto}pre code{padding:0}img{max-width:100%}table{border-collapse:collapse}td,th{border:1px solid #ccc;padding:6px 10px}blockquote{margin:0;padding-left:16px;border-left:3px solid #ccc;color:#555}h1,h2,h3{line-height:1.2}</style></head><body>' + inlineBody(Lib.marked.parse(files[path]), files, path) + '</body></html>';
  if (path.endsWith('.svg')) return '<!DOCTYPE html><html><head>' + meta + '</head><body style="margin:0;display:grid;place-items:center;height:100vh"><img style="max-width:95%;max-height:95vh" src="' + svgUrl(files[path]) + '"></body></html>';
  const doc = new DOMParser().parseFromString(files[path], 'text/html');
  const warn = [];
  for (const l of doc.querySelectorAll('link[href]')) {
    const p = localRef(path, l.getAttribute('href'));
    if (p === null) continue;
    if (!/stylesheet/i.test(l.rel)) { l.remove(); continue; }
    if (!(p in files)) { warn.push('Feuille de style introuvable : ' + p); l.remove(); continue; }
    const s = doc.createElement('style'); s.textContent = inlineCss(files, p); if (l.media) s.media = l.media; l.replaceWith(s);
  }
  let mapped = [];
  try { mapped = Object.keys(JSON.parse(doc.querySelector('script[type=importmap]').textContent).imports || {}); } catch {}
  let needReact = false, n = 0;
  const all = { ...files };
  for (const s of [...doc.querySelectorAll('script')]) {
    const type = (s.getAttribute('type') || '').toLowerCase(), src = s.getAttribute('src');
    if (type && !/^(module|text\/(javascript|babel|typescript)|application\/javascript)$/.test(type)) continue;
    let p = src === null ? null : localRef(path, src);
    if (src !== null && p === null) continue;
    if (p !== null && !(p in files)) { warn.push('Script introuvable : ' + p); s.remove(); continue; }
    if (type === 'module' || /babel|typescript/.test(type) || p && /\.(tsx?|jsx)$/.test(p)) {
      if (p === null) { p = joinPath(path, 'script-' + ++n + (type === 'module' ? '.jsx' : '.tsx')); all[p] = s.textContent; }
      const b = bundle(all, p); b.mapped = mapped;
      if (b.bare.some(x => /^react(-dom)?(\/|$)/.test(x))) needReact = true;
      const t = doc.createElement('script');
      t.textContent = 'addEventListener("DOMContentLoaded",()=>startBundle(' + inlineJson(b) + ',self.__pkgs||{}).catch(e=>console.error(e)))';
      s.remove(); doc.body.append(t);
    } else if (p !== null) {
      const t = doc.createElement('script');
      t.textContent = files[p].replace(/<\/script/gi, '<\\/script') + '\n//# sourceURL=' + p;
      if (s.defer || s.async) { s.remove(); doc.body.append(t); } else s.replaceWith(t);
    }
  }
  for (const st of doc.querySelectorAll('style')) if (/url\(/.test(st.textContent)) st.textContent = inlineCss({ ...files, [path]: st.textContent }, path);
  inlineImages(doc, files, path);
  let packs = '';
  if (needReact) {
    const [r, d] = await Promise.all([vendor('react.js'), vendor('react-dom.js')]);
    packs = '<script>' + r + '<\/script><script>' + d + '<\/script><script>{const w=o=>Object.assign({default:o},o,{__esModule:true}),R=self.React,j=(t,p,k)=>R.createElement(t,k===undefined?p:{...p,key:k});self.__pkgs={react:w(R),"react-dom":w(self.ReactDOM),"react-dom/client":w(self.ReactDOM),"react/jsx-runtime":{jsx:j,jsxs:j,Fragment:R.Fragment},"react/jsx-dev-runtime":{jsxDEV:j,Fragment:R.Fragment}}}<\/script>';
  }
  const notes = warn.length ? '<script>' + warn.map(w => 'console.warn(' + inlineJson(w) + ')').join(';') + '<\/script>' : '';
  const html = doc.documentElement;
  const attrs = [...html.attributes].map(a => ' ' + a.name + '="' + a.value.replace(/"/g, '&quot;') + '"').join('');
  return '<!DOCTYPE html><html' + attrs + '><head>' + head + packs + notes + doc.head.innerHTML + '</head>' + doc.body.outerHTML + '</html>';
}
function inlineImages(doc, files, path) {
  for (const e of doc.querySelectorAll('img[src],source[src],audio[src],video[src],image[href],input[type=image][src]')) {
    const at = e.hasAttribute('src') ? 'src' : 'href', p = localRef(path, e.getAttribute(at)), u = p !== null && assetUrl(files, p);
    if (u) e.setAttribute(at, u);
  }
}
function inlineBody(html, files, path) { const d = new DOMParser().parseFromString(html, 'text/html'); inlineImages(d, files, path); return d.body.innerHTML; }
