// Vorlage „Sperrzone“: ein Shooter aus der Ich-Perspektive. Alles ist mit Mitteln des Studios gebaut: Teile, zusammengelegte Modelle, Lampen, Wetter und C++-Klassen.
import { neu, neueId, teil, start, gruppe, ding, quat, qdreh, qmal, winkel } from './welt2.js';
import * as B from './bauten.js';
import { legeZusammen } from './schnitt.js';
import { ausVorlage } from './kn-vorlagen.js';
import { Beet, streue, imFeld } from './pflanzen.js';
import { klassen } from './demo-shooter-code.js';

const M = 4; // Studs je Meter
/** Sammelt Modelle und stellt sie auf. Orte in Metern, Drehung um die Hochachse in Grad */
export function werkstatt(P) {
  let nr = 1000, ordner = ''; const fertig = {};
  const W = {
    fertig,
    ordner(name) { const g = gruppe(name, { art: 'Folder' }); P.gruppen.push(g); ordner = g.id; return g; },
    /** Modell anlegen. koll: tri genau, huelle gewölbt, kasten einfach. halt: bleibt, auch wenn kein Teil es benutzt */
    modell(name, L, koll = 'tri', halt) { if (fertig[name]) return fertig[name]; const id = 'b' + nr, { M: F, g, c } = legeZusammen(L, name, id); P.formen.push(F); P.modelle.push({ nr, id: 'kn:' + id, n: name, g, c, koll, ...(halt ? { halt: 1 } : {}) }); nr++; return fertig[name] = { id: 'kn:' + id, g, c }; },
    /** ein Modell hinstellen */
    setz(name, [x, y, z], r = 0, o = {}) { const m = fertig[name]; if (!m) throw new Error('Modell fehlt: ' + name); const w = Array.isArray(r) ? r : [0, r, 0], c = qdreh(quat(w), m.c), t = teil({ form: 'modell', modell: m.id, name, p: [x * M + c[0], y * M + c[1], z * M + c[2]], g: [...m.g], r: w, farbe: '#ffffff', mat: 'Plastic', gruppe: ordner, ...o }); P.teile.push(t); return t; },
    /** ein einfaches Teil, Maße in Metern */
    block(name, [x, y, z], [b, h, t], o = {}) { const q = teil({ name, p: [x * M, y * M, z * M], g: [b * M, h * M, t * M], gruppe: ordner, ...o }); P.teile.push(q); return q; },
    punkt(name, [x, y, z], r = 0, o = {}) { const q = teil({ form: 'punkt', name, p: [x * M, y * M, z * M], r: [0, r, 0], fest: false, durch: 1, gruppe: ordner, ...o }); P.teile.push(q); return q; },
    ding(art, an, w, name) { const d = ding(art, an.id, w, name); P.dinge.push(d); return d; },
  }; return W;
}

// Container: Ort, Drehung, Etage, Farbe
const FARBEN = ['#9c3b2a', '#2f5f86', '#b9b4a6', '#c07a2c', '#3f6b52'], CONTAINER = [
  [-27.5, 22, 0, 0, 0], [-27.5, 15.6, 0, 0, 1], [-27.4, 18.8, 0, 1, 2], [-19.5, 22.6, 90, 0, 3], [-19.5, 19.9, 90, 0, 1], [-18.4, 22.5, 90, 1, 4], [-10.6, 22, 0, 0, 2],
  [-18.2, 9.6, 0, 0, 0], [-15.5, 9.6, 180, 0, 3], [-18.1, 10.4, 0, 1, 1], [-27.5, 4.2, 180, 0, 4], [-8.8, 5.2, 90, 0, 1], [-23.2, -4.4, 90, 0, 3], [-16.4, -4.4, 270, 0, 0], [-19.8, -4.5, 90, 1, 2],
  [10.6, 21.8, 90, 0, 1], [17.4, 21.8, 270, 0, 0], [14, 21.7, 90, 1, 3], [9.6, 13, 0, 0, 3], [9.6, 6.2, 180, 0, 2], [9.7, 9.6, 0, 1, 0], [19.4, 13.2, 90, 0, 4], [19.2, 10.5, 270, 0, 1],
  [27.5, 16, 0, 0, 2], [27.5, 9.4, 180, 0, 3], [27.4, 12.7, 0, 1, 1], [20.4, 1.2, 90, 0, 0], [12.4, -1.6, 62, 0, 4],
];
/** Lampe an einem Ort: unsichtbares Teil mit Scheinwerfer nach unten */
function strahler(W, name, p, w, o = {}) { const t = W.block(name, p, [.2, .1, .2], { durch: 1, fest: false, schatten: false, ...o }); W.ding('SpotLight', t, { Face: 'Bottom', Shadows: true, ...w }, 'Scheinwerfer'); return t; }

