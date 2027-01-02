'use strict';
{
const $ = id => document.getElementById(id), L = Lib, E = L.EditorView;
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 9);
const ico = d => '<svg class="i" viewBox="0 0 24 24"><path d="' + d + '"/></svg>';
const X = ico('M6 6l12 12M18 6L6 18'), DOTS = '<svg class="i" viewBox="0 0 24 24"><path d="M5 12h.01M12 12h.01M19 12h.01" stroke-width="3"/></svg>';
const ls = { get(k, d) { try { return JSON.parse(localStorage.getItem('carbone.' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('carbone.' + k, JSON.stringify(v)); } catch {} } };
const IMG = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', gif: 'image/gif', webp: 'image/webp', ico: 'image/x-icon', ogg: 'audio/ogg', mp3: 'audio/mpeg', wav: 'audio/wav' };
const ext = p => (p.split('/').pop().match(/\.([^.]+)$/) || [, ''])[1].toLowerCase(), base = p => p.replace(/\/$/, '').split('/').pop();
const site = !!document.querySelector('link[rel=manifest]'); // version installée, hors de claude.ai
const MAXSYNC = 200000, OCTET = 'data:application/octet-stream;base64,';
const isBin = f => f.text.startsWith('data:') && (!!IMG[ext(f.path)] || f.text.startsWith(OCTET));

/* ---------- État ---------- */
const set = Object.assign({ extra: '', size: '15', tab: '2', wrap: false, keys: matchMedia('(pointer:coarse)').matches, live: true }, ls.get('set', {}));
const projects = new Map();          // id -> {id,name,t,dirty,del}
let files = new Map();               // fichiers du projet ouvert : id -> {id,p,path,text,t,dirty,del,big}
let pid = null, tabs = [], active = null, closed = new Set(), preview = null;
const states = new Map();            // id -> EditorState
const byPath = p => [...files.values()].find(f => f.path === p);
const real = () => [...files.values()].filter(f => !f.path.endsWith('/'));
const fileMap = () => { flush(); return Object.fromEntries(real().map(f => [f.path, f.text])); };

/* ---------- Mémoire de l'appareil (IndexedDB) ---------- */
let idb = null;
const idbReady = new Promise(ok => {
  try {
    const r = indexedDB.open('carbone', 1);
    r.onupgradeneeded = () => { r.result.createObjectStore('files', { keyPath: 'id' }).createIndex('p', 'p'); r.result.createObjectStore('projects', { keyPath: 'id' }); };
    r.onsuccess = () => { idb = r.result; ok(); }; r.onerror = r.onblocked = () => ok();
  } catch { ok(); }
});
const mem = { files: new Map(), projects: new Map() };
const store = {
  put(s, v) { if (!idb) return mem[s].set(v.id, v); try { idb.transaction(s, 'readwrite').objectStore(s).put(v); } catch {} },
  del(s, id) { if (!idb) return mem[s].delete(id); try { idb.transaction(s, 'readwrite').objectStore(s).delete(id); } catch {} },
  all(s, p) { return new Promise(ok => { if (!idb) return ok([...mem[s].values()].filter(v => !p || v.p === p)); const o = idb.transaction(s).objectStore(s), r = p ? o.index('p').getAll(p) : o.getAll(); r.onsuccess = () => ok(r.result); r.onerror = () => ok([]); }); },
  get(s, id) { return new Promise(ok => { if (!idb) return ok(mem[s].get(id)); const r = idb.transaction(s).objectStore(s).get(id); r.onsuccess = () => ok(r.result); r.onerror = () => ok(); }); },
};

/* ---------- Copie en ligne : une ligne par fichier, l'écriture la plus récente gagne ---------- */
let cloud = null, unsub = null;
const queue = new Map();
let pumping = false;
const col = s => cloud.collection(s);
function sync(s, id) { queue.set(s + '/' + id, [s, id]); pump(); }
function status() {
  const n = queue.size;
  const [k, t] = !cloud ? ['local', cloud === null ? 'Enregistré sur cet appareil' : 'Enregistré sur cet appareil seulement'] : n ? ['wait', 'Synchronisation' + (n > 3 ? ' (' + n + ')' : '') + '…'] : ['ok', 'Synchronisé'];
  $('sync').dataset.s = k; $('sync').textContent = t;
}
async function pump() {
  status();
  if (!cloud || pumping) return;
  pumping = true;
  let wait = 1000;
  while (queue.size) {
    const [key, [s, id]] = queue.entries().next().value;
    queue.delete(key);
    const v = s === 'files' && files.get(id) || s === 'projects' && projects.get(id) || await store.get(s, id);
    if (!v || !v.dirty) continue;
    try {
      if (v.del) { await col(s).doc(id).delete(); store.del(s, id); (s === 'files' ? files : projects).delete(id); }
      else {
        const t = v.t;
        if (s === 'files' && v.text.length > MAXSYNC) { v.big = true; v.dirty = 0; store.put(s, v); continue; }
        await col(s).doc(id).set(s === 'files' ? { p: v.p, path: v.path, text: v.text, t } : { name: v.name, t });
        if (v.t === t) { v.dirty = 0; v.ok = Date.now(); store.put(s, v); }
      }
      wait = 1000;
    } catch (e) {
      const code = e && e.code;
      if (code === 'invalid_argument') { v.big = true; v.dirty = 0; store.put(s, v); toast(v.path ? base(v.path) + ' reste seulement sur cet appareil' : 'Projet non synchronisé'); continue; }
      queue.set(key, [s, id]);
      if (code === 'quota_exceeded' || code === 'revoked' || code === 'not_granted') { $('sync').dataset.s = 'err'; $('sync').textContent = code === 'quota_exceeded' ? 'Espace en ligne plein, gardé ici' : 'Hors ligne, gardé ici'; pumping = false; return; }
      status(); await new Promise(r => setTimeout(r, wait)); wait = Math.min(wait * 2, 30000);
    }
  }
  pumping = false; status();
}
function merge(s, map, snap, only) {
  if (snap.metadata.fromCache) return false;
  let changed = false; const seen = new Set();
  for (const d of snap.docs) {
    const r = d.data(); seen.add(d.id);
    const mine = map.get(d.id);
    if (mine && (mine.t >= r.t || mine.del)) continue;
    const v = s === 'files' ? { id: d.id, p: r.p, path: r.path, text: r.text, t: r.t } : { id: d.id, name: r.name, t: r.t };
    map.set(d.id, v); store.put(s, v); changed = true;
    if (s === 'files') refreshState(v);
  }
  for (const [id, v] of map) if (!seen.has(id) && !v.dirty && !v.big && Date.now() - (v.ok || 0) > 15000 && (!only || v.p === only)) { map.delete(id); store.del(s, id); changed = true; if (s === 'files') dropTab(id); }
  return changed;
}
function listenFiles() {
  unsub && unsub(); unsub = null;
  if (!cloud || !pid) return;
  const p = pid;
  unsub = col('files').where('p', '==', p).onSnapshot(snap => { if (p === pid && merge('files', files, snap, p)) { drawTree(); drawTabs(); if (!active) openFirst(); livePreview(); } }, () => {});
}
async function connect() {
  let db = null, user = null;
  if (self.claude && claude.use) try { [db, user] = await Promise.all([claude.use('db'), claude.use('user')]); } catch {}
  const id = db && user ? await user.id().catch(() => null) : null;
  if (!id) { cloud = false; status(); return; }
  cloud = { collection: s => db.collection('data/users/' + id + '/carbone/' + s) };
  for (const s of ['projects', 'files']) for (const v of await store.all(s)) if (v.dirty) queue.set(s + '/' + v.id, [s, v.id]);
  col('projects').onSnapshot(snap => { if (merge('projects', projects, snap)) { drawHome(); drawProj(); if (pid && !projects.get(pid)) openProject(null); } }, () => {});
  listenFiles(); pump();
}

/* ---------- Écriture ---------- */
function save(f) { f.t = Math.max(Date.now(), (f.t || 0) + 1); const local = projects.get(f.p)?.local; f.big = !!local; f.dirty = local ? 0 : 1; if (local) return store.put('files', f); store.put('files', f); sync('files', f.id); }
function saveProject(p) { p.t = Math.max(Date.now(), (p.t || 0) + 1); if (p.local) { p.big = true; p.dirty = 0; return store.put('projects', p); } p.dirty = 1; store.put('projects', p); sync('projects', p.id); }
function addFile(path, text) { const f = { id: uid(), p: pid, path, text }; files.set(f.id, f); save(f); return f; }
function removeFile(f) { files.delete(f.id); dropTab(f.id); states.delete(f.id); if (projects.get(f.p)?.local) return store.del('files', f.id); f.del = 1; f.dirty = 1; store.put('files', f); sync('files', f.id); }
let typing = null;
const eol = (f, t) => f.text.includes('\r\n') ? t.replace(/\r?\n/g, '\r\n') : t; // garde les fins de ligne Windows
function flush() { if (!typing) return; clearTimeout(typing.h); const { id } = typing; typing = null; const f = files.get(id); if (f) { const t = eol(f, states.get(id).doc.toString()); if (t !== f.text) { f.text = t; save(f); } } }
function setText(f, text) { // remplace le contenu en gardant l'annulation
  flush();
  const st = states.get(f.id);
  if (!st) { f.text = text; save(f); return; }
  const spec = { changes: { from: 0, to: st.doc.length, insert: text }, userEvent: 'input.replace' };
  if (f.id === active) view.dispatch(spec); else states.set(f.id, st.update(spec).state);
  f.text = text; save(f);
}
function refreshState(f) { // le fichier a changé sur un autre appareil
  const st = states.get(f.id); if (!st || st.doc.toString() === f.text.replace(/\r\n/g, '\n')) return;
  if (typing && typing.id === f.id) { clearTimeout(typing.h); typing = null; }
  const spec = { changes: { from: 0, to: st.doc.length, insert: f.text } };
  f.remote = true;
  if (f.id === active) view.dispatch(spec); else states.set(f.id, st.update(spec).state);
  f.remote = false;
}

/* ---------- Langages ---------- */
const stream = m => L.StreamLanguage.define(m);
const LANGS = {
  js: ['JavaScript', () => L.javascript({ jsx: true }), 'js', 'n'], mjs: ['JavaScript', () => L.javascript(), 'js', 'n'], jsx: ['React', () => L.javascript({ jsx: true }), 'jsx', 't'],
  ts: ['TypeScript', () => L.javascript({ typescript: true }), 'ts', 'f'], tsx: ['React TS', () => L.javascript({ typescript: true, jsx: true }), 'tsx', 't'],
  py: ['Python', () => L.python(), 'py', 'f'], java: ['Java', () => L.java(), 'ja', 'k'], html: ['HTML', () => L.html(), '<>', 'k'], css: ['CSS', () => L.css(), '#', 't'],
  json: ['JSON', () => L.json(), '{}', 'n'], mcmeta: ['JSON', () => L.json(), '{}', 's'], md: ['Markdown', () => L.markdown(), 'md', 'p'],
  c: ['C', () => L.cpp(), 'c', 'f'], h: ['C', () => L.cpp(), 'h', 'f'], cpp: ['C++', () => L.cpp(), 'c+', 'f'], hpp: ['C++', () => L.cpp(), 'h+', 'f'], cs: ['C#', () => stream(L.csharp), 'c#', 't'],
  rs: ['Rust', () => L.rust(), 'rs', 'k'], php: ['PHP', () => L.php(), 'php', 't'], sql: ['SQL', () => L.sql(), 'sql', 'n'], xml: ['XML', () => L.xml(), '<>', 's'], svg: ['SVG', () => L.xml(), 'svg', 's'],
  yml: ['YAML', () => L.yaml(), 'yml', 'c'], yaml: ['YAML', () => L.yaml(), 'yml', 'c'], toml: ['TOML', () => stream(L.toml), 'tml', 'c'], properties: ['Properties', () => stream(L.properties), 'cfg', 'c'], cfg: ['Config', () => stream(L.properties), 'cfg', 'c'],
  sh: ['Shell', () => stream(L.shell), 'sh', 's'], lua: ['Lua', () => stream(L.lua), 'lua', 'f'], gradle: ['Gradle', () => stream(L.groovy), 'gr', 's'], groovy: ['Groovy', () => stream(L.groovy), 'gr', 's'],
  kt: ['Kotlin', () => stream(L.kotlin), 'kt', 't'], dart: ['Dart', () => stream(L.dart), 'dt', 'f'], go: ['Go', () => stream(L.go), 'go', 'f'], rb: ['Ruby', () => stream(L.ruby), 'rb', 'k'], swift: ['Swift', () => stream(L.swift), 'sw', 'k'],
};
LANGS.htm = LANGS.html;
const tag = p => { const l = LANGS[ext(p)]; return '<span class="tag" style="color:var(--' + (l ? l[3] : 'c') + ')">' + (l ? esc(l[2]) : IMG[ext(p)] ? 'img' : '·') + '</span>'; };

function checker(path) {
  const e = ext(path);
  if (e === 'json' || e === 'mcmeta') { const j = L.jsonParseLinter(); return v => v.state.doc.length ? j(v).map(d => ({ ...d, message: 'JSON invalide : ' + d.message })) : []; }
  if (isJs(path)) return v => {
    try { compile(path, v.state.doc.toString()); return []; } catch (err) {
      const m = /\((\d+):(\d+)\)/.exec(err.message), line = v.state.doc.line(Math.min(m ? +m[1] : 1, v.state.doc.lines));
      const from = Math.min(line.from + (m ? m[2] - 1 : 0), line.to);
      return [{ from: Math.max(line.from, from === line.to ? from - 1 : from), to: Math.max(from, Math.min(from + 1, line.to)), severity: 'error', message: 'Erreur de syntaxe : ' + err.message.replace(/^Error transforming [^:]*: /, '').replace(/\s*\(\d+:\d+\)/, '') }];
    }
  };
  if (e === 'py' || e === 'css') return v => {
    const out = [], doc = v.state.doc;
    L.syntaxTree(v.state).iterate({ enter: n => { if (n.type.isError && out.length < 20 && !(e === 'py' && /\d\.$/.test(doc.sliceString(Math.max(0, n.from - 2), n.to)))) { const line = doc.lineAt(n.from); if (!out.some(o => o.line === line.number)) out.push({ line: line.number, from: n.from === n.to ? Math.max(line.from, n.from - 1) : n.from, to: n.to, severity: 'error', message: 'Erreur de syntaxe ligne ' + line.number }); } } });
    return out;
  };
  return null;
}

/* ---------- Éditeur ---------- */
const T = L.tags, hl = L.HighlightStyle.define([
  { tag: [T.keyword, T.modifier, T.operatorKeyword, T.controlKeyword, T.moduleKeyword, T.tagName], color: 'var(--k)' },
  { tag: [T.string, T.special(T.string), T.regexp, T.attributeValue], color: 'var(--s)' },
  { tag: [T.number, T.bool, T.null, T.atom, T.unit, T.color], color: 'var(--n)' },
  { tag: [T.function(T.variableName), T.function(T.propertyName), T.function(T.definition(T.variableName)), T.labelName, T.link, T.url], color: 'var(--f)' },
  { tag: [T.typeName, T.className, T.namespace, T.annotation, T.meta, T.attributeName, T.standard(T.name)], color: 'var(--t)' },
  { tag: [T.comment], color: 'var(--c)', fontStyle: 'italic' }, { tag: [T.propertyName, T.operator, T.punctuation, T.bracket], color: 'var(--p)' },
  { tag: T.heading, color: 'var(--k)', fontWeight: '600' }, { tag: T.strong, fontWeight: '600' }, { tag: T.emphasis, fontStyle: 'italic' }, { tag: T.invalid, color: 'var(--err)' },
]);
const cTheme = new L.Compartment(), cTab = new L.Compartment(), cWrap = new L.Compartment();
let dark = true;
const theme = () => E.theme({
  '&': { color: 'var(--v)', backgroundColor: 'transparent', fontSize: set.size + 'px' }, '&.cm-focused': { outline: 'none' },
  '.cm-scroller': { fontFamily: 'var(--fc)', fontVariantLigatures: 'var(--lig)', lineHeight: '1.6', overscrollBehavior: 'contain' },
  '.cm-content': { caretColor: 'var(--acc)', paddingBottom: '40vh' }, '.cm-cursor': { borderLeftColor: 'var(--acc)', borderLeftWidth: '2px' },
  '.cm-gutters': { backgroundColor: 'color-mix(in srgb,var(--bg) 94%,transparent)', color: 'var(--c)', border: 'none' }, '.cm-activeLine,.cm-activeLineGutter': { backgroundColor: 'color-mix(in srgb,var(--hover) 45%,transparent)' }, '.cm-activeLineGutter': { color: 'var(--ink)' },
  '&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection': { backgroundColor: 'var(--sel) !important' },
  '.cm-selectionMatch': { backgroundColor: 'color-mix(in srgb,var(--f) 24%,transparent)' }, '.cm-searchMatch': { backgroundColor: 'color-mix(in srgb,var(--n) 34%,transparent)' }, '.cm-searchMatch-selected': { backgroundColor: 'color-mix(in srgb,var(--acc) 60%,transparent)' },
  '.cm-matchingBracket,&.cm-focused .cm-matchingBracket': { backgroundColor: 'var(--sel)', outline: '1px solid var(--dim)' },
  '.cm-panels': { backgroundColor: 'var(--side)', color: 'var(--ink)' }, '.cm-panels.cm-panels-top': { borderBottom: '1px solid var(--line)' }, '.cm-panels.cm-panels-bottom': { borderTop: '1px solid var(--line)' },
  '.cm-panel.cm-search': { padding: '8px 40px 8px 10px', fontSize: '14px' }, '.cm-panel.cm-search input.cm-textfield': { width: 'auto', padding: '6px 9px', fontSize: '16px', backgroundColor: 'var(--bg)', border: '1px solid var(--line)' }, '.cm-panel.cm-search input[type=checkbox]': { width: 'auto' },
  '.cm-button': { backgroundImage: 'none', backgroundColor: 'var(--bg)', border: '1px solid var(--line)', borderRadius: '6px', padding: '7px 10px', color: 'var(--ink)' }, '.cm-panel.cm-search [name=close], .cm-panel.cm-panel-lint [name=close]': { fontSize: '24px', width: '36px', height: '36px', right: '2px', top: '2px', color: 'var(--dim)' },
  '.cm-tooltip': { backgroundColor: 'var(--side)', border: '1px solid var(--line)', borderRadius: '8px', overflow: 'hidden' }, '.cm-tooltip.cm-tooltip-autocomplete > ul': { fontFamily: 'var(--fc)', maxHeight: '14em' }, '.cm-tooltip.cm-tooltip-autocomplete > ul > li': { padding: '6px 12px' }, '.cm-tooltip-autocomplete ul li[aria-selected]': { backgroundColor: 'var(--sel)', color: 'var(--ink)' },
  '.cm-foldPlaceholder': { backgroundColor: 'var(--sel)', border: 'none', color: 'var(--ink)', padding: '0 6px' }, '.cm-foldGutter span': { fontSize: '16px' }, '.cm-diagnostic': { padding: '8px 10px' },
}, { dark });
const tabExt = () => [L.indentUnit.of(' '.repeat(+set.tab)), L.EditorState.tabSize.of(+set.tab)];
const phrases = { Find: 'Chercher', Replace: 'Remplacer', next: 'suivant', previous: 'précédent', all: 'tout', 'match case': 'casse', 'by word': 'mot entier', regexp: 'regex', replace: 'remplacer', 'replace all': 'tout remplacer', close: 'fermer', Diagnostics: 'Problèmes', 'No diagnostics': 'Aucun problème', 'Go to line': 'Aller à la ligne', go: 'aller' };
function makeState(f) {
  const l = LANGS[ext(f.path)], check = f.text.length < 300000 && checker(f.path);
  return L.EditorState.create({ doc: f.text, extensions: [
    cTheme.of(theme()), cTab.of(tabExt()), cWrap.of(set.wrap ? E.lineWrapping : []), L.syntaxHighlighting(hl), L.EditorState.phrases.of(phrases),
    L.lineNumbers(), L.highlightActiveLineGutter(), L.highlightSpecialChars(), L.history(), L.foldGutter(), L.drawSelection(), L.dropCursor(), L.EditorState.allowMultipleSelections.of(true),
    L.indentOnInput(), L.bracketMatching(), L.closeBrackets(), L.autocompletion({ activateOnTyping: true }), L.EditorState.languageData.of(() => [{ autocomplete: L.completeAnyWord }]),
    L.rectangularSelection(), L.crosshairCursor(), L.highlightActiveLine(), L.highlightSelectionMatches(), L.search({ top: true }),
    L.keymap.of([...L.closeBracketsKeymap, ...L.searchKeymap, ...L.historyKeymap, ...L.foldKeymap, ...L.completionKeymap, ...L.lintKeymap, ...L.defaultKeymap.filter(k => k.key !== 'Mod-Enter'), L.indentWithTab]),
    E.contentAttributes.of({ autocapitalize: 'off', autocorrect: 'off', spellcheck: 'false', 'aria-label': 'Code de ' + base(f.path) }),
    l ? l[1]() : [], check ? [L.linter(check, { delay: 500 }), L.lintGutter()] : [],
    E.updateListener.of(u => {
      states.set(f.id, u.state);
      if (u.docChanged && !f.remote) { if (typing && typing.id !== f.id) flush(); if (typing) clearTimeout(typing.h); typing = { id: f.id, h: setTimeout(() => { flush(); livePreview(); }, 350) }; }
      if (f.id === active) foot(u.state);
    }),
  ] });
}
const view = new E({ parent: $('ed'), state: L.EditorState.create({}) });
view.dom.hidden = true;
function foot(st) {
  const h = st.selection.main, line = st.doc.lineAt(h.head), n = h.to - h.from;
  $('pos').textContent = 'L ' + line.number + ', C ' + (h.head - line.from + 1) + (n ? ' (' + n + ')' : '');
  let k = 0; L.forEachDiagnostic(st, () => k++);
  $('nerr').textContent = k ? k + (k > 1 ? ' problèmes' : ' problème') : 'Aucun problème'; $('nerr').className = k ? 'bad' : '';
}
const scrolls = new Map();
function openFile(f, pos, end) {
  flush();
  if (active && states.has(active)) scrolls.set(active, view.scrollDOM.scrollTop);
  if (!tabs.includes(f.id)) tabs.push(f.id);
  active = f.id;
  const media = isBin(f) && (IMG[ext(f.path)] || 'bin');
  $('home').hidden = true; $('img').hidden = !media; view.dom.hidden = !!media;
  if (media) { $('img').replaceChildren(); if (/^image/.test(media)) { const i = new Image(); i.src = f.text; i.alt = base(f.path); $('img').append(i); } else if (media === 'bin') { const d = document.createElement('p'); d.className = 'note'; d.style.padding = '20px'; d.textContent = ext(f.path) === 'class' ? 'Java déjà compilé : pour le modifier, il faut le code source du mod (.java).' : 'Fichier binaire, ' + Math.ceil(f.text.length * .75 / 1024) + ' Ko. Il est gardé tel quel.'; $('img').append(d); } else { const a = document.createElement('audio'); a.controls = true; a.src = f.text; $('img').append(a); } }
  else {
    if (!states.has(f.id)) states.set(f.id, makeState(f));
    view.setState(states.get(f.id)); retheme();
    if (pos !== undefined) { const len = view.state.doc.length; view.dispatch({ selection: { anchor: Math.min(pos, len), head: Math.min(end ?? pos, len) }, effects: E.scrollIntoView(Math.min(pos, len), { y: 'center' }) }); view.focus(); }
    else { const y = scrolls.get(f.id); if (y) requestAnimationFrame(() => { view.scrollDOM.scrollTop = y; }); }
    foot(view.state);
  }
  for (const id of ['pos', 'nerr', 'fmt', 'lang']) $(id).hidden = !!media;
  $('lang').textContent = (LANGS[ext(f.path)] || ['Texte'])[0];
  chrome(); drawTabs(); drawTree(); keep(); livePreview();
}
function goLine(path, n) { const f = byPath(path); if (!f) return; const st = states.get(f.id) || makeState(f), l = st.doc.line(Math.max(1, Math.min(n, st.doc.lines))); openFile(f, l.from, l.to); }
function dropTab(id) {
  const i = tabs.indexOf(id); if (i < 0) return;
  if (typing && typing.id === id) flush();
  tabs.splice(i, 1);
  if (active === id) { active = null; const n = files.get(tabs[Math.min(i, tabs.length - 1)]); if (n) return openFile(n); blank(); }
  drawTabs(); drawTree(); keep();
}
function blank() { view.dom.hidden = true; $('img').hidden = true; $('home').hidden = false; for (const id of ['pos', 'nerr', 'fmt', 'lang']) $(id).hidden = true; drawHome(); chrome(); }
function chrome() { const on = !!active && !view.dom.hidden; $('keys').hidden = !(set.keys && on); }
function openFirst() { const f = byPath('index.html') || byPath('main.py') || byPath('main.js') || real().find(x => /\.java$/.test(x.path) && /@Mod\s*\(/.test(x.text)) || byPath('README.md') || real().find(x => !isBin(x)) || real()[0]; f ? openFile(f) : blank(); }
const keep = () => { if (pid) ls.set('open.' + pid, { tabs: tabs.map(i => files.get(i)?.path).filter(Boolean), active: files.get(active)?.path }); ls.set('pid', pid); };
function retheme() { view.dispatch({ effects: [cTheme.reconfigure(theme()), cTab.reconfigure(tabExt()), cWrap.reconfigure(set.wrap ? E.lineWrapping : [])] }); }

/* ---------- Barre de touches ---------- */
const pair = (a, b) => () => { view.dispatch(view.state.changeByRange(r => ({ changes: [{ from: r.from, insert: a }, { from: r.to, insert: b }], range: L.EditorSelection.range(r.from + a.length, r.to + a.length) })), { userEvent: 'input.type' }); };
const typeIt = s => () => view.dispatch(view.state.replaceSelection(s), { userEvent: 'input.type' });
const cmd = c => () => c(view);
const KEYS = [['Indenter', ico('M4 12h13M12 7l5 5-5 5M20 5v14'), () => view.state.selection.main.empty ? typeIt(' '.repeat(+set.tab))() : L.indentMore(view)], ['Désindenter', ico('M20 12H7M12 7l-5 5 5 5M4 5v14'), cmd(L.indentLess)],
  ['Annuler', ico('M8 5L4 9l4 4M4 9h10a6 6 0 010 12h-3'), cmd(L.undo)], ['Rétablir', ico('M16 5l4 4-4 4M20 9H10a6 6 0 000 12h3'), cmd(L.redo)],
  ['Gauche', ico('M15 5l-7 7 7 7'), cmd(L.cursorCharLeft)], ['Haut', ico('M5 15l7-7 7 7'), cmd(L.cursorLineUp)], ['Bas', ico('M5 9l7 7 7-7'), cmd(L.cursorLineDown)], ['Droite', ico('M9 5l7 7-7 7'), cmd(L.cursorCharRight)],
  ...[['{', '}'], ['(', ')'], ['[', ']'], ['"', '"'], ["'", "'"], ['`', '`'], ['<', '>']].map(([a, b]) => [a + b, esc(a + b), pair(a, b)]), ...['=', ';', ':', '/', '_', '#', '$', '&', '|', '!', '\\'].map(c => [c, esc(c), typeIt(c)]), ['Commenter', '//', cmd(L.toggleComment)]];
let keysNow = [];
function drawKeys() { keysNow = [...KEYS, ...set.extra.split(/\s+/).filter(Boolean).slice(0, 20).map(x => [x, esc(x), typeIt(x)])]; $('keys').innerHTML = keysNow.map((k, i) => '<button data-i="' + i + '" aria-label="' + esc(k[0]) + '"' + (k[0].length > 3 && i >= KEYS.length ? ' style="padding:0 10px"' : '') + '>' + k[1] + '</button>').join(''); }
$('keys').addEventListener('mousedown', e => e.preventDefault());
$('keys').addEventListener('click', e => { const b = e.target.closest('button'); if (b) { keysNow[b.dataset.i][2](); view.focus(); } });

/* ---------- Projets ---------- */
async function openProject(id) {
  flush(); stopRun(); closePreview(); resetChat();
  pid = id; tabs = []; active = null; states.clear(); scrolls.clear(); files = new Map(); closed = new Set(ls.get('closed.' + id, []));
  if (id) for (const f of await store.all('files', id)) if (!f.del) files.set(f.id, f);
  if (pid !== id) return;
  const o = ls.get('open.' + id, {});
  tabs = (o.tabs || []).map(byPath).filter(Boolean).map(f => f.id);
  const f = o.active && byPath(o.active);
  if (f) openFile(f); else if (id && files.size) openFirst(); else blank();
  ls.set('pid', pid);
  restoreTalk(); drawProj(); drawTree(); drawTabs(); listenFiles();
}
async function newProject(name, content, open, extra) {
  const paths = Object.keys(content), p = { id: uid(), name, ...extra }; if (paths.length > 1200) p.local = true; // trop de fichiers pour la synchronisation
  projects.set(p.id, p); saveProject(p);
  if (paths.length > 120) { const dirs = new Set(); for (const x of paths) { const s = x.split('/'); for (let i = 1; i < s.length; i++) dirs.add(s.slice(0, i).join('/') + '/'); } ls.set('closed.' + p.id, [...dirs]); }
  await openProject(p.id);
  for (const path of paths) addFile(path, content[path]);
  const f = open && byPath(open); f ? openFile(f) : openFirst();
  drawTree(); if (innerWidth > 900) side('files');
}
function drawProj() { $('proj').firstChild.textContent = projects.get(pid)?.name || 'Aucun projet'; }
const live = () => [...projects.values()].filter(p => !p.del).sort((a, b) => b.t - a.t);
function drawHome() {
  $('tpls').innerHTML = TEMPLATES.map((t, i) => '<button class="tpl b" style="justify-content:flex-start;align-items:flex-start" data-i="' + i + '"><span class="tag" style="color:var(--' + t.color + ')">' + esc(t.tag) + '</span><b>' + esc(t.name) + '</b><small>' + esc(t.desc) + '</small></button>').join('') +
    '<button class="tpl b" style="justify-content:flex-start;align-items:flex-start" data-zip="1"><span class="tag" style="color:var(--p)">zip</span><b>Importer</b><small>Ton mod ou un projet, en .zip ou .jar</small></button>' + (site ? '<button class="tpl b" style="justify-content:flex-start;align-items:flex-start" data-git="1"><span class="tag" style="color:var(--f)">git</span><b>GitHub</b><small>Ouvrir un de tes dépôts</small></button>' : '');
  $('recent').innerHTML = live().length ? '<h2>Tes projets</h2>' + live().map(p => '<button class="b" data-p="' + esc(p.id) + '"><b>' + esc(p.name) + '</b><span class="note">' + new Date(p.t).toLocaleDateString('fr-FR', { day: 'numeric', month: 'short' }) + '</span></button>').join('') : '';
}
$('home').addEventListener('click', async e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.p) return openProject(b.dataset.p);
  if (b.dataset.zip) return pickFiles('project'); if (b.dataset.git) return openRepo(); if (!b.dataset.i) return;
  const t = TEMPLATES[b.dataset.i], name = await ask('Nom du projet', t.name); if (name) newProject(name, t.files, t.open);
});
$('proj').onclick = () => menu($('proj'), [...live().map(p => [p.name + (p.id === pid ? '  ✓' : ''), () => openProject(p.id)]), '-', ['Nouveau projet', () => openProject(null)], ...(pid ? projectActions() : [])]);
$('pm').onclick = () => pid ? menu($('pm'), projectActions()) : openProject(null);
const projectActions = () => [['Importer des fichiers', () => pickFiles('here')], ['Exporter en .zip', () => exportZip()], ...(site && projects.get(pid).jar ? [['Exporter en .jar', () => exportZip('jar')]] : []), ...(site ? githubActions() : []), ['Renommer le projet', async () => { const n = await ask('Nouveau nom', projects.get(pid).name); if (n) { const p = projects.get(pid); p.name = n; saveProject(p); drawProj(); } }],
  ['Supprimer le projet', async () => { const p = projects.get(pid); if (!await confirmBox('Supprimer « ' + p.name + ' » et tous ses fichiers ? C’est définitif.', 'Supprimer')) return; for (const f of [...files.values()]) removeFile(f); if (p.local) { projects.delete(p.id); store.del('projects', p.id); } else { p.del = 1; p.dirty = 1; store.put('projects', p); sync('projects', p.id); } await openProject(null); ls.set('talk.' + p.id, null); }, 'bad']];

/* ---------- Import, export ---------- */
let pickMode = 'here';
function pickFiles(m) { pickMode = m; $('pick').value = ''; $('pick').click(); }
const LIMIT = 12e6;
const readUrl = (b, type) => new Promise(ok => { const r = new FileReader(); r.onload = () => ok('data:' + type + ';base64,' + r.result.slice(r.result.indexOf(',') + 1)); r.readAsDataURL(b); });
const asText = u8 => { if (u8.subarray(0, 8000).includes(0)) return null; try { return new TextDecoder('utf-8', { fatal: true, ignoreBOM: true }).decode(u8); } catch { return null; } };
const decode = (u8, path) => { const m = IMG[ext(path)], t = m ? null : asText(u8); return t !== null ? t : (m ? 'data:' + m + ';base64,' : OCTET) + GH.b64(u8); };
async function take(blob, path) { if (blob.size > LIMIT) return null; const m = IMG[ext(path)]; return m ? readUrl(blob, m) : decode(new Uint8Array(await blob.arrayBuffer()), path); }
$('pick').onchange = () => bring([...$('pick').files]);
async function bring(list) {
  const got = {}, lost = []; let name = 'Projet importé', jar = false; toast('Importation…');
  for (const f of list) {
    if (/\.(zip|jar)$/i.test(f.name)) {
      let z; try { z = await L.JSZip.loadAsync(f); } catch { lost.push(f.name); continue; }
      name = f.name.replace(/\.\w+$/, ''); jar = /\.jar$/i.test(f.name);
      const ents = Object.values(z.files).filter(x => !x.dir && (jar || !/^([^/]+\/)?(\.git|node_modules|build|\.gradle|__MACOSX|run|\.idea)\//.test(x.name) && !/\.DS_Store$/.test(x.name)));
      if (ents.length > 8000) return toast('Cette archive a ' + ents.length + ' fichiers, c’est trop pour l’iPad');
      const first = ents[0]?.name.split('/')[0], top = !jar && ents.length && ents.every(x => x.name.startsWith(first + '/')) ? first.length + 1 : 0;
      for (const x of ents) { const p = x.name.slice(top), t = await take(await x.async('blob'), p); t === null ? lost.push(p) : got[p] = t; }
    } else { const t = await take(f, f.name); t === null ? lost.push(f.name) : got[f.name] = t; if (list.length === 1) name = f.name.replace(/\.\w+$/, ''); }
  }
  const ps = Object.keys(got), n = ps.length;
  if (n) { if (pickMode === 'project' || !pid) await newProject(name, got, undefined, jar ? { jar: true } : {}); else { for (const p in got) { const f = byPath(p); f ? setText(f, got[p]) : addFile(p, got[p]); } drawTree(); } }
  toast(n + (n > 1 ? ' fichiers importés' : ' fichier importé') + (lost.length ? ', ' + lost.length + ' trop lourds laissés de côté' : ''));
  if (jar && ps.some(p => p.endsWith('.class')) && !ps.some(p => p.endsWith('.java'))) confirmBox('Ce .jar est un mod déjà compilé. Tu peux changer ses textures, recettes, langues et modèles, mais pas son code Java. Pour ça, importe le .zip du code source.', 'Compris');
}
addEventListener('dragover', e => { if (e.dataTransfer?.types.includes('Files')) e.preventDefault(); });
addEventListener('drop', e => { const l = [...e.dataTransfer?.files || []]; if (l.length) { e.preventDefault(); pickMode = 'here'; bring(l); } });
let downloads = null;
async function giveFile(name, blob) {
  if (downloads) try { await downloads.save({ filename: name, data: blob }); return; } catch (e) { if (e.code !== 'declined') toast('Enregistrement impossible ici (' + (e.code || 'erreur') + ')'); return; }
  const file = new File([blob], name, { type: blob.type || 'application/zip' });
  if (matchMedia('(pointer:coarse)').matches && navigator.canShare?.({ files: [file] })) try { return await navigator.share({ files: [file] }); } catch (e) { if (e.name === 'AbortError') return; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 60000);
}
async function exportZip(kind) {
  flush(); const z = new L.JSZip(), opt = { createFolders: false }, sorted = [...files.values()].sort((a, b) => (b.path === 'META-INF/MANIFEST.MF') - (a.path === 'META-INF/MANIFEST.MF'));
  for (const f of sorted) f.path.endsWith('/') ? z.folder(f.path) : isBin(f) ? z.file(f.path, f.text.slice(f.text.indexOf(',') + 1), { base64: true, ...opt }) : z.file(f.path, f.text, opt);
  giveFile(projects.get(pid).name.replace(/[^\p{L}\d ._-]/gu, '') + (kind === 'jar' ? '.jar' : '.zip'), await z.generateAsync({ type: 'blob', compression: 'DEFLATE' }));
}

/* ---------- Arborescence ---------- */
function drawTree() {
  if (!pid) { $('tree').innerHTML = '<p class="pad note">Ouvre ou crée un projet pour voir ses fichiers.</p>'; return; }
  const root = { d: {}, f: [] };
  for (const f of files.values()) { const parts = f.path.split('/'), nm = parts.pop(); let n = root; for (const p of parts) n = n.d[p] ||= { d: {}, f: [] }; if (nm) n.f.push(f); }
  const out = [];
  const walk = (n, path, lvl) => {
    const pad = 'style="padding-left:' + (10 + lvl * 14) + 'px"';
    for (const k of Object.keys(n.d).sort((a, b) => a.localeCompare(b))) {
      let name = k, node = n.d[k], full = path + k + '/';
      while (!node.f.length && Object.keys(node.d).length === 1) { const only = Object.keys(node.d)[0]; name += '/' + only; node = node.d[only]; full += only + '/'; }
      const shut = closed.has(full);
      out.push('<div class="row b" style="padding:0"><button class="nm" ' + pad + ' data-d="' + esc(full) + '" aria-expanded="' + !shut + '">' + '<svg class="i" style="width:16px" viewBox="0 0 24 24"><path d="' + (shut ? 'M9 6l6 6-6 6' : 'M6 9l6 6 6-6') + '"/></svg><b>' + esc(name) + '</b></button><button class="more" data-dm="' + esc(full) + '" aria-label="Actions du dossier">' + DOTS + '</button></div>');
      if (!shut) walk(node, full, lvl + 1);
    }
    for (const f of n.f.sort((a, b) => a.path.localeCompare(b.path))) out.push('<div class="row b' + (f.id === active ? ' on' : '') + '" style="padding:0;border-radius:0"><button class="nm" ' + pad + ' data-f="' + esc(f.id) + '">' + tag(f.path) + '<b>' + esc(base(f.path)) + '</b></button><button class="more" data-fm="' + esc(f.id) + '" aria-label="Actions du fichier">' + DOTS + '</button></div>');
  };
  walk(root, '', 0);
  $('tree').innerHTML = out.join('') || '<p class="pad note">Ce projet est vide.</p>';
}
const cleanPath = s => s.trim().replace(/\\/g, '/').split('/').filter(x => x && x !== '.' && x !== '..').join('/');
async function newFile(dir = '') { if (!pid) return openProject(null); const n = await ask('Nouveau fichier' + (dir ? ' dans ' + dir : ''), '', 'exemple.py'); if (!n) return; const p = dir + cleanPath(n); if (byPath(p)) return openFile(byPath(p)); openFile(addFile(p, '')); view.focus(); }
async function newDir(dir = '') { if (!pid) return openProject(null); const n = await ask('Nouveau dossier' + (dir ? ' dans ' + dir : ''), '', 'src'); if (n) { addFile(dir + cleanPath(n) + '/', ''); drawTree(); } }
function moveTo(f, path) { if (f.path === path) return; flush(); const old = byPath(path); if (old) { toast('Ce nom existe déjà'); return false; } f.path = path; states.delete(f.id); save(f); if (f.id === active) openFile(f); }
$('nf').onclick = () => newFile(); $('nd').onclick = () => newDir();
$('tree').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if (d.f) { openFile(files.get(d.f)); if (innerWidth <= 900) side(null); }
  else if (d.d) { closed.has(d.d) ? closed.delete(d.d) : closed.add(d.d); ls.set('closed.' + pid, [...closed]); drawTree(); }
  else if (d.fm) fileMenu(b, files.get(d.fm));
  else if (d.dm) { const dir = d.dm, inside = () => [...files.values()].filter(f => f.path.startsWith(dir)); menu(b, [['Nouveau fichier ici', () => newFile(dir)], ['Nouveau dossier ici', () => newDir(dir)], ['Renommer', async () => { const n = await ask('Déplacer ou renommer', dir.slice(0, -1)); if (n) { const to = cleanPath(n) + '/'; for (const f of inside()) moveTo(f, to + f.path.slice(dir.length)); drawTree(); drawTabs(); } }], ['Supprimer', async () => { if (await confirmBox('Supprimer le dossier « ' + dir + ' » et ses ' + inside().length + ' éléments ?', 'Supprimer')) { inside().forEach(removeFile); drawTree(); } }, 'bad']]); }
});
$('tree').addEventListener('contextmenu', e => { const b = e.target.closest('[data-f]'); if (b) { e.preventDefault(); fileMenu(b, files.get(b.dataset.f)); } });
function fileMenu(at, f) {
  menu(at, [['Renommer ou déplacer', async () => { const n = await ask('Nouveau chemin', f.path); if (n) { moveTo(f, cleanPath(n)); drawTree(); drawTabs(); } }], ['Dupliquer', () => { flush(); let i = 1, p; do p = f.path.replace(/(\.[^./]*)?$/, m => '-copie' + (i > 1 ? i : '') + m); while (++i && byPath(p)); openFile(addFile(p, f.text)); }],
    ['Copier le contenu', () => { flush(); copy(f.text); }], ['Supprimer', async () => { if (await confirmBox('Supprimer « ' + f.path + ' » ?', 'Supprimer')) { removeFile(f); drawTree(); } }, 'bad']]);
}
function drawTabs() {
  $('tabs').innerHTML = tabs.map(id => { const f = files.get(id); return '<div class="tab' + (id === active ? ' on' : '') + '"><button class="o" role="tab" aria-selected="' + (id === active) + '" data-o="' + esc(id) + '">' + tag(f.path) + esc(base(f.path)) + '</button><button class="x" data-x="' + esc(id) + '" aria-label="Fermer ' + esc(base(f.path)) + '">' + X + '</button></div>'; }).join('');
  $('tabs').querySelector('.on')?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
}
$('tabs').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; b.dataset.x ? dropTab(b.dataset.x) : openFile(files.get(b.dataset.o)); });

