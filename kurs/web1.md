# Seiten aus HTML
HTML sagt, **was** etwas ist: eine Überschrift, ein Absatz, ein Knopf. Jede Website der Welt besteht daraus.
## Deine erste Seite
HTML besteht aus **Elementen**. Ein Element hat meistens einen Anfang `<p>`, einen Inhalt und ein Ende `</p>`. Der Schrägstrich macht das Ende. `h1` ist die wichtigste Überschrift, `p` ein Absatz.

Rechts siehst du sofort, was daraus wird.
```demo
<h1>Hallo Welt</h1> <!--» Große Überschrift, davon gibt es eine pro Seite -->
<p>Das ist meine erste Seite.</p> <!--» Ein Absatz -->
<p>Und das ist noch ein Absatz.</p> <!--» Jeder Absatz beginnt in einer neuen Zeile -->
```
?? Was macht der Schrägstrich in `</p>`?
+ Er beendet das Element
- Er macht den Text schräg
- Er löscht das Element
= Ohne Ende weiß der Browser nicht, wo der Absatz aufhört.
!! Schreibe eine Seite mit deinem Namen als Überschrift und einem Absatz darunter, was du gern machst.
```start
<h1></h1>

```
```loesung
<h1>Mina</h1>
<p>Ich baue Spiele und fahre Skateboard.</p>
```
* Zwischen `<h1>` und `</h1>` kommt dein Name.
% js $("h1").textContent.trim().length > 1 | In der Überschrift steht etwas
% js $("p") && $("p").textContent.trim().length > 5 | Darunter steht ein Absatz
## Wichtig und betont
Es gibt sechs Größen von Überschriften, `h1` bis `h6`. Sie gliedern die Seite wie ein Buch: Kapitel, Abschnitt, Unterabschnitt. `strong` macht etwas wichtig (fett), `em` betont es (schräg). `br` ist ein Zeilenumbruch und hat kein Ende.
```demo
<h1>Skatepark Nord</h1>
<h2>Regeln</h2> <!--» Unterpunkt von h1 -->
<p>Helm ist <strong>Pflicht</strong>.</p> <!--» strong mitten im Satz -->
<p>Wer fällt, steht <em>immer</em> wieder auf.</p>
<h2>Adresse</h2>
<p>Hallenweg 4<br>Tor 2</p> <!--» br: neue Zeile, gleicher Absatz -->
```
?? Wann nimmst du `h2`?
+ Für einen Abschnitt unter der Hauptüberschrift
- Wenn der Text kleiner aussehen soll
- Für den zweiten Absatz
= Überschriften sagen, wie die Seite gegliedert ist. Das Aussehen kommt später mit CSS.
!! Baue einen Aushang: Hauptüberschrift, zwei Abschnitte mit `h2`, und mindestens ein wichtiges Wort mit `strong`.
```start
<h1>Flohmarkt</h1>

```
```loesung
<h1>Flohmarkt</h1>
<h2>Wann?</h2>
<p>Am <strong>Samstag</strong> von 10 bis 15 Uhr.</p>
<h2>Was?</h2>
<p>Spiele, Bücher und alles, was nicht mehr ins Zimmer passt.</p>
```
* Unter jede `h2` gehört ein Absatz.
% anzahl h1 =1 | Genau eine Hauptüberschrift
% anzahl h2 >=2 | Zwei Abschnitte
% el p strong | Im Absatz ist ein Wort wichtig
## Listen
`ul` ist eine Liste mit Punkten, `ol` eine mit Zahlen. Jeder Eintrag steht in einem `li`. Elemente ineinander nennt man **verschachtelt**. Rücke sie ein, dann siehst du auf einen Blick, was wohin gehört.
```demo
<h2>Einkauf</h2>
<ul> <!--» ungeordnet: Punkte -->
  <li>Mehl</li> <!--» ein Eintrag -->
  <li>Eier</li>
</ul>
<h2>Pfannkuchen</h2>
<ol> <!--» geordnet: 1, 2, 3 -->
  <li>Alles verrühren</li>
  <li>Dünn in die Pfanne</li>
  <li>Werfen und fangen</li>
</ol>
```
?? Welche Liste passt zu einer Bauanleitung?
+ ol, weil die Reihenfolge zählt
- ul, weil Punkte schöner sind
- Gar keine
= Schritte haben eine Reihenfolge, also Zahlen.
!! Schreibe eine Liste deiner drei Lieblingsspiele als **Rangliste** und darunter eine Liste mit Dingen, die ein gutes Spiel braucht.
```start
<h2>Meine Top 3</h2>

<h2>Ein gutes Spiel braucht</h2>

```
```loesung
<h2>Meine Top 3</h2>
<ol>
  <li>Inselbauer</li>
  <li>Nachtfahrt</li>
  <li>Zombienacht</li>
</ol>
<h2>Ein gutes Spiel braucht</h2>
<ul>
  <li>Eine gute Idee</li>
  <li>Freunde zum Mitspielen</li>
</ul>
```
* Für die Rangliste `ol`, für die andere `ul`.
% anzahl ol > li >=3 | Die Rangliste hat drei Einträge
% anzahl ul > li >=2 | Die zweite Liste hat Punkte
## Links und Bilder
Ein Element kann **Attribute** haben: Zusatzinfos im Anfang, immer als `name="wert"`. Ein Link `a` braucht `href`, das Ziel. Ein Bild `img` braucht `src` (welche Datei) und `alt`: ein Text für Menschen, die das Bild nicht sehen, und falls es nicht lädt.

In dieser App liegen Fotos für dich bereit: `foto/strand.webp`, `foto/hafen.webp`, `foto/leuchtturm.webp`, `foto/lager.webp` und `foto/berge.webp`.
```demo
<h1>Insel Morro</h1>
<img src="foto/hafen.webp" alt="Bunte Häuser am Hafen" width="420"> <!--» img hat kein Ende -->
<p>Mehr dazu auf <a href="https://example.com">unserer Seite</a>.</p> <!--» Der Text dazwischen ist anklickbar -->
<p><a href="#unten">Spring nach unten</a></p> <!--» # springt zu einer id auf derselben Seite -->
<img src="foto/strand.webp" alt="Strand mit Palmen" width="420">
<h2 id="unten">Hier ist unten</h2>
```
?? Wofür ist `alt`?
- Damit das Bild älter aussieht
+ Es beschreibt das Bild, wenn man es nicht sehen kann
- Es ist der Dateiname
= Vorleseprogramme lesen den Text vor. Das hilft echten Menschen.
!! Zeige zwei Fotos, jedes mit einer Beschreibung, und darunter einen Link auf eine Website deiner Wahl.
```start
<h1>Meine Bilder</h1>

```
```loesung
<h1>Meine Bilder</h1>
<img src="foto/leuchtturm.webp" alt="Rot-weißer Leuchtturm auf einem Felsen" width="400">
<img src="foto/berge.webp" alt="Hütte im Wald vor hohen Bergen" width="400">
<p>Mehr Bilder gibt es im <a href="https://commons.wikimedia.org">freien Bilderarchiv</a>.</p>
```
* `<img src="foto/strand.webp" alt="..." width="400">`
% js $$("img").length >= 2 && $$("img").every(b => b.naturalWidth > 0) | Zwei Bilder laden
% js $$("img").every(b => b.alt.trim().length > 4) | Jedes hat eine Beschreibung
% js $$("a").some(a => a.getAttribute("href").startsWith("http") && a.textContent.trim()) | Ein Link führt auf eine Website
## Bereiche der Seite
Eine echte Seite hat Bereiche: `header` oben, `nav` für die Navigation, `main` für den Hauptteil, `section` für Abschnitte, `footer` unten. Man sieht ihnen nichts an, aber sie ordnen alles. `div` ist ein Kasten ohne Bedeutung, `span` dasselbe mitten im Text.

