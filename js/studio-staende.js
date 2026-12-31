// Versionsverlauf und Teilen: frühere Stände eines Spiels auf diesem Gerät, und ganze Spiele als Link.
import { esc } from './md.js';
import { ic } from './zeichen.js'; import { pruefe as pruefeTabellen } from './tabellen.js';
const MAXAUTO = 25, MAXLINK = 60000, MAXROH = 12e6;
let db; const offen = () => db ??= new Promise((j, n) => { const r = indexedDB.open('klammer-staende', 1); r.onupgradeneeded = () => { r.result.createObjectStore('kopf', { keyPath: 'id' }).createIndex('spiel', 'spiel'); r.result.createObjectStore('daten'); }; r.onsuccess = () => j(r.result); r.onerror = () => { db = null; n(new Error('Der Speicher für Versionen lässt sich nicht öffnen. Im privaten Modus geht das oft nicht.')); }; });
const tu = async (art, f) => { const d = await offen(); return new Promise((j, n) => { const t = d.transaction(['kopf', 'daten'], art), r = f(t.objectStore('kopf'), t.objectStore('daten')); t.oncomplete = () => j(r?.result); t.onerror = t.onabort = () => n(t.error || new Error('Speichern ging nicht')); }); };
const strom = (b, S) => new Blob([b]).stream().pipeThrough(S), presse = async s => new Uint8Array(await new Response(strom(s, new CompressionStream('deflate-raw'))).arrayBuffer());
/** entpackt, aber nie mehr als MAXROH Zeichen */
async function entpresse(b) { const l = strom(b, new DecompressionStream('deflate-raw')).getReader(), T = []; let n = 0; for (;;) { const { done, value } = await l.read(); if (done) break; n += value.length; if (n > MAXROH) { l.cancel(); throw new Error('Das Spiel ist zu groß.'); } T.push(value); } return new Blob(T).text(); }
const zeichen = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = (h * 33 ^ s.charCodeAt(i)) >>> 0; return h + ':' + s.length; };