/* ---------- Panneaux ---------- */
let sideNow = null;
function side(name) {
  sideNow = name; $('side').hidden = !name; $('side').classList.toggle('wide', ['claude', 'style', 'links'].includes(name));
  for (const s of document.querySelectorAll('[data-sec]')) s.hidden = s.dataset.sec !== name;
  for (const b of document.querySelectorAll('nav [data-side]')) b.setAttribute('aria-pressed', b.dataset.side === (name === 'links' ? 'claude' : name));
  ls.set('side', name); if (name === 'claude') drawQuick(); if (name === 'links') drawLinks();
}
document.querySelector('nav').addEventListener('click', e => { const b = e.target.closest('[data-side]'); if (b) side(sideNow === b.dataset.side ? null : b.dataset.side); });
$('shade').onclick = () => side(null);
function term(on) { $('term').hidden = !on; $('bTerm').setAttribute('aria-pressed', on); ls.set('term', on); if (on) $('out').scrollTop = 1e9; }
$('bTerm').onclick = () => term($('term').hidden); $('tx').onclick = () => term(false);
{ const g = $('grip'); let y0, h0; g.onpointerdown = e => { y0 = e.clientY; h0 = $('term').offsetHeight; g.setPointerCapture(e.pointerId); }; g.onpointermove = e => { if (y0 === undefined) return; $('term').style.height = Math.max(110, Math.min(h0 + y0 - e.clientY, $('body').clientHeight - 140)) + 'px'; }; g.onpointerup = g.onpointercancel = () => { y0 = undefined; ls.set('termH', $('term').style.height); }; $('term').style.height = ls.get('termH', ''); }

