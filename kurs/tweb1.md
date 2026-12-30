# HTML: Texte und Struktur
Die Tags, aus denen jede Seite besteht.
## Tags und Elemente
Ein **Tag** steht in spitzen Klammern. Die meisten kommen als Paar: `<p>` macht auf, `</p>` macht zu. Alles zusammen mit dem Inhalt heißt **Element**. Einige haben keinen Inhalt und kein Ende, zum Beispiel `<br>` (neue Zeile) und `<hr>` (Trennlinie).
```demo
<p>Das ist ein Absatz.</p> <!--» Auf, Inhalt, zu -->
<p>Erste Zeile<br>zweite Zeile</p>
<hr> <!--» Kein Ende nötig -->
<p>Nach der Linie.</p>
```
?? Was fehlt bei `<p>Hallo`?
+ `</p>`
- `<p>`
- `<br>`
= Der Absatz wird nicht geschlossen.
!! Schreibe zwei Absätze und dazwischen eine Trennlinie.
```loesung
<p>Oben</p>
<hr>
<p>Unten</p>
```
% anzahl p =2 | Zwei Absätze
% el p + hr + p | Die Linie steht dazwischen
## Verschachteln
Elemente stecken ineinander wie Kisten. Was zuletzt aufging, muss **zuerst** wieder zu. Eingerückt siehst du sofort, was worin steckt.
```demo
<div> <!--» Ein neutraler Kasten -->
  <p>Ein <strong>wichtiges <em>und schräges</em></strong> Wort.</p>
</div>
```
?? Was ist richtig verschachtelt?
+ `<p><b>Hi</b></p>`
- `<p><b>Hi</p></b>`
- `<p><b>Hi</p>`
= b ging zuletzt auf, also schließt es zuerst.
!! Baue ein `div` mit einem Absatz darin, in dem ein Wort in `strong` steht.
```loesung
<div>
  <p>Das ist <strong>wichtig</strong>.</p>
</div>
```
% el div > p > strong | strong steckt im p, p im div
## Attribute
Attribute geben einem Tag Extras mit: `name="wert"`, immer im öffnenden Tag. `title` zeigt einen Text beim Drüberfahren, `id` ist ein einmaliger Name, `class` eine Gruppe, `lang` die Sprache.
```demo
<p id="start" title="Ich bin ein Hinweis">Fahr mit der Maus über mich.</p>
<p class="info wichtig">Ich habe zwei Klassen.</p> <!--» Mit Leerzeichen getrennt -->
```
?? Wie oft darf dieselbe `id` auf einer Seite vorkommen?
+ Einmal
- Beliebig oft
- Zweimal
= Für mehrere Elemente gibt es class.
!! Schreibe einen Absatz mit der id `hinweis`, der Klasse `gelb` und einem title.
```loesung
<p id="hinweis" class="gelb" title="Mehr dazu">Achtung</p>
```
% el p#hinweis.gelb[title] | id, Klasse und title sind gesetzt
## Überschriften richtig ordnen
`h1` bis `h6` sind Überschriften in Stufen. `h1` gibt es **einmal**, darunter `h2`, darin `h3`. Überspring keine Stufe nur wegen der Größe, denn Suchmaschinen und Vorleseprogramme lesen daraus das Inhaltsverzeichnis.
```demo
<h1>Kochbuch</h1>
<h2>Suppen</h2>
<h3>Tomatensuppe</h3> <!--» Gehört zu Suppen -->
<h2>Kuchen</h2>
```
?? Du willst eine kleinere Hauptüberschrift. Was tust du?
+ h1 nehmen und mit CSS verkleinern
- h4 nehmen
- Fett schreiben
= Die Stufe sagt, was es bedeutet, nicht wie groß es ist.
!! Baue das Gerüst: Hauptüberschrift `Tiere`, darunter `Hunde` mit der Unterüberschrift `Dackel`, danach `Katzen`.
```loesung
<h1>Tiere</h1>
<h2>Hunde</h2>
<h3>Dackel</h3>
<h2>Katzen</h2>
```
% js [...document.querySelectorAll("h1,h2,h3")].map(x => x.tagName + x.textContent.trim()).join() === "H1Tiere,H2Hunde,H3Dackel,H2Katzen" | Stufen und Reihenfolge stimmen
## Texte auszeichnen
`strong` ist wichtig, `em` betont, `mark` markiert wie ein Textmarker, `small` ist Kleingedrucktes, `del` und `ins` zeigen gelöscht und neu, `sub` und `sup` stellen tief und hoch.
```demo
<p><mark>Markiert</mark>, <del>19 Euro</del> <ins>9 Euro</ins></p>
<p>H<sub>2</sub>O und 10 m<sup>2</sup></p> <!--» Tief und hoch -->
<p><small>Angebot nur heute.</small></p>
```
?? Womit schreibst du die 2 in H₂O?
+ sub
- sup
- small
= sub wie Submarine: unter der Linie.
!! Schreibe `E = mc²` mit einem Tag für die hochgestellte 2 und markiere die ganze Formel mit `mark`.
```loesung
<p><mark>E = mc<sup>2</sup></mark></p>
```
% el mark sup | Die 2 steht hoch, in der Markierung
% js document.body.textContent.replace(/\s/g, "").includes("E=mc2") | Die Formel ist vollständig
## Sonderzeichen
`<` und `>` gehören zu Tags. Willst du sie **zeigen**, schreibst du `&lt;` und `&gt;`. `&amp;` ist das Und-Zeichen, `&nbsp;` ein Leerzeichen, an dem nicht umgebrochen wird, `&copy;` ist ©.
```demo
<p>Ein Absatz beginnt mit &lt;p&gt;.</p>
<p>Tom &amp; Jerry, &copy; 2026</p>
<p>100&nbsp;km bleibt zusammen.</p>
```
?? Wie zeigst du `<b>` als Text?
+ `&lt;b&gt;`
- `<b>`
- `"<b>"`
= lt heißt less than, also kleiner als.
!! Zeige im Absatz den Text `5 < 7 & 7 > 5` mit den richtigen Zeichen.
```loesung
<p>5 &lt; 7 &amp; 7 &gt; 5</p>
```
% js $("p").textContent.trim() === "5 < 7 & 7 > 5" | Der Text stimmt genau
% code /&lt;/ | Benutze &lt;
## Code und Zitate
`code` ist für Code, `pre` behält Leerzeichen und Zeilenumbrüche, `kbd` zeigt Tasten, `blockquote` ist ein Zitat, `q` ein kurzes im Text.
```demo
<pre><code>for i in range(3):
    print(i)</code></pre> <!--» Einrückung bleibt -->
<p>Speichern mit <kbd>Strg</kbd> + <kbd>S</kbd></p>
<blockquote>Übung macht den Meister.</blockquote>
```
?? Warum braucht Code `pre`?
+ Sonst fallen Zeilenumbrüche und Einrückungen weg
- Damit er läuft
- Damit er bunt wird
= HTML macht aus vielen Leerzeichen sonst eines.
!! Zeige in `pre` die zwei Zeilen `if x > 3:` und eingerückt `    print("groß")`.
```loesung
<pre><code>if x &gt; 3:
    print("groß")</code></pre>
```
% js /if x > 3:\n\s+print/.test($("pre").textContent) | Beide Zeilen, eingerückt
## Drei Arten Listen
`ul` hat Punkte, `ol` Nummern (mit `start` und `reversed`), `dl` ist eine Liste aus Begriff `dt` und Erklärung `dd`. Listen dürfen ineinander stecken, die innere gehört **in** ein `li`.
```demo
<ol start="3">
  <li>Dritter</li>
  <li>Vierter
    <ul><li>mit Unterpunkt</li></ul> <!--» In das li hinein -->
  </li>
</ol>
<dl><dt>HTML</dt><dd>Aufbau der Seite</dd></dl>
```
?? Was gehört direkt in ein `ul`?
+ Nur `li`
- Beliebiger Text
- `p`
= Alles andere steckt in den li.
!! Baue eine Liste mit `Obst` und darin einer zweiten Liste mit `Apfel` und `Birne`.
```loesung
<ul>
  <li>Obst
    <ul>
      <li>Apfel</li>
      <li>Birne</li>
    </ul>
  </li>
</ul>
```
% anzahl ul li ul li =2 | Zwei Unterpunkte im Punkt Obst
## Links genau
`href` ist das Ziel. `https://...` führt auf eine andere Seite, `seite.html` auf eine eigene, `#kontakt` zu einer Stelle mit der id kontakt, `mailto:` öffnet das Mailprogramm. `target="_blank"` öffnet einen neuen Tab.
```demo
<nav><a href="#unten">Nach unten</a> | <a href="mailto:info@beispiel.de">Mail</a></nav>
<p style="height: 60vh">Viel Platz</p>
<h2 id="unten">Hier unten</h2> <!--» Das Ziel -->
```
?? Wohin führt `href="#preise"`?
+ Zum Element mit der id preise auf dieser Seite
- Zu preise.html
- Zu einer Klasse preise
= Die Raute steht für eine id.
!! Baue einen Link `Zum Menü`, der zu einer Überschrift mit der id `menue` auf derselben Seite springt.
```loesung
<a href="#menue">Zum Menü</a>
<h2 id="menue">Menü</h2>
```
% el a[href="#menue"] | Der Link zeigt auf #menue
% el #menue | Das Ziel gibt es
## Bilder richtig einbauen
`src` ist die Datei, `alt` beschreibt das Bild für alle, die es nicht sehen. `width` und `height` halten den Platz frei, damit die Seite beim Laden nicht springt. `figure` mit `figcaption` gibt eine Bildunterschrift.
```demo
<figure>
  <img src="foto/hafen.webp" alt="Boote im Hafen am Abend" width="320">
  <figcaption>Der Hafen am Abend</figcaption> <!--» Gehört zum Bild -->
</figure>
```
?? Wofür ist `alt`?
+ Für Vorleseprogramme und wenn das Bild nicht lädt
- Für die Größe
- Für den Dateinamen
= Schreib, was zu sehen ist.
!! Zeige `foto/strand.webp` in einer `figure`, 300 breit, mit alt-Text und Unterschrift.
```loesung
<figure>
  <img src="foto/strand.webp" alt="Leerer Strand mit Wellen" width="300">
  <figcaption>Unser Strand</figcaption>
</figure>
```
% el figure img[alt] | Bild mit alt in der figure
% el figure figcaption | Mit Unterschrift
% js $("img").alt.trim().length > 3 && $("img").width === 300 | alt ist sinnvoll, 300 breit
## Tabellen genau
`tr` ist eine Zeile, `th` eine Kopfzelle, `td` eine normale. `thead`, `tbody` und `tfoot` teilen auf. `colspan="2"` macht eine Zelle zwei Spalten breit, `rowspan` zwei Zeilen hoch.
```demo
<table border="1" cellpadding="8">
  <thead><tr><th>Name</th><th>Punkte</th></tr></thead>
  <tbody><tr><td>Mia</td><td>90</td></tr></tbody>
  <tfoot><tr><td colspan="2">Stand: heute</td></tr></tfoot> <!--» Über beide Spalten -->
</table>
```
?? Was macht `colspan="3"`?
+ Die Zelle geht über 3 Spalten
- Drei Zellen
- Drei Zeilen hoch
= col wie column, Spalte.
!! Baue eine Tabelle mit Kopf (Tag, Fach), einer Zeile (Mo, Mathe) und einer letzten Zeile mit **einer** Zelle über beide Spalten.
```loesung
<table border="1">
  <thead><tr><th>Tag</th><th>Fach</th></tr></thead>
  <tbody>
    <tr><td>Mo</td><td>Mathe</td></tr>
    <tr><td colspan="2">Schulfrei ab Dienstag</td></tr>
  </tbody>
</table>
```
% anzahl thead th =2 | Zwei Kopfzellen
% el td[colspan="2"] | Eine Zelle über zwei Spalten
## Bereiche mit Bedeutung
Statt überall `div` gibt es Tags, die sagen, **was** es ist: `header`, `nav`, `main` (einmal), `section`, `article`, `aside` und `footer`. Sieht gleich aus, aber Suchmaschinen und Vorleseprogramme finden sich zurecht.
```demo
<header><h1>Blog</h1><nav><a href="#">Start</a></nav></header>
<main>
  <article><h2>Mein Tag</h2><p>Text</p></article> <!--» In sich abgeschlossen -->
  <aside>Werbung</aside>
</main>
<footer>Impressum</footer>
```
?? Wie oft gibt es `main` pro Seite?
+ Einmal
- Pro Abschnitt einmal
- Beliebig oft
= Dort steht der eigentliche Inhalt.
!! Baue `header` mit h1, `main` mit zwei `article` und `footer`.
```loesung
<header><h1>Nachrichten</h1></header>
<main>
  <article><h2>Eins</h2><p>Text</p></article>
  <article><h2>Zwei</h2><p>Text</p></article>
</main>
<footer>Ende</footer>
```
% el header h1 | Überschrift im header
% anzahl main article =2 | Zwei Artikel in main
% el footer | Ein footer
## Aufklappen
`<details>` mit `<summary>` klappt auf und zu, ganz **ohne JavaScript**. Mit `open` ist es von Anfang an offen. Perfekt für häufige Fragen.
```demo
<details>
  <summary>Wie lange dauert der Versand?</summary> <!--» Das sieht man immer -->
  <p>Zwei bis drei Tage.</p>
</details>
<details open><summary>Was kostet er?</summary><p>Nichts.</p></details>
```
?? Was sieht man, wenn details zu ist?
+ Nur die summary
- Nichts
- Alles
= Ein Klick darauf öffnet den Rest.
!! Baue drei Fragen zum Aufklappen, die erste ist schon offen.
```loesung
<details open><summary>Frage 1</summary><p>Antwort</p></details>
<details><summary>Frage 2</summary><p>Antwort</p></details>
<details><summary>Frage 3</summary><p>Antwort</p></details>
```
% anzahl details > summary >=3 | Drei mit summary
% js $("details").open && !$$("details")[1].open | Nur die erste ist offen
## Der Kopf der Seite
Eine vollständige Seite beginnt mit `<!DOCTYPE html>`. Im `head` steht, was man nicht direkt sieht: Zeichensatz, Titel im Tab, die Beschreibung für Suchmaschinen und `viewport`, damit das Handy die Seite nicht verkleinert. Im `body` steht der sichtbare Teil.
```demo
<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="utf-8"> <!--» Für ä, ö, ü -->
  <meta name="viewport" content="width=device-width, initial-scale=1"> <!--» Fürs Handy -->
  <title>Meine Seite</title>
</head>
<body><h1>Hallo</h1></body>
</html>
```
?? Auf dem Handy ist alles winzig. Was fehlt?
+ meta viewport
- title
- DOCTYPE
= Ohne tut das Handy so, als wäre es ein PC.
!! Schreibe eine vollständige Seite auf Deutsch (`lang`), mit charset, viewport, dem Titel `Eisdiele` und einer h1.
```loesung
<!DOCTYPE html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Eisdiele</title>
</head>
<body>
  <h1>Eis</h1>
</body>
</html>
```
% js document.documentElement.lang === "de" | Sprache ist Deutsch
% js document.title === "Eisdiele" | Der Titel stimmt
% el meta[name="viewport"] | viewport ist da
% el meta[charset] | charset ist da
### Rezeptseite
Eine ganze Seite, nur mit den richtigen Tags.
!! Baue ein Rezept: `header` mit h1 und einem Link zu `#zutaten`, `main` mit einer Liste der Zutaten (mindestens 3, Überschrift mit der id zutaten), nummerierten Schritten (mindestens 3) und einem `details` mit einem Tipp, dazu ein `footer`.
```loesung
<header>
  <h1>Pfannkuchen</h1>
  <a href="#zutaten">Zu den Zutaten</a>
</header>
<main>
  <h2 id="zutaten">Zutaten</h2>
  <ul>
    <li>2 Eier</li>
    <li>250 g Mehl</li>
    <li>400 ml Milch</li>
  </ul>
  <h2>So geht es</h2>
  <ol>
    <li>Alles verrühren</li>
    <li>10 Minuten ruhen lassen</li>
    <li>In der Pfanne backen</li>
  </ol>
  <details>
    <summary>Tipp</summary>
    <p>Mit Sprudel werden sie luftiger.</p>
  </details>
</main>
<footer>Guten Appetit</footer>
```
~ Kopf mit Überschrift und Link
~ Zutaten als ul, Schritte als ol
~ Tipp zum Aufklappen, unten der Fuß
* Der Link braucht `href="#zutaten"`.
% el header a[href="#zutaten"] | Link im Kopf
% el main h2#zutaten | Ziel mit id
% anzahl main ul li >=3 | Drei Zutaten
% anzahl main ol li >=3 | Drei Schritte
% el main details summary | Tipp zum Aufklappen
% el footer | Fußzeile

