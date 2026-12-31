// Alle Übungen im Studio. Die Aufgaben stehen in uebungen-*.js.
import { boden, start, neu, neueId } from './welt2.js';
import { BAU } from './uebungen-bau.js';
import { LUA } from './uebungen-lua.js';
import { CPP } from './uebungen-cpp.js';
import { KNOTEN } from './uebungen-knoten.js';
import { FORMEN } from './uebungen-formen.js';
import { BILDUE } from './uebungen-bild.js';
import { FILM } from './uebungen-film.js';
import { EFFEKT } from './uebungen-effekt.js';
import { LEVELUE } from './uebungen-level.js';
import { DATENUE } from './uebungen-daten.js';
export const STUFEN = ['Bauen', 'Erste Schritte mit Code', 'Spielregeln', 'Bewegung und Physik', 'Anzeigen und Daten', 'Für Profis', 'Material-Knoten', 'Formen-Knoten', 'Bild-Knoten', 'Zeitleiste', 'Effekte', 'Level und Menüs', 'Datentabellen'];
/** Zeilen mit + gehören zur Lösung, mit - zum Start, alle anderen zu beidem */
const art = z => (z.startsWith('--') || z.startsWith('++') ? '' : z[0]), mix = c => { const Z = c.split('\n'), f = (weg, da) => Z.filter(z => art(z) !== weg).map(z => (art(z) === da ? z.slice(1) : z)).join('\n').trim() + '\n'; return [f('+', '-'), f('-', '+')]; };
function mach(m, l) {
  const [vor, loes] = m.code ? mix(m.code) : [];
  return {
    ...m, l, st: m.st || 0, loes: loes ? { [l]: loes } : null,
    bau(s = l || 'lua') {
      const P = neu(m.t, [boden({ mat: 'Concrete', farbe: '#7d828a' }), start(), ...(m.teile?.() || [])], { lang: s, ...(m.o || {}) }), id = n => P.teile.find(t => t.name === n)?.id; P.gui = m.gui?.() || []; P.dinge = m.dinge?.(id) || []; m.extra?.(P);
      if (m.boden === 'gras') Object.assign(P.teile[0], { mat: 'Grass', farbe: '#5f6b4c' });
      if (s === 'lua' && m.code) { const an = a => (!a ? '@SSS' : a[0] !== '@' ? id(a) : a.startsWith('@g:') ? P.gruppen.find(g => g.name === a.slice(3))?.id : a); P.lua = [[m.an, m.name, vor, m.art], ...(m.mehr || [])].map(([a, name, code, art = 'script']) => ({ id: neueId('s'), an: an(a), art, name, code: code.trim() + '\n' })); }
      if (s === 'cpp' && m.code) { P.cpp = [[m.name, vor], ...(m.mehr || [])].map(([name, code]) => ({ id: neueId('c'), name, code: code.trim() + '\n' })); for (const [n, k] of Object.entries(m.an || {})) for (const t of P.teile) if (t.name === n) t.klasse = k; Object.assign(P, m.regeln || {}); }
      return P;
    },
    /** setzt die fertige Lösung in ein Projekt ein */
    loese(P) { if (m.mach) { m.mach(P); return; } const L = P.lang === 'cpp' ? P.cpp : P.lua, setz = (n, c) => { const s = L.find(x => x.name === n); if (s) s.code = c.trim() + '\n'; }; setz(m.name, loes); for (const [n, c] of Object.entries(m.loesmehr || {})) setz(n, c); m.fertig?.(P); },
  };
}
export const MISSIONEN = [...BAU.map(m => mach(m)), ...LUA.map(m => mach(m, 'lua')), ...CPP.map(m => mach(m, 'cpp')), ...KNOTEN.map(m => mach(m, m.l)), ...FORMEN.map(m => mach(m)), ...BILDUE.map(m => mach(m, m.l)), ...FILM.map(m => mach({ st: 9, ...m }, m.l)), ...EFFEKT.map(m => mach({ st: 10, ...m }, m.l)), ...LEVELUE.map(m => mach({ st: 11, ...m }, m.l)), ...DATENUE.map(m => mach({ st: 12, ...m }, m.l))];