let menuDone;
function menu(at, items) {
  const m = $('menu'); m.innerHTML = items.map((it, i) => it === '-' ? '<hr>' : '<button role="menuitem" class="b' + (it[2] ? ' bad' : '') + '" style="justify-content:flex-start" data-i="' + i + '">' + esc(it[0]) + '</button>').join('');
  m.hidden = $('veil').hidden = false;
  const r = at.getBoundingClientRect(); m.style.left = Math.max(6, Math.min(r.left, innerWidth - m.offsetWidth - 6)) + 'px'; m.style.top = Math.max(6, Math.min(r.bottom + 4, innerHeight - m.offsetHeight - 6)) + 'px';
  menuDone = i => { m.hidden = $('veil').hidden = true; if (i !== undefined) items[i][1](); };
}
$('menu').onclick = e => { const b = e.target.closest('button'); if (b) menuDone(b.dataset.i); }; $('veil').onclick = () => menuDone();
let dlgDone = null;
function dialog(text, value, hint, ok, input) {
  return new Promise(res => {
    const d = $('dlg'), i = $('dlgi'); d.querySelector('p').textContent = text; i.hidden = !input; i.value = value || ''; i.placeholder = hint || ''; d.querySelector('.main').textContent = ok || 'OK'; d.hidden = false;
    if (input) { i.focus(); const n = value ? value.lastIndexOf('/') + 1 : 0, dot = value ? value.lastIndexOf('.') : -1; i.setSelectionRange(n, dot > n ? dot : (value || '').length); } else d.querySelector('.main').focus();
    dlgDone = v => { d.hidden = true; dlgDone = null; res(v); };
  });
}
const ask = (t, v, h) => dialog(t, v, h, 'OK', true).then(x => x && x.trim() || null), confirmBox = (t, ok) => dialog(t, '', '', ok, false).then(x => x !== null);
$('dlg').firstChild.onsubmit = e => { e.preventDefault(); dlgDone($('dlgi').value); };
$('dlg').querySelector('[type=button]').onclick = () => dlgDone(null); $('dlg').onclick = e => { if (e.target === $('dlg')) dlgDone(null); };
let toastH; function toast(t) { $('toast').textContent = t; $('toast').hidden = false; clearTimeout(toastH); toastH = setTimeout(() => { $('toast').hidden = true; }, 3200); }
const copy = t => navigator.clipboard.writeText(t).then(() => toast('Copié'), () => toast('Copie refusée par le navigateur'));

