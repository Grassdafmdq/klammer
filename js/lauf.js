// Startet Programme in Workern, live oder als stiller Testlauf.
import { S } from '../engine/bruecke.js';
import { store } from './speicher.js';
export const isoliert = () => typeof SharedArrayBuffer === 'function' && self.crossOriginIsolated;
const DATEI = { py: 'py.js', lua: 'lua.js', cpp: 'cpp.js' }, W = {}; let hoerer = null; export const beiLaden = f => { hoerer = f; };
function worker(l) {
  if (W[l]) return W[l]; const w = new Worker(new URL('../engine/' + DATEI[l], import.meta.url), { type: 'module' }); const e = W[l] = { w, l, frei: true, da: false }; const lad = {};
  e.bereit = new Promise((ja, nein) => { e.ab = nein; w.onmessage = m => { const d = m.data; if (d.t === 'bereit') { e.da = true; hoerer?.(l, null); ja(); if (l === 'lua') w.postMessage({ t: 'store', store: store.get('roblox') || {} }); } else if (d.t === 'kaputt') { delete W[l]; hoerer?.(l, null); nein(new Error(d.s)); } else if (d.t === 'lade') { lad.an = 1; lad[d.was] = d; const a = Object.values(lad).filter(x => x.n); hoerer?.(l, { n: a.reduce((s, x) => s + x.n, 0), was: d.was }); } else if (d.t === 'antwort') { e.offen?.get(d.id)?.(d.r); e.offen?.delete(d.id); } else if (d.t === 'store') { const s = store.get('roblox') || {}; s[d.n] = d.s; store.set('roblox', s); } else { if (lad.an) { lad.an = 0; hoerer?.(l, null); } e.an?.(d); } }; w.onerror = x => { x.preventDefault?.(); nein(new Error(x.message || 'Worker konnte nicht starten')); e.an?.({ t: 'ende', out: '', err: 'Intern: ' + (x.message || 'abgebrochen') }); }; }); e.bereit.catch(() => {}); return e;
}
export const vorladen = l => worker(l).bereit;
export const geladen = l => !!W[l]?.da;
function toeten(l) { const e = W[l]; if (e) { e.w.terminate(); e.ab?.(new Error('Gestoppt')); delete W[l]; } }
let nr = 0; async function baue(src) { const e = worker('cpp'); await e.bereit; const id = ++nr; return new Promise(ja => { const alt = e.an; e.an = d => { if (d.t === 'gebaut' && d.id === id) { e.an = alt; ja(d); } }; e.w.postMessage({ id, src }); }); }
let kette = Promise.resolve(); const nacheinander = f => { const p = kette.then(f, f); kette = p.catch(() => {}); return p; };
function cpplauf(o, an) { const w = new Worker(new URL('../engine/cpprun.js', import.meta.url), { type: 'module' }); w.onmessage = m => { const d = m.data; if (d.t === 'store') { const s = store.get('roblox') || {}; s[d.n] = d.s; store.set('roblox', s); return; } an(d); if (d.t === 'ende') w.terminate(); }; w.onerror = x => { an({ t: 'ende', out: '', err: 'Intern: ' + x.message }); w.terminate(); }; w.postMessage(o.welt ? { ...o, store: store.get('roblox') || {} } : o); return w; }
let aktiv = null; export const stoppen = () => aktiv?.stopp();
/** Live-Lauf. ui: {out(s), ein(), bild(ops), html(s), app(anfragen), ende(r), baut()} */
export async function starte(o, ui) {
  aktiv?.stopp(true); const sab = isoliert() ? new SharedArrayBuffer(S.SIZE) : null, I = sab ? new Int32Array(sab) : null, halt = sab ? new SharedArrayBuffer(4) : null; let raf = 0, tot = false, cw = null, e = null, uhr = 0;
  const h = { sab, stopp(leise) { if (tot) return; if (o.lang === 'cpp') { cw?.terminate(); fertig({ t: 'ende', err: leise ? null : 'Gestoppt', gestoppt: true }); } else { if (halt) new Int32Array(halt)[0] = 2; if (I) { Atomics.store(I, S.IN, 3); Atomics.notify(I, S.IN); } const x = e; const weg = () => { if (!tot || leise) { if (x && W[o.lang] === x) { toeten(o.lang); worker(o.lang); } fertig({ t: 'ende', err: leise ? null : 'Gestoppt', gestoppt: true }); } }; if (o.lang === 'lua' || leise || !halt) weg(); else setTimeout(weg, 400); } }, sende(s) { if (!I) return; const b = new TextEncoder().encode(s); new Uint8Array(sab).set(b.slice(0, 30000), S.BYTES); I[S.INLEN] = Math.min(b.length, 30000); Atomics.store(I, S.IN, 2); Atomics.notify(I, S.IN); }, schluss() { if (I) { Atomics.store(I, S.IN, 3); Atomics.notify(I, S.IN); } } };
  const fertig = r => { if (tot) return; tot = true; cancelAnimationFrame(raf); clearInterval(uhr); if (e) { e.an = null; e.frei = true; } if (aktiv === h) aktiv = null; ui.ende?.(r); };
  const an = d => { if (tot) return; if (d.t === 'out') ui.out?.(d.s); else if (d.t === 'in') ui.ein?.(); else if (d.t === 'f') ui.bild?.(d.ops); else if (d.t === 'html') ui.html?.(d.s); else if (d.t === 'zuviel') ui.out?.('\n\x02Zu viel Ausgabe, abgebrochen.\x03\n'); else if (d.t === 'app') ui.app?.(anfrage); else if (d.t === 'ende') { if (!sab && d.frames?.length) { let i = 0; const z = () => { if (tot2 || i >= d.frames.length) return; ui.bild?.(d.frames[i++]); requestAnimationFrame(z); }; let tot2 = false; z(); } if (!sab && d.out) ui.out?.(d.out); fertig(d); } };
  const anfrage = q => new Promise(ja => { const w = worker('py'), id = ++nr; (w.offen ??= new Map()).set(id, ja); w.w.postMessage({ t: 'seite', id, anfrage: q }); });
  let ruht = false; const schubs = () => { Atomics.add(I, S.FRAME, 1); Atomics.notify(I, S.FRAME); }, tick = () => { if (tot) return; if (!ruht) schubs(); raf = requestAnimationFrame(tick); }; h.pause = an => { if (!I || tot) return; ruht = an; Atomics.store(I, S.PAUSE, an ? 1 : 2); }; h.einzeln = () => { if (I && ruht) schubs(); }; if (I) raf = requestAnimationFrame(tick);
  aktiv = h; ui.sab?.(sab); const msg = { src: o.src, sab, halt, test: !sab, inputs: o.inputs || [], echo: true, scen: { frames: 600 }, schritte: o.schritte, skripte: o.skripte, welt: o.welt };
  try {
    if (o.lang === 'cpp') { ui.baut?.(); const b = await nacheinander(() => baue(o.src)); if (tot) return h; if (!b.module) { fertig({ t: 'ende', err: b.log, bau: true }); return h; } ui.warn?.(b.log); cw = cpplauf({ ...msg, module: b.module }, an); }
    else { e = worker(o.lang); await e.bereit; if (tot) return h; e.frei = false; e.an = an; e.w.postMessage({ t: 'lauf', ...msg }); }
  } catch (x) { fertig({ t: 'ende', err: 'Intern: ' + x.message }); }
  return h;
}
/** stiller Testlauf mit Zeitgrenze */
export function teste(o, ms = o.scen || o.anfragen ? 25000 : 12000) { // Spiele dürfen auf langsamen Handys länger brauchen
  return nacheinander(async () => {
    aktiv?.stopp(true); const msg = { src: o.src, test: true, befehl: o.befehl, inputs: o.inputs || [], scen: o.scen, asserts: o.asserts, anfragen: o.anfragen, schritte: o.schritte, skripte: o.skripte, welt: o.welt, echo: o.echo };
    if (o.lang === 'cpp') { const b = await baue(o.src); if (!b.module) return { out: '', err: b.log, bau: true, frames: [] }; return new Promise(ja => { const w = cpplauf({ ...msg, module: b.module }, d => { if (d.t === 'ende') { clearTimeout(t); ja({ ...d, log: b.log }); } }); const t = setTimeout(() => { w.terminate(); ja({ out: '', err: 'Zeit', zeit: true, frames: [] }); }, ms); }); }
    const e = worker(o.lang); await e.bereit; return new Promise(ja => { const t = setTimeout(() => { if (W[o.lang] === e) { toeten(o.lang); worker(o.lang); } ja({ out: '', err: 'Zeit', zeit: true, frames: [] }); }, ms); e.an = d => { if (d.t === 'ende') { clearTimeout(t); e.an = null; ja(d); } }; e.w.postMessage({ t: 'lauf', ...msg }); });
  });
}
