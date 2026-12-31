// Exécute du Python (CPython compilé en WebAssembly) dans un worker, à l'écart de l'interface.
// Reçoit {files, entry, inputs, skip, seed} et répond par des messages [type, valeur].
import { loadPyodide } from './vendor/pyodide.mjs';

const base = new URL('./vendor/', import.meta.url).href;
const send = (type, value) => postMessage([type, value]);

const getJson = async name => { const r = await fetch(base + name); if (!r.ok) throw new Error('Impossible de charger ' + name); return r.json(); };

// Le moteur attend sa bibliothèque standard en .zip : on la remonte en mémoire, sans compression.
function zipOf(files) {
  const table = Uint32Array.from({ length: 256 }, (_, n) => { for (let k = 0; k < 8; k++) n = n & 1 ? 0xEDB88320 ^ (n >>> 1) : n >>> 1; return n; });
  const enc = new TextEncoder(), body = [], dir = []; let at = 0, dirSize = 0, count = 0;
  for (const name in files) {
    const nm = enc.encode(name), data = enc.encode(files[name]); let c = -1;
    for (let i = 0; i < data.length; i++) c = table[(c ^ data[i]) & 255] ^ (c >>> 8);
    const common = v => { v.setUint16(0, 20, true); v.setUint16(2, 0x800, true); v.setUint16(8, 0x21, true); v.setUint32(10, ~c >>> 0, true); v.setUint32(14, data.length, true); v.setUint32(18, data.length, true); v.setUint16(22, nm.length, true); };
    const h = new Uint8Array(30), hv = new DataView(h.buffer); hv.setUint32(0, 0x04034b50, true); common(new DataView(h.buffer, 4));
    const d = new Uint8Array(46), dv = new DataView(d.buffer); dv.setUint32(0, 0x02014b50, true); dv.setUint16(4, 20, true); common(new DataView(d.buffer, 6)); dv.setUint32(42, at, true);
    body.push(h, nm, data); dir.push(d, nm); at += 30 + nm.length + data.length; dirSize += 46 + nm.length; count++;
  }
  const e = new Uint8Array(22), ev = new DataView(e.buffer); ev.setUint32(0, 0x06054b50, true); ev.setUint16(8, count, true); ev.setUint16(10, count, true); ev.setUint32(12, dirSize, true); ev.setUint32(16, at, true);
  return new Blob([...body, ...dir, e]);
}

const engine = getJson('py-stdlib.json').then(lib => loadPyodide({ indexURL: base, stdLibURL: URL.createObjectURL(zipOf(lib.text)) })).then(async py => {
  await py.runPythonAsync(HARNESS);
  send('ready');
  return py;
});
engine.catch(e => send('fatal', String(e && e.message || e)));

const SITE = '/lib/python3.14/site-packages';
const loaded = new Set();
const PACKS = { numpy: ['numpy'], sympy: ['mpmath', 'sympy'] };

async function addPackages(py, files) {
  const source = Object.entries(files).filter(([p]) => p.endsWith('.py')).map(f => f[1]).join('\n');
  for (const name in PACKS) {
    if (!new RegExp('^\\s*(import|from)\\s+[^#\\n]*\\b' + name + '\\b', 'm').test(source)) continue;
    for (const part of PACKS[name]) {
      if (loaded.has(part)) continue;
      send('status', 'Chargement de ' + part + '…');
      const lib = await getJson('py-' + part + '.json');
      const put = (path, data) => { path = SITE + '/' + path; py.FS.mkdirTree(path.replace(/\/[^/]*$/, '')); py.FS.writeFile(path, data); };
      for (const p in lib.text) put(p, lib.text[p]);
      await Promise.all(Object.entries(lib.wasm).map(async ([p, f]) => { const r = await fetch(base + f); if (!r.ok) throw new Error('Impossible de charger ' + f); put(p, new Uint8Array(await r.arrayBuffer())); }));
      loaded.add(part);
    }
  }
}