/* ---------- Palette ---------- */
const COMMANDS = [['Lancer le fichier', () => run()], ['Afficher l’aperçu', () => togglePreview()], ['Mettre en forme', () => format()], ['Chercher dans le fichier', () => L.openSearchPanel(view)], ['Chercher dans le projet', () => { side('search'); $('q').focus(); }], ['Voir les problèmes', () => L.openLintPanel(view)],
  ['Aller à la ligne', async () => { const n = +await ask('Numéro de ligne'); const f = files.get(active); if (n && f) goLine(f.path, n); }], ['Commenter', cmd(L.toggleComment)], ['Tout replier', cmd(L.foldAll)], ['Tout déplier', cmd(L.unfoldAll)], ['Dupliquer la ligne', cmd(L.copyLineDown)], ['Supprimer la ligne', cmd(L.deleteLine)],
  ['Nouveau fichier', () => newFile()], ['Nouveau dossier', () => newDir()], ['Nouveau projet', () => openProject(null)], ['Exporter en .zip', () => pid && exportZip()], ['Terminal', () => $('bTerm').click()], ['Demander à l’IA', () => { side('claude'); $('prompt').focus(); }], ['Connecter mes IA', () => side('links')], ['Changer de style', () => side('style')], ['Réglages', () => side('settings')]];
