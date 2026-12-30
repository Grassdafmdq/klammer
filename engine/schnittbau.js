// Vereinen und Ausschneiden mitten im Spiel: UnionAsync, SubtractAsync und IntersectAsync. Wird nur geladen, wenn der Code das benutzt.
import { planAus, zellen, eulerN } from '../js/schnitt.js';
import { rechne, fertig } from '../js/kn-formen.js';
import { qmal, qinv, quat, winkel, qdreh } from '../js/welt2.js';
import { huelle } from '../js/kn-netz.js';
const FORM = { 0: 'block', 1: 'kugel', 2: 'zylinder', 4: 'kegel', 5: 'kapsel', 6: 'rampe', 10: 'ecke', 12: 'zylinder', 13: 'ring' }, LIEGT = qinv(quat([0, 0, 90])), M = 4;
/** L: [{f: Formnummer, p, q, s, farbe, mat, neg}], alles vom ersten Teil aus gesehen. alte: Map Formnummer → {teile, art, c, g} */
export function baue(L, art, alte) {
  const T = L.map(o => { const a = alte.get(o.f), e = { form: FORM[o.f] || 'block', p: o.p, r: winkel(o.q), g: o.s, farbe: o.farbe, mat: o.mat, name: 'Part' }; if (o.neg) e.neg = true; if (o.f === 12) { e.g = [o.s[1], o.s[0], o.s[2]]; e.r = winkel(qmal(o.q, LIEGT)); } if (a) { const sk = o.s.map((v, i) => v / (a.g[i] || 1)), v = qdreh(o.q, a.c.map((x, i) => x * sk[i])); Object.assign(e, { teile: a.teile, art: a.art, sk, p: o.p.map((x, i) => x - v[i]) }); } return e; });
  if (!T.some(o => !o.neg)) return null; const r = fertig(rechne(planAus(T, art, 'y'), {}), {}); if (!r.teile.length) return { leer: true };
  const a = [1e30, 1e30, 1e30], b = [-1e30, -1e30, -1e30]; for (const { pos } of r.teile) for (let i = 0; i < pos.length; i++) { const k = i % 3; if (pos[i] < a[k]) a[k] = pos[i]; if (pos[i] > b[k]) b[k] = pos[i]; } const s = b.map((v, i) => Math.max(1e-4, v - a[i])), c = b.map((v, i) => (v + a[i]) / 2), norm = p => { const q = new Float32Array(p.length); for (let i = 0; i < p.length; i++) q[i] = (p[i] - c[i % 3]) / s[i % 3]; return q; };
  let nv = 0; const v = [], i = []; for (const t of r.teile) { for (const x of norm(t.pos)) v.push(x); for (const x of t.idx) i.push(x + nv); nv += t.pos.length / 3; } let raum = 0; for (let j = 0; j < i.length; j += 3) { const [p, q, w] = [i[j] * 3, i[j + 1] * 3, i[j + 2] * 3]; raum += (v[p] * (v[q + 1] * v[w + 2] - v[q + 2] * v[w + 1]) - v[p + 1] * (v[q] * v[w + 2] - v[q + 2] * v[w]) + v[p + 2] * (v[q] * v[w + 1] - v[q + 1] * v[w])) / 6; }
  const V = Float32Array.from(v), H = zellen(T, art)?.map(norm) || [huelle(V)?.p || V], g = s.map(x => x * M), m = c.map(x => x * M); return { r: { teile: r.teile }, g, c: m, alt: { teile: T, art, c: m, g }, kol: { huellen: H, tri: { v: V, i: Uint32Array.from(i) }, fuell: Math.min(1, Math.max(.05, raum)), art: 'tri' }, n: i.length / 3 };
}
export { eulerN };
