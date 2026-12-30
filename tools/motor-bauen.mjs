// Übersetzt engine/ue/motor.cpp mit dem mitgelieferten Clang nach vendor/cpp/motor.o.gz. Nach jeder Änderung in engine/ue aufrufen: node tools/motor-bauen.mjs
import fs from 'node:fs'; import zlib from 'node:zlib'; import { fileURLToPath } from 'node:url';
const W = new URL('../', import.meta.url), lies = u => fs.readFileSync(fileURLToPath(u)); globalThis.self ??= globalThis; globalThis.onmessage = null;
globalThis.fetch = async u => new Response(lies(new URL(u)), { headers: { 'content-type': /\.wasm$/.test(String(u)) ? 'application/wasm' : 'text/plain' } }); globalThis.caches = { open: async () => null };
WebAssembly.compileStreaming = async r => WebAssembly.compile(await (await r).arrayBuffer()); let ja; const warte = () => new Promise(j => { ja = j; }); let p = warte(); globalThis.postMessage = m => { if (m.t !== 'lade') ja(m); };
await import(new URL('engine/cpp.js', W)); const b = await p; if (b.t !== 'bereit') throw new Error(b.s); const U = new URL('engine/ue/', W), t0 = Date.now();
if (process.argv[2]) { p = warte(); const src = fs.readFileSync(process.argv[2], 'utf8'); globalThis.onmessage({ data: { id: 2, src } }); const r = await p; console.log(r.log, Date.now() - t0, 'ms'); process.exit(0); }
p = warte(); globalThis.onmessage({ data: { id: 1, src: '#include "motor.cpp"\n', objekt: fs.readdirSync(U).map(n => ({ name: 'klammer/' + n, data: new Uint8Array(lies(new URL(n, U))) })) } }); const r = await p; if (!r.obj) { console.log(r.log.slice(0, 4000)); process.exit(1); }
const z = zlib.gzipSync(r.obj, { level: 9 }); fs.writeFileSync(fileURLToPath(new URL('vendor/cpp/motor.o.gz', W)), z); console.log(`motor.o ${r.obj.length} Bytes, gepackt ${z.length}, ${Date.now() - t0} ms`); process.exit(0);
