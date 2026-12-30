// Pflanzen und Steine für den Pinsel im Studio: welche es gibt, wie sie verteilt werden und wie sie gespeichert sind.
// Gespeichert wird ein Text: art:base64;art:base64. Jede Pflanze hat sechs Zahlen: x, y, z (1/25 Stud), Drehung, Größe (1/1000), Neigung (zwei Bytes).
import { ERDE } from '../engine/gelaende.js';
/** n Name, ue Name in Unreal, gr Gruppe, h Höhe in Studs, ab Mindestabstand, dicht je 100 Quadratstuds, k Kollision ['z', Radius, Höhe] oder ['k', Radius, Höhe der Mitte] oder ['l', Radius, Länge],
 *  steil: bis zu welcher Neigung (1 eben, 0 Wand), kipp: wie stark sie sich mit dem Hang neigt, weit: Sichtweite [Handy, PC], sch Schatten, s Größe von bis, boden: worauf sie beim Füllen wächst, nass: im Wasser */
export const ARTEN = {
  baum: { n: 'Laubbaum', ue: 'SM_Laubbaum', gr: 'baeume', h: 19, ab: 9, dicht: .8, k: ['z', .85, 13], steil: .75, kipp: .1, weit: [420, 1100], sch: 1, s: [.75, 1.35], boden: ['Grass', 'LeafyGrass', 'Ground', 'Mud'] },
  herbst: { n: 'Herbstbaum', ue: 'SM_Herbstbaum', gr: 'baeume', h: 19, ab: 9, dicht: .8, k: ['z', .85, 13], steil: .75, kipp: .1, weit: [420, 1100], sch: 1, s: [.75, 1.3], boden: ['Grass', 'LeafyGrass', 'Ground', 'Mud'] },
  birke: { n: 'Birke', ue: 'SM_Birke', gr: 'baeume', h: 18, ab: 6.5, dicht: 1, k: ['z', .5, 14], steil: .75, kipp: .1, weit: [420, 1100], sch: 1, s: [.75, 1.25], boden: ['Grass', 'LeafyGrass', 'Ground'] },
  tanne: { n: 'Tanne', ue: 'SM_Tanne', gr: 'baeume', h: 23, ab: 7, dicht: 1.1, k: ['z', .8, 18], steil: .6, kipp: .05, weit: [420, 1100], sch: 1, s: [.6, 1.35], boden: ['Grass', 'LeafyGrass', 'Ground', 'Rock', 'Slate'] },
  schneetanne: { n: 'Tanne im Schnee', ue: 'SM_Schneetanne', gr: 'baeume', h: 23, ab: 7, dicht: 1, k: ['z', .8, 18], steil: .6, kipp: .05, weit: [420, 1100], sch: 1, s: [.6, 1.35], boden: ['Snow', 'Glacier', 'Ice', 'Rock'] },
  palme: { n: 'Palme', ue: 'SM_Palme', gr: 'baeume', h: 18, ab: 9, dicht: .6, k: ['z', .6, 14], steil: .7, kipp: .2, weit: [420, 1100], sch: 1, s: [.75, 1.25], boden: ['Sand', 'Grass'] },
  kahl: { n: 'Kahler Baum', ue: 'SM_KahlerBaum', gr: 'baeume', h: 15, ab: 10, dicht: .5, k: ['z', .7, 12], steil: .65, kipp: .1, weit: [420, 1000], sch: 1, s: [.7, 1.3], boden: ['Ground', 'Mud', 'Snow', 'Slate', 'Rock', 'Grass'] },
  busch: { n: 'Busch', ue: 'SM_Busch', gr: 'klein', h: 3.6, ab: 4, dicht: 2.4, steil: .6, kipp: .5, weit: [190, 420], sch: 1, s: [.7, 1.4], boden: ['Grass', 'LeafyGrass', 'Ground', 'Mud'] },
  gras: { n: 'Gras', ue: 'SM_Gras', gr: 'klein', h: 1.8, ab: .9, dicht: 26, steil: .55, kipp: .8, weit: [90, 190], s: [.7, 1.4], boden: ['Grass', 'LeafyGrass'] },
  hochgras: { n: 'Hohes Gras', ue: 'SM_HohesGras', gr: 'klein', h: 3.6, ab: 1.4, dicht: 14, steil: .55, kipp: .7, weit: [110, 240], s: [.7, 1.3], boden: ['Grass', 'LeafyGrass', 'Ground'] },
  farn: { n: 'Farn', ue: 'SM_Farn', gr: 'klein', h: 2, ab: 2.6, dicht: 5, steil: .5, kipp: .8, weit: [110, 240], s: [.7, 1.5], boden: ['Grass', 'LeafyGrass', 'Mud', 'Ground'] },
  schilf: { n: 'Schilf', ue: 'SM_Schilf', gr: 'klein', h: 6, ab: 1.6, dicht: 9, steil: .5, kipp: .2, weit: [130, 300], s: [.75, 1.25], boden: ['Sand', 'Mud', 'Ground'], nass: 1 },
  kaktus: { n: 'Kaktus', ue: 'SM_Kaktus', gr: 'klein', h: 9, ab: 10, dicht: .6, k: ['z', .95, 8], steil: .7, kipp: .1, weit: [300, 800], sch: 1, s: [.6, 1.3], boden: ['Sand', 'Sandstone'] },
  blumen: { n: 'Blumen', ue: 'SM_Blumen', gr: 'blumen', h: 1.7, ab: 1.3, dicht: 13, steil: .6, kipp: .8, weit: [90, 200], s: [.75, 1.3], boden: ['Grass', 'LeafyGrass'] },
  sonnenblume: { n: 'Sonnenblume', ue: 'SM_Sonnenblume', gr: 'blumen', h: 6.5, ab: 2.2, dicht: 6, steil: .7, kipp: .1, weit: [150, 330], sch: 1, s: [.75, 1.2], boden: ['Grass', 'LeafyGrass', 'Ground'] },
  pilz: { n: 'Pilze', ue: 'SM_Pilze', gr: 'blumen', h: 1.7, ab: 3, dicht: 2.4, steil: .6, kipp: .6, weit: [110, 240], sch: 1, s: [.6, 1.5], boden: ['Grass', 'LeafyGrass', 'Mud', 'Ground'] },
  kuerbis: { n: 'Kürbis', ue: 'SM_Kuerbis', gr: 'blumen', h: 2, ab: 3.4, dicht: 2, k: ['k', 1.1, .95], steil: .75, kipp: .7, weit: [130, 300], sch: 1, s: [.6, 1.4], boden: ['Grass', 'Ground', 'Mud'] },
  seerose: { n: 'Seerose', ue: 'SM_Seerose', gr: 'blumen', h: .7, ab: 3, dicht: 3, steil: 0, kipp: 0, weit: [130, 300], s: [.7, 1.4], boden: ['Water'], see: 1 },
  fels: { n: 'Felsen', ue: 'SM_Felsen', gr: 'steine', h: 5.4, ab: 8, dicht: .6, k: ['k', 2.7, 1.6], steil: .35, kipp: .7, weit: [380, 1000], sch: 1, s: [.45, 1.7], boden: ['Grass', 'LeafyGrass', 'Ground', 'Rock', 'Sand', 'Snow', 'Slate', 'Sandstone', 'Mud'] },
  steine: { n: 'Kleine Steine', ue: 'SM_Steine', gr: 'steine', h: .9, ab: 2.8, dicht: 3, steil: .4, kipp: 1, weit: [110, 260], sch: 1, s: [.6, 1.7], boden: ['Grass', 'LeafyGrass', 'Ground', 'Rock', 'Sand', 'Snow', 'Slate', 'Sandstone', 'Mud'] },
  kristall: { n: 'Kristalle', ue: 'SM_Kristalle', gr: 'steine', h: 5.6, ab: 9, dicht: .4, k: ['z', 1.1, 4], steil: .35, kipp: .9, weit: [300, 800], sch: 1, s: [.5, 1.5], boden: ['Rock', 'Slate', 'Snow', 'Glacier', 'Ice', 'Ground'] },
  stumpf: { n: 'Baumstumpf', ue: 'SM_Baumstumpf', gr: 'steine', h: 2.4, ab: 9, dicht: .4, k: ['z', 1.45, 2.1], steil: .7, kipp: .5, weit: [190, 420], sch: 1, s: [.7, 1.3], boden: ['Grass', 'LeafyGrass', 'Ground', 'Mud'] },
  stamm: { n: 'Liegender Stamm', ue: 'SM_LiegenderStamm', gr: 'steine', h: 2.2, ab: 13, dicht: .25, k: ['l', 1, 11], steil: .7, kipp: 1, weit: [230, 550], sch: 1, s: [.7, 1.2], boden: ['Grass', 'LeafyGrass', 'Ground', 'Mud'] },
};
export const GRUPPEN = [['baeume', 'Bäume'], ['klein', 'Sträucher und Gras'], ['blumen', 'Blumen und Früchte'], ['steine', 'Steine und Holz']];
const N = 6, PI2 = Math.PI * 2, b64 = a => { const u = new Uint8Array(a.buffer, a.byteOffset, a.byteLength); let s = ''; for (let i = 0; i < u.length; i += 8192) s += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(s); };
const k16 = v => Math.max(-32768, Math.min(32767, Math.round(v))), k8 = v => Math.max(-127, Math.min(127, Math.round(v * 127)));
/** Text zu Listen: Map art → [{x, y, z, w, s, nx, nz}] */
export function lies(text) {
  const M = new Map(); for (const t of String(text || '').split(';')) { const i = t.indexOf(':'), art = t.slice(0, i); if (i < 1 || !ARTEN[art]) continue; let b; try { b = atob(t.slice(i + 1)); } catch { continue; } const u = Uint8Array.from(b, c => c.charCodeAt(0)), a = new Int16Array(u.buffer, 0, u.length >> 1), L = []; for (let j = 0; j + N <= a.length; j += N) { const v = a[j + 5] & 0xffff; L.push({ x: a[j] / 25, y: a[j + 1] / 25, z: a[j + 2] / 25, w: (a[j + 3] & 0xffff) / 65536 * PI2, s: a[j + 4] / 1000, nx: (v << 24 >> 24) / 127, nz: (v << 16 >> 24) / 127 }); } M.set(art, L); }
  return M;
}
export function schreib(M) { const r = []; for (const [art, L] of M) { if (!L.length) continue; const a = new Int16Array(L.length * N); L.forEach((p, i) => { const o = i * N; a[o] = k16(p.x * 25); a[o + 1] = k16(p.y * 25); a[o + 2] = k16(p.z * 25); a[o + 3] = Math.round((p.w % PI2 + PI2) % PI2 / PI2 * 65536) & 0xffff; a[o + 4] = k16(p.s * 1000); a[o + 5] = (k8(p.nx) & 255) | (k8(p.nz) & 255) << 8; }); r.push(art + ':' + b64(a)); } return r.join(';'); }
/** Drehung einer Pflanze: erst um die Hochachse, dann mit dem Hang geneigt */
export function drehung(p, kipp = 1) { const h = p.w / 2, qy = [0, Math.sin(h), 0, Math.cos(h)], nx = p.nx * kipp, nz = p.nz * kipp, ny = Math.sqrt(Math.max(0, 1 - nx * nx - nz * nz)), l = Math.hypot(nz, nx, 1 + ny) || 1, a = [nz / l, 0, -nx / l, (1 + ny) / l], [ax, ay, az, aw] = a, [bx, by, bz, bw] = qy; return [aw * bx + ax * bw + ay * bz - az * by, aw * by - ax * bz + ay * bw + az * bx, aw * bz + ax * by - ay * bx + az * bw, aw * bw - ax * bx - ay * by - az * bz]; }
const dreh = ([x, y, z, w], [a, b, c]) => { const u = 2 * (y * c - z * b), v = 2 * (z * a - x * c), t = 2 * (x * b - y * a); return [a + w * u + y * t - z * v, b + w * v + z * u - x * t, c + w * t + x * v - y * u]; };
/** Körper für die Physik: ['z', x, y, z, qx, qy, qz, qw, Radius, Höhe] oder ['k', x, y, z, Radius] */
export function koerper(text) {
  const r = []; for (const [art, L] of lies(text)) { const A = ARTEN[art], k = A.k; if (!k) continue; for (const p of L) { const q = drehung(p, A.kipp), s = p.s; if (k[0] === 'k') { const o = dreh(q, [0, k[2] * s, 0]); r.push(['k', p.x + o[0], p.y + o[1], p.z + o[2], k[1] * s]); } else if (k[0] === 'l') { const o = dreh(q, [0, k[1] * s, 0]), S = Math.SQRT1_2, [x, y, z, w] = q; r.push(['z', p.x + o[0], p.y + o[1], p.z + o[2], x * S + y * S, y * S - x * S, z * S + w * S, w * S - z * S, k[1] * s, k[2] * s]); } else { const o = dreh(q, [0, k[2] / 2 * s, 0]); r.push(['z', p.x + o[0], p.y + o[1], p.z + o[2], ...q, k[1] * s, k[2] * s]); } } } return r.map(a => a.map(v => (typeof v === 'number' ? Math.round(v * 1e4) / 1e4 : v)));
}
/** Beet: alle Pflanzen eines Spiels mit schneller Suche nach Nachbarn */
export class Beet {
  constructor(text) { this.M = lies(text); this.netz = new Map(); this.neu = new Set(this.M.keys()); for (const [a, L] of this.M) for (const p of L) this.ein(a, p); }
  key(x, z) { return Math.floor(x / 8) * 4096 + Math.floor(z / 8); }
  ein(a, p) { const k = this.key(p.x, p.z); let s = this.netz.get(k); if (!s) this.netz.set(k, s = []); s.push([a, p]); }
  leer() { for (const L of this.M.values()) if (L.length) return false; return true; }
  zahl(arten) { let n = 0; for (const [a, L] of this.M) if (!arten || arten.has(a)) n += L.length; return n; }
  text() { return schreib(this.M); }
  /** ist hier noch Platz? Gleiche Größenklasse hält Abstand, kleines Grün darf unter Bäumen stehen */
  platz(art, x, z, s = 1) { const A = ARTEN[art], r = A.ab * Math.max(.6, s), n = Math.ceil(r / 8); for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) for (const [b, p] of this.netz.get(this.key(x + i * 8, z + j * 8)) || []) { const d = Math.hypot(p.x - x, p.z - z), B = ARTEN[b], u = b === art || !!A.k && !!B.k ? Math.min(r, B.ab * Math.max(.6, p.s)) : A.k || B.k ? Math.max(A.k?.[1] || 0, B.k?.[1] || 0) * 1.5 : Math.min(A.ab, B.ab) * .45; if (d < u) return false; } return true; }
  dazu(art, p) { let L = this.M.get(art); if (!L) this.M.set(art, L = []); L.push(p); this.ein(art, p); this.neu.add(art); }
  /** nimmt alles im Kreis weg. arten: Set oder null für alle */
  weg(o, r, arten) { let n = 0; for (const [a, L] of this.M) { if (arten && !arten.has(a)) continue; const B = L.filter(p => Math.hypot(p.x - o[0], p.z - o[2]) > r || Math.abs(p.y - o[1]) > r + 12); if (B.length !== L.length) { n += L.length - B.length; this.M.set(a, B); this.neu.add(a); } } if (n) { this.netz.clear(); for (const [a, L] of this.M) for (const p of L) this.ein(a, p); } return n; }
}
/**
 * Verteilt Pflanzen in einem Kreis oder Rechteck.
 * boden(x, z) → {y, n: [x, y, z], stoff, wasser} oder null, boden.ufer(x, z, y) → ist Wasser in der Nähe? o: {arten: Set, dichte, gross: [min, max], hang, streng, rand}
 */
