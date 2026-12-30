// Studio: Startseite mit Spielen, Vorlagen und Übungen. Die beiden Editoren werden erst beim Öffnen geladen.
import { store, Z } from './speicher.js';
import { esc } from './md.js';
import { VORLAGEN } from './vorlagen2.js';
import { MISSIONEN, STUFEN } from './missionen.js';
import { umstellen } from './welt2.js';
import { ic } from './zeichen.js';
const lade = () => store.get('studio') || [];
export async function studio(ctx, pid) {
  const L = lade(), P = L.find(p => p.id === pid), hier = location.hash; if (pid && !P) { location.hash = '#/studio'; return; } if (!P) return start(ctx, L); if (P.v !== 2) { const m = await import('./studio1.js'); if (location.hash === hier) m.projekt(ctx, P, L); return; }
  ctx.main.innerHTML = '<p class="start">Studio wird geladen …</p>'; const m = await import('./studio2.js'); if (location.hash === hier) await m.studio2(ctx, P, L);
}
/** Kopie eines alten Spiels für das neue Studio */
export function umziehen(A, L = lade()) { const N = umstellen(structuredClone(A)); N.name = A.name + ' (neu)'; L.unshift(N); store.set('studio', L); location.hash = '#/studio/' + N.id; return N; }
const sagan = l => (l === 'cpp' ? 'C++' : 'Luau');

