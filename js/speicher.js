// Fortschritt und eigener Code, alles bleibt auf dem Gerät.
const P = 'klammer:';
export const store = { get(k) { try { return JSON.parse(localStorage.getItem(P + k)); } catch { return null; } }, set(k, v) { try { localStorage.setItem(P + k, JSON.stringify(v)); return true; } catch { return false; } }, del(k) { try { localStorage.removeItem(P + k); } catch { } }, alle() { const r = {}; try { for (const k of Object.keys(localStorage)) if (k.startsWith(P)) r[k.slice(P.length)] = localStorage[k]; } catch { } return r; } };
export const heute = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const leer = { sprache: null, fertig: {}, punkte: 0, tage: {}, ziel: 3, wieder: {}, frei: false, thema: 'auto', schrift: 15, kapfrei: {}, ansicht: 'theorie' };
export const Z = Object.assign(structuredClone(leer), store.get('stand') || {});
export const sichere = () => store.set('stand', Z);
export const serie = () => { let n = 0; const d = new Date(); if (!Z.tage[heute(d)]) d.setDate(d.getDate() - 1); while (Z.tage[heute(d)]) { n++; d.setDate(d.getDate() - 1); } return n; };
export function geschafft(id, punkte, sterne) { const alt = Z.fertig[id]; if (!alt || sterne > alt) Z.fertig[id] = sterne; const p = alt ? 0 : punkte; Z.punkte += p; const t = heute(); Z.tage[t] = (Z.tage[t] || 0) + 1; sichere(); return p; }
export function einspielen(o) { for (const [k, v] of Object.entries(o)) if (typeof v === 'string') localStorage.setItem(P + k, v); }