// Versionen -------------------------------------------------------------------------------------------------------------------------------------------------------------
export const staende = async spiel => ((await tu('readonly', k => k.index('spiel').getAll(spiel))) || []).sort((a, b) => b.t - a.t);
const letzte = new Map();
/** merkt sich den Stand, wenn sich seit dem letzten etwas geändert hat. art: auto, hand, vor */
export async function halteFest(P, art = 'auto', name = '') {
  const { t, ...R } = P, s = JSON.stringify(R), z = zeichen(s), L = await staende(P.id); if (art !== 'hand' && (letzte.get(P.id) === z || L[0]?.z === z)) return null;
  const id = P.id + '/' + Date.now().toString(36), b = await presse(s), K = { id, spiel: P.id, t: Date.now(), z, art, name, teile: P.teile.length, skripte: (P.lang === 'cpp' ? P.cpp : P.lua).length, lang: P.lang, gr: b.length }; letzte.set(P.id, z); const alt = [...L.filter(k => k.art !== 'hand').slice(MAXAUTO - 1), ...L.filter(k => k.art === 'hand').slice(60)];
  await tu('readwrite', (k, d) => { k.put(K); d.put(b, id); for (const a of alt) { k.delete(a.id); d.delete(a.id); } }); return K;
}
export const holStand = async id => { const b = await tu('readonly', (k, d) => d.get(id)); if (!b) throw new Error('Diese Version ist nicht mehr da.'); return JSON.parse(await entpresse(b)); };
export const wirfWeg = id => tu('readwrite', (k, d) => { k.delete(id); d.delete(id); });
export async function wirfAlle(spiel) { const L = await staende(spiel); if (L.length) await tu('readwrite', (k, d) => { for (const a of L) { k.delete(a.id); d.delete(a.id); } }); }
const wann = t => { const d = new Date(t), h = new Date(), tag = x => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime(), n = Math.round((tag(h) - tag(d)) / 864e5), u = d.toLocaleTimeString('de', { hour: '2-digit', minute: '2-digit' }); return `${n === 0 ? 'Heute' : n === 1 ? 'Gestern' : d.toLocaleDateString('de', { day: 'numeric', month: 'long' })}, ${u}`; };
/** Fenster mit allen Versionen. c: {P, dlg, frag, toast, ersetze(Q)} */
export async function versionen(c) {
  let L; try { L = await staende(c.P.id); } catch (e) { return c.toast(e.message); } const NAME = { auto: 'Automatisch', vor: 'Vor dem Zurückholen', hand: 'Gesichert' }, auf = async f => { try { await f(); } catch (e) { c.toast(e.message); } };
  const d = c.dlg(`<h2>Versionen</h2><p>Klammer merkt sich dein Spiel bei jedem Start und beim Schließen. Hier holst du einen alten Stand zurück.</p><form class="s2vs"><input placeholder="Name, zum Beispiel: vor dem Umbau" maxlength="60" autocomplete="off" aria-label="Name der Version"><button class="knopf klein">Jetzt sichern</button></form><div class="s2vl">${L.map(k => `<div><span><b>${esc(k.name || NAME[k.art] || '')}</b><small>${wann(k.t)}, ${k.teile} ${k.teile === 1 ? 'Teil' : 'Teile'}, ${k.skripte} ${k.lang === 'cpp' ? k.skripte === 1 ? 'Klasse' : 'Klassen' : k.skripte === 1 ? 'Skript' : 'Skripte'}</small></span><button class="knopf leer klein" data-x="hol|${esc(k.id)}">Zurückholen</button><button data-x="weg|${esc(k.id)}" aria-label="Version löschen" title="Version löschen">${ic('weg')}</button></div>`).join('') || '<p>Noch keine. Die erste entsteht beim nächsten Start.</p>'}</div>`, x => { const [a, id] = x.split('|'); auf(async () => { if (a === 'weg') { await wirfWeg(id); return versionen(c); } const Q = await holStand(id); await halteFest(c.P, 'vor').catch(() => { }); c.ersetze(Q); c.toast('Der alte Stand ist zurück. Dein letzter Stand liegt auch bei den Versionen.'); }); }, 'breit');
  d.querySelector('form').onsubmit = e => { e.preventDefault(); const n = d.querySelector('input').value.trim(); auf(async () => { await halteFest(c.P, 'hand', n); c.toast('Gesichert'); versionen(c); }); };
}

