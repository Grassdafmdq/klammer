// Python: Pyodide (CPython in WebAssembly) mit den Modulen pygame, turtle, ursina und flask für den Browser.
import { Bruecke, Halt, breite, laden } from './bruecke.js';
import { loadPyodide } from '../vendor/py/pyodide.mjs';
let py, k, runner, flaskReady = false; const base = new URL('../vendor/py/', import.meta.url).href;
const MODS = ['pygame', 'turtle', 'ursina', 'klammer_lauf'];
const boot = (async () => {
  const p = laden(new URL('pyodide.asm.wasm', base), 'Python').then(r => r.arrayBuffer()).catch(() => {});
  await p; py = await loadPyodide({ indexURL: base, stdLibURL: base + 'python_stdlib.zip', lockFileURL: base + 'pyodide-lock.json' });
  py.registerJsModule('_kl', {
    frame: s => { const r = k.frame(JSON.parse(s)); return r; }, held: c => k.held(c), edges: () => py.toPy([...k.edge]), ups: () => py.toPy([...k.up]), mx: () => k.mouse()[0], my: () => k.mouse()[1], mdown: b => k.mdown(b), clicked: b => k.clicked[b], lookx: () => k.dLook[0], looky: () => k.dLook[1], wheel: () => k.dWheel,
    ms: () => k.ms(), sleep: ms => k.sleep(ms), fps: n => { k.fps = Math.min(60, n); }, events: () => py.toPy(k.events()), hover: () => k.hover(), breite: (t, s, b) => breite(t, s, 'Arial, Helvetica, sans-serif', b), test: () => k.test, date: () => k.date(), html: s => { k.htmlOut = s; if (!k.test) postMessage({ t: 'html', s }); }, inp: p => k.input(p), live: () => !!k.i || k.test,
    out: s => { try { k.write(s); return true; } catch { return false; } }, err: s => { try { k.write(s, true); return true; } catch { return false; } }, still: s => { if (k.test) k.frames.push(JSON.parse(s)); else postMessage({ t: 'f', ops: JSON.parse(s) }); }, tframes: () => k.scen.frames || 90, seite: () => postMessage({ t: 'app' }),
  });
  py.FS.mkdirTree('/kl'); await Promise.all(MODS.map(async m => py.FS.writeFile(`/kl/${m}.py`, await (await fetch(new URL(`./py/${m}.py`, import.meta.url))).text())));
  py.runPython('import sys; sys.path.insert(0, "/kl"); sys.dont_write_bytecode = True'); runner = py.pyimport('klammer_lauf');
})();
boot.then(() => postMessage({ t: 'bereit' }), e => postMessage({ t: 'kaputt', s: String(e.message || e) }));
async function flask() { if (flaskReady) return; const r = await laden(new URL('flask.zip', base), 'Flask'); py.unpackArchive(await r.arrayBuffer(), 'zip', { extractDir: '/kl' }); flaskReady = true; }
onmessage = async ev => {
  const o = ev.data; await boot;
  if (o.t === 'seite') { const r = JSON.parse(runner.anfrage(JSON.stringify(o.anfrage))); postMessage({ t: 'antwort', id: o.id, r }); return; }
  k = new Bruecke(o); if (o.halt) { new Int32Array(o.halt)[0] = 0; py.setInterruptBuffer(new Uint8Array(o.halt)); }
  try {
    if (/\b(flask|jinja2|werkzeug)\b/.test(o.src)) await flask();
    const r = JSON.parse(runner.lauf(o.src, JSON.stringify({ test: !!o.test, asserts: o.asserts || [], schritte: !!o.schritte, anfragen: o.anfragen || [] })));
    k.flush(); postMessage({ t: 'ende', out: k.out, err: r.err, line: r.line, asserts: r.asserts, trace: r.trace, seiten: r.seiten, frames: o.test ? k.frames : null, html: k.htmlOut });
  } catch (x) { k.flush(); postMessage({ t: 'ende', out: k.out, err: 'Intern: ' + String(x.message || x).split('\n').slice(-3).join(' '), frames: k.frames }); }
};