let palItems = [], palI = 0, repoList = null;
function palette(q) { repoList = null; $('pal').hidden = false; $('palq').value = q || ''; drawPal(); $('palq').focus(); }
const fuzzy = (q, s) => { let i = 0, score = 0, last = -1; s = s.toLowerCase(); for (const c of q) { const j = s.indexOf(c, i); if (j < 0) return -1; score += j === last + 1 ? 3 : 1; last = j; i = j + 1; } return score - s.length / 100 + (base(s).includes(q) ? 10 : 0); };
function drawPal() {
  let q = $('palq').value.toLowerCase(); const cm = q.startsWith('>'); q = q.replace(/^>/, '').replace(/\s/g, '');
  const src = repoList || (cm ? [] : real().map(f => [base(f.path), f.path, () => openFile(f), f.path])).concat(cm || q || !pid ? COMMANDS.map(c => [c[0], cm ? '' : 'commande', c[1], c[0]]) : []);
  palItems = src.map(x => [fuzzy(q, x[3]), x]).filter(x => x[0] >= 0 || !q).sort((a, b) => b[0] - a[0]).slice(0, 40).map(x => x[1]); palI = 0;
  if (!q && (cm || repoList)) palItems = src;
  $('plist').innerHTML = palItems.map((x, i) => '<button data-i="' + i + '" class="b' + (i ? '' : ' on') + '" style="justify-content:flex-start">' + esc(x[0]) + '<small>' + esc(x[1]) + '</small></button>').join('') || '<p class="note" style="padding:0 10px">Rien trouvé.</p>';
}
function palGo(i) { const x = palItems[i]; $('pal').hidden = true; x && x[2](); }
$('find').onclick = () => palette(''); $('palq').oninput = drawPal; $('plist').onclick = e => { const b = e.target.closest('button'); if (b) palGo(b.dataset.i); }; $('pal').onclick = e => { if (e.target === $('pal')) $('pal').hidden = true; };
$('palq').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); palGo(palI); } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); const b = $('plist').querySelectorAll('button'); b[palI]?.classList.remove('on'); palI = Math.max(0, Math.min(b.length - 1, palI + (e.key === 'ArrowDown' ? 1 : -1))); b[palI]?.classList.add('on'); b[palI]?.scrollIntoView({ block: 'nearest' }); } };

addEventListener('keydown', e => {
  if (e.key === 'Escape') { if (!$('pal').hidden) $('pal').hidden = true; else if (dlgDone) dlgDone(null); else if (!$('menu').hidden) menuDone(); return; }
  if (!(e.metaKey || e.ctrlKey) || e.altKey) return;
  const k = e.key.toLowerCase(), go = { p: () => palette(e.shiftKey ? '>' : ''), b: () => side(sideNow ? null : 'files'), j: () => $('bTerm').click(), enter: () => run(), s: () => { flush(); toast('Enregistré'); } }[k] || (e.shiftKey && k === 'f' ? () => { side('search'); $('q').focus(); } : null);
  if (go) { e.preventDefault(); e.stopPropagation(); go(); }
}, true);

/* ---------- Recherche dans le projet ---------- */
let hits = [], qh;
function find() {
  flush(); const q = $('q').value, cs = $('qc').checked; hits = [];
  if (q) { const n = cs ? q : q.toLowerCase(); for (const f of real()) { if (isBin(f)) continue; const t = cs ? f.text : f.text.toLowerCase(); for (let i = t.indexOf(n); i >= 0 && hits.length < 500; i = t.indexOf(n, i + n.length)) hits.push([f, i]); } }
  $('qall').disabled = !hits.length;
  let last = null; $('hits').innerHTML = !q ? '' : hits.length ? hits.map(([f, i], k) => { const a = f.text.lastIndexOf('\n', i - 1) + 1, b = (f.text.indexOf('\n', i) + 1 || f.text.length + 1) - 1, s = Math.max(a, i - 18), hd = f === last ? '' : '<div class="hf">' + esc(f.path) + '</div>'; last = f; return hd + '<button class="hit b" style="border-radius:0" data-i="' + k + '">' + esc(f.text.slice(s, i).trimStart()) + '<mark>' + esc(f.text.slice(i, i + q.length)) + '</mark>' + esc(f.text.slice(i + q.length, Math.min(b, i + 80))) + '</button>'; }).join('') : '<p class="pad note">Aucun résultat.</p>';
}
$('q').oninput = () => { clearTimeout(qh); qh = setTimeout(find, 200); }; $('qc').onchange = find;
$('hits').onclick = e => { const b = e.target.closest('button'); if (!b) return; const [f, i] = hits[b.dataset.i]; openFile(f, i, i + $('q').value.length); if (innerWidth <= 900) side(null); };
$('qall').onclick = async () => {
  find(); const q = $('q').value, r = $('qr').value, fs = [...new Set(hits.map(h => h[0]))]; if (!fs.length) return;
  if (!await confirmBox('Remplacer « ' + q + ' » par « ' + r + ' » dans ' + fs.length + (fs.length > 1 ? ' fichiers ?' : ' fichier ?'), 'Remplacer')) return;
  const re = new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), $('qc').checked ? 'g' : 'gi'); for (const f of fs) setText(f, f.text.replace(re, () => r)); find(); toast('Remplacé'); livePreview();
};

/* ---------- Terminal et exécution ---------- */
let lines = 0;
function print(t, cls) {
  const o = $('out'), stick = o.scrollHeight - o.scrollTop - o.clientHeight < 40, s = document.createElement('span'); if (cls && cls !== 'out') s.className = cls;
  s.innerHTML = esc(t).replace(/File &#34;([^&]+)&#34;, line (\d+)/g, (m, p, n) => byPath(p) ? 'File <a data-p="' + p + '" data-n="' + n + '">' + p + ', ligne ' + n + '</a>' : m).replace(/([\w./-]+\.(?:jsx?|tsx?|mjs)):(\d+)(?::\d+)?/g, (m, p, n) => byPath(p) ? '<a data-p="' + p + '" data-n="' + n + '">' + m + '</a>' : m);
  o.append(s); if (++lines > 3000) { o.firstChild.remove(); lines--; } if (stick) o.scrollTop = 1e9;
}
const clearOut = () => { $('out').replaceChildren(); lines = 0; };
$('out').onclick = e => { const a = e.target.closest('a[data-p]'); if (a) goLine(a.dataset.p, +a.dataset.n); }; $('tclear').onclick = clearOut;
let job = null, pyWorker = null, pyUp = false;
function busy(on, asking) { $('stop').hidden = !on; $('run').querySelector('span').textContent = on ? 'En cours' : 'Lancer'; $('cl').className = asking ? 'ask' : ''; $('cmd').placeholder = asking ? 'Ta réponse' : 'aide'; }
function stopRun(said) { if (!job) return; job.worker.terminate(); if (job.kind === 'py') { pyWorker = null; pyUp = false; } job = null; busy(false); if (said) print('Arrêté.\n', 'sys'); }
$('stop').onclick = () => stopRun(true);
function finish(r) {
  const j = job; job = null; busy(false);
  if (j.kind === 'js') j.worker.terminate();
  let n = 0; for (const p in r.changed || {}) { const f = byPath(p); f ? setText(f, r.changed[p]) : addFile(p, r.changed[p]); n++; }
  if (n) { drawTree(); print(n + (n > 1 ? ' fichiers écrits' : ' fichier écrit') + ' dans le projet\n', 'sys'); }
  print((r.code ? 'Terminé avec une erreur' : 'Terminé') + ' en ' + ((performance.now() - j.t0) / 1000).toFixed(1) + ' s\n', 'sys'); if (r.code) offerFix('Le programme ' + j.path + ' s’arrête avec une erreur (voir le terminal). Trouve la cause et corrige.');
}
function offerFix(text) { const b = document.createElement('button'); b.className = 'btn'; b.style.cssText = 'margin:4px 0 8px;font-family:var(--fu)'; b.textContent = 'Corriger avec ' + AI.NAMES[AI.conf.who]; b.onclick = () => { side('claude'); say(text, true); }; $('out').append(b, '\n'); lines += 2; $('out').scrollTop = 1e9; }
function asked() { job.asking = true; busy(true, true); $('out').scrollTop = 1e9; $('cmd').focus(); }
function startPy() {
  const j = job;
  if (!pyWorker) { pyWorker = new Worker('py-worker.js', { type: 'module' }); print('Démarrage de Python, quelques secondes la première fois…\n', 'sys'); pyWorker.onerror = e => { if (job?.kind === 'py') { print('Python n’a pas pu démarrer : ' + (e.message || 'ce navigateur est peut-être trop ancien, mets iPadOS à jour') + '\n', 'err'); stopRun(); } }; }
  j.worker = pyWorker;
  pyWorker.onmessage = ({ data: [t, v] }) => {
    if (t === 'ready') { pyUp = true; return; }
    if (!job || job.kind !== 'py') return;
    if (t === 'out' || t === 'err') { job.seen += v.length; print(v, t); }
    else if (t === 'status') { if (v) print(v + '\n', 'sys'); }
    else if (t === 'ask') asked();
    else if (t === 'done') finish(v);
    else if (t === 'fatal') { print('Python s’est arrêté : ' + v + '\n', 'err'); stopRun(); }
  };
  pyWorker.postMessage({ files: j.files, entry: j.path, inputs: j.inputs, skip: j.seen, seed: j.seed });
}
function startJs() {
  const j = job, w = j.worker = new Worker(URL.createObjectURL(new Blob([jsWorkerSource(j.bundle, j.inputs, j.seen, j.seed)], { type: 'text/javascript' })));
  w.onmessage = ({ data: [t, v] }) => {
    if (job !== j || j.worker !== w) return;
    if (t === 'batch') for (const [k, s] of v) { j.seen++; k === 'clear' ? clearOut() : print(s, k); }
    else if (t === 'ask') { w.terminate(); j.prompt = v.prompt; print(v.prompt + ' '); asked(); } else if (t === 'done') finish(v);
  };
  w.onerror = e => { if (job === j) { print((e.message || 'Erreur') + '\n', 'err'); finish({ code: 1 }); } };
}
function runFile(path) {
  stopRun(); const map = fileMap(); term(true);
  print('› ' + path + '\n', 'cmd');
  job = { path, files: map, inputs: [], seen: 0, t0: performance.now(), seed: Math.random() * 2 ** 31 | 0, kind: path.endsWith('.py') ? 'py' : 'js' };
  if (job.kind === 'js') { try { job.bundle = bundle(map, path); } catch (e) { print(e.message.replace(/^Error transforming /, '') + '\n', 'err'); job = null; return; } }
  busy(true); job.kind === 'py' ? startPy() : startJs();
}
function pageFor(path) { // la page qui montre ce fichier
  if (/\.(html?|md|svg)$/.test(path)) return path;
  const dir = path.split('/').slice(0, -1);
  for (;;) { const p = [...dir, 'index.html'].join('/'); if (byPath(p)) return p; if (!dir.length) return null; dir.pop(); }
}
function run() {
  flush(); const f = files.get(active); if (!f) return toast('Ouvre un fichier à lancer');
  const p = f.path, page = pageFor(p);
  if (/\.py$/.test(p)) return runFile(p);
  if (/\.(html?|md|svg)$/.test(p)) return showPreview(p);
  if (/\.(css|jsx|tsx)$/.test(p) || isJs(p) && page && !/\bmain\.js$/.test(p) || page && /\.json$/.test(p)) { if (page) return showPreview(page); }
  if (isJs(p)) return runFile(p);
  const main = byPath('main.py') || byPath('main.js');
  if (main && !LANGS[ext(p)]?.[0].match(/Java|C|Rust|Go/)) return runFile(main.path);
  term(true); print('Le ' + (LANGS[ext(p)] || ['fichier'])[0] + ' ne s’exécute pas dans le navigateur : ici tu peux l’écrire' + (site ? ', demander de l’aide à ton IA, et compiler un mod avec GitHub (menu du projet)' : ', demander de l’aide à l’IA et l’exporter en .zip') + '.\n', 'warn');
}
$('run').onclick = run;
const hist = []; let hi = 0;
$('cl').onsubmit = e => {
  e.preventDefault(); const v = $('cmd').value; $('cmd').value = '';
  if (job?.asking) { job.asking = false; job.inputs.push(v); busy(true); if (job.kind === 'js') { $('out').lastChild.remove(); lines--; } job.kind === 'py' ? startPy() : startJs(); return; }
  if (!v.trim()) return; hist.push(v); hi = hist.length; print('› ' + v + '\n', 'cmd'); shell(v.trim());
};
$('cmd').onkeydown = e => { if (e.key === 'ArrowUp' || e.key === 'ArrowDown') { e.preventDefault(); hi = Math.max(0, Math.min(hist.length, hi + (e.key === 'ArrowUp' ? -1 : 1))); $('cmd').value = hist[hi] || ''; } if (e.ctrlKey && e.key === 'c') stopRun(true); };
async function shell(s) {
  const [c, ...a] = s.match(/"[^"]*"|\S+/g).map(x => x.replace(/^"|"$/g, '')), p = cleanPath(a[a[0]?.startsWith('-') ? 1 : 0] || ''), f = byPath(p), need = () => print(p ? 'Introuvable : ' + p + '\n' : 'Il manque un nom de fichier\n', 'err');
  if (!pid && !/^(aide|help|clear|js)$/.test(c)) return print('Ouvre d’abord un projet.\n', 'warn');
  flush();
  switch (c) {
    case 'aide': case 'help': return print('python fichier.py   lancer du Python\nnode fichier.js     lancer du JavaScript ou TypeScript\npy 2**10            calculer une ligne de Python\njs 1+1              calculer une ligne de JavaScript\nls, cat, touch, mkdir, rm, mv, clear\n', 'sys');
    case 'clear': return clearOut();
    case 'ls': { const d = p ? p + '/' : '', set2 = new Set([...files.values()].filter(x => x.path.startsWith(d)).map(x => { const r = x.path.slice(d.length).split('/'); return r[0] + (r.length > 1 ? '/' : ''); }).filter(Boolean)); return print([...set2].sort().join('\n') + '\n'); }
    case 'cat': return f ? print(f.text + '\n') : need();
    case 'touch': if (!p) return need(); if (!f) addFile(p, ''); return drawTree();
    case 'mkdir': if (!p) return need(); addFile(p + '/', ''); return drawTree();
    case 'rm': { const l = [...files.values()].filter(x => x.path === p || x.path.startsWith(p + '/')); if (!p || !l.length) return need(); if (l.length > 1 && !await confirmBox('Supprimer ' + l.length + ' éléments dans « ' + p + ' » ?', 'Supprimer')) return; l.forEach(removeFile); return drawTree(); }
    case 'mv': { if (!f || !a[1]) return need(); let to = cleanPath(a[1]); if (/\/$/.test(a[1])) to += '/' + base(p); moveTo(f, to); drawTree(); return drawTabs(); }
    case 'python': case 'python3': case 'node': case 'run': return f && (p.endsWith('.py') || isJs(p)) ? runFile(p) : need();
    case 'js': try { return print(inspect((0, eval)('(' + s.slice(3) + ')'), 1) + '\n'); } catch (e) { return print(e + '\n', 'err'); }
    case 'py': stopRun(); job = { path: '_ligne.py', files: { ...fileMap(), '_ligne.py': '_c = ' + JSON.stringify(s.slice(3)) + '\ntry:\n    _r = eval(_c)\n    if _r is not None: print(repr(_r))\nexcept SyntaxError:\n    exec(_c)\n' }, inputs: [], seen: 0, t0: performance.now(), seed: 1, kind: 'py' }; busy(true); return startPy();
    default: print('Commande inconnue : ' + c + '. Tape « aide ».\n', 'err');
  }
}

/* ---------- Aperçu ---------- */
const vend = {}, vendor = n => vend[n] ||= fetch('vendor/' + n).then(r => r.text());
let frame = null, liveH, seq = 0;
async function showPreview(path) {
  preview = path; $('view').hidden = false; $('bPrev').setAttribute('aria-pressed', 'true'); $('vt').textContent = base(path);
  const my = ++seq; let html;
  try { html = await buildPreview(fileMap(), path, vendor); } catch (e) { html = null; term(true); print(e.message + '\n', 'err'); }
  if (my !== seq || !html) return;
  const f = document.createElement('iframe'); f.sandbox = 'allow-scripts allow-forms allow-pointer-lock'; f.title = 'Aperçu de ' + path; f.srcdoc = html; frame = f; $('stage').replaceChildren(f);
}
function closePreview() { preview = null; seq++; frame = null; $('view').hidden = true; $('stage').replaceChildren(); $('bPrev').setAttribute('aria-pressed', 'false'); }
function togglePreview() { if (preview) return closePreview(); const f = files.get(active), p = f && pageFor(f.path) || real().find(x => /\.html?$/.test(x.path))?.path; p ? showPreview(p) : toast('Pas de page HTML ni Markdown à afficher'); }
let liveSig = '';
function livePreview() { clearTimeout(liveH); if (!preview || !set.live) return; liveH = setTimeout(() => { if (!preview) return; if (!byPath(preview)) return closePreview(); const s = pid + real().reduce((n, f) => n + f.t, 0) + preview; if (s === liveSig) return; liveSig = s; try { if (active && isJs(files.get(active).path)) compile(files.get(active).path, files.get(active).text); } catch { return; } showPreview(preview); }, 450); }
$('bPrev').onclick = togglePreview; $('vx').onclick = closePreview; $('vre').onclick = () => showPreview(preview);
$('vphone').onclick = () => $('vphone').setAttribute('aria-pressed', $('stage').classList.toggle('phone'));
addEventListener('message', e => {
  if (!frame || e.source !== frame.contentWindow || !e.data?.carbone) return; const { t, s } = e.data;
  if (t === 'nav') { const p = localRef(preview, String(s)), q = p && (byPath(p) || byPath(p + '/index.html')); q ? showPreview(q.path) : toast('Page introuvable : ' + s); }
  else if (t === 'key') run(); else if (t === 'clear') clearOut();
  else if (['out', 'err', 'warn'].includes(t)) { if (t === 'err' && $('term').hidden) term(true); print(String(s).slice(0, 20000), t); }
});

/* ---------- Mise en forme ---------- */
const script = src => vend['s' + src] ||= new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'vendor/' + src; s.onload = ok; s.onerror = no; document.head.append(s); });
const PRETTY = { js: ['babel', 'estree'], mjs: ['babel', 'estree'], jsx: ['babel', 'estree'], ts: ['typescript', 'estree'], tsx: ['typescript', 'estree'], json: ['babel', 'estree'], mcmeta: ['babel', 'estree'], css: ['postcss'], html: ['html', 'postcss', 'babel', 'estree'], htm: ['html', 'postcss', 'babel', 'estree'], md: ['markdown'] };
const PARSER = { js: 'babel', mjs: 'babel', jsx: 'babel', ts: 'typescript', tsx: 'typescript', json: 'json', mcmeta: 'json', css: 'css', html: 'html', htm: 'html', md: 'markdown' };
async function format() {
  flush(); const f = files.get(active); if (!f) return; const e = ext(f.path);
  if (!PRETTY[e]) { if (e === 'py' || e === 'yml' || e === 'yaml') return toast('Pas de mise en forme automatique pour ce langage'); const sel = view.state.selection; L.selectAll(view); L.indentSelection(view); const n = view.state.doc.length; view.dispatch({ selection: { anchor: Math.min(sel.main.head, n) } }); return toast('Indentation refaite'); }
  try {
    await Promise.all(['prettier.js', ...PRETTY[e].map(p => 'prettier-' + p + '.js')].map(script));
    const pos = view.state.selection.main.head, r = await prettier.formatWithCursor(f.text, { parser: PARSER[e], plugins: Object.values(prettierPlugins), tabWidth: +set.tab, singleQuote: true, printWidth: 100, cursorOffset: pos });
    if (active !== f.id) return; if (r.formatted !== f.text) { setText(f, r.formatted); view.dispatch({ selection: { anchor: Math.max(0, Math.min(r.cursorOffset, view.state.doc.length)) }, scrollIntoView: true }); } toast('Mis en forme');
  } catch (err) { toast('Corrige d’abord : ' + String(err.message || 'chargement impossible').split('\n')[0]); }
}
$('fmt').onclick = format; $('nerr').onclick = () => L.openLintPanel(view); $('pos').onclick = () => COMMANDS.find(c => c[0] === 'Aller à la ligne')[1]();
$('sync').onclick = () => toast(cloud ? 'Tes projets sont gardés ici et dans ton compte Claude.' : 'Tes projets sont gardés dans ce navigateur. Exporte-les en .zip pour une copie sûre.');
$('lang').onclick = () => toast('Le langage suit l’extension du fichier');

