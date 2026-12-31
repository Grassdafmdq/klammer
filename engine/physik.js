// Physik für das Studio: Rapier plus alles, was Roblox und Unreal darüber hinaus kennen
// (verschweißte Teile, Gelenke, Kräfte, Figuren, Autos, Wasser, Explosionen, Zerbrechen, Stoff).
// Maße in Studs, y zeigt nach oben. Teile haben Nummern, die auch das Bild benutzt.
import R from '../vendor/rapier.js';
let bereit = null; export const ladePhysik = wasm => bereit ??= R.init(wasm);
export const F = { ANKER: 1, KOLL: 2, TOUCH: 4, FRAGE: 8, MASSELOS: 16, HART: 32, SCHNELL: 64 };
/** Ohne eines davon merkt niemand, dass das Teil da ist. Dann braucht es auch keine Form in der Physik */
const SPUERT = F.KOLL | F.TOUCH | F.FRAGE;
/** Eine einzige einfache Hülle aus den äußersten Punkten in 26 Richtungen, in Unreal heißt das 26DOP */
const dop = L => { const s = new Set(), P = []; for (const h of L) for (let i = 0; i < h.length; i += 3) P.push([h[i], h[i + 1], h[i + 2]]); for (let x = -1; x < 2; x++) for (let y = -1; y < 2; y++) for (let z = -1; z < 2; z++) if (x || y || z) { let b = null, w = -1e9; for (const p of P) { const v = p[0] * x + p[1] * y + p[2] * z; if (v > w) { w = v; b = p; } } if (b) s.add(b); } return new Float32Array([...s].flat()); };
// kleine Rechenhilfen: Vektoren und Quaternionen als Felder
export const qmal = (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
export const qdreh = (q, v) => { const [x, y, z, w] = q, tx = 2 * (y * v[2] - z * v[1]), ty = 2 * (z * v[0] - x * v[2]), tz = 2 * (x * v[1] - y * v[0]); return [v[0] + w * tx + y * tz - z * ty, v[1] + w * ty + z * tx - x * tz, v[2] + w * tz + x * ty - y * tx]; };
export const qinv = q => [-q[0], -q[1], -q[2], q[3]];
export const qachse = (a, w) => { const l = Math.hypot(...a) || 1, s = Math.sin(w / 2) / l; return [a[0] * s, a[1] * s, a[2] * s, Math.cos(w / 2)]; };
const qnorm = q => { const l = Math.hypot(...q); return l > 1e-9 ? q.map(v => v / l) : [0, 0, 0, 1]; };
/** Drehung, die a auf b legt */
export const qvon = (a, b) => { const c = kreuz(a, b), d = punkt(a, b); if (d < -.99999) { const h = Math.abs(a[0]) < .9 ? [1, 0, 0] : [0, 1, 0]; return qachse(kreuz(a, h), Math.PI); } return qnorm([...c, 1 + d]); };
const plus = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]], minus = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], mal = (a, k) => [a[0] * k, a[1] * k, a[2] * k], punkt = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], kreuz = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], lang = a => Math.hypot(a[0], a[1], a[2]), eins = a => { const l = lang(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const V = a => ({ x: a[0], y: a[1], z: a[2] }), Q = a => ({ x: a[0], y: a[1], z: a[2], w: a[3] }), A = v => [v.x, v.y, v.z], AQ = q => [q.x, q.y, q.z, q.w], klemm = (v, a, b) => v < a ? a : v > b ? b : v;
const gl = (a, b, e) => { for (let i = 0; i < a.length; i++) if (Math.abs(a[i] - b[i]) > e) return false; return true; };
// Ecken der eckigen Formen, Kantenlänge 1
export const ECKEN = {
  6: [-.5, -.5, -.5, .5, -.5, -.5, .5, -.5, .5, -.5, -.5, .5, -.5, .5, .5, .5, .5, .5],
  10: [-.5, -.5, -.5, .5, -.5, -.5, .5, -.5, .5, -.5, -.5, .5, .5, .5, -.5],
};
const VOLUMEN = { 0: 1, 1: Math.PI / 6, 2: Math.PI / 4, 4: Math.PI / 12, 5: .65, 6: .5, 10: 1 / 3, 11: .35, 12: Math.PI / 4, 13: .3 };
export class Physik {
  /** o: {g, modelle: {nr: {huellen: [Float32Array], tri: {v, i}}}} */
  constructor(o = {}) {
    this.g = o.g ?? 196.2; this.w = new R.World({ x: 0, y: -this.g, z: 0 }); this.w.lengthUnit = 3; this.w.timestep = 1 / 60; this.w.numSolverIterations = 6; this.w.integrationParameters.contact_natural_frequency = 70; this.q = new R.EventQueue(true);
    this.t = new Map(); this.koerper = new Set(); this.neu = new Set(); this.griff = new Map(); this.naht = new Map(); this.gelenke = new Map(); this.gneu = new Set(); this.kraefte = new Map(); this.figuren = new Map(); this.autos = new Map(); this.weich = new Map(); this.volumen = new Map();
    this.modelle = o.modelle || {}; this.bewegt = new Set(); this.ereignisse = []; this.kontakt = new Map(); this.wechsel = new Map(); this.frisch = false; this.gruppen = [0xffff]; for (let i = 1; i < 16; i++) this.gruppen[i] = 0xffff; this.ohne = new Map(); this.zeit = 0; this.wasser = null; this.gel = new Map(); this.tiefe = o.tiefe ?? -500; this.gefallen = []; this.geo = []; this.freieNr = 5000000; this.weltnr = 0; this.wind = [0, 0, 0]; this.anhang = new Map();
    this.haken = { filterContactPair: (a, b) => { const x = this.griff.get(a), y = this.griff.get(b); return x && y && this.ohne.get(x.id)?.has(y.id) ? null : R.SolverFlags.COMPUTE_IMPULSE; }, filterIntersectionPair: () => true };
  }
  schwere(g) { this.g = g; this.w.gravity = { x: 0, y: -g, z: 0 }; for (const k of this.koerper) if (k.b.isDynamic()) k.b.wakeUp(); }
  // Teile ------------------------------------------------------------------------
  /** Teil anlegen oder ändern. form: Nummer der Form, ab 1000 ein Modell */
  teil(id, form, p, q, s, fl, dichte = .7, reib = .3, prall = .5, gruppe = 0) {
    let t = this.t.get(id); q = qnorm(q);
    if (!t) { t = { id, form, p, q, s, fl, dichte, reib, prall, gruppe, k: null, c: [], v: null }; this.t.set(id, t); this.neu.add(id); this.frisch = true; if (fl & F.KOLL) this.weltnr++; return t; }
    const umbau = t.form !== form || !gl(t.s, s, 1e-5) || ((t.fl ^ fl) & (F.ANKER | F.MASSELOS | F.KOLL | F.SCHNELL)) || !(t.fl & SPUERT) !== !(fl & SPUERT) || t.dichte !== dichte; const feld = t.reib !== reib || t.prall !== prall || t.gruppe !== gruppe || t.fl !== fl;
    t.form = form; t.s = s; t.fl = fl; t.dichte = dichte; t.reib = reib; t.prall = prall; t.gruppe = gruppe; if (umbau) { this.neu.add(id); this.weltnr++; } else if (feld) for (const c of t.c) this.anstrich(t, c); if (!gl(t.p, p, 1e-6) || !gl(t.q, q, 1e-6)) this.setze(id, p, q); return t;
  }
  /** nur Lage ändern */
  setze(id, p, q) {
    const t = this.t.get(id); if (!t) return; q = q ? qnorm(q) : t.q; const alt = t.p; t.p = p; t.q = q; this.bewegt.add(id); const f = this.figuren.get(id); if (f) { const dreh = gl(p, alt, .003); if (!dreh) { f.b.setTranslation(V(p), true); this.frisch = true; if (!f.sprung0) f.b.setLinvel({ x: 0, y: 0, z: 0 }, true); } f.gier = Math.atan2(2 * (q[3] * q[1] + q[0] * q[2]), 1 - 2 * (q[1] * q[1] + q[0] * q[0])); if (!dreh) f.boden = 0; return; }
    if (t.fl & F.KOLL) this.weltnr++; if (this.neu.has(id) || !t.k) return; const k = t.k; if (k.teile.length > 1) { (k.verschoben ||= new Set()).add(id); this.vers = true; return; }
    const b = k.b, np = minus(p, qdreh(q, t.op)), nq = qmal(q, qinv(t.oq)); if (k.fest) { if (Math.hypot(p[0] - alt[0], p[1] - alt[1], p[2] - alt[2]) < 6 && this.zeit > 0) { if (!k.kin) { k.kin = true; b.setBodyType(R.RigidBodyType.KinematicPositionBased, true); } k.ziel = [np, nq]; k.neulich = 2; (this.kinetisch ??= new Set()).add(k); if (t.c.length) this.klein = true; return; } k.ziel = k.vorher = null; }
    b.setTranslation(V(np), true); b.setRotation(Q(nq), true); this.frisch = true;
  }
  weg(id) {
    const t = this.t.get(id); if (!t) return; if (t.fl & F.KOLL) this.weltnr++; this.t.delete(id); this.neu.delete(id); this.bewegt.delete(id); this.kontaktWeg(id); this.figurWeg(id); const n = this.naht.get(id); if (n) { for (const [, a] of n) { this.naht.get(a)?.forEach((v, k) => v === id && this.naht.get(a).delete(k)); if (this.t.has(a)) this.neu.add(a); } this.naht.delete(id); }
    for (const [j, g] of this.gelenke) if (g.a === id || g.b === id) this.gelenkWeg(j); this.ohne.delete(id); if (t.k) { const k = t.k; k.teile = k.teile.filter(x => x !== t); if (!k.teile.length) this.koerperWeg(k); else { for (const c of t.c) { this.griff.delete(c.handle); this.w.removeCollider(c, true); } t.c = []; if (k.teile.length) for (const x of k.teile) this.neu.add(x.id); } }
  }
  kontaktWeg(id) { for (const [k, v] of this.kontakt) if (v.a === id || v.b === id) { const w = this.wechsel.get(k); this.kontakt.delete(k); this.wechsel.delete(k); if (!w || w.war) this.ereignisse.push([0, v.a, v.b, 0]); } }
  koerperWeg(k) { for (const t of k.teile) { for (const c of t.c) this.griff.delete(c.handle); t.c = []; t.k = null; } for (const [, g] of this.gelenke) if (g.j && (g.ka === k || g.kb === k)) { g.j = null; this.gneu.add(g); } this.autos.forEach((a, id) => { if (a.k === k) { this.w.removeVehicleController(a.c); a.c = null; a.neu = true; } }); this.koerper.delete(k); this.kinetisch?.delete(k); this.w.removeRigidBody(k.b); }
  form(t, umr = 0) {
    const [x, y, z] = t.s.map(v => Math.max(.02, Math.abs(v))), D = R.ColliderDesc; let d = null;
    switch (t.form) { case 1: d = D.ball(Math.min(x, y, z) / 2); break; case 2: d = D.cylinder(y / 2, Math.min(x, z) / 2); break; case 12: d = D.cylinder(x / 2, Math.min(y, z) / 2).setRotation(Q(qachse([0, 0, 1], Math.PI / 2))); break; case 3: d = D.cuboid(x / 2, .05, z / 2); break; case 4: d = D.cone(y / 2, Math.min(x, z) / 2); break; case 5: d = D.capsule(Math.max(.01, y / 2 - Math.min(x, z) / 2), Math.min(x, z) / 2); break; case 6: case 10: { const e = ECKEN[t.form]; d = D.convexHull(new Float32Array(e.map((v, i) => v * [x, y, z][i % 3]))); break; }
      default: if (t.form >= 1000) { const m = this.modelle[t.form]; if (m) { if (m.art === 'eine' && !m.eine) m.eine = dop(m.huellen || []); const sk = f => { const r = new Float32Array(f.length); for (let i = 0; i < f.length; i += 3) { r[i] = f[i] * x; r[i + 1] = f[i + 1] * y; r[i + 2] = f[i + 2] * z; } return r; }; if (m.tri && (t.fl & F.ANKER) && !(t.fl & F.HART) && m.art !== 'kasten' && m.art !== 'eine') return [D.trimesh(sk(m.tri.v), new Uint32Array(m.tri.i), R.TriMeshFlags.FIX_INTERNAL_EDGES)]; if (m.eine?.length > 11 && m.art === 'eine') { const e = D.convexHull(sk(m.eine)); if (e) return [e]; } if (m.huellen?.length && m.art !== 'kasten') { const r = m.huellen.map(h => D.convexHull(sk(h))).filter(Boolean); if (r.length) return r; } } } d ??= D.cuboid(x / 2, y / 2, z / 2); } return [d || D.cuboid(x / 2, y / 2, z / 2)];
  }
  volumenVon(t) { const [x, y, z] = t.s; if (t.form >= 1000) return x * y * z * (this.modelle[t.form]?.fuell ?? .6); if (t.form === 1) return (Math.min(x, y, z) ** 3) * VOLUMEN[1]; return x * y * z * (VOLUMEN[t.form] ?? 1); }
  masse(id) { const t = this.t.get(id); return t ? t.fl & F.MASSELOS ? 0 : this.volumenVon(t) * t.dichte : 0; }
  anstrich(t, c) { c.setFriction(t.reib); c.setRestitution(t.form === 1 ? t.prall : t.prall * .3); c.setSensor(!(t.fl & F.KOLL)); c.setActiveEvents(t.fl & F.TOUCH ? R.ActiveEvents.COLLISION_EVENTS : 0); if (t.m) { const g = 1 << t.m.typ; c.setCollisionGroups((g << 16 | t.m.koll) >>> 0); c.setSolverGroups((g << 16 | t.m.loes) >>> 0); } else c.setCollisionGroups(((1 << t.gruppe) << 16 | this.gruppen[t.gruppe]) >>> 0); c.setActiveHooks(this.ohne.has(t.id) ? R.ActiveHooks.FILTER_CONTACT_PAIRS : 0); }
  /** Kanäle wie in Unreal: eigener Typ, mit wem es Berührungen gibt, wer blockt und welche Strahlen treffen */
  maske(id, typ, koll, loes, sicht) { const t = this.t.get(id); if (!t) return; const m = t.m; if (m && m.typ === typ && m.koll === koll && m.loes === loes && m.sicht === sicht) return; t.m = { typ, koll, loes, sicht }; const g = 1 << typ; if (t.figur) t.c.forEach(c => { c.setCollisionGroups((g << 16 | koll) >>> 0); c.setSolverGroups((g << 16 | loes) >>> 0); }); else for (const c of t.c) this.anstrich(t, c); }
  /** Dämpfung, Anteil der Schwerkraft und gesperrte Achsen */
  daempfe(id, o) { const t = this.t.get(id); if (!t) return; t.d = o; if (t.k && !this.neu.has(id)) this.daempfAn(t.k.b, o); }
  daempfAn(b, o) { if (!b.isDynamic()) return; b.setLinearDamping(o.ld ?? .01); b.setAngularDamping(Math.max(.02, o.ad ?? .05)); b.setGravityScale(o.gs ?? 1, true); if (o.t) b.setEnabledTranslations(!!o.t[0], !!o.t[1], !!o.t[2], true); if (o.r) b.setEnabledRotations(!!o.r[0], !!o.r[1], !!o.r[2], true); }
  /** Druckwelle für alles, was kein eigenes Teil mehr ist: Bruchstücke und schlaffe Glieder */
  druckwelle(p, r, stoss) { this.ordne(); for (const t of this.t.values()) { if (!(t.stueck || t.lose === false) || !t.k?.b.isDynamic()) continue; const d = minus(t.p, p), l = lang(d); if (l > r) continue; const b = t.k.b; b.applyImpulse(V(mal(eins(plus(d, [0, .3, 0])), Math.min(b.mass() * 90, stoss * (1 - l / r) * Math.min(1, b.mass() / 3)))), true); } }
  /** Kollisionsgruppen a und b treffen sich (oder nicht) */
  gruppe(a, b, an) { const s = (x, y) => { if (an) this.gruppen[x] |= 1 << y; else this.gruppen[x] &= ~(1 << y); }; s(a, b); s(b, a); for (const t of this.t.values()) if (t.gruppe === a || t.gruppe === b) for (const c of t.c) this.anstrich(t, c); }
  ohneKontakt(a, b, an = true) { for (const [x, y] of [[a, b], [b, a]]) { let s = this.ohne.get(x); if (an) { if (!s) this.ohne.set(x, s = new Set()); s.add(y); } else s?.delete(y); const t = this.t.get(x); if (t) for (const c of t.c) this.anstrich(t, c); } }
  // Verschweißen --------------------------------------------------------------------
  schweiss(j, a, b) { for (const [x, y] of [[a, b], [b, a]]) { if (!this.naht.has(x)) this.naht.set(x, new Map()); this.naht.get(x).set(j, y); if (this.t.has(x)) this.neu.add(x); } }
  trenne(j) { let r = false; for (const [x, n] of this.naht) if (n.delete(j)) { r = true; if (this.t.has(x)) this.neu.add(x); } return r; }
  verbund(id) { const r = new Set([id]), s = [id]; while (s.length) for (const [, y] of this.naht.get(s.pop()) || []) if (!r.has(y) && this.t.has(y)) { r.add(y); s.push(y); } return r; }
  /** Körper für alle neuen oder geänderten Teile bauen */
  ordne() {
    if (this.vers) { this.vers = false; for (const k of this.koerper) if (k.verschoben) { const t0 = k.teile[0]; if (k.verschoben.has(t0.id) || k.fest) { const bq = qmal(t0.q, qinv(t0.oq)), bp = minus(t0.p, qdreh(bq, t0.op)); if (k.teile.every(t => gl(t.p, plus(bp, qdreh(bq, t.op)), .002) && Math.abs(Math.abs(t.q[0] * qmal(bq, t.oq)[0] + t.q[1] * qmal(bq, t.oq)[1] + t.q[2] * qmal(bq, t.oq)[2] + t.q[3] * qmal(bq, t.oq)[3]) - 1) < 1e-4)) { if (k.fest && this.zeit > 0) { if (!k.kin) { k.kin = true; k.b.setBodyType(R.RigidBodyType.KinematicPositionBased, true); } k.ziel = [bp, bq]; k.neulich = 2; (this.kinetisch ??= new Set()).add(k); } else { k.b.setTranslation(V(bp), true); k.b.setRotation(Q(bq), true); } k.verschoben = null; this.frisch = true; continue; } } for (const id of k.verschoben) this.neu.add(id); k.verschoben = null; } }
    if (this.neu.size) {
      const fertig = new Set(), alt = new Map();
      for (const id of this.neu) { if (fertig.has(id) || this.figuren.has(id)) continue; const g = [...this.verbund(id)].filter(i => !this.figuren.has(i)); for (const i of g) fertig.add(i); const ts = g.map(i => this.t.get(i)); for (const t of ts) if (t.k) { const b = t.k.b; if (b.isDynamic()) { const v = b.velocityAtPoint(V(t.p)); alt.set(t.id, [A(v), A(b.angvel())]); } } for (const t of ts) if (t.k) { for (const x of t.k.teile) if (!fertig.has(x.id)) { this.neu.add(x.id); } this.koerperWeg(t.k); } this.baue(ts, alt); }
      this.neu.clear(); this.frisch = true;
    }
    if (this.gneu.size) { for (const g of this.gneu) this.gelenkBauen(g); this.gneu.clear(); } for (const a of this.autos.values()) if (a.neu) this.autoBauen(a);
  }
  baue(ts, alt) {
    ts.sort((a, b) => (b.haupt ? 1 : 0) - (a.haupt ? 1 : 0) || (b.fl & F.ANKER) - (a.fl & F.ANKER) || this.volumenVon(b) * b.dichte - this.volumenVon(a) * a.dichte); const w = ts[0], fest = ts.some(t => t.fl & F.ANKER); const d = (fest ? R.RigidBodyDesc.fixed() : R.RigidBodyDesc.dynamic()).setTranslation(...w.p).setRotation(Q(w.q)); if (!fest) { d.setCanSleep(true).setAngularDamping(.05).setLinearDamping(.01); if (ts.some(t => t.fl & F.SCHNELL)) d.setCcdEnabled(true); }
    const b = this.w.createRigidBody(d), k = { b, teile: ts, fest, kin: false }; this.koerper.add(k); const qi = qinv(w.q); const leicht = ts.every(t => t.fl & F.MASSELOS);
    for (const t of ts) { t.k = k; t.op = qdreh(qi, minus(t.p, w.p)); t.oq = qmal(qi, t.q); t.c = []; const fs = t.fl & SPUERT ? this.form(t) : fest ? [] : [R.ColliderDesc.cuboid(...t.s.map(v => Math.max(.02, Math.abs(v)) / 2))]; for (const c of fs) { const lp = c.translation, lr = c.rotation, rp = qdreh(t.oq, A(lp)), rq = qmal(t.oq, AQ(lr)); c.setTranslation(t.op[0] + rp[0], t.op[1] + rp[1], t.op[2] + rp[2]).setRotation(Q(rq)).setDensity(t.fl & F.MASSELOS && !leicht ? 0 : Math.max(.0001, t.dichte)).setActiveCollisionTypes(R.ActiveCollisionTypes.DEFAULT | R.ActiveCollisionTypes.KINEMATIC_FIXED | R.ActiveCollisionTypes.KINEMATIC_KINEMATIC); const o = this.w.createCollider(c, b); this.anstrich(t, o); t.c.push(o); this.griff.set(o.handle, t); } }
    if (!fest) { const v = alt.get(w.id) || ts.map(t => alt.get(t.id)).find(Boolean); if (v) { b.setLinvel(V(v[0]), true); b.setAngvel(V(v[1]), true); } if (w.v) { b.setLinvel(V(w.v), true); w.v = null; } if (w.wv) { b.setAngvel(V(w.wv), true); w.wv = null; } for (const t of ts) if (t.d) { this.daempfAn(b, t.d); break; } } else for (const t of ts) if (t.band) this.bandan(t);
  }
  /** Teil folgt einem Glied, zum Beispiel ein Schwert der Hand */
  haenge(id, an, p, q) { if (an) this.anhang.set(id, { an, p, q: qnorm(q) }); else this.anhang.delete(id); }
  /** Was in der Hand liegt, trifft die einzelnen Glieder anderer Figuren und nicht nur deren Kapsel */
  handTreffer() {
    for (const [id, a] of this.anhang) { const t = this.t.get(id); if (!t || !(t.fl & F.TOUCH)) continue; const T = a.trifft ||= new Map(), eigen = this.t.get(a.an), l = Math.max(...t.s) / 2, k = t.s.indexOf(Math.max(...t.s)), dick = Math.min(...t.s) / 2, n = klemm(Math.ceil(l * 2 / .6), 1, 12); for (const f of this.figuren.values()) { let hit = 0; if (!Object.values(f.glieder).includes(a.an) && eigen !== this.t.get(f.id) && lang(minus(A(f.b.translation()), t.p)) < l + 4 * f.gr) { const G = Object.values(f.glieder).length ? Object.values(f.glieder) : [f.id]; for (let i = 0; i <= n && !hit; i++) { const v = [0, 0, 0]; v[k] = -l + 2 * l * i / n; const p = plus(t.p, qdreh(t.q, v)); for (const g of G) { const x = this.t.get(g); if (!x) continue; const q = qdreh(qinv(x.q), minus(p, x.p)); if (Math.abs(q[0]) < x.s[0] / 2 + dick && Math.abs(q[1]) < x.s[1] / 2 + dick && Math.abs(q[2]) < x.s[2] / 2 + dick) { hit = g; break; } } } } const alt = T.get(f.id); if (hit && !alt) { T.set(f.id, hit); this.ereignisse.push([1, id, hit, 0]); } else if (!hit && alt) { T.delete(f.id); this.ereignisse.push([0, id, alt, 0]); } } }
  }
  /** Servos fahren mit fester Geschwindigkeit zum Ziel und halten dort */
  servos() { for (const g of this.gelenke.values()) { const o = g.o; if (!g.j || !o) continue; const eins = (stand, ziel, vmax, a, m) => { let e = ziel - stand; if (a === 3 && !o.grenzen) { while (e > Math.PI) e -= 2 * Math.PI; while (e < -Math.PI) e += 2 * Math.PI; } const v = klemm(e * 18, -vmax, vmax); if (Math.abs(v - (g['v' + a] ?? 1e9)) > .002) { g['v' + a] = v; const w = g.j.rawSet, h = g.j.handle; w.jointConfigureMotorModel(h, a, R.MotorModel.AccelerationBased); w.jointSetMotorMaxForce(h, a, m === undefined || m === Infinity ? 1e12 : m); w.jointConfigureMotorVelocity(h, a, v, 1500); if (Math.abs(e) > .01) { g.ba.isDynamic() && g.ba.wakeUp(); g.bb.isDynamic() && g.bb.wakeUp(); } } }; const s1 = o.motor === 'servo' && o.vmax !== undefined, s2 = o.schub === 'servo' && o.schubvmax !== undefined; if (!s1 && !s2) continue; const st = this.gelenkStand(g.id); if (s1) eins(g.art === 'schiene' ? st[1] : st[0], o.ziel || 0, o.vmax, g.art === 'schiene' ? 0 : 3, o.kraft); if (s2) eins(st[1], o.schubziel || 0, o.schubvmax, 0, o.schubkraft); } }
  // Geschwindigkeit und Kräfte --------------------------------------------------------
  koerperVon(id) { if (this.neu.size || this.vers) this.ordne(); return this.figuren.get(id)?.b || this.t.get(id)?.k?.b || null; }
  bandan(t) { const k = t.k; if (!k || !k.fest) return; const v = t.band; if (v && lang(v) > 1e-4) { k.band = v; k.kin = true; k.b.setBodyType(R.RigidBodyType.KinematicVelocityBased, true); (this.kinetisch ??= new Set()).add(k); } else if (k.band) { k.band = null; k.b.setBodyType(R.RigidBodyType.Fixed, true); k.kin = false; this.kinetisch?.delete(k); } }
  tempo(id, v) { const t = this.t.get(id), f = this.figuren.get(id); if (f) { f.b.setLinvel(V(v), true); if (v[1] > 5) f.luft = .15; return; } if (!t) return; if (t.fl & F.ANKER) { t.band = v; if (t.k) this.bandan(t); return; } if (!t.k || this.neu.has(id)) { t.v = v; this.neu.add(id); return; } t.k.b.setLinvel(V(v), true); }
  drehtempo(id, v) { const t = this.t.get(id); if (!t || t.fl & F.ANKER) return; if (!t.k || this.neu.has(id)) { t.wv = v; this.neu.add(id); return; } t.k.b.setAngvel(V(v), true); }
  tempoVon(id) { const t = this.t.get(id); if (t?.fl & F.ANKER) return [...(t.band || [0, 0, 0]), 0, 0, 0]; const b = this.koerperVon(id); return b ? [...A(b.linvel()), ...A(b.angvel())] : [...(t?.v || [0, 0, 0]), 0, 0, 0]; }
  stoss(id, v, wo) { const b = this.koerperVon(id); if (!b || !b.isDynamic()) return; if (wo) b.applyImpulseAtPoint(V(v), V(wo), true); else b.applyImpulse(V(v), true); const f = this.figuren.get(id); if (f && v[1] / b.mass() > 5) f.luft = .15; }
  drehstoss(id, v) { const b = this.koerperVon(id); if (b?.isDynamic()) b.applyTorqueImpulse(V(v), true); }
  gesamtmasse(id) { const b = this.koerperVon(id), t = this.t.get(id); if (b && b.isDynamic()) return b.mass(); return t?.k ? t.k.teile.reduce((s, x) => s + this.volumenVon(x) * x.dichte, 0) : this.masse(id); }
  verbundVon(id) { this.ordne(); return this.t.get(id)?.k?.teile.map(t => t.id) || [id]; }
  /** Drehimpuls für eine gewünschte Änderung der Drehgeschwindigkeit */
  drehWirkung(b, dw) { const m = b.effectiveAngularInertia(); return [m.m11 * dw[0] + m.m12 * dw[1] + m.m13 * dw[2], m.m12 * dw[0] + m.m22 * dw[1] + m.m23 * dw[2], m.m13 * dw[0] + m.m23 * dw[1] + m.m33 * dw[2]]; }
  // Gelenke -------------------------------------------------------------------------
  /** art: kugel, scharnier, schiene, seil, feder, stab, achse, ebene, fest. a und b sind Teile (b = 0: die Welt). pa, pb Punkte im Teil, qa, qb Drehungen (x ist die Achse) */
  gelenk(j, art, a, b, pa, qa, pb, qb, o = {}) { const alt = this.gelenke.get(j); if (alt) this.gelenkWeg(j, true); if (art === 'fest' && a && b) { this.gelenke.set(j, { id: j, art, a, b }); this.schweiss(j, a, b); return; } const g = { id: j, art, a, b, pa, qa: qnorm(qa), pb, qb: qnorm(qb), o }; this.gelenke.set(j, g); this.gneu.add(g); }
  gelenkWeg(j) { const g = this.gelenke.get(j); if (!g) return; this.gelenke.delete(j); this.gneu.delete(g); if (g.art === 'fest') this.trenne(j); if (g.j) { this.w.removeImpulseJoint(g.j, true); g.j = null; } }
  ort(id, p, q) { const t = this.t.get(id); if (!t) return [p, q]; return [plus(t.p, qdreh(t.q, p)), qmal(t.q, q)]; }
  gelenkBauen(g) {
    if (g.art === 'fest' && g.a && g.b) return; const ta = this.t.get(g.a), tb = this.t.get(g.b); if ((g.a && !ta) || (g.b && !tb)) return; const welt = this.boden0 ||= this.w.createRigidBody(R.RigidBodyDesc.fixed()); const ka = ta?.k, kb = tb?.k, ba = this.figuren.get(g.a)?.b || (ta ? ka?.b : welt), bb = this.figuren.get(g.b)?.b || (tb ? kb?.b : welt); if (!ba || !bb || ba === bb) return;
    const la = ka ? [plus(ta.op, qdreh(ta.oq, g.pa)), qmal(ta.oq, g.qa)] : [g.pa, g.qa], lb = kb ? [plus(tb.op, qdreh(tb.oq, g.pb)), qmal(tb.oq, g.qb)] : [g.pb, g.qb], o = g.o, J = R.JointData; let d; const M = R.JointAxesMask;
    switch (g.art) {
      case 'kugel': d = J.spherical(V(la[0]), V(lb[0])); break; case 'fest': d = J.fixed(V(la[0]), Q(la[1]), V(lb[0]), Q(lb[1])); break;
      case 'scharnier': d = J.revolute(V(la[0]), V(lb[0]), V([1, 0, 0])); break; case 'schiene': d = J.prismatic(V(la[0]), V(lb[0]), V([1, 0, 0])); break;
      case 'seil': d = J.rope(Math.max(.05, o.lang ?? 5), V(la[0]), V(lb[0])); break; case 'feder': d = J.spring(o.lang ?? 5, o.haerte ?? 50, o.daempf ?? 1, V(la[0]), V(lb[0])); break; case 'stab': d = J.spring(o.lang ?? 5, 1e5, 600, V(la[0]), V(lb[0])); break;
      case 'achse': d = J.generic(V(la[0]), V(lb[0]), V([1, 0, 0]), M.LinY | M.LinZ | M.AngY | M.AngZ); break; case 'ebene': d = J.generic(V(la[0]), V(lb[0]), V([1, 0, 0]), M.LinX | M.AngY | M.AngZ); break; default: return;
    }
    const jo = this.w.createImpulseJoint(d, ba, bb, true); g.j = jo; g.ka = ka; g.kb = kb; g.ba = ba; g.bb = bb; g.la = la; g.lb = lb; if (g.art !== 'kugel' && g.art !== 'seil' && g.art !== 'feder' && g.art !== 'stab' && g.art !== 'fest') { jo.setLocalFrame1(V(la[0]), Q(la[1])); jo.setLocalFrame2(V(lb[0]), Q(lb[1])); }
    if (g.kontakt === undefined) g.kontakt = o.kontakt ?? !(ta && tb && this.nah(ta, tb)); jo.setContactsEnabled(g.kontakt); this.gelenkEin(g);
  }
  nah(a, b) { const r = t => lang(t.s) / 2; if (lang(minus(a.p, b.p)) > r(a) + r(b)) return false; const ca = a.c[0], cb = b.c[0]; if (!ca || !cb) return true; const c = ca.contactCollider(cb, .45); return !!c; }
  /** Motor, Grenzen und Werte ohne Neubau ändern */
  gelenkWerte(j, o) { const g = this.gelenke.get(j); if (!g) return; const alt = g.o; g.o = { ...alt, ...o }; if (!g.j) return; if (['seil', 'feder', 'stab'].includes(g.art) && (alt.lang !== g.o.lang || alt.haerte !== g.o.haerte || alt.daempf !== g.o.daempf)) { this.w.removeImpulseJoint(g.j, true); g.j = null; this.gneu.add(g); return; } this.gelenkEin(g); g.bb.isDynamic() && g.bb.wakeUp(); g.ba.isDynamic() && g.ba.wakeUp(); }
  gelenkEin(g) {
    g.v0 = g.v3 = undefined;
    const o = g.o, j = g.j; if (g.art === 'scharnier' || g.art === 'schiene') { if (o.grenzen) j.setLimits(Math.min(o.min, o.max), Math.max(o.min, o.max)); else j.setLimits(-1e9, 1e9); const m = o.kraft ?? Infinity; j.configureMotorModel(R.MotorModel.AccelerationBased); j.setMotorMaxForce(m === Infinity ? 1e12 : m); if (o.motor === 'motor') j.configureMotorVelocity(o.tempo || 0, 200); else if (o.motor === 'servo') { const k = o.steif ?? 400; j.configureMotorPosition(o.ziel || 0, k, 2 * Math.sqrt(k)); } else j.configureMotorVelocity(0, o.reibung || 0); }
    if (g.art === 'kugel' || g.art === 'achse') { const w = j.rawSet, h = j.handle, mo = (a, m, z, k, d) => { w.jointConfigureMotorModel(h, a, R.MotorModel.AccelerationBased); w.jointSetMotorMaxForce(h, a, o.kraft === undefined || o.kraft === Infinity ? 1e12 : o.kraft); if (m === 'motor') w.jointConfigureMotorVelocity(h, a, z, k); else w.jointConfigureMotorPosition(h, a, z, k, d); };
      if (g.art === 'kugel') for (const a of [3, 4, 5]) { if (o.steif) mo(a, 'servo', 0, o.steif, o.daempf ?? 2 * Math.sqrt(o.steif)); else mo(a, 'motor', 0, o.reibung || 0); if (o.grenzen) { const x = a === 3 ? [o.dmin ?? -Math.PI, o.dmax ?? Math.PI] : [-(o.max ?? 1), o.max ?? 1]; w.jointSetLimits(h, a, x[0], x[1]); } }
      else { if (o.motor === 'motor') mo(3, 'motor', o.tempo || 0, 200); else if (o.motor === 'servo') mo(3, 'servo', o.ziel || 0, 400, 40); else mo(3, 'motor', 0, o.reibung || 0); if (o.grenzen) w.jointSetLimits(h, 0, Math.min(o.min, o.max), Math.max(o.min, o.max)); if (o.schub === 'motor') mo(0, 'motor', o.schubtempo || 0, 200); else if (o.schub === 'servo') mo(0, 'servo', o.schubziel || 0, 400, 40); } }
  }
  /** aktueller Winkel oder Weg eines Gelenks */
  gelenkStand(j) { const g = this.gelenke.get(j); if (!g || !g.j) return [0, 0, 0]; const pa = plus(A(g.ba.translation()), qdreh(AQ(g.ba.rotation()), g.la[0])), pb = plus(A(g.bb.translation()), qdreh(AQ(g.bb.rotation()), g.lb[0])), qa = qmal(AQ(g.ba.rotation()), g.la[1]), qb = qmal(AQ(g.bb.rotation()), g.lb[1]), r = qmal(qinv(qa), qb), d = qdreh(qinv(qa), minus(pb, pa)); let w = 2 * Math.atan2(r[0], r[3]); if (w > Math.PI) w -= 2 * Math.PI; if (w < -Math.PI) w += 2 * Math.PI; return [w, d[0], lang(minus(pb, pa))]; }
  // dauernde Kräfte ------------------------------------------------------------------
  /** art: kraft, moment, tempo, drehtempo, ort, richtung, linie */
  kraft(j, art, id, o) { const b = this.koerperVon(id); if (b?.isDynamic()) b.wakeUp(); this.kraefte.set(j, { art, id, o }); } kraftWeg(j) { this.kraefte.delete(j); }
  kraefteAn(dt) {
    for (const { art, id, o } of this.kraefte.values()) {
      const t = this.t.get(id), b = this.figuren.get(id)?.b || t?.k?.b; if (!b || !b.isDynamic()) continue; const q = AQ(b.rotation()), oq = this.figuren.has(id) ? [0, 0, 0, 1] : t.oq, rel = v => o.lokal ? qdreh(qmal(q, oq), qdreh(o.qa || [0, 0, 0, 1], v)) : v, wp = o.pa ? plus(A(b.translation()), qdreh(q, plus(t.op || [0, 0, 0], qdreh(oq, o.pa)))) : null, max = (o.max ?? Infinity) * dt, m = b.mass();
      if (art === 'kraft') { const f = mal(rel(o.v), dt); if (wp && !o.mitte) b.applyImpulseAtPoint(V(f), V(wp), true); else b.applyImpulse(V(f), true); }
      else if (art === 'moment') b.applyTorqueImpulse(V(mal(rel(o.v), dt)), true);
      else if (art === 'tempo') { const v = A(b.linvel()); let z = rel(o.v), d = minus(z, v); if (o.achse) { const a = eins(rel(o.achse)); d = mal(a, (o.v0 ?? 0) - punkt(v, a)); } if (o.frei) d = d.map((x, i) => o.frei[i] ? 0 : x); let f = mal(d, m); f[1] += (d[1] || o.halt) && !(o.frei?.[1]) && !o.achse ? this.g * m * dt : 0; if (Array.isArray(o.je)) f = f.map((x, i) => klemm(x, -o.je[i] * dt, o.je[i] * dt)); const l = lang(f); if (l > max) f = mal(f, max / l); b.applyImpulse(V(f), true); }
      else if (art === 'drehtempo') { let f = this.drehWirkung(b, minus(rel(o.v), A(b.angvel()))); if (Array.isArray(o.je)) f = f.map((x, i) => klemm(x, -o.je[i] * dt, o.je[i] * dt)); const l = lang(f); if (l > max) f = mal(f, max / l); b.applyTorqueImpulse(V(f), true); }
      else if (art === 'ort') { const z = o.zu ? this.ort(o.zu, o.pb || [0, 0, 0], [0, 0, 0, 1])[0] : o.v, p = wp || A(b.translation()), d = minus(z, p), k = o.hart ? 1 / dt * .8 : klemm(o.reaktion ?? 10, 0, 200); let vz = mal(d, Math.min(k, .9 / dt)); const l = lang(vz), vm = o.vmax ?? Infinity; if (l > vm) vz = mal(vz, vm / l); let f = mal(minus(vz, A(b.linvel())), m * (o.hart ? 1 : Math.min(1, k * dt * 2))); f[1] += this.g * m * dt; if (Array.isArray(o.je)) f = f.map((x, i) => klemm(x, -o.je[i] * dt, o.je[i] * dt)); const fl = lang(f); if (fl > max) f = mal(f, max / fl); b.applyImpulse(V(f), true); }
      else if (art === 'richtung') { const z = o.zu ? this.ort(o.zu, [0, 0, 0], o.qb || [0, 0, 0, 1])[1] : o.q, ist = qmal(qmal(q, oq), o.qa || [0, 0, 0, 1]); let e = qmal(z, qinv(ist)); if (e[3] < 0) e = e.map(v => -v); const s = Math.hypot(e[0], e[1], e[2]), w = 2 * Math.atan2(s, e[3]), a = s > 1e-6 ? [e[0] / s, e[1] / s, e[2] / s] : [0, 0, 0], k = o.hart ? .5 / dt : klemm(o.reaktion ?? 10, 0, 200); let vz = mal(a, w * Math.min(k, .9 / dt)); const vm = o.vmax ?? Infinity, l = lang(vz); if (l > vm) vz = mal(vz, vm / l); let f = this.drehWirkung(b, mal(minus(vz, A(b.angvel())), o.hart ? 1 : Math.min(1, k * dt * 2))); if (Array.isArray(o.je)) f = f.map((x, i) => klemm(x, -o.je[i] * dt, o.je[i] * dt)); const fl = lang(f); if (fl > max) f = mal(f, max / fl); b.applyTorqueImpulse(V(f), true); }
      else if (art === 'linie') { const p = wp || A(b.translation()), z = this.ort(o.zu, o.pb || [0, 0, 0], [0, 0, 0, 1])[0], d = minus(z, p), l = lang(d); if (l < .05) continue; let k = o.quadrat ? o.staerke / (l * l) : o.staerke; k = Math.min(k, o.max ?? Infinity); const f = mal(d, k * dt / l); b.applyImpulseAtPoint(V(f), V(p), true); const z2 = this.t.get(o.zu)?.k?.b; if (o.gegen && z2?.isDynamic()) z2.applyImpulseAtPoint(V(mal(f, -1)), V(z), true); }
    }
  }
  // Wasser und Wind -------------------------------------------------------------------
  /** Wasserraum als Kasten: id, Mitte, Größe, Strömung */
  wasserraum(id, p, s, v = [0, 0, 0], dichte = 1) { this.volumen.set(id, { p, s, v, dichte }); }
  /** Tiefe unter der Oberfläche an einem Punkt (0: trocken) */
  tauch(x, y, z) { let t = 0, v = null, d = 1; for (const w of this.volumen.values()) if (Math.abs(x - w.p[0]) < w.s[0] / 2 && Math.abs(z - w.p[2]) < w.s[2] / 2 && y > w.p[1] - w.s[1] / 2) { const o = w.p[1] + w.s[1] / 2 - y; if (o > t) { t = o; v = w.v; d = w.dichte; } } const g = this.wasser?.(x, y, z) || 0; if (g > t) { t = g; v = null; d = 1; } return [t, v, d]; }
  auftrieb(dt) {
    if (!this.volumen.size && !this.wasser) return; for (const k of this.koerper) { if (k.fest || !k.b.isDynamic() || k.b.isSleeping()) continue; const b = k.b; let nass = false; for (const t of k.teile) { if (!(t.fl & F.KOLL)) continue; const h = t.s, r = lang(h) / 2; if (!this.tauch(t.p[0], t.p[1] - r, t.p[2])[0]) continue; let n = 0, vs = null, di = 1; const s = [0, 0, 0]; for (let i = 0; i < 9; i++) { const l = i === 8 ? [0, 0, 0] : [(i & 1 ? .4 : -.4) * h[0], (i & 2 ? .4 : -.4) * h[1], (i & 4 ? .4 : -.4) * h[2]], p = plus(t.p, qdreh(t.q, l)), [d, v, dd] = this.tauch(...p); if (d > 0) { const f = Math.min(1, d / Math.max(.3, h[1] * .3)); n += f; s[0] += p[0] * f; s[1] += p[1] * f; s[2] += p[2] * f; vs = v || vs; di = dd; } } if (!n) continue; nass = true; const an = n / 9, vol = this.volumenVon(t) * an, p = mal(s, 1 / n), v = A(b.velocityAtPoint(V(p))), rel = minus(v, vs || [0, 0, 0]), m = vol * Math.max(.4, t.dichte), z = Math.min(.5, dt * 3.2 * di); const f = mal(rel, -m * z); f[1] += vol * di * this.g * dt; b.applyImpulseAtPoint(V(f), V(p), true); }
      if (nass) { const w = A(b.angvel()); b.setAngvel(V(mal(w, 1 - Math.min(.5, dt * 1.6))), true); } k.nass = nass; }
  }
  // Explosion ---------------------------------------------------------------------------
  /** druck wie bei Roblox: Stoß pro Fläche, brechen: Anteil des Radius, in dem Gelenke reißen. Gibt [id, Abstand] zurück */
  explosion(p, r, druck = 5e5, brechen = 1, haften = null) {
    this.ordne(); const n = [], getan = new Set(); for (const t of [...this.t.values()]) { const d0 = minus(t.p, p), l = lang(d0); if (l > r + lang(t.s) / 2) continue; const d = Math.max(0, l - Math.min(...t.s) / 2); if (d > r) continue; n.push([t.id, l]); if (haften?.(t.id) === false) continue; if (brechen > 0 && d <= r * brechen && !this.figuren.has(t.id)) { for (const j of [...(this.naht.get(t.id)?.keys() || [])]) { const g = this.gelenke.get(j); this.trenne(j); this.gelenke.delete(j); this.ereignisse.push([3, j, 0, 0]); if (g) g.j = null; } for (const [j, g] of this.gelenke) if (g.a === t.id || g.b === t.id) { this.gelenkWeg(j); this.ereignisse.push([3, j, 0, 0]); } } }
    this.ordne(); if (druck > 0) for (const [id, l] of n) { const t = this.t.get(id), f = this.figuren.get(id), b = f?.b || t?.k?.b; if (!b?.isDynamic() || getan.has(b)) continue; getan.add(b); const m = b.mass(), k = 1 - l / (r * 1.6 + 1), d = eins(plus(minus(t.p, p), [0, r * .18, 0])), dv = Math.min(320, druck / 5e5 * 130 * k * Math.min(1.4, 6 / Math.sqrt(m + 4) + .35)); b.applyImpulse(V(mal(d, m * dv)), true); if (!f) b.applyTorqueImpulse(V(this.drehWirkung(b, mal(eins([d[2] + .3, .2, -d[0]]), dv * .12))), true); else f.luft = .3; } return n;
  }
  // Abfragen -------------------------------------------------------------------------------
  /** Vor einer Abfrage müssen alle Teile dort sein, wo das Skript sie hingesetzt hat. Das macht ein Schritt ohne Zeit */
  aktuell() {
    // Kleine Bewegungen fester Teile rechnen wir nur einmal je Bild nach und nur, wenn es wenige sind. Sonst gilt für Strahlen ihr Ort aus dem letzten Bild
    this.ordne(); const wenig = this.kinetisch?.size <= 40; if (!this.frisch && !(this.klein && wenig && !this.kleinda)) return; if (!this.frisch) this.kleinda = true; this.frisch = this.klein = false; const h = this.ohne.size ? this.haken : undefined;
    // Versetzte feste Teile kommen erst im echten Schritt mit Schwung an. Für die Abfrage stehen sie schon dort, schritt() stellt sie kurz zurück
    if (wenig) for (const k of this.kinetisch) if (k.ziel && k.dort !== k.ziel) { if (!k.band) k.vorher ??= [A(k.b.translation()), AQ(k.b.rotation())]; k.b.setTranslation(V(k.ziel[0]), false); k.b.setRotation(Q(k.ziel[1]), false); k.dort = k.ziel; }
    this.w.propagateModifiedBodyPositionsToColliders(); this.w.timestep = 0; this.w.step(this.q, h); this.sammle();
    // Rapier 0.36 gibt seinen Suchbaum manchmal zum Aufräumen weg und holt ihn erst im nächsten Schritt zurück. Bis dahin ginge jeder Strahl ins Leere
    let da = false; this.w.collidersWithAabbIntersectingAabb({ x: 0, y: 0, z: 0 }, { x: 1e6, y: 1e6, z: 1e6 }, () => { da = true; return false; }); if (!da) { this.w.step(this.q, h); this.sammle(); } this.w.timestep = 1 / 60;
  }
  /** Berührungen von Rapier abholen. Gemeldet wird erst am Ende eines Schritts und nur, was sich seit dem letzten geändert hat */
  sammle() {
    this.q.drainCollisionEvents((x, y, an) => {
      const a = this.griff.get(x), b = this.griff.get(y); if (!a || !b || a === b || (a.figur && b.figur && a.figur === b.figur)) return; if ((a.figur && this.anhang.has(b.id)) || (b.figur && this.anhang.has(a.id))) return; if (!(a.fl & F.TOUCH) || !(b.fl & F.TOUCH)) return;
      const k = a.id < b.id ? a.id + ',' + b.id : b.id + ',' + a.id, v = this.kontakt.get(k); if (!an && !v) return; if (!this.wechsel.has(k)) this.wechsel.set(k, { k, a, b, war: !!v });
      if (!an) { if (--v.n <= 0) this.kontakt.delete(k); } else if (v) v.n++; else this.kontakt.set(k, { a: a.id, b: b.id, n: 1 });
    });
  }
  /** filter(id) → bool. Gibt {id, p, n, d} oder null */
  /** Teile, in denen ein Punkt steckt. Roblox übersieht sie bei Strahlen, die darin starten */
  umhuellt(o) { this.aktuell(); const s = new Set(); this.w.intersectionsWithPoint(V(o), c => { const t = this.griff.get(c.handle); if (t && t.id) s.add(t.id); return true; }); return s; }
  strahl(o, d, filter, sens = true) { this.aktuell(); const l = lang(d); if (!l) return null; const h = this.w.castRayAndGetNormal(new R.Ray(V(o), V(mal(d, 1 / l))), l, true, sens ? undefined : R.QueryFilterFlags.EXCLUDE_SENSORS, undefined, undefined, undefined, c => { const t = this.griff.get(c.handle); return !!(t && (t.fl & F.FRAGE) && (!filter || filter(t.id, t))); }); if (!h) return null; const k = h.timeOfImpact; let n = A(h.normal); return { id: this.griff.get(h.collider.handle).id, p: plus(o, mal(d, k / l)), n, d: k }; }
  /** form: [nummer, größe]; schiebt die Form entlang d */
  formstrahl(form, q, o, d, filter, sens = false) { this.aktuell(); const l = lang(d); if (!l) return null; const c = this.form({ form: form[0], s: form[1], fl: F.HART })[0], rq = qmal(q, AQ(c.rotation)); const h = this.w.castShape(V(o), Q(rq), V(mal(d, 1 / l)), c.shape, 0, l, true, sens ? undefined : R.QueryFilterFlags.EXCLUDE_SENSORS, undefined, undefined, undefined, x => { const t = this.griff.get(x.handle); return !!(t && (t.fl & F.FRAGE) && (!filter || filter(t.id, t))); }); if (!h) return null; const t = this.griff.get(h.collider.handle); return { id: t.id, p: A(h.witness1), n: A(h.normal1), d: h.time_of_impact ?? h.timeOfImpact ?? h.toi }; }
  /** alle Teile, die eine Form berühren */
  drin(form, q, o, filter) { this.aktuell(); const c = this.form({ form: form[0], s: form[1], fl: F.HART })[0], r = new Set(); this.w.intersectionsWithShape(V(o), Q(qmal(q, AQ(c.rotation))), c.shape, x => { const t = this.griff.get(x.handle); if (t && t.id && (!filter || filter(t.id, t))) r.add(t.id); return true; }); return [...r]; }
  beruehrt(id) { const r = []; for (const v of this.kontakt.values()) if (v.a === id) r.push(v.b); else if (v.b === id) r.push(v.a); return r; }
  // Gelände: ein Stück als feste Fläche --------------------------------------------------------
  boden0() { return this.t0 ||= { id: 0, fl: F.KOLL | F.FRAGE | F.TOUCH | F.ANKER, p: [0, 0, 0], q: [0, 0, 0, 1], s: [1, 1, 1], gelaende: true, c: [] }; }
  /** feste Körper der Pflanzen und Steine: ['z', x, y, z, qx, qy, qz, qw, Radius, Höhe] oder ['k', x, y, z, Radius]. Sie zählen wie Gelände */
  pflanzen(L) { const t = this.boden0(); for (const a of L) { const d = (a[0] === 'k' ? R.ColliderDesc.ball(a[4]) : R.ColliderDesc.cylinder(a[9] / 2, a[8]).setRotation(Q(a.slice(4, 8)))).setTranslation(a[1], a[2], a[3]).setFriction(.6).setRestitution(.1).setCollisionGroups(0xffffffff); this.griff.set(this.w.createCollider(d).handle, t); } this.frisch = true; }
  gelaende(nr, v, i, reib = .6) { const alt = this.gel.get(nr); if (alt) { this.griff.delete(alt.handle); this.w.removeCollider(alt, false); this.gel.delete(nr); } if (!i || !i.length) return; const t = this.boden0(); const c = this.w.createCollider(R.ColliderDesc.trimesh(v, i, R.TriMeshFlags.FIX_INTERNAL_EDGES).setFriction(reib).setRestitution(.1).setCollisionGroups(0xffffffff)); this.griff.set(c.handle, t); this.gel.set(nr, c); this.frisch = true; if (alt) for (const k of this.koerper) if (!k.fest && k.b.isSleeping()) k.b.wakeUp(); }
  // Schritt ----------------------------------------------------------------------------------------
  schritt(dt = 1 / 60) {
    this.ordne(); this.w.timestep = dt; this.klein = this.kleinda = false;
    if (this.kinetisch) { let z = false; for (const k of this.kinetisch) { if (k.vorher) { k.b.setTranslation(V(k.vorher[0]), false); k.b.setRotation(Q(k.vorher[1]), false); k.vorher = null; z = true; } if (k.ziel) { k.b.setNextKinematicTranslation(V(k.ziel[0])); k.b.setNextKinematicRotation(Q(k.ziel[1])); k.ziel = k.dort = null; } } if (z) this.w.propagateModifiedBodyPositionsToColliders(); }
    this.kraefteAn(dt); this.servos(); this.auftrieb(dt); for (const f of this.figuren.values()) this.figurSchritt(f, dt); for (const a of this.autos.values()) this.autoSchritt(a, dt);
    this.w.step(this.q, this.ohne.size ? this.haken : undefined); this.zeit += dt; this.frisch = false; this.w.propagateModifiedBodyPositionsToColliders();
    if (this.kinetisch) for (const k of this.kinetisch) { if (k.band) { k.b.setTranslation(V(k.teile[0].p), false); const t = k.teile.find(x => x.band); k.b.setLinvel(V(t?.band || k.band), true); continue; } if (--k.neulich < 0) { this.kinetisch.delete(k); k.kin = false; k.b.setBodyType(R.RigidBodyType.Fixed, false); } }
    for (const k of this.koerper) { if (k.fest || k.b.isSleeping()) { if (k.b.isSleeping() && !k.ruhe && !k.fest) { k.ruhe = true; this.lage(k); } continue; } k.ruhe = false; this.lage(k); }
    for (const f of this.figuren.values()) this.figurLage(f, dt); this.weichLage();
    for (const [id, a] of this.anhang) { const t = this.t.get(a.an); if (!t || !this.t.has(id)) { this.anhang.delete(id); continue; } this.setze(id, plus(t.p, qdreh(t.q, a.p)), qmal(t.q, a.q)); } if (this.anhang.size) this.handTreffer();
    this.sammle(); for (const v of this.wechsel.values()) { const da = this.kontakt.has(v.k); if (da !== v.war) this.ereignisse.push(da ? [1, v.a.id, v.b.id, this.wucht(v.a, v.b)] : [0, v.a.id, v.b.id, 0]); } this.wechsel.clear();
    for (const id of this.gefallen) this.ereignisse.push([2, id, 0, 0]); this.gefallen.length = 0;
  }
  /** ungefähre Stärke eines Aufpralls */
  wucht(a, b) { const ba = a.k?.b || a.figur?.b, bb = b.k?.b || b.figur?.b, va = ba ? A(ba.linvel()) : [0, 0, 0], vb = bb ? A(bb.linvel()) : [0, 0, 0], m = Math.min(ba?.isDynamic() ? ba.mass() : 1e9, bb?.isDynamic() ? bb.mass() : 1e9); return lang(minus(a.valt || va, b.valt || vb)) * (m > 1e8 ? 0 : m); }
  lage(k) { const p = A(k.b.translation()), q = AQ(k.b.rotation()); if (p[1] < this.tiefe) { for (const t of k.teile) if (!t.gefallen) { t.gefallen = true; this.gefallen.push(t.id); } } const v = A(k.b.linvel()); for (const t of k.teile) { t.p = k.teile.length === 1 && !t.op[0] && !t.op[1] && !t.op[2] ? p : plus(p, qdreh(q, t.op)); t.q = k.teile.length === 1 ? q : qmal(q, t.oq); t.valt = v; this.bewegt.add(t.id); } }
  /** neue Lagen seit dem letzten Abholen als Zahlenreihe [id, x, y, z, qx, qy, qz, qw, …] */
  lagen() { const r = new Float32Array(this.bewegt.size * 8); let i = 0; for (const id of this.bewegt) { const t = this.t.get(id); if (!t) continue; r[i++] = id; r[i++] = t.p[0]; r[i++] = t.p[1]; r[i++] = t.p[2]; r[i++] = t.q[0]; r[i++] = t.q[1]; r[i++] = t.q[2]; r[i++] = t.q[3]; } this.bewegt.clear(); return r.subarray(0, i); }
  holeEreignisse() { const e = this.ereignisse; this.ereignisse = []; return e; }
  weg0() { this.w.free(); this.q.free(); }
}
// Hüllen und Formen als Punktwolke, für Zerbrechen und Tests
export { R, V, Q, A, AQ, plus, minus, mal, punkt, kreuz, lang, eins, klemm, qnorm };
