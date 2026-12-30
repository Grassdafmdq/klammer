# So sind die Kursdateien aufgebaut

`js/kurs.js` liest sie, `tools/pruefen.mjs` prüft sie. Im Text keine Gedankenstriche, in der App immer „du“.

````
# Kapitel | art 2d              Titel des Kapitels, darunter ein Satz. „art“ gilt für das ganze Kapitel
## Level | art turtle           normales Level: Text, demo, mindestens eine Frage, Aufgabe, Tipp
### Prüfung | art 2d | gross    Prüfung, mit „gross“ eine große. Braucht Schritte (~)

Erklärtext mit **fett**, `code`, Listen und Tabellen

```demo    Beispiel. Notizen zur Zeile: Python #» …  C++ //» …  Luau --» …  Web <!--» … -->, /*» … */, //» …
```code    Code mitten im Text, direkt nach ?? gehört er zur Frage

?? Frage
+ richtige Antwort (genau eine)
- falsche Antwort
= Warum das so ist

!! Auftrag
```start   Startcode, darf die Prüfung noch nicht bestehen
```loesung Musterlösung, muss sie bestehen
* Tipp
~ Schritt einer Prüfung
% regel | Text, den man beim Prüfen liest
% bild SPACE:10-20 frames:60 cam:x,y,z,zx,zy,zz    Szene fürs Vorschaubild
````

Arten: `text` (Standard), `2d`, `3d`, `turtle`, `roblox`, `flask`, `html`, `bild`. Im Web-Kurs immer `web`.

## Regeln
Ohne Regel wird die Ausgabe mit der Musterlösung verglichen (`soll.json`).

| Regel | Bedeutung |
|---|---|
| `ein A\nB` | mit diesen Eingaben laufen lassen, mehrere Zeilen sind mehrere Fälle |
| `egal` | Ausgabe nicht vergleichen |
| `code /re/`, `nicht /re/` | Muster muss oder darf nicht im Code stehen (ohne Kommentare) |
| `enthaelt /re/` | Muster muss in der Ausgabe stehen |
| `test ausdruck` | Ausdruck in der Sprache selbst, muss wahr sein |
| `form rechteck>=3`, `text /re/`, `bewegt`, `taste LEFT,RIGHT`, `klick Name` oder `klick x,y` | 2D und 3D: was gezeichnet wurde und worauf es reagiert |
| `szene W:10-120 klick:Name@40 geh:Name@30 frames:200` | Tasten, Klicks und Wege in dieser Szene. Namen ohne Leerzeichen |
| `teil Name`, `gui Name` | Roblox: Teile in der Welt, Oberfläche |
| `el sel`, `anzahl sel >=3`, `stil sel eigenschaft /re/`, `js ausdruck` | Webseite. In `js` gibt es `$`, `$$`, `warte`, `tippe`, `stil`. `js neuladen()` lädt die Seite neu |
| `seite /pfad enthaelt /re/`, `sende /pfad a=1&b=2` | Flask |
| `groesse 200,100`, `pixel x,y r>200 b<80` | berechnete Bilder |

Bei Webseiten ist `% bild` ein JavaScript-Ausdruck, bei Flask ein Pfad. `% bild konsole` zeigt statt eines Bildes die Konsole.

## Theorie
Die Dateien `tpy*.md`, `tcpp*.md`, `tlua*.md` und `tweb*.md` haben dasselbe Format, nur kürzer: ein Befehl oder Begriff pro Level, und `###` am Ende des Kapitels ist eine kleine Prüfung.
- C++ darf kurz geschrieben werden: nur der Inhalt von `main`, mit `---` darüber, was davor gehört. Die `#include` kommen von selbst dazu.
- Web: `| art js` am Kapitel heißt reines JavaScript mit Konsole. `await` geht dort nur in einer `async`-Funktion.