/* ---------- Assistants ---------- */
let talk = [], ctl = null;
const QUICK = [['Expliquer', 'Explique ce code simplement.', 0], ['Corriger', 'Trouve les bugs de ce fichier et corrige-les.', 1], ['Améliorer', 'Propose trois améliorations pour ce projet, les plus utiles d’abord, sans rien changer encore.', 0], ['Commenter', 'Ajoute des commentaires courts et utiles dans ce fichier.', 1]];
const who = () => AI.conf.who, doing = () => $('amode').value === 'do';
function drawQuick() {
  $('awho').innerHTML = Object.entries(AI.NAMES).map(([k, n]) => '<button data-w="' + k + '" aria-pressed="' + (k === who()) + '">' + n + '</button>').join('');
  $('quick').innerHTML = QUICK.map((q, i) => '<button class="btn b" data-i="' + i + '">' + q[0] + '</button>').join('');
  const on = AI.ready(who()), n = AI.NAMES[who()]; $('sendb').disabled = !on && !ctl; $('prompt').placeholder = doing() ? 'Dis à ' + n + ' ce qu’il doit créer ou changer' : 'Pose une question à ' + n;
  if (!talk.length) $('chat').innerHTML = on ? '<p class="note">' + n + ' voit la liste des fichiers, celui qui est ouvert et le terminal. Il ouvre les autres quand il en a besoin.</p>' : '<p class="note">' + n + (site || who() === 'claude' ? ' n’est pas encore connecté.' : ' se connecte seulement dans la version écran d’accueil.') + '</p><button class="btn main" data-go="links">Connexions</button>';
}
function resetChat(wipe) { ctl?.abort(); ctl = null; $('sendb').textContent = 'Envoyer'; if (wipe === true && pid) ls.set('talk.' + pid, null); talk = []; drawQuick(); }
function restoreTalk() {
  talk = (ls.get('talk.' + pid, null) || []).filter(m => m && typeof m.content === 'string'); if (!talk.length) return drawQuick(); $('chat').replaceChildren();
  for (const m of talk) { if (m.hide) continue; const d = document.createElement('div'); d.className = m.role === 'user' ? 'me' : 'ai'; if (m.role === 'user') d.textContent = m.content; else rich(d, m.content, true); $('chat').append(d); }
  drawQuick();
}
const keepTalk = () => { if (pid) ls.set('talk.' + pid, talk.slice(-16).map(m => ({ ...m, content: m.content.slice(0, 30000) }))); };
$('cclear').onclick = () => resetChat(true); $('clinks').onclick = () => side('links');
$('awho').onclick = e => { const b = e.target.closest('button'); if (b && !ctl) { AI.conf.who = b.dataset.w; AI.keep(); drawQuick(); } };
$('amode').value = ls.get('amode', 'do'); $('amode').onchange = () => { ls.set('amode', $('amode').value); drawQuick(); };
$('quick').onclick = e => { const b = e.target.closest('button'); if (b) { const q = QUICK[b.dataset.i]; say(q[1], !!q[2]); } };
$('sendb').onclick = () => { if (ctl) return ctl.abort(); const t = $('prompt').value.trim(); if (t) { $('prompt').value = ''; say(t); } };
$('prompt').onkeydown = e => { if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) { e.preventDefault(); e.stopPropagation(); if (!ctl) $('sendb').click(); } };