function gelaende(P, W) {
  W.ordner('Boden');
  W.block('Asphalt', [0, -1, 0], [64.4, 2, 64.4], { mat: 'Asphalt', farbe: '#5a5b5e', tags: 'Beton' });
  W.block('Waldboden', [0, -1.03, 0], [420, 2, 420], { mat: 'LeafyGrass', farbe: '#4a5236', tags: 'Erde' });
  // Weg aus Betonplatten vom Tor zur Halle
  let s = 5; const z = () => (s = s * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 9; i++) for (const x of [-2.02, 2.02]) { const h = 104 + Math.round(z() * 26), c = '#' + [h, h - 2, h - 8].map(v => v.toString(16).padStart(2, '0')).join(''); W.block('Betonplatte', [x + (z() - .5) * .02, .015 + z() * .012, 28 - i * 4.03], [3.98, .16, 3.98], { mat: 'Concrete', farbe: c, tags: 'Beton', fase: .12, r: [(z() - .5) * .35, 0, (z() - .5) * .35] }); }
  for (const [x, q, l, r] of [[-22.5, 13, 10, 0], [-22.5, 1, 6, 0], [14.4, 9, 12, 0], [23.6, 8, 14, 0], [0, -9, 14, 90], [12, -28, 7, 0]]) W.block('Markierung', [x, .004, q], [.12, .012, l], { mat: 'SmoothPlastic', farbe: '#b99a35', r: [0, r, 0], fest: false, schatten: false, x: [0, .75] });
}
function zaun(P, W) {
  W.ordner('Zaun'); const f = (x, z, r) => W.setz('Zaunfeld', [x, 0, z], r, { farbe: '#d9dcd8', tags: 'Metall' });
  for (let i = 0; i < 16; i++) { const q = -30 + i * 4; if (q < 8 || q > 16) f(q, -32, 0); f(q, 32, 180); f(32, q, 270); f(-32, q, 90); }
  for (const [n, x] of [['Torflügel links', 10], ['Torflügel rechts', 14]]) { const t = W.setz('Torfluegel', [x, 0, -32], 0, { name: n, tags: 'Metall' }); t.klasse = 'ATorfluegel'; t.werte = { Richtung: x < 12 ? 1 : -1 }; }
  for (const x of [7.8, 16.2]) W.setz('Torpfosten', [x, 0, -32], 0, { tags: 'Beton' });
}
function halle(P, W) {
  W.ordner('Halle'); const X = -10, Z = -19, wand = (i, p, r) => W.setz(['Hallenwand', 'Hallenwand mit Fenster', 'Hallenwand mit kaputtem Fenster'][i], p, r, { tags: 'Metall' });
  W.block('Hallenboden', [X, -.02, Z], [24, .12, 16], { mat: 'Concrete', farbe: '#706e69', tags: 'Beton', x: [0, .55] });
  [1, 2, 0, 0, 1, 2].forEach((a, i) => { const x = X - 10 + i * 4; if (i !== 2 && i !== 3) wand(a, [x, 0, Z + 8], 180); wand([2, 1, 0, 2, 1, 1][i], [x, 0, Z - 8], 0); }); [0, 2, 1, 0].forEach((a, i) => { const q = Z - 6 + i * 4; wand(a, [X - 12, 0, q], 90); if (i !== 2) wand([1, 0, 0, 2][i], [X + 12, 0, q], 270); });
  // Torstürze
  for (const [p, g] of [[[X, 5.4, Z + 8], [8, 2, .16]], [[X + 12, 5.4, Z + 2], [.16, 2, 4]]]) W.block('Torsturz', p, g, { mat: 'M:Trapezblech', farbe: '#8e9291', tags: 'Metall' }); W.block('Rolltor, halb offen', [X, 4.25, Z + 7.86], [7.9, .5, .3], { mat: 'Metal', farbe: '#53585a', tags: 'Metall', fase: .2 });
  // Stützen, Binder und Dach
  for (let i = 0; i < 7; i++) { const x = X - 12 + i * 4 + (i ? i === 6 ? -.3 : 0 : .3); for (const s of [-1, 1]) W.setz('Stahlstütze', [x, 0, Z + s * 7.62], 0, { tags: 'Metall' }); W.setz('Dachbinder', [x, 6.47, Z], 90, { tags: 'Metall', fest: false }); }
  for (let i = 0; i < 6; i++) for (const s of [-1, 1]) if (i !== 1 || s > 0) W.setz('Dachfeld', [X - 10 + i * 4, 7.5, Z + s * 4], [0, s * 90, 9.23], { tags: 'Metall' });
  for (const x of [X - 12, X + 12]) for (const s of [-1, 1]) W.block('Giebel', [x, 7.14, Z + s * 4], [.08, 1.32, 8.1], { form: 'rampe', mat: 'M:Trapezblech', farbe: '#8e9291', r: [0, s < 0 ? 0 : 180, 0], tags: 'Metall' });
  // Einrichtung
  for (const [x, q, r] of [[-19.6, -15.2, 0], [-16.5, -15.2, 0], [-12.6, -21.2, 180], [-9.5, -21.2, 0], [-6.4, -21.2, 180], [-13.6, -26, 0], [-10.5, -26, 180], [-7.4, -26, 0], [-4.3, -26, 0]]) W.setz('Schwerlastregal', [x, .04, q], r, { tags: 'Holz' });
  W.setz('Gabelstapler', [-3.6, .04, -15.2], 128, { tags: 'Metall' }); for (const [x, q, r, n] of [[-9.6, -14, 8, 2], [-20.4, -19.4, 0, 1], [-1.2, -22.6, -12, 2], [-14.6, -18, 30, 0]]) { W.setz('Palette', [x, .04, q], r, { tags: 'Holz' }); for (let i = 0; i < n; i++) W.setz('Holzkiste', [x + i * .04, .18 + i, q + i * .05], r + i * 7, { tags: 'Holz' }); }
  for (const [x, q, an] of [[-17, -19, 1], [-10, -17.4, 2], [-10, -23.6, 0], [-3.4, -19, 1]]) { W.setz('Hängelampe', [x, 5, q], 0, { fest: false, schatten: false }); if (an) { const t = strahler(W, 'Licht der Hängelampe', [x, 4.9, q], { Color: '#ffd9a2', Brightness: 7.5, Range: 50, Angle: 126 }); W.ding('PointLight', t, { Color: '#ffcf96', Brightness: an === 2 ? .5 : .9, Range: 46, Shadows: false }, 'Streulicht'); if (an === 2) { t.klasse = 'AFlackerlicht'; t.werte = { Ruhe: 2.4 }; } } }
}
function hof(P, W) {
  W.ordner('Container'); for (const [x, z, r, e, f] of CONTAINER) W.setz('Seecontainer', [x, e * 2.592, z], r + (e ? 1.4 : 0), { farbe: FARBEN[f], tags: 'Metall' });
  W.ordner('Deckung');
  for (const [x, z, r] of [[-3, 13, 90], [2.7, 4, 78], [-2.6, -5.4, 96], [6, -10, 20], [12, -22, 90], [15.6, -26.4, 52], [24.6, -6, 90], [1, 18.5, 104], [-13, 16.6, 88], [21.6, -10, 90], [9, -16, 12]]) W.setz('Betonsperre', [x, 0, z], r, { tags: 'Beton' });
  for (const [x, z, r, n] of [[-6.4, 14.2, 12, 2], [-7.6, 14.6, 40, 1], [5.6, 16, 5, 1], [6, 17.2, -14, 2], [-12.4, 0, 22, 1], [-11.2, .3, 3, 2], [14.4, 5, 18, 1], [14.7, 6.2, -4, 2], [23.4, 4.8, 30, 1], [4.8, -6.6, 12, 1], [-24.4, 9.6, 6, 1], [-22, 16.6, -9, 2], [26.6, -26.6, 15, 2], [25.4, -27, -8, 1], [17.6, -20.6, 8, 1], [22.4, 18.6, 21, 2]]) for (let i = 0; i < n; i++) W.setz('Holzkiste', [x + i * .05, i, z - i * .04], r + i * 9, { tags: 'Holz' });
  for (const [x, z, r] of [[-5, 9.6, 4], [16.2, 16.6, 31], [-25, -10, 90]]) for (let i = 0; i < 4; i++) W.setz('Palette', [x, i * .14, z], r + i * 3, { tags: 'Holz' });
  for (const [x, z, f] of [[-13.4, 5.6, 1], [-13, 6.3, 1], [12, 16.6, 2], [24.6, -1.6, 1], [25.3, -1.2, 4], [24.9, -.6, 1], [-4.9, -9.6, 2], [-24.2, 11.4, 4], [2.9, -13.2, 1], [3.5, -12.6, 1], [28.6, -22.4, 1]]) W.setz('Fass', [x, 0, z], x * 77 % 360, { farbe: FARBEN[f], tags: 'Metall' });
  for (const [x, z] of [[-10.8, 11.6], [24.4, 21.6], [-29.6, -9]]) for (let i = 0; i < 4; i++) W.setz('Reifen', [x + (i % 2) * .05, i * .235, z + (i % 3) * .04], i * 40, { tags: 'Erde' });
  W.ordner('Tanklager'); for (const [x, z, f] of [[16.4, -15, '#c9c6bb'], [20.6, -15, '#b7b9b6']]) W.setz('Tank', [x, 0, z], 0, { farbe: f, tags: 'Metall' }); for (const z of [-11.4, -17.8]) W.setz('Rohrleitung', [26.4, 0, z], 0, { tags: 'Metall' });
  W.ordner('Laternen'); for (const [x, z, r, k] of [[-5.4, 25.6, 250, 0], [6.2, 11, 90, 0], [-12.6, 13.6, 200, 1], [-21.4, -.6, 20, 0], [16.6, -6.4, 160, 0], [22.8, -28, 30, 0], [4.6, -15, 95, 2], [22.6, 6.6, 300, 0]]) { W.setz('Laterne', [x, 0, z], r, { tags: 'Metall' }); if (k === 1) continue; const l = qdreh(quat([0, r, 0]), [0, 0, -1.2]), t = strahler(W, 'Licht der Laterne', [x + l[0], 6.7, z + l[2]], { Color: '#ffb469', Brightness: 7, Range: 58, Angle: 116 }); if (k === 2) { t.klasse = 'AFlackerlicht'; t.werte = { Ruhe: 4 }; } }
}
/** Bäume rund um das Gelände, Unkraut am Zaun, Schornsteine in der Ferne */
function umgebung(P, W) {
  const eben = (x, z) => ({ y: Math.abs(x) < 128 && Math.abs(z) < 128 ? 0 : -.12, n: [0, 1, 0], stoff: 'Grass' }); let s = 11; const z = () => (s = s * 16807 % 2147483647) / 2147483647, beet = new Beet('');
  const ring = (a, b) => (A, r) => imFeld([-b, -b], [b, b], 1, 9000)(A, r).filter(([x, q]) => { const d = Math.max(Math.abs(x), Math.abs(q)); return d > a && d < b; });
  for (const [art, a, b, d, g] of [['tanne', 168, 460, .5, 2.3], ['tanne', 150, 210, .6, 1.8], ['kahl', 146, 300, .28, 2.2], ['birke', 146, 260, .22, 2.1], ['busch', 134, 190, .5, 1.3], ['hochgras', 132, 170, .55, 1.1], ['farn', 134, 170, .4, 1.2]]) streue(beet, (A, r) => ring(a, b)(A, r).filter(() => r() < d), eben, { arten: [art], gross: g, rand: z });
  // Unkraut am Zaun, an der Halle und zwischen den Containern
  const saum = (A, r) => { const L = []; for (let i = 0; i < 330; i++) { const q = (r() * 2 - 1) * 126, d = 126.4 - r() * r() * 9; L.push([[q, d], [q, -d], [d, q], [-d, q]][i % 4]); } for (let i = 0; i < 130; i++) L.push([-90 + r() * 100, i % 2 ? -42 + r() * 2 : -110 - r() * 3]); return L.filter(() => r() < Math.min(1, A.dicht / 14)); }; streue(beet, saum, eben, { arten: ['hochgras'], gross: .55, rand: z }); streue(beet, saum, eben, { arten: ['gras'], gross: .7, rand: z }); streue(beet, (A, r) => saum(A, r).slice(0, 26), eben, { arten: ['busch'], gross: .5, rand: z });
  P.pflanzen = beet.text();
  W.ordner('Ferne'); for (const [x, q, h] of [[-58, -118, 46], [-44, -126, 38]]) { W.block('Schornstein', [x, h / 2, q], [4.4, h, 4.4], { form: 'zylinder', mat: 'Concrete', farbe: '#7c7873', fest: false }); for (let i = 0; i < 3; i++) W.block('Ring', [x, h - 2 - i * 6, q], [4.5, 2.6, 4.5], { form: 'zylinder', mat: 'Concrete', farbe: '#8a3a30', fest: false }); const t = W.block('Warnlicht', [x, h + .5, q], [.8, .8, .8], { form: 'kugel', mat: 'Neon', farbe: '#ff3a22', fest: false }); W.ding('PointLight', t, { Color: '#ff3a22', Brightness: 2, Range: 40, Shadows: false }); }
  for (const [x, y, q, b, h, t] of [[70, 9, -120, 40, 18, 24], [104, 6, -96, 30, 12, 20], [48, 13, -132, 12, 26, 12]]) W.block('Fabrik', [x, y, q], [b, h, t], { mat: 'Concrete', farbe: '#5f5d5a', fest: false });
}

