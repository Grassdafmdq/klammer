// Spielleiste des Studios: ab hier spielen, Simulieren, Pause, Einzelbild, freie Kamera und Geräte-Vorschau.
import { ic } from './zeichen.js';
import { T } from './szene.js';
import * as Ton from './klang.js';
import { store } from './speicher.js';
import { S } from '../engine/bruecke.js';
/** Name, Breite, Höhe, Bildschirmtasten */
export const GERAETE = { pc: ['PC, 16:9', 960, 540, false], breit: ['Ultrabreit, 21:9', 1260, 540, false], iphone: ['iPhone quer', 844, 390, true], iphoneh: ['iPhone hochkant', 390, 844, true], android: ['Android quer', 915, 412, true], androidh: ['Android hochkant', 412, 915, true], ipad: ['iPad quer', 1024, 768, true], ipadh: ['iPad hochkant', 768, 1024, true], konsole: ['Fernseher, 1080p', 1920, 1080, false] };
export const geraet = () => (GERAETE[store.get('studiogeraet')] ? store.get('studiogeraet') : 'pc');
export const geraetemenue = f => Object.entries(GERAETE).map(([k, g]) => [g[3] ? 'handy' : 'schirm', g[0], () => { store.set('studiogeraet', k); f(k); }, `${g[1]} × ${g[2]}`, geraet() === k]);
const kl = (v, a, b) => Math.max(a, Math.min(b, v)), QA = new T.Quaternion(), EU = new T.Euler(0, 0, 0, 'YXZ'), V = new T.Vector3();

/** Fliegt durch das laufende oder angehaltene Spiel. Solange sie an ist, bekommt das Spiel keine Eingaben. */
export class FreiKamera {
  constructor(b, sag) {
    this.b = b; this.sz = b.sb.sz; this.sag = sag; this.tasten = new Set(); this.flug = 1; this.eil = 0; const c = this.sz.cam; EU.setFromQuaternion(c.quaternion); this.gier = EU.y; this.neig = kl(EU.x, -1.55, 1.55); this.pos = c.position.clone(); this.K = [c.position.toArray(), c.quaternion.toArray().slice(0, 4), c.fov]; this.sperre = b.lock; if (b.lock) b.sperre(false); if (b.i) { for (let k = 0; k < 400; k++) b.i[S.KEY + k] = 0; b.i[S.MB] = 0; } b.fk = this;
    const e = this.e = document.createElement('div'); e.className = 'fkam'; e.tabIndex = 0; e.setAttribute('aria-label', 'Freie Kamera'); b.root.append(e); e.focus({ preventScroll: true }); const f = new Map(); let l = null, weit = 0; const mitte = () => { const p = [...f.values()]; return [p.reduce((a, q) => a + q[0], 0) / p.length, p.reduce((a, q) => a + q[1], 0) / p.length]; }, abst = () => { const p = [...f.values()]; return p.length < 2 ? 0 : Math.hypot(p[0][0] - p[1][0], p[0][1] - p[1][1]); };
    e.onpointerdown = q => { q.stopPropagation(); e.focus({ preventScroll: true }); f.set(q.pointerId, [q.clientX, q.clientY]); try { e.setPointerCapture(q.pointerId); } catch { } l = mitte(); weit = abst(); }; e.onpointermove = q => { if (!f.has(q.pointerId)) return; q.stopPropagation(); f.set(q.pointerId, [q.clientX, q.clientY]); const m = mitte(), dx = m[0] - l[0], dy = m[1] - l[1]; l = m; if (f.size > 1) { const w = abst(); this.schieb(-dx * .06, dy * .06, weit && w ? (w - weit) * .08 : 0); weit = w; } else { this.gier -= dx * .0042; this.neig = kl(this.neig - dy * .0042, -1.55, 1.55); } this.neu = true; }; e.onpointerup = e.onpointercancel = q => { q.stopPropagation(); f.delete(q.pointerId); if (f.size) { l = mitte(); weit = abst(); } };
    e.oncontextmenu = q => { q.preventDefault(); q.stopPropagation(); }; e.addEventListener('wheel', q => { q.preventDefault(); q.stopPropagation(); this.flug = kl(this.flug * (q.deltaY < 0 ? 1.18 : .85), .1, 12); this.sag?.(`Tempo ${Math.round(this.flug * 10) / 10}`); }, { passive: false });
    const N = { KeyW: 'v', ArrowUp: 'v', KeyS: 'z', ArrowDown: 'z', KeyA: 'l', ArrowLeft: 'l', KeyD: 'r', ArrowRight: 'r', KeyE: 'h', Space: 'h', KeyQ: 't', ShiftLeft: 's', ShiftRight: 's' }; e.onkeydown = q => { const k = N[q.code]; if (!k || q.ctrlKey || q.metaKey || q.altKey) return; q.preventDefault(); q.stopPropagation(); this.tasten.add(k); }; e.onkeyup = q => { const k = N[q.code]; if (k) { this.tasten.delete(k); q.stopPropagation(); } }; e.onblur = () => this.tasten.clear();
    const lauf = t => { if (this.tot) return; this.raf = requestAnimationFrame(lauf); const dt = Math.min(.1, (t - (this.t0 || t)) / 1000); this.t0 = t; this.fliege(dt); if (this.steht?.() && this.neu) { this.neu = false; this.stell(); this.sz.bild(0); b.sb.schilder(); } }; this.raf = requestAnimationFrame(lauf);
  }
  /** Bildschirmtasten vom Handy lenken jetzt die Kamera */
  taste(c, an) { const k = { 87: 'v', 265: 'v', 83: 'z', 264: 'z', 65: 'l', 263: 'l', 68: 'r', 262: 'r', 32: 'h', 340: 's', 69: 'h', 81: 't' }[c]; if (k) an ? this.tasten.add(k) : this.tasten.delete(k); }
  schieb(x, y, z) { V.set(x, y, -z).applyQuaternion(QA.setFromEuler(EU.set(this.neig, this.gier, 0))); this.pos.add(V); this.neu = true; }
  fliege(dt) { const t = this.tasten, h = k => (t.has(k) ? 1 : 0), x = h('r') - h('l'), y = h('h') - h('t'), z = h('v') - h('z'); if (!x && !y && !z) { this.eil = 0; return; } this.eil = Math.min(3, this.eil + dt * .8); const v = (14 + this.eil * 14) * this.flug * (h('s') ? 3.2 : 1) * dt; this.schieb(x * v, y * v, z * v); }
  stell() { const c = this.sz.cam; c.position.copy(this.pos); c.quaternion.setFromEuler(EU.set(this.neig, this.gier, 0)); if (Math.abs(c.fov - 60) > .01) { c.fov = 60; c.updateProjectionMatrix(); } }
  weg() { if (this.tot) return; this.tot = true; cancelAnimationFrame(this.raf); this.e.remove(); const b = this.b; if (b.fk === this) b.fk = null; if (this.sperre) b.sperre(true); const K = this.K; if (K) this.sz.kamera(...K); }
}