// Teilen ---------------------------------------------------------------------------------------------------------------------------------------------------------------------
const b64 = b => { let s = ''; for (let i = 0; i < b.length; i += 8192) s += String.fromCharCode(...b.subarray(i, i + 8192)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }, von64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), z => z.charCodeAt(0));
/** eigene Dateien (Modelle, Bilder, Töne) passen in keinen Link */
export const eigeneDateien = P => { const s = new Set(P.modelle.map(m => m.id).filter(i => !/^(form|kn):/.test(i))); JSON.stringify(P).replace(/lager:\/\/([\w-]+)/g, (_, i) => s.add(i)); return [...s]; };
export async function linkVon(P) { const { t, id, uebung, ...R } = P, s = b64(await presse(JSON.stringify(R))); return location.origin + location.pathname + '#/spiel/' + s; }
/** c: {P, dlg, toast, datei()} */
export async function teileSpiel(c) {
  const P = c.P, n = eigeneDateien(P).length, link = n ? '' : await linkVon(P), zu = link.length > MAXLINK, als = '<button class="knopf leer" data-x="datei">Als Datei sichern</button>';
  if (n || zu) return c.dlg(`<h2>Teilen</h2><p>${n ? `Dein Spiel benutzt ${n === 1 ? 'eine eigene Datei' : n + ' eigene Dateien'} aus „Meine Dateien“. So etwas passt nicht in einen Link.` : 'Dein Spiel ist zu groß für einen Link.'} Sichere es als Datei und schick die Datei. Geöffnet wird sie auf der Studio-Startseite mit „Spiel aus Datei öffnen“.</p><div class="reihe">${als}</div>`, x => x === 'datei' && c.datei());
  const kann = !!navigator.share, k = link.length, d = c.dlg(`<h2>Teilen</h2><p>In diesem Link steckt dein ganzes Spiel. Wer ihn öffnet, bekommt eine eigene Kopie zum Spielen und Umbauen. Dein Spiel hier ändert sich dadurch nicht.</p><input class="s2link" readonly value="${esc(link)}" aria-label="Link"><p class="klein">Der Link hat ${k.toLocaleString('de')} Zeichen. ${k > 2000 ? 'In WhatsApp und E-Mails geht das, Discord erlaubt nur 2.000 in einer Nachricht. Dort schickst du besser die Datei.' : 'Das passt überall hinein.'}</p><div class="reihe">${kann ? '<button class="knopf" data-tl="teile">Teilen</button>' : ''}<button class="knopf${kann ? ' leer' : ''}" data-tl="kopie">Link kopieren</button>${als}</div>`, x => x === 'datei' && c.datei());
  d.querySelector('.s2link').onfocus = e => e.target.select(); d.querySelectorAll('[data-tl]').forEach(b => { b.onclick = () => { if (b.dataset.tl === 'teile') navigator.share({ title: P.name, text: `Mein Spiel „${P.name}“ aus Klammer`, url: link }).catch(() => { }); else navigator.clipboard?.writeText(link).then(() => { c.toast('Kopiert'); d.close(); }, () => { d.querySelector('.s2link').select(); c.toast('Markiert. Jetzt kopieren.'); }); }; });
}