/** Störsender, Vorräte, rote Fässer, Gegner, Flecken und das Licht am Tor */
function auftrag(P, W) {
  W.ordner('Auftrag'); const mit = (t, klasse, werte) => { t.klasse = klasse; if (werte) t.werte = werte; return t; };
  for (const [n, x, z, r] of [['Störsender 1', -22.6, 3.4, 200], ['Störsender 2', -18.6, -23.8, 90], ['Störsender 3', 20.8, -24.4, 0]]) mit(W.setz('Störsender', [x, .04, z], r, { name: n, tags: 'Metall' }), 'AStoersender');
  for (const [x, z, r] of [[-2.2, 24.6, 14], [-24.6, 7.2, 80], [13.4, 18.4, 8], [-7.2, -24, 0], [25.4, -8.6, 96], [4, -24.6, 40]]) mit(W.setz('Munitionskiste', [x, .02, z], r, { tags: 'Metall' }), 'AVorrat', { Art: 0 });
  for (const [x, z, r] of [[-20.6, 1.6, 30], [-3.2, -25.4, 0], [14.2, -25.6, 20], [7.6, 16.6, 200]]) mit(W.setz('Verbandkasten', [x, .02, z], r, { tags: 'Metall' }), 'AVorrat', { Art: 1 });
  for (const [x, z] of [[6.4, 10.6], [-13.2, 7.2], [23.2, 14.8], [-4.2, -9.4], [17.8, -19.4], [23, -19.8], [10.4, -11.8], [-24.8, -1.2], [-12.4, -16.6], [6.6, -21]]) mit(W.setz('Explosivfass', [x, .02, z], x * 53 % 360, { tags: 'Metall' }), 'AExplosivfass');
  W.ordner('Gegner'); for (const [n, x, z, r] of [['Hof', -6.6, 8.6, 200], ['Hof', 6.4, 2.2, 190], ['Westlager', -23.4, 9.4, 150], ['Westlager', -22.4, -1.4, 90], ['Ostlager', 14.6, 9.4, 260], ['Ostlager', 23.6, 9.2, 180], ['Halle', -14.6, -14.4, 180], ['Halle', -15.6, -22.6, 90], ['Halle', -4.6, -23.6, 250], ['Tanklager', 13.4, -20.6, 200], ['Tanklager', 24, -24.8, 220]]) mit(W.setz('Wächter', [x, .06, z], r, { name: 'Wächter ' + n, fest: false }), 'AWaechter');
  // Flecken, Risse und alte Spuren
  W.ordner('Spuren'); const spur = (bild, [x, y, z], g, seite, d, o = {}) => { const flach = seite === 'Top'; const t = W.block('Spur', [x, y, z], flach ? [g, .02, g] : [g, g, .02], { deck: 0, fest: false, durch: 1, schatten: false, r: [0, d, 0] }); t.glanz = 0; t.deck = 0; W.ding('Decal', t, { Texture: bild, Face: seite, Color3: '#ffffff', Transparency: 0, ...o }); };
  const OEL = { Color3: '#15110d', Transparency: .3 }; for (const [b, x, z, g, d, o] of [['t_stain', 5.4, 8, 3.4, 20, OEL], ['t_stain', -8.6, 11, 2.6, 80, OEL], ['t_crack', -1.4, 9.6, 3.2, 40], ['t_scorch', 9, -13.6, 4.2, 10], ['t_crack', 14, -8, 3, 120], ['t_stain', -10.4, -20.4, 3, 0, OEL], ['t_stain', -5, -16.6, 2.2, 60, OEL], ['t_crack', -13, -21.6, 2.8, 200], ['t_scorch', -26, -12, 3.6, 30], ['t_stain', 22, 3.4, 3.4, 140, OEL]]) spur(b, [x, x > -22 && x < 2 && z < -11 && z > -27 ? .055 : .025, z], g, 'Top', d, o);
  // Tor: rotes Licht, bis der Weg frei ist
  W.ordner('Tor'); for (const x of [7.8, 16.2]) { const t = W.block('Torlicht', [x, 3.25, -31.7], [.26, .26, .26], { form: 'kugel', mat: 'Neon', farbe: '#ff3b26', fest: false, tags: 'Torlicht', x: [0, .4, 2.4] }); W.ding('PointLight', t, { Color: '#ff3b26', Brightness: 2.4, Range: 26, Shadows: false }); }
  for (const [n, x, z] of [['Verstärkung', 12, -37], ['Verstärkung', 10.2, -38.6], ['Verstärkung', 13.8, -38.4]]) W.punkt(n, [x, 1, z], 180, { tags: 'Verstaerkung' });
}
/** ganzer Wächter mit Gewehr in den Händen, als ein Modell für das Studio. Im Spiel bewegt die Klasse AWaechter jedes Glied einzeln */
function waechter() {
  const S = B.bau(), v = (a, b, s = 1) => a.map((q, i) => q + b[i] * s), minus = (a, b) => a.map((q, i) => q - b[i]), kreuz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], pkt = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], norm = a => { const l = Math.hypot(...a) || 1; return a.map(q => q / l); };
  /** Drehung, bei der „unten“ nach u zeigt und „vorn“ ungefähr nach f */
  const dreh = (u, f) => { const y = norm(u).map(q => -q), z = norm(minus(v([0, 0, 0], f, -1), y.map(q => q * -pkt(f, y)))), x = kreuz(y, z), t = x[0] + y[1] + z[2]; let q; if (t > 0) { const s = Math.sqrt(t + 1) * 2; q = [(y[2] - z[1]) / s, (z[0] - x[2]) / s, (x[1] - y[0]) / s, s / 4]; } else if (x[0] > y[1] && x[0] > z[2]) { const s = Math.sqrt(1 + x[0] - y[1] - z[2]) * 2; q = [s / 4, (y[0] + x[1]) / s, (z[0] + x[2]) / s, (y[2] - z[1]) / s]; } else if (y[1] > z[2]) { const s = Math.sqrt(1 + y[1] - x[0] - z[2]) * 2; q = [(y[0] + x[1]) / s, s / 4, (z[1] + y[2]) / s, (z[0] - x[2]) / s]; } else { const s = Math.sqrt(1 + z[2] - x[0] - y[1]) * 2; q = [(z[0] + x[2]) / s, (z[1] + y[2]) / s, s / 4, (x[1] - y[0]) / s]; } return winkel(q); };
  const zwei = (a, z, l1, l2, pol) => { let d = minus(z, a), l = Math.min(Math.hypot(...d), l1 + l2 - .3); const r = norm(d), k = (l1 * l1 - l2 * l2 + l * l) / (2 * l), h = Math.sqrt(Math.max(0, l1 * l1 - k * k)), p = norm(minus(pol, r.map(q => q * pkt(pol, r)))), m = v(v(a, r, k), p, h); return [m, minus(m, a), minus(v(a, r, l), m)]; };
  S.dazu(B.ROBOTER.Becken(), [0, 97, 0]); S.dazu(B.ROBOTER.Rumpf(), [0, 105, 0], [-3, 0, 0]); S.dazu(B.ROBOTER.Kopf(), [0, 158, -2.6], [-6, 8, 0]);
  for (const s of [-1, 1]) { const h = [s * 12.6, 96, 0], f = [s * 15, 11, s * 9 - 3], [k, a, b] = zwei(h, f, 44, 43, [s * .15, 0, -1]); S.dazu(B.ROBOTER.Oberschenkel(), h, dreh(a, [s * .15, 0, -1])); S.dazu(B.ROBOTER.Unterschenkel(), k, dreh(b, [s * .15, 0, -1])); S.dazu(B.ROBOTER.Fuss(), f, [0, s * -9, 0]); }
  const gr = [-16, 26, 0], gq = quat(gr), go = [15, 126, -24], g = B.gewehr(); for (const [L, p] of [[g, [0, 0, 0]], [B.visier(), [0, 0, 0]], [B.magazin(), [0, -5.4, -7.2]]]) S.dazu(L, v(go, qdreh(gq, p)), gr);
  for (const [s, p] of [[1, [0, -8, 6.6]], [-1, [0, -4.4, -27]]]) { const o = [s * 27.6, 147, -2.2], [e, a, b] = zwei(o, v(go, qdreh(gq, p)), 30, 33.5, [s * .7, -1, .35]); S.dazu(B.ROBOTER.Oberarm(), o, dreh(a, [0, .2, -1])); S.dazu(B.ROBOTER.Unterarm(), e, dreh(b, s > 0 ? [-.6, .3, -.5] : [.6, .6, -.4])); }
  return S.L;
}
/** alle Modelle */
function modelle(W) {
  const G = B.GELAENDE; W.modell('Seecontainer', G.Container(), 'kasten'); W.modell('Fass', G.Fass(), 'eine'); W.modell('Palette', G.Palette(), 'kasten'); W.modell('Holzkiste', G.Holzkiste(), 'kasten'); W.modell('Munitionskiste', G.Munitionskiste(), 'kasten'); W.modell('Verbandkasten', G.Verbandkasten(), 'kasten'); W.modell('Betonsperre', G.Betonsperre()); W.modell('Zaunfeld', G.Zaunfeld(), 'kasten'); W.modell('Laterne', G.Laterne()); W.modell('Rohrleitung', G.Rohre()); W.modell('Tank', G.Tank()); W.modell('Schwerlastregal', G.Regal()); W.modell('Störsender', G.Stoersender()); W.modell('Gabelstapler', G.Gabelstapler()); W.modell('Reifen', G.Reifen(), 'kasten');
  W.modell('Explosivfass', G.Explosivfass(), 'eine'); W.modell('Wächter', waechter(), 'kasten');
  // Nur der Code benutzt sie: Waffe, Hände und die Glieder der Wächter
  const nur = (n, L) => W.modell('SM_' + n, L, 'eine', 1); nur('Gewehr', B.gewehr()); nur('Visier', B.visier()); nur('Visierglas', B.visierglas()); nur('Magazin', B.magazin()); nur('StoersenderAus', G.Stoersender(1)); nur('HandRechts', B.handRechts()); nur('HandLinks', B.handLinks()); for (const n in B.ROBOTER) nur('Waechter' + n, B.ROBOTER[n]());
  W.modell('Hallenwand', G.Hallenwand(), 'kasten'); W.modell('Hallenwand mit Fenster', G.Hallenwand(1)); W.modell('Hallenwand mit kaputtem Fenster', G.Hallenwand(2)); W.modell('Stahlstütze', G.Saeule()); W.modell('Dachbinder', G.Binder(), 'kasten'); W.modell('Dachfeld', G.Dachfeld(), 'kasten'); W.modell('Hängelampe', G.Haengelampe(), 'kasten'); W.modell('Torfluegel', G.Torfluegel(), 'kasten'); W.modell('Torpfosten', G.Torpfosten(), 'kasten');
}

