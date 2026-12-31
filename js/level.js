// Mehrere Level in einem Spiel. In Roblox heißen sie Places, in Unreal Levels (Maps).
// Das offene Level liegt oben im Projekt, die anderen verpackt in P.level: [{id, name, w}]. Beim offenen ist w leer.
// Zum Level gehören Welt, Licht, Zeitleiste, Bildschirm und (nur Luau) die Skripte. C++-Klassen, Materialien und Module in ReplicatedStorage teilen sich alle.
import { neueId, teil } from './welt2.js';
const FELDER = ['teile', 'gruppen', 'dinge', 'filme', 'gelaende', 'pflanzen', 'licht', 'zeit', 'schwere', 'ueg', 'killz', 'bilder', 'gui', 'umg', 'ohnefigur', 'pawn', 'modus', 'hud', 'pc', 'stand', 'wetter'], LISTEN = new Set(['teile', 'gruppen', 'dinge', 'filme', 'bilder', 'gui']);
const geteilt = s => s.art === 'modul' && (s.an === '@RS' || s.an === '@SS');
export const liste = P => (P.level?.length ? P.level : [{ id: '', name: 'Level 1' }]);
export const jetzt = P => P.level?.find(l => l.id === P.jetzt) || liste(P)[0];
const packe = P => { const r = {}; for (const k of FELDER) if (P[k] !== undefined) r[k] = P[k]; r.lua = P.lua.filter(s => !geteilt(s)); return r; };
const lege = (P, w) => { for (const k of FELDER) if (w[k] !== undefined) P[k] = w[k]; else if (LISTEN.has(k)) P[k] = []; else delete P[k]; P.gelaende ??= ''; P.licht ??= { fx: {} }; P.lua = [...P.lua.filter(geteilt), ...(w.lua || [])]; return P; };
const erstes = P => { if (!P.level?.length) { const id = neueId('l'); P.level = [{ id, name: 'Level 1', w: null }]; P.jetzt = id; } };
const frei = (P, n) => { const L = liste(P).map(l => l.name.toLowerCase()); if (!L.includes(n.toLowerCase())) return n; const b = n.replace(/ ?\d+$/, ''); for (let i = 2; ; i++) if (!L.includes(`${b} ${i}`.toLowerCase())) return `${b} ${i}`; };
/** öffnet ein anderes Level im Editor */
export function wechsle(P, id) { const z = P.level?.find(l => l.id === id); if (!z || id === P.jetzt) return false; const w = packe(P), neu = z.w; P.level = P.level.map(l => (l.id === P.jetzt ? { ...l, w } : l.id === id ? { ...l, w: null } : l)); P.jetzt = id; lege(P, neu); return true; }
/** neues Level, leer oder als Kopie vom offenen. Danach ist es offen */
export function dazu(P, kopie) {
  erstes(P); const id = neueId('l'), name = frei(P, kopie ? jetzt(P).name : 'Level 2'); let w; if (kopie) { w = structuredClone(packe(P)); const m = new Map(), neu = (i, v) => { if (!m.has(i)) m.set(i, neueId(v)); return m.get(i); }; for (const s of w.lua) s.id = neu(s.id, 's'); } else w = { teile: [teil({ form: 'block', name: P.lang === 'cpp' ? 'Floor' : 'Baseplate', p: [0, -.5, 0], g: [200, 1, 200], farbe: '#5b8c46', mat: 'Grass' }), teil({ form: 'start', name: P.lang === 'cpp' ? 'PlayerStart' : 'SpawnLocation', p: [0, .5, 0] })], licht: { fx: { Atmosphere: {} } }, zeit: 14, schwere: P.schwere, ueg: P.ueg, killz: P.killz, gelaende: '', lua: [] };
  P.level = [...P.level, { id, name, w }]; wechsle(P, id); return id;
}
export function nenne(P, id, n) { erstes(P); n = n.replace(/[\t\n<>"]/g, ' ').trim().slice(0, 40); if (!n) return; const z = id || P.jetzt; P.level = P.level.map(l => (l.id === z ? { ...l, name: '' } : l)); const f = frei(P, n); P.level = P.level.map(l => (l.id === z ? { ...l, name: f } : l)); }
export function weg(P, id) { if (P.level.length < 2) return false; if (id === P.jetzt) wechsle(P, P.level.find(l => l.id !== id).id); P.level = P.level.filter(l => l.id !== id); return true; }
export function vor(P, id) { const i = P.level.findIndex(l => l.id === id); if (i < 1) return; const L = [...P.level]; [L[i - 1], L[i]] = [L[i], L[i - 1]]; P.level = L; }
const blank = s => String(s).replace(/^.*\//, '').replace(/[ _-]/g, '').toLowerCase();
/** sucht nach Nummer (PlaceId, ab 1) oder Namen */
export const suche = (P, z) => { const L = liste(P); return L[+z - 1] || L.find(l => blank(l.name) === blank(z)) || null; };
/** das Projekt so, als wäre dieses Level offen. Für den Start mitten im Spiel */
export function welt(P, id) { const z = P.level?.find(l => l.id === id); if (!z || !z.w) return P; return lege({ ...P, jetzt: id }, z.w); }
/** alle Level einzeln, für Prüfungen und Export */
export const alle = P => liste(P).map(l => ({ l, P: l.w ? welt(P, l.id) : P }));
export const kurz = P => ({ nr: Math.max(1, liste(P).findIndex(l => l.id === P.jetzt) + 1), namen: liste(P).map(l => l.name) });