/** Knöpfe über dem Spielfenster. o: {cpp(), neustart(), toast, menue} */
export class Spielleiste {
  constructor(feld, o) {
    this.f = feld; this.o = o; const h = feld.e.querySelector('header'), vor = h.querySelector('[data-a=stop]'), k = (n, i, t) => { const b = document.createElement('button'); b.dataset.sp = n; b.innerHTML = ic(i); this.titel(b, t); vor.before(b); return b; };
    this.p = k('pause', 'pause', 'Pause (F6)'); this.b = k('bild', 'bildv', 'Ein Bild weiter (F7)'); this.k = k('kamera', 'kamera', o.cpp() ? 'Freie Kamera (F8), in Unreal heißt das Eject' : 'Freie Kamera (Umschalt+P)'); this.g = k('geraet', 'handy', 'Gerät'); h.addEventListener('click', e => { const a = e.target.closest('[data-sp]')?.dataset.sp; if (a) this[a](e); }); this.neu();
  }
  titel(b, t) { b.title = t; b.setAttribute('aria-label', t); }
  get lauf() { return this.f.lauf; } get da() { return !!this.f.b?.sb && this.an; }
  /** Spiel gestartet oder zu Ende */
  los(an, sim) { this.an = an; if (this.ruht) { this.ruht = false; Ton.halt(false); } this.fk?.weg(); this.fk = null; this.sim = an && sim; this.neu(); }
  neu() { const a = !!this.an; this.p.hidden = this.b.hidden = this.k.hidden = !a; this.p.innerHTML = ic(this.ruht ? 'play' : 'pause'); this.titel(this.p, this.ruht ? 'Weiter (F6)' : 'Pause (F6)'); this.p.setAttribute('aria-pressed', !!this.ruht); this.b.disabled = !this.ruht; this.k.setAttribute('aria-pressed', !!this.fk); this.f.e.classList.toggle('ruht', !!this.ruht); const g = GERAETE[geraet()]; this.titel(this.g, `Gerät: ${g[0]}`); this.g.innerHTML = ic(g[3] ? 'handy' : 'schirm'); }
  pause() { if (!this.da || !this.lauf?.pause) return; this.ruht = !this.ruht; this.lauf.pause(this.ruht); Ton.halt(this.ruht); const s = this.f.b.sb; s.fest = this.ruht ? 1 / 60 : undefined; if (!this.ruht) s.sz.zuletzt = 0; this.neu(); if (!this.fk) this.f.b.root.focus({ preventScroll: true }); this.o.ruhe?.(this.ruht); }
  bild() { if (this.ruht) this.lauf.einzeln(); }
  kamera() { if (!this.da) return; if (this.fk) { if (this.sim) return this.o.toast('Beim Simulieren gibt es keine Figur, also bleibt die Kamera frei.'); this.fk.weg(); this.fk = null; if (this.ruht) { this.f.b.sb.sz.bild(0); this.f.b.sb.schilder(); } this.f.b.root.focus({ preventScroll: true }); } else this.frei(); this.neu(); }
  frei(o) { this.fk = new FreiKamera(this.f.b, this.o.toast); this.fk.steht = () => this.ruht; if (o) { this.fk.pos.set(...o.p); this.fk.gier = o.gier; this.fk.neig = o.neig; this.fk.stell(); } }
  geraet() { this.o.menue(this.g, [this.o.cpp() ? 'Vorschau auf' : 'Device', ...geraetemenue(() => { this.neu(); this.o.neustart(); })]); }
  /** vor dem ersten Bild: Fenster in der Größe des Geräts */
  fenster() { const [, w, h, tippt] = GERAETE[geraet()], b = this.f.b, r = b.root; b.groesse(w, h); r.dataset.geraet = tippt ? w > h ? 'quer' : 'hoch' : ''; r.classList.toggle('tablet', tippt && Math.min(w, h) > 500); this.f.tippt = tippt; }
}
