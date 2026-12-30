# JavaScript: Objekte und Funktionen | art js
Daten bündeln und eigene Befehle bauen.
## Objekte
Ein Objekt sammelt Werte unter Namen: `{ name: "Mia", level: 3 }`. Zugriff mit Punkt oder, wenn der Name in einer Variable steht, mit Klammern. Neue Felder entstehen einfach beim Zuweisen.
```demo
const held = { name: "Mia", leben: 100 };
held.leben -= 20;
held.gold = 5;  //» Neu dazu
const feld = "gold";
console.log(held.leben, held[feld]);
delete held.gold;
console.log(held);
```
?? `const k = "name"`. Wie kommst du an den Namen?
+ `held[k]`
- `held.k`
- `held(k)`
= held.k sucht ein Feld, das wirklich k heißt.
!! `const preise = { Brot: 3, Milch: 1 };` und `const wahl = "Milch";` Erhöhe den Preis der Wahl um 1 und gib ihn aus.
```start
const preise = { Brot: 3, Milch: 1 };
const wahl = "Milch";
```
```loesung
const preise = { Brot: 3, Milch: 1 };
const wahl = "Milch";
preise[wahl] += 1;
console.log(preise[wahl]);
```
% code /preise\[wahl\]/ | Greif mit der Variable zu
## Schlüssel und Werte
`Object.keys(o)` liefert alle Namen als Liste, `Object.values(o)` alle Werte, `Object.entries(o)` Paare. Damit kannst du Objekte durchlaufen und mit map und filter bearbeiten.
```demo
const lager = { Holz: 5, Stein: 2 };
console.log(Object.keys(lager), Object.values(lager));
for (const [ware, n] of Object.entries(lager)) {
  console.log(`${ware}: ${n}`);
}
```
?? Wie zählst du die Felder eines Objekts o?
+ `Object.keys(o).length`
- `o.length`
- `o.size`
= Objekte haben keine Länge.
!! `const punkte = { Mia: 40, Ben: 25, Cem: 30 };` Gib die Summe aller Punkte aus und darunter die Anzahl der Spieler.
```start
const punkte = { Mia: 40, Ben: 25, Cem: 30 };
```
```loesung
const punkte = { Mia: 40, Ben: 25, Cem: 30 };
console.log(Object.values(punkte).reduce((s, x) => s + x, 0));
console.log(Object.keys(punkte).length);
```
% code /Object\.(values|entries|keys)\(/ | Benutze Object.values
## Auspacken
Mit `const { name, level } = spieler` holst du Felder direkt in Variablen. Auch Vorgaben gehen: `{ gold = 0 }`. Das ist überall in modernem JavaScript zu sehen, auch bei Parametern.
```demo
const spieler = { name: "Mia", level: 7 };
const { name, level, gold = 0 } = spieler;  //» gold fehlt, also 0
console.log(name, level, gold);
function zeige({ name, level }) {  //» Direkt beim Parameter
  console.log(`${name} (${level})`);
}
zeige(spieler);
```
?? Was ist x nach `const { x = 5 } = {}`?
+ 5
- undefined
- Ein Fehler
= Die Vorgabe greift, wenn das Feld fehlt.
!! `const buch = { titel: "Momo", autor: { nach: "Ende" } };` Packe `titel` aus und gib `Momo von Ende` aus.
```start
const buch = { titel: "Momo", autor: { nach: "Ende" } };
```
```loesung
const buch = { titel: "Momo", autor: { nach: "Ende" } };
const { titel, autor } = buch;
console.log(`${titel} von ${autor.nach}`);
```
% code /\{\s*titel\b.*\}\s*=/ | Packe mit { } aus
## Sicher tief greifen
`a?.b?.c` liefert undefined statt eines Fehlers, wenn unterwegs etwas fehlt. Zusammen mit `??` bekommst du eine Vorgabe. Perfekt für Daten aus dem Internet, die unvollständig sein können.
```demo
const a = { adresse: { ort: "Ulm" } };
const b = {};
console.log(a.adresse?.ort);
console.log(b.adresse?.ort);  //» Kein Absturz
console.log(b.adresse?.ort ?? "unbekannt");
```
?? Was passiert bei `b.adresse.ort` ohne Fragezeichen?
+ Ein Fehler, denn adresse ist undefined
- undefined
- Ein leerer Text
= Genau davor schützt ?.
!! `const nutzer = [{ profil: { bio: "Hi" } }, {}];` Gib für beide die bio aus, mit der Vorgabe `leer`.
```start
const nutzer = [{ profil: { bio: "Hi" } }, {}];
```
```loesung
const nutzer = [{ profil: { bio: "Hi" } }, {}];
for (const n of nutzer) console.log(n.profil?.bio ?? "leer");
```
% code /\?\./ | Benutze ?.
## Kopieren und verbinden
`{ ...alt, level: 5 }` kopiert ein Objekt und überschreibt dabei Felder. Was weiter rechts steht, gewinnt. Innere Objekte bleiben geteilt, für eine echte tiefe Kopie nimmst du `structuredClone(alt)`.
```demo
const vorlage = { leben: 100, tempo: 5 };
const boss = { ...vorlage, leben: 900 };
console.log(boss, vorlage.leben);
const a = { tasche: ["Seil"] };
const b = structuredClone(a);
b.tasche.push("Axt");
console.log(a.tasche.length);  //» Unberührt
```
?? Was ist `{ ...{ x: 1 }, x: 2 }.x`?
+ 2
- 1
- 12
= Rechts gewinnt.
!! `const standard = { ton: true, farbe: "blau" };` und `const eigene = { farbe: "rot" };` Verbinde beide, eigene gewinnt, und gib ton und farbe aus.
```start
const standard = { ton: true, farbe: "blau" };
const eigene = { farbe: "rot" };
```
```loesung
const standard = { ton: true, farbe: "blau" };
const eigene = { farbe: "rot" };
const alles = { ...standard, ...eigene };
console.log(alles.ton, alles.farbe);
```
% code /\.\.\.standard/ | Benutze ...
## Funktionen
`function name(a, b) { return ... }`. Vorgabewerte gehen mit `=`. Fehlt beim Aufruf ein Argument, ist es `undefined`, zu viele werden einfach ignoriert. Mit `...werte` sammelst du beliebig viele.
```demo
function rabatt(preis, prozent = 10) {
  return preis * (100 - prozent) / 100;
}
console.log(rabatt(200), rabatt(200, 50));
function summe(...x) { return x.reduce((s, y) => s + y, 0); }
console.log(summe(1, 2, 3));
```
?? Was liefert eine Funktion ohne return?
+ undefined
- 0
- null
= Darum vergiss das return nicht.
!! Schreibe `schnitt(...zahlen)`, die den Durchschnitt liefert, bei keiner Zahl 0. Gib `schnitt(2, 4, 9)` und `schnitt()` aus.
```loesung
function schnitt(...zahlen) {
  if (!zahlen.length) return 0;
  return zahlen.reduce((s, x) => s + x, 0) / zahlen.length;
}
console.log(schnitt(2, 4, 9));
console.log(schnitt());
```
% js schnitt(10) === 10 | Ein einzelner Wert
## Pfeilfunktionen
`(a, b) => a + b` ist eine kurze Funktion. Steht nach dem Pfeil direkt ein Ausdruck, wird er zurückgegeben. Mit `{ }` brauchst du wieder ein `return`. Willst du ein Objekt liefern, kommt es in runde Klammern.
```demo
const plus = (a, b) => a + b;
const quadrat = x => x * x;  //» Ein Parameter: Klammern dürfen weg
const held = name => ({ name, leben: 100 });  //» Objekt in ( )
console.log(plus(2, 3), quadrat(5), held("Mia"));
```
?? Was liefert `(x => { x * 2 })(4)`?
+ undefined
- 8
- 4
= Mit geschweiften Klammern fehlt das return.
!! Schreibe `const netto = ...` als Pfeilfunktion: brutto durch 1.19, auf 2 Stellen gerundet als Zahl. Gib `netto(119)` und `netto(50)` aus.
```loesung
const netto = brutto => Math.round(brutto / 1.19 * 100) / 100;
console.log(netto(119));
console.log(netto(50));
```
% code /=>/ | Benutze eine Pfeilfunktion
## Closures
Eine Funktion merkt sich die Variablen, in deren Nähe sie entstand. So baust du etwas mit eigenem Gedächtnis, an das niemand sonst herankommt.
```demo
function zaehler() {
  let n = 0;
  return () => ++n;  //» Merkt sich n
}
const a = zaehler(), b = zaehler();
a(); a();
console.log(a(), b());
```
?? Warum ist b() hier 1?
+ Jeder Aufruf von zaehler legt ein eigenes n an
- b läuft später
- n wird geteilt
= a und b haben getrennte Gedächtnisse.
!! Schreibe `einmal(f)`: liefert eine Funktion, die f nur beim ersten Mal ausführt. Teste mit einer, die `Willkommen` ausgibt, und rufe sie dreimal auf.
```loesung
function einmal(f) {
  let fertig = false;
  return () => {
    if (fertig) return;
    fertig = true;
    f();
  };
}
const gruss = einmal(() => console.log("Willkommen"));
gruss();
gruss();
gruss();
```
% js (() => { let n = 0; const f = einmal(() => n++); f(); f(); return n === 1; })() | Läuft nur einmal
## Klassen
`class` ist ein Bauplan, `constructor` füllt die Startwerte, `this` ist das Objekt. Mit `new` baust du eines. Felder mit `#` am Anfang sind privat.
```demo
class Konto {
  #stand = 0;  //» Von außen unsichtbar
  constructor(name) { this.name = name; }
  einzahlen(n) { if (n > 0) this.#stand += n; return this; }
  get stand() { return this.#stand; }  //» Liest sich wie ein Feld
}
const k = new Konto("Mia").einzahlen(50).einzahlen(-9);
console.log(k.name, k.stand);
```
?? Was bewirkt `get stand()`?
+ `k.stand` ohne Klammern liefert den Wert
- Es holt Daten aus dem Internet
- Es macht stand öffentlich änderbar
= Ein Getter tut so, als wäre er ein Feld.
!! Schreibe `class Lampe` mit `an = false` und `schalte()`. Schalte 3-mal und gib `an` aus.
```loesung
class Lampe {
  an = false;
  schalte() {
    this.an = !this.an;
  }
}
const l = new Lampe();
for (let i = 0; i < 3; i++) l.schalte();
console.log(l.an);
```
% js new Lampe().an === false | Neue Lampen sind aus
## Vererbung
`class Boss extends Gegner` übernimmt alles. `super(...)` ruft den constructor der Eltern auf, das **muss** vor `this` stehen. `super.methode()` ruft deren Fassung.
```demo
class Gegner {
  constructor(leben) { this.leben = leben; }
  info() { return `${this.leben} Leben`; }
}
class Boss extends Gegner {
  constructor(name) { super(500); this.name = name; }
  info() { return `${this.name}: ${super.info()}`; }  //» Alte Fassung erweitern
}
console.log(new Boss("Gorm").info());
```
?? Was passiert, wenn `super()` im constructor fehlt?
+ Ein Fehler, sobald this benutzt wird
- Nichts
- leben ist 0
= Erst müssen die Eltern gebaut werden.
!! Schreibe `class Kreis extends Form` mit `r` und `flaeche()` (3.14 mal r mal r). Gib `new Kreis("Rad", 10).text()` aus.
```start
class Form {
  constructor(name) { this.name = name; }
  text() { return `${this.name}: ${this.flaeche()}`; }
}
```
```loesung
class Form {
  constructor(name) { this.name = name; }
  text() { return `${this.name}: ${this.flaeche()}`; }
}
class Kreis extends Form {
  constructor(name, r) {
    super(name);
    this.r = r;
  }
  flaeche() {
    return 3.14 * this.r * this.r;
  }
}
console.log(new Kreis("Rad", 10).text());
```
% code /extends\s+Form/ | Kreis erbt von Form

# JavaScript: Warten und Fehler | art js
Zeit, Versprechen und was tun, wenn etwas schiefgeht.
## setTimeout
`setTimeout(f, 1000)` ruft f nach **mindestens** 1000 Millisekunden auf. Der Code darunter läuft sofort weiter. Mit `clearTimeout(id)` nimmst du es zurück.
```demo
setTimeout(() => console.log("später"), 200);
const id = setTimeout(() => console.log("nie"), 100);
clearTimeout(id);
console.log("sofort");
```
?? Was kommt zuerst?
+ sofort
- später
- nie
= setTimeout wartet nicht, es plant nur.
!! Gib nach 100 ms `Zwei`, nach 200 ms `Drei` und sofort `Eins` aus.
```loesung
setTimeout(() => console.log("Zwei"), 100);
setTimeout(() => console.log("Drei"), 200);
console.log("Eins");
```
% code /setTimeout\(/ | Benutze setTimeout
## setInterval
`setInterval(f, 100)` ruft f immer wieder auf, bis du es mit `clearInterval(id)` stoppst. Vergiss das Stoppen nicht. Für Bewegung auf der Seite gibt es das bessere `requestAnimationFrame`.
```demo
let n = 3;
const id = setInterval(() => {
  console.log(n);
  n--;
  if (n === 0) {
    clearInterval(id);  //» Stopp
    console.log("Start");
  }
}, 100);
```
?? Wie stoppst du ein Intervall?
+ `clearInterval(id)`
- `stop()`
- `break`
= Darum merkt man sich die id.
!! Gib alle 50 ms `Tick` aus, genau 4-mal, danach `Fertig`.
```loesung
let n = 0;
const id = setInterval(() => {
  console.log("Tick");
  n++;
  if (n === 4) {
    clearInterval(id);
    console.log("Fertig");
  }
}, 50);
```
% code /clearInterval\(/ | Stopp das Intervall
## Promises
Ein **Promise** ist ein Versprechen: Das Ergebnis kommt später. Mit `.then(f)` sagst du, was dann passiert, mit `.catch(f)`, was bei einem Fehler. Alles, was länger dauert (Laden, Kamera), liefert Promises.
```demo
const warte = ms => new Promise(fertig => setTimeout(fertig, ms));
warte(100).then(() => console.log("100 ms um"));
Promise.reject(new Error("kaputt")).catch(e => console.log(e.message));
console.log("läuft weiter");
```
?? Was ist ein Promise?
+ Ein Platzhalter für ein Ergebnis, das noch kommt
- Eine Schleife
- Ein Fehler
= Wie ein Abholschein.
!! Schreibe `hole(name)`, das nach 50 ms den Text `Daten von ` plus Name liefert (Promise). Gib das Ergebnis für `"Mia"` mit then aus.
```loesung
function hole(name) {
  return new Promise(fertig => setTimeout(() => fertig("Daten von " + name), 50));
}
hole("Mia").then(t => console.log(t));
```
% code /new Promise\(/ | Baue ein Promise
% code /\.then\(|await/ | Warte auf das Ergebnis
## async und await
Mit `await` wartest du auf ein Promise, ohne then. Das geht nur in einer Funktion mit `async`. Der Code liest sich wieder von oben nach unten, und die Seite bleibt trotzdem bedienbar.
```demo
const warte = ms => new Promise(f => setTimeout(f, ms));
async function start() {
  console.log("3");
  await warte(100);
  console.log("2");
  await warte(100);
  console.log("1");
}
start();
console.log("Die Seite läuft weiter");  //» Kommt nach der 3
```
?? Wo darf `await` stehen?
+ In einer async-Funktion
- Überall
- Nur in Schleifen
= Auch ganz oben in Modulen geht es.
!! Schreibe `async function ampel()`, die Rot, Grün, Gelb mit je 50 ms Pause ausgibt. Rufe sie auf.
```loesung
const warte = ms => new Promise(f => setTimeout(f, ms));
async function ampel() {
  for (const f of ["Rot", "Grün", "Gelb"]) {
    console.log(f);
    await warte(50);
  }
}
ampel();
```
% code /\bawait\b/ | Benutze await
## Gleichzeitig laden
Drei Dinge nacheinander mit await dauern dreimal so lang. `Promise.all([a, b, c])` startet alle zusammen und wartet, bis alle fertig sind. Die Ergebnisse kommen in der richtigen Reihenfolge.
```demo
const lade = (name, ms) => new Promise(f => setTimeout(() => f(name), ms));
async function start() {
  const t = Date.now();
  const r = await Promise.all([lade("Bild", 150), lade("Text", 50), lade("Ton", 100)]);
  console.log(r);
  console.log(Date.now() - t < 280);  //» So lang wie das Langsamste
}
start();
```
?? Drei Dinge dauern 1, 2 und 3 Sekunden. Wie lang dauert Promise.all?
+ Etwa 3 Sekunden
- 6 Sekunden
- 1 Sekunde
= Alle laufen gleichzeitig.
!! Mit der gegebenen `preis`-Funktion: Hol die Preise von Apfel, Brot und Käse gleichzeitig und gib die Summe aus.
```start
const preis = w => new Promise(f => setTimeout(() => f({ Apfel: 1, Brot: 3, Käse: 7 }[w]), 60));
```
```loesung
const preis = w => new Promise(f => setTimeout(() => f({ Apfel: 1, Brot: 3, Käse: 7 }[w]), 60));
Promise.all(["Apfel", "Brot", "Käse"].map(preis)).then(p => {
  console.log(p.reduce((s, x) => s + x, 0));
});
```
% code /Promise\.all\(/ | Benutze Promise.all
## try und catch
Fehler fängst du mit `try { } catch (e) { }`. `e.message` ist der Grund. `finally` läuft immer. Mit `throw new Error("...")` meldest du selbst einen Fehler. Das klappt auch mit await.
```demo
function teile(a, b) {
  if (b === 0) throw new Error("Teilen durch 0");
  return a / b;
}
try {
  console.log(teile(6, 2));
  console.log(teile(1, 0));
  console.log("kommt nie");
} catch (e) {
  console.log("Fehler:", e.message);
} finally {
  console.log("Ende");
}
```
?? Was passiert mit dem Rest von `try` nach einem Fehler?
+ Er wird übersprungen
- Er läuft weiter
- Er wird wiederholt
= Es geht direkt bei catch weiter.
!! Schreibe `lies(text)`, die `JSON.parse(text)` liefert oder bei kaputtem Text `null`. Gib `lies('{"a": 5}').a` und `lies("quatsch")` aus.
```loesung
function lies(text) {
  try {
    return JSON.parse(text);
  } catch {
    return null;
  }
}
console.log(lies('{"a": 5}').a);
console.log(lies("quatsch"));
```
% code /\bcatch\b/ | Benutze try und catch
## JSON
`JSON.stringify(o)` macht Text aus Daten, `JSON.parse(t)` Daten aus Text. So speichert und verschickt man alles im Web. Funktionen und undefined gehen dabei verloren. Mit `null, 2` wird es schön eingerückt.
```demo
const stand = { level: 3, tasche: ["Seil"], lauf: () => 1 };
const text = JSON.stringify(stand);
console.log(text);  //» lauf ist weg
console.log(JSON.parse(text).tasche[0]);
console.log(JSON.stringify({ a: 1 }, null, 2));
```
?? Was geht bei JSON verloren?
+ Funktionen
- Zahlen
- Listen
= JSON kennt nur Daten, keinen Code.
!! `const t = '[{"n":"Mia","p":40},{"n":"Ben","p":60}]';` Lies den Text ein und gib die Summe von p aus.
```start
const t = '[{"n":"Mia","p":40},{"n":"Ben","p":60}]';
```
```loesung
const t = '[{"n":"Mia","p":40},{"n":"Ben","p":60}]';
console.log(JSON.parse(t).reduce((s, x) => s + x.p, 0));
```
% code /JSON\.parse\(/ | Benutze JSON.parse
## Datum
`new Date(2026, 11, 24)` ist der 24. Dezember: Monate zählen ab **0**! `getFullYear`, `getMonth`, `getDate`, `getDay` holen Teile. `toLocaleDateString("de-DE", ...)` schreibt es schön. Zwei Daten abgezogen ergeben Millisekunden.
```demo
const d = new Date(2026, 11, 24);  //» 11 ist Dezember
console.log(d.getFullYear(), d.getMonth() + 1, d.getDate());
console.log(d.toLocaleDateString("de-DE", { weekday: "long", day: "numeric", month: "long" }));
const tage = (Date.UTC(2026, 11, 24) - Date.UTC(2026, 11, 1)) / 86_400_000;
console.log(tage);
```
?? Welcher Monat ist `new Date(2026, 0, 1)`?
+ Januar
- Dezember
- Ein Fehler
= Der erste Monat hat die Nummer 0.
!! Gib aus, wie viele Tage zwischen dem 1.3.2026 und dem 10.4.2026 liegen. Benutze `Date.UTC`.
```loesung
console.log((Date.UTC(2026, 3, 10) - Date.UTC(2026, 2, 1)) / 86400000);
```
% code /Date/ | Rechne mit Date
### Wettrennen
Drei Läufer, die gleichzeitig starten.
!! Schreibe `async function rennen()`. `laeufer` hat Namen und Zeiten in ms. Alle starten gleichzeitig, jeder meldet sich im Ziel mit Platz: `1. Ben`. Sind alle da, gib `Rennen vorbei` aus.
```start
const laeufer = [["Mia", 150], ["Ben", 50], ["Cem", 250]];
const warte = ms => new Promise(f => setTimeout(f, ms));
```
```loesung
const laeufer = [["Mia", 150], ["Ben", 50], ["Cem", 250]];
const warte = ms => new Promise(f => setTimeout(f, ms));
async function rennen() {
  let platz = 0;
  await Promise.all(laeufer.map(async ([name, ms]) => {
    await warte(ms);
    platz++;
    console.log(`${platz}. ${name}`);
  }));
  console.log("Rennen vorbei");
}
rennen();
```
~ Ein Zähler für den Platz
~ Alle Läufer mit `map` in Promises verwandeln
~ Mit `Promise.all` auf alle warten
* Eine Pfeilfunktion darf auch `async` sein.
% code /Promise\.all\(/ | Benutze Promise.all
