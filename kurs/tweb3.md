# JavaScript: Werte | art js
Die Sprache, die in jeder Webseite steckt, Befehl für Befehl.
## console.log
`console.log()` schreibt in die **Konsole**. Besucher sehen sie nicht, du öffnest sie im Browser mit F12. Mehrere Dinge trennst du mit Kommas. Eine Anweisung endet mit einem Semikolon.
```demo
console.log("Hallo");
console.log("Punkte:", 40, true);  //» Drei Dinge, mit Leerzeichen dazwischen
console.log(2 + 3);
```
?? Wo erscheint `console.log`?
+ In der Konsole des Browsers
- Auf der Webseite
- In einem Fenster
= Es ist zum Testen, nicht für Besucher.
!! Gib `Level: 7` aus, die 7 als Zahl.
```loesung
console.log("Level:", 7);
```
% code /,\s*7\s*\)/ | Schreibe 7 als Zahl
## let und const
`let` legt eine Variable an, die sich ändern darf. `const` legt eine an, die nicht neu belegt werden darf. Nimm **immer const**, außer du weißt, dass sie sich ändert. Das alte `var` benutzt man nicht mehr.
```demo
let punkte = 10;
punkte = 25;  //» Erlaubt
const name = "Mia";
// name = "Ben";   wäre ein Fehler
console.log(name, punkte);
```
?? Was nimmst du für einen Zähler?
+ let
- const
- var
= Er ändert sich ja bei jedem Zählen.
!! Lege `const max = 100` und `let leben = 80` an, erhöhe leben um 15 und gib `95 100` aus.
```loesung
const max = 100;
let leben = 80;
leben = leben + 15;
console.log(leben, max);
```
% code /const\s+max/ | Lege max mit const an
% code /let\s+leben/ | Lege leben mit let an
## Die Typen
JavaScript kennt `number`, `string`, `boolean`, `undefined`, `object` und `function`. `typeof` verrät den Typ. Für ganze Zahlen und Kommazahlen gibt es nur einen Typ. Listen sind auch objects, das prüfst du mit `Array.isArray`.
```demo
console.log(typeof 5, typeof 2.5);
console.log(typeof "Hi", typeof true);
console.log(typeof [1, 2], Array.isArray([1, 2]));  //» Listen sind objects
let leer;
console.log(typeof leer);
```
?? Was ist `typeof "42"`?
+ string
- number
- object
= Die Anführungszeichen machen Text daraus.
!! Gib den Typ von `42` und darunter von `"42"` aus.
```loesung
console.log(typeof 42);
console.log(typeof "42");
```
% code /typeof/ | Benutze typeof
## Texte mit Lücken
In **Backticks** `` ` `` setzt du mit `${...}` Werte ein. Auch Rechnungen gehen, und der Text darf über mehrere Zeilen laufen. Mit `+` geht es auch, ist aber schwerer zu lesen.
```demo
const name = "Mia", gold = 12;
console.log(`${name} hat ${gold} Gold`);
console.log(`Doppelt: ${gold * 2}`);
console.log(name + " hat " + gold);  //» Die alte Art
```
?? Welche Zeichen brauchst du außen für `${...}`?
+ Backticks
- Doppelte Anführungszeichen
- Einfache Anführungszeichen
= In "..." steht ${name} einfach so da.
!! `const ware = "Heft", preis = 3, menge = 4;` Gib `4 x Heft = 12 Euro` aus, die 12 berechnet.
```start
const ware = "Heft", preis = 3, menge = 4;
```
```loesung
const ware = "Heft", preis = 3, menge = 4;
console.log(`${menge} x ${ware} = ${menge * preis} Euro`);
```
% code /`.*\$\{/ | Benutze Backticks mit Lücken
## Rechnen
`+ - * /`, dazu `%` für den Rest und `**` für hoch. Auch die Kurzformen `+=`, `-=`, `*=` und `++`. Teilen durch 0 ergibt `Infinity`, Unsinn ergibt `NaN` (*not a number*).
```demo
console.log(7 / 2, 7 % 2, 2 ** 10);
let x = 5;
x += 3;
x++;
console.log(x);
console.log(1 / 0, "abc" * 2);  //» Infinity und NaN
```
?? Was bedeutet `NaN`?
+ Das Ergebnis ist keine Zahl
- Null
- Neue Aufgabe nötig
= Es entsteht, wenn man mit Unsinn rechnet.
!! Gib aus, wie viele ganze Minuten 500 Sekunden sind (`Math.floor`) und darunter den Rest.
```loesung
console.log(Math.floor(500 / 60));
console.log(500 % 60);
```
% code /%/ | Benutze %
## Die Plus-Falle
`+` klebt Texte zusammen, sobald **eine** Seite Text ist: `"5" + 3` ist `"53"`. Alle anderen Zeichen rechnen: `"5" * 3` ist 15. Aus Eingabefeldern kommt immer Text, darum wandelst du mit `Number()` um.
```demo
console.log("5" + 3);  //» 53
console.log("5" - 3);  //» 2
console.log(Number("5") + 3);
console.log(Number("fünf"));
```
?? Was ist `"2" + "2"`?
+ `22`
- 4
- NaN
= Beides ist Text.
!! `const a = "12", b = "30";` kommen aus Eingabefeldern. Gib ihre Summe als Zahl aus.
```start
const a = "12", b = "30";
```
```loesung
const a = "12", b = "30";
console.log(Number(a) + Number(b));
```
% code /Number\(|parseInt\(|parseFloat\(|\+a|\+b/ | Wandle in Zahlen um
## Math
`Math.round`, `floor`, `ceil` runden, `Math.max` und `min` vergleichen, `Math.random()` liefert eine Kommazahl von 0 bis unter 1. Für einen Würfel: mal 6, abrunden, plus 1.
```demo
console.log(Math.round(2.6), Math.floor(2.6), Math.ceil(2.1));
console.log(Math.max(4, 9, 2), Math.min(4, 9, 2));
const w = Math.floor(Math.random() * 6) + 1;  //» 1 bis 6
console.log(w >= 1 && w <= 6);
```
?? Was liefert `Math.floor(Math.random() * 10)`?
+ Eine Zahl von 0 bis 9
- Eine Zahl von 1 bis 10
- Eine Zahl von 0 bis 10
= Die 10 selbst kommt nie heraus.
!! Schreibe eine Funktion `klemme(x, unten, oben)`, die x mit `Math.min` und `Math.max` in Grenzen hält. Gib `klemme(130, 0, 100)` und `klemme(-5, 0, 100)` aus.
```loesung
function klemme(x, unten, oben) {
  return Math.max(unten, Math.min(oben, x));
}
console.log(klemme(130, 0, 100));
console.log(klemme(-5, 0, 100));
```
% js klemme(50, 0, 100) === 50 | Werte dazwischen bleiben
## Zahlen formen
`(3.14159).toFixed(2)` rundet auf 2 Stellen und liefert **Text**. `toLocaleString("de-DE")` schreibt Zahlen so, wie man es in Deutschland gewohnt ist, auch als Euro.
```demo
console.log((3.14159).toFixed(2));
console.log((1234567.5).toLocaleString("de-DE"));
const euro = (9.5).toLocaleString("de-DE", { style: "currency", currency: "EUR" });
console.log(euro.includes("9,50"));
```
?? Welchen Typ hat `(5).toFixed(2)`?
+ string
- number
- object
= Zum Weiterrechnen erst wieder mit Number umwandeln.
!! `const preis = 4;` Gib `4.00 Euro` aus.
```start
const preis = 4;
```
```loesung
const preis = 4;
console.log(preis.toFixed(2) + " Euro");
```
% code /toFixed\(\s*2\s*\)/ | Benutze toFixed(2)
## undefined und null
`undefined` heißt: Da wurde nie etwas hingelegt. `null` heißt: **absichtlich** leer. Der häufigste Fehler in JavaScript ist `Cannot read properties of undefined`: Du fragst etwas ab, das es nicht gibt.
```demo
let a;
const b = null;
console.log(a, b);
console.log(a == null, b == null);  //» Findet beides
const spieler = { name: "Mia" };
console.log(spieler.gold);  //» Gibt es nicht
```
?? Was liefert `spieler.gold`, wenn es gold nicht gibt?
+ undefined
- null
- Einen Fehler
= Erst spieler.gold.irgendwas wäre ein Fehler.
!! `const wahl = null;` Gib `Nichts gewählt` aus, wenn wahl leer ist, sonst die Wahl.
```start
const wahl = null;
```
```loesung
const wahl = null;
if (wahl == null) {
  console.log("Nichts gewählt");
} else {
  console.log(wahl);
}
```

# JavaScript: Entscheiden | art js
Vergleiche, Logik und Schleifen.
## Drei Gleichzeichen
`===` prüft Wert **und** Typ. `==` wandelt vorher heimlich um: `"5" == 5` ist wahr, `"" == 0` auch. Das führt zu Fehlern, darum nimm immer `===` und `!==`.
```demo
console.log(5 === 5, "5" === 5);
console.log("5" == 5, "" == 0);  //» Heimlich umgewandelt
console.log(3 !== 4);
```
?? Was ist `"1" === 1`?
+ false
- true
- Ein Fehler
= Text und Zahl sind verschiedene Typen.
!! `const antwort = "7";` Gib aus, ob sie als Zahl genau gleich 7 ist (umwandeln und mit === vergleichen).
```start
const antwort = "7";
```
```loesung
const antwort = "7";
console.log(Number(antwort) === 7);
```
% code /===/ | Benutze ===
## if und else
Die Frage steht in runden Klammern, der Block in geschweiften. Mit `else if` prüfst du weitere Fälle, der erste Treffer gewinnt.
```demo
const punkte = 72;
if (punkte >= 90) {
  console.log("Sehr gut");
} else if (punkte >= 50) {
  console.log("Bestanden");
} else {
  console.log("Nochmal");
}
```
?? Wie viele der Blöcke laufen?
+ Genau einer
- Alle, die stimmen
- Der letzte immer
= Nach dem ersten Treffer ist Schluss.
!! `const stunde = 20;` Vor 12 `Morgen`, vor 18 `Tag`, sonst `Abend`.
```start
const stunde = 20;
```
```loesung
const stunde = 20;
if (stunde < 12) {
  console.log("Morgen");
} else if (stunde < 18) {
  console.log("Tag");
} else {
  console.log("Abend");
}
```
% code /else if/ | Benutze else if
## Und, oder, Vorgabe
`&&` und, `||` oder, `!` nicht. `??` liefert den rechten Wert nur, wenn links **nichts** ist (null oder undefined). `||` nimmt den rechten auch bei 0 und leerem Text, das ist oft falsch.
```demo
console.log(true && false, true || false, !true);
const lautstaerke = 0;
console.log(lautstaerke || 50);  //» 50, die 0 geht verloren
console.log(lautstaerke ?? 50);  //» 0, richtig
```
?? Was ist `null ?? "Gast"`?
+ `Gast`
- null
- true
= Links ist nichts, also gilt rechts.
!! `const daten = { name: "", level: 0 };` Gib mit `??` das Level mit der Vorgabe 1 aus und mit `||` den Namen mit der Vorgabe `Gast`.
```start
const daten = { name: "", level: 0 };
```
```loesung
const daten = { name: "", level: 0 };
console.log(daten.level ?? 1);
console.log(daten.name || "Gast");
```
% code /\?\?/ | Benutze ??
% code /\|\|/ | Benutze ||
## Was zählt als falsch?
Falsch sind: `false`, `0`, `""`, `null`, `undefined` und `NaN`. Alles andere ist wahr, auch die **leere Liste** `[]` und das leere Objekt! Bei Listen prüfst du darum die Länge.
```demo
console.log(Boolean(0), Boolean(""), Boolean(null));
console.log(Boolean([]), Boolean("0"));  //» Beide wahr!
const korb = [];
console.log(korb.length ? "voll" : "leer");
```
?? Was ist `Boolean([])`?
+ true
- false
- undefined
= Anders als in Python zählt eine leere Liste als wahr.
!! `const korb = [];` Gib `Korb ist leer` aus, wenn nichts darin ist, sonst die Anzahl.
```start
const korb = [];
```
```loesung
const korb = [];
if (korb.length === 0) {
  console.log("Korb ist leer");
} else {
  console.log(korb.length);
}
```
% code /\.length/ | Prüfe die Länge
## Kurz entscheiden
`frage ? ja : nein` ist ein if, das einen Wert liefert. Es passt mitten in einen Text mit Lücken.
```demo
const n = 1;
console.log(`${n} ${n === 1 ? "Nachricht" : "Nachrichten"}`);
const alter = 15;
const preis = alter < 18 ? 5 : 9;
console.log(preis);
```
?? Was ist `5 > 3 ? "a" : "b"`?
+ a
- b
- true
= Die Frage stimmt, also der erste Wert.
!! `const online = false;` Gib `Status: offline` oder `Status: online` aus, mit `?` in einem Text mit Lücke.
```start
const online = false;
```
```loesung
const online = false;
console.log(`Status: ${online ? "online" : "offline"}`);
```
% code /\?[^?]*:/ | Benutze ? und :
## switch
Viele feste Möglichkeiten für einen Wert: `switch`. Jeder Fall endet mit `break`, sonst läuft der nächste mit. `default` ist der Rest.
```demo
const taste = "a";
switch (taste) {
  case "a":
  case "ArrowLeft":  //» Beide tun dasselbe
    console.log("links");
    break;
  case "d":
    console.log("rechts");
    break;
  default:
    console.log("nichts");
}
```
?? Was passiert, wenn `break` fehlt?
+ Der nächste Fall läuft auch
- Die Schleife endet
- Ein Fehler
= Darum nie vergessen.
!! `const ampel = "gelb";` Mit switch: rot `Stopp`, gelb `Achtung`, grün `Los`, sonst `Kaputt`.
```start
const ampel = "gelb";
```
```loesung
const ampel = "gelb";
switch (ampel) {
  case "rot":
    console.log("Stopp");
    break;
  case "gelb":
    console.log("Achtung");
    break;
  case "grün":
    console.log("Los");
    break;
  default:
    console.log("Kaputt");
}
```
% code /switch/ | Benutze switch
## for
`for (let i = 0; i < 5; i++)`: Start, Bedingung, Schritt. Es läuft von 0 bis 4. Die drei Teile sind durch Semikolons getrennt.
```demo
for (let i = 0; i < 3; i++) {
  console.log("Runde", i);
}
let zeile = "";
for (let i = 10; i > 0; i -= 3) zeile += i + " ";  //» Rückwärts
console.log(zeile);
```
?? Wie oft läuft `for (let i = 1; i <= 4; i++)`?
+ 4-mal
- 3-mal
- 5-mal
= 1, 2, 3 und 4.
!! Rechne die Summe aller Zahlen von 1 bis 100 mit einer Schleife aus und gib sie aus.
```loesung
let summe = 0;
for (let i = 1; i <= 100; i++) {
  summe += i;
}
console.log(summe);
```
% code /for\s*\(/ | Benutze for
## while, break, continue
`while (frage)` läuft, solange die Frage stimmt. `break` beendet, `continue` springt zur nächsten Runde. Eine Endlosschleife friert die **ganze Webseite** ein, also pass auf.
```demo
let n = 1;
while (n < 100) n *= 3;
console.log(n);
for (const x of [4, -1, 7, 99, 5]) {
  if (x < 0) continue;
  if (x === 99) break;  //» Hier ist Schluss
  console.log(x);
}
```
?? Was passiert mit der Seite bei `while (true) {}`?
+ Sie hängt und reagiert nicht mehr
- Nichts
- Sie lädt neu
= JavaScript macht immer nur eine Sache auf einmal.
!! Finde mit while die erste Zahl über 200, die durch 23 teilbar ist, und gib sie aus.
```loesung
let n = 201;
while (n % 23 !== 0) {
  n++;
}
console.log(n);
```
% code /while\s*\(/ | Benutze while

# JavaScript: Texte | art js
Suchen, schneiden, ersetzen.
## Länge und Zeichen
`s.length` ist die Länge (ohne Klammern!), `s[0]` das erste Zeichen, `s.at(-1)` das letzte. Texte kann man nicht verändern, nur neue bauen.
```demo
const s = "Klammer";
console.log(s.length, s[0], s.at(-1));
console.log(s.toUpperCase(), s.toLowerCase());
console.log(s);  //» Unverändert
```
?? Was ist richtig?
+ `s.length`
- `s.length()`
- `length(s)`
= length ist eine Eigenschaft, keine Funktion.
!! `const name = "alexandra";` Gib den Namen mit großem Anfangsbuchstaben aus (erstes Zeichen groß, Rest mit `slice(1)`).
```start
const name = "alexandra";
```
```loesung
const name = "alexandra";
console.log(name[0].toUpperCase() + name.slice(1));
```
% code /toUpperCase\(\)/ | Benutze toUpperCase
## slice
`s.slice(von, bis)` schneidet ein Stück aus, das Ende zählt nicht mit. Negative Zahlen zählen von hinten. Das geht genauso bei Listen.
```demo
const datum = "2026-12-24";
console.log(datum.slice(0, 4));
console.log(datum.slice(5, 7));
console.log(datum.slice(-2));  //» Die letzten zwei
```
?? Was ist `"abcdef".slice(1, 3)`?
+ `bc`
- `bcd`
- `ab`
= Stelle 1 und 2.
!! `const datei = "bild.final.png";` Gib die letzten drei Zeichen aus.
```start
const datei = "bild.final.png";
```
```loesung
const datei = "bild.final.png";
console.log(datei.slice(-3));
```
% code /slice\(/ | Benutze slice
## Suchen
`includes` fragt, ob etwas vorkommt. `startsWith` und `endsWith` prüfen die Ränder. `indexOf` liefert die Stelle oder -1.
```demo
const mail = "mia@web.de";
console.log(mail.includes("@"));
console.log(mail.endsWith(".de"), mail.startsWith("ben"));
console.log(mail.indexOf("@"), mail.indexOf("x"));
```
?? Was liefert `indexOf`, wenn nichts gefunden wird?
+ -1
- 0
- false
= 0 wäre ja die erste Stelle.
!! Schreibe `istMail(s)`: wahr, wenn ein `@` vorkommt und der Text nicht damit beginnt. Gib es für `"mia@web.de"` und `"@web"` aus.
```loesung
function istMail(s) {
  return s.includes("@") && !s.startsWith("@");
}
console.log(istMail("mia@web.de"));
console.log(istMail("@web"));
```
% js istMail("hallo") === false | Ohne @ ist es keine Adresse
## replaceAll und trim
`replace` ersetzt nur den **ersten** Treffer, `replaceAll` alle. `trim()` schneidet Leerraum an beiden Enden ab, das brauchst du bei jeder Eingabe.
```demo
console.log("a-b-c".replace("-", "+"));
console.log("a-b-c".replaceAll("-", "+"));
console.log("[" + "  Mia ".trim() + "]");
```
?? Was ist `"aaa".replace("a", "b")`?
+ `baa`
- `bbb`
- `b`
= Nur das erste wird ersetzt.
!! `const roh = "  1.299,00 ";` Säubere die Ränder, entferne den Punkt, mach aus dem Komma einen Punkt, wandle in eine Zahl um und gib sie aus.
```start
const roh = "  1.299,00 ";
```
```loesung
const roh = "  1.299,00 ";
console.log(Number(roh.trim().replace(".", "").replace(",", ".")));
```
% code /replace/ | Benutze replace
## split und join
`s.split(",")` macht eine Liste aus Text, `liste.join("-")` macht Text aus einer Liste. Mit `split("")` bekommst du einzelne Zeichen.
```demo
const teile = "rot,grün,blau".split(",");
console.log(teile.length, teile[1]);
console.log(teile.join(" | "));
console.log("Regal".split("").reverse().join(""));  //» Umgedreht
```
?? Was ist `["a", "b"].join("")`?
+ `ab`
- `a,b`
- `a b`
= Der leere Trenner setzt nichts dazwischen.
!! `const satz = "ich lerne code";` Mach daraus `ich-lerne-code` mit split und join.
```start
const satz = "ich lerne code";
```
```loesung
const satz = "ich lerne code";
console.log(satz.split(" ").join("-"));
```
% code /\.join\(/ | Benutze join
## padStart und repeat
`padStart(2, "0")` füllt vorne auf, bis die Länge stimmt: aus 7 wird 07. `repeat(3)` wiederholt. Damit baut man Uhren und Tabellen in Text.
```demo
const min = 5, sek = 7;
console.log(`${min}:${String(sek).padStart(2, "0")}`);
console.log("=".repeat(10));
console.log("Mia".padEnd(8, ".") + "90");
```
?? Warum `String(sek)`?
+ padStart gibt es nur bei Texten
- Sonst wird gerundet
- Weil sek zu klein ist
= Zahlen haben die Methode nicht.
!! Schreibe `uhr(sekunden)`, die `2:05` für 125 liefert. Gib `uhr(125)` und `uhr(59)` aus.
```loesung
function uhr(sekunden) {
  const m = Math.floor(sekunden / 60);
  return `${m}:${String(sekunden % 60).padStart(2, "0")}`;
}
console.log(uhr(125));
console.log(uhr(59));
```
% js uhr(600) === "10:00" | Zehn Minuten sind 10:00
## Reguläre Ausdrücke
Zwischen `/ /` beschreibst du ein Muster: `\d` Ziffer, `\w` Buchstabe oder Ziffer, `+` eins oder mehr, `^` Anfang, `$` Ende. `test` prüft, `match` mit `g` liefert alle Treffer, `replace` ersetzt nach Muster.
```demo
console.log(/^\d{5}$/.test("89073"));  //» Genau 5 Ziffern
console.log("Raum 12, Platz 7".match(/\d+/g));
console.log("Tel 0171-55".replace(/\d/g, "#"));
```
?? Was bedeutet das `g` am Ende?
+ Alle Treffer, nicht nur der erste
- Groß und klein egal
- Ganze Zahl
= g steht für global, i wäre für egal ob groß oder klein.
!! Schreibe `sicher(pw)`: wahr, wenn das Passwort mindestens 8 Zeichen und mindestens eine Ziffer hat. Gib es für `"geheim"`, `"geheimnis"` und `"geheim123"` aus.
```loesung
function sicher(pw) {
  return pw.length >= 8 && /\d/.test(pw);
}
console.log(sicher("geheim"));
console.log(sicher("geheimnis"));
console.log(sicher("geheim123"));
```
% js sicher("12345678") === true | Nur Ziffern mit 8 Zeichen reichen
### Wortspiel
Ein Text, viele Fragen.
!! Schreibe `auswertung(satz)`: liefert ein Objekt mit `worte` (Anzahl), `laengstes` (Wort) und `palindrome` (Liste aller Wörter ab 3 Buchstaben, die rückwärts gleich sind, klein geschrieben). Gib für `"Anna und Otto essen im Lager Rentner Pizza"` die drei Werte in drei Zeilen aus, die Liste mit Komma verbunden.
```loesung
function auswertung(satz) {
  const w = satz.split(" ");
  let laengstes = "";
  const palindrome = [];
  for (const x of w) {
    if (x.length > laengstes.length) laengstes = x;
    const k = x.toLowerCase();
    if (k.length >= 3 && k === k.split("").reverse().join("")) palindrome.push(k);
  }
  return { worte: w.length, laengstes, palindrome };
}
const a = auswertung("Anna und Otto essen im Lager Rentner Pizza");
console.log(a.worte);
console.log(a.laengstes);
console.log(a.palindrome.join(","));
```
~ Zerlege den Satz in Wörter
~ Merke dir das längste
~ Dreh jedes Wort klein geschrieben um und vergleiche
* `k.split("").reverse().join("")` dreht ein Wort um.
% js auswertung("a b").palindrome.length === 0 | Kurze Wörter zählen nicht

# JavaScript: Listen | art js
Arrays mit allen wichtigen Methoden.
## Listen anlegen und ändern
Eckige Klammern, gezählt ab 0. `push` hängt hinten an, `pop` nimmt hinten weg, `unshift` und `shift` machen das vorne. `length` ist die Anzahl.
```demo
const t = ["Mo", "Di"];
t.push("Mi");
t.unshift("So");  //» Vorne dazu
console.log(t.length, t[0], t.at(-1));
console.log(t.pop(), t.shift());
console.log(t);
```
?? Warum darf man eine `const`-Liste verändern?
+ const verbietet nur, die Variable neu zu belegen
- Weil Listen keine Werte sind
- Darf man nicht
= Der Inhalt darf sich ändern, die Liste bleibt dieselbe.
!! `const schlange = ["Mia", "Ben"];` Cem stellt sich hinten an, der Vorderste kommt dran (ausgeben). Gib danach die Länge aus.
```start
const schlange = ["Mia", "Ben"];
```
```loesung
const schlange = ["Mia", "Ben"];
schlange.push("Cem");
console.log(schlange.shift());
console.log(schlange.length);
```
% code /\.push\(/ | Benutze push
% code /\.shift\(\)/ | Benutze shift
## Durchlaufen
`for (const x of liste)` holt die Einträge. Mit `entries()` bekommst du die Nummer dazu. `forEach` macht dasselbe mit einer Funktion. Vorsicht: `for ... in` liefert die Nummern als Text, nicht die Einträge.
```demo
const t = ["rot", "blau"];
for (const farbe of t) console.log(farbe);
for (const [i, farbe] of t.entries()) console.log(i, farbe);
t.forEach((farbe, i) => console.log(i + 1 + ".", farbe));
```
?? Was liefert `for (const x in ["a", "b"])`?
+ "0" und "1"
- "a" und "b"
- Einen Fehler
= in gibt die Schlüssel, of die Werte.
!! `const preise = [4, 10, 6];` Gib mit `of` die Summe aus.
```start
const preise = [4, 10, 6];
```
```loesung
const preise = [4, 10, 6];
let summe = 0;
for (const p of preise) summe += p;
console.log(summe);
```
% code /\bof\b/ | Benutze for ... of
## map
`liste.map(f)` baut eine **neue** Liste, in der f auf jeden Eintrag angewendet wurde. Gleich lang, andere Werte. Die alte bleibt, wie sie war.
```demo
const zahlen = [1, 2, 3];
const doppelt = zahlen.map(x => x * 2);
console.log(doppelt, zahlen);
console.log(["mia", "ben"].map(n => n.toUpperCase()));
```
?? Wie lang ist das Ergebnis von map?
+ So lang wie die alte Liste
- Kürzer
- Kommt darauf an
= Aus jedem Eintrag wird genau einer.
!! `const namen = ["Mia", "Ben"];` Baue mit map eine Liste `["Hallo Mia", "Hallo Ben"]` und gib sie mit `, ` verbunden aus.
```start
const namen = ["Mia", "Ben"];
```
```loesung
const namen = ["Mia", "Ben"];
console.log(namen.map(n => "Hallo " + n).join(", "));
```
% code /\.map\(/ | Benutze map
## filter
`liste.filter(regel)` liefert eine neue Liste mit allen Einträgen, für die die Regel wahr ist. Kombiniert mit map entsteht eine Kette, die man wie einen Satz liest.
```demo
const alter = [12, 7, 15, 9];
console.log(alter.filter(a => a >= 10));
console.log(alter.filter(a => a >= 10).map(a => a + 1));  //» Kette
```
?? Was liefert filter, wenn nichts passt?
+ Eine leere Liste
- undefined
- null
= Die Länge ist dann 0.
!! `const worte = ["Ei", "Banane", "Tee", "Apfel"];` Gib alle mit mehr als 3 Buchstaben mit Komma aus.
```start
const worte = ["Ei", "Banane", "Tee", "Apfel"];
```
```loesung
const worte = ["Ei", "Banane", "Tee", "Apfel"];
console.log(worte.filter(w => w.length > 3).join(","));
```
% code /\.filter\(/ | Benutze filter
## reduce
`reduce` macht aus einer Liste **einen** Wert. Die Funktion bekommt das bisherige Ergebnis und den nächsten Eintrag. Der Startwert steht am Ende und ist wichtig: Bei einer leeren Liste kommt er heraus.
```demo
const t = [5, 8, 2];
console.log(t.reduce((summe, x) => summe + x, 0));  //» Startwert 0
console.log(t.reduce((max, x) => Math.max(max, x), -Infinity));
```
?? Was liefert `[].reduce((s, x) => s + x, 0)`?
+ 0
- undefined
- Einen Fehler
= Ohne Startwert wäre es ein Fehler.
!! `const korb = [{ preis: 4, menge: 2 }, { preis: 10, menge: 3 }];` Gib den Gesamtpreis mit reduce aus.
```start
const korb = [{ preis: 4, menge: 2 }, { preis: 10, menge: 3 }];
```
```loesung
const korb = [{ preis: 4, menge: 2 }, { preis: 10, menge: 3 }];
console.log(korb.reduce((s, x) => s + x.preis * x.menge, 0));
```
% code /\.reduce\(/ | Benutze reduce
## find, some, every
`find` liefert den **ersten** passenden Eintrag (oder undefined), `findIndex` seine Nummer. `some` fragt „mindestens einer?“, `every` „alle?“. `includes` sucht nach einem genauen Wert.
```demo
const s = [{ n: "Mia", p: 40 }, { n: "Ben", p: 90 }];
console.log(s.find(x => x.p > 50).n);
console.log(s.some(x => x.p > 80), s.every(x => x.p > 80));
console.log([1, 2, 3].includes(2));
```
?? Unterschied zwischen find und filter?
+ find liefert einen Eintrag, filter eine Liste
- find ist für Texte
- Es gibt keinen
= find hört beim ersten Treffer auf.
!! `const konten = [{ name: "mia", pin: 11 }, { name: "ben", pin: 22 }];` Schreibe `pin(name)`, die die Pin oder `"unbekannt"` liefert. Gib `pin("ben")` und `pin("zoe")` aus.
```start
const konten = [{ name: "mia", pin: 11 }, { name: "ben", pin: 22 }];
```
```loesung
const konten = [{ name: "mia", pin: 11 }, { name: "ben", pin: 22 }];
function pin(name) {
  const k = konten.find(x => x.name === name);
  return k ? k.pin : "unbekannt";
}
console.log(pin("ben"));
console.log(pin("zoe"));
```
% code /\.find\(/ | Benutze find
## sort
**Falle:** `sort()` ohne Regel sortiert wie Texte, dann kommt 10 vor 9! Für Zahlen gibst du `(a, b) => a - b` an: negativ heißt a zuerst. sort verändert die Liste, `toSorted` liefert eine neue. Für Texte mit Umlauten nimmst du `localeCompare`.
```demo
console.log([10, 9, 1].sort());  //» 1, 10, 9
console.log([10, 9, 1].sort((a, b) => a - b));
console.log([10, 9, 1].sort((a, b) => b - a));  //» Absteigend
console.log(["Zoe", "Änne", "Ben"].sort((a, b) => a.localeCompare(b, "de")));
```
?? Wie sortierst du Zahlen absteigend?
+ `sort((a, b) => b - a)`
- `sort()`
- `sort("desc")`
= b minus a dreht die Ordnung um.
!! `const s = [{ n: "Mia", p: 40 }, { n: "Ben", p: 90 }, { n: "Cem", p: 65 }];` Gib die Namen nach Punkten absteigend mit ` > ` verbunden aus.
```start
const s = [{ n: "Mia", p: 40 }, { n: "Ben", p: 90 }, { n: "Cem", p: 65 }];
```
```loesung
const s = [{ n: "Mia", p: 40 }, { n: "Ben", p: 90 }, { n: "Cem", p: 65 }];
s.sort((a, b) => b.p - a.p);
console.log(s.map(x => x.n).join(" > "));
```
% code /sort\(|toSorted\(/ | Benutze sort
## splice
`liste.splice(stelle, anzahl, ...neue)` löscht und fügt **mitten** in der Liste ein. Es verändert die Liste und liefert das Gelöschte. Nicht mit `slice` verwechseln, das nur kopiert.
```demo
const t = ["a", "b", "c", "d"];
console.log(t.splice(1, 2));  //» Ab Stelle 1 zwei löschen
console.log(t);
t.splice(1, 0, "X");  //» Nichts löschen, X einfügen
console.log(t);
```
?? Was macht `t.splice(0, 1)`?
+ Es löscht den ersten Eintrag
- Es löscht alles
- Es kopiert den ersten
= Ab Stelle 0 genau einen.
!! `const aufgaben = ["lesen", "quatsch", "code"];` Finde `"quatsch"` mit indexOf, lösche ihn mit splice und gib die Liste mit Komma aus.
```start
const aufgaben = ["lesen", "quatsch", "code"];
```
```loesung
const aufgaben = ["lesen", "quatsch", "code"];
aufgaben.splice(aufgaben.indexOf("quatsch"), 1);
console.log(aufgaben.join(","));
```
% code /\.splice\(/ | Benutze splice
## Drei Punkte: Spread und Rest
`...liste` packt eine Liste aus. So kopierst und verbindest du Listen: `[...a, ...b]`. Links vom `=` sammelt es den Rest: `const [erster, ...rest] = liste`.
```demo
const a = [1, 2], b = [3];
console.log([...a, ...b, 4]);
console.log(Math.max(...a, ...b));  //» max will einzelne Zahlen
const [erster, ...rest] = ["Gold", "Silber", "Bronze"];
console.log(erster, rest);
```
?? Wie kopierst du eine Liste?
+ `[...liste]`
- `liste`
- `(liste)`
= `const b = a` wäre nur ein zweiter Name.
!! `const alt = [5, 1, 3];` Mach eine Kopie, sortiere **nur** die Kopie aufsteigend, gib erst die Kopie, dann alt mit Komma verbunden aus.
```start
const alt = [5, 1, 3];
```
```loesung
const alt = [5, 1, 3];
const neu = [...alt].sort((a, b) => a - b);
console.log(neu.join(","));
console.log(alt.join(","));
```
% code /\.\.\.alt|toSorted|slice\(\)/ | Kopiere mit ...
## Set und Map
Ein `Set` enthält jeden Wert nur einmal, `[...new Set(liste)]` entfernt Doppelte. Eine `Map` ist ein Wörterbuch, dessen Schlüssel alles sein dürfen: `set`, `get`, `has`, `size`.
```demo
console.log([...new Set([3, 1, 3, 2, 1])]);
const m = new Map([["Mia", 90]]);
m.set("Ben", 75);
console.log(m.get("Ben"), m.has("Zoe"), m.size);
for (const [name, p] of m) console.log(name, p);
```
?? Was ist `new Set("anna").size`?
+ 2
- 4
- 1
= Nur a und n.
!! `const stimmen = ["Rot", "Blau", "Rot"];` Zähle mit einer Map und gib jedes Paar als `Rot: 2` aus.
```start
const stimmen = ["Rot", "Blau", "Rot"];
```
```loesung
const stimmen = ["Rot", "Blau", "Rot"];
const z = new Map();
for (const s of stimmen) z.set(s, (z.get(s) ?? 0) + 1);
for (const [k, n] of z) console.log(`${k}: ${n}`);
```
% code /new Map\(/ | Benutze eine Map
### Einkaufsliste
Listen-Methoden im Zusammenspiel.
!! Aus `waren` sollen herauskommen: die Namen aller Waren unter 5 Euro, alphabetisch mit Komma; der Gesamtwert (preis mal menge) aller Waren; die teuerste Ware. Drei Zeilen, ohne for-Schleife.
```start
const waren = [
  { name: "Milch", preis: 1.5, menge: 4 },
  { name: "Käse", preis: 8, menge: 1 },
  { name: "Brot", preis: 4, menge: 2 },
  { name: "Apfel", preis: 0.5, menge: 10 },
];
```
```loesung
const waren = [
  { name: "Milch", preis: 1.5, menge: 4 },
  { name: "Käse", preis: 8, menge: 1 },
  { name: "Brot", preis: 4, menge: 2 },
  { name: "Apfel", preis: 0.5, menge: 10 },
];
console.log(waren.filter(w => w.preis < 5).map(w => w.name).sort().join(","));
console.log(waren.reduce((s, w) => s + w.preis * w.menge, 0));
console.log([...waren].sort((a, b) => b.preis - a.preis)[0].name);
```
~ Filtern, dann nur die Namen, dann sortieren
~ Für die Summe `reduce`
~ Nach Preis absteigend sortieren und den ersten nehmen
* Hänge die Methoden aneinander.
% nicht /\bfor\s*\(/ | Ohne for-Schleife