export function streue(B, orte, boden, o) {
  const z = o.rand || Math.random; let n = 0; for (const art of o.arten) { const A = ARTEN[art]; if (!A) continue; for (const [x, zz] of orte(A, z)) { const s = (A.s[0] + z() * (A.s[1] - A.s[0])) * (o.gross ?? 1); if (!B.platz(art, x, zz, s)) continue; const h = boden(x, zz); if (!h) continue; const nass = h.wasser !== null && h.wasser !== undefined && h.wasser > h.y + .1; if (A.see) { if (!nass) continue; B.dazu(art, { x, y: h.wasser, z: zz, w: z() * PI2, s, nx: 0, nz: 0 }); n++; continue; } if (nass && (!A.nass || h.wasser > h.y + 2.4)) continue; if (o.streng && A.nass && !nass && boden.ufer && !boden.ufer(x, zz, h.y)) continue; if (h.n[1] < (o.streng ? A.steil : Math.min(A.steil, .35))) continue; if (o.streng && h.stoff && !A.boden.includes(h.stoff)) continue; const k = o.hang === false ? 0 : 1; B.dazu(art, { x, y: h.y - (1 - h.n[1]) * .6 * s, z: zz, w: z() * PI2, s, nx: h.n[0] * k, nz: h.n[2] * k }); n++; } } return n;
}
/** Orte in einem Kreis: so viele, wie zur Dichte passen */
export const imKreis = (m, r, dichte, teil = 1) => (A, z) => { const soll = Math.PI * r * r / 100 * A.dicht * dichte * teil, n = Math.floor(soll) + (z() < soll % 1 ? 1 : 0), L = []; for (let i = 0; i < n; i++) { const a = z() * PI2, d = Math.sqrt(z()) * r; L.push([m[0] + Math.cos(a) * d, m[2] + Math.sin(a) * d]); } return L; };
export const imFeld = (a, b, dichte, grenze = 6000) => (A, z) => { const n = Math.min(grenze, Math.round((b[0] - a[0]) * (b[1] - a[1]) / 100 * A.dicht * dichte)), L = []; for (let i = 0; i < n; i++) L.push([a[0] + z() * (b[0] - a[0]), a[1] + z() * (b[1] - a[1])]); return L; };
/** Bodenhöhen aus den Dreiecken des Geländes, nach Feldern von 4 Studs sortiert. S: [{v, i, mat}], namen: Liste der Materialien */
export class Boden {
  constructor(S, namen) { this.K = new Map(); this.S = []; this.namen = namen; for (const d of S) this.dazu(d); }
  dazu(d) { const nr = this.S.push(d) - 1, v = d.v; for (let i = 0; i < d.i.length; i += 3) { const a = d.i[i] * 3, b = d.i[i + 1] * 3, c = d.i[i + 2] * 3, x0 = Math.floor(Math.min(v[a], v[b], v[c]) / 4), x1 = Math.floor(Math.max(v[a], v[b], v[c]) / 4), z0 = Math.floor(Math.min(v[a + 2], v[b + 2], v[c + 2]) / 4), z1 = Math.floor(Math.max(v[a + 2], v[b + 2], v[c + 2]) / 4); for (let x = x0; x <= x1; x++) for (let z = z0; z <= z1; z++) { const k = x * 8192 + z; let L = this.K.get(k); if (!L) this.K.set(k, L = []); L.push(nr, i); } } }
  /** höchster Punkt unter yMax: {y, n, stoff} */
  treffer(x, z, hoch = 1e9) {
    const L = this.K.get(Math.floor(x / 4) * 8192 + Math.floor(z / 4)); if (!L) return null; let best = null; for (let k = 0; k < L.length; k += 2) { const d = this.S[L[k]], i = L[k + 1], v = d.v, a = d.i[i] * 3, b = d.i[i + 1] * 3, c = d.i[i + 2] * 3, x0 = v[b] - v[a], z0 = v[b + 2] - v[a + 2], x1 = v[c] - v[a], z1 = v[c + 2] - v[a + 2], D = x0 * z1 - x1 * z0; if (Math.abs(D) < 1e-9) continue; const px = x - v[a], pz = z - v[a + 2], s = (px * z1 - x1 * pz) / D, t = (x0 * pz - px * z0) / D; if (s < -1e-6 || t < -1e-6 || s + t > 1.000001) continue; const y = v[a + 1] + s * (v[b + 1] - v[a + 1]) + t * (v[c + 1] - v[a + 1]); if (y > hoch || best && y <= best.y) continue; best = { y, a, b, c, d, i }; }
    if (!best) return null; const { d, a, b, c, i } = best, v = d.v, p = [v[b] - v[a], v[b + 1] - v[a + 1], v[b + 2] - v[a + 2]], q = [v[c] - v[a], v[c + 1] - v[a + 1], v[c + 2] - v[a + 2]], n = [p[1] * q[2] - p[2] * q[1], p[2] * q[0] - p[0] * q[2], p[0] * q[1] - p[1] * q[0]], l = Math.hypot(...n) * (n[1] < 0 ? -1 : 1) || 1; return { y: best.y, n: n.map(w => w / l), stoff: this.namen[d.mat[d.i[i]]] };
  }
}
/** bepflanzt ein Gelände (engine/gelaende.js) ohne 3D-Ansicht. L: {art: Dichte}, frei: [[x, z, Radius]] bleibt leer. Ergibt den Text zum Speichern */
export function bewachse(g, L, { frei = [], samen = 7, gross = 1, rand = 126 } = {}) {
  const S = g.nummern().map(n => g.netz(n % 256, n >> 8)).filter(d => d.i.length), K = new Boden(S, ERDE), see = new Map(), k = (x, z) => Math.floor(x / 4) * 8192 + Math.floor(z / 4); for (const d of S) for (let i = 0; i < d.wv.length; i += 12) see.set(k(d.wv[i] + 2, d.wv[i + 2] + 2), d.wv[i + 1]);
  const boden = (x, z) => { for (const [a, b, r] of frei) if (Math.hypot(x - a, z - b) < r) return null; const e = K.treffer(x, z); if (e) e.wasser = see.get(k(x, z)) ?? null; return e; }; boden.ufer = (x, z, y) => [[7, 0], [-7, 0], [0, 7], [0, -7], [4, 4], [-4, -4], [4, -4], [-4, 4]].some(([a, b]) => (see.get(k(x + a, z + b)) ?? -1e9) > y - 2.2);
  let s = samen * 7919 + 13; const z = () => (s = s * 16807 % 2147483647) / 2147483647, B = new Beet(''); for (const [art, d] of Object.entries(L).sort((p, q) => ARTEN[q[0]].ab - ARTEN[p[0]].ab)) streue(B, imFeld([-rand, -rand], [rand, rand], d, 3200), boden, { arten: [art], gross, streng: true, rand: z }); return B.text();
}
/** fertige Mischungen: Name, Arten mit Dichte */
export const MISCHUNG = {
  wald: ['Mischwald', { baum: .8, birke: .5, tanne: .5, busch: .5, farn: .35, pilz: .25, blumen: .12, fels: .15, stumpf: .4, stamm: .4, schilf: .5, seerose: .5 }], nadelwald: ['Nadelwald', { tanne: 1, birke: .12, farn: .4, pilz: .3, steine: .4, fels: .35, stamm: .5, stumpf: .5 }], herbstwald: ['Herbstwald', { herbst: .95, birke: .3, busch: .2, pilz: .6, kuerbis: .12, stumpf: .5, hochgras: .1 }],
  wiese: ['Blumenwiese', { blumen: .55, hochgras: .25, gras: .15, busch: .15, baum: .1, sonnenblume: .1, steine: .2, schilf: .5, seerose: .5 }], wueste: ['Wüste', { kaktus: .7, kahl: .2, steine: .6, fels: .35, hochgras: .03, palme: .06 }], winter: ['Winterwald', { schneetanne: .9, kahl: .3, fels: .3, steine: .3, kristall: .12 }], strand: ['Strand', { palme: .6, schilf: .35, steine: .4, fels: .25, busch: .2, blumen: .1, baum: .2 }],
};
/** einfache Teile für Roblox Studio: [Form, Ort, Größe, Farbe, Material] im eigenen Raum der Pflanze */
const HOLZ = '#5b4634', TEILE = {
  baum: c => [['z', [0, 5.5, 0], [1.7, 11, 1.7], HOLZ, 'Wood'], ['k', [0, 13.5, 0], [8, 8, 8], c, 'Grass'], ['k', [3.2, 11, 1], [6.5, 6.5, 6.5], c, 'Grass'], ['k', [-3, 11.2, -1.4], [6.5, 6.5, 6.5], c, 'Grass'], ['k', [0, 10.8, 3.2], [6, 6, 6], c, 'Grass']], birke: () => [['z', [0, 7.5, 0], [.9, 15, .9], '#d9d5c9', 'Wood'], ['k', [0, 9, 0], [5.5, 5.5, 5.5], '#86a83f', 'Grass'], ['k', [0, 13, 0], [4.4, 4.4, 4.4], '#94b44a', 'Grass']], tanne: c => [['z', [0, 3, 0], [1.4, 6, 1.4], HOLZ, 'Wood'], ...[[5, 10.5], [8.6, 8.4], [12, 6.4], [15.2, 4.6], [18.2, 2.8], [20.8, 1.3]].map(([y, d]) => ['z', [0, y, 0], [d, 3, d], c, 'Grass'])],
  palme: () => [['z', [0, 7.5, 0], [1.2, 15, 1.2], '#7d6a50', 'Wood'], ...[0, 45, 90, 135].map(w => ['b', [0, 14.8, 0], [15, .4, 2], '#5f8f36', 'Grass', w])], kahl: () => [['z', [0, 6, 0], [1.2, 12, 1.2], HOLZ, 'Wood']], busch: () => [['k', [0, 1.5, 0], [4.4, 4.4, 4.4], '#4f7a33', 'Grass']], kaktus: () => [['z', [0, 4.4, 0], [1.8, 8.8, 1.8], '#4f8146', 'Grass'], ['b', [1.4, 4.6, 0], [1.4, 1, 1], '#4f8146', 'Grass', 0], ['z', [1.9, 6, 0], [1, 3, 1], '#4f8146', 'Grass']], kuerbis: () => [['k', [0, .95, 0], [2.2, 2.2, 2.2], '#e07d18', 'SmoothPlastic']], fels: () => [['k', [0, 1.6, 0], [5.6, 5.6, 5.6], '#8b8882', 'Slate']], kristall: () => [['b', [0, 2.4, 0], [1.2, 5, 1.2], '#9fc4f5', 'Glass', 20]], stumpf: () => [['z', [0, 1.05, 0], [2.8, 2.1, 2.8], HOLZ, 'Wood']], stamm: () => [['q', [0, 1, 0], [11, 2, 2], HOLZ, 'Wood']],
};
TEILE.herbst = () => TEILE.baum('#d0682a'); TEILE.schneetanne = () => TEILE.tanne('#dfe7ec');
/** Pflanzen als einfache Teile, höchstens max Stück. Kleine Blumen und Gräser fehlen. Ergibt [[Name, [[Form, Ort, Drehung, Größe, Farbe, Material]]]] */
export function alsTeile(text, max = 500) { const r = []; for (const [art, L] of lies(text)) { const f = TEILE[art]; if (!f) continue; for (const p of L) { if (r.length >= max) return r; const q = drehung(p, ARTEN[art].kipp); r.push([ARTEN[art].n, f(art === 'baum' ? '#4f7d31' : '#2f5b36').map(([t, o, g, c, m, w = 0]) => { const h = w * Math.PI / 360, y = [0, Math.sin(h), 0, Math.cos(h)], qq = [q[3] * y[0] + q[0] * y[3] + q[1] * y[2] - q[2] * y[1], q[3] * y[1] - q[0] * y[2] + q[1] * y[3] + q[2] * y[0], q[3] * y[2] + q[0] * y[1] - q[1] * y[0] + q[2] * y[3], q[3] * y[3] - q[0] * y[0] - q[1] * y[1] - q[2] * y[2]]; return [t, dreh(q, o.map(v => v * p.s)).map((v, i) => v + [p.x, p.y, p.z][i]), qq, g.map(v => v * p.s), c, m]; })]); } } return r; }
