'use strict';
// GitHub : ouvrir un dépôt comme projet, envoyer les changements, compiler un mod et lire les erreurs.
const GH = (() => {
const enc = new TextEncoder();
async function api(path, opt = {}) {
  let r;
  try { r = await fetch('https://api.github.com' + path, { method: opt.method || 'GET', cache: 'no-store', headers: { accept: 'application/vnd.github+json', authorization: 'Bearer ' + AI.conf.gh.key }, body: opt.body && JSON.stringify(opt.body) }); } catch { throw new Error(navigator.onLine ? 'GitHub ne répond pas.' : 'Tu es hors ligne.'); }
  if (r.status === 204) return null;
  const j = await r.json().catch(() => ({}));
  if (!r.ok) { const e = new Error({ 401: 'Jeton GitHub refusé ou expiré. Refais-en un dans Connexions.', 403: 'GitHub refuse : il manque une autorisation au jeton, ou trop de demandes. ' + (j.message || ''), 404: 'Introuvable sur GitHub, ou pas autorisé par ton jeton.' }[r.status] || 'GitHub : ' + (j.message || r.status)); e.status = r.status; throw e; }
  return j;
}
const b64 = u8 => { let s = ''; for (let i = 0; i < u8.length; i += 32768) s += String.fromCharCode(...u8.subarray(i, i + 32768)); return btoa(s); };
const un64 = s => Uint8Array.from(atob(s.replace(/\s/g, '')), c => c.charCodeAt(0));
const isBin = t => /^data:[\w./+-]+;base64,/.test(t.slice(0, 90));
const bytes = t => isBin(t) ? un64(t.slice(t.indexOf(',') + 1)) : enc.encode(t);
async function sha(t) { const d = bytes(t), h = enc.encode('blob ' + d.length + '\0'), a = new Uint8Array(h.length + d.length); a.set(h); a.set(d, h.length); return [...new Uint8Array(await crypto.subtle.digest('SHA-1', a))].map(x => x.toString(16).padStart(2, '0')).join(''); }
async function pool(list, n, f) { let i = 0; await Promise.all(Array.from({ length: n }, async () => { while (i < list.length) { const x = list[i++]; await f(x); } })); }
const enc1 = b => b.split('/').map(encodeURIComponent).join('/');

async function head(repo, branch) {
  const ref = await api('/repos/' + repo + '/git/ref/heads/' + enc1(branch)), c = await api('/repos/' + repo + '/git/commits/' + ref.object.sha), t = await api('/repos/' + repo + '/git/trees/' + c.tree.sha + '?recursive=1');
  if (t.truncated) throw new Error('Ce dépôt est trop gros pour être ouvert ici.');
  return { commit: ref.object.sha, tree: c.tree.sha, files: Object.fromEntries(t.tree.filter(x => x.type === 'blob' && x.mode !== '120000').map(x => [x.path, x])) };
}
async function open(repo, decode, progress) {
  const r = await api('/repos/' + repo), h = await head(repo, r.default_branch), all = Object.values(h.files), ok = all.filter(f => f.size < 8e6), files = {}, base = {}; let n = 0;
  if (ok.length > 4000) throw new Error('Ce dépôt a ' + ok.length + ' fichiers, c’est trop pour l’iPad.');
  await pool(ok, 8, async f => { const b = await api('/repos/' + repo + '/git/blobs/' + f.sha); files[f.path] = decode(un64(b.content), f.path); base[f.path] = f.sha; if (++n % 10 === 0 || n === ok.length) progress(n, ok.length); });
  return { files, gh: { repo, branch: r.default_branch, base }, skipped: all.length - ok.length };
}
// Compare le projet au dépôt. base = ce qu'on avait au dernier échange.
async function diff(gh, files) {
  const h = await head(gh.repo, gh.branch), now = {}, put = [], del = [], clash = [];
  for (const p in files) { now[p] = await sha(files[p]); const r = h.files[p]?.sha; if (now[p] === r) continue; if (r === gh.base[p] || !r && !gh.base[p]) put.push(p); else if (now[p] !== gh.base[p]) { put.push(p); clash.push(p); } }
  for (const p in gh.base) if (!(p in files) && h.files[p]?.sha === gh.base[p]) del.push(p);
  return { h, now, put, del, clash };
}
async function push(gh, files, d, message, progress) {
  const tree = d.del.map(path => ({ path, mode: '100644', type: 'blob', sha: null })); let n = 0;
  await pool(d.put, 4, async p => { const b = await api('/repos/' + gh.repo + '/git/blobs', { method: 'POST', body: isBin(files[p]) ? { content: files[p].slice(files[p].indexOf(',') + 1), encoding: 'base64' } : { content: files[p], encoding: 'utf-8' } }); tree.push({ path: p, mode: d.h.files[p]?.mode || (/(^|\/)gradlew$/.test(p) ? '100755' : '100644'), type: 'blob', sha: b.sha }); progress(++n, d.put.length); });
  const t = await api('/repos/' + gh.repo + '/git/trees', { method: 'POST', body: { base_tree: d.h.tree, tree } }), c = await api('/repos/' + gh.repo + '/git/commits', { method: 'POST', body: { message, tree: t.sha, parents: [d.h.commit] } });
  await api('/repos/' + gh.repo + '/git/refs/heads/' + enc1(gh.branch), { method: 'PATCH', body: { sha: c.sha, force: false } });
  for (const p of d.put) gh.base[p] = d.now[p]; for (const p of d.del) delete gh.base[p];
  return c.sha;
}
const create = name => api('/user/repos', { method: 'POST', body: { name, private: true, auto_init: true } });
const repos = () => api('/user/repos?per_page=100&sort=pushed&affiliation=owner,collaborator');

const FLOW_PATH = '.github/workflows/carbone.yml';
const FLOW = `# Compile le mod à chaque envoi et range le .jar dans les « Releases » du dépôt.
name: Carbone
on: [push]
permissions:
  contents: write
jobs:
  mod:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-java@v4
        with:
          distribution: temurin
          java-version: 17
      - uses: gradle/actions/setup-gradle@v4
        with:
          gradle-version: '8.8'
      - name: Compiler
        shell: bash
        run: |
          set -o pipefail
          if [ -f gradlew ] && [ -f gradle/wrapper/gradle-wrapper.jar ]; then chmod +x gradlew; G=./gradlew; else G=gradle; fi
          if ! $G build --no-daemon --console=plain 2>&1 | tee sortie.txt; then
            E=$(grep -A3 -E 'error:|erreur|What went wrong|FAILED' sortie.txt | head -c 3500)
            E="\${E//'%'/'%25'}"; E="\${E//$'\\r'/}"; E="\${E//$'\\n'/'%0A'}"
            echo "::error title=carbone::$E"
            exit 1
          fi
      - name: Publier le .jar
        env:
          GH_TOKEN: \${{ github.token }}
        run: |
          gh release delete carbone -y --cleanup-tag || true
          gh release create carbone build/libs/*.jar --prerelease --target "$GITHUB_SHA" --title "Dernière compilation" --notes "Compilé depuis Carbone"
`;
const wait = ms => new Promise(r => setTimeout(r, ms));
// Suit la compilation d'un envoi. Renvoie {ok, jars:[{name,url}]} ou {ok:false, log}.
async function build(repo, commit, say, alive) {
  let run; const t0 = Date.now();
  while (alive()) {
    run = (await api('/repos/' + repo + '/actions/runs?head_sha=' + commit)).workflow_runs.find(r => r.name === 'Carbone');
    if (run) { say(run.status === 'completed' ? '' : run.status === 'in_progress' ? 'Compilation en cours' : 'En attente d’une machine GitHub'); if (run.status === 'completed') break; }
    else if (Date.now() - t0 > 90000) throw new Error('La compilation n’a pas démarré. Vérifie que « Actions » est activé dans ce dépôt.');
    await wait(run ? 8000 : 4000);
  }
  if (!alive()) return null;
  if (run.conclusion === 'success') { const r = await api('/repos/' + repo + '/releases/tags/carbone'); return { ok: true, url: r.html_url, jars: r.assets.filter(a => a.name.endsWith('.jar')).map(a => ({ name: a.name, url: a.browser_download_url })) }; }
  const jobs = (await api('/repos/' + repo + '/actions/runs/' + run.id + '/jobs')).jobs, notes = (await Promise.all(jobs.map(j => api('/repos/' + repo + '/check-runs/' + j.id + '/annotations').catch(() => [])))).flat();
  return { ok: false, url: run.html_url, log: (notes.find(a => a.title === 'carbone') || notes.find(a => a.annotation_level === 'failure') || { message: 'Pas de détail disponible.' }).message.replace(/\/home\/runner\/work\/[^/]+\/[^/]+\//g, '') };
}
return { api, open, diff, push, create, repos, build, isBin, b64, FLOW, FLOW_PATH };
})();
