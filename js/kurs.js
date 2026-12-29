// Liest die Kursdateien (kurs/*.md) und baut daraus Kapitel, Level und Prüfungen.
export const SPRACHEN = {
  py: { name: 'Python', kurz: 'Python', ext: 'py', kom: '#', satz: 'Lesbar, vielseitig, der beste Einstieg', ziel: 'vom ersten print bis zur eigenen Website und zum 3D-Spiel' },
  cpp: { name: 'C++', kurz: 'C++', ext: 'cpp', kom: '//', satz: 'Schnell und nah an der Maschine', ziel: 'vom ersten cout bis zum Raytracer und zum 3D-Spiel' },
  lua: { name: 'Roblox Luau', kurz: 'Luau', ext: 'luau', kom: '--', satz: 'Die Sprache, mit der Roblox-Spiele gebaut werden', ziel: 'vom ersten Part bis zum fertigen Roblox-Spiel' },
  web: { name: 'Web', kurz: 'Web', ext: 'html', kom: '<!--', satz: 'HTML, CSS und JavaScript, das Material jeder Website', ziel: 'von der ersten Überschrift bis zur ganzen Website' },
};
const NOTIZ = { py: /\s*#»\s?(.*)$/, cpp: /\s*\/\/»\s?(.*)$/, lua: /\s*--»\s?(.*)$/, web: /\s*<!--»\s?(.*?)\s*-->\s*$|\s*\/\*»\s?(.*?)\s*\*\/\s*$|\s*\/\/»\s?(.*)$/ };
export function notizen(code, l) { const z = [], n = []; for (const s of code.split('\n')) { const m = NOTIZ[l].exec(s); if (m) { z.push(s.slice(0, m.index)); n.push([z.length, m[1] || m[2] || m[3]]); } else z.push(s); } return { code: z.join('\n'), notizen: n }; }
const klar = s => s.toLowerCase().replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/c\+\+/g, 'cpp').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
export function lies(text, l, kapnr) {
  const zeilen = text.replace(/\r/g, '').split('\n'); let kap = null, lv = null, q = null, i = 0, wo = 'text'; const kaps = [];
  const zu = () => { if (lv) { lv.text = lv.text.join('\n').trim(); lv.auftrag = lv.auftrag.join('\n').trim(); if (lv.demo) Object.assign(lv, (r => ({ demo: r.code, notizen: r.notizen }))(notizen(lv.demo, l))); lv.art ||= kap.art || (l === 'web' ? 'web' : 'text'); } };
  for (; i < zeilen.length; i++) {
    const z = zeilen[i]; let m;
    if ((m = /^# (.*)$/.exec(z))) { zu(); lv = null; const [t, ...o] = m[1].split('|').map(s => s.trim()); kap = { titel: t, id: `${l}/${klar(t)}`, level: [], satz: '', nr: kapnr + kaps.length }; for (const x of o) if (x.startsWith('art ')) kap.art = x.slice(4); kaps.push(kap); }
    else if ((m = /^##(#?) (.*)$/.exec(z))) { zu(); const p = !!m[1]; const [t, ...o] = m[2].split('|').map(s => s.trim()); lv = { titel: t, id: `${kap.id}/${klar(t)}`, lang: l, text: [], auftrag: [], fragen: [], tipps: [], regeln: [], schritte: [], pruefung: p, kap }; for (const x of o) { const [a, ...b] = x.split(' '); if (a === 'art') lv.art = b.join(' '); else if (a === 'gross') lv.gross = true; } kap.level.push(lv); q = null; wo = 'text'; }
    else if ((m = /^```(\w+)$/.exec(z)) && lv && ['demo', 'start', 'loesung', 'code'].includes(m[1])) { const b = []; for (i++; i < zeilen.length && zeilen[i] !== '```'; i++) b.push(zeilen[i]); if (m[1] === 'code') { if (q) q.code = b.join('\n'); else lv[wo].push('```', ...b, '```'); } else lv[m[1]] = b.join('\n'); }
    else if (!lv) { if (kap && z.trim()) kap.satz += (kap.satz ? ' ' : '') + z.trim(); }
    else if ((m = /^\?\? (.*)$/.exec(z))) { q = { frage: m[1], antworten: [], warum: '' }; lv.fragen.push(q); }
    else if (q && (m = /^([+-]) (.*)$/.exec(z))) q.antworten.push({ text: m[2], ok: m[1] === '+' }); else if (q && (m = /^= (.*)$/.exec(z))) { q.warum = m[1]; q = null; }
    else if ((m = /^!! ?(.*)$/.exec(z))) { q = null; wo = 'auftrag'; lv.auftrag.push(m[1]); } else if (wo === 'auftrag' && (m = /^\* (.*)$/.exec(z))) lv.tipps.push(m[1]); else if (wo === 'auftrag' && (m = /^~ (.*)$/.exec(z))) lv.schritte.push(m[1]);
    else if (wo === 'auftrag' && (m = /^% (.*)$/.exec(z))) { const [a, ...b] = m[1].split(' | '); if (a.startsWith('bild')) lv.bildszene = a.slice(5); else lv.regeln.push([a, b.join(' | ')]); } else lv[wo].push(z);
  }
  zu(); return kaps;
}
const DATEIEN = { py: ['py1', 'py2', 'py3', 'py4'], cpp: ['cpp1', 'cpp2', 'cpp3', 'cpp4'], lua: ['lua1', 'lua2', 'lua3', 'lua4'], web: ['web1', 'web2'] };
const fertig = {}; let soll;
export async function lade(l) {
  if (fertig[l]) return fertig[l]; soll ??= fetch(new URL('../kurs/soll.json', import.meta.url)).then(r => r.ok ? r.json() : {}).catch(() => ({}));
  const t = await Promise.all(DATEIEN[l].map(d => fetch(new URL(`../kurs/${d}.md`, import.meta.url)).then(r => r.ok ? r.text() : ''))); const S = await soll; const kaps = []; for (const x of t) kaps.push(...lies(x, l, kaps.length + 1)); let n = 0;
  const alle = []; for (const k of kaps) for (const v of k.level) { v.nr = ++n; Object.assign(v, S[v.id] || {}); v.vor = alle.at(-1); if (v.vor) v.vor.nach = v; alle.push(v); } return fertig[l] = { lang: l, kapitel: kaps, level: alle, id: Object.fromEntries(alle.map(v => [v.id, v])) };
}
