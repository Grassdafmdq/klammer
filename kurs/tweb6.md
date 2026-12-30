# JavaScript: Fehler finden | art js
Kaputter Code zum Reparieren. Die Konsole ist dabei dein bester Freund.
## is not defined
„punkt is not defined“ heißt: Diesen Namen kennt JavaScript hier nicht. Meistens ist es ein **Tippfehler**, oder die Variable wurde in einem anderen Block angelegt. `let` und `const` gelten nur in den geschweiften Klammern, in denen sie stehen.
```demo
let punkte = 10;
if (punkte > 5) {
  const bonus = 3;  //» Gilt nur in diesem Block
  punkte += bonus;
}
console.log(punkte);
console.log(typeof bonus);  //» Draußen unbekannt
```
?? Du legst `let x` in einer Schleife an und willst x danach ausgeben. Was passiert?
+ x is not defined
- Der letzte Wert erscheint
- undefined erscheint
= Lege x vor der Schleife an.
!! `ergebnis` ist außerhalb des Blocks unbekannt. Repariere den Code, er soll „Gewonnen“ ausgeben.
```start
const punkte = 12;
if (punkte >= 10) {
  let ergebnis = "Gewonnen";
} else {
  let ergebnis = "Verloren";
}
console.log(ergebnis);
```
```loesung
const punkte = 12;
let ergebnis;
if (punkte >= 10) {
  ergebnis = "Gewonnen";
} else {
  ergebnis = "Verloren";
}
console.log(ergebnis);
```
* Lege die Variable vor dem if an.
% code /Verloren/ | Der andere Fall ist noch da
## Cannot read properties of undefined
Diese Meldung heißt: **Vor dem Punkt** steht nichts. In Klammern steht, was du lesen wolltest, zum Beispiel `(reading 'name')`. Gib das Ding davor aus, dann siehst du sofort, was fehlt.
```demo
const spieler = { name: "Mia", team: undefined };
console.log(spieler.team);  //» Hier fehlt etwas
console.log(spieler.team?.farbe ?? "kein Team");  //» ?. hält rechtzeitig an
```
?? `liste[3].name` meldet diesen Fehler. Was ist der Grund?
+ `liste[3]` gibt es nicht
- `name` ist falsch geschrieben
- `liste` gibt es nicht
= Ein fehlender Name allein wäre nur undefined, kein Fehler.
!! Die Schleife greift einmal zu weit. Repariere sie, ohne `?.` zu benutzen.
```start
const spieler = [{ name: "Mia" }, { name: "Tom" }];
for (let i = 0; i <= spieler.length; i++) {
  console.log(spieler[i].name);
}
```
```loesung
const spieler = [{ name: "Mia" }, { name: "Tom" }];
for (let i = 0; i < spieler.length; i++) {
  console.log(spieler[i].name);
}
```
% nicht /\?\./ | Ohne ?.
## Pfeil ohne return
Eine Pfeilfunktion gibt nur dann von allein etwas zurück, wenn **keine** geschweiften Klammern da sind. Mit `{ }` brauchst du `return`, sonst kommt überall undefined heraus.
```demo
console.log([1, 2].map(x => x * 2));  //» Ohne Klammern: automatisch
console.log([1, 2].map(x => { x * 2; }));  //» return vergessen
console.log([1, 2].map(x => { return x * 2; }));
```
?? Wie gibst du mit einem Pfeil ein Objekt zurück?
+ `x => ({ wert: x })`
- `x => { wert: x }`
- `x => [wert: x]`
= Ohne runde Klammern hält JavaScript die geschweiften für einen Block.
!! `map` liefert nur undefined und `filter` eine leere Liste. Repariere beide. Erwartet: `[20, 30]`.
```start
const zahlen = [1, 2, 3];
const mal = zahlen.map(z => { z * 10; });
const gross = mal.filter(z => { z > 15; });
console.log(gross);
```
```loesung
const zahlen = [1, 2, 3];
const mal = zahlen.map(z => z * 10);
const gross = mal.filter(z => z > 15);
console.log(gross);
```
% code /\.map\(/ | Behalte map
% code /\.filter\(/ | Behalte filter
## Text und Zahl im Vergleich
Eingaben sind Text, und Text wird **Zeichen für Zeichen** verglichen. Darum ist `"9" > "10"` wahr, denn die 9 kommt nach der 1. Auch `sort()` sortiert Zahlen ohne Regel wie Text.
```demo
console.log("9" > "10");  //» Als Text: wahr
console.log(Number("9") > Number("10"));  //» Als Zahl: falsch
console.log([10, 9, 1].sort());  //» 1, 10, 9
```
?? Wie sortierst du Zahlen richtig?
+ `.sort((a, b) => a - b)`
- `.sort()`
- `.sort(Number)`
= Die Regel zieht ab, statt Text zu vergleichen.
!! Finde die höchste Punktzahl. Der Code sagt 95, richtig ist 120. Repariere ihn.
```start
const eingaben = ["95", "120", "8"];
let best = eingaben[0];
for (const e of eingaben) {
  if (e > best) best = e;
}
console.log(best);
```
```loesung
const eingaben = ["95", "120", "8"].map(Number);
let best = eingaben[0];
for (const e of eingaben) {
  if (e > best) best = e;
}
console.log(best);
```
% nicht /=\s*["']?120["']?\s*;/ | Lass den Code suchen
## await vergessen
Ohne `await` bekommst du nicht das Ergebnis, sondern das **Versprechen** darauf. Steht irgendwo „[object Promise]“, fehlt ein `await`.
```demo
const laden = async () => 42;
async function start() {
  console.log(String(laden()));  //» Nur das Versprechen
  console.log(await laden());  //» Der Wert
}
start();
```
?? In deiner Ausgabe steht „Punkte: [object Promise]“. Was ist los?
+ Vor dem Aufruf fehlt `await`
- Die Punkte sind zu groß
- Das Objekt ist leer
= Ein Promise ist nur das Versprechen, dass der Wert noch kommt.
!! Das Programm soll `Punkte: 7` ausgeben. Repariere es.
```start
const warte = ms => new Promise(fertig => setTimeout(fertig, ms));

async function hole() {
  await warte(20);
  return 7;
}

async function start() {
  const punkte = hole();
  console.log("Punkte: " + punkte);
}
start();
```
```loesung
const warte = ms => new Promise(fertig => setTimeout(fertig, ms));

async function hole() {
  await warte(20);
  return 7;
}

async function start() {
  const punkte = await hole();
  console.log("Punkte: " + punkte);
}
start();
```
% code /await\s+hole\(|hole\(\)\s*\.then/ | Warte auf hole
## Das Original geht kaputt
`sort`, `reverse`, `push` und `splice` ändern die Liste **selbst**. Wer die alte Reihenfolge noch braucht, kopiert vorher mit `[...liste]` oder nimmt `toSorted` und `toReversed`.
```demo
const a = [3, 1, 2];
const b = [...a].sort();  //» Erst kopieren, dann sortieren
console.log(a, b);
console.log(a.toReversed(), a);  //» Lässt a in Ruhe
```
?? Welche Methode verändert die Liste nicht?
+ `map`
- `sort`
- `push`
= map baut immer eine neue Liste.
!! Die Reihenfolge der Anmeldung soll erhalten bleiben. Repariere den Code: Zuerst sortiert ausgeben, dann die unveränderte Anmeldung.
```start
const anmeldung = ["Tom", "Ada", "Mia"];
const sortiert = anmeldung.sort();
console.log(sortiert.join(" "));
console.log(anmeldung.join(" "));
```
```loesung
const anmeldung = ["Tom", "Ada", "Mia"];
const sortiert = [...anmeldung].sort();
console.log(sortiert.join(" "));
console.log(anmeldung.join(" "));
```
## Mit der Konsole suchen
`console.log({ x, y })` zeigt Namen und Werte zusammen. `console.table` macht aus einer Liste eine Tabelle, `console.count` zählt, wie oft eine Stelle drankommt. In echten Browsern öffnest du die Konsole mit F12.
```demo
const x = 3, y = 4;
console.log({ x, y });  //» Mit Namen
function pruefe(n) {
  if (!Number.isFinite(n)) throw new Error("Keine Zahl: " + n);  //» Früh melden
  return n * 2;
}
console.log(pruefe(5));
```
?? Eine Zahl wird unterwegs zu NaN. Wie findest du die Stelle?
+ Den Wert nach jedem Schritt ausgeben
- Den Code neu schreiben
- Die Seite neu laden
= Zwischen dem letzten guten und dem ersten falschen Wert liegt der Fehler.
!! Der Gesamtpreis ist NaN. Suche mit `console.log`, welcher Eintrag schuld ist, repariere den **Zugriff** und gib am Ende nur `12` aus. Fehlt der Preis, zählt er 0.
```start
const korb = [{ name: "Apfel", preis: 2 }, { name: "Tüte" }, { name: "Brot", preis: 10 }];
let summe = 0;
for (const w of korb) {
  summe += w.preis;
}
console.log(summe);
```
```loesung
const korb = [{ name: "Apfel", preis: 2 }, { name: "Tüte" }, { name: "Brot", preis: 10 }];
let summe = 0;
for (const w of korb) {
  summe += w.preis ?? 0;
}
console.log(summe);
```
% code /\?\?|\|\||if/ | Fang den fehlenden Preis ab
### Kaputte Rangliste
Fünf Fehler verstecken sich hier. Arbeite dich von oben nach unten durch.
!! Erwartet wird: `1. Ada (120)`, `2. Mia (95)`, dann `Schnitt: 74.3`.
```start
const spieler = [
  { name: "Mia", punkte: "95" },
  { name: "Tom", punkte: "8" },
  { name: "Ada", punkte: "120" },
];

const sortiert = spieler.sort((a, b) => { b.punkte > a.punkte });
for (let i = 1; i < 2; i++) {
  console.log(`${i}. ${sortiert[i].Name} (${sortiert[i].punkte})`);
}

let summe = 0;
for (const s of spieler) summe += s.punkte;
console.log("Schnitt: " + summe / spieler.length.toFixed(1));
```
```loesung
const spieler = [
  { name: "Mia", punkte: "95" },
  { name: "Tom", punkte: "8" },
  { name: "Ada", punkte: "120" },
];

const sortiert = [...spieler].sort((a, b) => b.punkte - a.punkte);
for (let i = 0; i < 2; i++) {
  console.log(`${i + 1}. ${sortiert[i].name} (${sortiert[i].punkte})`);
}

let summe = 0;
for (const s of spieler) summe += Number(s.punkte);
console.log("Schnitt: " + (summe / spieler.length).toFixed(1));
```
~ Gib der Sortierregel ein Minus und ein return
~ Beginne bei Platz 0, zeige aber ab 1 an
~ Achte auf kleine Buchstaben bei `name`
~ Wandle die Punkte in Zahlen um und setze Klammern vor `toFixed`
* `(b - a)` sortiert vom Größten zum Kleinsten.

# JavaScript: Denkaufgaben | art js
Kleine Rätsel zum Knobeln. Die Befehle kennst du schon.
## Umdrehen und vergleichen
Ein Text hat kein `reverse`. Also: in Zeichen zerlegen, die Liste umdrehen, wieder zusammensetzen. Solche Ketten aus kleinen Schritten sind typisch für JavaScript.
```demo
const wort = "Regal";
console.log([...wort]);  //» In Zeichen zerlegt
console.log([...wort].reverse().join(""));  //» Umgedreht
```
?? Was macht `.join("")`?
+ Es setzt die Zeichen ohne Lücke zusammen
- Es löscht die Liste
- Es fügt Kommas ein
= Ohne Angabe wären es Kommas.
!! Schreibe `palindrom(t)`, die prüft, ob ein Text vorwärts wie rückwärts gleich ist. Leerzeichen und Großschreibung zählen nicht. Gib das Ergebnis für `"Ein Esel lese nie"` und `"Hallo"` aus.
```loesung
function palindrom(t) {
  const s = t.toLowerCase().replaceAll(" ", "");
  return s === [...s].reverse().join("");
}
console.log(palindrom("Ein Esel lese nie"));
console.log(palindrom("Hallo"));
```
% code /palindrom/ | Schreibe die Funktion
## Gruppieren
Eine Liste nach etwas aufteilen: nach Farbe, Klasse oder Anfangsbuchstabe. Ein Objekt sammelt für jeden Schlüssel eine eigene Liste. `(o[k] ??= []).push(x)` legt die Liste an, wenn sie noch fehlt.
```demo
const worte = ["Apfel", "Auto", "Ball"];
const nach = {};
for (const w of worte) {
  (nach[w[0]] ??= []).push(w);  //» Fehlt die Liste, wird sie angelegt
}
console.log(nach);
```
?? Was macht `a ??= b`?
+ Es setzt a auf b, aber nur wenn a noch fehlt
- Es vergleicht a und b
- Es setzt a immer auf b
= Fehlt heißt hier null oder undefined.
!! Gruppiere die Schüler nach ihrer Klasse und gib für jede Klasse eine Zeile aus: `5a: Mia, Tom` und `5b: Ada`.
```start
const schueler = [
  { name: "Mia", klasse: "5a" },
  { name: "Ada", klasse: "5b" },
  { name: "Tom", klasse: "5a" },
];
```
```loesung
const schueler = [
  { name: "Mia", klasse: "5a" },
  { name: "Ada", klasse: "5b" },
  { name: "Tom", klasse: "5a" },
];
const g = {};
for (const s of schueler) (g[s.klasse] ??= []).push(s.name);
for (const [k, n] of Object.entries(g)) console.log(`${k}: ${n.join(", ")}`);
```
% nicht /["'`]5b: Ada/ | Lass den Code gruppieren
## Passwort prüfen
Bei vielen Regeln hilft eine **Liste aus Prüfungen**. Jede besteht aus einem Test und einer Meldung. Danach filterst du alle heraus, die nicht erfüllt sind.
```demo
const regeln = [
  [/\d/, "Zahl fehlt"],
  [/[A-Z]/, "Großbuchstabe fehlt"],
];
const p = "hallo1";
console.log(regeln.filter(([r]) => !r.test(p)).map(([, text]) => text));
```
?? Was hilft am meisten gegen das Erraten eines Passworts?
+ Dass es lang ist
- Ein Ausrufezeichen am Ende
- Der Name des Haustiers
= Jedes zusätzliche Zeichen vervielfacht die Möglichkeiten.
!! Schreibe `fehler(p)`, die eine Liste von Meldungen liefert: `zu kurz` (unter 8 Zeichen), `keine Zahl`, `kein Großbuchstabe`, in dieser Reihenfolge. Gib die Ergebnisse für `"katze"` und `"KatzeHund7"` aus.
```loesung
function fehler(p) {
  const regeln = [
    [p.length >= 8, "zu kurz"],
    [/\d/.test(p), "keine Zahl"],
    [/[A-Z]/.test(p), "kein Großbuchstabe"],
  ];
  return regeln.filter(([ok]) => !ok).map(([, text]) => text);
}
console.log(fehler("katze"));
console.log(fehler("KatzeHund7"));
```
## Alle Kombinationen
Zwei Schleifen ineinander liefern jede Kombination. `flatMap` macht dasselbe in einer Zeile und legt alles in **eine** flache Liste.
```demo
const farben = ["rot", "blau"], groessen = ["S", "M"];
const alle = farben.flatMap(f => groessen.map(g => f + " " + g));
console.log(alle);  //» Vier Stück
```
?? 3 Pullover, 4 Hosen, 2 Mützen: Wie viele Outfits gibt es?
+ 24
- 9
- 12
= 3 mal 4 mal 2.
!! Baue ein Kartenspiel: 4 Farben (Herz, Karo, Pik, Kreuz) mal 8 Werte (7, 8, 9, 10, B, D, K, A), jede Karte als Text wie `Herz 7`. Gib die Anzahl, die erste und die letzte Karte aus, je eine Zeile.
```loesung
const farben = ["Herz", "Karo", "Pik", "Kreuz"];
const werte = ["7", "8", "9", "10", "B", "D", "K", "A"];
const karten = farben.flatMap(f => werte.map(w => `${f} ${w}`));
console.log(karten.length);
console.log(karten[0]);
console.log(karten.at(-1));
```
% code /flatMap|for[\s\S]*for/ | Kombiniere mit flatMap oder zwei Schleifen
## Nicht bei jedem Tippen
Eine Suche soll nicht bei jedem Buchstaben loslaufen, sondern erst, wenn kurz Ruhe ist. Das heißt **Debounce**: Jeder neue Aufruf löscht die alte Uhr und stellt sie neu.
```demo
let uhr;
function suche(text) {
  clearTimeout(uhr);  //» Alte Uhr löschen
  uhr = setTimeout(() => console.log("Suche:", text), 30);  //» Neue stellen
}
suche("K"); suche("Ka"); suche("Katze");  //» Nur die letzte kommt durch
```
?? Wofür ist Debounce **nicht** gut?
+ Für einen Sprung im Spiel, der sofort kommen muss
- Für ein Suchfeld
- Fürs automatische Speichern
= Debounce wartet absichtlich.
!! Schreibe `ruhig(f, ms)`, die eine neue Funktion liefert. Diese ruft f erst auf, wenn ms lang kein weiterer Aufruf kam. Teste sie mit dem Code im Start, es soll nur `3` erscheinen.
```start
// Hier kommt ruhig hin

const zeige = ruhig(x => console.log(x), 20);
zeige(1);
zeige(2);
zeige(3);
```
```loesung
function ruhig(f, ms) {
  let uhr;
  return (...werte) => {
    clearTimeout(uhr);
    uhr = setTimeout(() => f(...werte), ms);
  };
}

const zeige = ruhig(x => console.log(x), 20);
zeige(1);
zeige(2);
zeige(3);
```
* Die Uhr liegt außerhalb der inneren Funktion, damit sie erhalten bleibt.
% code /clearTimeout/ | Lösche die alte Uhr
## Auf dem Spielfeld suchen
Wie viele zusammenhängende Felder hat eine Insel? Starte auf einem Feld und **breite dich aus**: Nimm ein Feld aus der Liste, markiere es und lege seine Nachbarn dazu. So füllt auch der Farbeimer im Malprogramm.
```demo
const reihe = ["#", "#", ".", "#"];
const offen = [0], gesehen = new Set();
while (offen.length) {
  const i = offen.pop();
  if (reihe[i] !== "#" || gesehen.has(i)) continue;  //» Wasser oder schon da
  gesehen.add(i);
  offen.push(i - 1, i + 1);  //» Nachbarn
}
console.log(gesehen.size);
```
?? Warum merkt man sich die gesehenen Felder?
+ Sonst läuft man ewig zwischen zwei Feldern hin und her
- Damit die Liste sortiert ist
- Für die Farbe
= Jedes Feld kommt nur einmal dran.
!! Schreibe `insel(karte, x, y)`, die die Größe der Insel zählt, zu der das Feld gehört (rechts, links, oben, unten). Gib die Größe ab `(0, 0)` und ab `(4, 2)` aus.
```start
const karte = [
  "##..#",
  ".#..#",
  "..###",
];
```
```loesung
const karte = [
  "##..#",
  ".#..#",
  "..###",
];
function insel(karte, x, y) {
  const offen = [[x, y]], gesehen = new Set();
  while (offen.length) {
    const [a, b] = offen.pop(), k = a + "," + b;
    if (karte[b]?.[a] !== "#" || gesehen.has(k)) continue;
    gesehen.add(k);
    offen.push([a + 1, b], [a - 1, b], [a, b + 1], [a, b - 1]);
  }
  return gesehen.size;
}
console.log(insel(karte, 0, 0));
console.log(insel(karte, 4, 2));
```
* Als Merkzettel taugt ein Text wie `"4,2"`.
% nicht /console\.log\(\s*[35]\s*\)/ | Lass den Code zählen
## Rückgängig machen
Fast jede App kann „Rückgängig“. Du brauchst zwei Listen: **vorher** und **nachher**. Jede Änderung legt den alten Stand auf vorher und leert nachher.
```demo
let text = "a";
const vorher = [];
vorher.push(text);  //» Alten Stand merken
text = "ab";
text = vorher.pop();  //» Zurück
console.log(text);
```
?? Du gehst zwei Schritte zurück und schreibst etwas Neues. Was passiert mit „Wiederholen“?
+ Es wird geleert
- Es bleibt gleich
- Es wird doppelt so lang
= Der alte Weg nach vorn passt nicht mehr zum neuen Stand.
!! Baue `class Verlauf` mit `setze(wert)`, `zurueck()`, `vor()` und dem Feld `wert`. Am Anfang ist `wert` leer (`""`). Ist nichts mehr da, passiert nichts. Das Programm soll `b`, `a`, `b`, `x`, `x` ausgeben.
```start
// Hier kommt Verlauf hin

const v = new Verlauf();
v.setze("a"); v.setze("b"); console.log(v.wert);
v.zurueck(); console.log(v.wert);
v.vor(); console.log(v.wert);
v.zurueck(); v.setze("x"); console.log(v.wert);
v.vor(); console.log(v.wert);
```
```loesung
class Verlauf {
  wert = "";
  vorher = [];
  nachher = [];
  setze(w) {
    this.vorher.push(this.wert);
    this.nachher = [];
    this.wert = w;
  }
  zurueck() {
    if (!this.vorher.length) return;
    this.nachher.push(this.wert);
    this.wert = this.vorher.pop();
  }
  vor() {
    if (!this.nachher.length) return;
    this.vorher.push(this.wert);
    this.wert = this.nachher.pop();
  }
}

const v = new Verlauf();
v.setze("a"); v.setze("b"); console.log(v.wert);
v.zurueck(); console.log(v.wert);
v.vor(); console.log(v.wert);
v.zurueck(); v.setze("x"); console.log(v.wert);
v.vor(); console.log(v.wert);
```
% code /class\s+Verlauf/ | Eine Klasse Verlauf
### Taschenrechner ohne Tricks
Ein echter Klassiker: Rechne einen Text aus und beachte Punkt vor Strich.
!! Schreibe `rechne(text)` für Aufgaben wie `"2 + 3 * 4"`. Zahlen und Zeichen sind durch Leerzeichen getrennt, erlaubt sind `+ - * /`. Benutze kein `eval`. Gib `rechne("2 + 3 * 4")`, `rechne("20 / 4 - 1")` und `rechne("7")` aus.
```loesung
function rechne(text) {
  const t = text.split(" ");
  const strich = [Number(t[0])];
  for (let i = 1; i < t.length; i += 2) {
    const n = Number(t[i + 1]);
    if (t[i] === "+") strich.push(n);
    else if (t[i] === "-") strich.push(-n);
    else if (t[i] === "*") strich.push(strich.pop() * n);
    else strich.push(strich.pop() / n);
  }
  return strich.reduce((s, x) => s + x, 0);
}
console.log(rechne("2 + 3 * 4"));
console.log(rechne("20 / 4 - 1"));
console.log(rechne("7"));
```
~ Zerlege den Text an den Leerzeichen
~ Lege Zahlen bei plus und minus in eine Liste, bei minus mit umgekehrtem Vorzeichen
~ Rechne mal und geteilt sofort mit der letzten Zahl der Liste
~ Zähle am Ende alles zusammen
* Nach jedem Rechenzeichen kommt genau eine Zahl, du kannst also in Zweierschritten laufen.
% nicht /\beval\b|new\s+Function/ | Ohne eval
% nicht /console\.log\(\s*14\s*\)/ | Lass den Code rechnen

# HTML und CSS für Könner
Moderne Bausteine, mit denen Seiten bei allen Menschen und auf allen Geräten funktionieren.
## Für alle bedienbar
Manche Menschen steuern Seiten mit der Tastatur oder lassen sie sich vorlesen. Das klappt von allein, wenn du die **richtigen Tags** nimmst: Ein `<button>` ist mit Tab erreichbar, ein `<div>` nicht. Hat ein Knopf nur ein Symbol, gibt `aria-label` ihm einen Namen.
```demo
<button aria-label="Menü öffnen">☰</button> <!--» Wird als „Menü öffnen“ vorgelesen -->
<a href="#inhalt">Zum Inhalt springen</a>
<main id="inhalt"><p>Hier geht es los.</p></main>
```
?? Warum ist `<div onclick="...">` als Knopf schlecht?
+ Mit der Tastatur kommt man nicht hin
- Es ist langsamer
- Es sieht immer hässlich aus
= Außerdem weiß ein Vorleseprogramm nicht, dass man darauf drücken kann.
!! Mach aus dem `div` einen echten Knopf mit der Klasse `zu` und dem vorgelesenen Namen „Schließen“. Das × bleibt sichtbar.
```start
<div class="zu">×</div>
```
```loesung
<button class="zu" aria-label="Schließen">×</button>
```
% el button.zu | Ein echter Knopf
% js $("button.zu").getAttribute("aria-label") === "Schließen" | Vorgelesen wird „Schließen“
% js $("button.zu").textContent.trim() === "×" | Das × ist noch zu sehen
## Fokus sichtbar machen
Wer mit Tab durch die Seite geht, muss sehen, wo er ist. `:focus-visible` gilt nur bei Tastaturbedienung und stört beim Klicken nicht. **Entferne den Rahmen nie ersatzlos.**
```demo
<style>
  button { padding: 10px 16px; border: 0; border-radius: 6px; background: #ddd; }
  button:focus-visible { outline: 4px solid royalblue; outline-offset: 3px; } /*» Drück auf Tab */
</style>
<button>Eins</button> <button>Zwei</button>
```
?? Was macht `outline: none` ohne Ersatz?
+ Tastaturnutzer sehen nicht mehr, wo sie sind
- Die Seite lädt schneller
- Der Knopf verschwindet
= Deshalb gehört immer ein eigener Rahmen dazu.
!! Gib allen Links bei `:focus-visible` einen 3px breiten, durchgezogenen Rahmen (outline) mit 2px Abstand.
```start
<style>

</style>
<a href="#">Start</a> <a href="#">Über uns</a>
```
```loesung
<style>
  a:focus-visible { outline: 3px solid crimson; outline-offset: 2px; }
</style>
<a href="#">Start</a> <a href="#">Über uns</a>
```
% code /a:focus-visible\s*\{/ | Regel für a:focus-visible
% code /outline:\s*3px\s+solid/ | 3px durchgezogen
% code /outline-offset:\s*2px/ | 2px Abstand
## Eltern auswählen mit :has
Lange konnte CSS nur nach unten schauen. Mit `:has()` geht es auch umgekehrt: `.karte:has(img)` wählt alle Karten, **in denen ein Bild steckt**. Auch der Zustand geht: `label:has(:checked)`.
```demo
<style>
  label { display: block; padding: 10px; border: 2px solid #ccc; margin: 6px 0; border-radius: 8px; }
  label:has(:checked) { border-color: seagreen; background: honeydew; } /*» Das ausgewählte Feld */
</style>
<label><input type="radio" name="g" checked> Klein</label>
<label><input type="radio" name="g"> Groß</label>
```
?? Was wählt `li:has(a)`?
+ Alle Listenpunkte, die einen Link enthalten
- Alle Links in Listenpunkten
- Den ersten Listenpunkt
= Ausgewählt wird immer das, was vor :has steht.
!! Gib jeder `.karte`, die ein `.neu` enthält, den Hintergrund `gold`.
```start
<style>

</style>
<div class="karte"><b class="neu">Neu</b> Schuhe</div>
<div class="karte">Hose</div>
```
```loesung
<style>
  .karte:has(.neu) { background: gold; }
</style>
<div class="karte"><b class="neu">Neu</b> Schuhe</div>
<div class="karte">Hose</div>
```
% code /:has\(/ | Benutze :has
% js getComputedStyle($$(".karte")[0]).backgroundColor === "rgb(255, 215, 0)" | Die Karte mit „Neu“ ist gold
% js getComputedStyle($$(".karte")[1]).backgroundColor !== "rgb(255, 215, 0)" | Die andere nicht
## CSS verschachteln
Regeln dürfen heute **ineinander** stehen. `&` steht für das Element außen. So bleibt alles zusammen, was zu einer Karte gehört.
```demo
<style>
  .karte {
    padding: 14px; border: 2px solid #333; border-radius: 8px;
    & h3 { margin: 0; color: royalblue; } /*» .karte h3 */
    &:hover { background: aliceblue; } /*» .karte:hover */
  }
</style>
<div class="karte"><h3>Titel</h3>Fahr mit der Maus darüber.</div>
```
?? Wofür steht `&.aktiv` innerhalb von `.knopf { }`?
+ `.knopf.aktiv`
- `.knopf .aktiv`
- `.aktiv .knopf`
= Ohne Leerzeichen ist es dasselbe Element.
!! Schreibe verschachtelt: `.menu` ist `flex` mit 12px gap, Links darin haben keine Unterstreichung, und `.menu a.an` ist fett (700).
```start
<style>

</style>
<nav class="menu"><a href="#" class="an">Start</a><a href="#">Shop</a></nav>
```
```loesung
<style>
  .menu {
    display: flex; gap: 12px;
    & a { text-decoration: none; }
    & a.an { font-weight: 700; }
  }
</style>
<nav class="menu"><a href="#" class="an">Start</a><a href="#">Shop</a></nav>
```
% code /&/ | Verschachtelt mit &
% stil .menu display /flex/ | Das Menü ist flex
% stil .menu a text-decoration-line /none/ | Keine Unterstreichung
% js getComputedStyle($(".an")).fontWeight === "700" && getComputedStyle($$("a")[1]).fontWeight !== "700" | Nur der aktive Link ist fett
## Karten, die sich selbst einteilen
`grid-template-columns: repeat(auto-fit, minmax(160px, 1fr))` ist die nützlichste Zeile in CSS. Sie packt so viele Spalten nebeneinander, wie passen, und braucht **keine Media Query**.
```demo
<style>
  .g { display: grid; grid-template-columns: repeat(auto-fit, minmax(110px, 1fr)); gap: 10px; }
  .g div { background: lightskyblue; padding: 20px; border-radius: 8px; }
</style>
<div class="g"><div>1</div><div>2</div><div>3</div><div>4</div><div>5</div></div>
```
?? Was bedeutet `minmax(160px, 1fr)`?
+ Mindestens 160px, sonst ein gleicher Anteil
- Genau 160px
- Höchstens 160px
= Passt keine Spalte mit 160px mehr daneben, rutscht sie nach unten.
!! Baue die `.galerie` so: Spalten mindestens 120px, gleich verteilt, 8px Abstand.
```start
<style>
  .galerie div { background: salmon; height: 60px; }
</style>
<div class="galerie"><div></div><div></div><div></div><div></div></div>
```
```loesung
<style>
  .galerie { display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 8px; }
  .galerie div { background: salmon; height: 60px; }
</style>
<div class="galerie"><div></div><div></div><div></div><div></div></div>
```
% code /repeat\(\s*auto-fi[tl]l?\s*,\s*minmax\(\s*120px\s*,\s*1fr\s*\)\s*\)/ | auto-fit mit minmax(120px, 1fr)
% stil .galerie column-gap /^8px$/ | 8px Abstand
% js $$(".galerie div")[0].offsetTop === $$(".galerie div")[1].offsetTop | Mindestens zwei nebeneinander
## Auf den Kasten reagieren
Eine Media Query fragt nach dem Bildschirm. Eine **Container Query** fragt, wie breit der eigene Kasten ist. So passt sich eine Karte an, egal ob sie in der Seitenleiste oder in der Mitte steht.
```demo
<style>
  .platz { container-type: inline-size; } /*» Dieser Kasten wird gemessen */
  .karte { background: khaki; padding: 12px; }
  @container (min-width: 300px) { .karte { display: flex; justify-content: space-between; } }
</style>
<div class="platz" style="width: 180px"><div class="karte"><b>Schmal</b><span>unten</span></div></div><br>
<div class="platz" style="width: 340px"><div class="karte"><b>Breit</b><span>daneben</span></div></div>
```
?? Was braucht der äußere Kasten?
+ `container-type: inline-size`
- `display: grid`
- `position: relative`
= Ohne das weiß der Browser nicht, wen er messen soll.
!! Mach aus `.box` einen Container. Ab 250px Breite soll `.text` die Farbe `green` haben.
```start
<style>

</style>
<div class="box" style="width: 200px"><p class="text">schmal</p></div>
<div class="box" style="width: 300px"><p class="text">breit</p></div>
```
```loesung
<style>
  .box { container-type: inline-size; }
  @container (min-width: 250px) { .text { color: green; } }
</style>
<div class="box" style="width: 200px"><p class="text">schmal</p></div>
<div class="box" style="width: 300px"><p class="text">breit</p></div>
```
% code /@container/ | Benutze @container
% js getComputedStyle($$(".text")[1]).color === "rgb(0, 128, 0)" | Im breiten Kasten grün
% js getComputedStyle($$(".text")[0]).color !== "rgb(0, 128, 0)" | Im schmalen nicht
## Wischen wie in einer App
Mit `scroll-snap-type` rasten Karten beim Wischen ein, ganz ohne JavaScript. Der äußere Kasten bekommt die Richtung, jede Karte sagt mit `scroll-snap-align`, wo sie einrastet.
```demo
<style>
  .reihe { display: flex; gap: 10px; overflow-x: auto; scroll-snap-type: x mandatory; } /*» Rastet waagerecht ein */
  .reihe div { flex: 0 0 80%; height: 110px; background: plum; border-radius: 12px; scroll-snap-align: center; }
</style>
<div class="reihe"><div>1</div><div>2</div><div>3</div></div>
```
?? Was bewirkt `flex: 0 0 80%`?
+ Jede Karte bleibt genau 80 Prozent breit
- Die Karten schrumpfen, bis alle passen
- Es gibt nur 80 Karten
= Nicht wachsen, nicht schrumpfen, 80 Prozent Breite. Der Rand der nächsten Karte lädt zum Wischen ein.
!! Mach `.bilder` zu einer Wischleiste: flex, waagerecht scrollbar, `x mandatory`. Jedes `div` darin ist 100% breit und rastet am `start` ein.
```start
<style>
  .bilder div { height: 100px; background: teal; }
</style>
<div class="bilder"><div></div><div></div><div></div></div>
```
```loesung
<style>
  .bilder { display: flex; overflow-x: auto; scroll-snap-type: x mandatory; }
  .bilder div { height: 100px; background: teal; flex: 0 0 100%; scroll-snap-align: start; }
</style>
<div class="bilder"><div></div><div></div><div></div></div>
```
% stil .bilder scroll-snap-type /x mandatory/ | Rastet waagerecht ein
% stil .bilder overflow-x /auto|scroll/ | Waagerecht scrollbar
% js getComputedStyle($(".bilder div")).scrollSnapAlign.startsWith("start") | Rastet am Anfang ein
% js $(".bilder").scrollWidth > $(".bilder").clientWidth * 2.5 | Jedes Bild füllt die ganze Breite
## Hell und dunkel in einem
Mit `color-scheme: light dark` weiß der Browser, dass deine Seite beides kann. `light-dark(hell, dunkel)` wählt dann die passende Farbe. Lege die Farben als Variablen an, dann steht alles an **einer** Stelle.
```demo
<style>
  :root { color-scheme: light dark; --grund: light-dark(#ffffff, #16181a); --text: light-dark(#111111, #f2f2f2); }
  body { background: var(--grund); color: var(--text); font-family: sans-serif; }
  .dunkel { color-scheme: dark; background: var(--grund); }
</style>
<p>Folgt deinem Gerät.</p>
```
?? Woher weiß `light-dark()`, welche Farbe es nehmen soll?
+ Aus `color-scheme` und der Einstellung des Geräts
- Aus der Uhrzeit
- Aus der Hintergrundfarbe
= Ohne color-scheme nimmt es immer die helle.
!! Setze auf `:root` das Farbschema `light dark` und eine Variable `--akzent` mit `light-dark(#0050c8, #8ab4ff)`. Alle `h1` bekommen diese Farbe.
```start
<style>

</style>
<h1>Mein Blog</h1>
```
```loesung
<style>
  :root { color-scheme: light dark; --akzent: light-dark(#0050c8, #8ab4ff); }
  h1 { color: var(--akzent); }
</style>
<h1>Mein Blog</h1>
```
% stil :root color-scheme /light dark/ | Beide Schemata erlaubt
% code /--akzent:\s*light-dark\(/ | Variable mit light-dark
% js ["rgb(0, 80, 200)", "rgb(138, 180, 255)"].includes(getComputedStyle($("h1")).color) | Die Überschrift hat die Farbe
## Fenster ohne Bibliothek
`<dialog>` ist ein fertiges Fenster. `showModal()` öffnet es, der Rest der Seite wird gesperrt, und Esc schließt es. Ein `<form method="dialog">` darin schließt es beim Absenden von selbst.
```demo
<button id="auf">Regeln zeigen</button>
<dialog id="d">
  <p>Nicht schummeln!</p>
  <form method="dialog"><button>Verstanden</button></form>
</dialog>
<script>
  auf.onclick = () => d.showModal(); //» Öffnet das Fenster
</script>
```
?? Wie gestaltest du den Bereich hinter dem Fenster?
+ `dialog::backdrop { }`
- `body { }`
- `dialog:before { }`
= backdrop ist der Vorhang hinter dem Fenster.
!! Baue einen Knopf `#los` und einen `dialog`. Ein Klick öffnet ihn mit `showModal`. Darin ist ein Knopf in einem `form` mit `method="dialog"`, der ihn schließt.
```loesung
<button id="los">Öffnen</button>
<dialog id="fenster">
  <p>Hallo!</p>
  <form method="dialog"><button>Schließen</button></form>
</dialog>
<script>
  document.querySelector("#los").onclick = () => document.querySelector("#fenster").showModal();
</script>
```
% el dialog form[method=dialog] button | Mit Knopf zum Schließen
% js ($("#los").click(), $("dialog").open) | Ein Klick öffnet das Fenster
% js ($("dialog form button").click(), await warte(30), !$("dialog").open) | Der Knopf darin schließt es
## Bilder, die zum Gerät passen
Ein Handy braucht kein riesiges Foto. Mit `<picture>` bietest du mehrere an, der Browser nimmt das **erste passende**. `loading="lazy"` lädt erst, wenn man hinscrollt, und `width` und `height` verhindern, dass der Text beim Laden springt.
```demo
<picture>
  <source media="(min-width: 700px)" srcset="foto/berge.webp"> <!--» Für breite Fenster -->
  <img src="foto/strand.webp" alt="Strand am Morgen" width="300" height="200" loading="lazy">
</picture>
```
?? Was passiert, wenn keine `source` passt?
+ Das `img` wird genommen
- Es erscheint nichts
- Der Browser meldet einen Fehler
= Darum gehört das img immer ans Ende.
!! Baue ein `picture`: ab 5000px Breite `foto/hafen.webp`, sonst `foto/leuchtturm.webp`. Das Bild hat einen `alt`-Text, 240 mal 160 als Größe und lädt `lazy`.
```loesung
<picture>
  <source media="(min-width: 5000px)" srcset="foto/hafen.webp">
  <img src="foto/leuchtturm.webp" alt="Leuchtturm an der Küste" width="240" height="160" loading="lazy">
</picture>
```
% code /<source[^>]*(5000px[^>]*hafen|hafen[^>]*5000px)/ | Der Hafen ist für sehr breite Fenster
% code /<img[^>]*src=["']?foto\/leuchtturm\.webp/ | Sonst der Leuchtturm
% js $("picture img").alt.length > 3 && $("picture img").getAttribute("loading") === "lazy" | Mit alt-Text und lazy
% js $("picture img").getAttribute("width") === "240" && $("picture img").getAttribute("height") === "160" | Mit fester Größe
## Was Suchmaschinen und Chats sehen
Teilst du einen Link, zeigt der Chat Titel, Text und Bild. Das alles steht im `<head>`: `<title>`, `<meta name="description">` und die **Open-Graph**-Angaben mit `property="og:..."`.
```demo
<!DOCTYPE html>
<html lang="de">
<head>
  <title>Backen mit Mia</title>
  <meta name="description" content="Einfache Rezepte für den Nachmittag."> <!--» Text im Suchergebnis -->
  <meta property="og:title" content="Backen mit Mia"> <!--» Titel im Chat -->
</head>
<body><h1>Backen mit Mia</h1></body>
</html>
```
?? Was zeigt der Browser-Tab?
+ Den Inhalt von `<title>`
- Die erste `<h1>`
- Den og:title
= Jede Seite sollte einen eigenen, klaren Titel haben.
!! Baue eine Seite mit `lang="de"`, dem Titel „Skaten lernen“, einer Beschreibung mit mindestens 20 Zeichen, `og:title` und `og:image` (`foto/hafen.webp`) und einer passenden `h1`.
```loesung
<!DOCTYPE html>
<html lang="de">
<head>
  <title>Skaten lernen</title>
  <meta name="description" content="Die ersten Tricks, Schritt für Schritt erklärt.">
  <meta property="og:title" content="Skaten lernen">
  <meta property="og:image" content="foto/hafen.webp">
</head>
<body>
  <h1>Skaten lernen</h1>
</body>
</html>
```
% js document.title === "Skaten lernen" | Der Titel stimmt
% js document.documentElement.lang === "de" | Sprache ist Deutsch
% js ($("meta[name=description]")?.content || "").length >= 20 | Mit Beschreibung
% js !!$("meta[property='og:title']")?.content && !!$("meta[property='og:image']")?.content | Mit og:title und og:image
% el h1 | Mit h1
### Startseite für einen Verein
Die letzte Prüfung der Theorie: eine Seite, die auf jedem Gerät und für jeden Menschen funktioniert.
!! Baue eine Seite für einen Verein deiner Wahl: `header` mit `nav`, `main` mit einer `h1`, eine Kartenreihe `.karten` mit mindestens drei `article` (jede Karte mit `h2`) und `auto-fit`, ein `dialog` mit einem Beitrittsformular (ein Pflichtfeld mit `label`), das sich über den Knopf `#mitmachen` öffnet, und ein `footer`. Dazu: Farben als Variablen mit `light-dark`, ein sichtbarer Rahmen bei `:focus-visible`.
```loesung
<!DOCTYPE html>
<html lang="de">
<head>
<title>Kletterverein Nordwand</title>
<meta name="description" content="Klettern für alle ab 6 Jahren, dreimal pro Woche.">
<style>
  :root { color-scheme: light dark; --grund: light-dark(#fbf8f1, #17191b); --text: light-dark(#1b1b1b, #f1efe9); --akzent: light-dark(#b3391f, #ff9a7d); --karte: light-dark(#ffffff, #24282b); }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: system-ui, sans-serif; background: var(--grund); color: var(--text); }
  header, main, footer { max-width: 900px; margin: 0 auto; padding: 18px; }
  nav { display: flex; gap: 16px; flex-wrap: wrap; }
  a { color: var(--akzent); }
  h1 { font-size: clamp(30px, 7vw, 54px); line-height: 1.05; margin: 20px 0 10px; }
  .karten { display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr)); gap: 14px; margin: 26px 0; }
  article { background: var(--karte); border-radius: 12px; padding: 16px; }
  article h2 { margin: 0 0 6px; font-size: 20px; }
  button { font: inherit; font-weight: 700; padding: 12px 20px; border: 0; border-radius: 8px; background: var(--akzent); color: var(--grund); }
  :focus-visible { outline: 3px solid var(--text); outline-offset: 3px; }
  dialog { border: 0; border-radius: 14px; padding: 24px; background: var(--karte); color: var(--text); }
  dialog::backdrop { background: rgb(0 0 0 / 60%); }
  label { display: block; margin-bottom: 14px; }
  input { display: block; width: 100%; font: inherit; padding: 10px; margin-top: 4px; }
</style>
</head>
<body>
<header><nav aria-label="Hauptmenü"><a href="#kurse">Kurse</a><a href="#kontakt">Kontakt</a></nav></header>
<main>
  <h1>Hoch hinaus, gut gesichert</h1>
  <p>Klettern für alle ab 6 Jahren, dreimal pro Woche in der Nordwandhalle.</p>
  <button id="mitmachen">Mitmachen</button>
  <section class="karten" id="kurse">
    <article><h2>Minis</h2><p>6 bis 9 Jahre, montags um 16 Uhr.</p></article>
    <article><h2>Jugend</h2><p>10 bis 16 Jahre, mittwochs um 17 Uhr.</p></article>
    <article><h2>Freies Klettern</h2><p>Für alle mit Schein, freitags ab 18 Uhr.</p></article>
  </section>
</main>
<footer id="kontakt">Nordwandhalle, Am Hang 3</footer>
<dialog id="beitritt">
  <h2>Mitmachen</h2>
  <form method="dialog">
    <label>Dein Name <input name="name" required></label>
    <button>Absenden</button>
  </form>
</dialog>
<script>
  document.querySelector("#mitmachen").onclick = () => document.querySelector("#beitritt").showModal();
</script>
</body>
</html>
```
~ Baue zuerst das Gerüst: header, main, footer
~ Lege die Farben als Variablen auf `:root` an
~ Setze die Karten mit auto-fit und minmax
~ Öffne das Fenster mit showModal
~ Geh am Ende einmal mit der Tab-Taste durch
* Steht das Eingabefeld im `label`, gehören beide zusammen.
% el header nav a | Kopf mit Navigation
% anzahl h1 =1 | Genau eine h1
% anzahl .karten article h2 >=3 | Drei Karten mit Überschrift
% code /auto-fi[tl]/ | Karten mit auto-fit
% js ($("#mitmachen").click(), $("dialog").open) | Der Knopf öffnet das Fenster
% js !!$("dialog label input[required], dialog input[required][id]") && $("dialog input[required]").labels.length > 0 | Pflichtfeld mit label
% code /light-dark\(/ | Hell und dunkel
% code /:focus-visible/ | Sichtbarer Fokus
% el footer | Mit Fußzeile