// Fremde Spiele säubern --------------------------------------------------------------------------------------------------------------------------------------------------------
const ROH = new Set(['code']), FARBEN = /^(farbe2?|haut|tfarbe|color\d?|.*Color3?|OutdoorAmbient|Ambient)$/i, BOESE = new Set(['__proto__', 'constructor', 'prototype']);
/** nimmt aus allem Fremden heraus, was in die Seite geraten könnte. Code bleibt, wie er ist: Er läuft abgeschottet */
export function saeubere(w, k = '', tief = 0) {
  if (tief > 40) return null; if (w === null || typeof w === 'boolean') return w; if (typeof w === 'number') return Number.isFinite(w) ? w : 0;
  if (typeof w === 'string') { if (ROH.has(k)) return w.slice(0, 400000); if (w[0] === '#' && FARBEN.test(k)) return /^#[\da-f]{6}$/i.test(w) ? w : '#a3a2a5'; return w.replace(/</g, '‹').replace(/>/g, '›').replace(/"/g, '”').slice(0, 4e6); }
  if (Array.isArray(w)) return w.slice(0, 50000).map(x => saeubere(x, k, tief + 1)); const r = {}; for (const [a, b] of Object.entries(w)) { if (BOESE.has(a)) continue; r[a.replace(/[<>"]/g, '').slice(0, 120)] = saeubere(b, a, tief + 1); } return r;
}
const kennung = /^[\w@:./?=&,;%+~ äöüÄÖÜß-]{1,400}$/;
const LISTEN = ['teile', 'gruppen', 'dinge', 'modelle', 'gui', 'eingabe', 'lua', 'cpp', 'mats', 'formen', 'bilder', 'filme', 'effekte'], JELEVEL = new Set(['teile', 'gruppen', 'dinge', 'gui', 'lua', 'bilder', 'filme']);
const zahl3 = (a, s) => (Array.isArray(a) && a.length === 3 ? a.map((v, i) => (Number.isFinite(+v) ? +v : s[i])) : [...s]), objekt = o => !!o && typeof o === 'object' && !Array.isArray(o);
/** Listen, Farben und Zahlen einer Welt. K: welche Listen dazugehören */
function pruefeWelt(P, K) {
  for (const k of K) P[k] = Array.isArray(P[k]) ? P[k].filter(o => o && typeof o === 'object' && (o.id === undefined || typeof o.id === 'string' && kennung.test(o.id))) : []; if (P.teile.length > 20000) throw new Error('Das ist kein Spiel aus dem Studio.');
  for (const o of P.teile) { o.p = zahl3(o.p, [0, 5, 0]); o.r = zahl3(o.r, [0, 0, 0]); o.g = zahl3(o.g, [4, 4, 4]).map(v => Math.max(.01, Math.min(1e4, Math.abs(v)))); o.name = String(o.name ?? 'Part').slice(0, 100); if (!/^#[\da-f]{6}$/i.test(o.farbe)) o.farbe = '#a3a2a5'; for (const k of ['farbe2', 'haut']) if (k in o && !/^#[\da-f]{6}$/i.test(o[k])) delete o[k]; }
  for (const s of [...P.lua, ...(P.cpp || [])]) { s.code = String(s.code ?? ''); s.name = String(s.name ?? 'Script').slice(0, 100); } for (const e of P.gui) for (const k of ['farbe', 'tfarbe']) if (!/^#[\da-f]{6}$/i.test(e[k])) e[k] = '#ffffff';
  P.licht = objekt(P.licht) ? P.licht : {}; P.licht.fx = objekt(P.licht.fx) ? P.licht.fx : {}; if (P.umg !== undefined) { if (objekt(P.umg)) P.umg = { start: !!P.umg.start, eltern: /^\w{0,80}$/.test(P.umg.eltern || '') ? P.umg.eltern || '' : '' }; else delete P.umg; } if (P.gelaende !== undefined && typeof P.gelaende !== 'string') P.gelaende = '';
}
/** prüft den Aufbau und gibt ein sauberes Spiel mit neuer Nummer zurück */
export function pruefeSpiel(roh) {
  if (!roh || typeof roh !== 'object' || !Array.isArray(roh.teile) || roh.teile.length > 20000) throw new Error('Das ist kein Spiel aus dem Studio.'); const P = saeubere(roh);
  if (P.v === 2) {
    pruefeWelt(P, LISTEN); P.tabellen = pruefeTabellen(roh.tabellen); const L = Array.isArray(P.level) ? P.level.filter(l => objekt(l) && typeof l.id === 'string' && kennung.test(l.id) && (l.w === null || l.id === P.jetzt || objekt(l.w))).slice(0, 60) : [];
    if (L.length && L.some(l => l.id === P.jetzt)) P.level = L.map(l => { if (l.id === P.jetzt) return { id: l.id, name: String(l.name || 'Level').slice(0, 40), w: null }; if (!objekt(l.w)) return null; pruefeWelt(l.w, JELEVEL); return { id: l.id, name: String(l.name || 'Level').slice(0, 40), w: l.w }; }).filter(Boolean); else { delete P.level; delete P.jetzt; }
  }
  P.lang = P.lang === 'cpp' ? 'cpp' : 'lua'; P.name = String(P.name || 'Spiel').slice(0, 80); delete P.uebung; return { ...P, id: 'p' + Date.now().toString(36), t: Date.now() };
}
export const ausLink = async s => pruefeSpiel(JSON.parse(await entpresse(von64(s))));
/** Dateien aus einer Spieldatei: nur harmlose Namen und Kennungen */
export const saubereDateien = L => (Array.isArray(L) ? L : []).filter(e => e && /^[\w-]{1,60}$/.test(e.id) && Array.isArray(e.dateien)).map(e => ({ ...saeubere({ ...e, dateien: null }), dateien: e.dateien.filter(d => typeof d?.b === 'string').map(d => ({ n: String(d.n ?? '').replace(/[<>"]/g, ''), b: d.b })) }));
