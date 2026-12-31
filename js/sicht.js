// 3D-Ansicht zum Bauen: Kamera, Auswahl, Griffe, Gelände-Pinsel. Zeichnet mit derselben Szene wie das Spiel.
import { Szene, T, istHandy } from './szene.js';
import { stuecke, quat, winkel, qdreh, qmal, qinv, fx, lichtwerte, DINGE, dwerte, groesse } from './welt2.js';
import { Gelaende, ERDE } from '../engine/gelaende.js';
import { ARTEN, Beet, Boden, streue, imKreis } from './pflanzen.js';
const rd = (v, s = 1000) => Math.round(v * s) / s + 0, kl = (v, a, b) => Math.max(a, Math.min(b, v)), BOG = Math.PI / 180, K = 40;
const KANTEN = [[0, 1], [1, 3], [3, 2], [2, 0], [4, 5], [5, 7], [7, 6], [6, 4], [0, 4], [1, 5], [2, 6], [3, 7]];
/** halbe Ausdehnung eines gedrehten Kastens entlang der Weltachsen */
export const halb = (o, g = groesse(o)) => { const q = quat(o.r), a = [[g[0] / 2, 0, 0], [0, g[1] / 2, 0], [0, 0, g[2] / 2]].map(v => qdreh(q, v)); return [0, 1, 2].map(i => Math.abs(a[0][i]) + Math.abs(a[1][i]) + Math.abs(a[2][i])); };
export const kasten = L => { const a = [1e9, 1e9, 1e9], b = [-1e9, -1e9, -1e9]; for (const o of L) { const h = halb(o); for (let i = 0; i < 3; i++) { a[i] = Math.min(a[i], o.p[i] - h[i]); b[i] = Math.max(b[i], o.p[i] + h[i]); } } return [a, b]; };
export class Sicht {
  /** an: {wahl(ids, dazu), zieht(), fertig(), symbol(id), pinselt(), icons} */
  constructor(host, an, stufe) {
    this.host = host; this.an = an; this.sz = new Szene(host, { stufe, ruhig: true }); this.sz.nachgeladen = () => this.male(4); const c = this.c = this.sz.r.domElement; c.tabIndex = 0; c.setAttribute('aria-label', '3D-Welt'); this.nr = new Map(); this.zahl = 1; this.sig = new Map(); this.fxs = new Map(); this.sel = []; this.modus = 'translate'; this.raster = 1; this.winkelraster = 15; this.pos = new T.Vector3(30, 22, 40); this.gier = .6; this.neig = -.42; this.weit = 50; this.tasten = new Set(); this.echt = !istHandy() && !this.sz.lahm; this.ue = false; this.symbole = true; this.gelenke = true; this.dreck = 4;
    this.t = new T.TransformControls(this.sz.cam, c); this.pivot = new T.Object3D(); this.sz.s.add(this.pivot, this.t.getHelper()); this.t.setSize(matchMedia('(pointer:coarse)').matches ? 1.15 : .8); this.t.addEventListener('change', () => this.male()); this.t.addEventListener('dragging-changed', e => (e.value ? this.greif() : this.lass())); this.t.addEventListener('objectChange', () => this.zieh());
    this.li = new T.LineSegments(new T.BufferGeometry(), new T.LineBasicMaterial({ vertexColors: true, depthTest: false, transparent: true, toneMapped: false })); this.li.renderOrder = 30; this.li.frustumCulled = false; this.sz.s.add(this.li);
    this.ring = new T.LineLoop(new T.BufferGeometry().setFromPoints([...Array(64)].map((_, i) => new T.Vector3(Math.cos(i / 32 * Math.PI), 0, Math.sin(i / 32 * Math.PI)))), new T.LineBasicMaterial({ color: '#ffffff', depthTest: false, toneMapped: false })); this.ring.visible = false; this.ring.renderOrder = 31; this.sz.s.add(this.ring);
    this.gitter = new T.GridHelper(400, 100, '#7d8a99', '#5a6470'); this.gitter.material.transparent = true; this.gitter.material.opacity = .45; this.gitter.material.depthWrite = false; this.gitter.visible = false; this.sz.s.add(this.gitter);
    this.ov = document.createElement('div'); this.ov.className = 'sov'; host.append(this.ov); this.ov.onclick = e => { const b = e.target.closest('[data-i]'); if (b) an.wahl([b.dataset.i], e.shiftKey || e.ctrlKey || e.metaKey); };
    this.eingabe(); this.ro = new ResizeObserver(() => this.fit()); this.ro.observe(host); this.fit(); this.letzt = performance.now(); const lauf = () => { if (this.tot) return; this.raf = requestAnimationFrame(lauf); this.tick(); }; lauf();
  }
  weg() { this.tot = true; cancelAnimationFrame(this.raf); this.ro.disconnect(); this.t.detach(); this.t.dispose(); this.sz.weg(); this.ov.remove(); removeEventListener('blur', this.los); }
  fit() { const w = this.host.clientWidth, h = this.host.clientHeight; if (w && h) { this.sz.fit(w, h); this.male(); } }
  male(n = 2) { this.dreck = Math.max(this.dreck, n); }
  tick() {
    const j = performance.now(), dt = Math.min(.1, (j - this.letzt) / 1000); this.letzt = j; if (!this.host.clientWidth || document.hidden || this.ruht) return; this.fliege(dt); if (!this.echt && this.dreck <= 0) { this.lag = true; return; } if (this.sz.voll()) return; if (this.lag) { this.sz.zuletzt = j - 16; this.lag = false; } this.dreck--; const q = this.lageKam(), fk = this.filmkam; if (fk) this.sz.kamera(fk.p, fk.q, fk.fov); else this.sz.kamera(this.pos.toArray(), q, 60); this.gitter.position.set(Math.round(this.pos.x / 20) * 20, .02, Math.round(this.pos.z / 20) * 20); this.sz.bild(this.echt ? undefined : .016); this.ueber(); this.an.bild?.(this.sz);
  }
  // Kamera ------------------------------------------------------------------------------------------------------------
  lageKam() { const e = this.eu ??= new T.Euler(0, 0, 0, 'YXZ'); e.set(this.neig, this.gier, 0); return (this.kq ??= new T.Quaternion()).setFromEuler(e).toArray(); }
  vorn() { this.lageKam(); return new T.Vector3(0, 0, -1).applyQuaternion(this.kq); }
  /** aus der Filmkamera aussteigen: von dort aus frei weiter */
  freiKam(selbst) { const f = this.filmkam; if (!f) return; this.filmkam = null; const e = new T.Euler().setFromQuaternion(new T.Quaternion(...f.q), 'YXZ'); this.pos.set(...f.p); this.neig = kl(e.x, -1.55, 1.55); this.gier = e.y; this.lageKam(); if (selbst) this.an.kamfrei?.(); this.male(); }
  ziel() { return this.pos.clone().addScaledVector(this.vorn(), this.weit); }
  umZiel(dx, dy) { this.freiKam(1); const z = this.ziel(); this.gier -= dx * .006; this.neig = kl(this.neig - dy * .006, -1.55, 1.55); this.pos.copy(z).addScaledVector(this.vorn(), -this.weit); this.male(); }
  blick(dx, dy) { this.freiKam(1); this.gier -= dx * .004; this.neig = kl(this.neig - dy * .004, -1.55, 1.55); this.male(); }
  schieb(dx, dy) { this.freiKam(1); this.lageKam(); const k = this.weit * 1.15 / this.host.clientHeight; this.pos.add(new T.Vector3(-dx * k, dy * k, 0).applyQuaternion(this.kq)); this.male(); }
  naeher(f) { this.freiKam(1); const z = this.ziel(), w = kl(this.weit * f, 1.5, 900); if (f < 1 && this.weit <= 3) { this.pos.addScaledVector(this.vorn(), 1.5); } else { this.weit = w; this.pos.copy(z).addScaledVector(this.vorn(), -w); } this.male(); }
  fliege(dt) {
    const s = this.tasten; if (!s.size) return; const k = c => (s.has(c) ? 1 : 0), x = k('d') - k('a'), z = k('s') - k('w'), y = k('e') - k('q'); if (!x && !y && !z) return; this.freiKam(1); this.eil = Math.min(4, (this.eil || 1) + dt * 1.2); this.lageKam(); this.pos.add(new T.Vector3(x, 0, z).applyQuaternion(this.kq).add(new T.Vector3(0, y, 0)).multiplyScalar((s.has('shift') ? .25 : 1) * 32 * (this.flug || 1) * this.eil * dt)); this.male();
  }
  /** Ort, Richtung und Abstand der Editor-Kamera, damit das Studio beim nächsten Öffnen dort weitermacht */
  blickwerte() { return [...this.pos.toArray(), this.gier, this.neig, this.weit].map(v => +v.toFixed(3)); }
  blickauf(b) { this.pos.set(b[0], b[1], b[2]); this.gier = b[3]; this.neig = kl(b[4], -1.55, 1.55); this.weit = kl(b[5], 1.5, 900); this.male(4); }
  hin(L) { this.freiKam(1); L = L.filter(Boolean); if (!L.length) return; const [a, b] = kasten(L), m = a.map((v, i) => (v + b[i]) / 2), r = Math.max(2, Math.hypot(...a.map((v, i) => b[i] - v)) / 2); this.weit = Math.min(500, r * 2.1 + 4); this.pos.set(...m).addScaledVector(this.vorn(), -this.weit); this.male(); }
  richtung(n) { this.freiKam(1); const z = this.ziel(), [g, k] = { oben: [0, -1.5507], vorn: [Math.PI, 0], hinten: [0, 0], rechts: [Math.PI / 2, 0], links: [-Math.PI / 2, 0], schraeg: [.6, -.5] }[n]; this.gier = g; this.neig = k; this.pos.copy(z).addScaledVector(this.vorn(), -this.weit); this.male(); }
  // Eingaben ------------------------------------------------------------------------------------------------------------
  uv(e) { const r = this.c.getBoundingClientRect(); return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]; }
  eingabe() {
    const c = this.c, f = new Map(); let art = null, ab = null, letzt = null, zoom = 0; const mitte = () => { const p = [...f.values()]; return [p.reduce((a, q) => a + q[0], 0) / p.length, p.reduce((a, q) => a + q[1], 0) / p.length]; }, weite = () => { const p = [...f.values()]; return p.length < 2 ? 0 : Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1]); };
    c.addEventListener('contextmenu', e => { e.preventDefault(); if (this.rk) this.an.menue?.(e, this.trefferId(e)); });
    c.addEventListener('pointerdown', e => {
      c.focus({ preventScroll: true }); f.set(e.pointerId, [e.clientX, e.clientY]); if (this.t.dragging) { art = null; return; } try { c.setPointerCapture(e.pointerId); } catch { } ab = [e.clientX, e.clientY, performance.now()]; letzt = [e.clientX, e.clientY]; if (f.size === 2) { if (art === 'pinsel') this.pinselEnde(); if (art === 'flaeche') this.flaecheEnde(); art = 'zwei'; zoom = weite(); letzt = mitte(); return; }
      if (e.button === 2) { art = 'blick'; this.rmb = true; this.rk = true; } else if (e.button === 1) { art = 'schieb'; e.preventDefault(); } else if (e.altKey) art = 'kreis'; else if (this.pinsel) { const h = this.erdpunkt(e); if (h && this.pinsel.art !== 'nichts') { art = 'pinsel'; this.pinselAnfang(h); } else art = 'kreis'; } else if (e.shiftKey && e.pointerType === 'mouse') { art = 'rahmen'; } else { const id = this.trefferId(e); art = this.modus === 'wahl' && !this.gesperrt && id && this.sel.some(o => o.id === id) ? 'greifen' : 'kreis'; }
    });
    c.addEventListener('pointermove', e => {
      if (!f.size) { if (this.pinsel) this.ringZu(this.erdpunkt(e)); return; } if (!f.has(e.pointerId)) return; f.set(e.pointerId, [e.clientX, e.clientY]); if (!art) return; const m = art === 'zwei' ? mitte() : [e.clientX, e.clientY], dx = m[0] - letzt[0], dy = m[1] - letzt[1], weg = Math.hypot(m[0] - ab[0], m[1] - ab[1]) > 5; if (weg) this.rk = false; letzt = m;
      if (art === 'zwei') { const w = weite(); this.schieb(dx, dy); if (zoom && w) this.naeher(zoom / w); zoom = w; } else if (art === 'blick') this.blick(dx, dy); else if (art === 'schieb') this.schieb(dx, dy); else if (art === 'kreis') { if (weg) this.umZiel(dx, dy); } else if (art === 'pinsel') { const h = this.erdpunkt(e); if (h) { this.ringZu(h); this.stift = h; } } else if (art === 'greifen' && weg) { art = 'flaeche'; this.flaecheAnfang(); this.flaeche(e); } else if (art === 'flaeche') this.flaeche(e); else if (art === 'rahmen') this.kasten(ab, m);
    });
    const los = e => {
      const da = f.delete(e.pointerId); if (e.button === 2) this.rmb = false; if (!da || !art) return; const kurz = ab && Math.hypot(e.clientX - ab[0], e.clientY - ab[1]) < 7 && performance.now() - ab[2] < 700; const a = art; if (a === 'zwei') { if (f.size < 2) art = null; return; } art = null; if (a === 'pinsel') return this.pinselEnde(); if (a === 'flaeche') return this.flaecheEnde(); if (a === 'rahmen' && !kurz) return this.kastenEnde(ab, [e.clientX, e.clientY], e.ctrlKey || e.metaKey); if (e.type === 'pointerup' && kurz && e.button === 0 && !this.pinsel) { const id = this.trefferId(e); this.an.wahl(id ? [id] : [], e.shiftKey || e.ctrlKey || e.metaKey, e.altKey, e.detail); }
    }; c.addEventListener('pointerup', los); c.addEventListener('pointercancel', los);
    c.addEventListener('dblclick', e => { const id = this.trefferId(e); if (id) this.an.doppelt?.(id); });
    c.addEventListener('wheel', e => { e.preventDefault(); if (this.rmb) { this.flug = kl((this.flug || 1) * (e.deltaY < 0 ? 1.15 : .87), .1, 8); this.an.tempo?.(this.flug); return; } this.naeher(Math.exp(kl(e.deltaY, -120, 120) * .0016)); }, { passive: false });
    c.addEventListener('keydown', e => { const k = e.key.toLowerCase(); if (e.ctrlKey || e.metaKey) return; if ('wasdqe'.includes(k) && k.length === 1 && (!this.ue || this.rmb)) { if (!this.tasten.size) this.eil = 1; this.tasten.add(k); e.preventDefault(); e.stopPropagation(); } else if (k === 'shift') this.tasten.add(k); }); c.addEventListener('keyup', e => this.tasten.delete(e.key.toLowerCase())); this.los = () => this.tasten.clear(); c.addEventListener('blur', this.los); addEventListener('blur', this.los);
  }
  /** Teil unter dem Zeiger */
  trefferId(e) { const h = this.sz.strahl(...this.uv(e)); return h?.id ? this.vonNr(h.id) : null; }
  vonNr(n) { return this.um?.get(Math.floor(n / K)) || null; }
  num(id) { let n = this.nr.get(id); if (!n) { n = this.zahl++; this.nr.set(id, n); (this.um ??= new Map()).set(n, id); } return n * K; }
  /** Stelle in der Bildmitte, auf die etwas Neues gestellt wird */
  /** Kamera auf einen Punkt richten */
  schau(p, weit = 40, gier = .6, neig = -.45) { this.freiKam(1); this.gier = gier; this.neig = neig; this.weit = weit; this.pos.set(...p).addScaledVector(this.vorn(), -weit); this.male(4); }
  mitte(uv = [.5, .58]) { const h = this.sz.strahl(...uv); if (h && h.d < 260) return h.p.map((v, i) => (i === 1 ? rd(v) : Math.round(v))); const z = this.ziel(); return [Math.round(z.x), Math.max(0, rd(z.y)), Math.round(z.z)]; }
  // Welt zeigen -----------------------------------------------------------------------------------------------------------
  zeig(P, sel) {
    this.P = P; const da = new Set(), modell = id => P.modelle.find(m => m.id === id), sz = this.sz; this.hoch ??= new Map(); sz.effektwelt(P.lang, P.cm, P.effekte); sz.matte(P.mats); sz.bildkn(P.bilder); sz.auffrisch = (sz.auffrisch || 0) + 1;
    for (const o of P.teile) {
      da.add(o.id); const s = JSON.stringify([this.ue && o.x ? 1 : 0, o.neg, o.nurfarbe, o.form, o.p, o.g, o.r, o.farbe, o.mat, o.durch, o.glanz, o.schatten, o.vorlage, o.x, o.attr, o.farbe2, o.haut, o.modell, o.clip, this.aus?.has(o.id), o.modell && sz.vorl.has(modell(o.modell)?.nr)]); if (this.sig.get(o.id) === s) continue; this.sig.set(o.id, s); const n = this.num(o.id); let L = this.aus?.has(o.id) ? [] : stuecke(this.ue || !o.x ? o : { ...o, x: null }, modell); if (!L.length) L = [{ form: 0, p: o.p, q: quat(o.r), s: o.g, deck: 0, farbe: '#000000' }]; L.forEach((t, i) => sz.teil(n + i, { schatten: true, ...t })); const alt = this.hoch.get(o.id) || 0; for (let i = L.length; i < alt; i++) sz.loesche(n + i); this.hoch.set(o.id, L.length); if (o.form === 'modell') sz.animiere(n, o.clip || '', true, 1);
    }
    for (const id of this.sig.keys()) if (!da.has(id)) { const n = this.num(id); for (let i = 0; i < this.hoch.get(id); i++) sz.loesche(n + i); this.sig.delete(id); this.hoch.delete(id); }
    const fd = new Set(); for (const d of P.dinge) { fd.add(d.id); const o = P.teile.find(t => t.id === d.an), s = JSON.stringify([d.art, d.an, d.w, DINGE[d.art]?.gel ? [o?.p, o?.r] : 0, o?.vorlage, this.aus?.has(d.an), d.art === 'SurfaceGui' && o?.g]), a = this.fxs.get(d.id); if (a?.s === s) continue; const n = a?.n || this.zahl++, j = !DINGE[d.art] || !o || o.vorlage || this.aus?.has(d.an) ? null : fx(d, id => this.num(id), P); if (j?.ids) j.ids = [...Array(this.hoch.get(d.an) || 1)].map((_, i) => this.num(d.an) + i); if (j) sz.fx(n, j); else if (a) sz.fxWeg(n); this.fxs.set(d.id, { s, n }); }
    for (const [id, a] of this.fxs) if (!fd.has(id)) { sz.fxWeg(a.n); this.fxs.delete(id); }
    const l = JSON.stringify(lichtwerte(P)); if (l !== this.lsig) { this.lsig = l; sz.lichtwerte(lichtwerte(P)); } if (this.gtext !== P.gelaende && !this.stift) { this.gtext = P.gelaende; this.bkarte = null; this.gel = P.gelaende ? Gelaende.lies(P.gelaende) : null; sz.land.leer(); if (this.gel) for (const n of this.gel.nummern()) sz.land.setze(n, this.gel.netz(n % 256, n >> 8)); this.gel?.holeNeu(); }
    if ((this.ptext || '') !== (P.pflanzen || '') && !this.stift) { this.ptext = P.pflanzen || ''; this.beet = null; sz.pfl.setze(this.ptext); }
    this.wahlSetzen(sel); this.symboleNeu(); this.male(4); setTimeout(() => this.male(3), 400);
  }
  /** schnell für die Zeitleiste: nur bewegte Teile, Lichter und Effekte neu zeichnen */
  filmbild(T1, D, licht) {
    const P = this.P, modell = id => P.modelle.find(m => m.id === id); for (const o of T1) { if (this.aus?.has(o.id)) continue; const n = this.num(o.id); stuecke(this.ue || !o.x ? o : { ...o, x: null }, modell).forEach((t, i) => this.sz.teil(n + i, { schatten: true, ...t })); this.sig.set(o.id, ''); }
    for (const d of D) { const a = this.fxs.get(d.id), j = a && !this.aus?.has(d.an) && fx(d, id => this.num(id), P); if (!j) continue; if (j.ids) j.ids = [...Array(this.hoch.get(d.an) || 1)].map((_, i) => this.num(d.an) + i); this.sz.fx(a.n, j); a.s = ''; } if (licht) { this.sz.lichtwerte(licht); this.lsig = ''; } this.male();
  }
  /** Modelle nachladen: [[nr, vorlage]] */
  vorlagen(L) { let neu = false; for (const [n, v] of L) if (this.sz.vorl.get(n) !== v) { this.sz.vorlage(n, v); neu = true; } if (neu && this.P) this.zeig(this.P, this.selids || []); }
  wahlSetzen(ids) {
    this.selids = ids; const s = new Set(ids); this.sel = this.P.teile.filter(o => s.has(o.id)); this.griffe(); this.linien();
  }
  griffe() {
    const L = this.sel, p = this.pivot, m = this.modus; if (!L.length || m === 'wahl' || this.pinsel || this.gesperrt || this.mehr) { this.t.detach(); this.male(); return; } p.scale.set(1, 1, 1); if (L.length === 1) { p.position.set(...L[0].p); p.quaternion.set(...quat(L[0].r)); } else { const [a, b] = kasten(L); p.position.set(...a.map((v, i) => rd((v + b[i]) / 2))); p.quaternion.identity(); }
    const nur = L.length === 1 && L[0].form === 'start'; this.t.setMode(m); this.t.setSpace(m === 'scale' ? 'local' : this.lokal ? 'local' : 'world'); this.t.showX = this.t.showZ = !(nur && m === 'rotate'); this.t.showY = true; this.t.setTranslationSnap(this.raster || null); this.t.setRotationSnap(this.winkelraster ? this.winkelraster * BOG : null); this.t.setScaleSnap(null); if (this.t.object !== p) this.t.attach(p); this.male();
  }
  werkzeug(m) { this.modus = m; this.griffe(); }
  achsen(ue) { this.ue = ue; const [r, g, b] = ['#e8463b', '#4cc152', '#3f82ff']; this.t.setColors(...(ue ? [g, b, r] : [r, g, b]), '#ffd43b'); this.linien(); }
  linien() {
    const L = [], F = [], C = this.ue ? [1, .62, .1] : [.1, .62, 1], ecken = (p, q, g, f) => { const e = [...Array(8)].map((_, i) => { const v = qdreh(q, [(i & 1 ? .5 : -.5) * g[0], (i & 2 ? .5 : -.5) * g[1], (i & 4 ? .5 : -.5) * g[2]]); return [p[0] + v[0], p[1] + v[1], p[2] + v[2]]; }); for (const [a, b] of KANTEN) { L.push(...e[a], ...e[b]); F.push(...f, ...f); } };
    for (const o of this.sel.slice(0, 300)) ecken(o.p, quat(o.r), groesse(o).map(v => v + .04), C); if (this.sel.length > 1) { const [a, b] = kasten(this.sel); ecken(a.map((v, i) => (v + b[i]) / 2), [0, 0, 0, 1], a.map((v, i) => b[i] - v + .1), [.95, .95, .95]); }
    if (this.gelenke && this.P) { const s = new Set(this.selids); for (const d of this.P.dinge) { const D = DINGE[d.art]; if (!D) continue; const o = this.P.teile.find(t => t.id === d.an); if (!o || o.vorlage) continue; const an = s.has(d.id) || s.has(d.an) || s.has(d.w.B); if (D.gel) { const w = dwerte(d), b = this.P.teile.find(t => t.id === w.B), v = qdreh(quat(o.r), w.ort || [0, 0, 0]), a = o.p.map((x, i) => x + v[i]); if (!an) continue; const z = b ? w.ortB ? b.p.map((x, i) => x + qdreh(quat(b.r), w.ortB)[i]) : b.p : a; L.push(...o.p, ...a, ...a, ...z); F.push(...Array(4).fill([.35, 1, .55]).flat()); if (w.achse) { const e = qdreh(quat(o.r), { X: [2.5, 0, 0], Y: [0, 2.5, 0], Z: [0, 0, 2.5] }[w.achse]); L.push(...a.map((x, i) => x - e[i]), ...a.map((x, i) => x + e[i])); F.push(1, .9, .2, 1, .9, .2); } } else if (d.art === 'Cloth') { const w = dwerte(d), g = groesse(o), q = quat(o.r), e = (x, y) => { const v = qdreh(q, [g[0] / 2 + x, g[1] / 2 - y, 0]); return o.p.map((k, i) => k + v[i]); }, k = [e(0, 0), e(w.breit, 0), e(w.breit, w.hoch), e(0, w.hoch)]; for (let i = 0; i < 4; i++) { L.push(...k[i], ...k[(i + 1) % 4]); F.push(1, .4, .35, 1, .4, .35); } } else if (an && D.gr === 'Licht') { const w = dwerte(d); for (let k = 0; k < 3; k++) for (let i = 0; i < 40; i++) for (const j of [i, i + 1]) { const c = Math.cos(j / 20 * Math.PI) * w.Range, y = Math.sin(j / 20 * Math.PI) * w.Range, v = [[c, y, 0], [c, 0, y], [0, c, y]][k]; L.push(o.p[0] + v[0], o.p[1] + v[1], o.p[2] + v[2]); F.push(.75, .68, .3); } } } }
    for (const { p, f } of this.bahnen || []) for (let i = 1; i < p.length; i++) { L.push(...p[i - 1], ...p[i]); F.push(...f, ...f); }
    const g = this.li.geometry; g.dispose(); this.li.geometry = new T.BufferGeometry().setAttribute('position', new T.BufferAttribute(new Float32Array(L), 3)).setAttribute('color', new T.BufferAttribute(new Float32Array(F), 3)); this.li.visible = L.length > 0; this.male();
  }
  /** kleine Symbole für alles, was man sonst nicht sieht */
  symboleNeu() {
    this.ov.textContent = ''; this.sy = []; if (!this.P) return; for (const o of this.P.teile) { if (o.vorlage || this.aus?.has(o.id)) continue; const D = this.P.dinge.filter(d => d.an === o.id), z = D.find(d => ['Licht', 'Ton'].includes(DINGE[d.art]?.gr)) || o.form === 'punkt' && D[0]; const t = D.find(d => d.art === 'BillboardGui'); if (this.symbole && (o.form === 'punkt' || z) && this.sy.length < 90) { const b = document.createElement('button'); b.dataset.i = o.id; b.title = o.name; b.innerHTML = this.an.icons(z ? DINGE[z.art].i : 'punkt'); if (this.selids?.includes(o.id)) b.className = 'an'; this.ov.append(b); this.sy.push([b, this.num(o.id), o.form === 'punkt' ? 0 : halb(o)[1] + .6]); } if (t) { const w = dwerte(t), b = document.createElement('span'); b.textContent = w.Text; b.style.color = w.TextColor3; this.ov.append(b); this.sy.push([b, this.num(o.id), halb(o)[1] + w.hoehe, w.groesse]); } }
  }
  ueber() { const w = this.host.clientWidth, h = this.host.clientHeight; for (const [b, n, y, g] of this.sy || []) { const p = this.sz.punkt(n, [0, y, 0]); if (!p || p[0] < -.05 || p[0] > 1.05 || p[1] < -.05 || p[1] > 1.05 || p[3] > 320) { b.style.display = 'none'; continue; } b.style.display = ''; b.style.transform = `translate(${p[0] * w}px,${p[1] * h}px) translate(-50%,-50%)`; if (g) b.style.fontSize = kl(g * h * .87 / p[3], 6, 90) + 'px'; } this.dreieck?.(this.kq); }
  // Verschieben, drehen, Größe ----------------------------------------------------------------------------------------------
  greif() { this.start = this.sel.map(o => ({ o, p: [...o.p], g: [...o.g], q: quat(o.r) })); this.sp = this.pivot.position.toArray(); this.sq = this.pivot.quaternion.toArray(); }
  zieh() {
    const S = this.start; if (!S) return; const p = this.pivot.position.toArray(), q = this.pivot.quaternion.toArray(), s = this.pivot.scale.toArray().map(v => Math.max(.001, Math.abs(v)));
    if (this.modus === 'translate') for (const { o, p: a } of S) o.p = a.map((v, i) => rd(v + p[i] - this.sp[i]));
    else if (this.modus === 'rotate') { const d = qmal(q, qinv(this.sq)); for (const { o, p: a, q: b } of S) { const v = qdreh(d, a.map((x, i) => x - this.sp[i])); o.p = v.map((x, i) => rd(x + this.sp[i])); o.r = winkel(qmal(d, b)).map(x => rd(x, 100)); } }
    else if (S.length === 1) {
      const { o, p: a, g, q: b } = S[0], R = this.raster || 0, al = this.t.axis === 'XYZ', f = v => { v = Math.min(2048, Math.max(.05, v)); return R ? Math.max(Math.min(R, .2), Math.round(v / R) * R) : rd(v); }; let n; if (al || o.form === 'figur' || o.form === 'auto' || o.form === 'modell' && this.gleich) { const k = al ? s[0] : s[[0, 1, 2].reduce((m, i) => (Math.abs(s[i] - 1) > Math.abs(s[m] - 1) ? i : m), 0)]; n = g.map(v => rd(kl(v * k, .05, 2048))); } else n = g.map((v, i) => (Math.abs(s[i] - 1) > 1e-4 ? f(v * s[i]) : v)); if (o.form === 'kugel') { const i = [0, 1, 2].reduce((m, k) => (Math.abs(n[k] - g[k]) > Math.abs(n[m] - g[m]) ? k : m), 0); n = Array(3).fill(n[i]); } if (o.form === 'zylinder') { const d = Math.abs(n[0] - g[0]) > Math.abs(n[2] - g[2]) ? n[0] : n[2]; n = [d, n[1], d]; } o.g = n;
      const i = 'XYZ'.indexOf(this.t.axis); if (!this.ue && i >= 0 && this.t.axis.length === 1 && o.form !== 'kugel') { const e = [0, 0, 0]; e[i] = 1; const w = qdreh(b, e), ps = this.t.pointStart, seite = ps.x * w[0] + ps.y * w[1] + ps.z * w[2] < 0 ? -1 : 1, h = (n[i] - g[i]) / 2 * seite; o.p = a.map((v, k) => rd(v + w[k] * h)); }
    } else { const k = s[[0, 1, 2].reduce((m, i) => (Math.abs(s[i] - 1) > Math.abs(s[m] - 1) ? i : m), 0)]; for (const { o, p: a, g } of S) { o.p = a.map((v, i) => rd(this.sp[i] + (v - this.sp[i]) * k)); o.g = g.map(v => rd(Math.max(.05, v * k))); } }
    this.live();
  }
  live() { const P = this.P; for (const o of this.sel) { const n = this.num(o.id), L = stuecke(o, id => P.modelle.find(m => m.id === id)); if (!L.length) L.push({ form: 0, p: o.p, q: quat(o.r), s: o.g }); L.forEach((t, i) => this.sz.teil(n + i, { p: t.p, q: t.q, s: t.s })); this.sig.delete(o.id); this.sig.set(o.id, ''); } this.linien(); this.an.zieht(); }
  lass() { this.start = null; this.an.fertig(); }
  // Teile über Flächen ziehen
  flaecheAnfang() { const [a] = kasten(this.sel); this.start = this.sel.map(o => ({ o, p: [...o.p] })); this.fu = [0, 1, 2].map(i => this.sel.reduce((s, o) => s + o.p[i], 0) / this.sel.length); this.fh = kasten(this.sel); this.ohne = new Set(this.sel.flatMap(o => [...Array(this.hoch.get(o.id) || 1)].map((_, i) => this.num(o.id) + i))); void a; }
  flaeche(e) { const h = this.sz.strahl(...this.uv(e), { ohne: this.ohne }); if (!h || h.d > 600) return; const [a, b] = this.fh, m = a.map((v, i) => (v + b[i]) / 2), hal = a.map((v, i) => (b[i] - v) / 2), n = h.n, R = this.raster || 0, z = h.p.map((v, i) => { const x = v + n[i] * hal[i]; return Math.abs(n[i]) > .7 ? rd(x) : R ? rd(Math.round((x - m[i]) / R) * R + m[i]) : rd(x); }); for (const { o, p } of this.start) o.p = p.map((v, i) => rd(v + z[i] - m[i])); this.live(); }
  flaecheEnde() { this.start = null; this.griffe(); this.an.fertig(); }
  // Auswahlrahmen
  kasten(a, b) { const r = this.c.getBoundingClientRect(); this.ra ??= this.ov.parentNode.appendChild(Object.assign(document.createElement('div'), { className: 'srahmen' })); Object.assign(this.ra.style, { display: 'block', left: Math.min(a[0], b[0]) - r.left + 'px', top: Math.min(a[1], b[1]) - r.top + 'px', width: Math.abs(a[0] - b[0]) + 'px', height: Math.abs(a[1] - b[1]) + 'px' }); }
  kastenEnde(a, b, dazu) { if (this.ra) this.ra.style.display = 'none'; const r = this.c.getBoundingClientRect(), x = [a[0], b[0]].map(v => (v - r.left) / r.width).sort((p, q) => p - q), y = [a[1], b[1]].map(v => (v - r.top) / r.height).sort((p, q) => p - q); this.an.wahl(this.P.teile.filter(o => { if (o.vorlage || this.aus?.has(o.id) || Math.max(...o.g) > 250) return false; const p = this.sz.punkt(0, o.p); return p && p[0] > x[0] && p[0] < x[1] && p[1] > y[0] && p[1] < y[1]; }).map(o => o.id), dazu); }
  // Gelände-Pinsel ------------------------------------------------------------------------------------------------------------
  /** o: {art, r, s, m} oder null */
  pinselSetzen(o) { this.pinsel = o; this.ring.visible = false; this.griffe(); this.male(); }
  erdpunkt(e) { const uv = this.uv(e); if (this.pinsel?.art === 'pflanzen') { const h = this.sz.strahl(...uv, {}); return h && h.d < 600 ? h : null; } const h = this.sz.strahl(...uv, { grob: true }); if (this.pinsel?.art !== 'dazu' && this.sz.land.st.size) { const k = this.sz.strahl(...uv, { ohne: new Set(this.sz.t.keys()) }); return k?.erde ? k : null; } if (h && h.d < 500) return h; const v = this.sz.ray.ray, t = -v.origin.y / v.direction.y; return t > 0 && t < 500 ? { p: v.origin.clone().addScaledVector(v.direction, t).toArray(), n: [0, 1, 0] } : null; }
  ringZu(h) { this.ring.visible = !!h; if (h) { this.ring.position.set(h.p[0], h.p[1] + .3, h.p[2]); this.ring.scale.setScalar(this.pinsel.r); } this.male(); }
  pinselAnfang(h) { if (this.pinsel.art === 'pflanzen') return this.pflanzAnfang(h); this.gel ??= new Gelaende(); this.stift = h; this.ziel0 = h.p[1]; this.sz.land.aus = true; const zug = () => { if (!this.stift || this.tot) return; const { art, r, s, m } = this.pinsel, p = [...this.stift.p]; if (art === 'dazu') p[1] += r * .25; this.gel.pinsel(art, p, r, m, s, this.ziel0); this.erdeNeu(); this.uhr = setTimeout(zug, 60); }; zug(); }
  erdeNeu() { this.bkarte = null; for (const [n, x, z] of this.gel.holeNeu()) this.sz.land.setze(n, this.gel.netz(x, z)); this.male(); }
  /** Boden unter einem Ort: Gelände oder ein Teil. hoch: ab welcher Höhe gesucht wird */
  bodenbei(hoch, teile = true) {
    const sz = this.sz; this.bkarte ??= new Boden([...sz.land.st.values()].map(c => c.d), ERDE); const f = (x, z) => { let e = this.bkarte.treffer(x, z, hoch), t = teile ? sz.strahl3([x, hoch, z], [0, -1, 0], { keineErde: true }) : null; if (t && (t.t.deck < .5 || t.t.form === 14 || t.t.form === 15 || e && t.p[1] <= e.y)) t = null; if (t) e = { y: t.p[1], n: t.n, stoff: null }; if (!e) return null; e.wasser = sz.land.wasser(x, z); return e; };
    f.ufer = (x, z, y) => { for (const [a, b] of [[7, 0], [-7, 0], [0, 7], [0, -7], [4, 4], [-4, -4], [4, -4], [-4, 4]]) { const w = sz.land.wasser(x + a, z + b); if (w !== null && w > y - 2.2) return true; } return false; }; return f;
  }
  /** pinsel: {art: 'pflanzen', r, arten: Set, dichte, gross, hang, modus: 'malen' | 'einzeln' | 'weg'} */
  pflanzAnfang(h) {
    this.beet ??= new Beet(this.P.pflanzen); this.stift = h; const { modus } = this.pinsel; if (modus === 'einzeln') { const o = this.pinsel, L = [...o.arten], art = L[Math.floor(Math.random() * L.length)]; if (art) { const s = ARTEN[art].s; this.beet.dazu(art, { x: h.p[0], y: h.p[1] - (1 - h.n[1]) * .5, z: h.p[2], w: Math.random() * 6.283, s: (s[0] + Math.random() * (s[1] - s[0])) * o.gross, nx: o.hang ? h.n[0] : 0, nz: o.hang ? h.n[2] : 0 }); } this.beetNeu(); return; }
    const zug = () => { if (!this.stift || this.tot) return; const o = this.pinsel, p = this.stift.p; if (o.modus === 'weg') this.beet.weg(p, o.r, o.nurdiese ? o.arten : null); else streue(this.beet, imKreis(p, o.r, o.dichte, .16), this.bodenbei(p[1] + o.r + 4), { arten: o.arten, gross: o.gross, hang: o.hang }); this.beetNeu(); this.uhr = setTimeout(zug, 80); }; zug();
  }
  beetNeu() { for (const a of this.beet.neu) this.sz.pfl.arten(a, this.beet.M.get(a) || []); this.beet.neu.clear(); this.male(); }
  beetFertig() { this.ptext = this.P.pflanzen = this.beet.text(); this.sz.pfl.text = this.ptext; this.male(3); this.an.fertig(); }
  pinselEnde() { clearTimeout(this.uhr); this.stift = null; if (this.pinsel?.art === 'pflanzen') return this.beetFertig(); this.sz.land.aus = false; this.sz.land.graeser(); this.gtext = this.P.gelaende = this.gel.leer() ? '' : this.gel.text(); this.male(); this.an.fertig(); }
}
export { T, istHandy };
