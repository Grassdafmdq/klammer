// Kleine Helfer für Knotenpläne ohne die ganze Knotenliste: Kurzschrift zum Aufschreiben und Fragen an einen Plan (für Übungen und Prüfungen).
/** Kurzschrift: Knoten [Kürzel, Art, Werte, Auswahl, mehr], Drähte 'von.Ausgang>nach.Eingang' */
export function baue(K, d, o = {}) { const nr = new Map(K.map((k, i) => [k[0], i + 1])); return { k: K.map(([, a, w = {}, q = {}, m = {}], i) => ({ i: i + 1, a, w, o: q, ...m })), d: d.map(z => { const [x, y] = z.split('>'), p = s => { const i = s.indexOf('.'); return [nr.get(s.slice(0, i)), s.slice(i + 1)]; }, [a, b] = p(x), [c, e] = p(y); return [a, b, c, e]; }), kom: [], o }; }
/** Knoten einer Art, die nicht stumm sind */
export const knoten = (M, a) => (M?.k || []).filter(k => k.a === a && !k.aus);
/** alle Knoten, die in einen Eingang hineinlaufen, auch über Umwege. ein = null: in irgendeinen Eingang */
export function vorher(M, a, ein = null) { const da = new Set(), S = knoten(M, a).map(k => [k.i, ein]); while (S.length) { const [i, e] = S.pop(); for (const d of M.d) if (d[2] === i && (e === null || d[3] === e) && !da.has(d[0])) { da.add(d[0]); S.push([d[0], null]); } } return (M?.k || []).filter(k => da.has(k.i) && !k.aus); }
/** läuft ein Knoten der Art x in den Eingang? */
export const kommt = (M, a, ein, ...x) => { const V = vorher(M, a, ein); return x.every(n => V.some(k => (Array.isArray(n) ? n.includes(k.a) : k.a === n))); };
/** steckt etwas in diesem Eingang? */
export const steckt = (M, k, ein) => M.d.some(d => d[2] === k.i && d[3] === ein);
/** eingestellter Wert. Steckt ein Draht drin, gilt null */
export const wert = (M, k, ein, sonst) => (!k || steckt(M, k, ein) ? null : k.w?.[ein] ?? sonst);
/** Farbe #rrggbb als [r, g, b] von 0 bis 255 */
export const rot = h => { const n = parseInt(String(h || '#000000').slice(1), 16); return [n >> 16, n >> 8 & 255, n & 255]; };
/** eigenes Material eines Teils */
export const matdes = (P, name) => { const o = P.teile.find(t => t.name === name); return o && (P.mats || []).find(m => 'm:' + m.name === o.mat); };