# HTML: Formulare
Alles, womit man etwas eingibt.
## Eingabefelder
`<input>` hat viele Arten: `type="text"`, `email`, `number`, `date`, `color`, `range`, `password`, `search`. Das Handy zeigt dann gleich die passende Tastatur. `placeholder` ist nur ein Beispiel, `value` ist der Startwert.
```demo
<p><input type="email" placeholder="mia@web.de"></p>
<p><input type="number" min="1" max="10" value="5"></p> <!--» Mit Grenzen -->
<p><input type="date"> <input type="color" value="#ff8800"></p>
<p><input type="range" min="0" max="100"></p>
```
?? Welcher type zeigt auf dem Handy ein @ auf der Tastatur?
+ email
- text
- search
= Und er prüft auch, ob es eine Adresse ist.
!! Baue ein Zahlenfeld von 1 bis 99 mit dem Startwert 18, ein Datumsfeld und einen Schieberegler.
```loesung
<input type="number" min="1" max="99" value="18">
<input type="date">
<input type="range">
```
% el input[type="number"][min="1"][max="99"][value="18"] | Zahl mit Grenzen
% el input[type="date"] | Datum
% el input[type="range"] | Regler
## label
Jedes Feld braucht ein `label`. Klickt man darauf, springt man ins Feld, auf dem Handy ein Segen. Verbunden wird es mit `for` und derselben `id`, oder das Feld steckt direkt im label.
```demo
<label for="mail">E-Mail</label>
<input id="mail" type="email"> <!--» for und id sind gleich -->
<p><label><input type="checkbox"> Newsletter</label></p>
```
?? Womit verbindet `for="mail"`?
+ Mit dem Feld, das die id mail hat
- Mit dem Feld namens mail
- Mit der Klasse mail
= Darum muss die id einmalig sein.
!! Baue `Name` als label mit for und ein Textfeld dazu, dann ein label mit Häkchen `Ich bin einverstanden`.
```loesung
<label for="name">Name</label>
<input id="name" type="text">
<label><input type="checkbox"> Ich bin einverstanden</label>
```
% js $("input[type=text], input:not([type])").labels.length === 1 | Das Textfeld hat ein label
% js $("input[type=checkbox]").labels[0].textContent.includes("einverstanden") | Das Häkchen auch
## Auswählen
`checkbox` für mehrere Häkchen, `radio` für genau eines (gleicher `name` = eine Gruppe), `select` mit `option` für Listen. `checked` und `selected` sind die Vorauswahl.
```demo
<p>Größe:
  <label><input type="radio" name="g" checked> S</label> <!--» Gleicher name -->
  <label><input type="radio" name="g"> M</label>
</p>
<select>
  <option>Rot</option>
  <option selected>Blau</option>
</select>
```
?? Bei Radios lassen sich zwei gleichzeitig wählen. Was ist falsch?
+ Sie haben verschiedene name
- Sie haben kein label
- checked fehlt
= Nur mit gleichem name sind sie eine Gruppe.
!! Baue drei Radios einer Gruppe (der zweite ist gewählt) und ein select mit drei Optionen.
```loesung
<label><input type="radio" name="farbe"> Rot</label>
<label><input type="radio" name="farbe" checked> Blau</label>
<label><input type="radio" name="farbe"> Grün</label>
<select>
  <option>Klein</option>
  <option>Mittel</option>
  <option>Groß</option>
</select>
```
% js new Set($$("input[type=radio]").map(r => r.name)).size === 1 && $$("input[type=radio]").length === 3 | Drei Radios, eine Gruppe
% js $$("input[type=radio]")[1].checked | Der zweite ist gewählt
% anzahl select option =3 | Drei Optionen
## textarea und datalist
`textarea` ist ein großes Textfeld, `rows` ist seine Höhe in Zeilen. `datalist` schlägt beim Tippen etwas vor, man darf aber auch etwas anderes schreiben.
```demo
<p><textarea rows="4" cols="30" placeholder="Deine Nachricht"></textarea></p>
<input list="staedte" placeholder="Stadt">
<datalist id="staedte"> <!--» Dieselbe id wie list -->
  <option>Berlin</option><option>Bern</option><option>Wien</option>
</datalist>
```
?? Unterschied zwischen select und datalist?
+ Bei datalist darf man auch etwas Eigenes eingeben
- datalist ist schöner
- select geht nur am PC
= datalist macht nur Vorschläge.
!! Baue eine textarea mit 5 Zeilen und ein Feld mit Vorschlägen für drei Lieblingsfächer.
```loesung
<textarea rows="5"></textarea>
<input list="faecher">
<datalist id="faecher">
  <option>Mathe</option>
  <option>Kunst</option>
  <option>Sport</option>
</datalist>
```
% el textarea[rows="5"] | Fünf Zeilen hoch
% js $("input[list]").list.options.length === 3 | Drei Vorschläge
## Pflicht und Regeln
Der Browser prüft für dich: `required` Pflicht, `minlength` und `maxlength` Länge, `min` und `max` Zahlen, `pattern` ein Muster. Beim Absenden zeigt er selbst, was nicht stimmt. Auf dem Server muss man trotzdem nochmal prüfen.
```demo
<form>
  <p><input required minlength="3" placeholder="Name, ab 3 Zeichen"></p>
  <p><input pattern="[0-9]{5}" title="5 Ziffern" placeholder="PLZ"></p> <!--» Genau 5 Ziffern -->
  <button>Senden</button>
</form>
```
?? Reicht die Prüfung im Browser aus?
+ Nein, man kann sie umgehen, der Server prüft auch
- Ja, sie ist sicher
- Nur bei Passwörtern
= Im Browser kann jeder alles ändern.
!! Baue ein Formular: Mail-Feld, Pflicht; Passwort mit mindestens 8 Zeichen, Pflicht; ein Knopf.
```loesung
<form>
  <input type="email" required>
  <input type="password" minlength="8" required>
  <button>Anmelden</button>
</form>
```
% el form input[type="email"][required] | Mail ist Pflicht
% el form input[type="password"][required][minlength="8"] | Passwort ab 8 Zeichen
% el form button | Ein Knopf
## Formulare absenden
Ein `form` sammelt Felder. Jedes braucht einen `name`, sonst wird es **nicht** mitgeschickt. `action` ist das Ziel. `method="get"` hängt die Werte an die Adresse (gut für Suchen), `post` schickt sie unsichtbar (für alles Private).
```demo
<form action="/suche" method="get">
  <input name="q" value="pizza"> <!--» Wird zu /suche?q=pizza -->
  <button type="submit">Suchen</button>
  <button type="button">Tut nichts</button> <!--» Kein Absenden -->
</form>
```
?? Ein Feld kommt nicht auf dem Server an. Was fehlt wohl?
+ name
- id
- class
= Nur Felder mit name werden geschickt.
!! Baue ein Formular mit method `post` und action `/login`, Feldern mit den Namen `nutzer` und `pw` und einem Knopf.
```loesung
<form action="/login" method="post">
  <input name="nutzer">
  <input name="pw" type="password">
  <button>Los</button>
</form>
```
% js $("form").method === "post" && $("form").getAttribute("action") === "/login" | Schickt mit post an /login
% js Object.keys(Object.fromEntries(new FormData($("form")))).join() === "nutzer,pw" | Beide Felder werden geschickt
## Gruppen und Fortschritt
`fieldset` mit `legend` rahmt zusammengehörige Felder ein. `progress` zeigt einen Fortschritt, `meter` einen Messwert mit gutem und schlechtem Bereich. `disabled` macht etwas unbenutzbar.
```demo
<fieldset>
  <legend>Lieferung</legend>
  <label><input type="checkbox"> Express</label>
</fieldset>
<p>Laden: <progress value="70" max="100"></progress></p>
<p>Akku: <meter value="0.15" low="0.3" high="0.8" optimum="1"></meter></p> <!--» Wird rot -->
<button disabled>Ausverkauft</button>
```
?? Was zeigt `progress` ohne value?
+ Eine laufende Animation, Ende unbekannt
- 0 Prozent
- 100 Prozent
= Gut, wenn man nicht weiß, wie lange es dauert.
!! Baue ein fieldset mit legend `Level`, darin ein progress mit 3 von 10 und einen gesperrten Knopf.
```loesung
<fieldset>
  <legend>Level</legend>
  <progress value="3" max="10"></progress>
  <button disabled>Weiter</button>
</fieldset>
```
% js $("fieldset > legend").textContent.trim() === "Level" | legend stimmt
% js $("progress").value === 3 && $("progress").max === 10 | 3 von 10
% el button[disabled] | Knopf ist gesperrt

