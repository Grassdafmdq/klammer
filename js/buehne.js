// Bühne: zeigt 2D-Befehle, 3D-Szenen und Roblox-Oberflächen und nimmt Tasten, Maus und Finger entgegen.
import { S } from '../engine/bruecke.js';
import { schrift, trenne } from './schriften.js';
const FONT = { mono: '"JetBrains Mono",monospace', sans: 'Arial,Helvetica,sans-serif' };
export const TASTEN = { Space: 32, Enter: 257, Escape: 256, Tab: 258, Backspace: 259, ArrowRight: 262, ArrowLeft: 263, ArrowDown: 264, ArrowUp: 265, ShiftLeft: 340, ShiftRight: 340, ControlLeft: 341, ControlRight: 341, AltLeft: 342 };
for (let i = 65; i < 91; i++) TASTEN['Key' + String.fromCharCode(i)] = i; for (let i = 0; i < 10; i++) TASTEN['Digit' + i] = 48 + i;
const el = (t, c, p) => { const e = document.createElement(t); if (c) e.className = c; p?.append(e); return e; };
let ton; const beep = (f, d) => { try { ton ??= new AudioContext(); const o = ton.createOscillator(), g = ton.createGain(); o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(.12, ton.currentTime); g.gain.exponentialRampToValueAtTime(.001, ton.currentTime + d); o.connect(g).connect(ton.destination); o.start(); o.stop(ton.currentTime + d); } catch { } };
/** Text mit Auszeichnung wie bei RichText: b, i, u, s, br, font mit color, size, face und transparency. Alles andere bleibt Text */
function reich(ziel, text) {
  ziel.textContent = ''; const zeichen = t => t.replace(/&(lt|gt|quot|apos|amp);/g, (_, k) => ({ lt: '<', gt: '>', quot: '"', apos: "'", amp: '&' })[k]), wo = [ziel]; let i = 0;
  for (const m of text.matchAll(/<(\/?)(b|i|u|s|uc|uppercase|sc|smallcaps|font|br|stroke)\b([^<>]*?)\/?>/gi)) {
    if (m.index > i) wo.at(-1).append(zeichen(text.slice(i, m.index))); i = m.index + m[0].length; const k = m[2].toLowerCase(); if (k === 'br') { wo.at(-1).append(document.createElement('br')); continue; }
    if (m[1]) { if (wo.length > 1) wo.pop(); continue; } const e = document.createElement('span'), a = n => (m[3].match(new RegExp(`${n}\\s*=\\s*["']([^"']*)["']`, 'i')) || [])[1];
    if (k === 'b') e.style.fontWeight = 800; if (k === 'i') e.style.fontStyle = 'italic'; if (k === 'u') e.style.textDecoration = 'underline'; if (k === 's') e.style.textDecoration = 'line-through'; if (k[0] === 'u' && k[1]) e.style.textTransform = 'uppercase'; if (k === 'sc' || k === 'smallcaps') e.style.fontVariant = 'small-caps';
    if (k === 'font') { const f = a('color'), g = a('size'), n = a('face'), d = a('transparency'), w = a('weight'); if (f && /^(#[\da-f]{3,8}|rgb\([\d\s,.]+\))$/i.test(f)) e.style.color = f; if (+g > 0) e.style.fontSize = Math.min(200, +g) + 'px'; if (n) [e.style.fontFamily, e.style.fontWeight] = schrift(n); if (w) e.style.fontWeight = { thin: 100, light: 300, regular: 400, medium: 500, semibold: 600, bold: 700, heavy: 900 }[w] || +w || ''; if (+d > 0) e.style.opacity = 1 - d; }
    if (k === 'stroke') { const f = a('color') || '#000'; if (/^#[\da-f]{3,8}$|^rgb\([\d\s,.]+\)$/i.test(f)) e.style.textShadow = `0 0 2px ${f},1px 1px 1px ${f},-1px -1px 1px ${f}`; } wo.at(-1).append(e); wo.push(e);
  }
  if (i < text.length) wo.at(-1).append(zeichen(text.slice(i)));
}
/** nur die ersten n Zeichen zeigen (MaxVisibleGraphemes) */
function kuerze(e, n) { for (const k of [...e.childNodes]) { if (k.nodeType === 3) { const z = [...k.data]; if (z.length > n) k.data = z.slice(0, n).join(''); n = Math.max(0, n - z.length); } else n = kuerze(k, n); } return n; }
export function male(c, o, st) {
  const f = (col, lw) => { if (lw > 0) { c.lineWidth = lw; c.strokeStyle = col; c.stroke(); } else { c.fillStyle = col; c.fill(); } };
  switch (o[0]) {
    case 'c': c.save(); c.setTransform(1, 0, 0, 1, 0, 0); if (st?.drei) c.clearRect(0, 0, c.canvas.width, c.canvas.height); else { c.fillStyle = o[1]; c.fillRect(0, 0, c.canvas.width, c.canvas.height); } c.restore(); break;
    case 'r': { let [, x, y, w, h, col, lw, r] = o; c.beginPath(); if (lw > 0) { x += lw / 2; y += lw / 2; w -= lw; h -= lw; } if (r > 0) c.roundRect(x, y, w, h, Math.min(r, Math.abs(w) / 2, Math.abs(h) / 2)); else c.rect(x, y, w, h); f(col, lw); break; }
    case 'rr': c.save(); c.translate(o[1], o[2]); c.rotate(o[7] * Math.PI / 180); c.fillStyle = o[8]; c.fillRect(-o[5], -o[6], o[3], o[4]); c.restore(); break;
    case 'gr': { const g = o[7] ? c.createLinearGradient(0, o[2], 0, o[2] + o[4]) : c.createLinearGradient(o[1], 0, o[1] + o[3], 0); g.addColorStop(0, o[5]); g.addColorStop(1, o[6]); c.fillStyle = g; c.fillRect(o[1], o[2], o[3], o[4]); break; }
    case 'e': c.beginPath(); c.ellipse(o[1], o[2], Math.max(0, Math.abs(o[3]) - (o[6] || 0) / 2), Math.max(0, Math.abs(o[4]) - (o[6] || 0) / 2), 0, 0, 7); f(o[5], o[6]); break;
    case 'a': c.beginPath(); c.ellipse(o[1], o[2], o[3], o[4], 0, o[5], o[6]); f(o[7], o[8] || 1); break;
    case 'l': c.beginPath(); c.lineCap = o[7] ? 'round' : 'butt'; c.moveTo(o[1], o[2]); c.lineTo(o[3], o[4]); f(o[5], Math.max(o[6], .5)); break;
    case 'p': { const p = o[1]; c.beginPath(); for (let i = 0; i < p.length; i += 2) c[i ? 'lineTo' : 'moveTo'](p[i], p[i + 1]); if (o[4]) c.closePath(); c.lineJoin = 'round'; f(o[2], o[3]); break; }
    case 't': { const [name, text] = trenne(String(o[1])), [fam, dick] = name ? schrift(name) : [FONT[o[7]] || FONT.sans, o[8] ? 700 : 400]; c.font = `${dick} ${o[4]}px ${fam}`; c.textBaseline = 'top'; c.textAlign = ['left', 'center', 'right'][o[6]] || 'left'; c.fillStyle = o[5]; text.split('\n').forEach((z, i) => c.fillText(z, o[2], o[3] + i * o[4] * 1.2)); break; }
    case 's': { const [, x, y, w, h, a, tr, ops] = o; c.save(); c.translate(x, y); c.globalAlpha *= a; if (tr) { if (tr[0]) { c.translate(w / 2, h / 2); c.rotate(tr[0]); c.translate(-w / 2, -h / 2); } c.scale(tr[1], tr[2]); } if (!tr) { c.beginPath(); c.rect(0, 0, w, h); c.clip(); } for (const q of ops) male(c, q, st); c.restore(); break; }
    case 'm': c.save(); c.translate(o[1], o[2]); c.rotate(o[5] * Math.PI / 180); c.scale(o[6], o[6]); c.translate(-o[3], -o[4]); break;
    case 'm-': c.restore(); break;
    case 'px': { const b = st.pix[o[1]] ||= Object.assign(document.createElement('canvas'), { width: o[2], height: o[3] }); const d = o[4] instanceof Uint8Array ? o[4] : new Uint8Array(Object.values(o[4])); b.getContext('2d').putImageData(new ImageData(new Uint8ClampedArray(d), o[2], o[3]), 0, 0); break; }
    case 'i': { const b = st.pix[o[1]]; if (!b) break; c.save(); c.globalAlpha = o[11]; c.imageSmoothingEnabled = b.width > 300; c.translate(o[6], o[7]); c.rotate(o[10] * Math.PI / 180); c.drawImage(b, o[2], o[3], o[4], o[5], 0, 0, o[8], o[9]); c.restore(); break; }
  }
}
export class Buehne {
  constructor(host, { still = false } = {}) {
    this.host = host; this.root = el('div', 'buehne', host); this.root.tabIndex = 0; this.root.setAttribute('role', 'application'); this.root.setAttribute('aria-label', 'Programmfenster'); this.box3 = el('div', 'b3', this.root); this.cv = el('canvas', 'b2', this.root); this.gui = el('div', 'bgui', this.root); this.hud = el('div', 'bhud', this.root); this.c = this.cv.getContext('2d');
    this.W = 960; this.H = 540; this.pix = {}; this.hist = []; this.drei = null; this.ui = new Map(); this.still = still; this.scale = 1; this.leaf = null; this.title = '';
    this.ro = new ResizeObserver(() => this.fit()); this.ro.observe(this.root); this.eingabe(); this.fit();
  }
  weg() { this.ro.disconnect(); this.sb?.aus(); this.d3?.weg(); this.root.remove(); this.tot = true; }
  groesse(w, h) { if (w === this.W && h === this.H) return; this.W = w; this.H = h; this.root.style.setProperty('--w', w); this.root.style.setProperty('--h', h); this.fit(); this.base(); }
  fit() {
    const w = this.root.clientWidth || this.W; this.scale = w / this.W; const d = Math.min(this.still ? 2 : devicePixelRatio || 1, 2.5), cw = Math.max(1, Math.round(this.W * this.scale * d)), ch = Math.max(1, Math.round(this.H * this.scale * d));
    if (cw !== this.cv.width || ch !== this.cv.height) { this.cv.width = cw; this.cv.height = ch; this.base(); for (const o of this.hist) male(this.c, o, this); } this.gui.style.transform = `scale(${this.scale})`; this.gui.style.width = this.W + 'px'; this.gui.style.height = this.H + 'px'; this.d3?.fit(this.root.clientWidth, this.root.clientHeight); if (this.sab) { this.i[S.W] = this.W; this.i[S.H] = this.H; }
  }
  base() { this.c.setTransform(this.cv.width / this.W, 0, 0, this.cv.height / this.H, 0, 0); }
  verbinde(sab) { this.sab = sab; this.i = sab ? new Int32Array(sab) : null; if (this.i) { this.i[S.W] = this.W; this.i[S.H] = this.H; this.i[S.MX] = this.W / 2; this.i[S.MY] = this.H / 2; } }
  neu() { this.sb?.neu(); this.hist = []; this.pix = {}; this.drei = null; this.d3?.leer(); this.box3.hidden = true; this.gui.textContent = ''; this.hud.textContent = ''; this.ui.clear(); this.lock = false; this.root.classList.remove('hat3'); this.base(); this.c.clearRect(0, 0, this.W, this.H); }
  async bild(ops) {
    if (this.tot) return; if (ops[0]?.[0] === 'rbx') return ops[0][2] ? this.studio(ops) : this.roblox(ops[0][1]);
    const drei = ops.some(o => o[0] === '3'); if (drei) await this.ab3();
    if (this.tot) return; let in3 = false; const L = drei ? [] : null; if (drei) this.drei = true;
    if (drei) { this.c.save(); this.c.setTransform(1, 0, 0, 1, 0, 0); this.c.clearRect(0, 0, this.cv.width, this.cv.height); this.c.restore(); this.hist = []; }
    for (const o of ops) switch (o[0]) {
      case 'w': this.groesse(o[1], o[2]); this.title = o[3]; this.onTitle?.(o[3]); break; case 'lock': this.sperre(!!o[1]); break; case 'snd': beep(o[1], o[2]); break;
      case 'cur': this.hud.innerHTML = o[1].map(([x, y, w, f, g]) => `<svg viewBox="-12 -12 24 24" style="left:${x / this.W * 100}%;top:${y / this.H * 100}%;width:${24 * g * this.scale}px;transform:translate(-50%,-50%) rotate(${w}deg)"><path d="M9 0-7 7-3 0-7-7Z" fill="${/^[#\w]+$/.test(f) ? f : '#000'}"/></svg>`).join(''); break;
      case '3': case 'o': case 'x': case 'on': case '3e': case '3l': case '3g': case 'env': case 'tag': L?.push(o); break;
      case 'c': if (drei && !this.hatC) { L.push(['bg', o[1]]); break; } this.hist = this.hist.filter(q => q[0] === 'px'); male(this.c, o, this); this.hist.push(o); break;
      default: male(this.c, o, this); this.hist.push(o); if (this.hist.length > 30000) this.hist.splice(0, 5000);
    }
    if (drei) this.d3.bild(L);
  }
  async ab3() { if (this.sb) { this.sb.weg(); this.sb = this.d3 = this.d3p = null; } if (!this.d3) { this.d3p ??= import('./drei.js').then(m => { if (!this.tot) { this.d3 = new m.Drei(this.box3, this); this.d3.fit(this.root.clientWidth, this.root.clientHeight); } }); await this.d3p; } this.box3.hidden = false; this.root.classList.add('hat3'); }
  /** Bild aus dem Studio: eigener Zeichner mit echter Physik, Licht und Effekten */
  async studio(ops) {
    if (!this.sb) { this.sbp ??= import('./spielbild.js').then(m => { if (this.tot) return; if (this.d3) { this.d3.weg(); this.d3p = null; } this.sb = new m.SpielBild(this); this.d3 = this.sb.sz; this.d3.fit(this.root.clientWidth, this.root.clientHeight); }); (this.warte ??= []).push(ops); await this.sbp; this.box3.hidden = false; this.root.classList.add('hat3'); const w = this.warte; this.warte = null; if (this.tot || !w) return; this.sb.warte = null; for (let i = 0; i < w.length; i++) this.sb.bild(w[i], i < w.length - 1); return; } this.box3.hidden = false; this.root.classList.add('hat3'); this.sb.bild(ops);
  }
  async roblox(s) {
    await this.ab3(); if (this.tot) return; const L = [];
    for (const z of s.split('\n')) { const a = z.split('\t'); switch (a[0]) {
      case 'o': L.push(['o', +a[1], +a[2], +a[3], +a[4], +a[5], +a[6], +a[7], +a[8], +a[9], +a[10], +a[11], +a[12], a[13], +a[14], +a[15], 0, null, null, a[16], a[17]]); break; case 'x': L.push(['x', +a[1]]); break;
      case 'k': L.push(['3', +a[1], +a[2], +a[3], +a[4], +a[5], +a[6], 0, 1, 0, +a[7] * .72, 0]); break; case 'l': L.push(['tag', +a[1], +a[2], +a[3], a[4], a[5]]); break;
      case 'g': this.guiJson = JSON.parse(z.slice(2)); this.baue(); break; case 'S': beep(+a[1], +a[2]); break; default: this.hudzeile(a, z);
    } }
    this.d3.bild(L); if (this.ui.size) this.schilder();
  }
  /** Rangliste, Leben und Taste zum Benutzen */
  piep(f, d) { beep(f, d); }
  hudzeile(a) {
    switch (a[0]) {
      case 'b': { let t = this.hud.querySelector('.rang'); if (a.length < 3) { t?.remove(); break; } t ??= el('div', 'rang', this.hud); t.textContent = ''; const r = el('div', '', t); el('span', '', r).textContent = 'Name'; const r2 = el('div', '', t); el('span', '', r2).textContent = a[1]; for (let i = 2; i < a.length; i += 2) { el('b', '', r).textContent = a[i]; el('b', '', r2).textContent = a[i + 1]; } break; }
      case 'h': { let t = this.hud.querySelector('.leben'); if (+a[1] >= +a[2]) { t?.remove(); break; } t ??= el('div', 'leben', this.hud); t.style.setProperty('--p', a[1] / a[2]); break; }
      case 'p': { this.hud.querySelector('.taste')?.remove(); if (a[1]) { const t = el('button', 'taste', this.hud); el('kbd', '', t).textContent = a[1]; el('span', '', t).textContent = [a[3], a[2]].filter(Boolean).join(': '); const c = TASTEN['Key' + a[1]] || 69; t.onpointerdown = e => { e.preventDefault(); this.taste(c, true); }; t.onpointerup = () => this.taste(c, false); } break; }
    }
  }
  ereignis(art, id, text = '') { if (!this.i) return; const b = new TextEncoder().encode(text).slice(0, art === 9 ? 24000 : 2000); if (b.length) new Uint8Array(this.sab).set(b, S.TEXTS); const k = S.EV + (this.i[S.EVW] % S.EVN) * 3; this.i[k] = art; this.i[k + 1] = id; this.i[k + 2] = b.length; Atomics.add(this.i, S.EVW, 1); }
  baue() {
    const da = new Set(), px = (s, o) => `calc(${(s * 100).toFixed(3)}% + ${o}px)`;
    const eins = (n, p, lay, i) => {
      da.add(n.id); let e = this.ui.get(n.id); const tag = n.k === 'TextButton' || n.k === 'ImageButton' ? 'button' : n.k === 'TextBox' ? 'input' : 'div'; if (!e) { e = el(tag, 'g ' + n.k); this.ui.set(n.id, e); e.dataset.name = n.n; if (tag === 'button') { e.onclick = ev => { ev.stopPropagation(); this.ereignis(1, n.id); }; e.onpointerenter = () => this.ereignis(4, n.id); e.onpointerleave = () => this.ereignis(5, n.id); } if (tag === 'input') { e.onchange = () => this.ereignis(3, n.id, e.value); e.onkeydown = ev => { ev.stopPropagation(); if (ev.key === 'Enter') e.blur(); }; } }
      if (p.children[i] !== e) p.insertBefore(e, p.children[i] || null); const s = {};
      if (n.k === 'ScreenGui') Object.assign(s, { position: 'absolute', inset: '0', display: n.Visible ? '' : 'none', pointerEvents: 'none' });
      else if (n.k === 'BillboardGui') Object.assign(s, { position: 'absolute', width: (n.s[0] ? n.s[0] * 60 : 0) + n.s[1] + 'px', height: (n.s[2] ? n.s[2] * 60 : 0) + n.s[3] + 'px', display: n.Visible ? '' : 'none', pointerEvents: 'none' });
      else {
        Object.assign(s, { position: lay ? 'relative' : 'absolute', width: n.auto?.includes('X') ? 'auto' : px(n.s[0], n.s[1]), height: n.auto?.includes('Y') ? 'auto' : px(n.s[2], n.s[3]), display: n.Visible ? 'flex' : 'none', zIndex: n.ZIndex, order: lay ? n.LayoutOrder : '', flex: lay ? 'none' : '', background: n.BackgroundTransparency >= 1 ? 'transparent' : `color-mix(in srgb, ${n.bg} ${(1 - n.BackgroundTransparency) * 100}%, transparent)`, border: 'none', outline: n.st ? `${n.st[1]}px solid ${n.st[0]}` : n.BorderSizePixel && n.BackgroundTransparency < 1 && !n.rad ? `${n.BorderSizePixel}px solid ${n.bc}` : 'none', borderRadius: n.rad ? (n.rad[0] ? n.rad[0] * 100 + '%' : n.rad[1] + 'px') : '0', overflow: n.k === 'ScrollingFrame' ? 'auto' : n.ClipsDescendants ? 'hidden' : '', pointerEvents: tag === 'div' && n.k !== 'ScrollingFrame' ? 'none' : 'auto', transform: `translate(${lay ? 0 : -n.a[0] * 100}%,${lay ? 0 : -n.a[1] * 100}%) rotate(${n.Rotation}deg)` });
        if (n.rad?.[0] >= .5) s.borderRadius = '9999px'; if (!lay) { s.left = px(n.p[0], n.p[1]); s.top = px(n.p[2], n.p[3]); } if (n.gr) s.background = `linear-gradient(${90 + n.gr[2]}deg,${n.gr[0]},${n.gr[1]})`;
        if (n.pad) s.padding = `${n.pad[0][3]}px ${n.pad[1][1]}px ${n.pad[1][3]}px ${n.pad[0][1]}px`; if (n.lay) Object.assign(s, { flexDirection: n.lay[0] === 'Horizontal' ? 'row' : 'column', gap: n.lay[1] + 'px', [n.lay[0] === 'Horizontal' ? 'justifyContent' : 'alignItems']: { Left: 'flex-start', Center: 'center', Right: 'flex-end' }[n.lay[2]], [n.lay[0] === 'Horizontal' ? 'alignItems' : 'justifyContent']: { Top: 'flex-start', Center: 'center', Bottom: 'flex-end' }[n.lay[3]] });
        if (n.grid) Object.assign(s, { flexWrap: 'wrap', gap: `${n.grid[1][3]}px ${n.grid[1][1]}px`, alignContent: 'flex-start', justifyContent: n.grid[3] === 'Center' ? 'center' : 'flex-start' });
        if ('Text' in n) { const g = n.TextScaled ? Math.max(9, Math.min(60, (n.s[3] + n.s[2] * (p.offsetHeight || this.H)) * .62, 1.7 * (n.s[1] + n.s[0] * (p.offsetWidth || this.W)) / Math.max(1, String(n.Text).length))) : n.TextSize; Object.assign(s, { color: n.TextTransparency > 0 ? `color-mix(in srgb, ${n.tc} ${Math.max(0, 1 - n.TextTransparency) * 100}%, transparent)` : n.tc, fontSize: g + 'px', fontWeight: schrift(n.font)[1], fontFamily: schrift(n.font)[0], fontStyle: n.font === 'SourceSansItalic' ? 'italic' : '', lineHeight: 1.15 * (n.LineHeight || 1), textAlign: { Left: 'left', Center: 'center', Right: 'right' }[n.xa], justifyContent: { Left: 'flex-start', Center: 'center', Right: 'flex-end' }[n.xa], alignItems: { Top: 'flex-start', Center: 'center', Bottom: 'flex-end' }[n.ya], whiteSpace: n.TextWrapped || n.TextScaled ? 'pre-wrap' : 'pre', textShadow: n.TextStrokeTransparency < 1 && n.TextTransparency < .9 ? `0 0 2px ${n.sc},1px 1px 1px ${n.sc},-1px -1px 1px ${n.sc}` : 'none' }); }
      }
      if (n.Image && this.sb) s.backgroundImage = `url(${this.sb.bildadresse(n.Image)})`, s.backgroundSize = '100% 100%';
      Object.assign(e.style, s); if ('Text' in n) { if (tag === 'input') { if (document.activeElement !== e) e.value = n.Text; e.placeholder = n.PlaceholderText || ''; } else { let t = e.firstChild?.nodeName === 'SPAN' ? e.firstChild : null; if (!t) { t = el('span'); e.prepend(t); } const zg = n.MaxVisibleGraphemes >= 0 ? n.MaxVisibleGraphemes : Infinity; if (n.RichText) { const m = zg + n.Text; if (t._reich !== m) { t._reich = m; reich(t, String(n.Text)); if (zg < Infinity) kuerze(t, zg); } } else { const v = zg < Infinity ? [...String(n.Text)].slice(0, zg).join('') : String(n.Text); if (t._reich !== undefined || t.textContent !== v) { t._reich = undefined; t.textContent = v; } } } }
      const kids = n.lay && n.lay[4] !== 'LayoutOrder' ? [...n.c].sort((a, b) => a.n < b.n ? -1 : 1) : n.lay || n.grid ? [...n.c].sort((a, b) => (a.LayoutOrder || 0) - (b.LayoutOrder || 0)) : n.c; const off = 'Text' in n && tag !== 'input' ? 1 : 0; if (n.grid) for (const k of kids) k.s = n.grid[0]; if (tag !== 'input') kids.forEach((k, j) => eins(k, e, !!(n.lay || n.grid), j + off)); if (n.k === 'BillboardGui') { e._an = n.an; e._o = n.o; }
    };
    this.guiJson.forEach((n, i) => eins(n, this.gui, false, i)); for (const [id, e] of this.ui) if (!da.has(id)) { e.remove(); this.ui.delete(id); }
  }
  schilder() { for (const e of this.ui.values()) if (e._an !== undefined) { const p = this.d3.punkt(e._an, e._o); if (!p) { e.style.visibility = 'hidden'; continue; } e.style.visibility = ''; e.style.left = p[0] * this.W + 'px'; e.style.top = p[1] * this.H + 'px'; e.style.transform = `translate(-50%,-50%) scale(${p[2]})`; } }
  taste(code, an) { if (this.fk) return this.fk.taste(code, an); if (!this.i || !code) return; if (code >= 1000) { const b = code - 1000; if (an) { this.i[S.CL + b]++; this.i[S.MB] |= 1 << b; } else this.i[S.MB] &= ~(1 << b); return; } if (an) { if (!this.i[S.KEY + code]) this.i[S.PRESS + code]++; this.i[S.KEY + code] = 1; } else this.i[S.KEY + code] = 0; }
  sperre(an) { if (this.fk) { this.fk.sperre = an; return; } if (an === this.lock) return; this.lock = an; if (!an && document.pointerLockElement === this.root) document.exitPointerLock(); }
  eingabe() {
    const r = this.root, pos = e => { const b = r.getBoundingClientRect(); return [(e.clientX - b.left) / b.width * this.W, (e.clientY - b.top) / b.height * this.H]; }; let last = null, start = null, wer = null, druck = 0; /* wer: der Finger, der gerade schaut. druck: was dieser Zeiger an Maustasten hält */
    r.addEventListener('keydown', e => { if (e.target !== r) return; const c = TASTEN[e.code]; if (c && !e.metaKey) { if (e.code === 'Tab') return; e.preventDefault(); if (!e.repeat) this.taste(c, true); } }); r.addEventListener('keyup', e => { const c = TASTEN[e.code]; if (c) this.taste(c, false); }); r.addEventListener('blur', () => { if (this.i) { for (let k = 0; k < 400; k++) this.i[S.KEY + k] = 0; this.i[S.MB] = 0; druck = 0; } });
    r.addEventListener('pointerdown', e => { if (e.target.closest('button,input') || !this.i || wer !== null && wer !== e.pointerId && e.pointerType !== 'mouse') return; wer = e.pointerId; r.focus({ preventScroll: true }); const [x, y] = pos(e); this.i[S.MX] = x; this.i[S.MY] = y; const b = e.button === 2 ? 1 : 0, fang = this.lock && e.pointerType === 'mouse' && document.pointerLockElement !== r && !this.keinfang; /* der erste Klick fängt nur die Maus ein, das Spiel merkt davon nichts */ if (!fang && (!this.lock || e.pointerType === 'mouse')) { druck |= 1 << b; this.i[S.MB] |= 1 << b; } last = [e.clientX, e.clientY]; start = last; if (fang) { try { Promise.resolve(r.requestPointerLock()).catch(() => { this.keinfang = true; }); } catch { this.keinfang = true; } } else if (this.lock && e.pointerType !== 'mouse') { /* Tippen zählt beim Loslassen */ } else this.i[S.CL + b]++; if (document.pointerLockElement !== r) { try { r.setPointerCapture(e.pointerId); } catch { } } if (this.sb && b && !this.lock) this.sb.klick(x / this.W, y / this.H, true); if (this.d3 && !this.lock && !b) { if (this.sb) { this.sb.klick(x / this.W, y / this.H); } else { const id = this.d3.treffer(x / this.W, y / this.H); this.i[S.HOVER] = id; if (id) this.ereignis(2, id); } } });
    r.addEventListener('pointermove', e => { if (!this.i || wer !== null && wer !== e.pointerId) return; if (e.pointerType === 'mouse' && (e.button === 0 || e.button === 2) && wer !== null) { /* zweite Maustaste, während die erste gehalten wird */ const b = e.button >> 1; if (e.buttons & 1 << b) { this.i[S.CL + b]++; this.i[S.MB] |= 1 << b; druck |= 1 << b; } else { this.i[S.MB] &= ~(1 << b); druck &= ~(1 << b); } } if (document.pointerLockElement === r) { this.i[S.LX] += e.movementX; this.i[S.LY] += e.movementY; return; } const [x, y] = pos(e); this.i[S.MX] = Math.max(0, Math.min(this.W, x)); this.i[S.MY] = Math.max(0, Math.min(this.H, y)); if (last) { this.i[S.LX] += e.clientX - last[0]; this.i[S.LY] += e.clientY - last[1]; last = [e.clientX, e.clientY]; } else if (this.d3 && !this.lock && e.pointerType === 'mouse') { const t = performance.now(); if (t - (this.ht || 0) > 80) { this.ht = t; const id = this.d3.treffer(x / this.W, y / this.H); this.i[S.HOVER] = id; } } });
    const auf = e => { if (wer !== null && wer !== e.pointerId) return; wer = null; if (!this.i) return; this.i[S.MB] &= ~druck; druck = 0; if (this.lock && e.pointerType !== 'mouse' && start && Math.hypot(e.clientX - start[0], e.clientY - start[1]) < 8) { this.i[S.CL]++; } last = null; }; r.addEventListener('pointerup', auf); r.addEventListener('pointercancel', auf);
    r.addEventListener('wheel', e => { if (!this.i || !(this.drei || this.d3)) return; e.preventDefault(); this.i[S.WHEEL] += Math.sign(e.deltaY) * 100; }, { passive: false }); r.addEventListener('contextmenu', e => { if (this.i) e.preventDefault(); });
  }
}