function start({ main, raum, zeigNav, I, auf, frag, toast }, L) {
  raum(); zeigNav('studio'); const neu = () => { main.onclick = null; start({ main, raum, zeigNav, I, auf, frag, toast }, L); }, oeffne = P => { L.unshift(P); if (!store.set('studio', L)) { L.shift(); toast('Der Speicher ist voll. Lösche ein altes Spiel oder sichere es als Datei.'); return; } location.hash = '#/studio/' + P.id; };
  const F = store.get('uebungen') || {}, l = store.get('studiosprache') || (Z.sprache === 'cpp' ? 'cpp' : 'lua'), M = MISSIONEN.filter(m => !m.l || m.l === l), da = M.filter(m => F[m.id + l]).length, dran = M.find(m => !F[m.id + l]) || M[0], S = L.filter(p => !p.uebung), U = L.filter(p => p.uebung);
  main.innerHTML = `<header class="kopf stk"><div class="gross" aria-hidden="true">{ }</div><h1>Studio</h1><p>Bau deine eigene 3D-Welt mit echter Physik und programmiere sie. Luau sieht aus wie Roblox Studio, C++ wie der Unreal Editor. Mit einem Knopf wechselst du.</p></header><div class="innen">
  ${S.length ? `<h2>Deine Spiele</h2><ul class="liste" style="margin:8px 0 34px">${S.map(p => `<li style="display:flex;align-items:center"><a href="#/studio/${p.id}"><span>${esc(p.name)}<small>${sagan(p.lang)}, ${p.teile.length} Teile, zuletzt ${new Date(p.t).toLocaleDateString('de')}${p.v === 2 ? '' : ', altes Studio'}</small></span></a>${p.v === 2 ? '' : `<button class="knopf leer klein" style="flex:none;width:auto" data-um="${p.id}">Ins neue Studio</button>`}<button aria-label="${esc(p.name)} löschen" data-weg="${p.id}" style="width:44px">${I('weg')}</button></li>`).join('')}</ul>` : ''}
  <h2>${S.length ? 'Neues Spiel anfangen' : 'Womit willst du anfangen?'}</h2><p style="color:var(--leise);margin-top:6px">Jede Vorlage läuft sofort und lässt sich komplett umbauen.</p><div class="stv">${VORLAGEN.map((v, i) => `<button data-v="${i}"><img src="bild/welt-${i}.webp" alt="" width="640" height="360" loading="lazy"><b>${esc(v.n)}</b><span>${esc(v.s)}</span></button>`).join('')}</div>
  <div class="reihe" style="margin-top:20px"><button class="knopf leer" data-datei>Spiel aus Datei öffnen</button></div>
  <section style="margin-top:46px" id="ueb"><div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap"><h2>Übungen</h2><div class="seg" role="group" aria-label="Sprache der Übungen"><button data-ul="lua" aria-pressed="${l === 'lua'}">Luau</button><button data-ul="cpp" aria-pressed="${l === 'cpp'}">C++</button></div></div><p style="color:var(--leise);margin:8px 0 14px;max-width:62ch">Kleine Aufgaben im Studio, vom ersten Block bis zum fertigen Spiel. Die App prüft, ob es klappt. Geschafft: ${da} von ${M.length}.</p>${dran ? `<button class="knopf feld" data-m="${dran.id}">${da ? 'Weiter üben' : 'Erste Übung'}: ${esc(dran.t)}</button>` : ''}
  ${STUFEN.map((s, i) => { const Q = M.filter(m => m.st === i); return Q.length ? `<h3 style="margin:26px 0 6px">${s}</h3><div class="stue">${Q.map(m => `<button data-m="${m.id}" class="${F[m.id + l] ? 'ja' : ''}"><b>${F[m.id + l] ? I('ok') : M.indexOf(m) + 1}</b><span>${esc(m.t)}<small>${esc(m.s)}</small></span></button>`).join('')}</div>` : ''; }).join('')}</section>
  <p style="color:var(--leise);font-size:15px;margin-top:36px;max-width:66ch">Das Studio ist ein eigener Nachbau zum Lernen. Es gehört nicht zu Roblox oder Epic Games. Die Befehle heißen wie im Original und tun dasselbe, aber nicht alle sind dabei.</p></div>`;
  main.onclick = async e => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset; if (d.v) { const P = VORLAGEN[d.v].bau(), n = L.filter(p => p.name.startsWith(P.name)).length; if (n) P.name += ' ' + (n + 1); if (l === 'cpp') P.lang = 'cpp'; if (VORLAGEN[d.v].schwer && matchMedia('(pointer:coarse)').matches) return frag('Das ist eine Welt für starke PCs', 'Am Handy zeigt sie einfachere Modelle und kann trotzdem ruckeln.', 'Trotzdem öffnen', () => oeffne(P)); oeffne(P); }
    else if (d.weg) { const p = L.find(q => q.id === d.weg); frag(`„${p.name}“ löschen?`, 'Welt und Skripte sind danach weg.', 'Löschen', () => { L.splice(L.indexOf(p), 1); store.set('studio', L); neu(); }); } else if (d.um) umziehen(L.find(q => q.id === d.um), L); else if (d.ul) { store.set('studiosprache', d.ul); const y = scrollY; neu(); scrollTo(0, y); }
    else if (d.m) { const m = MISSIONEN.find(q => q.id === d.m), A = U.find(p => p.uebung === m.id && p.lang === l); if (A) { location.hash = '#/studio/' + A.id; return; } const P = m.bau(l); P.uebung = m.id; P.name = 'Übung: ' + m.t; P.lang = l; for (let i = L.length - 1, n = 0; i >= 0; i--) if (L[i].uebung && U.length - n > 8) { L.splice(i, 1); n++; } oeffne(P); }
    else if ('datei' in d) { const i = document.createElement('input'); i.type = 'file'; if (!/iPhone|iPad|Macintosh/.test(navigator.userAgent)) i.accept = '.klammer,.json'; i.onchange = async () => { const f = i.files[0]; if (!f) return; try { const o = JSON.parse(await f.text()); if (!o.klammer || !Array.isArray(o.spiel?.teile)) throw 0; if (o.lager) await (await import('./lager.js')).entpacke(o.lager); const P = { ...o.spiel, id: 'p' + Date.now().toString(36), t: Date.now() }; oeffne(P); } catch { toast('Das ist keine Spieldatei aus dem Studio.'); } }; i.click(); }
  }; auf.push(() => { main.onclick = null; });
}
