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
// Theorie-Dateien dürfen C++ kurz schreiben: nur den Inhalt von main, mit --- darüber, was davor gehört. Die #includes kommen von selbst dazu.
const INC = [['iostream', /./], ['string', /\bstring\b|to_string|sto[idfl]l?\(|getline/], ['string_view', /string_view/], ['vector', /\bvector\b/], ['array', /\barray</], ['map', /\b(multi)?map</], ['unordered_map', /unordered_map/], ['set', /\b(multi)?set</], ['unordered_set', /unordered_set/], ['deque', /\bdeque</], ['queue', /\b(priority_)?queue</], ['stack', /\bstack</], ['list', /\blist</], ['algorithm', /\b(sort|stable_sort|partial_sort|nth_element|find|find_if|reverse|rotate|unique|count|count_if|max|min|minmax|clamp|max_element|min_element|binary_search|lower_bound|upper_bound|copy|copy_if|fill|transform|remove|remove_if|replace|for_each|all_of|any_of|none_of|next_permutation|equal|merge|shuffle|partition|set_union|set_intersection|includes|is_sorted|generate)\(/], ['numeric', /\b(accumulate|iota|gcd|lcm|partial_sum|inner_product)\(/], ['cmath', /\b(sqrt|pow|round|floor|ceil|trunc|sin|cos|tan|atan2|fabs|abs|hypot|fmod|log2?|log10|exp|cbrt)\(|M_PI/], ['iomanip', /setprecision|setw|\bfixed\b|setfill|quoted/], ['memory', /unique_ptr|shared_ptr|weak_ptr/], ['tuple', /\btuple\b|\btie\(/], ['optional', /optional|nullopt/], ['variant', /\bvariant</], ['functional', /\bfunction<|greater<|less<|\bplus</], ['sstream', /stringstream/], ['random', /mt19937|_distribution/], ['climits', /\b(INT|CHAR|LLONG|LONG|UINT)_(MAX|MIN)\b/], ['limits', /numeric_limits/], ['cstdint', /\bu?int(8|16|32|64)_t\b/], ['utility', /\bpair\b|\bswap\(|std::move/], ['cctype', /\b(toupper|tolower|isdigit|isalpha|isupper|islower|isspace|isalnum|ispunct)\b/], ['cstdlib', /\bs?rand\(/], ['bitset', /\bbitset</], ['initializer_list', /initializer_list/], ['type_traits', /is_same|enable_if|is_integral|conditional_t/], ['concepts', /\bconcept\b|\bintegral\b/], ['cassert', /\bassert\(/], ['ranges', /views::|ranges::/], ['compare', /<=>/], ['iterator', /\b(back_inserter|advance|distance|next|prev)\(/]];
function ganz(code, dazu = '') { if (/^\s*#include/m.test(code)) return code; const inc = INC.filter(([, r]) => r.test(code + dazu)).map(([n]) => `#include <${n}>`).join('\n') + '\nusing namespace std;\n\n'; if (/\bint main\s*\(/.test(code)) return inc + code; const t = code.split(/^---$/m), vor = t.length > 1 ? t[0].trim() + '\n\n' : '', in_ = t.at(-1).replace(/^\n+|\s+$/g, ''); return `${inc}${vor}int main() {\n${in_.split('\n').map(z => z ? '    ' + z : z).join('\n')}\n}`; }
const LEER = { py: '# Dein Code\n', lua: '-- Dein Code\n', js: '// Dein Code\n', web: '<!-- Dein Code -->\n' };
export function lies(text, l, kapnr, theorie = false) {
  const zeilen = text.replace(/\r/g, '').split('\n'); let kap = null, lv = null, q = null, i = 0, wo = 'text'; const kaps = [];
  const zu = () => { if (lv) { lv.text = lv.text.join('\n').trim(); lv.auftrag = lv.auftrag.join('\n').trim(); if (lv.demo) Object.assign(lv, (r => ({ demo: r.code, notizen: r.notizen }))(notizen(lv.demo, l))); lv.art ||= kap.art || (l === 'web' ? 'web' : 'text');
    if (theorie) { lv.theorie = true; if (l === 'cpp' && lv.loesung) { if (lv.demo) { const roh = lv.demo.split('\n'), g = ganz(lv.demo), ver = z => { const x = roh[z - 1].trim(); let n = 0; for (let i = 0; i < z; i++) if (roh[i].trim() === x) n++; return g.split('\n').findIndex(y => y.trim() === x && !--n) + 1; }; lv.notizen = lv.notizen.map(([z, t]) => [ver(z), t]); lv.demo = g; } lv.start = ganz(lv.start ?? '// Dein Code', lv.loesung); lv.loesung = ganz(lv.loesung); } lv.start ??= LEER[lv.art === 'js' ? 'js' : l]; if (!lv.tipps.length) lv.tipps.push('Schau dir das Beispiel noch mal an. Die Aufgabe geht fast genauso.'); } } };
  for (; i < zeilen.length; i++) {
    const z = zeilen[i]; let m;
    if ((m = /^# (.*)$/.exec(z))) { zu(); lv = null; const [t, ...o] = m[1].split('|').map(s => s.trim()); kap = { titel: t, id: `${l}/${theorie ? 't-' : ''}${klar(t)}`, theorie, level: [], satz: '', nr: kapnr + kaps.length }; for (const x of o) if (x.startsWith('art ')) kap.art = x.slice(4); kaps.push(kap); }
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
export const THEORIE = { py: ['tpy1', 'tpy2', 'tpy3', 'tpy4'], cpp: [], lua: [], web: [] };
const fertig = {}; let soll;
export async function lade(l) {
  if (fertig[l]) return fertig[l]; soll ??= fetch(new URL('../kurs/soll.json', import.meta.url)).then(r => r.ok ? r.json() : {}).catch(() => ({}));
  const hol = n => Promise.all(n.map(d => fetch(new URL(`../kurs/${d}.md`, import.meta.url)).then(r => r.ok ? r.text() : '').catch(() => ''))); const [t, th] = await Promise.all([hol(DATEIEN[l]), hol(THEORIE[l])]), S = await soll;
  const bau = (texte, theorie) => { const kaps = [], alle = []; let n = 0; for (const x of texte) kaps.push(...lies(x, l, kaps.length + 1, theorie)); for (const k of kaps) for (const v of k.level) { v.nr = ++n; Object.assign(v, S[v.id] || {}); const vor = alle.at(-1); if (vor) vor.nach = v; if (!theorie || vor?.kap === v.kap) v.vor = vor; alle.push(v); } return { kapitel: kaps, level: alle }; };
  const K = bau(t, false), T = bau(th, true), alle = [...K.level, ...T.level]; return fertig[l] = { lang: l, ...K, theorie: T, alle, id: Object.fromEntries(alle.map(v => [v.id, v])) };
}

/** Farbmodus für den Editor: reine JavaScript-Level gehören zu Web, sind aber kein HTML */
export const hl = v => v.art === 'js' ? 'js' : v.lang;