function context(max, act) {
  flush(); const f = files.get(active), all = real(), txt = all.filter(x => !isBin(x)), forge = all.some(x => /META-INF\/mods\.toml$/.test(x.path)), fabric = all.some(x => /fabric\.mod\.json$/.test(x.path)); let c = AI.RULES;
  c += act ? '\n\nMode : tu agis. Tes blocs sont appliqués tout de suite, et l’utilisateur peut tout annuler. Fais ce qui est demandé en entier, puis résume en une ou deux phrases.' : '\n\nMode : tu discutes. Explique et conseille ; ne donne un bloc avec chemin que si on te demande une modification.';
  if (forge || fabric) c += '\n\nC’est un mod Minecraft ' + (forge ? 'Forge' : 'Fabric') + '. Regarde build.gradle et gradle.properties pour la version, et n’utilise que l’API de cette version. Respecte le style et les registres déjà en place. Un nouvel objet demande aussi son modèle, sa traduction et sa texture : tu ne peux pas créer de .png, alors dis quelles textures manquent.';
  const list = txt.map(x => x.path).concat(all.filter(isBin).map(x => x.path)); let l = '', i = 0; while (i < list.length && l.length < max * .25) l += list[i++] + '\n';
  c += '\n\nProjet « ' + (projects.get(pid)?.name || '') + ' », ' + all.length + ' fichiers :\n' + l + (i < list.length ? '… et ' + (list.length - i) + ' autres\n' : '');
  if (f && !isBin(f)) { const n = Math.floor(max * .4); c += '\nFichier ouvert ' + f.path + (f.text.length > n ? ' (début seulement)' : '') + ' :\n<fichier>\n' + f.text.slice(0, n) + '\n</fichier>\n'; const s = view.state.selection.main; if (!s.empty) c += '\nSélection de l’utilisateur :\n' + view.state.sliceDoc(s.from, s.to).slice(0, max * .1) + '\n'; }
  const o = $('out').textContent.slice(-Math.min(3000, max * .12)); if (o.trim()) c += '\nFin du terminal :\n' + o; return c;
}
const colorEdit = code => { let s = ''; return code.split('\n').map(l => { if (/^<{5,}/.test(l)) s = 'del'; else if (/^={5,}/.test(l)) s = 'add'; else if (/^>{5,}/.test(l)) s = ''; else return '<span class="' + s + '">' + esc(l) + '\n</span>'; return ''; }).join(''); };
function rich(el, text, finished) { // réponse d'une IA, toujours échappée
  const parts = AI.parse(text, finished).parts;
  el.innerHTML = parts.map(p => p.t === 'text' ? '<p>' + esc(p.text).replace(/^#+ (.*)$/gm, '<b>$1</b>').replace(/\*\*([^*\n]+)\*\*/g, '<b>$1</b>').replace(/`([^`\n]+)`/g, '<code>$1</code>') + '</p>'
    : '<div class="cb">' + (p.path ? '<em>' + esc(p.path) + '</em>' : '') + '<pre><code>' + (p.t === 'edit' ? colorEdit(p.code) : esc(p.code)) + '</code></pre>' + (p.closed ? '<div>' + (p.path ? '<button data-a="put">' + (p.t === 'edit' ? 'Appliquer' : byPath(p.path) ? 'Remplacer' : 'Créer') + '</button>' : '<button data-a="ins">Insérer</button>') + '<button data-a="copy">Copier</button></div>' : '') + '</div>').join('');
  const blocks = parts.filter(p => p.t !== 'text'); el.querySelectorAll('.cb').forEach((b, i) => { b._p = blocks[i]; });
}
// Écrit les changements. Renvoie ce qui a été fait, ce qui a échoué, et de quoi revenir en arrière.
function applyAll(list) {
  flush(); const before = new Map(), ok = [], bad = [];
  for (const p of list) {
    const f = byPath(p.path);
    try {
      if (f && isBin(f)) throw new Error('fichier binaire');
      if (p.t === 'edit' && !f) throw new Error('ce fichier n’existe pas');
      const t = p.t === 'edit' ? eol(f, AI.patch(f.text, p.code)) : p.code.replace(/\n*$/, '\n');
      if (!before.has(p.path)) before.set(p.path, f ? f.text : null);
      f ? setText(f, t) : addFile(p.path, t); if (!ok.includes(p.path)) ok.push(p.path);
    } catch (e) { bad.push([p.path, e.message]); }
  }
  const redraw = () => { drawTree(); drawTabs(); livePreview(); }; redraw();
  return { ok, bad, undo() { for (const [p, t] of before) { const f = byPath(p); if (t === null) { if (f) removeFile(f); } else if (f) setText(f, t); else addFile(p, t); } redraw(); } };
}
function card(box, res) {
  const d = document.createElement('div'), b = document.createElement('button'), ul = document.createElement('div'), here = pid; d.className = 'done'; d.innerHTML = '<b>' + res.ok.length + (res.ok.length > 1 ? ' fichiers modifiés' : ' fichier modifié') + '</b>';
  for (const p of res.ok) { const a = document.createElement('button'); a.textContent = p; a.onclick = () => { const f = byPath(p); if (f) { openFile(f); if (innerWidth <= 900) side(null); } }; ul.append(a); }
  b.className = 'btn'; b.textContent = 'Annuler ces changements'; b.onclick = () => { if (pid !== here) return; res.undo(); b.disabled = true; b.textContent = 'Annulé'; }; d.append(ul, b); box.append(d);
}
$('chat').addEventListener('click', e => {
  if (e.target.closest('[data-go]')) return side('links');
  const b = e.target.closest('[data-a]'); if (!b) return; const p = b.closest('.cb')._p, a = b.dataset.a;
  if (a === 'copy') return copy(p.code);
  if (a === 'ins') { if (view.dom.hidden) return toast('Ouvre un fichier d’abord'); view.dispatch(view.state.replaceSelection(p.code)); return toast('Inséré'); }
  if (!pid) return toast('Ouvre un projet d’abord');
  const r = applyAll([p]); if (r.bad.length) return toast('Pas appliqué : ' + r.bad[0][1]); card(b.closest('.ai'), r); const f = byPath(p.path); if (f) openFile(f);
});
const note = (box, t) => { const p = document.createElement('p'); p.className = 'note'; p.textContent = t; box.append(p); return p; };
const AIERR = { rate_limited: 'Limite atteinte, réessaie dans un moment.', not_granted: 'Tu n’as pas autorisé Claude dans cette page.', prompt_too_large: 'Trop long pour une seule demande.' };

async function say(text, act = doing()) {
  if (ctl) return; const w = who();
  if (!AI.ready(w)) { side(site || w === 'claude' ? 'links' : 'claude'); return toast(AI.NAMES[w] + ' n’est pas connecté'); }
  if (act && !pid) return createFromIdea(text);
  if (!talk.length) $('chat').replaceChildren();
  const sc = $('chat'), me = document.createElement('div'), mine = ctl = new AbortController(), here = pid, max = AI.budget(w);
  me.className = 'me'; me.textContent = text; sc.append(me); $('sendb').textContent = 'Arrêter'; $('sendb').disabled = false; talk.push({ role: 'user', content: text });
  const alive = () => ctl === mine && !mine.signal.aborted && pid === here; let retried = false, touched = false;
  try {
    for (let round = 0; round < 10; round++) {
      const ai = document.createElement('div'); ai.className = 'ai'; note(ai, AI.NAMES[w] + ' réfléchit…'); sc.append(ai); sc.scrollTop = 1e9;
      const sys = context(max, act), turns = []; let room = max - Math.min(sys.length, max * .8); // garde les derniers échanges qui tiennent
      for (let i = talk.length - 1; i >= 0; i--) { const c = talk[i].content; if (turns.length && c.length > room) break; turns.unshift({ role: talk[i].role, content: c.slice(0, max) }); room -= c.length; }
      while (turns[0].role !== 'user') turns.shift();
      let got;
      try { got = await AI.ask(w, sys, turns, { signal: mine.signal, onText: t => { if (!alive()) return; const st = sc.scrollHeight - sc.scrollTop - sc.clientHeight < 80; rich(ai, t, false); if (st) sc.scrollTop = 1e9; } }); }
      catch (e) {
        if (pid !== here || ctl !== mine) return;
        if (e?.text) { rich(ai, e.text, true); talk.push({ role: 'assistant', content: e.text }); } else ai.replaceChildren();
        note(ai, mine.signal.aborted ? 'Arrêté.' : AIERR[e?.code] || (e instanceof Error ? e.message : 'Pas de réponse, réessaie.')); break;
      }
      if (!alive()) return;
      rich(ai, got.text, true); talk.push({ role: 'assistant', content: got.text });
      const r = AI.parse(got.text, true); let back = '';
      if (act && r.changes.length) {
        const res = applyAll(r.changes); if (res.ok.length) { touched = true; card(ai, res); }
        for (const [p, m] of res.bad) note(ai, 'Pas appliqué dans ' + p + ' : ' + m);
        if (res.bad.length && !retried) { retried = true; back += 'Ces modifications n’ont pas pu être appliquées :\n' + res.bad.map(([p, m]) => p + ' : ' + m).join('\n') + '\nRefais seulement celles-là, à partir du contenu exact ci-dessous.\n'; r.reads.push(...res.bad.map(x => x[0]).filter(byPath)); }
      }
      for (const p of act ? r.dels : []) { if (!byPath(p)) continue; const b = document.createElement('button'); b.className = 'btn'; b.textContent = 'Supprimer ' + p; b.onclick = async () => { if (await confirmBox('Supprimer « ' + p + ' » ?', 'Supprimer')) { const x = byPath(p); if (x) removeFile(x); drawTree(); b.disabled = true; } }; ai.append(b); }
      if (got.cut) note(ai, 'Réponse coupée car trop longue. Écris « continue » pour la suite.');
      const reads = [...new Set(r.reads)], per = Math.floor(max * .5 / Math.max(1, reads.length));
      for (const p of reads) { const f = byPath(p); back += '\n<fichier chemin="' + p + '">\n' + (!f ? '(introuvable)' : isBin(f) ? '(binaire)' : f.text.slice(0, per) + (f.text.length > per ? '\n(coupé ici)' : '')) + '\n</fichier>'; }
      if (!back || got.cut) break;
      if (round === 9) { note(ai, 'Arrêté après dix étapes. Écris « continue » si ce n’est pas fini.'); break; }
      talk.push({ role: 'user', content: back, hide: true });
    }
  } finally { if (ctl === mine) { ctl = null; $('sendb').textContent = 'Envoyer'; drawQuick(); } if (pid === here) { keepTalk(); sc.scrollTop = 1e9; } }
  return touched;
}
async function createFromIdea(idea) {
  if (!AI.ready(who())) { toast('Connecte d’abord une IA'); return side('links'); }
  const mod = /\b(mods?|minecraft|forge)\b/i.test(idea), base = mod ? TEMPLATES.find(t => t.id === 'forge').files : {}, name = idea.replace(/\s+/g, ' ').trim().split(' ').slice(0, 6).join(' ').slice(0, 40);
  await newProject(name, { ...base, 'IDEE.md': idea + '\n' }); side('claude');
  const ok = await say('Crée ce projet à partir de mon idée : ' + idea + '\n\n' + (mod ? 'Pars du mod Forge 1.20.1 déjà présent : renomme-le comme il faut et garde build.gradle cohérent.' : 'Choisis la forme la plus adaptée : une page web (index.html, style.css, script.js), ou du Python (main.py). Fais une première version complète, soignée et qui marche.'), true);
  if (ok) { const page = byPath('index.html'); if (page) { openFile(page); showPreview('index.html'); } else openFirst(); }
}
$('idea').onsubmit = e => { e.preventDefault(); const t = $('ideat').value.trim(); if (!t) return $('ideat').focus(); if (!AI.ready(who())) { toast('Connecte d’abord une IA'); return side('links'); } $('ideat').value = ''; createFromIdea(t); };

/* ---------- Connexions ---------- */
const INFO = {
  claude: ['Clé API Claude', 'https://platform.claude.com/settings/keys', 'La clé est payée à l’usage, à part de ton abonnement Claude. Avec ton abonnement, utilise plutôt Carbone dans Claude.'],
  gpt: ['Clé API OpenAI', 'https://platform.openai.com/api-keys', 'La clé est payée à l’usage, à part de ton abonnement ChatGPT.'],
};
const PC = 'setx OLLAMA_ORIGINS "https://infern0318.github.io"', PC2 = 'tailscale serve --bg --https=8443 11434';
const pickModel = w => AI.conf[w].models?.length ? '<label>Modèle<select data-m="' + w + '" id="m-' + w + '">' + AI.conf[w].models.map(m => '<option' + (m === AI.conf[w].model ? ' selected' : '') + '>' + esc(m) + '</option>').join('') + '</select></label>' : '';
const state = ok => '<span class="st' + (ok ? ' ok' : '') + '">' + (ok ? 'Connecté' : 'Pas connecté') + '</span>';
function drawLinks() {
  const c = AI.conf, out = (u, t) => '<a href="' + u + '" target="_blank" rel="noopener">' + t + '</a>';
  const field = (w, label, ph, type, val) => '<label>' + label + '<input id="k-' + w + '" type="' + type + '" placeholder="' + ph + '" value="' + esc(val || '') + '" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"></label>';
  const btns = (ok, has) => '<div class="btns"><button class="btn main" data-l="check">' + (ok ? 'Revérifier' : 'Connecter') + '</button>' + (has ? '<button class="btn" data-l="off">Oublier</button>' : '') + '</div>';
  if (!site) { $('linkp').innerHTML = '<div class="lk"><h3>Claude' + state(!!AI.account) + '</h3><p class="note">' + (AI.account ? 'Carbone utilise directement ton compte Claude, sans clé.' : 'Claude n’est pas disponible dans cette fenêtre.') + '</p></div><div class="lk"><h3>ChatGPT, Nexus et GitHub</h3><p class="note">Une page ouverte dans Claude n’a pas le droit de contacter d’autres services. Ils se connectent dans la version écran d’accueil :</p><p>' + out('https://infern0318.github.io/carbone/', 'infern0318.github.io/carbone') + '</p></div>'; return; }
  $('linkp').innerHTML = ['claude', 'gpt'].map(w => '<div class="lk" data-w="' + w + '"><h3>' + AI.NAMES[w] + state(c[w].ok) + '</h3>' + field(w, INFO[w][0], w === 'claude' ? 'sk-ant-…' : 'sk-…', 'password', c[w].key) + pickModel(w) + btns(c[w].ok, c[w].key) + '<p class="note">' + out(INFO[w][1], 'Créer une clé') + '. ' + INFO[w][2] + '</p></div>').join('') +
    '<div class="lk" data-w="nexus"><h3>Nexus' + state(c.nexus.ok) + '</h3>' + field('nexus', 'Adresse de Nexus', 'https://mon-pc.xxx.ts.net:8443', 'url', c.nexus.url) + pickModel('nexus') + btns(c.nexus.ok, c.nexus.url) +
    '<details' + (c.nexus.ok ? '' : ' open') + '><summary>À faire une fois sur ton PC</summary><ol><li>Dans PowerShell :<code class="cmdl">' + esc(PC) + '</code><button class="btn" data-l="c1">Copier</button></li><li>Dans les réglages d’Ollama, active « Expose Ollama to the network ». Si Windows demande d’autoriser l’accès au réseau, refuse : Tailscale n’en a pas besoin.</li><li>Quitte Ollama, puis relance-le.</li><li>Dans PowerShell :<code class="cmdl">' + esc(PC2) + '</code><button class="btn" data-l="c2">Copier</button></li><li>Colle ici l’adresse https affichée.</li></ol></details><p class="note">Gratuit et privé. Sur un PC sans carte graphique, une réponse peut prendre plusieurs minutes.</p></div>' +
    '<div class="lk" data-w="gh"><h3>GitHub' + state(c.gh.ok) + '</h3>' + field('gh', 'Jeton GitHub', 'ghp_…', 'password', c.gh.key) + btns(c.gh.ok, c.gh.key) + '<p class="note">' + (c.gh.ok ? 'Connecté comme ' + esc(c.gh.login) + '. ' : '') + out('https://github.com/settings/tokens/new?scopes=repo,workflow&description=Carbone', 'Créer un jeton') + ' : choisis une date d’expiration, puis « Generate token ». Il sert à ouvrir tes dépôts, envoyer tes changements et compiler tes mods.</p></div>' +
    '<p class="note">Les clés restent dans ce navigateur, non chiffrées, et ne partent que vers le service concerné. Fixe une limite de dépense sur chaque compte, et ne les donne à personne, même à une IA.</p>';
}
$('linkp').addEventListener('change', e => { const w = e.target.dataset.m; if (w) { AI.conf[w].model = e.target.value; AI.keep(); } });
$('linkp').addEventListener('click', async e => {
  const b = e.target.closest('[data-l]'); if (!b) return; const a = b.dataset.l, w = b.closest('.lk').dataset.w, c = AI.conf[w];
  if (a === 'c1' || a === 'c2') return copy(a === 'c1' ? PC : PC2);
  if (a === 'off') { AI.conf[w] = {}; AI.keep(); return drawLinks(); }
  const v = $('k-' + w).value.trim(); if (!v) return $('k-' + w).focus();
  if (w === 'nexus') c.url = v; else c.key = v; c.ok = false; b.disabled = true; b.textContent = 'Vérification…';
  try {
    if (w === 'gh') { c.login = (await GH.api('/user')).login; c.ok = true; AI.keep(); } else { await AI.check(w); AI.conf.who = w; AI.keep(); }
    toast((w === 'gh' ? 'GitHub' : AI.NAMES[w]) + ' est connecté'); drawLinks();
  } catch (x) { if (w !== 'nexus') delete c.key; AI.keep(); const box = b.closest('.lk'); box.querySelector('.bad')?.remove(); note(box, x.message).className = 'bad'; b.disabled = false; b.textContent = 'Réessayer'; }
});

/* ---------- GitHub ---------- */
const needGit = () => { if (AI.conf.gh.key) return true; side('links'); toast('Connecte d’abord GitHub, en bas de la liste'); return false; };
const isMod = () => !!(byPath('build.gradle') || byPath('build.gradle.kts'));
const githubActions = () => { const g = projects.get(pid).gh; return ['-', g ? ['Envoyer vers ' + g.repo.split('/')[1], () => sendRepo(false)] : ['Mettre sur GitHub', () => sendRepo(false)], ...(isMod() ? [['Compiler le mod', () => sendRepo(true)]] : []), '-']; };
async function openRepo() {
  if (!needGit()) return; toast('Lecture de tes dépôts…');
  try { const list = await GH.repos(); palette(''); repoList = list.map(r => [r.full_name.split('/')[1], r.private ? 'privé' : 'public', () => loadRepo(r.full_name), r.full_name]); drawPal(); } catch (e) { toast(e.message); }
}
async function loadRepo(repo) {
  term(true); print('Ouverture de ' + repo + '…\n', 'sys');
  try { const r = await GH.open(repo, decode, (n, t) => { $('tt').textContent = n + ' / ' + t + ' fichiers'; }); await newProject(repo.split('/')[1], r.files, undefined, { gh: r.gh }); print('Dépôt ouvert.' + (r.skipped ? ' ' + r.skipped + ' fichiers de plus de 8 Mo ne sont pas affichés, ils restent intacts sur GitHub.' : '') + '\n', 'sys'); }
  catch (e) { print(e.message + '\n', 'err'); } finally { $('tt').textContent = 'Terminal'; }
}
let sending = false;
async function sendRepo(compile) {
  if (!needGit() || sending) return; flush(); sending = true; const here = pid, p = projects.get(pid); term(true);
  try {
    if (!p.gh) {
      const n = await ask('Nom du nouveau dépôt (privé)', p.name.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^\w.-]+/g, '-').replace(/^-+|-+$/g, '').toLowerCase()); if (!n) return;
      const r = await GH.create(n); p.gh = { repo: r.full_name, branch: r.default_branch, base: {} }; saveProject(p); print('Dépôt privé créé : ' + r.full_name + '\n', 'sys'); await new Promise(x => setTimeout(x, 1500));
    }
    if (compile && byPath(GH.FLOW_PATH)?.text !== GH.FLOW) { const f = byPath(GH.FLOW_PATH); f ? setText(f, GH.FLOW) : addFile(GH.FLOW_PATH, GH.FLOW); drawTree(); }
    print('Comparaison avec GitHub…\n', 'sys'); const map = fileMap(), d = await GH.diff(p.gh, map); let sha = d.h.commit;
    if (d.put.length || d.del.length) {
      const q = d.put.length + (d.put.length > 1 ? ' fichiers à envoyer' : ' fichier à envoyer') + (d.del.length ? ' et ' + d.del.length + ' à supprimer' : '') + ' dans ' + p.gh.repo + '.' + (d.clash.length ? ' Attention, ' + d.clash.slice(0, 4).join(', ') + (d.clash.length > 4 ? '…' : '') + ' a aussi changé sur GitHub : ta version le remplacera.' : '');
      const m = await ask(q + ' Décris ce que tu as changé :', compile ? 'Mise à jour du mod' : 'Mise à jour'); if (!m) return print('Rien n’a été envoyé.\n', 'sys');
      sha = await GH.push(p.gh, map, d, m, (n, t) => { $('tt').textContent = 'Envoi ' + n + ' / ' + t; }); saveProject(p); print('Envoyé sur GitHub.\n', 'sys');
    } else print('Tout est déjà sur GitHub.\n', 'sys');
    if (!compile) return; let last = '';
    const r = await GH.build(p.gh.repo, sha, t => { if (t && t !== last) print(t + '…\n', 'sys'); last = t; $('tt').textContent = t || 'Terminal'; }, () => pid === here);
    if (!r) return;
    const link = (u, t) => { const a = document.createElement('a'); a.href = u; a.target = '_blank'; a.rel = 'noopener'; a.textContent = t; $('out').append(a, '\n'); lines += 2; $('out').scrollTop = 1e9; };
    if (r.ok) { print('Mod compilé.\n', 'cmd'); for (const j of r.jars) if (/^https:\/\//.test(j.url)) link(j.url, 'Télécharger ' + j.name); }
    else { print('La compilation a échoué :\n' + r.log + '\n', 'err'); if (/^https:\/\//.test(r.url)) link(r.url, 'Voir le détail sur GitHub'); offerFix('La compilation du mod échoue avec ces erreurs (voir la fin du terminal). Lis les fichiers concernés et corrige.'); }
  } catch (e) { print(e.message + '\n', 'err'); } finally { sending = false; $('tt').textContent = 'Terminal'; }
}

/* ---------- Réglages et démarrage ---------- */
for (const k of ['extra', 'size', 'tab', 'wrap', 'keys', 'live']) { const e = $('s-' + k), c = e.type === 'checkbox'; c ? e.checked = set[k] : e.value = set[k]; e.onchange = () => { set[k] = c ? e.checked : e.value; ls.set('set', set); apply(); }; }
function apply() { retheme(); drawKeys(); chrome(); }
function pickImage(ask) { if (ask) { $('pickimg').value = ''; $('pickimg').click(); } else idbReady.then(() => store.get('files', '__fond')).then(f => f ? Style.image(f.text) : Style.noImage()); }
$('pickimg').onchange = async () => {
  const f = $('pickimg').files[0]; if (!f) return; const u = URL.createObjectURL(f), i = new Image();
  try { i.src = u; await i.decode(); } catch { return toast('Image illisible'); } finally { setTimeout(() => URL.revokeObjectURL(u), 5000); }
  const k = Math.min(1, 1800 / Math.max(i.naturalWidth, i.naturalHeight)), c = document.createElement('canvas'); c.width = i.naturalWidth * k; c.height = i.naturalHeight * k; c.getContext('2d').drawImage(i, 0, 0, c.width, c.height);
  const url = c.toDataURL('image/jpeg', .82); store.put('files', { id: '__fond', p: '__style', path: 'fond.jpg', text: url, t: 0 }); Style.image(url, true);
};
addEventListener('pagehide', flush); document.addEventListener('visibilitychange', () => { if (document.hidden) flush(); });
self.claude?.hot?.snapshot?.(() => { flush(); return { q: $('prompt').value }; }); self.claude?.hot?.ready?.(d => { if (d?.q) $('prompt').value = d.q; });
// Version installée sur l'écran d'accueil : hors ligne, clavier, invitation à l'ajouter
if (site) {
  navigator.serviceWorker?.register('sw.js').catch(() => {}); navigator.storage?.persist?.().catch(() => {});
  const vv = visualViewport; let full = 0;
  const fit = () => { full = Math.max(full, innerHeight); const kb = vv.scale < 1.05 && full - vv.height > 120; document.body.style.height = kb ? vv.height + 'px' : ''; $('app').classList.toggle('kb', kb); if (kb) scrollTo(0, 0); };
  vv.addEventListener('resize', fit); vv.addEventListener('scroll', fit); addEventListener('orientationchange', () => { full = 0; });
  if (!matchMedia('(display-mode:standalone)').matches && !navigator.standalone && /iPad|iPhone|Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1 && !ls.get('noinstall', false)) {
    $('install').innerHTML = '<p><b>Mets-moi sur ton écran d’accueil</b><br>Dans Safari : bouton Partager, puis « Sur l’écran d’accueil ».</p><button>Fermer</button>'; $('install').hidden = false;
    $('install').lastChild.onclick = () => { $('install').hidden = true; ls.set('noinstall', true); };
  }
}
(async () => {
  Style.init({ changed: d => { dark = d; retheme(); }, image: pickImage, ask: (t, v) => ask(t, v), copy, toast, menu }); apply(); drawHome(); drawTree(); await idbReady;
  for (const p of await store.all('projects')) projects.set(p.id, p);
  const last = ls.get('pid', null), sd = ls.get('side', 'files');
  await openProject(projects.get(last) && !projects.get(last).del ? last : null);
  side(innerWidth > 900 && pid ? sd : null); if (pid && ls.get('term', false)) term(true); drawHome(); status(); connect();
  if (self.claude?.use) { claude.use('downloads').then(d => { downloads = d; }, () => {}); claude.use('sample').then(s => { AI.account = s; drawQuick(); }, () => {}); }
})();
}