Ganz außen steht das Gerüst: `<!doctype html>`, `html`, `head` (Infos über die Seite) und `body` (was man sieht).
```demo
<!doctype html> <!--» Sagt: Das ist modernes HTML -->
<html lang="de"> <!--» Sprache der Seite -->
<head>
  <meta charset="utf-8"> <!--» Damit ä, ö, ü stimmen -->
  <title>Bäckerei Krume</title> <!--» Steht oben im Browser-Tab -->
</head>
<body>
  <header>
    <h1>Bäckerei Krume</h1>
    <nav><a href="#brot">Brot</a> <a href="#zeiten">Zeiten</a></nav>
  </header>
  <main>
    <section id="brot"><h2>Brot</h2><p>Jeden Morgen frisch.</p></section>
    <section id="zeiten"><h2>Zeiten</h2><p>6 bis 18 Uhr</p></section>
  </main>
  <footer><p>Mühlgasse 3</p></footer>
</body>
</html>
```
?? Wo steht der Text, der im Browser-Tab erscheint?
+ In title, im head
- In h1
- Im footer
= Der head zeigt nichts auf der Seite, er beschreibt sie.
!! Baue das Gerüst einer Vereinsseite: `title`, `header` mit `h1` und einer `nav` mit zwei Links, `main` mit zwei `section`, `footer`. Die Links springen zu den Abschnitten.
```start
<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <title></title>
</head>
<body>

</body>
</html>
```
```loesung
<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <title>Schachclub Turm</title>
</head>
<body>
  <header>
    <h1>Schachclub Turm</h1>
    <nav>
      <a href="#training">Training</a>
      <a href="#turnier">Turnier</a>
    </nav>
  </header>
  <main>
    <section id="training">
      <h2>Training</h2>
      <p>Dienstags um 17 Uhr in der Aula.</p>
    </section>
    <section id="turnier">
      <h2>Turnier</h2>
      <p>Das nächste ist am 3. Mai.</p>
    </section>
  </main>
  <footer><p>Schachclub Turm e.V.</p></footer>
</body>
</html>
```
* Der Link `#training` springt zum Element mit `id="training"`.
% js document.title.trim().length > 2 | Der Tab hat einen Titel
% el header h1 | Kopf mit Überschrift
% anzahl main section >=2 | Zwei Abschnitte im Hauptteil
% js $$("nav a").length >= 2 && $$("nav a").every(a => a.getAttribute("href").length > 1 && document.getElementById(a.getAttribute("href").slice(1))) | Beide Links treffen einen Abschnitt
% el footer | Es gibt einen Fuß
## Tabellen
Daten mit Zeilen und Spalten gehören in eine `table`. `tr` ist eine Zeile, `th` eine Kopfzelle, `td` eine normale. `thead` und `tbody` trennen Kopf und Inhalt.
```demo
<table>
  <thead>
    <tr><th>Tag</th><th>Kurs</th><th>Zeit</th></tr> <!--» th: Überschrift einer Spalte -->
  </thead>
  <tbody>
    <tr><td>Montag</td><td>Judo</td><td>16 Uhr</td></tr> <!--» eine Zeile, drei Zellen -->
    <tr><td>Freitag</td><td>Klettern</td><td>17 Uhr</td></tr>
  </tbody>
</table>
```
?? Wofür steht `tr`?
+ Tabellenzeile (table row)
- Trennung
- Text rechts
= In jeder Zeile stehen gleich viele Zellen.
!! Baue eine Highscore-Tabelle: Kopf mit `Platz`, `Name`, `Punkte` und mindestens drei Zeilen.
```start
<h1>Highscore</h1>
<table>

</table>
```
```loesung
<h1>Highscore</h1>
<table>
  <thead>
    <tr><th>Platz</th><th>Name</th><th>Punkte</th></tr>
  </thead>
  <tbody>
    <tr><td>1</td><td>Zoe</td><td>9400</td></tr>
    <tr><td>2</td><td>Leo</td><td>7150</td></tr>
    <tr><td>3</td><td>Mina</td><td>6900</td></tr>
  </tbody>
</table>
```
* Erst `thead` mit einer Zeile aus `th`, dann `tbody` mit Zeilen aus `td`.
% js $$("thead th").map(t => t.textContent.trim()).join() === "Platz,Name,Punkte" | Der Kopf stimmt
% anzahl tbody tr >=3 | Drei Zeilen
% js $$("tbody tr").every(z => z.children.length === 3) | Jede Zeile hat drei Zellen
## Formulare
Mit Formularen bekommt eine Seite Antworten. `input` ist ein Feld, `type` sagt welches: `text`, `email`, `number`, `date`, `checkbox`, `range`, `color`. Ein `label` gehört immer dazu. Steht das Feld im Label, ist auch der Text anklickbar.

`name` ist wichtig: Unter diesem Namen kommt die Antwort an. Mit `required` geht es nicht ohne.
```demo
<form>
  <p><label>Name <input name="name" required placeholder="Wie heißt du?"></label></p> <!--» Pflichtfeld mit Hinweis -->
  <p><label>Alter <input name="alter" type="number" min="6" max="99"></label></p> <!--» Nur Zahlen -->
  <p><label>Sport
    <select name="sport"> <!--» Auswahl zum Aufklappen -->
      <option>Judo</option>
      <option>Klettern</option>
    </select></label></p>
  <p><label><input type="checkbox" name="neu"> Ich bin neu hier</label></p>
  <p><label>Nachricht <textarea name="text" rows="3"></textarea></label></p> <!--» Mehrere Zeilen -->
  <button>Anmelden</button> <!--» Schickt das Formular ab -->
</form>
```
?? Was passiert ohne `name` am Feld?
+ Die Antwort wird nicht mitgeschickt
- Das Feld ist unsichtbar
- Der Knopf fehlt
= name ist der Schlüssel, unter dem der Wert ankommt.
!! Baue eine Pizzabestellung: Name (Pflicht), Größe als `select` mit drei Möglichkeiten, Anzahl als Zahl mit `min="1"`, ein Häkchen für extra Käse und ein Knopf. Jedes Feld hat ein `label` und einen `name`.
```start
<h1>Pizza bestellen</h1>
<form>

</form>
```
```loesung
<h1>Pizza bestellen</h1>
<form>
  <p><label>Name <input name="name" required></label></p>
  <p><label>Größe
    <select name="groesse">
      <option>klein</option>
      <option>mittel</option>
      <option>riesig</option>
    </select></label></p>
  <p><label>Anzahl <input name="anzahl" type="number" min="1" value="1"></label></p>
  <p><label><input name="kaese" type="checkbox"> extra Käse</label></p>
  <button>Bestellen</button>
</form>
```
* Für die Anzahl: `<input name="anzahl" type="number" min="1">`
% el input[required] | Der Name ist Pflicht
% anzahl select option >=3 | Drei Größen
% el input[type=number][min="1"] | Die Anzahl beginnt bei 1
% el input[type=checkbox] | Ein Häkchen für Käse
% js $$("input,select").every(f => f.name && f.labels.length) | Jedes Feld hat Namen und Label
% el form button | Ein Knopf zum Abschicken
### Rezeptseite
!! Baue die komplette Seite für ein Rezept, nur mit HTML. Sie sieht noch schlicht aus, aber der Aufbau ist schon wie bei den Großen.
~ Gerüst mit `title`, `header`, `main` und `footer`
~ Hauptüberschrift mit dem Namen des Gerichts, darunter ein kurzer Satz mit einem wichtigen Wort
~ Ein Bild mit Beschreibung
~ Zutaten als Tabelle mit Menge und Zutat
~ Schritte als nummerierte Liste mit mindestens 4 Einträgen
~ Ein kleines Formular für Kommentare
```start
<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <title></title>
</head>
<body>

</body>
</html>
```
```loesung
<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <title>Stockbrot am Lagerfeuer</title>
</head>
<body>
  <header>
    <h1>Stockbrot am Lagerfeuer</h1>
    <p>Knusprig, warm und in <strong>20 Minuten</strong> fertig.</p>
  </header>
  <main>
    <img src="foto/lager.webp" alt="Lagerfeuer zwischen zwei Zelten" width="520">
    <section>
      <h2>Zutaten</h2>
      <table>
        <thead><tr><th>Menge</th><th>Zutat</th></tr></thead>
        <tbody>
          <tr><td>400 g</td><td>Mehl</td></tr>
          <tr><td>250 ml</td><td>Wasser</td></tr>
          <tr><td>1 Päckchen</td><td>Trockenhefe</td></tr>
          <tr><td>1 Prise</td><td>Salz</td></tr>
        </tbody>
      </table>
    </section>
    <section>
      <h2>So geht es</h2>
      <ol>
        <li>Alles zu einem glatten Teig kneten.</li>
        <li>Eine Stunde warm stellen.</li>
        <li>Dünne Schlangen um einen Stock wickeln.</li>
        <li>Über der Glut drehen, bis es goldbraun ist.</li>
      </ol>
    </section>
    <section>
      <h2>Hat es geschmeckt?</h2>
      <form>
        <p><label>Name <input name="name" required></label></p>
        <p><label>Kommentar <textarea name="text" rows="3"></textarea></label></p>
        <button>Abschicken</button>
      </form>
    </section>
  </main>
  <footer><p>Aus dem Zeltlager-Kochbuch</p></footer>
</body>
</html>
```
* Baue von außen nach innen: erst die Bereiche, dann ihren Inhalt.
% js document.title.trim().length > 2 | Titel im Tab
% el header h1 | Überschrift im Kopf
% el header strong | Ein wichtiges Wort
% js $("main img") && $("main img").naturalWidth > 0 && $("main img").alt.length > 4 | Bild mit Beschreibung
% anzahl table tbody tr >=3 | Mindestens 3 Zutaten
% anzahl ol li >=4 | Mindestens 4 Schritte
% js $("form button") && $$("form input, form textarea").length >= 2 | Kommentar-Formular
% el footer | Fuß der Seite

