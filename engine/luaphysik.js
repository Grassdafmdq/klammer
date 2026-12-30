// Übersetzt zwischen dem Luau-Teil des Studios (studio.luau) und der Physik. Befehle kommen als Textzeilen, das spart teure Aufrufe.
import { ladePhysik } from './physik.js';
import { Physik } from './extra.js';
import { Gelaende, ERDE } from './gelaende.js';
import { weg as wegsuche } from './wegsuche.js';
export { ladePhysik };
const n4 = v => +v.toFixed(4), f3 = v => v.map(n4).join(' ');
const ZST = { boden: 1, luft: 2, klettert: 3, schwimmt: 4, sitzt: 5 };
export class LuaPhysik {
  constructor(welt) {
    this.p = new Physik({ g: welt.schwere, modelle: welt.modelle }); this.g = welt.gelaende ? Gelaende.lies(welt.gelaende) : null; this.bild = new Set(); this.ops = []; this.zst = new Map(); if (this.g) this.gelaende();
    const g = this; this.p.wasser = (x, y, z) => g.g ? g.g.tiefe(x, y, z) : 0;
  }
  gel() { return this.g ||= new Gelaende(); }
  gelaende() { for (const [nr, x, z] of this.g.holeNeu()) { const m = this.g.netz(x, z); this.p.gelaende(nr, m.v, m.i, this.g.reibung(x, z)); this.ops.push(['gl', nr, m]); } }
  /** alles, was das Bild seit dem letzten Mal wissen muss */
  frame() {
    const r = this.ops; this.ops = []; const p = this.p, a = new Float32Array(this.bild.size * 8); let i = 0; for (const id of this.bild) { const t = p.t.get(id); if (t) { a[i++] = id; a[i++] = t.p[0]; a[i++] = t.p[1]; a[i++] = t.p[2]; a[i++] = t.q[0]; a[i++] = t.q[1]; a[i++] = t.q[2]; a[i++] = t.q[3]; } } this.bild.clear(); if (i) r.push(['P', a.slice(0, i)]);
    if (p.geo.length) { for (const g of p.geo) r.push(['geo', ...g]); p.geo = []; } const w = p.weichBild(); if (w.length) r.push(['weich', w]); if (p.weichFort?.length) { r.push(['weichweg', p.weichFort]); p.weichFort = []; } return r;
  }
  mache(text) {
    const p = this.p; let aus = ''; for (const z of text.split('\n')) {
      if (!z) continue; const a = z.split('\t'), c = a[0], n = i => +a[i] || 0, v = i => [n(i), n(i + 1), n(i + 2)], q = i => [n(i), n(i + 1), n(i + 2), a[i + 3] === undefined ? 1 : n(i + 3)];
      switch (c) {
        case 'T': p.teil(n(1), n(2), v(3), q(6), v(10), n(13), n(14), n(15), n(16), n(17)); break; case 'C': p.setze(n(1), v(2), q(5)); this.bild.add(n(1)); break; case 'X': p.weg(n(1)); this.bild.delete(n(1)); break;
        case 'V': p.tempo(n(1), v(2)); break; case 'W': p.drehtempo(n(1), v(2)); break; case 'I': p.stoss(n(1), v(2), a.length > 5 ? v(5) : null); break; case 'J': p.drehstoss(n(1), v(2)); break;
        case 'S': p.schweiss(n(1), n(2), n(3)); break; case 's': p.trenne(n(1)); break; case 'G': p.gelenk(n(1), a[2], n(3), n(4), v(5), q(8), v(12), q(15), a[19] ? JSON.parse(a[19]) : {}); break; case 'g': p.gelenkWeg(n(1)); break; case 'H': p.gelenkWerte(n(1), JSON.parse(a[2])); break;
        case 'K': p.kraft(n(1), a[2], n(3), JSON.parse(a[4])); break; case 'k': p.kraftWeg(n(1)); break; case 'N': p.ohneKontakt(n(1), n(2), a[3] === '1'); break; case 'P': p.gruppe(n(1), n(2), a[3] === '1'); break; case 'Q': p.schwere(n(1)); break; case 'U': p.wind = v(1); break; case 'D': p.tiefe = n(1); break;
        case 'Z': p.glied(n(1), v(2)); break; case 'F': { const G = {}; for (const s of (a[8] || '').split(';')) { const [k, i] = s.split('='); if (i) G[k] = +i; } const f = p.figur(n(1), v(2), n(5), G, a[6], a[7] ? JSON.parse(a[7]) : {}); this.zst.delete(f.id); break; }
        case 'f': { const f = p.figuren.get(n(1)); if (f) { f.geh = [n(2), n(3)]; f.tempo = n(4); f.kraft = n(5); f.springen = a[6] === '1'; f.ducken = a[7] === '1'; f.dreh = a[8] !== '0'; f.halten = a[9] || null; f.anker = a[10] === '1'; if (a[11]) f.gier = +a[11]; } break; } case 'fw': p.figurWeg(n(1)); break;
        case 'A': { const f = p.figuren.get(n(1)); if (f) f.anim = a[2] ? { name: a[2], nr: n(3), schleife: a[4] === '1', tempo: n(5) || 1, t: 0, f: a[6] ? spur(JSON.parse(a[6])) : null, dauer: a[7] ? +a[7] : undefined, voll: a[8] === '1' } : null; break; }
        case 'h': p.haenge(n(1), n(2), v(3), q(6)); break; case 'z': p.figurSitz(n(1), n(2), n(2) ? v(3) : 0, n(2) ? q(6) : 0); break; case 'r': p.schlaff(n(1), a[2] === '1'); break; case 'B': p.auto(n(1), JSON.parse(a[2]), JSON.parse(a[3])); break; case 'b': p.steuere(n(1), n(2), n(3), n(4)); break; case 'bw': p.autoWeg(n(1)); break;
        case 'O': p.wasserraum(n(1), v(2), v(5), v(8)); break; case 'o': p.volumen.delete(n(1)); break; case 'Y': p.stoff(n(1), v(2), v(5), v(8), n(11), n(12), a[13], a[14] ? JSON.parse(a[14]) : {}); break; case 'y': p.weichWeg(n(1)); break; case 'M': p.wackel(n(1), n(2), v(3), v(6), JSON.parse(a[9] || '{}')); break;
        case 'L': { const g = this.gel(), m = /^\d+$/.test(a[2]) ? +a[2] : a[2], R = a[1] === 'K' ? null : [n(9), n(10), n(11), n(12), n(13), n(14), n(15), n(16), n(17)], f = R && ((w) => [R[0] * w[0] + R[3] * w[1] + R[6] * w[2], R[1] * w[0] + R[4] * w[1] + R[7] * w[2], R[2] * w[0] + R[5] * w[1] + R[8] * w[2]]); if (a[1] === 'K') g.kugel(v(3), n(6), m); else if (a[1] === 'B') g.block(v(3), v(6), m, f); else if (a[1] === 'Z') g.zylinder(v(3), n(6), n(7), m, f); else if (a[1] === 'W') g.keil(v(3), v(6), m, f); else if (a[1] === 'R') g.ersetze(v(3), v(6), +a[9], m); else if (a[1] === 'leer') { g.o.fill(0); g.w.fill(0); g.alle(); } else if (a[1] === 'E') g.erzeuge(a[2], n(3), n(4) || 1, a[5] !== '0'); this.gelneu = true; break; }
        case '>': { if (this.gelneu) { this.gelneu = false; this.gelaende(); } p.schritt(n(1) || 1 / 60); const r = []; for (const id of p.bewegt) { this.bild.add(id); const t = p.t.get(id); if (t) r.push(id + '\t' + n4(t.p[0]) + '\t' + n4(t.p[1]) + '\t' + n4(t.p[2]) + '\t' + t.q[0].toFixed(5) + '\t' + t.q[1].toFixed(5) + '\t' + t.q[2].toFixed(5) + '\t' + t.q[3].toFixed(5)); } p.bewegt.clear(); for (const f of p.figuren.values()) { const s = (ZST[f.zustand] || 0) + (f.zustand === 'luft' && f.vy < -1 ? 10 : 0) + ',' + f.boden; if (this.zst.get(f.id) !== s) { this.zst.set(f.id, s); p.ereignisse.push([5, f.id, s, 0]); } } for (const [id, au] of p.autos) if (au.c && Math.abs(au.v - (au.vz ?? 1e9)) > .3) { au.vz = au.v; p.ereignisse.push([6, id, n4(au.v), au.boden]); } aus = r.join('\n') + '\f' + p.holeEreignisse().map(e => e[0] === 1 ? e.slice(0, 3).concat(n4(e[3])).join('\t') : e.join('\t')).join('\n'); break; }
        // Fragen mit Antwort
        case '?r': case '?f': case '?d': { const ids = new Set((a[c === '?r' ? 8 : c === '?f' ? 16 : 13] || '').split(',').filter(Boolean).map(Number)), nur = a[c === '?r' ? 7 : c === '?f' ? 15 : 12] === '1', gr = a[c === '?r' ? 9 : c === '?f' ? 17 : 14], fi = (id, t) => ids.has(id) === nur && (!gr || (p.gruppen[+gr] >> t.gruppe & 1)); if (c === '?d') { aus = p.drin([n(1), v(2)], q(8), v(5), fi).join(','); break; } const h = c === '?r' ? p.strahl(v(1), v(4), fi) : p.formstrahl([n(1), v(2)], q(8), v(5), v(12), fi); if (!h) { aus = ''; break; } const id = p.gliedBei(h.id, h.p); aus = [id, f3(h.p), f3(h.n), n4(h.d), h.id === 0 ? this.g?.stoff(h.p[0] - h.n[0] * .6, h.p[1] - h.n[1] * .6, h.p[2] - h.n[2] * .6) || 'Grass' : ''].join(' '); break; }
        case '?v': aus = f3(p.tempoVon(n(1))); break; case '?m': aus = n4(p.gesamtmasse(n(1))) + ' ' + n4(p.masse(n(1))); break; case '?g': aus = f3(p.gelenkStand(n(1))); break; case '?t': aus = p.beruehrt(n(1)).join(','); break; case '?b': aus = p.verbundVon(n(1)).join(','); break;
        case '?e': aus = p.explosion(v(1), n(4), n(5), n(6)).map(e => e[0] + ' ' + n4(e[1])).join('\n'); break; case '?z': { const s = p.zerbrich(n(1), n(2), a[3].split(',').map(Number), a[4] !== '' ? v(4) : null, n(7)); aus = s.map(x => [x.id, x.form, f3(x.p), f3(x.q), f3(x.s)].join(' ')).join('\n'); break; }
        case '?w': { const r = wegsuche(p, v(1), v(4), { r: n(7) || 1, h: n(8) || 5, sprung: a[9] !== '0', ohne: new Set((a[10] || '').split(',').map(Number)) }); aus = (r.ok ? '1' : '0') + '\n' + r.punkte.map(x => x.map(n4).join(' ')).join('\n'); break; }
        case '?h': { const g = this.g; aus = g ? String(g.hoehe(n(1), n(3)) ?? '') + ' ' + g.stoff(n(1), n(2), n(3)) : ' Air'; break; }
      }
    } return aus;
  }
}
/** eigene Bewegung aus Schlüsselbildern: [[Zeit, {gelenk: [x, y, z]}], …] */
function spur(K) { K.sort((a, b) => a[0] - b[0]); const namen = [...new Set(K.flatMap(k => Object.keys(k[1])))]; return t => { const r = {}; for (const n of namen) { let a = null, b = null; for (const k of K) if (k[1][n] !== undefined) { if (k[0] <= t) a = k; else { b = k; break; } } if (!a) a = b; if (!b) b = a; const u = a === b ? 0 : (t - a[0]) / (b[0] - a[0]), w = u * u * (3 - 2 * u), x = a[1][n], y = b[1][n]; r[n] = Array.isArray(x) ? x.map((v, i) => v + (y[i] - v) * w) : x + (y - x) * w; } return r; }; }