# CSS: Auswählen
Wem gilt eine Regel?
## Tag, Klasse, id
`p` gilt für alle Absätze, `.rot` für alle mit der Klasse rot, `#kopf` für das eine mit der id kopf. Mit Komma gilt eine Regel für mehrere: `h1, h2 { }`. Im Alltag nimmst du fast nur Klassen.
```demo
<style>
  p { color: #555; }
  .rot { color: crimson; }   /*» Punkt: Klasse */
  #kopf { font-size: 30px; } /*» Raute: id */
  h2, h3 { color: navy; }
</style>
<p id="kopf">Kopf</p>
<p class="rot">Rot</p>
<h2>Blau</h2><h3>Auch blau</h3>
```
?? Wie wählst du alle mit `class="karte"`?
+ `.karte`
- `#karte`
- `karte`
= Ohne Zeichen wäre es ein Tag.
!! Alle `.gut` sollen `rgb(0, 128, 0)` sein, das Element `#titel` 40px groß.
```start
<style>

</style>
<p id="titel">Titel</p>
<p class="gut">Gut</p>
<p class="gut">Auch gut</p>
```
```loesung
<style>
  .gut { color: rgb(0, 128, 0); }
  #titel { font-size: 40px; }
</style>
<p id="titel">Titel</p>
<p class="gut">Gut</p>
<p class="gut">Auch gut</p>
```
% js $$(".gut").every(x => getComputedStyle(x).color === "rgb(0, 128, 0)") | Beide sind grün
% stil #titel font-size /^40px/ | Der Titel ist 40px
## Darin, direkt darin, danach
`nav a` wählt alle Links **irgendwo** in nav. `ul > li` nur die **direkten** Kinder. `h2 + p` den Absatz direkt nach einer h2, `h2 ~ p` alle danach.
```demo
<style>
  nav a { color: crimson; }
  h2 + p { font-weight: bold; } /*» Nur der erste nach h2 */
  .box > p { background: gold; } /*» Nur direkte Kinder */
</style>
<nav><p><a href="#">Link</a></p></nav>
<h2>Titel</h2><p>Einleitung</p><p>Rest</p>
<div class="box"><p>direkt</p><section><p>tiefer</p></section></div>
```
?? Was wählt `.menu > a`?
+ Links, die direkt in .menu stehen
- Alle Links in .menu
- Links nach .menu
= Das Größer-Zeichen heißt direktes Kind.
!! Nur die Links in `nav` sollen `rgb(255, 0, 0)` sein, und nur der Absatz direkt nach der h2 kursiv (`font-style: italic`).
```start
<style>

</style>
<nav><a href="#">A</a></nav>
<h2>Titel</h2>
<p id="eins">Eins</p>
<p id="zwei">Zwei <a href="#">B</a></p>
```
```loesung
<style>
  nav a { color: rgb(255, 0, 0); }
  h2 + p { font-style: italic; }
</style>
<nav><a href="#">A</a></nav>
<h2>Titel</h2>
<p id="eins">Eins</p>
<p id="zwei">Zwei <a href="#">B</a></p>
```
% stil nav a color /rgb\(255, 0, 0\)/ | Link im Menü ist rot
% js getComputedStyle($("#zwei a")).color !== "rgb(255, 0, 0)" | Der andere nicht
% js getComputedStyle($("#eins")).fontStyle === "italic" && getComputedStyle($("#zwei")).fontStyle === "normal" | Nur der erste ist kursiv
## Der Wievielte?
`:first-child` und `:last-child` wählen den ersten und letzten, `:nth-child(3)` den dritten, `:nth-child(even)` jeden zweiten. `:not(.x)` nimmt etwas aus.
```demo
<style>
  li:nth-child(even) { background: #ffe9a8; } /*» Zebrastreifen */
  li:first-child { font-weight: bold; }
  li:not(:last-child) { border-bottom: 1px solid #aaa; } /*» Letzter ohne Linie */
</style>
<ul><li>Mia</li><li>Ben</li><li>Cem</li><li>Zoe</li></ul>
```
?? Was wählt `li:nth-child(odd)`?
+ 1, 3, 5, ...
- 2, 4, 6, ...
- Nur den ersten
= odd heißt ungerade, even gerade.
!! Jede gerade Zeile bekommt den Hintergrund `rgb(230, 240, 255)`, die letzte ist fett.
```start
<style>

</style>
<ol><li>A</li><li>B</li><li>C</li><li>D</li><li>E</li></ol>
```
```loesung
<style>
  li:nth-child(even) { background: rgb(230, 240, 255); }
  li:last-child { font-weight: bold; }
</style>
<ol><li>A</li><li>B</li><li>C</li><li>D</li><li>E</li></ol>
```
% js $$("li").map(x => getComputedStyle(x).backgroundColor === "rgb(230, 240, 255)" ? 1 : 0).join("") === "01010" | Nur gerade Zeilen
% stil li:last-child font-weight /700|bold/ | Die letzte ist fett
## Zustände
`:hover` Maus darüber, `:active` gerade gedrückt, `:focus` gerade im Feld, `:checked` angehakt, `:disabled` gesperrt, `:invalid` falsch ausgefüllt. So reagiert die Seite ohne JavaScript.
```demo
<style>
  button:hover { background: gold; }
  input:focus { outline: 3px solid royalblue; }
  input:invalid { border-color: crimson; } /*» Solange die Adresse falsch ist */
  input:checked + span { text-decoration: line-through; }
</style>
<button>Drüberfahren</button>
<p><input type="email" value="keine mail"></p>
<label><input type="checkbox" checked><span>Einkaufen</span></label>
```
?? Was gilt, wenn ein Häkchen gesetzt ist?
+ `:checked`
- `:selected`
- `:active`
= Mit + erreichst du das Element daneben.
!! Ist das Häkchen gesetzt, soll das `span` daneben durchgestrichen (`line-through`) sein.
```start
<style>

</style>
<label><input type="checkbox" checked><span>Fertig</span></label>
<label><input type="checkbox"><span>Offen</span></label>
```
```loesung
<style>
  input:checked + span { text-decoration: line-through; }
</style>
<label><input type="checkbox" checked><span>Fertig</span></label>
<label><input type="checkbox"><span>Offen</span></label>
```
% js $$("span").map(s => getComputedStyle(s).textDecorationLine).join() === "line-through,none" | Nur das erledigte
## Davor und danach
`::before` und `::after` fügen mit `content` etwas ein, das nicht im HTML steht: Zeichen, Kästchen, Verzierungen. **Ohne `content`** sieht man nichts. `::placeholder` und `::selection` gestalten Platzhalter und Markierung.
```demo
<style>
  .neu::after { content: "NEU"; background: crimson; color: white; font-size: 11px; padding: 2px 6px; margin-left: 8px; }
  .link::before { content: "→ "; } /*» Vor dem Text */
</style>
<p class="neu">Rotes Fahrrad</p>
<p class="link">Mehr lesen</p>
```
?? `::before` zeigt nichts an. Was fehlt?
+ content
- color
- display
= Auch leer (`content: ""`) reicht, dann ist es ein Kasten.
!! Vor jedes `.punkt` soll `* ` und nach jedes `.preis` ` Euro`.
```start
<style>

</style>
<p class="punkt">Eins</p>
<p class="preis">9</p>
```
```loesung
<style>
  .punkt::before { content: "* "; }
  .preis::after { content: " Euro"; }
</style>
<p class="punkt">Eins</p>
<p class="preis">9</p>
```
% js getComputedStyle($(".punkt"), "::before").content === '"* "' | Stern davor
% js getComputedStyle($(".preis"), "::after").content === '" Euro"' | Euro danach
## Wer gewinnt?
Passen mehrere Regeln, gewinnt die **genauere**: id schlägt Klasse, Klasse schlägt Tag. Bei Gleichstand gewinnt die **letzte**. `style="..."` im Tag schlägt alles außer `!important`. Wer oft !important braucht, hat zu komplizierte Regeln.
```demo
<style>
  p { color: gray; }
  .wichtig { color: crimson; } /*» Klasse schlägt Tag */
  p { color: navy; }           /*» Später als das erste p */
</style>
<p>Normal: blau</p>
<p class="wichtig">Klasse: rot</p>
```
?? `#a { color: red }` und danach `.b { color: blue }`. Welche Farbe hat `<p id="a" class="b">`?
+ Rot
- Blau
- Schwarz
= Die id ist genauer, auch wenn sie früher steht.
!! Die Regel für `.karte p` macht alles grau. Mach den Absatz mit `.preis` in der Karte grün (`rgb(0, 128, 0)`), **ohne** !important, mit einer genaueren Auswahl.
```start
<style>
  .karte p { color: gray; }
  .preis { color: rgb(0, 128, 0); }
</style>
<div class="karte"><p>Ball</p><p class="preis">9 Euro</p></div>
```
```loesung
<style>
  .karte p { color: gray; }
  .karte .preis { color: rgb(0, 128, 0); }
</style>
<div class="karte"><p>Ball</p><p class="preis">9 Euro</p></div>
```
% stil .preis color /rgb\(0, 128, 0\)/ | Der Preis ist grün
% nicht /!important/ | Ohne !important
## Vererben
Schrift-Eigenschaften (`color`, `font`, `line-height`) **vererben** sich an alles, was darin steckt. Abstände und Rahmen nicht. Darum setzt man die Schrift am `body`. Knöpfe und Felder erben sie nicht von allein, dort hilft `font: inherit`.
```demo
<style>
  body { font-family: Georgia, serif; color: #234; } /*» Gilt für fast alles */
  .kasten { border: 2px solid crimson; } /*» Nur dieser Kasten */
  button { font: inherit; }
</style>
<div class="kasten"><p>Ich erbe Schrift und Farbe, aber keinen Rahmen.</p></div>
<button>Ich erbe mit inherit</button>
```
?? Was vererbt sich nicht?
+ border
- color
- font-family
= Sonst hätte jedes Element darin auch einen Rahmen.
!! Setze am body die Farbe `rgb(20, 40, 60)` und sorge dafür, dass der Knopf die Schrift mit `inherit` übernimmt.
```start
<style>

</style>
<p>Text</p>
<button>Knopf</button>
```
```loesung
<style>
  body { color: rgb(20, 40, 60); }
  button { font: inherit; }
</style>
<p>Text</p>
<button>Knopf</button>
```
% stil p color /rgb\(20, 40, 60\)/ | Der Absatz erbt die Farbe
% js getComputedStyle($("button")).fontSize === getComputedStyle(document.body).fontSize | Der Knopf hat dieselbe Schriftgröße
