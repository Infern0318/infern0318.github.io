'use strict';
// Tout l'aspect de l'app : ambiances, fonds animés, polices, formes, disposition. app.js appelle Style.init().
const Style = (() => {
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
const mix = (a, b, t) => { const x = hex(a), y = hex(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join(''); };
const lum = c => { const [r, g, b] = hex(c).map(v => (v /= 255) <= .04045 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; };
const rgba = (c, a) => 'rgba(' + hex(c).join(',') + ',' + a + ')';

// id: [nom, fond, texte, accent, mots-clés, chaînes, nombres, fonctions, types, commentaires, ponctuation, scène]
const THEMES = {
  carbone: ['Carbone', '#191b1c', '#e6e8e6', '#ff7a59', '#ff8f73', '#b5d58a', '#f0c674', '#7cc7e8', '#e5a8d4', '#858e8c', '#a8c5c0', 'braises'],
  abysse: ['Abysse', '#0c2329', '#e2eeee', '#ffc857', '#ffb35c', '#a5e3a0', '#f5d98a', '#7fd4f5', '#f5a9b8', '#7fa0a5', '#9ad5cd', 'vagues'],
  vide: ['Vide', '#17101f', '#eee6f5', '#d5f26b', '#d5f26b', '#f3b4e0', '#f7d88b', '#9fd4ff', '#c9a7ff', '#91839f', '#bfb0d0', 'etoiles'],
  fournaise: ['Fournaise', '#220d0b', '#fbe9df', '#ffab2e', '#ff7352', '#f7cf7c', '#ffab2e', '#ffc9a3', '#ff9db0', '#a77f74', '#dfb7a6', 'braises'],
  foret: ['Forêt', '#122017', '#e6f0e2', '#f28bb1', '#f28bb1', '#c5dd85', '#f2cf74', '#86d6c0', '#e3b98b', '#829a86', '#aec9b1', 'lucioles'],
  terminal: ['Terminal', '#07100a', '#b9f7c4', '#49f07c', '#49f07c', '#e4f58d', '#8df5dc', '#a4ffb5', '#6de0a0', '#5c9169', '#8fd49d', 'pluie'],
  cerisier: ['Cerisier', '#2b1a24', '#fbeaf0', '#ff9dbd', '#ff9dbd', '#c6dfa1', '#fbd08a', '#a9d3f5', '#e6b3ee', '#a78a99', '#dcc0cd', 'petales'],
  synthe: ['Synthé', '#160f33', '#f1ecff', '#ff5fa8', '#ff5fa8', '#ffe07a', '#ff9f68', '#5fe3f0', '#b99cff', '#8d84b5', '#c3b8ea', 'grille'],
  banquise: ['Banquise', '#10202f', '#e8f3fb', '#8fe3ff', '#8fe3ff', '#bfe6b4', '#ffd9a0', '#b8c8ff', '#f3b9cf', '#8097aa', '#b3cadb', 'neige'],
  nuit: ['Noir total', '#000000', '#f2f2f2', '#ffffff', '#ff8a8a', '#a7e3a1', '#ffd27d', '#8ec9ff', '#e0b0ff', '#8a8a8a', '#c4c4c4', 'uni'],
  papier: ['Papier', '#ffffff', '#1d2020', '#c93f1c', '#b8361a', '#3f7220', '#8a5a00', '#1c6a94', '#96357c', '#6c7472', '#3b6a64', 'uni'],
  sable: ['Sable', '#f6e7cb', '#33261a', '#a8401a', '#a8371a', '#4b6a12', '#855000', '#1c5f7f', '#8a2f6a', '#7d6a4f', '#5a5236', 'degrade'],
  menthe: ['Menthe', '#dff3e8', '#12302a', '#0b6e58', '#a5304f', '#2f6a1e', '#805200', '#0d5f8a', '#7a3d9a', '#54776b', '#2f5a50', 'vagues'],
};
const SCENES = { uni: 'Uni', degrade: 'Dégradé', etoiles: 'Étoiles', braises: 'Braises', lucioles: 'Lucioles', neige: 'Neige', petales: 'Pétales', pluie: 'Pluie de code', vagues: 'Vagues', grille: 'Grille rétro', image: 'Mon image' };
const CODE = { 'JetBrains Mono': 'jetbrains-mono', 'Fira Code': 'fira-code', 'IBM Plex Mono': 'ibm-plex-mono', 'Space Mono': 'space-mono', 'Victor Mono': 'victor-mono' };
const UI = { 'Instrument Sans': 'instrument-sans', Figtree: 'figtree', 'Space Grotesk': 'space-grotesk', Syne: 'syne', Unbounded: 'unbounded' };
const ROLES = [['k', 'Mots-clés'], ['s', 'Textes'], ['n', 'Nombres'], ['f', 'Fonctions'], ['t', 'Types'], ['c', 'Commentaires']];
const ACC = ['#ff7a59', '#ffc857', '#d5f26b', '#49f07c', '#5fe3f0', '#7ea6ff', '#c9a7ff', '#ff5fa8', '#ff5a5f', '#ffffff'];
const BASE = { theme: 'carbone', acc: '', bg: '', syn: {}, scene: '', anim: true, op: 84, blur: 0, fcode: 'JetBrains Mono', fui: 'Instrument Sans', lig: true, rad: 8, dens: 'normal', float: false, nav: 'left', prev: 'right', kpos: 'top', cur: 'fin', name: 'Carbone', icon: 'corail' };
const ICONS = { corail: '#ff7a59', or: '#ffc857', citron: '#d5f26b', cyan: '#5fe3f0', violet: '#c9a7ff', rose: '#ff5fa8' };

let st = { ...BASE }, mine = [], hooks = {}, img = null;
const read = (k, d) => { try { return JSON.parse(localStorage.getItem('carbone.' + k)) ?? d; } catch { return d; } };
const write = (k, v) => { try { localStorage.setItem('carbone.' + k, JSON.stringify(v)); } catch {} };

// N'accepte que des valeurs connues : un code de style peut venir de n'importe où.
function clean(o) {
  const r = { ...BASE, syn: {} }, col = v => typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v);
  if (!o || typeof o !== 'object') return r;
  const pick = (k, set) => { if (typeof o[k] === 'string' && Object.hasOwn(set, o[k])) r[k] = o[k]; }, num = (k, a, b) => { if (Number.isFinite(+o[k]) && o[k] !== null) r[k] = Math.max(a, Math.min(b, +o[k])); };
  pick('theme', THEMES); pick('scene', SCENES); pick('fcode', CODE); pick('fui', UI); pick('icon', ICONS);
  pick('dens', { compact: 1, normal: 1, large: 1 }); pick('nav', { left: 1, right: 1, bottom: 1 }); pick('prev', { right: 1, bottom: 1 }); pick('kpos', { top: 1, bottom: 1 }); pick('cur', { fin: 1, epais: 1, bloc: 1 });
  num('op', 40, 100); num('blur', 0, 24); num('rad', 0, 20);
  for (const k of ['anim', 'lig', 'float']) if (typeof o[k] === 'boolean') r[k] = o[k];
  if (col(o.acc)) r.acc = o.acc; if (col(o.bg)) r.bg = o.bg;
  if (o.syn) for (const [k] of ROLES) if (col(o.syn[k])) r.syn[k] = o.syn[k];
  if (typeof o.name === 'string' && o.name.trim()) r.name = o.name.slice(0, 24);
  return r;
}
function palette(s) {
  const T = THEMES[s.theme], bg = s.bg || T[1], dark = lum(bg) < .3;
  let ink = T[2]; if (s.bg && (lum(ink) > .3) !== dark) ink = dark ? '#f0f0ee' : '#1b1d1d';
  const acc = s.acc || T[3], col = i => { const v = T[i], bad = (Math.max(lum(v), lum(bg)) + .05) / (Math.min(lum(v), lum(bg)) + .05) < 3; return bad ? mix(v, ink, .55) : v; };
  return { dark, bg, ink, acc, side: mix(bg, ink, dark ? .045 : .06), bar: dark ? mix(bg, '#000000', .32) : mix(bg, ink, .1), line: mix(bg, ink, .16), hover: mix(bg, ink, .11), dim: mix(bg, ink, .64), sel: mix(bg, mix(ink, acc, .35), dark ? .25 : .2),
    onacc: lum(acc) > .3 ? '#17120d' : '#ffffff', err: dark ? '#ff8a8a' : '#b3261e', ok: dark ? '#8fdc95' : '#2a7535', k: s.syn.k || col(4), s: s.syn.s || col(5), n: s.syn.n || col(6), f: s.syn.f || col(7), t: s.syn.t || col(8), c: s.syn.c || col(9), p: col(10), v: ink };
}
const sceneOf = s => s.scene || THEMES[s.theme][11];

function apply() {
  const p = palette(st), r = document.documentElement, sc = sceneOf(st), css = [];
  for (const k in p) if (k !== 'dark') css.push('--' + k + ':' + p[k]);
  const op = sc === 'uni' ? 100 : st.op;
  css.push('color-scheme:' + (p.dark ? 'dark' : 'light'), '--op:' + op + '%', '--r:' + st.rad + 'px', '--h:' + { compact: 32, normal: 38, large: 46 }[st.dens] + 'px', '--fc:"' + st.fcode + '",ui-monospace,Menlo,monospace', '--fu:"' + st.fui + '",system-ui,sans-serif', '--lig:' + (st.lig ? 'normal' : 'none'));
  r.style.cssText = css.join(';'); write('css', css.join(';'));
  Object.assign(r.dataset, { nav: st.nav, prev: st.prev, kpos: st.kpos, float: st.float ? 1 : 0, cur: st.cur });
  const tc = document.querySelector('meta[name=theme-color]'); if (tc) tc.content = p.bar;
  const at = document.querySelector('link[rel=apple-touch-icon]'); if (at) { at.href = 'icones/' + st.icon + '-180.png'; document.querySelector('meta[name=apple-mobile-web-app-title]').content = st.name; }
  $('hname').textContent = st.name;
  scene(sc, p); hooks.changed && hooks.changed(p.dark);
}
function set(o) { st = clean({ ...st, ...o }); write('style', st); apply(); draw(); }

/* ---------- Fonds ---------- */
let raf = 0, step = null, last = 0;
const cv = $('scene'), cx = cv.getContext('2d'), still = matchMedia('(prefers-reduced-motion:reduce)');
function scene(kind, p) {
  cancelAnimationFrame(raf); step = null;
  const back = $('back'), W = cv.width = Math.ceil(innerWidth), H = cv.height = Math.ceil(innerHeight), R = Math.random, soft = p.dark ? 1 : .75;
  back.style.cssText = ''; cx.clearRect(0, 0, W, H);
  if (kind === 'uni') return;
  if (kind === 'image') { if (img) back.style.cssText = 'background:url("' + img + '") center/cover;inset:-30px;filter:blur(' + st.blur + 'px)'; else hooks.image && hooks.image(); return; }
  back.style.background = 'radial-gradient(90% 70% at 88% 0%,' + rgba(p.acc, .34 * soft) + ',transparent 70%),radial-gradient(80% 70% at 5% 100%,' + rgba(p.f, .26 * soft) + ',transparent 70%),' + p.bar;
  const N = n => Math.round(n * Math.min(1.4, W * H / 8e5)), many = (n, f) => Array.from({ length: N(n) }, f);
  const dot = (x, y, r, c, a) => { cx.globalAlpha = a; cx.fillStyle = c; cx.beginPath(); cx.arc(x, y, r, 0, 7); cx.fill(); };
  const glow = (x, y, r, c, a) => { dot(x, y, r * 3.2, c, a * .13); dot(x, y, r * 1.8, c, a * .24); dot(x, y, r, c, a); };
  if (kind === 'etoiles') {
    const s = many(190, () => [R() * W, R() * H, R() * 1.5 + .4, R() * 7, R() < .16 ? p.acc : p.ink]); let sh = null;
    step = t => { for (const q of s) dot(q[0], q[1], q[2], q[4], .35 + .6 * Math.abs(Math.sin(t * .7 + q[3]))); if (!sh && R() < .006) sh = [R() * W, R() * H * .4, 0]; if (sh) { const [x, y, k] = sh, g = cx.createLinearGradient(x + k * 14, y + k * 6, x + k * 14 - 110, y + k * 6 - 47); g.addColorStop(0, p.acc); g.addColorStop(1, 'transparent'); cx.globalAlpha = Math.max(0, 1 - k / 34); cx.strokeStyle = g; cx.lineWidth = 2; cx.beginPath(); cx.moveTo(x + k * 14, y + k * 6); cx.lineTo(x + k * 14 - 110, y + k * 6 - 47); cx.stroke(); if (++sh[2] > 34) sh = null; } };
  } else if (kind === 'braises' || kind === 'lucioles' || kind === 'neige') {
    const up = kind === 'braises' ? -1 : kind === 'neige' ? 1 : 0, s = many(kind === 'lucioles' ? 42 : 95, () => ({ x: R() * W, y: R() * H, r: R() * 2 + .7, v: R() * .9 + .35, a: R() * 7 })), c = kind === 'neige' ? (p.dark ? '#ffffff' : p.acc) : p.acc;
    step = t => { for (const q of s) { q.y += up ? up * q.v : Math.cos(t * .5 + q.a) * .4; q.x += Math.sin(t * .8 + q.a) * .5; if (q.y < -10) q.y = H + 8; if (q.y > H + 10) q.y = -8; glow(q.x, q.y, q.r, q.a > 5 && up < 0 ? p.n : c, up > 0 ? .75 : .3 + .65 * Math.abs(Math.sin(t * 1.3 + q.a))); } };
  } else if (kind === 'petales') {
    const s = many(46, () => ({ x: R() * W, y: R() * H, r: R() * 6 + 5, v: R() * .6 + .4, a: R() * 7 }));
    step = t => { for (const q of s) { q.y += q.v; q.x += Math.sin(t * .6 + q.a) * .8 + .3; if (q.y > H + 14) { q.y = -14; q.x = R() * W; } if (q.x > W + 14) q.x = -14; cx.save(); cx.translate(q.x, q.y); cx.rotate(t * .5 + q.a); cx.scale(1, .45 + .4 * Math.abs(Math.sin(t + q.a))); cx.globalAlpha = .7; cx.fillStyle = q.a > 3.5 ? p.acc : p.t; cx.beginPath(); cx.moveTo(0, -q.r); cx.quadraticCurveTo(q.r, -q.r * .2, 0, q.r); cx.quadraticCurveTo(-q.r, -q.r * .2, 0, -q.r); cx.fill(); cx.restore(); } };
  } else if (kind === 'pluie') {
    const G = '01{}[]()<>=;+*/#&$%?!λπ∑', z = 17, s = Array.from({ length: Math.ceil(W / z) }, () => ({ y: R() * H, v: R() * 3 + 1.5, n: 8 + R() * 14 | 0, g: Array.from({ length: 22 }, () => G[R() * G.length | 0]) }));
    step = () => { cx.font = '14px ' + st.fcode + ',monospace'; s.forEach((q, i) => { q.y += q.v; if (q.y - q.n * z > H) { q.y = 0; q.v = R() * 3 + 1.5; } if (R() < .1) q.g[R() * 22 | 0] = G[R() * G.length | 0]; for (let k = 0; k < q.n; k++) { cx.globalAlpha = (1 - k / q.n) * .7; cx.fillStyle = k ? p.acc : p.ink; cx.fillText(q.g[k], i * z, q.y - k * z); } }); };
  } else if (kind === 'vagues') {
    step = t => { for (let i = 0; i < 5; i++) { cx.globalAlpha = .2; cx.fillStyle = i % 2 ? p.f : p.acc; cx.beginPath(); cx.moveTo(0, H); for (let x = 0; x <= W + 24; x += 24) cx.lineTo(x, H * (.42 + i * .115) + Math.sin(x * .0045 + t * (.35 + i * .07) + i * 1.7) * 34 + Math.sin(x * .011 - t * .3 + i) * 13); cx.lineTo(W, H); cx.fill(); } };
  } else if (kind === 'grille') {
    step = t => { const y = H * .46, r = Math.min(W, H) * .2, g = cx.createLinearGradient(0, y - r * 1.5, 0, y); g.addColorStop(0, p.n); g.addColorStop(1, p.acc); cx.globalAlpha = .9; cx.fillStyle = g; cx.save(); cx.beginPath(); cx.rect(0, 0, W, y); cx.clip(); cx.beginPath(); cx.arc(W / 2, y - r * .35, r, 0, 7); cx.fill(); cx.globalCompositeOperation = 'destination-out'; cx.globalAlpha = 1; for (let i = 0; i < 6; i++) cx.fillRect(0, y - i * r * .18 - 3, W, 7 - i); cx.restore(); cx.strokeStyle = p.f; cx.lineWidth = 1.3; cx.globalAlpha = .55; cx.beginPath(); for (let i = -16; i <= 16; i++) { cx.moveTo(W / 2 + i * 26, y); cx.lineTo(W / 2 + i * W * .2, H); } for (let i = 0; i < 14; i++) { const k = ((i + t * .5 % 1) / 14) ** 2.6; cx.moveTo(0, y + k * (H - y)); cx.lineTo(W, y + k * (H - y)); } cx.stroke(); };
  }
  if (!step) return;
  const frame = () => { cx.clearRect(0, 0, W, H); step(performance.now() / 1000); cx.globalAlpha = 1; };
  frame();
  if (!st.anim || still.matches) return;
  const loop = n => { raf = requestAnimationFrame(loop); if (n - last < 40) return; last = n; frame(); };
  raf = requestAnimationFrame(loop);
}
let rz; addEventListener('resize', () => { if (Math.abs(cv.width - innerWidth) < 2 && innerHeight <= cv.height) return; clearTimeout(rz); rz = setTimeout(() => scene(sceneOf(st), palette(st)), 200); });
document.addEventListener('visibilitychange', () => { if (document.hidden) cancelAnimationFrame(raf); else scene(sceneOf(st), palette(st)); });

/* ---------- Panneau Style ---------- */
const mini = s => { const p = palette(s); return '<span class="mini" style="background:' + p.bg + ';border-color:' + p.line + '"><i style="width:34%;background:' + p.k + '"></i><i style="width:46%;background:' + p.f + '"></i><i style="width:58%;margin-left:14%;background:' + p.s + '"></i><i style="width:28%;margin-left:14%;background:' + p.n + '"></i><u style="background:' + p.acc + '"></u></span>'; };
const seg = (k, items) => '<div class="seg" data-k="' + k + '">' + Object.entries(items).map(([v, n]) => '<button aria-pressed="' + (String(st[k]) === v) + '" data-v="' + esc(v) + '">' + esc(n) + '</button>').join('') + '</div>';
const range = (k, a, b, n, u) => '<label class="rg"><span>' + n + '<output>' + st[k] + u + '</output></span><input type="range" id="y-' + k + '" data-k="' + k + '" data-u="' + u + '" min="' + a + '" max="' + b + '" value="' + st[k] + '"></label>';
const sw = (k, n) => '<label class="sw"><span>' + n + '</span><input type="checkbox" id="y-' + k + '" data-k="' + k + '"' + (st[k] ? ' checked' : '') + '></label>';
const themeBtns = () => Object.entries(THEMES).map(([id, t]) => '<button data-th="' + id + '" aria-pressed="' + (id === st.theme && !st.bg && !st.acc) + '">' + mini({ ...BASE, theme: id }) + '<b>' + esc(t[0]) + '</b></button>').join('');
function draw() {
  const el = $('stylep'), y = el.scrollTop, p = palette(st), sc = sceneOf(st);
  $('hthemes').innerHTML = themeBtns();
  el.innerHTML = '<div class="btns" style="margin-bottom:14px"><button class="btn main" data-a="luck">Surprends-moi</button><button class="btn" data-a="reset">Remettre à zéro</button></div>' +
    '<h3>Ambiance</h3><div class="ths">' + themeBtns() + mine.map((m, i) => '<button data-my="' + i + '">' + mini(m) + '<b>' + esc(m.label) + '</b></button>').join('') + '</div>' +
    '<h3>Couleur principale</h3><div class="sws">' + ACC.map(c => '<button data-acc="' + c + '" style="background:' + c + '" aria-label="Couleur ' + c + '" aria-pressed="' + (p.acc === c) + '"></button>').join('') + '<label class="pick" aria-label="Autre couleur"><input type="color" id="y-acc" data-c="acc" value="' + p.acc + '"></label></div>' +
    '<label class="cl"><span>Couleur de base</span><input type="color" id="y-bg" data-c="bg" value="' + p.bg + '"></label>' +
    '<h3>Fond</h3><div class="chips">' + Object.entries(SCENES).map(([k, n]) => '<button data-sc="' + k + '" aria-pressed="' + (k === sc) + '">' + n + '</button>').join('') + '</div>' +
    (sc === 'uni' ? '' : range('op', 40, 100, 'Opacité des panneaux', ' %')) + (sc === 'image' ? range('blur', 0, 24, 'Flou de l’image', ' px') + '<button class="btn" data-a="img">Choisir une autre image</button>' : sc === 'uni' || sc === 'degrade' ? '' : sw('anim', 'Animer le fond')) +
    '<h3>Police du code</h3><div class="fts">' + Object.keys(CODE).map(f => '<button data-fc="' + f + '" aria-pressed="' + (f === st.fcode) + '" style="font-family:\'' + f + '\',monospace">' + f + '<small>a =&gt; b != 0</small></button>').join('') + '</div>' + sw('lig', 'Ligatures (=> devient une flèche)') +
    '<h3>Police de l’interface</h3><div class="fts">' + Object.keys(UI).map(f => '<button data-fu="' + f + '" aria-pressed="' + (f === st.fui) + '" style="font-family:\'' + f + '\',sans-serif">' + f + '</button>').join('') + '</div>' +
    '<h3>Couleurs du code</h3>' + ROLES.map(([k, n]) => '<label class="cl"><span style="color:' + p[k] + '">' + n + '</span><input type="color" id="y-' + k + '" data-syn="' + k + '" value="' + p[k] + '"></label>').join('') +
    '<h3>Formes</h3>' + range('rad', 0, 20, 'Arrondi', ' px') + sw('float', 'Panneaux flottants') + '<p class="lb">Espacement</p>' + seg('dens', { compact: 'Serré', normal: 'Normal', large: 'Large' }) + '<p class="lb">Curseur</p>' + seg('cur', { fin: 'Fin', epais: 'Épais', bloc: 'Bloc' }) +
    '<h3>Disposition</h3><p class="lb">Barre d’icônes</p>' + seg('nav', { left: 'Gauche', right: 'Droite', bottom: 'Bas' }) + '<p class="lb">Aperçu</p>' + seg('prev', { right: 'À côté', bottom: 'En dessous' }) + '<p class="lb">Barre de touches</p>' + seg('kpos', { top: 'Au-dessus', bottom: 'En dessous' }) +
    '<h3>Ton app</h3><label class="tx">Nom affiché<input id="y-name" maxlength="24" value="' + esc(st.name) + '"></label>' + (document.querySelector('link[rel=apple-touch-icon]') ? '<p class="lb">Icône, à choisir avant de l’ajouter à l’écran d’accueil</p><div class="ics">' + Object.keys(ICONS).map(k => '<button data-ic="' + k + '" aria-label="Icône ' + k + '" aria-pressed="' + (k === st.icon) + '"><img alt="" src="icones/' + k + '-180.png"></button>').join('') + '</div>' : '') +
    '<h3>Garder et partager</h3><div class="btns"><button class="btn" data-a="keep">Enregistrer ce style</button><button class="btn" data-a="copy">Copier le code du style</button><button class="btn" data-a="paste">Coller un code</button></div>';
  el.scrollTop = y;
}
async function click(e) {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
  if (d.th) return set({ theme: d.th, acc: '', bg: '', syn: {}, scene: st.scene === 'image' ? 'image' : '' });
  if (d.my) { const m = mine[d.my]; return hooks.menu(b, [['Utiliser', () => set({ ...BASE, ...m, name: st.name, icon: st.icon })], ['Supprimer', () => { mine.splice(d.my, 1); write('styles', mine); draw(); }, 'bad']]); }
  if (d.acc) return set({ acc: d.acc }); if (d.fc) return set({ fcode: d.fc }); if (d.fu) return set({ fui: d.fu }); if (d.ic) return set({ icon: d.ic });
  if (d.sc) return d.sc === 'image' && !img ? hooks.image(true) : set({ scene: d.sc });
  if (d.v) return set({ [b.parentNode.dataset.k]: d.v });
  if (d.a === 'img') return hooks.image(true);
  if (d.a === 'reset') return set({ ...BASE, name: st.name, icon: st.icon });
  if (d.a === 'luck') { const r = a => a[Math.random() * a.length | 0], s = Object.keys(SCENES).filter(k => k !== 'uni' && k !== 'image'); return set({ theme: r(Object.keys(THEMES)), acc: Math.random() < .5 ? r(ACC.slice(0, 9)) : '', bg: '', syn: {}, scene: Math.random() < .5 ? r(s) : '', fcode: r(Object.keys(CODE)), fui: r(Object.keys(UI)), rad: r([0, 4, 8, 14, 20]), float: Math.random() < .5 }); }
  if (d.a === 'keep') { const n = await hooks.ask('Nom de ce style', 'Mon style ' + (mine.length + 1)); if (n) { mine.push({ ...st, label: n.slice(0, 20) }); write('styles', mine); draw(); } return; }
  if (d.a === 'copy') return hooks.copy('carbone:' + btoa(unescape(encodeURIComponent(JSON.stringify(st)))));
  if (d.a === 'paste') { const c = await hooks.ask('Colle le code du style', ''); if (!c) return; try { set({ ...clean(JSON.parse(decodeURIComponent(escape(atob(c.trim().replace(/^carbone:/, '')))))), name: st.name, icon: st.icon }); } catch { hooks.toast('Ce code n’est pas valide'); } }
}
function slide(e) { // pendant qu'on glisse : on applique sans redessiner le panneau
  const i = e.target, d = i.dataset, done = e.type === 'change';
  let o = null;
  if (d.c) o = { [d.c]: i.value }; else if (d.syn) o = { syn: { ...st.syn, [d.syn]: i.value } }; else if (i.type === 'range') { o = { [d.k]: +i.value }; i.previousElementSibling.lastChild.textContent = i.value + d.u; } else if (i.type === 'checkbox' && done) o = { [d.k]: i.checked }; else if (i.id === 'y-name' && done) o = { name: i.value };
  if (!o) return; if (done) return set(o); st = clean({ ...st, ...o }); apply();
}
return {
  init(h) { hooks = h; st = clean(read('style', { theme: ({ papier: 'papier', abysse: 'abysse' })[read('set', {}).look] || 'carbone' })); mine = read('styles', []).filter(m => m && m.label).map(m => ({ ...clean(m), label: String(m.label) })); $('stylep').onclick = $('hthemes').onclick = click; $('stylep').addEventListener('input', slide); $('stylep').addEventListener('change', slide); apply(); draw(); },
  image(url, use) { img = url; if (use) set({ scene: 'image' }); else if (sceneOf(st) === 'image') apply(); },
  noImage() { if (sceneOf(st) === 'image') set({ scene: '' }); },
};
})();