export function bau() {
  const P = neu('Sperrzone', [], { lang: 'cpp', zeit: 17.75, killz: -40, formen: [], mats: [ausVorlage('containerlack', 'Containerlack', 'mContainerlack', 'z'), ausVorlage('trapezblech', 'Trapezblech', 'mTrapezblech', 'z')] }), W = werkstatt(P);
  P.licht = { Brightness: 2.2, Ambient: '#3a3d47', OutdoorAmbient: '#868d9e', ExposureCompensation: .8, fx: { Atmosphere: { Density: .36, Haze: 2.2, Color: '#c9b7a6', Decay: '#6b6470' }, HeightFog: { Density: .26, Height: 26, Color: '#a9a7aa', Scattering: .6, Noise: .4 }, Weather: { Rain: .22, Wetness: .78, Wind: .3 }, Clouds: { Cover: .72, Density: .8, Color: '#d9d2cc' }, BloomEffect: { Intensity: .8, Size: 26, Threshold: 1.4 }, ColorCorrectionEffect: { Contrast: .14, Saturation: -.06, TintColor: '#fff4e6' } } };
  modelle(W); gelaende(P, W); zaun(P, W); halle(P, W); hof(P, W); umgebung(P, W); auftrag(P, W); const s = start([0, .3, 27 * M], 0); Object.assign(s, { durch: 1, schatten: false, fest: false }); P.teile.push(s); klassen(P, W);
  P.lua.push({ id: neueId('s'), an: '@SSS', art: 'script', name: 'Hinweis', code: '-- Das Spiel steckt in den C++-Klassen dieser Vorlage.\nprint("Diese Vorlage ist in C++ geschrieben. Stell oben von Luau auf C++ um, dann läuft das Spiel.")\n' }); return P;
}
