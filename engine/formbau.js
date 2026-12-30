// Rechnet Formen aus Knoten in einem eigenen Worker, damit das Studio flüssig bleibt.
import { rechne, fertig, merkeZeichen, knotenbild } from '../js/kn-formen.js';
onmessage = m => {
  const d = m.data, t = performance.now(); try {
    for (const z of d.zeichen || []) merkeZeichen(...z); const r = rechne(d.M, d.o), f = d.f ? fertig(r, d.f) : { teile: [] }, tr = []; const bilder = d.o?.dazu ? d.o.dazu.map(i => [i, r.zusatz[i] ? knotenbild(r.zusatz[i], r, d.o.mass) : null]) : null;
    const sammle = x => { if (ArrayBuffer.isView(x)) tr.push(x.buffer); else if (Array.isArray(x)) x.forEach(sammle); else if (x && typeof x === 'object') Object.values(x).forEach(sammle); }; sammle(f); sammle(bilder); postMessage({ id: d.id, ...f, bilder, warn: r.warn, info: [...r.info], feld: !!r.wert, ms: performance.now() - t }, [...new Set(tr)]);
  } catch (e) { console.warn(e); postMessage({ id: d.id, fehler: /[äöüß]|zu viele|Nimm/.test(e.message) ? e.message : 'Beim Rechnen ging etwas schief.' }); }
};
