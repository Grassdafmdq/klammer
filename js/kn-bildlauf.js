// Rechnet Bild-Knoten auf der Grafikkarte: im Spiel, in der Welt des Editors und für die kleinen Vorschaubilder.
import * as T from '../vendor/studio3d.js?v=1';
import { uebersetze, D } from './kn-bilder.js';
import { knbild } from './kn-stoff.js';
const VS = 'in vec3 position;in vec2 uv;out vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}', KOPF = 'precision highp float;precision highp int;precision highp sampler2D;\n#define varying in\n#define texture2D texture\nout highp vec4 kFrag;\n#define gl_FragColor kFrag\n';
const KOPIE = `varying vec2 u;uniform sampler2D t0;uniform float kAus;void main(){vec3 r=max(texture2D(t0,u).rgb,vec3(0.));if(kAus>.5){r=min(r,vec3(1.));r=mix(r*12.92,1.055*pow(r,vec3(1./2.4))-.055,step(vec3(.0031308),r))+(fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))))-.5)/255.;}gl_FragColor=vec4(r,1.);}`;
const E4 = new T.Matrix4();
export class Bildlauf {
  constructor(r) { this.r = r; this.q = new T.FullScreenQuad(); this.mats = new Map(); this.becken = new Map(); this.rk = new Map(); this.takt = 0; this.geo = new T.PlaneGeometry(2, 2); this.cam = new T.OrthographicCamera(-1, 1, 1, -1, 0, 1); }
  weg() { for (const e of this.mats.values()) e.m.dispose(); this.mats.clear(); for (const L of this.becken.values()) for (const t of L) t.dispose(); this.becken.clear(); for (const p of this.rk.values()) for (const t of p) t.dispose(); this.rk.clear(); this.q.dispose(); this.geo.dispose(); }
  // Zwischenbilder werden wiederverwendet, sobald sie niemand mehr braucht
  neuRT(w, h, mip) { return new T.WebGLRenderTarget(w, h, { type: T.HalfFloatType, depthBuffer: false, generateMipmaps: !!mip, minFilter: mip ? T.LinearMipmapLinearFilter : T.LinearFilter, magFilter: T.LinearFilter }); }
  nimm(w, h, mip) { w = Math.max(1, Math.round(w)); h = Math.max(1, Math.round(h)); const k = `${w}x${h}${mip ? 'm' : ''}`; let L = this.becken.get(k); if (!L) this.becken.set(k, L = []); const t = L.pop() || this.neuRT(w, h, mip); t.kKey = k; return t; }
  gib(t) { const L = this.becken.get(t.kKey); if (L) { L.push(t); L.zeit = this.takt; } else t.dispose(); }
  pflege() { this.takt++; if (this.takt % 60) return; for (const [k, L] of this.becken) if (this.takt - (L.zeit || 0) > 180) { for (const t of L) t.dispose(); this.becken.delete(k); } for (const [k, p] of this.rk) if (this.takt - p.zeit > 180) { for (const t of p) t.dispose(); this.rk.delete(k); } if (this.mats.size > 260) for (const [c, e] of this.mats) { if (this.mats.size < 200) break; if (this.takt - e.zeit > 600) { e.m.dispose(); this.mats.delete(c); } } }
  mat(p) {
    let e = this.mats.get(p.code); if (e) return e; const V2 = () => ({ value: new T.Vector2() }), M4 = () => ({ value: new T.Matrix4() }), u = { kU: { value: p.werte }, kPx: V2(), kE: V2(), kNf: V2(), kAs: { value: 1 }, zeit: { value: 0 }, kGe: { value: 1 }, kAus: { value: 0 }, tT: { value: null }, kPi: M4(), kCw: M4(), kAl: M4(), kJe: M4(), kSo: { value: new T.Vector3() } }; for (const [t] of p.ein) u[t] = { value: null }; for (const i of p.bild || []) u['kBi' + i] = { value: null };
    this.mats.set(p.code, e = { u, bereit: false, zeit: this.takt, m: new T.RawShaderMaterial({ glslVersion: T.GLSL3, vertexShader: VS, fragmentShader: KOPF + p.code, uniforms: u, depthTest: false, depthWrite: false, toneMapped: false }) }); return e;
  }
  /** Knotenplan vorbereiten. Gleiche Schritte teilen sich ein Programm */
  plan(M, o = {}) { const X = uebersetze(M, o); X.id = M.id || M.name || ''; return X; }
  /** Sind alle Programme fertig übersetzt? Fehlende werden im Hintergrund gebaut */
  bereit(X, fertig) {
    const L = X.P.map(p => this.mat(p)), F = L.filter(e => !e.bereit && !e.kommt); if (F.length) { const g = new T.Group(), da = f => { if (f) console.warn(f); for (const e of F) { e.kommt = false; e.bereit = true; } const W = this.warten || []; this.warten = W.filter(w => !w[0].every(e => e.bereit)); for (const w of W) if (!this.warten.includes(w)) w[1](); }; for (const e of F) { e.kommt = true; const n = new T.Mesh(this.geo, e.m); n.frustumCulled = false; g.add(n); } const alt = this.r.getRenderTarget(); this.r.setRenderTarget(null); this.r.compileAsync(g, this.cam).then(() => da(), da); this.r.setRenderTarget(alt); }
    if (L.every(e => e.bereit)) return true; if (fertig) (this.warten ??= []).push([L, fertig]); return false;
  }
  /** neue Werte ohne neu zu übersetzen: Attribute aus dem Skript */
  werte(X, par) { for (const p of X.P) for (const [n, t, i, c] of p.par) { const v = par?.[n]; if (v === undefined) continue; const w = t === 'f' ? [typeof v === 'boolean' ? +v : +v || 0] : typeof v === 'string' ? new T.Color(v).toArray() : v; for (let j = 0; j < w.length && j < 3; j++) p.werte[i * 4 + c + j] = +w[j] || 0; } }
  setze(e, p, E, da, ge, aus) {
    const u = e.u; e.zeit = this.takt; u.kU.value = p.werte; u.kPx.value.set(1 / E.w, 1 / E.h); u.kE.value.set(E.h / 1080 / E.w, 1 / 1080); u.kAs.value = E.w / E.h; u.zeit.value = E.zeit; u.kGe.value = ge; u.kAus.value = aus; u.tT.value = E.T; const c = E.cam; if (c) { u.kNf.value.set(c.near, c.far); u.kPi.value.copy(c.projectionMatrixInverse); u.kCw.value.copy(c.matrixWorld); u.kAl.value.copy(E.alt || E4); u.kJe.value.copy(E.jetzt || E4); } u.kSo.value.set(...(E.sonne || [.5, .8, 0])); for (const [t, q] of p.ein) u[t].value = da(q); (p.bild || []).forEach(i => { u['kBi' + i].value = knbild(E.X.bilder[i]); }); e.m.uniformsNeedUpdate = true;
  }
  lauf(e, ziel) { this.q.material = e.m; this.r.setRenderTarget(ziel); this.q.render(this.r); }
  /**
   * Alle Rechenschritte eines Plans. E: {S: Bild, T: Tiefe, cam, w, h, zeit, sonne, alt, jetzt, gewicht, zweck}
   * ziel: wohin das Ergebnis geht (null = Leinwand), codiert: gleich als Bildschirmfarbe schreiben
   */
  zeichne(X, E, ziel = null, codiert = false) {
    E = { ...E, X }; const n = X.P.length - 1, Z = [], letzt = X.P.map(() => -1); X.P.forEach((p, i) => { for (const [, q] of p.ein) if (typeof q === 'number') letzt[q] = i; }); let F = null; if (X.rueck) { const k = `${X.id}|${E.zweck || ''}`; F = this.rk.get(k); if (F && (F[0].width !== E.w || F[0].height !== E.h)) { for (const t of F) t.dispose(); F = null; } if (!F) { this.rk.set(k, F = [this.neuRT(E.w, E.h), this.neuRT(E.w, E.h)]); F.neu = true; } F.zeit = this.takt; }
    const da = q => (q === 'S' ? E.S : q === 'F' ? (F && !F.neu ? F[0].texture : E.S) : Z[q].texture);
    X.P.forEach((p, i) => { const e = this.mat(p), ende = i === n; let t; if (ende) t = F ? F[1] : ziel; else t = Z[i] = this.nimm(E.w * p.g, E.h * p.g, p.mip); this.setze(e, p, E, da, ende ? E.gewicht ?? 1 : 1, ende && !F && codiert ? 1 : 0); this.lauf(e, t); e.bereit = true; for (const [, q] of p.ein) if (typeof q === 'number' && letzt[q] === i && Z[q]) { this.gib(Z[q]); Z[q] = null; } });
    for (const t of Z) if (t) this.gib(t); if (F) { F.reverse(); F.neu = false; const p = { code: KOPIE, ein: [['t0', 0]], werte: new Float32Array(4) }, e = this.mat(p); this.setze(e, p, E, () => F[0].texture, 1, codiert ? 1 : 0); this.lauf(e, ziel); }
  }
  /** mehrere Pläne nacheinander, der nächste bekommt das Bild des vorigen */
  reihe(L, E, ziel = null, codiert = false) { let S = E.S, alt = null; L.forEach(([X, ge], i) => { const ende = i === L.length - 1, t = ende ? ziel : this.nimm(E.w, E.h); this.zeichne(X, { ...E, S, gewicht: ge }, t, ende && codiert); if (alt) this.gib(alt); alt = ende ? null : t; S = t?.texture; }); this.pflege(); }
  /** nur kopieren, zum Beispiel für den Vergleich ohne Knoten */
  kopiere(S, E, ziel = null, codiert = true) { const p = { code: KOPIE, ein: [['t0', 'S']], werte: new Float32Array(4) }, e = this.mat(p); this.setze(e, p, { ...E, X: {} }, () => S, 1, codiert ? 1 : 0); this.lauf(e, ziel); }
  /** eigenen Code prüfen. Ergibt [[Knoten, Zeile, Meldung], …] */
  pruefe(M) {
    const L = M.k.filter(k => k.a === 'Custom' && !k.aus); if (!L.length) return []; const X = this.plan(M), gl = this.r.getContext(), R = []; for (const p of X.P) { if (!p.code.includes('#line 1')) continue; const s = gl.createShader(gl.FRAGMENT_SHADER); gl.shaderSource(s, '#version 300 es\n' + KOPF + p.code); gl.compileShader(s); const ok = gl.getShaderParameter(s, gl.COMPILE_STATUS), log = ok ? '' : gl.getShaderInfoLog(s) || ''; gl.deleteShader(s); if (ok) continue; for (const z of log.split('\n')) { const m = /ERROR: \d+:(\d+): (.*)/.exec(z); if (!m) continue; const n = +m[1]; R.push(n >= 10000 ? [Math.floor((n - 10000) / 100), Math.max(1, (n - 10000) % 100 - 1), m[2].trim()] : [L[0].i, 0, m[2].trim()]); } if (!R.length) R.push([L[0].i, 0, log.slice(0, 200)]); } return R;
  }
}
export { D };
