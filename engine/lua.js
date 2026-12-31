// Luau: die echte Roblox-Sprache (VM in WebAssembly) mit nachgebauter Roblox-Umgebung aus roblox.luau.
import { Bruecke, Halt } from './bruecke.js';
// Die VM wurde für Seiten gebaut und verweigert sonst Worker, obwohl sie hier genauso läuft.
globalThis.window = globalThis; Object.defineProperty(globalThis, 'WorkerGlobalScope', { value: undefined, configurable: true, writable: true });
let Mod, prelude; const boot = (async () => { const [m, p] = await Promise.all([import('../vendor/luau-web.js'), fetch(new URL('./roblox.luau', import.meta.url)).then(r => r.text())]); Mod = m; prelude = p; const s = await m.LuauState.createAsync(); s.destroy(); })();
boot.then(() => postMessage({ t: 'bereit' }), e => postMessage({ t: 'kaputt', s: String(e.message || e) }));
const store = {}; let teileP = null; const studioteile = () => teileP ??= (async () => { const [M, w, t] = await Promise.all([import('./luaphysik.js'), fetch(new URL('../vendor/rapier.wasm', import.meta.url)).then(r => r.arrayBuffer()), fetch(new URL('./studio.luau', import.meta.url)).then(r => r.text())]); await M.ladePhysik(w); return { LuaPhysik: M.LuaPhysik, ladeSchnitt: M.ladeSchnitt, text: t }; })();
onmessage = async ev => {
  const o = ev.data; await boot; if (o.t === 'store') { Object.assign(store, o.store); return; }
  const k = new Bruecke(o); let err = null, line = null, wo = null, asserts = [], L, ende = false, befund = null; const neue = []; const snd = [];
  const clean = m => { m = String(m).replace(/^.*?Error: /, ''); const q = /Skript(?:#\d+)?:(\d+):\s?/.exec(m); const w = /Skript#(\d+):/.exec(m); if (w) wo ??= +w[1]; if (q) line = +q[1]; return m.replace(/^.*?Skript(?:#\d+)?:\d+:\s?/, ''); };
  const welt = o.welt || { welt: /\b(workspace|Instance|game)\b/i.test(o.src), boden: true, figur: true };
  try {
    L = await Mod.LuauState.createAsync({});
    let PH = null, plus = null; if (welt.physik) { const M = await studioteile(); if (/\b(Union|Subtract|Intersect)Async\b/.test(o.src + (o.skripte || []).map(s => s.code).join('\n'))) await M.ladeSchnitt(); PH = new M.LuaPhysik(welt); }
    const pre = L.loadstring(prelude, 'Roblox', true);
    const [haupt, ENV, dazu, KERN] = await pre((s) => { if (ende) return 0; const f = snd.length ? s + '\n' + snd.splice(0).join('\n') : s; if (o.befehl && f.includes('\x01fertig')) { ende = true; return 0; } const r = k.frame(PH ? [['rbx', f, 1], ...PH.frame()] : [['rbx', f]]); if (!r) ende = true; return r; },
      () => { const m = k.mouse(), l = k.dLook; const held = []; for (let i = 32; i < 343; i++) if (k.held(i)) held.push(i); return [m[0], m[1], k.mdown(0) || k.mdown(1) ? 1 : 0, l[0], l[1], k.dWheel, k.clicked[0], held.join(','), [...k.edge].join(','), [...k.up].join(','), k.clicked[1]].join('|'); },
      () => k.ms(), (s, a) => { k.write(a ? '\x02' + (a === 1 ? '\x04' : '') + s + '\x03' : s); }, s => { snd.push(s); }, !!o.test, () => k.events().map(e => { if (e[0] !== 9) return e.join('\t'); try { neue.push(L.loadstring(e[2], '=Befehl', true)); } catch (x) { k.write('\x02' + String(x.message).replace(/^.*?Befehl:(\d+):\s?/, 'Befehl, Zeile $1: ') + '\n\x03'); } return '9\t0'; }).join('\n'), (n, s) => { store[n] = s; if (!o.test) postMessage({ t: 'store', n, s }); }, n => (o.test ? '{}' : store[n] || '{}'), ms => k.sleep(ms), () => neue.shift());
    if (PH) { const { gelaende, modelle, csg, pflanzen, ...rest } = welt; const g = L.loadstring((await studioteile()).text, 'Studio', true); plus = (await g(KERN, s => PH.mache(s), JSON.stringify({ ...rest, gelaende: !!gelaende })))[0]; }
    let f; const T = o.asserts?.length ? '\n__T = {' + o.asserts.map(a => `function() return ${a} end`).join(', ') + '}' : ''; try { try { f = L.loadstring(o.src + T, '=Skript', true); } catch (x) { if (!T) throw x; f = L.loadstring(o.src, '=Skript', true); } } catch (x) { err = clean(x.message); err = 'SyntaxError: ' + err; }
    for (const [i, t] of (o.skripte || []).entries()) { if (err) break; let g; try { g = L.loadstring(t.code, '=Skript#' + i, true); if (plus && t.art !== 'welt') g = L.loadstring('return function(...) ' + t.code + '\nend', '=Skript#' + i, true); } catch (x) { err = 'SyntaxError: ' + clean(x.message); wo ??= i; f = null; break; } if (plus && t.art !== 'welt') await plus(g, t.art, t.name, t.wo || ''); else await dazu(g, t.art, t.name, t.wo || ''); }
    let bericht = null; if (o.befehl && f && !err) { const g = L.loadstring(await fetch(new URL('./befehl.luau', import.meta.url)).then(r => r.text()), 'Befehl', true); const [huelle, nach] = await g(KERN, JSON.stringify(o.befehl)); f = (await huelle(f))[0]; bericht = nach; }
    if (f) {
      const r = await haupt(f, { ...welt, mehr: !o.test && !!welt.welt }, null, o.test ? 30 : 1e9); if (r && r[0]) { err = clean(r[0]); } if (bericht) { befund = { ...JSON.parse((await bericht())[0]), erde: PH.gelanders ? PH.g.text() : null }; }
      if (!err) for (const [i, a] of (o.asserts || []).entries()) { let ok = false, info = ''; try { const g = L.loadstring(`return function(E) local f = E.__T and E.__T[${i + 1}] or function() return ${a} end; setfenv(f, setmetatable({}, {__index = function(_, k) if E[k] ~= nil then return E[k] end local w = E.__suche(k); return w end})); local ok, r = pcall(f); return ok and r and true or false, (not ok and tostring(r)) or "" end`, 'Test', true); const h = (await g())[0]; const q = await h(ENV); ok = !!q[0]; info = clean(q[1] || ''); } catch (x) { info = clean(x.message); } asserts.push([a, ok, info]); }
    }
  } catch (x) { if (!(x instanceof Halt) && !/halt/.test(x.message)) err = clean(x.message || x); }
  try { L?.destroy(); } catch { }
  k.flush(); postMessage({ t: 'ende', out: k.out.replace(/[\x02\x03\x04]/g, ''), err, line, wo, asserts, befund, frames: o.befehl ? null : o.test ? k.frames : null });
};