onmessage = async ({ data }) => {
  try {
    const py = await engine;
    await addPackages(py, data.files);
    send('status', '');
    let left = data.skip, buf = '', bufType = 'out', last = 0;
    const flush = () => { if (buf) send(bufType, buf); buf = ''; last = performance.now(); };
    const write = (text, isErr) => {
      if (left > 0) { const n = Math.min(left, text.length); left -= n; text = text.slice(n); }
      if (!text) return;
      const type = isErr ? 'err' : 'out';
      if (type !== bufType) { flush(); bufType = type; }
      buf += text;
      if (buf.length > 4000 || performance.now() - last > 60) flush();
    };
    py.globals.set('_write', write);
    py.globals.set('_replaying', () => left > 0);
    py.globals.set('_job', JSON.stringify(data));
    const result = JSON.parse(await py.runPythonAsync('_run_job(_job)'));
    flush();
    send(result.type, result);
  } catch (e) { send('fatal', String(e && e.message || e)); }
};

var HARNESS = `
import sys, os, json, io, shutil, runpy, traceback, builtins, time, random, linecache
ROOT = '/projet'
class _Ask(BaseException): pass
class _Out(io.TextIOBase):
    encoding = 'utf-8'
    def __init__(self, err): self.err = err
    def writable(self): return True
    def write(self, s):
        _write(s, self.err)
        return len(s)
_sleep = time.sleep
def _nap(s):
    if not _replaying(): _sleep(s)
time.sleep = _nap
def _run_job(raw):
    job = json.loads(raw)
    os.chdir('/')
    shutil.rmtree(ROOT, ignore_errors=True)
    os.makedirs(ROOT)
    for path, text in job['files'].items():
        full = ROOT + '/' + path
        os.makedirs(os.path.dirname(full), exist_ok=True)
        with open(full, 'w', encoding='utf-8', newline='') as f: f.write(text)
    for name, mod in list(sys.modules.items()):
        if str(getattr(mod, '__file__', '') or '').startswith(ROOT): del sys.modules[name]
    linecache.clearcache()
    import importlib; importlib.invalidate_caches()
    entry = ROOT + '/' + job['entry']
    os.chdir(os.path.dirname(entry))
    answers = iter(job['inputs'])
    def ask(prompt=''):
        sys.stdout.write(str(prompt))
        try: a = next(answers)
        except StopIteration: raise _Ask() from None
        sys.stdout.write(a + '\\n')
        return a
    builtins.input = ask
    random.seed(job['seed'])
    if 'numpy' in sys.modules: sys.modules['numpy'].random.seed(job['seed'] % 2**32)
    old = sys.stdout, sys.stderr, sys.path[:], sys.argv
    sys.stdout, sys.stderr = _Out(False), _Out(True)
    sys.path.insert(0, ROOT); sys.path.insert(0, os.path.dirname(entry)); sys.argv = [entry]
    kind = 'done'; code = 0
    try: runpy.run_path(entry, run_name='__main__')
    except _Ask: kind = 'ask'
    except SystemExit as e:
        code = e.code if isinstance(e.code, int) else (1 if e.code else 0)
        if isinstance(e.code, str): sys.stderr.write(e.code + '\\n')
    except BaseException as e:
        code = 1
        tb = e.__traceback__
        while tb and not tb.tb_frame.f_code.co_filename.startswith(ROOT): tb = tb.tb_next
        sys.stderr.write(''.join(traceback.format_exception(type(e), e, tb)).replace(ROOT + '/', ''))
        if isinstance(e, ModuleNotFoundError) and not isinstance(getattr(e, 'name', None), type(None)):
            sys.stderr.write("Modules fournis en plus de la bibliothèque standard : numpy, sympy.\\n")
    finally:
        sys.stdout, sys.stderr, sys.path[:], sys.argv = old[0], old[1], old[2], old[3]
        os.chdir('/')
    changed = {}
    if kind == 'done':
        for folder, dirs, names in os.walk(ROOT):
            dirs[:] = [d for d in dirs if d != '__pycache__']
            for n in names:
                full = os.path.join(folder, n)
                if os.path.getsize(full) > 200000: continue
                try:
                    with open(full, encoding='utf-8', newline='') as f: text = f.read()
                except (UnicodeDecodeError, OSError): continue
                rel = full[len(ROOT) + 1:]
                if job['files'].get(rel) != text: changed[rel] = text
    return json.dumps({'type': kind, 'code': code, 'changed': changed})
`;