# Schön mit CSS
HTML ist das Skelett, CSS die Haut. Farben, Schrift, Abstände und Anordnung.
## Erste Farben
CSS steht in einem `<style>`. Eine Regel sagt: **wen** (Auswahl), dann in geschweiften Klammern **was** (Eigenschaft) und **wie** (Wert). Jede Zeile endet mit einem Strichpunkt.

Farben schreibst du als Namen (`tomato`) oder genauer als `#rrggbb`: Rot, Grün, Blau von `00` bis `ff`.
```demo
<style>
  body {              /*» Für die ganze Seite */
    background: #fdf6e3;
    color: #2b2b2b;   /*» Schriftfarbe */
  }
  h1 {
    color: #c8372d;   /*» Nur die Überschrift */
  }
</style>
<h1>Tomatensuppe</h1>
<p>Heute frisch vom Markt.</p>
```
?? Was ist in `h1 { color: red; }` die Auswahl?
+ h1
- color
- red
= Die Auswahl steht vor der Klammer und sagt, für wen die Regel gilt.
!! Gestalte die Karte: dunkler Hintergrund `#14213d`, helle Schrift `#f5f5f5`, Überschrift in `#fca311`.
```start
<style>

</style>
<h1>Nachtmarkt</h1>
<p>Jeden Freitag ab 20 Uhr.</p>
```
```loesung
<style>
  body {
    background: #14213d;
    color: #f5f5f5;
  }
  h1 {
    color: #fca311;
  }
</style>
<h1>Nachtmarkt</h1>
<p>Jeden Freitag ab 20 Uhr.</p>
```
* Zwei Regeln: eine für `body`, eine für `h1`.
% stil body background-color /rgb\(20, 33, 61\)/ | Der Hintergrund ist dunkelblau
% stil p color /rgb\(245, 245, 245\)/ | Die Schrift ist hell
% stil h1 color /rgb\(252, 163, 17\)/ | Die Überschrift ist orange
## Schrift
Gute Schrift macht die halbe Seite. `font-family` ist die Schriftart, mit Ersatz, falls sie fehlt. `font-size` die Größe, `font-weight` die Dicke (400 normal, 700 fett), `line-height` der Zeilenabstand. `max-width` hält Zeilen kurz, denn lange Zeilen liest niemand gern.
```demo
<style>
  body { font-family: Georgia, serif; font-size: 18px; line-height: 1.6; } /*» 1.6 mal die Schriftgröße */
  h1 { font-family: "Arial Black", sans-serif; font-size: 48px; line-height: 1; letter-spacing: -1px; } /*» Eng und laut */
  p { max-width: 420px; } /*» Kurze Zeilen */
  .klein { font-size: 14px; color: #777; text-transform: uppercase; letter-spacing: 2px; }
</style>
<p class="klein">Ausgabe 12</p>
<h1>Warum Katzen immer auf den Füßen landen</h1>
<p>Sie drehen erst den Kopf, dann die Vorderbeine, dann den Rest. Das geht so schnell, dass ein Meter Höhe schon reicht.</p>
```
?? Wofür stehen mehrere Schriften in `font-family`?
+ Als Ersatz, falls die erste nicht da ist
- Sie wechseln sich ab
- Für verschiedene Wörter
= Am Ende steht immer eine allgemeine: serif, sans-serif oder monospace.
!! Gestalte den Artikel: Grundschrift 18px mit Zeilenabstand 1.6, Überschrift mindestens 40px mit Zeilenabstand 1.1, Absätze höchstens 480px breit.
```start
<style>

</style>
<h1>Der Hai, der 400 Jahre alt wird</h1>
<p>Der Grönlandhai wächst nur einen Zentimeter im Jahr. Einige, die heute leben, sind geboren, bevor es Dampfmaschinen gab.</p>
<p>Forscher haben ihr Alter an den Augen abgelesen.</p>
```
```loesung
<style>
  body {
    font-family: Georgia, serif;
    font-size: 18px;
    line-height: 1.6;
  }
  h1 {
    font-family: "Arial Black", sans-serif;
    font-size: 44px;
    line-height: 1.1;
  }
  p {
    max-width: 480px;
  }
</style>
<h1>Der Hai, der 400 Jahre alt wird</h1>
<p>Der Grönlandhai wächst nur einen Zentimeter im Jahr. Einige, die heute leben, sind geboren, bevor es Dampfmaschinen gab.</p>
<p>Forscher haben ihr Alter an den Augen abgelesen.</p>
```
* Der Zeilenabstand ist eine Zahl ohne Einheit: `line-height: 1.6;`
% stil p font-size /^18px/ | Der Text ist 18px groß
% js parseFloat(stil("p", "line-height")) >= 28 && parseFloat(stil("p", "line-height")) <= 29.5 | Zeilenabstand 1.6
% js parseFloat(stil("h1", "font-size")) >= 40 | Die Überschrift ist groß
% js $$("p").every(p => p.offsetWidth <= 480) | Die Zeilen sind kurz
## Klassen
Meistens willst du nicht **alle** Absätze ändern, sondern bestimmte. Dafür gibst du Elementen eine **Klasse**: `class="preis"`. In CSS wählst du sie mit einem Punkt: `.preis`. Ein Element darf mehrere Klassen haben, durch Leerzeichen getrennt. `nav a` meint: jedes `a` **in** `nav`.
```demo
<style>
  .notiz { background: #fff3b0; padding: 12px; } /*» Alle mit class="notiz" */
  .wichtig { color: #b3001b; font-weight: 700; }
  .notiz a { color: #1d4ed8; } /*» Links, die in einer Notiz stehen */
</style>
<p class="notiz">Milch kaufen, siehe <a href="#">Liste</a></p>
<p class="notiz wichtig">Mathetest am Montag!</p> <!--» Zwei Klassen auf einmal -->
<p>Ein ganz normaler Absatz.</p>
```
?? Wie wählst du alle Elemente mit `class="karte"`?
+ .karte
- karte
- #karte
= Der Punkt steht für Klassen, # für eine id.
!! Mach aus der Preisliste etwas Übersichtliches: Alle `.preis` grün `#0a7d4b` und fett, `.ausverkauft` grau `#999999` und durchgestrichen (`text-decoration: line-through`). Setze die Klassen auch im HTML.
```start
<style>

</style>
<h1>Kiosk</h1>
<p>Limo <span>1,50 €</span></p>
<p>Brezel <span>0,90 €</span></p>
<p>Eis (leider aus)</p>
```
```loesung
<style>
  .preis {
    color: #0a7d4b;
    font-weight: 700;
  }
  .ausverkauft {
    color: #999999;
    text-decoration: line-through;
  }
</style>
<h1>Kiosk</h1>
<p>Limo <span class="preis">1,50 €</span></p>
<p>Brezel <span class="preis">0,90 €</span></p>
<p class="ausverkauft">Eis (leider aus)</p>
```
* Im HTML: `<span class="preis">`. In CSS: `.preis { ... }`.
% anzahl .preis >=2 | Beide Preise haben die Klasse
% stil .preis color /rgb\(10, 125, 75\)/ | Preise sind grün
% stil .preis font-weight /700|bold/ | und fett
% stil .ausverkauft color /rgb\(153, 153, 153\)/ | Ausverkauftes ist grau
% stil .ausverkauft text-decoration /line-through/ | und durchgestrichen
## Kästen und Abstände
Jedes Element ist ein Kasten. Von innen nach außen: **Inhalt**, `padding` (Luft innen), `border` (Rahmen), `margin` (Luft außen). `border-radius` rundet die Ecken. Ein Wert gilt für alle Seiten, zwei heißen „oben/unten“ und „links/rechts“.

