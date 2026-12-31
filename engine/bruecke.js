// Verbindung zwischen Lernprogramm (Worker) und Oberfläche. Live läuft sie über gemeinsamen Speicher, im Test simuliert.
export const S = { FRAME: 0, IN: 1, INLEN: 2, MX: 3, MY: 4, MB: 5, WHEEL: 6, LX: 7, LY: 8, CL: 9, CR: 10, W: 11, H: 12, HOVER: 13, EVW: 14, EVR: 15, TXT: 16, BILD: 18, PAUSE: 19, KEY: 20, PRESS: 520, EV: 1100, EVN: 128, BYTES: 8192, TEXTS: 40000, SIZE: 65536 };
export class Halt extends Error { constructor() { super('halt'); this.name = 'Halt'; } }
const dec = new TextDecoder(), enc = new TextEncoder();
export class Bruecke {
  /** opt: {sab, test, inputs:[...], scen:{frames, keys:[[code,a,b]], clicks:[[x,y,f,id]], halte:[[Maustaste,a,b]], maus:[[a,b,dx,dy]]}} */
  constructor(opt) {
    this.o = opt; this.test = !!opt.test; this.i = opt.sab ? new Int32Array(opt.sab) : null; this.b = opt.sab ? new Uint8Array(opt.sab) : null;
    this.out = ''; this.frames = []; this.n = 0; this.t0 = performance.now(); this.now = 0; this.last = this.t0; this.fps = 60; this.inputs = [...(opt.inputs || [])]; this.pressBase = this.i ? this.i.slice(S.PRESS, S.PRESS + 400) : null; this.click = this.i ? [this.i[S.CL], this.i[S.CR]] : [0, 0];
    this.look = this.i ? [this.i[S.LX], this.i[S.LY]] : [0, 0]; this.wheel = this.i ? this.i[S.WHEEL] : 0; this.edge = new Set(); this.downPrev = new Set(); this.up = new Set(); this.buf = ''; this.lastFlush = 0; this.clicked = [0, 0]; this.dLook = [0, 0]; this.dWheel = 0;
    this.scen = opt.scen || { frames: 90 }; this.htmlOut = null; this.clock0 = Date.now(); this.lines = 0; this.frei = 60; this.lastW = 0;
    if (this.i) { this.i[S.EVR] = this.i[S.EVW]; }
  }
  /** Die ersten Ausgaben gehen sofort raus, erst bei einer Flut wird gebündelt. */
  write(s, err) {
    this.out += s; if (this.test) { if (this.out.length > 400000) { this.bild ??= this.out.startsWith('P3'); if (!this.bild || this.out.length > 9e6) throw new Halt(); } return; } // startsWith nur einmal, sonst wird es bei großen Bildern zäh
    this.buf += (err ? '\x02' + s + '\x03' : s); const t = performance.now(); this.frei = Math.min(60, this.frei + (t - this.lastW) * .06); this.lastW = t; if (this.frei >= 1 || t - this.lastFlush > 40 || this.buf.length > 4000) { this.frei--; this.flush(); }
    if (this.out.length > 9e6) { this.flush(); postMessage({ t: 'zuviel' }); throw new Halt(); }
  }
  flush() { if (this.buf) { postMessage({ t: 'out', s: this.buf }); this.buf = ''; } this.lastFlush = performance.now(); }
  ms() { return this.test ? this.now : performance.now() - this.t0; }
  date() { return this.test ? 1.8e12 + this.now : Date.now(); }
  sleep(ms) { if (this.test) { this.now += ms; return; } this.flush(); if (!this.i || ms <= 0) return; const end = performance.now() + ms; let r; while ((r = end - performance.now()) > 0.5) Atomics.wait(this.i, S.TXT + 1, 0, r); }
  /** eine Zeile von der Tastatur, null am Ende der Eingabe */
  input(prompt) {
    if (prompt) this.write(prompt);
    if (this.test || !this.i) { const v = this.inputs.length ? this.inputs.shift() : null; if (v !== null && this.o.echo) this.write(v + '\n'); return v; }
    this.flush(); if (this.inputs.length) { const v = this.inputs.shift(); this.write(v + '\n'); return v; }
    Atomics.store(this.i, S.IN, 1); postMessage({ t: 'in' }); while (Atomics.load(this.i, S.IN) === 1) Atomics.wait(this.i, S.IN, 1, 1000);
    if (this.i[S.IN] === 3) { this.i[S.IN] = 0; return null; } const s = dec.decode(this.b.slice(S.BYTES, S.BYTES + this.i[S.INLEN])); this.i[S.IN] = 0; this.out += s + '\n'; return s;
  }
  /** ein Bild abschicken und auf das nächste warten; gibt die vergangene Zeit in Sekunden, 0 am Ende */
  frame(ops) {
    this.n++;
    if (this.test) { this.frames.push(ops); if (this.n >= this.scen.frames) return 0; this.now += 1000 / 60; this.poll(); return 1 / 60; }
    this.flush(); postMessage({ t: 'f', ops });
    // Die ersten zwei Bilder dauern (Laden, Shader). Die Uhr läuft erst, wenn man sie wirklich sieht. BILD: 0 niemand meldet, 1 noch keins, 2 eins ...
    if (this.n < 3) { const a = performance.now(); while (this.i[S.BILD] > 0 && Atomics.load(this.i, S.BILD) <= this.n && performance.now() - a < 9000) Atomics.wait(this.i, S.BILD, this.n, 200); const w = performance.now() - a; this.t0 += w; this.last = Math.min(performance.now(), this.last + w); }
    const gap = 1000 / this.fps - 4; let t;
    // PAUSE: 0 läuft, 1 angehalten (jeder Schubs ist genau ein Bild), 2 läuft gleich wieder. Die Uhr steht so lange.
    let p; for (;;) { const c = Atomics.load(this.i, S.FRAME), w = Atomics.wait(this.i, S.FRAME, c, 250); t = performance.now(); p = Atomics.load(this.i, S.PAUSE); if (p === 1 && w === 'timed-out') continue; if (p || t - this.last >= gap) break; }
    if (p) { this.t0 += t - this.last - 1000 / 60; this.last = t; Atomics.compareExchange(this.i, S.PAUSE, 2, 0); this.poll(); return 1 / 60; }
    const dt = Math.min(0.1, (t - this.last) / 1000); this.last = t; this.poll(); return Math.max(dt, 0.001);
  }
  held(code) { if (this.test) return (this.scen.keys || []).some(([k, a, b]) => k === code && this.n >= a && this.n < b); return this.i ? this.i[S.KEY + code] > 0 : false; }
  poll() {
    this.edge.clear(); this.up.clear();
    const now = new Set(); if (this.test) { for (const [k] of this.scen.keys || []) if (this.held(k)) now.add(k); for (const k of now) if (!this.downPrev.has(k)) this.edge.add(k); }
    else for (let k = 0; k < 400; k++) { if (this.i[S.KEY + k] > 0) now.add(k); const p = this.i[S.PRESS + k]; if (p !== this.pressBase[k]) { this.pressBase[k] = p; this.edge.add(k); } }
    for (const k of this.downPrev) if (!now.has(k)) this.up.add(k); for (const k of this.edge) if (!now.has(k) && !this.downPrev.has(k)) this.up.add(k); this.downPrev = now;
    if (this.test) { const c = (this.scen.clicks || []).find(c => c[2] === this.n); this.clicked = [c && !c[3] ? 1 : 0, 0]; if (c) this.mpos = [c[0], c[1]]; for (const [b, a] of this.scen.halte || []) if (a === this.n) this.clicked[b]++; this.dLook = [0, 0]; for (const [a, z, x, y] of this.scen.maus || []) if (this.n >= a && this.n < z) { this.dLook[0] += x; this.dLook[1] += y; } }
    else { const a = this.i[S.CL], b = this.i[S.CR]; this.clicked = [a - this.click[0], b - this.click[1]]; this.click = [a, b]; const x = this.i[S.LX], y = this.i[S.LY]; this.dLook = [x - this.look[0], y - this.look[1]]; this.look = [x, y]; const w = this.i[S.WHEEL]; this.dWheel = w - this.wheel; this.wheel = w; }
    this.mauf = [0, 1].map(b => { const an = this.mdown(b), war = (this.mvor ??= [false, false])[b]; this.mvor[b] = an || this.clicked[b] > 0; return war && !an && !this.clicked[b]; });
  }
  mouse() { return this.test ? (this.mpos || [0, 0]) : [this.i[S.MX], this.i[S.MY]]; }
  mdown(b = 0) { return this.test ? (this.scen.halte || []).some(h => h[0] === b && this.n >= h[1] && this.n < h[2]) || !!(this.scen.clicks || []).find(c => !c[3] && this.n >= c[2] && this.n < c[2] + 4) && !b : !!(this.i[S.MB] & (1 << b)); }
  hover() { return this.test ? 0 : this.i[S.HOVER]; }
  /** Klicks auf Objekte und Knöpfe: [[Art, id, Text]] */
  events() {
    if (this.test) return (this.scen.clicks || []).filter(c => c[2] === this.n && c[3]).map(c => [c[3], c[4], c[5] || '']);
    const r = []; while (this.i[S.EVR] !== this.i[S.EVW]) { const k = S.EV + (this.i[S.EVR] % S.EVN) * 3; const kind = this.i[k], id = this.i[k + 1], len = this.i[k + 2]; r.push([kind, id, len > 0 ? dec.decode(this.b.slice(S.TEXTS, S.TEXTS + len)) : '']); this.i[S.EVR]++; } return r;
  }
}
let cv; export function breite(text, size, font = 'sans-serif', bold = false) { try { cv ??= new OffscreenCanvas(8, 8).getContext('2d'); cv.font = `${bold === true ? 'bold' : bold || 400} ${size}px ${font}`; return cv.measureText(text).width; } catch { return text.length * size * 0.52; } }
export async function laden(url, was, zip) {
  const r = await fetch(url); if (!r.ok) throw new Error(`${was}: ${r.status}`); const total = +r.headers.get('content-length') || 0; let n = 0, t = 0;
  const p = new TransformStream({ transform(c, k) { n += c.length; const now = performance.now(); if (now - t > 80) { t = now; postMessage({ t: 'lade', was, n, total }); } k.enqueue(c); } });
  let s = r.body.pipeThrough(p); if (zip) s = s.pipeThrough(new DecompressionStream('gzip')); return new Response(s, { headers: { 'content-type': url.pathname?.includes('.wasm') ? 'application/wasm' : 'application/octet-stream' } });
}
