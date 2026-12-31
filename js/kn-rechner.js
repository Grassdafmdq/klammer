// Schickt Knotenpläne an den Formen-Rechner. Es läuft immer nur ein Auftrag, von jedem Kanal wartet nur der neueste.
import { fehlendeZeichen, merkeZeichen } from './kn-formen.js';
import { glyphe, bereit } from './kn-schrift.js';
let w = null, nr = 0, lauf = null, uhr = 0; const schlange = [], zeichen = [], ZEIT = 25000;
const los = () => {
  if (lauf || !schlange.length) return; const a = lauf = schlange.shift(); if (!w) { w = new Worker(new URL('../engine/formbau.js', import.meta.url), { type: 'module' }); w.kennt = 0; w.onmessage = m => { const d = m.data; if (d.id !== lauf?.id) return; const l = lauf; ende(); d.fehler ? l.nein(new Error(d.fehler)) : l.ja(d); los(); }; w.onerror = e => { const l = lauf; w?.terminate(); w = null; ende(); l?.nein(new Error('Der Formen-Rechner ist stehen geblieben. ' + (e.message || ''))); los(); }; }
  uhr = setTimeout(() => { const l = lauf; w.terminate(); w = null; ende(); l.nein(new Error('Das dauert zu lange. Nimm weniger Punkte, Kopien oder Runden.')); los(); }, ZEIT); const z = zeichen.slice(w.kennt); w.kennt = zeichen.length; w.postMessage({ id: a.id, M: a.M, o: a.o, f: a.f, zeichen: z });
}, ende = () => { clearTimeout(uhr); lauf = null; };
const nackt = M => ({ hoch: M.hoch, k: M.k.map(({ i, a, w, o, aus }) => ({ i, a, w, o, aus })), d: M.d, ...(M.k.some(k => k.a === 'Teile') ? { o: { teile: M.o?.teile } } : {}) });
/** rechnet einen Plan aus. o: {regler, bis, grenze, dazu}, f: {hilfe, inseln, kanten}. Ergibt null, wenn inzwischen ein neuerer Auftrag im selben Kanal steht */
export async function rechneForm(M, o = {}, f = {}, kanal = '') {
  const F = fehlendeZeichen(M); if (F.length) { await Promise.all([...new Set(F.map(q => q[1]))].map(bereit)); for (const [c, s] of F) if (!zeichen.some(q => q[0] === c && q[1] === s)) { const g = glyphe(c, s); zeichen.push([c, s, g]); merkeZeichen(c, s, g); } }
  return new Promise((ja, nein) => { const a = { id: ++nr, M: structuredClone(nackt(M)), o, f, kanal, ja, nein }; if (kanal) { const i = schlange.findIndex(q => q.kanal === kanal); if (i >= 0) schlange.splice(i, 1)[0].ja(null); } kanal === 'vor' ? schlange.unshift(a) : schlange.push(a); los(); });
}
/** Kennung eines Plans: ändert sich nur, wenn sich das Ergebnis ändern kann */
export const plansig = M => JSON.stringify(nackt(M));
