// Lernen im Studio: Übungen mit automatischer Prüfung und die Liste aller Befehle.
import { store } from './speicher.js';
import { esc, md, inline } from './md.js';
import { farbe } from './editor.js';
import { ohneKommentar } from './pruef.js';
import { erklaere } from './fehler.js';
import { teste } from './lauf.js';
import * as W from './welt2.js';
import * as Lager from './lager.js';
import { REF, ladeRef } from './referenz.js';
export { ladeRef };
import { MISSIONEN, STUFEN } from './missionen.js';
import { ic } from './zeichen.js';

const fertig = {}, lies = l => (fertig[l] ??= (() => { const K = []; let e; for (const z of REF[l].trim().split('\n')) { if (z.startsWith('# ')) K.push({ n: z.slice(2), L: [] }); else if (/^##[LK]? /.test(z)) { const a = z.indexOf(' '), [n, s = ''] = z.slice(a + 1).split(' | '); K.at(-1).L.push(e = { n, s, c: '', art: z.slice(2, a) }); } else e.c += z + '\n'; } for (const k of K) for (const q of k.L) q.c = q.c.trim(); return K; })());
export const alleBefehle = lies;
const ws = {};
/** Wörter für die Vorschläge beim Tippen */
export function woerter(l) { if (ws[l]) return ws[l]; const M = new Map(); for (const k of lies(l)) for (const e of k.L) { const n = e.n.split('(')[0].match(/[A-Za-z_]\w{2,}/g) || []; const w = n.at(-1); if (w && !M.has(w)) M.set(w, { label: w, detail: e.s.length > 60 ? e.s.slice(0, 58) + ' …' : e.s, type: /^[A-Z]/.test(w) ? 'class' : 'function' }); for (const x of (e.c.match(/[A-Za-z_]\w{4,}/g) || [])) if (/[A-Z]/.test(x) && !M.has(x)) M.set(x, { label: x, type: 'variable', boost: -5 }); } return (ws[l] = [...M.values()]); }
// Namen, die in den Beispielen vorkommen, und woher man sie bekommt
const VOR = {
  lua: [['spieler', 'local spieler = game:GetService("Players"):GetPlayers()[1] or game:GetService("Players").PlayerAdded:Wait()'], ['figur', 'local figur = spieler.Character or spieler.CharacterAdded:Wait()', 'spieler'], ['humanoid', 'local humanoid = figur:WaitForChild("Humanoid")', 'figur'], ['teil', 'local teil = script.Parent'], ['teilB', 'local teilB = workspace:WaitForChild("Ziel")']],
  cpp: [['Mesh', 'UStaticMeshComponent* Mesh = FindComponentByClass<UStaticMeshComponent>();'], ['Spieler', 'ACharacter* Spieler = UGameplayStatics::GetPlayerCharacter(GetWorld(), 0);'], ['Ziel', 'AActor* Ziel = UGameplayStatics::GetPlayerCharacter(GetWorld(), 0);']],
};
const LEGENDE = { lua: '<b>teil</b> ist dein Teil (meist <code>script.Parent</code>), <b>teilB</b> ein zweites. <b>spieler</b>, <b>figur</b> und <b>humanoid</b> gehören zum Spieler. Beim Einfügen kommen die passenden Zeilen von allein dazu.', cpp: '<b>Mesh</b> ist das Bauteil mit der Form, <b>Ziel</b> ein anderer Actor, <b>Spieler</b> die Figur. Beispiele mit <b>DeltaTime</b> gehören in <code>Tick</code>, die anderen in <code>BeginPlay</code>. Beim Einfügen kommen die passenden Zeilen von allein dazu.' };
/** Beispiel mit den Zeilen davor, die im Skript noch fehlen */
export function vorspann(c, l, da = '') { const ohne = ohneKommentar(c, l), such = n => new RegExp(`(?<![\\w.:"])${n}\\b(?!")`), hat = n => new RegExp(l === 'lua' ? `\\blocal\\s+[\\w, ]*\\b${n}\\b` : `\\*\\s*${n}\\b\\s*[=;]`).test(da + '\n' + ohne), will = new Set(); if (l === 'cpp' && /\bUCLASS\(/.test(c)) return c; for (const [n, , b] of [...VOR[l]].reverse()) if ((such(n).test(ohne) || will.has(n)) && !hat(n)) { will.add(n); if (b) will.add(b); } const Z = VOR[l].filter(([n]) => will.has(n) && !hat(n)).map(v => v[1]); return Z.length ? Z.join('\n') + '\n' + c : c; }
const eintrag = (e, l, knopf) => `<details class="s2bf"><summary>${esc(e.n)}<small>${inline(e.s)}${e.art === 'L' ? ' <i>Nur im LocalScript.</i>' : ''}</small></summary>${e.c ? `<pre class="code"><code>${farbe(e.c, l)}</code></pre>` : ''}<div class="s2kn"><button class="s2k" data-ein="${esc(e.c || e.n)}">${knopf}</button></div></details>`;
/** Befehlsliste mit Suche. einf(text) fügt am Cursor ein */
export function nachschlagen(h, l, einf, zu, knopf = 'Einfügen') {
  if (h.dataset.l !== l || !h.querySelector('.s2lb')) { h.dataset.l = l; h.innerHTML = `${zu ? `<h2 style="padding:8px 10px;display:flex;align-items:center">Befehle<span style="flex:1"></span><button data-schliess aria-label="Schließen" title="Schließen">${ic('kreuz')}</button></h2>` : ''}<label class="s2such">${ic('lupe')}<input type="search" placeholder="Befehl suchen, zum Beispiel ${l === 'lua' ? 'Touched' : 'SpawnActor'}" aria-label="Befehl suchen"></label><div class="s2lb"></div>`; }
  const b = h.querySelector('.s2lb'), i = h.querySelector('input'); const zeig = () => { const f = i.value.trim().toLowerCase(), K = lies(l); b.innerHTML = (f ? '' : `<p class="s2le">${LEGENDE[l]}</p>`) + (f ? K.flatMap(k => k.L).filter(e => (e.n + ' ' + e.s + ' ' + e.c).toLowerCase().includes(f)).sort((x, y) => y.n.toLowerCase().includes(f) - x.n.toLowerCase().includes(f)).slice(0, 60).map(e => eintrag(e, l, knopf)).join('') || '<p style="padding-top:10px">Nichts gefunden.</p>' : K.map(k => `<details class="s2bk"${h.dataset.auf === k.n ? ' open' : ''} data-k="${esc(k.n)}"><summary><h3 style="display:inline-block">${esc(k.n)} <small style="color:var(--t2);font-weight:400">${k.L.length}</small></h3></summary>${k.L.map(e => eintrag(e, l, knopf)).join('')}</details>`).join('')); };
  zeig(); i.oninput = e => { e.stopPropagation(); zeig(); }; h.onclick = e => { const t = e.target.closest('[data-ein]'); if (t) { e.stopPropagation(); einf(t.dataset.ein); } else if (e.target.closest('[data-schliess]')) { e.stopPropagation(); zu(); } else if (e.target.closest('summary')) e.stopPropagation(); };
}

// Übungen -----------------------------------------------------------------------------------------------------------
/** Text einer Übung, zum Beispiel neben den Knoten */
export const aufgabentext = (m, l) => `<h3>Übung: ${esc(m.t)}</h3>${md((typeof m.text === 'object' ? m.text[l] : m.text).trim(), s => farbe(s, l))}`;
export const geschafft = () => store.get('uebungen') || {}, mission = id => MISSIONEN.find(m => m.id === id);
export { MISSIONEN, STUFEN };
export const passt = (m, l) => !m.l || m.l === l;
/** neues Projekt für eine Übung */
export function beginne(m, l) { const P = m.bau(m.l || l); P.uebung = m.id; P.name = 'Übung: ' + m.t; P.lang = m.l || l; return P; }
const PRUEFER = (R, t) => `#include "CoreMinimal.h"
#include "Kismet/GameplayStatics.h"
UCLASS()
class AKlPruefer : public AActor
{
    GENERATED_BODY()
public:
    float KlZeit = 0.f; bool bKlFertig = false;
    AKlPruefer() { PrimaryActorTick.bCanEverTick = true; }
    AActor* Akteur(const FString& N) { TArray<AActor*> L; UGameplayStatics::GetAllActorsOfClass(GetWorld(), AActor::StaticClass(), L); for (AActor* A : L) if (IsValid(A) && A->GetActorNameOrLabel() == N) return A; return nullptr; }
    ACharacter* Held() { return UGameplayStatics::GetPlayerCharacter(GetWorld(), 0); }
    virtual void Tick(float D) override { Super::Tick(D); KlZeit += D; if (bKlFertig || KlZeit < ${t.toFixed(2)}f) return; bKlFertig = true;
${R.map((r, i) => `        UE_LOG(LogTemp, Display, TEXT("@@${i}=%d"), (${r}) ? 1 : 0);`).join('\n')}
    }
};
`;
/** prüft den Stand einer Übung: [{ok, label, info}] */
export async function pruefe(m, P, lauf = teste) {
  const l = P.lang, R = (typeof m.pruef === 'function' ? m.pruef(l) : m.pruef).map(([art, label, w, info]) => ({ art, label, w: /^(lauf|aus)$/.test(art) && typeof w === 'function' ? w(P, l) : w && w.lua !== undefined ? w[l] : w, info })), code = ohneKommentar((l === 'cpp' ? P.cpp : P.lua.filter(s => !s.aus)).map(s => s.code).join('\n'), l), raus = R.map(r => ({ label: r.label, ok: false, info: '' }));
  R.forEach((r, i) => { try { if (r.art === 'welt') raus[i].ok = !!r.w(P, W); else if (r.art === 'code') raus[i].ok = typeof r.w === 'function' ? !!r.w(code) : r.w.test(code); } catch { } if (!raus[i].ok) raus[i].info = r.info || ''; }); const L = R.map((r, i) => (r.art === 'lauf' ? i : -1)).filter(i => i >= 0), A = R.map((r, i) => (r.art === 'aus' ? i : -1)).filter(i => i >= 0); if (!L.length && !A.length && !code.trim()) return raus;
  const lager = await Lager.fuer(P).catch(() => ({})), bilder = m.bilder || 150, Q = structuredClone(P); if (l === 'cpp' && L.length) { Q.cpp.push({ id: 'cpruef', name: 'KlPruefer', code: PRUEFER(L.map(i => R[i].w), (bilder - 12) / 60) }); Q.teile.push(W.teil({ id: 'opruef', form: 'punkt', name: 'KlPruefer', klasse: 'AKlPruefer', p: [0, 5, 0], g: [1, 1, 1] })); }
  const o = W.programm(Q, lager); if (o.fehler) return [{ ok: false, label: 'Das Programm startet', info: o.fehler.text }, ...raus]; const e = await lauf({ lang: l, src: o.src, welt: o.welt, skripte: o.skripte, scen: { frames: bilder, keys: (m.tasten || []).map(([c, a, b]) => [c, a, b]), clicks: m.klicks || [] }, asserts: l === 'lua' ? L.map(i => R[i].w) : undefined }, 60000);
  if (e.err) { let t = e.err; if (e.bau) { const f = W.fehlerliste(P, e.err).filter(x => x.art === 'error'); t = f[0] ? `${f[0].skript ? f[0].skript.name + '.h, Zeile ' + f[0].zeile + ': ' : ''}${f[0].text}` : t.slice(0, 300); } return [{ ok: false, label: 'Das Programm läuft ohne Fehler', info: erklaere(t, l) || t }, ...raus]; }
  L.forEach((i, k) => { raus[i].ok = l === 'lua' ? !!e.asserts?.[k]?.[1] : new RegExp(`@@${k}=1`).test(e.out); if (!raus[i].ok) raus[i].info = R[i].info || ''; }); const wechsel = (e.frames || []).flatMap(f => f.filter(o => o[0] === 'rbx').flatMap(o => [...o[1].matchAll(/^lvl\t([^\t\n]*)\t?(.*)$/gm)].map(x => `\n@@lvl=${x[1]}|${x[2]}`))).join(''); for (const i of A) { raus[i].ok = R[i].w.test(e.out + wechsel); if (!raus[i].ok) raus[i].info = R[i].info || 'Das steht noch nicht in der Ausgabe.'; }
  if (l === 'lua' && /Skript#\d+:\d+/.test(e.out)) { const f = /Skript#(\d+):(\d+):?\s*(.*)/.exec(e.out), q = o.quellen?.[+f[1]]; return [{ ok: false, label: 'Alle Skripte laufen ohne Fehler', info: `${q?.name || 'Skript'}, Zeile ${f[2]}: ${erklaere(f[3], 'lua') || f[3]}` }, ...raus]; } return raus;
}

let reiter = 'ue', letzte = null, laeuft = false, gruppe = null;
/** Lernfläche: links am PC, eigene Seite am Handy */
export function lern(h, c) {
  const P = c.P, l = P.lang, m = P.uebung && mission(P.uebung), F = geschafft(); if (m && letzte?.id !== m.id) letzte = { id: m.id, R: null, hilfe: 0 };
  h.innerHTML = `<h2>${m && reiter === 'ue' ? 'Übung' : 'Lernen'}</h2><div class="s2lt" role="tablist"><button role="tab" data-r="ue" aria-selected="${reiter === 'ue'}">Übungen</button><button role="tab" data-r="bf" aria-selected="${reiter === 'bf'}">Befehle</button></div><div class="s2li" style="flex:1;min-height:0;display:flex;flex-direction:column"></div>`; const b = h.querySelector('.s2li'); h.querySelector('.s2lt').onclick = e => { const r = e.target.closest('button')?.dataset.r; if (!r) return; e.stopPropagation(); reiter = r; lern(h, c); };
  if (reiter === 'bf') { nachschlagen(b, l, c.einf, null, c.kannEinf() ? 'Einfügen' : 'Kopieren'); return; }
  if (m && !lern.liste) {
    const R = letzte.R, alle = R?.every(r => r.ok), hilf = m.loes?.[l]; b.innerHTML = `<div class="s2lb"><h3>${esc(m.t)}</h3>${m.bild === false ? '' : `<img src="bild/ue-${m.id}.webp" alt="So kann das Ergebnis aussehen" width="480" height="270" class="s2vor">`}${md((typeof m.text === 'object' ? m.text[l] : m.text).trim(), s => farbe(s, l))}<h3>Das wird geprüft</h3><ul class="s2ck">${(R || m.pruef.map(([, label]) => ({ label }))).map(r => `<li class="${r.ok ? 'ja' : R ? 'nein' : ''}"><i>${r.ok ? ic('haken') : R ? ic('kreuz') : ''}</i><span>${inline(r.label)}${r.info ? `<small style="display:block;color:var(--t2)">${inline(r.info)}</small>` : ''}</span></li>`).join('')}</ul>${alle ? '<p><b>Geschafft!</b> Alles stimmt.</p>' : ''}<div class="s2kn" style="padding:0"><button class="s2k${alle ? '' : ' an'}" data-m="pruef"${laeuft ? ' disabled' : ''}>${laeuft ? 'Wird geprüft …' : 'Prüfen'}</button>${alle ? '<button class="s2k an" data-m="weiter">Nächste Übung</button>' : ''}${m.tipp && !alle ? '<button class="s2k" data-m="tipp">Tipp</button>' : ''}<button class="s2k" data-m="loes">Lösung</button><button class="s2k" data-m="neu">Neu anfangen</button><button class="s2k" data-m="liste">Alle Übungen</button></div>${letzte.hilfe ? `<h3>Tipp</h3>${md((typeof m.tipp === 'object' ? m.tipp[l] : m.tipp).trim(), s => farbe(s, l))}` : ''}${letzte.zeig ? `<h3>Lösung</h3>${hilf ? Object.entries({ [m.name]: hilf, ...(m.loesmehr || {}) }).map(([n, c], i, A) => `${A.length > 1 ? `<p><b>${esc(n)}</b></p>` : ''}<pre class="code"><code>${farbe(c.trim(), l)}</code></pre>`).join('') : md(m.weg || '')}<div class="s2kn" style="padding:0"><button class="s2k" data-m="setz">Lösung einsetzen</button></div>` : ''}</div>`;
  } else { const L = MISSIONEN.filter(q => passt(q, l)), n = L.filter(q => F[q.id + l]).length; b.innerHTML = `<div class="s2lb"><p style="margin-top:10px">Jede Übung öffnet eine eigene kleine Welt. Dein Spiel bleibt, wie es ist. Geschafft: ${n} von ${L.length} in ${l === 'cpp' ? 'C++' : 'Luau'}.</p>${STUFEN.map((s, i) => { const Q = L.filter(q => q.st === i); return Q.length ? `<h3>${s}</h3>${Q.map(q => `<button class="s2mi${F[q.id + l] ? ' ja' : ''}" data-start="${q.id}"><b>${F[q.id + l] ? ic('haken') : L.indexOf(q) + 1}</b><span>${esc(q.t)}<small>${esc(q.s)}</small></span></button>`).join('')}` : ''; }).join('')}</div>`; }
  b.onclick = async e => {
    const x = e.target.closest('button'); if (!x) return; e.stopPropagation(); if (x.dataset.start) { lern.liste = false; letzte = null; const q = mission(x.dataset.start); if (P.uebung === q.id) return lern(h, c); return c.beginne(q); } const a = x.dataset.m; if (a === 'tipp') { letzte.hilfe = !letzte.hilfe; lern(h, c); b.isConnected && h.querySelector('.s2lb')?.scrollTo(0, 1e5); } else if (a === 'loes') { letzte.zeig = !letzte.zeig; lern(h, c); h.querySelector('.s2lb')?.scrollTo(0, letzte.zeig ? 1e5 : 0); } else if (a === 'liste') { lern.liste = true; lern(h, c); } else if (a === 'setz') c.frag('Lösung einsetzen?', m.mach ? 'Die Übung fängt neu an, und die fertige Lösung steht in der Welt. Danach kannst du sie dir in Ruhe ansehen.' : 'Dein Code in dieser Übung wird durch die Lösung ersetzt.', 'Einsetzen', () => { letzte = null; c.beginne(m, true, q => m.loese(q)); });
    else if (a === 'neu') c.frag('Übung neu anfangen?', 'Was du in dieser Übung gebaut hast, ist dann weg.', 'Neu anfangen', () => { letzte = null; c.beginne(m, true); });
    else if (a === 'weiter') { const L = MISSIONEN.filter(q => passt(q, l)), i = L.indexOf(m), F2 = geschafft(), q = [...L.slice(i + 1), ...L.slice(0, i)].find(z => !F2[z.id + l]); if (q) { letzte = null; c.beginne(q); } else { lern.liste = true; lern(h, c); } } else if (a === 'pruef') pruefen(h, c, m);
  };
}
export async function pruefen(h, c, m) { if (laeuft) return; if (letzte?.id !== m.id) letzte = { id: m.id, hilfe: 0 }; laeuft = true; reiter = 'ue'; lern.liste = false; c.stoppe(); lern(h, c); const l = c.P.lang; try { letzte.R = await pruefe(m, c.P); } catch (e) { letzte.R = [{ ok: false, label: 'Prüfung', info: e.message }]; } laeuft = false; const alle = letzte.R.every(r => r.ok); if (alle) { store.set('uebungen', { ...geschafft(), [m.id + l]: 1 }); c.toast('Geschafft! Alles stimmt.'); } if (h.isConnected && h.querySelector('.s2li')) { lern(h, c); h.querySelector('.s2ck')?.previousElementSibling.scrollIntoView({ block: 'start' }); } c.nach?.(alle); return letzte.R; }
