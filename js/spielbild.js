// Spielfenster des Studios: setzt die Bildbefehle aus Luau und C++ in 3D-Szene, Töne und Anzeigen um.
import { Szene, T } from './szene.js';
import { bildtextur } from './effekte.js';
import * as Ton from './klang.js';
import { male, TASTEN } from './buehne.js';
const el = (t, c, p, s) => { const e = document.createElement(t); if (c) e.className = c; if (s !== undefined) e.textContent = s; p?.append(e); return e; };
const einst = () => { try { return JSON.parse(localStorage.getItem('klammer.grafik')) || {}; } catch { return {}; } };
export class SpielBild {
  constructor(b) { this.b = b; const e = einst(); this.sz = new Szene(b.box3, { stufe: b.stufe ?? e.stufe ?? 'auto', still: b.still }); this.namen = new Map(); this.blasen = new Map(); this.adr = new Map(); this.neu(); b.onSzene?.(this.sz); }
  neu() { this.sz.leer(); this.sz.effektwelt(...(this.b.fxwelt || [])); this.sz.klang = this.b.still ? null : (t, p, endlos) => { const i = 'fx' + (this.exn = (this.exn || 0) + 1); setTimeout(() => Ton.spiele({ i, n: t.n, v: t.laut ?? 1, s: t.tempo ?? 1, l: !!endlos && t.einmal !== true, p, mi: 20, ma: 260 }), (t.verz || 0) * 1000); return i; }; this.sz.klangaus = i => Ton.stopp(i); this.sz.matte(this.b.mats); this.sz.pfl.setze(this.b.pflanzen); this.sz.bildkn(this.b.effekte); Ton.stille(); this.namen.clear(); this.blasen.clear(); this.flaeche = false; for (const [f, v] of this.b.vorlagen || []) this.sz.vorl.set(f, v); this.b.hud.classList.remove('ue'); }
  aus() { Ton.stille(); } weg() { this.aus(); this.sz.weg(); }
  bildadresse(n) { let a = this.adr.get(n); if (!a) { a = bildtextur(n, () => this.adr.delete(n)).image.toDataURL(); this.adr.set(n, a); } return a; }
  bild(ops, stumm) {
    const sz = this.sz, b = this.b; let D = null; const li = []; sz.geodrin = false; for (const o of ops) if (o[0] === 'geo') sz.geo(o[1], o[2], o[3]); else if (o[0] === 'kform' && b.knvorlage) sz.vorlage(o[1], b.knvorlage(o[2])); for (const o of ops) switch (o[0]) {
      case 'rbx': this.text(o[1]); break; case 'geo': case 'kform': break;
      case 'P': { const a = o[1]; for (let i = 0; i + 7 < a.length; i += 8) { const t = sz.t.get(a[i]); if (!t) continue; t.p = [a[i + 1], a[i + 2], a[i + 3]]; t.q = [a[i + 4], a[i + 5], a[i + 6], a[i + 7]]; sz.lageNeu(t); if (t.licht) sz.lichtneu = true; } break; }
      case 'weich': for (const w of o[1]) sz.fxe.weichkoerper(w); break; case 'weichweg': for (const id of o[1]) sz.fxe.weichWeg(id); break; case 'gl': sz.land.setze(o[1], o[2]); break;
      case '3l': li.push(o); break; case 'snd': break; case 'w': b.title = o[3]; break; case 'lock': b.sperre(!!o[1]); break; case 'cur': break;
      default: (D ??= []).push(o); }
    sz.linien(li); if (D || this.flaeche) { b.c.save(); b.c.setTransform(1, 0, 0, 1, 0, 0); b.c.clearRect(0, 0, b.cv.width, b.cv.height); b.c.restore(); b.hist = []; for (const o of D || []) if (o[0] !== 'c') { male(b.c, o, b); b.hist.push(o); } this.flaeche = !!D; }
    if (stumm || !b.still && sz.voll()) return; b.fk?.stell(); sz.bild(b.still ? 1 / 60 : this.fest); this.schilder(); if (b.ui.size) b.schilder(); const c = sz.cam, v = c.getWorldDirection(this.v ??= new T.Vector3()); for (const i of Ton.laeuft()) { const m = Ton.mit(i); if (m?.t) { const t = sz.t.get(m.t); if (t) Ton.ort(i, t.p); } } Ton.hoerer(c.position.toArray(), v.toArray(), [0, 1, 0]);
    if (b.werte) { const t = performance.now(); if (t - (this.wt || 0) > 400) { this.wt = t; b.werte.textContent = `${Math.round(1000 / Math.max(1, sz.ms))} FPS\n${sz.ms.toFixed(1)} ms\n${(sz.stats.d || 0).toLocaleString('de')} Dreiecke\n${sz.stats.a || 0} Aufrufe\n${sz.t.size} Teile`; } }
  }
  ton(o) { if (this.b.still) return; const t = o.t && this.sz.t.get(o.t); Ton.spiele({ ...o, p: t ? t.p : o.p || null }); }
  text(s) {
    const sz = this.sz, b = this.b; for (const z of s.split('\n')) { const a = z.split('\t'), rest = () => JSON.parse(z.slice(z.indexOf('\t') + 1)), rest2 = () => JSON.parse(z.slice(z.indexOf('\t', z.indexOf('\t') + 1) + 1)); switch (a[0]) {
      case 'o': sz.teil(+a[1], { form: +a[2], p: [+a[3], +a[4], +a[5]], q: [+a[6], +a[7], +a[8], +a[9]], s: [Math.max(.001, +a[10]), Math.max(.001, +a[11]), Math.max(.001, +a[12])], farbe: a[13].replace('!', ''), nurfarbe: a[13][0] === '!', deck: +a[14], stoff: a[15], glanz: +a[16], schatten: a[17] === '1', klick: +a[18], name: a[19], x: a[20] ? JSON.parse(a[20]) : null, attr: a[21] ? JSON.parse(a[21]) : null }); break;
      case 'x': sz.loesche(+a[1]); break; case 'fx': { const f = rest2(); if (f.k === 'Humanoid') { this.namensweg(+a[1]); this.namen.set(+a[1], f); } else sz.fx(+a[1], f); break; } case 'fw': this.namensweg(+a[1]); sz.fxWeg(+a[1]); break;
      case 'L': sz.lichtwerte(rest()); break; case 'K': { const k = [[+a[1], +a[2], +a[3]], [+a[4], +a[5], +a[6], +a[7]], +a[8]]; if (b.fk) b.fk.K = k; else sz.kamera(...k); break; } case 'lock': b.sperre(a[1] === '1'); break; case 'g': b.guiJson = rest(); b.baue(); break;
      case 'W': this.leiste(rest()); break; case 'pp': { const t = b.hud.querySelector('.taste'); t?.style.setProperty('--f', +a[1]); break; } case 'n': this.meldung(rest()); break; case 'bl': this.blase(+a[1], a.slice(2).join(' ')); break;
      case 'T': this.ton(rest()); break; case 'Tw': { const o = rest(); Ton.werte(o.i, o); break; } case 'Ts': Ton.stopp(+a[1], +a[2] || 0); break; case 'Tp': Ton.pause(+a[1]); break; case 'Tr': Ton.weiter(+a[1]); break;
      case 'ex': sz.fxe.explosion(+a[1], +a[2], +a[3], +a[4]); if (!b.still) Ton.spiele({ i: 'ex' + (this.exn = (this.exn || 0) + 1) % 4, n: 'knall', v: .8, s: .8 + Math.random() * .35, p: [+a[1], +a[2], +a[3]], mi: 24 }); break; case 'e': sz.fxe.stoss(+a[1], +a[2]); break; case 'an': sz.animiere(+a[1], a[2], a[3] !== '0', +a[4] || 1); break;
      case 'S': if (!b.still) b.piep?.(+a[1], +a[2]); break; case 'cmd': this.befehl(a[1] || ''); break; case 'lvl': b.levelwechsel?.(a[1], a.slice(2).join('\t')); break; case 'wk': sz.wack = Math.max(sz.wack, +a[1]); break; case 'blitz': sz.wetter.blitz(a[1] ? +a[1] : undefined); break; case '': break; default: b.hudzeile(a, z); } }
  }
  /** Konsolenbefehle, die das Bild betreffen */
  befehl(s) { const [k, w = ''] = s.toLowerCase().trim().split(/\s+/), sz = this.sz; if (k === 'viewmode') sz.setzeAnsicht({ lit: 'lit', unlit: 'unlit', wireframe: 'wireframe', brushwireframe: 'wireframe', worldnormal: 'normal', normal: 'normal', roughness: 'rauheit', nanite: 'nanite', lumen: 'lumen' }[w] || 'lit'); else if (k === 'stat') { const b = this.b; if (b.werte && w !== 'none') { b.werte.remove(); b.werte = null; } else if (w !== 'none') b.werte = el('div', 'stat3', b.hud); } else if (k === 'r.screenpercentage') sz.prozent?.(+w || 100); else if (k === 'r.nanite') sz.nanitAn?.(w !== '0'); }
  klick(u, v, rechts) { const b = this.b, h = this.sz.strahl(u, v), id = h?.id || 0; b.i[13] = id; if (!id) return; if (!rechts && h.seite) { const k = this.sz.fxe.knopf(id, h.seite, h.u, h.v); if (k) { b.ereignis(1, k); return; } } b.ereignis(rechts ? 8 : 2, id); }
  leiste(L) { const h = this.b.hud; let t = h.querySelector('.leiste3'); if (!L.length) { t?.remove(); return; } t ??= el('div', 'leiste3', h); t.textContent = ''; L.slice(0, 9).forEach((w, i) => { const k = el('button', w.an ? 'an' : '', t); el('i', '', k, i + 1); el('span', '', k, w.n); k.title = w.tip || w.n; k.onpointerdown = e => { e.preventDefault(); e.stopPropagation(); this.b.ereignis(7, w.id); }; }); }
  meldung(o) { const h = this.b.hud; const t = h.querySelector('.meld3') || el('div', 'meld3', h), m = el('div', '', t); el('b', '', m, o.t); el('span', '', m, o.s); setTimeout(() => m.remove(), (o.d || 5) * 1000); while (t.children.length > 4) t.firstChild.remove(); }
  blase(id, s) { this.blasen.get(id)?.e.remove(); const e = el('div', 'blase3', this.b.hud, s), o = { e, id }; this.blasen.set(id, o); setTimeout(() => { e.remove(); if (this.blasen.get(id) === o) this.blasen.delete(id); }, 4000 + s.length * 60); }
  namensweg(id) { const f = this.namen.get(id); if (f) { f.e?.remove(); this.namen.delete(id); } }
  schilder() { const sz = this.sz, b = this.b, leg = (e, p, f = 1) => { if (!p) { e.style.visibility = 'hidden'; return; } e.style.visibility = ''; e.style.transform = `translate(-50%,-100%) translate(${(p[0] * b.root.clientWidth).toFixed(1)}px,${(p[1] * b.root.clientHeight).toFixed(1)}px) scale(${Math.max(.55, Math.min(1, p[2] * f)).toFixed(2)})`; };
    for (const [id, f] of this.namen) { if (!f.e || f.e.p !== f.hp + '|' + f.name) { const e = el('div', 'name3', b.hud); el('b', '', e, f.name); if (f.hp < f.max) { const l = el('i', '', e); l.style.setProperty('--p', Math.max(0, f.hp / f.max)); } f.e = e; e.p = f.hp + '|' + f.name; } const p = f.art === 'None' ? null : sz.punkt(f.t, [0, 1.4, 0]); leg(f.e, p && p[3] < (f.weit || 100) ? p : null, 1.6); }
    for (const o of this.blasen.values()) leg(o.e, sz.punkt(o.id, [0, 1.9, 0]), 1.8); }
}
export { TASTEN };