`box-sizing: border-box` macht das Rechnen leicht: Die Breite gilt dann mit Rahmen und Luft innen.
```demo
<style>
  * { box-sizing: border-box; } /*» * heißt: für alle */
  .kasten {
    width: 260px;
    padding: 20px;          /*» Luft innen */
    border: 3px solid #222; /*» Dicke, Art, Farbe */
    border-radius: 14px;    /*» Runde Ecken */
    margin: 0 0 16px;       /*» Außen: oben 0, links/rechts 0, unten 16 */
    background: #ffe066;
  }
</style>
<div class="kasten">Ich habe Luft um mich herum.</div>
<div class="kasten">Ich auch.</div>
```
?? Der Text klebt am Rand seines Kastens. Was fehlt?
+ padding
- margin
- border
= padding ist innen, margin ist außen.
!! Baue eine Eintrittskarte `.karte`: 320px breit, 24px Luft innen, gestrichelter Rahmen (`dashed`) mit 2px, Ecken mit 16px. Zwischen zwei Karten sind 20px Platz.
```start
<style>
  * { box-sizing: border-box; }
  body { font-family: "Trebuchet MS", sans-serif; background: #eef2e6; }

</style>
<div class="karte"><strong>Zirkus Zappel</strong><br>Reihe 3, Platz 12</div>
<div class="karte"><strong>Zirkus Zappel</strong><br>Reihe 3, Platz 13</div>
```
```loesung
<style>
  * { box-sizing: border-box; }
  body { font-family: "Trebuchet MS", sans-serif; background: #eef2e6; }
  .karte {
    width: 320px;
    padding: 24px;
    border: 2px dashed #1c3d2e;
    border-radius: 16px;
    margin-bottom: 20px;
    background: #ffffff;
  }
</style>
<div class="karte"><strong>Zirkus Zappel</strong><br>Reihe 3, Platz 12</div>
<div class="karte"><strong>Zirkus Zappel</strong><br>Reihe 3, Platz 13</div>
```
* `margin-bottom: 20px;` macht nur unten Platz.
% js $(".karte").offsetWidth === 320 | 320px breit
% stil .karte padding-left /^24px/ | 24px Luft innen
% stil .karte border-top-style /dashed/ | Gestrichelter Rahmen
% stil .karte border-top-left-radius /^16px/ | Runde Ecken
% js (() => { const [a, b] = $$(".karte").map(k => k.getBoundingClientRect()); return Math.round(b.top - a.bottom) === 20; })() | 20px Abstand zwischen den Karten
## Reagieren
`:hover` gilt, solange die Maus darüber ist, `:active` beim Drücken, `:focus-visible` wenn man mit der Tastatur dorthin springt. Mit `transition` wechselt das Aussehen weich statt sofort. `transform` verschiebt, dreht oder vergrößert, ohne die Nachbarn zu stören.
```demo
<style>
  button {
    background: #e4572e; color: white;
    border: 0; border-radius: 10px;
    padding: 14px 26px; font-size: 18px; font-weight: 700;
    cursor: pointer;
    box-shadow: 0 5px 0 #9c3318;            /*» Harter Schatten: wie ein echter Knopf */
    transition: transform .1s, box-shadow .1s; /*» Diese zwei weich ändern */
  }
  button:hover { background: #f06a43; }     /*» Maus darüber */
  button:active { transform: translateY(5px); box-shadow: 0 0 0 #9c3318; } /*» Gedrückt: nach unten */
</style>
<button>Drück mich</button>
```
?? Was macht `transition`?
+ Es macht Änderungen weich
- Es wechselt die Seite
- Es dreht das Element
= Ohne transition springt das Aussehen sofort um.
!! Gestalte den Link `.knopf` als Knopf: blauer Hintergrund `#1d4ed8`, weiße Schrift, 14px und 24px Luft innen, ohne Unterstrich. Bei `:hover` wird er 4px nach oben geschoben, weich in 0.2 Sekunden.
```start
<style>
  body { padding: 40px; font-family: sans-serif; }
  .knopf {
    display: inline-block;

  }

</style>
<a class="knopf" href="#">Mitmachen</a>
```
```loesung
<style>
  body { padding: 40px; font-family: sans-serif; }
  .knopf {
    display: inline-block;
    background: #1d4ed8;
    color: white;
    padding: 14px 24px;
    border-radius: 8px;
    text-decoration: none;
    transition: transform .2s;
  }
  .knopf:hover {
    transform: translateY(-4px);
  }
</style>
<a class="knopf" href="#">Mitmachen</a>
```
* Nach oben ist negativ: `translateY(-4px)`.
% stil .knopf background-color /rgb\(29, 78, 216\)/ | Blauer Hintergrund
% stil .knopf color /rgb\(255, 255, 255\)/ | Weiße Schrift
% stil .knopf text-decoration /none/ | Kein Unterstrich
% stil .knopf transition-duration /0?\.2s/ | Weich in 0.2 Sekunden
% code /\.knopf:hover\s*\{[^}]*translateY\(\s*-4px\s*\)/ | Bei `:hover` 4px nach oben
% js parseFloat(stil(".knopf", "padding-left")) === 24 && parseFloat(stil(".knopf", "padding-top")) === 14 | Luft innen
## Nebeneinander mit Flexbox
`display: flex` am **Eltern**element stellt die Kinder nebeneinander. `gap` ist der Abstand, `justify-content` verteilt sie in der Reihe (`space-between` schiebt sie auseinander), `align-items` richtet sie senkrecht aus. `flex: 1` an einem Kind heißt: Nimm den Platz, der übrig ist.
```demo
<style>
  body { margin: 0; font-family: sans-serif; }
  header {
    display: flex;                  /*» Kinder nebeneinander */
    justify-content: space-between; /*» Eins links, eins rechts */
    align-items: center;            /*» Auf gleicher Höhe */
    padding: 16px 24px; background: #173f35; color: #f4efe3;
  }
  nav { display: flex; gap: 20px; } /*» Auch die Links sind eine Reihe */
  nav a { color: inherit; }
</style>
<header>
  <strong>Gärtnerei Moos</strong>
  <nav><a href="#">Pflanzen</a><a href="#">Hofladen</a><a href="#">Kontakt</a></nav>
</header>
```
?? Wohin kommt `display: flex`?
+ Auf das Elternelement
- Auf jedes Kind
- Auf body, immer
= Der Behälter ordnet seine Kinder an.
!! Ordne die Leiste: Logo links, Suchfeld in der Mitte nimmt den ganzen freien Platz, Knopf rechts. Alles auf gleicher Höhe, 16px Abstand.
```start
<style>
  body { margin: 0; font-family: sans-serif; }
  .leiste { padding: 14px 20px; background: #ffd23f; }

</style>
<div class="leiste">
  <strong>Bücherwurm</strong>
  <input placeholder="Suche nach Titel">
  <button>Korb (2)</button>
</div>
```
```loesung
<style>
  body { margin: 0; font-family: sans-serif; }
  .leiste {
    padding: 14px 20px;
    background: #ffd23f;
    display: flex;
    align-items: center;
    gap: 16px;
  }
  .leiste input {
    flex: 1;
    padding: 10px;
  }
</style>
<div class="leiste">
  <strong>Bücherwurm</strong>
  <input placeholder="Suche nach Titel">
  <button>Korb (2)</button>
</div>
```
* `.leiste` bekommt `display: flex`, das Suchfeld `flex: 1`.
% stil .leiste display /flex/ | Die Leiste ist eine Flexbox
% js parseFloat(stil(".leiste", "column-gap")) === 16 | 16px Abstand
% js $(".leiste input").offsetWidth > innerWidth * .5 | Das Suchfeld nimmt den freien Platz
% js (() => { const m = $$(".leiste > *").map(e => { const r = e.getBoundingClientRect(); return r.top + r.height / 2; }); return Math.max(...m) - Math.min(...m) < 3; })() | Alles auf gleicher Höhe
## Raster mit Grid
Für Raster gibt es `display: grid`. `grid-template-columns: 1fr 1fr 1fr` macht drei gleich breite Spalten, kurz `repeat(3, 1fr)`. `fr` heißt: ein Teil vom freien Platz. Mit `grid-column: span 2` wird ein Kind zwei Spalten breit.
```demo
<style>
  .galerie {
    display: grid;
    grid-template-columns: repeat(3, 1fr); /*» Drei gleiche Spalten */
    gap: 10px;
  }
  .galerie img { width: 100%; height: 150px; object-fit: cover; border-radius: 8px; } /*» cover: füllt, ohne zu verzerren */
  .breit { grid-column: span 2; } /*» Zwei Spalten breit */
</style>
<div class="galerie">
  <img class="breit" src="foto/hafen.webp" alt="Hafen">
  <img src="foto/leuchtturm.webp" alt="Leuchtturm">
  <img src="foto/strand.webp" alt="Strand">
  <img src="foto/lager.webp" alt="Zelte">
  <img src="foto/berge.webp" alt="Berge">
</div>
```
?? Was macht `object-fit: cover`?
+ Das Bild füllt den Kasten und wird beschnitten statt verzerrt
- Es legt eine Decke darüber
- Es macht das Bild kleiner
= Ohne das wird ein Bild gestaucht, wenn Höhe und Breite nicht passen.
!! Baue eine Wochenansicht: 4 gleich breite Spalten mit 12px Abstand. `.heute` ist zwei Spalten breit und hat den Hintergrund `#ff6b35`.
```start
<style>
  body { font-family: sans-serif; }
  .tag { background: #e9ecef; padding: 20px; border-radius: 10px; }

</style>
<div class="woche">
  <div class="tag heute">Montag: Schwimmen</div>
  <div class="tag">Dienstag</div>
  <div class="tag">Mittwoch</div>
  <div class="tag">Donnerstag</div>
  <div class="tag">Freitag</div>
  <div class="tag">Samstag</div>
  <div class="tag">Sonntag</div>
</div>
```
```loesung
<style>
  body { font-family: sans-serif; }
  .tag { background: #e9ecef; padding: 20px; border-radius: 10px; }
  .woche {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 12px;
  }
  .heute {
    grid-column: span 2;
    background: #ff6b35;
  }
</style>
<div class="woche">
  <div class="tag heute">Montag: Schwimmen</div>
  <div class="tag">Dienstag</div>
  <div class="tag">Mittwoch</div>
  <div class="tag">Donnerstag</div>
  <div class="tag">Freitag</div>
  <div class="tag">Samstag</div>
  <div class="tag">Sonntag</div>
</div>
```
* `.woche` ist das Raster, `.heute` bekommt `grid-column: span 2`.
% js stil(".woche", "display") === "grid" && stil(".woche", "grid-template-columns").split(" ").length === 4 | Vier Spalten
% js $(".heute").offsetWidth > $(".tag:not(.heute)").offsetWidth * 1.9 | Heute ist doppelt so breit
% stil .heute background-color /rgb\(255, 107, 53\)/ | und orange
% js parseFloat(stil(".woche", "column-gap")) === 12 | 12px Abstand
## Übereinander
Normal stehen Elemente nacheinander. Mit `position: relative` am Eltern und `position: absolute` am Kind legst du etwas **darauf**, an eine feste Ecke (`top`, `right`, `bottom`, `left`). `inset: 0` heißt: an allen vier Seiten 0, also ganz ausfüllen. `position: sticky` bleibt beim Scrollen oben kleben.
```demo
<style>
  .bild { position: relative; width: 420px; border-radius: 14px; overflow: hidden; color: white; font-family: Georgia, serif; } /*» Bezugspunkt für die Kinder */
  .bild img { display: block; width: 100%; }
  .bild .schleier { position: absolute; inset: 0; background: linear-gradient(transparent 45%, rgb(0 0 0 / .75)); } /*» Ein Verlauf, damit man den Text lesen kann */
  .bild h2 { position: absolute; left: 20px; bottom: 12px; margin: 0; } /*» Unten links */
  .bild span { position: absolute; top: 14px; right: 14px; background: #d62828; padding: 4px 10px; border-radius: 4px; } /*» Oben rechts */
</style>
<div class="bild">
  <img src="foto/leuchtturm.webp" alt="Leuchtturm auf einem Felsen">
  <div class="schleier"></div>
  <h2>Der Turm von Morro</h2>
  <span>Neu</span>
</div>
```
?? Was braucht das Elternelement, damit `absolute` sich nach ihm richtet?
+ position: relative
- display: flex
- Eine id
= Sonst richtet sich das Kind nach der ganzen Seite.
!! Setze eine rote Zahl auf die Glocke: `.zahl` sitzt in der Ecke **oben rechts** von `.glocke`, 8px über dem Rand hinaus (negative Werte), rund, 24px hoch und mindestens 24px breit.
```start
<style>
  body { padding: 60px; font-family: sans-serif; }
  .glocke { width: 72px; height: 72px; border-radius: 18px; border: 0; background: #22223b; }
  .zahl { background: #ef233c; color: white; font-weight: 700; }

</style>
<button class="glocke" aria-label="3 neue Nachrichten">
  <svg viewBox="0 0 24 24" width="34" fill="none" stroke="white" stroke-width="2"><path d="M6 16V10a6 6 0 0 1 12 0v6l2 2H4ZM10 21h4"/></svg>
  <span class="zahl">3</span>
</button>
```
```loesung
<style>
  body { padding: 60px; font-family: sans-serif; }
  .glocke { width: 72px; height: 72px; border-radius: 18px; border: 0; background: #22223b; position: relative; }
  .zahl {
    background: #ef233c; color: white; font-weight: 700;
    position: absolute;
    top: -8px;
    right: -8px;
    min-width: 24px;
    height: 24px;
    line-height: 24px;
    border-radius: 12px;
    box-sizing: border-box;
    padding: 0 6px;
  }
</style>
<button class="glocke" aria-label="3 neue Nachrichten">
  <svg viewBox="0 0 24 24" width="34" fill="none" stroke="white" stroke-width="2"><path d="M6 16V10a6 6 0 0 1 12 0v6l2 2H4ZM10 21h4"/></svg>
  <span class="zahl">3</span>
</button>
```
* `.glocke` braucht `position: relative`, `.zahl` `position: absolute` mit `top: -8px; right: -8px;`.
% stil .glocke position /relative/ | Die Glocke ist der Bezugspunkt
% js (() => { const g = $(".glocke").getBoundingClientRect(), z = $(".zahl").getBoundingClientRect(); return Math.abs(g.top - z.top - 8) < 1.5 && Math.abs(z.right - g.right - 8) < 1.5; })() | Die Zahl ragt oben rechts 8px heraus
% js $(".zahl").offsetHeight === 24 && $(".zahl").offsetWidth >= 24 | Sie ist mindestens 24 mal 24
% js parseFloat(stil(".zahl", "border-top-left-radius")) >= 12 | und rund
### Preiskarten
!! Ein Stück einer echten Website: die Preise eines Kletterparks. Drei Karten nebeneinander, die mittlere sticht heraus.
~ Drei `.karte` in einem Raster, gleich breit, mit Abstand
~ Jede Karte hat Titel, großen Preis (`.preis`, mindestens 36px), eine Liste und einen Knopf
~ Die mittlere hat zusätzlich die Klasse `beliebt`: andere Hintergrundfarbe und ein Schild „Beliebt“, das oben aus der Karte ragt
~ Die Knöpfe sitzen in allen Karten auf gleicher Höhe
~ Karten heben sich beim Darüberfahren weich an
```start
<style>
  * { box-sizing: border-box; margin: 0; }
  body { padding: 48px 32px; font-family: "Trebuchet MS", sans-serif; }

</style>
<section class="preise">

</section>
```
```loesung
<style>
  * { box-sizing: border-box; margin: 0; }
  body { padding: 48px 32px; font-family: "Trebuchet MS", sans-serif; background: #f3efe4; color: #1f2a24; }
  h1 { font-family: Georgia, serif; font-size: 40px; margin-bottom: 40px; }
  .preise {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 22px;
  }
  .karte {
    position: relative;
    display: flex;
    flex-direction: column;
    background: #ffffff;
    border: 2px solid #1f2a24;
    border-radius: 6px;
    padding: 28px 24px 24px;
    transition: transform .2s, box-shadow .2s;
  }
  .karte:hover { transform: translateY(-6px); box-shadow: 6px 8px 0 #1f2a24; }
  .karte h2 { font-size: 20px; }
  .preis { font-family: Georgia, serif; font-size: 54px; font-weight: 700; margin: 8px 0 14px; }
  .preis small { font-size: 16px; font-weight: 400; }
  .karte ul { padding-left: 20px; line-height: 1.9; margin-bottom: 22px; }
  .karte button {
    margin-top: auto;
    border: 2px solid #1f2a24;
    background: transparent;
    padding: 12px;
    font: inherit;
    font-weight: 700;
    cursor: pointer;
  }
  .beliebt { background: #f2b33d; }
  .beliebt button { background: #1f2a24; color: #ffffff; }
  .schild {
    position: absolute;
    top: -17px;
    left: 20px;
    background: #c8452c;
    color: white;
    padding: 6px 14px;
    font-weight: 700;
    transform: rotate(-3deg);
  }
</style>
<h1>Kletterpark Wipfel</h1>
<section class="preise">
  <article class="karte">
    <h2>Schnuppern</h2>
    <p class="preis">9 € <small>1 Stunde</small></p>
    <ul><li>Zwei Strecken</li><li>Helm und Gurt</li></ul>
    <button>Buchen</button>
  </article>
  <article class="karte beliebt">
    <span class="schild">Beliebt</span>
    <h2>Halber Tag</h2>
    <p class="preis">19 € <small>4 Stunden</small></p>
    <ul><li>Alle Strecken</li><li>Helm und Gurt</li><li>Seilbahn über den See</li></ul>
    <button>Buchen</button>
  </article>
  <article class="karte">
    <h2>Gruppe</h2>
    <p class="preis">15 € <small>pro Kopf</small></p>
    <ul><li>Ab 8 Personen</li><li>Eigener Trainer</li></ul>
    <button>Anfragen</button>
  </article>
</section>
```
* Damit alle Knöpfe unten sitzen: Karte als Flexbox mit `flex-direction: column`, der Knopf bekommt `margin-top: auto`.
* Das Schild: Karte `position: relative`, Schild `position: absolute; top: -17px`.
% anzahl .karte =3 | Drei Karten
% js (() => { const k = $$(".karte").map(k => k.getBoundingClientRect()); return k[1].left > k[0].right + 5 && k[2].left > k[1].right + 5 && Math.abs(k[0].width - k[2].width) < 2; })() | Sie stehen nebeneinander, gleich breit und mit Abstand
% js $$(".karte .preis").length === 3 && parseFloat(stil(".preis", "font-size")) >= 36 | Große Preise
% js $$(".karte").every(k => k.querySelector("ul li") && k.querySelector("button, a")) | Jede hat Liste und Knopf
% js getComputedStyle($$(".karte")[1]).backgroundColor !== getComputedStyle($$(".karte")[0]).backgroundColor && $$(".karte")[1].classList.contains("beliebt") | Die mittlere hat eine andere Farbe
% js (() => { const k = $(".beliebt").getBoundingClientRect(); return [...$(".beliebt").querySelectorAll("*")].some(e => e.getBoundingClientRect().top < k.top - 4 && /beliebt/i.test(e.textContent)); })() | Das Schild ragt oben heraus
% js (() => { const y = $$(".karte button, .karte a").map(b => Math.round(b.getBoundingClientRect().bottom)); return Math.max(...y) - Math.min(...y) < 3; })() | Alle Knöpfe auf gleicher Höhe
% code /\.karte[^{]*:hover/ | Karten reagieren auf die Maus

# Für jeden Bildschirm
Dieselbe Seite auf dem Handy, dem Tablet und dem Fernseher. Dazu Bewegung und ein dunkles Thema.
## Variablen
Eine Farbe an 20 Stellen ändern nervt. In CSS legst du Werte in **Variablen**: `--akzent: #e63946;` in `:root` (der ganzen Seite). Benutzt werden sie mit `var(--akzent)`. Überschreibst du sie weiter innen, gilt dort der neue Wert.
```demo
<style>
  :root { --papier: #fffaf0; --tinte: #22333b; --akzent: #e07a5f; --rund: 12px; } /*» Alles an einem Ort */
  body { background: var(--papier); color: var(--tinte); font-family: Georgia, serif; }
  button { background: var(--akzent); color: var(--papier); border: 0; padding: 12px 20px; border-radius: var(--rund); font-size: 17px; }
  .nacht { --papier: #1b2a30; --tinte: #f1e9da; background: var(--papier); color: var(--tinte); padding: 20px; border-radius: var(--rund); } /*» Innen gelten neue Werte */
</style>
<h1>Teehaus</h1>
<button>Reservieren</button>
<div class="nacht"><h2>Abendkarte</h2><button>Ansehen</button></div>
```
?? Was bringt eine Variable für die Akzentfarbe?
+ Du änderst sie an einer Stelle, und die ganze Seite folgt
- Die Seite lädt schneller
- Farben werden kräftiger
= So bleibt auch alles einheitlich.
!! Ersetze die festen Farben durch die Variablen `--grund`, `--schrift` und `--akzent`. Die Seite soll danach genauso aussehen.
```start
<style>
  body { background: #0b3954; color: #fefffe; font-family: sans-serif; }
  h1 { color: #ff6663; }
  a { color: #ff6663; }
  hr { border: 0; height: 3px; background: #ff6663; }
</style>
<h1>Tauchschule Tief</h1>
<hr>
<p>Der erste Kurs ist <a href="#">kostenlos</a>.</p>
```
```loesung
<style>
  :root {
    --grund: #0b3954;
    --schrift: #fefffe;
    --akzent: #ff6663;
  }
  body { background: var(--grund); color: var(--schrift); font-family: sans-serif; }
  h1 { color: var(--akzent); }
  a { color: var(--akzent); }
  hr { border: 0; height: 3px; background: var(--akzent); }
</style>
<h1>Tauchschule Tief</h1>
<hr>
<p>Der erste Kurs ist <a href="#">kostenlos</a>.</p>
```
* Variablen beginnen mit zwei Strichen und stehen in `:root { ... }`.
% stil h1 color /rgb\(255, 102, 99\)/ | Die Überschrift hat noch dieselbe Farbe
% stil body background-color /rgb\(11, 57, 84\)/ | Der Grund auch
% js (document.documentElement.style.setProperty("--akzent", "rgb(1, 2, 3)"), stil("h1", "color") === "rgb(1, 2, 3)" && stil("a", "color") === "rgb(1, 2, 3)" && stil("hr", "background-color") === "rgb(1, 2, 3)") | Ändert man `--akzent`, ändert sich alles mit
## Mitwachsende Größen
Feste Pixel passen nicht auf jeden Bildschirm. Es gibt Einheiten, die mitwachsen: `%` vom Elternelement, `vw` und `vh` sind Hundertstel vom Fenster, `rem` ist die Grundschrift. `clamp(klein, wunsch, gross)` hält einen Wert in Grenzen: So ist eine Überschrift auf dem Handy nicht riesig und am PC nicht winzig.
```demo
<style>
  body { margin: 0; font-family: "Arial Black", sans-serif; }
  .held { min-height: 70vh; padding: 5vw; background: #f7b801; display: flex; align-items: flex-end; } /*» 70% der Fensterhöhe */
  h1 { font-size: clamp(2rem, 9vw, 7rem); line-height: .95; margin: 0; } /*» mindestens 2rem, höchstens 7rem */
  .text { width: min(90%, 600px); margin: 30px auto; font-family: sans-serif; } /*» Höchstens 600px, sonst 90% */
</style>
<div class="held"><h1>Sommer<br>auf Rädern</h1></div>
<p class="text">Zieh das Fenster schmal und breit. Alles wächst mit.</p>
```
?? Was macht `clamp(16px, 4vw, 40px)`?
+ 4% der Fensterbreite, aber nie unter 16 und nie über 40 Pixel
- Immer 40 Pixel
- Den Durchschnitt aus allen drei
= Die Mitte ist der Wunsch, die anderen sind die Grenzen.
!! Mach die Seite flüssig: `h1` mit `clamp` zwischen 28px und 72px (Wunsch 8vw), der `.inhalt` ist höchstens 640px breit, sonst 92% vom Fenster, und mittig.
```start
<style>
  body { margin: 0; font-family: sans-serif; }
  h1 { font-size: 72px; }
  .inhalt { width: 640px; }
</style>
<div class="inhalt">
  <h1>Bandprobe</h1>
  <p>Wir suchen jemanden am Schlagzeug. Du musst nicht gut sein, nur laut.</p>
</div>
```
```loesung
<style>
  body { margin: 0; font-family: sans-serif; }
  h1 { font-size: clamp(28px, 8vw, 72px); }
  .inhalt { width: min(92%, 640px); margin: 0 auto; }
</style>
<div class="inhalt">
  <h1>Bandprobe</h1>
  <p>Wir suchen jemanden am Schlagzeug. Du musst nicht gut sein, nur laut.</p>
</div>
```
* Mittig: `margin: 0 auto;`
* `width: min(92%, 640px)` nimmt immer das Kleinere.
% js Math.abs(parseFloat(stil("h1", "font-size")) - Math.min(72, Math.max(28, innerWidth * .08))) < 1.5 | Die Überschrift wächst mit
% code /clamp\(\s*28px/ | Mindestens 28px, mit `clamp`
% js $(".inhalt").offsetWidth <= 640 | Höchstens 640px breit
% js (() => { const r = $(".inhalt").getBoundingClientRect(), b = document.documentElement.clientWidth; return Math.abs(r.left - (b - r.right)) < 2; })() | Mittig
% js (async () => { document.body.style.width = "360px"; await warte(30); const w = $(".inhalt").offsetWidth; document.body.style.width = ""; return w <= 340; })() | Passt auch auf ein schmales Handy
## Umbauen auf dem Handy
Mit `@media (min-width: 700px)` gelten Regeln nur ab einer bestimmten Breite. Fang mit dem Handy an und ergänze dann für Großes. Raster können es sogar allein: `repeat(auto-fit, minmax(220px, 1fr))` macht so viele Spalten, wie passen.
```demo
<meta name="viewport" content="width=device-width, initial-scale=1"> <!--» Ohne das zeigt das Handy die Seite winzig -->
<style>
  body { font-family: sans-serif; margin: 20px; }
  .seite { display: grid; gap: 16px; }            /*» Handy: alles untereinander */
  @media (min-width: 700px) {
    .seite { grid-template-columns: 240px 1fr; }  /*» Ab 700px: Seitenleiste links */
  }
  .fotos { display: grid; gap: 10px; grid-template-columns: repeat(auto-fit, minmax(180px, 1fr)); } /*» So viele, wie passen */
  .fotos img { width: 100%; }
  aside { background: #d8f3dc; padding: 16px; }
</style>
<div class="seite">
  <aside>Filter: Meer, Berge, Stadt</aside>
  <div class="fotos">
    <img src="foto/strand.webp" alt="Strand"><img src="foto/berge.webp" alt="Berge">
    <img src="foto/hafen.webp" alt="Hafen"><img src="foto/lager.webp" alt="Zeltlager">
  </div>
</div>
```
?? Ab wann gelten Regeln in `@media (min-width: 700px)`?
+ Wenn das Fenster mindestens 700px breit ist
- Wenn es schmaler als 700px ist
- Nur auf dem Handy
= min-width heißt: mindestens so breit.
!! Auf dem Handy stehen die drei Kästen untereinander. Ab 600px stehen sie nebeneinander, und `.gross` ist doppelt so breit wie die anderen. Schreibe es mit `@media`.
```start
<style>
  body { font-family: sans-serif; margin: 16px; }
  .box { background: #bde0fe; padding: 24px; border-radius: 10px; }
  .reihe { display: grid; gap: 14px; }

</style>
<div class="reihe">
  <div class="box gross">Nachricht des Tages</div>
  <div class="box">Wetter</div>
  <div class="box">Sport</div>
</div>
```
```loesung
<style>
  body { font-family: sans-serif; margin: 16px; }
  .box { background: #bde0fe; padding: 24px; border-radius: 10px; }
  .reihe { display: grid; gap: 14px; }
  @media (min-width: 600px) {
    .reihe { grid-template-columns: 2fr 1fr 1fr; }
  }
</style>
<div class="reihe">
  <div class="box gross">Nachricht des Tages</div>
  <div class="box">Wetter</div>
  <div class="box">Sport</div>
</div>
```
* `2fr 1fr 1fr`: Die erste Spalte bekommt zwei Teile.
% js innerWidth < 600 || (() => { const b = $$(".box").map(x => x.getBoundingClientRect()); return Math.abs(b[0].top - b[2].top) < 2 && b[1].left > b[0].right; })() | Auf breiten Bildschirmen nebeneinander
% js innerWidth < 600 || Math.abs($(".gross").offsetWidth - 2 * $$(".box")[1].offsetWidth) < 20 | `.gross` ist doppelt so breit
% js [...document.styleSheets].some(s => [...s.cssRules].some(r => r.media && /min-width:\s*600px/.test(r.conditionText || r.media.mediaText))) | Erst ab 600px
% js [...document.styleSheets].every(s => [...s.cssRules].every(r => !(r.selectorText === ".reihe" && /\d+fr.*\d+fr/.test(r.style.gridTemplateColumns)))) | Auf dem Handy bleibt es untereinander
## Bewegung
`@keyframes` beschreibt eine Bewegung in Schritten: von 0% bis 100%. `animation` startet sie: Name, Dauer, Verlauf, wie oft (`infinite` ist endlos). Bewege nur `transform` und `opacity`, das läuft flüssig. Und wer Bewegung nicht verträgt, stellt das in seinem Gerät ein. Darauf hört `prefers-reduced-motion`.
```demo
<style>
  body { background: #0d1b2a; height: 90vh; display: grid; place-items: center; } /*» Genau in die Mitte */
  .ufo { width: 160px; animation: schweben 3s ease-in-out infinite alternate; } /*» alternate: hin und zurück */
  @keyframes schweben {
    from { transform: translateY(-18px) rotate(-4deg); }
    to   { transform: translateY(18px) rotate(4deg); }
  }
  .strahl { transform-origin: top; animation: leuchten 1.2s steps(2) infinite; }
  @keyframes leuchten { 0%, 100% { opacity: .5; } 50% { opacity: .15; } }
  @media (prefers-reduced-motion: reduce) { * { animation: none !important; } } /*» Rücksicht nehmen */
</style>
<svg class="ufo" viewBox="0 0 160 170">
  <path class="strahl" d="M55 60 20 170h120L105 60Z" fill="#ffe66d"/>
  <ellipse cx="80" cy="38" rx="32" ry="28" fill="#9bf6ff"/>
  <ellipse cx="80" cy="54" rx="74" ry="20" fill="#adb5bd"/>
  <circle cx="40" cy="55" r="5" fill="#ef476f"/><circle cx="80" cy="60" r="5" fill="#ef476f"/><circle cx="120" cy="55" r="5" fill="#ef476f"/>
</svg>
```
?? Was bedeutet `infinite`?
+ Die Bewegung läuft endlos
- Sie ist unendlich langsam
- Sie läuft einmal
= Ohne das läuft sie genau einmal.
!! Baue einen Ladekreis `.lader`: 64px groß, rund, 8px Rahmen in `#dddddd`, oben in `#e63946`. Er dreht sich endlos, eine Runde pro Sekunde, gleichmäßig (`linear`).
```start
<style>
  body { height: 90vh; display: grid; place-items: center; }

</style>
<div class="lader"></div>
```
```loesung
<style>
  body { height: 90vh; display: grid; place-items: center; }
  .lader {
    width: 64px;
    height: 64px;
    box-sizing: border-box;
    border: 8px solid #dddddd;
    border-top-color: #e63946;
    border-radius: 50%;
    animation: drehen 1s linear infinite;
  }
  @keyframes drehen {
    to { transform: rotate(360deg); }
  }
</style>
<div class="lader"></div>
```
* Rund wird ein Quadrat mit `border-radius: 50%`.
* `to { transform: rotate(360deg); }` reicht, der Anfang ist von selbst 0.
% js $(".lader").offsetWidth === $(".lader").offsetHeight && $(".lader").offsetWidth >= 64 && $(".lader").offsetWidth <= 80 | Ein Quadrat von 64px
% stil .lader border-top-color /rgb\(230, 57, 70\)/ | Oben rot
% js stil(".lader", "animation-iteration-count") === "infinite" && stil(".lader", "animation-duration") === "1s" && stil(".lader", "animation-timing-function") === "linear" | Endlos, 1 Sekunde, gleichmäßig
% js (async () => { const a = stil(".lader", "transform"); await warte(180); return stil(".lader", "transform") !== a; })() | Er dreht sich wirklich
## Zeichnen mit SVG
SVG sind Bilder aus Code: `rect`, `circle`, `line`, `path`. Sie bleiben in jeder Größe scharf, und CSS kann sie färben. `viewBox="0 0 100 100"` ist das Zeichenpapier: Links oben ist 0,0, rechts unten 100,100. Bei `path` heißt `M` „setz den Stift hier an“, `L` „Linie nach“, `Q` „Bogen nach“, `Z` „schließen“.
```demo
<style> svg { width: 260px; } .sonne { fill: #ffb703; transition: r .3s; } svg:hover .sonne { r: 16px; } </style>
<svg viewBox="0 0 100 100"> <!--» Papier: 100 mal 100 -->
  <rect width="100" height="100" rx="12" fill="#8ecae6"/> <!--» Himmel mit runden Ecken -->
  <circle class="sonne" cx="74" cy="26" r="11"/> <!--» Mitte und Radius -->
  <path d="M0 74 L30 38 L52 66 L70 48 L100 78 L100 88 Q100 100 88 100 L12 100 Q0 100 0 88 Z" fill="#023047"/> <!--» Berge -->
  <path d="M30 38 L22 48 L29 46 L33 50 L37 47 Z" fill="white"/> <!--» Schnee -->
</svg>
```
?? Was passiert mit einem SVG, wenn man es sehr groß macht?
+ Es bleibt scharf
- Es wird pixelig
- Es verschwindet
= Es wird aus Formen neu gezeichnet, nicht aus Pixeln.
!! Zeichne ein eigenes Zeichen für eine App: `viewBox="0 0 100 100"`, ein Hintergrund mit runden Ecken und mindestens drei weitere Formen, davon ein `path`.
```start
<style> svg { width: 240px; } </style>
<svg viewBox="0 0 100 100">

</svg>
```
```loesung
<style> svg { width: 240px; } </style>
<svg viewBox="0 0 100 100">
  <rect width="100" height="100" rx="22" fill="#2a9d8f"/>
  <path d="M50 18 Q80 46 74 66 Q68 84 50 84 Q32 84 26 66 Q20 46 50 18 Z" fill="#e9f5db"/>
  <path d="M50 34 L50 84 M50 56 L38 46 M50 66 L62 56" stroke="#264653" stroke-width="4" fill="none" stroke-linecap="round"/>
  <circle cx="74" cy="26" r="7" fill="#f4a261"/>
</svg>
```
* Der Hintergrund: `<rect width="100" height="100" rx="22" fill="..."/>`
* Ein Dreieck: `<path d="M50 20 L80 75 L20 75 Z"/>`
% js $("svg").getAttribute("viewBox") === "0 0 100 100" | Das Papier ist 100 mal 100
% js +$("svg rect")?.getAttribute("rx") > 5 | Hintergrund mit runden Ecken
% js $$("svg rect, svg circle, svg ellipse, svg path, svg polygon, svg line").length >= 4 | Mindestens vier Formen
% el svg path[d] | Ein Pfad ist dabei
### Startseite Insel Morro | gross
!! Deine erste große Seite: die Startseite für eine Insel. Sie muss auf dem Handy und am PC gut aussehen. Alles nur mit HTML und CSS.
~ Kopf mit Name und Navigation, der beim Scrollen oben bleibt
~ Ein großes Bild über die ganze Breite, Überschrift und Knopf liegen darauf und sind gut lesbar
~ Farben und Schriften in Variablen
~ Vier Ausflugsziele mit Bild, Titel und Text in einem Raster, das sich an die Breite anpasst
~ Ein Abschnitt, in dem Text und Bild nebeneinander stehen, auf dem Handy untereinander
~ Fähr-Fahrplan als Tabelle und ein Fuß
```start
<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Insel Morro</title>
  <style>
    :root { }
    * { box-sizing: border-box; margin: 0; }

  </style>
</head>
<body>

</body>
</html>
```
```loesung
<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Insel Morro</title>
  <style>
    :root { --papier: #fbf7ec; --tinte: #17324a; --rot: #d1432f; --sand: #efe2c0; --titel: Georgia, "Times New Roman", serif; }
    * { box-sizing: border-box; margin: 0; }
    html { scroll-behavior: smooth; }
    body { background: var(--papier); color: var(--tinte); font: 17px/1.6 "Trebuchet MS", sans-serif; }
    a { color: inherit; }
    header {
      position: sticky; top: 0; z-index: 5;
      display: flex; justify-content: space-between; align-items: center; gap: 20px;
      padding: 12px clamp(16px, 5vw, 60px);
      background: var(--papier); border-bottom: 3px solid var(--tinte);
    }
    .name { font: 700 24px var(--titel); text-decoration: none; }
    nav { display: flex; gap: clamp(12px, 3vw, 28px); }
    nav a { text-decoration: none; font-weight: 700; }
    nav a:hover { color: var(--rot); }

    .held { position: relative; height: min(76vh, 620px); }
    .held img { width: 100%; height: 100%; object-fit: cover; display: block; }
    .held::after { content: ""; position: absolute; inset: 0; background: linear-gradient(transparent 35%, rgb(10 25 40 / .75)); }
    .held div { position: absolute; z-index: 1; left: clamp(16px, 5vw, 60px); bottom: 36px; color: white; }
    h1 { font: 700 clamp(38px, 8vw, 92px)/.95 var(--titel); margin-bottom: 18px; }
    .knopf { display: inline-block; background: var(--rot); color: white; padding: 13px 24px; font-weight: 700; text-decoration: none; transition: transform .15s; }
    .knopf:hover { transform: translateY(-3px); }

    main { padding: 0 clamp(16px, 5vw, 60px); }
    section { padding: 64px 0 0; }
    h2 { font: 700 clamp(28px, 4vw, 42px)/1.1 var(--titel); margin-bottom: 24px; }
    .orte { display: grid; gap: 22px; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); }
    .ort img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; display: block; }
    .ort h3 { font: 700 22px var(--titel); margin: 12px 0 2px; }

    .paar { display: grid; gap: 28px; align-items: center; background: var(--sand); padding: 28px; margin-top: 64px; }
    .paar img { width: 100%; display: block; }
    @media (min-width: 760px) { .paar { grid-template-columns: 1.2fr 1fr; padding: 0; } .paar div { padding: 28px 36px 28px 8px; } }

    table { width: 100%; max-width: 560px; border-collapse: collapse; }
    th, td { text-align: left; padding: 10px 0; border-bottom: 1px solid rgb(23 50 74 / .25); }
    footer { margin-top: 72px; padding: 30px clamp(16px, 5vw, 60px); background: var(--tinte); color: var(--papier); }
  </style>
</head>
<body>
  <header>
    <a class="name" href="#oben">Morro</a>
    <nav><a href="#orte">Orte</a><a href="#nacht">Übernachten</a><a href="#faehre">Fähre</a></nav>
  </header>
  <div class="held" id="oben">
    <img src="foto/strand.webp" alt="Strand mit Palmen und Sonnenschirmen">
    <div>
      <h1>Morro.<br>Endlich Insel.</h1>
      <a class="knopf" href="#faehre">Fähre ansehen</a>
    </div>
  </div>
  <main>
    <section id="orte">
      <h2>Vier Ziele für vier Tage</h2>
      <div class="orte">
        <article class="ort"><img src="foto/hafen.webp" alt="Boote vor bunten Häusern"><h3>Der Hafen</h3><p>Frischer Fisch, bunte Häuser, abends Musik.</p></article>
        <article class="ort"><img src="foto/leuchtturm.webp" alt="Rot-weißer Leuchtturm"><h3>Der Leuchtturm</h3><p>198 Stufen bis zur besten Aussicht.</p></article>
        <article class="ort"><img src="foto/berge.webp" alt="Hütte vor Bergen"><h3>Der Pass</h3><p>Drei Stunden hinauf, dann gibt es Suppe.</p></article>
        <article class="ort"><img src="foto/strand.webp" alt="Palmen am Strand"><h3>Der Südstrand</h3><p>Flaches Wasser, Schirme für alle.</p></article>
      </div>
    </section>
    <section class="paar" id="nacht">
      <img src="foto/lager.webp" alt="Zwei Zelte am Lagerfeuer">
      <div>
        <h2>Schlafen unter Sternen</h2>
        <p>Der Zeltplatz im Kiefernwald hat 30 Plätze, eine Feuerstelle und kein WLAN. Das ist Absicht.</p>
      </div>
    </section>
    <section id="faehre">
      <h2>Die Fähre</h2>
      <table>
        <thead><tr><th>Ab Festland</th><th>An Morro</th><th>Tage</th></tr></thead>
        <tbody>
          <tr><td>08:15</td><td>09:40</td><td>täglich</td></tr>
          <tr><td>12:30</td><td>13:55</td><td>täglich</td></tr>
          <tr><td>18:00</td><td>19:25</td><td>Freitag bis Sonntag</td></tr>
        </tbody>
      </table>
    </section>
  </main>
  <footer><p>Inselbüro Morro, Hafenstraße 1</p></footer>
</body>
</html>
```
* Baue erst das HTML komplett fertig. Dann gestaltest du von oben nach unten.
* Text auf Bildern wird lesbar, wenn dazwischen ein dunkler Verlauf liegt: `::after` mit `inset: 0`.
* Das Raster passt sich mit `repeat(auto-fit, minmax(230px, 1fr))` von selbst an.
% stil header position /sticky|fixed/ | Der Kopf bleibt oben
% js $$("nav a").length >= 3 && $$("nav a").every(a => document.getElementById(a.getAttribute("href").slice(1))) | Die Navigation springt zu echten Abschnitten
% js $$("img").length >= 5 && $$("img").every(b => b.alt && b.naturalWidth > 0) | Mindestens fünf Bilder, alle beschrieben
% js $$("img").some(b => b.getBoundingClientRect().width > innerWidth * .95) | Ein Bild über die ganze Breite
% js (() => { const h = $("h1").getBoundingClientRect(); return $$("img").some(b => { const r = b.getBoundingClientRect(); return h.top > r.top && h.bottom < r.bottom && r.width > innerWidth * .95; }); })() | Die Überschrift liegt auf dem Bild
% code /:root\s*\{[^}]*--[\w-]+\s*:/ | Farben in Variablen
% code /auto-fit|auto-fill|@media/ | Das Raster passt sich an
% js document.documentElement.scrollWidth <= innerWidth + 1 | Nichts ragt seitlich heraus
% js (async () => { document.body.style.width = "360px"; document.body.style.overflowX = "clip"; await warte(50); const ok = $$("h1, h2, h3, table").every(e => e.getBoundingClientRect().right <= 364); document.body.style.width = ""; return ok; })() | Überschriften und Tabelle passen auch aufs Handy
% anzahl table tbody tr >=2 | Der Fahrplan
% el footer | Der Fuß
