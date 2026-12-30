# CSS: Größe, Farbe, Schrift
Die Eigenschaften, die du jeden Tag brauchst.
## Das Kastenmodell
Jedes Element ist ein Kasten: innen der Inhalt, dann `padding`, dann `border`, außen `margin`. Normalerweise kommt padding zur Breite **dazu**: 200 plus zweimal 20 sind 240. Mit `box-sizing: border-box` bleibt es bei 200, darum schreibt man das ganz oben für alles.
```demo
<style>
  .a, .b { width: 200px; padding: 20px; background: gold; margin-bottom: 10px; }
  .b { box-sizing: border-box; } /*» Bleibt 200 breit */
</style>
<div class="a">Ich bin 240 breit</div>
<div class="b">Ich bin 200 breit</div>
```
?? width 100, padding 10, border 5, ohne border-box. Wie breit ist der Kasten?
+ 130
- 100
- 115
= Links und rechts zählen beide: 100 + 20 + 10.
!! Mach `.box` genau 300 breit, mit 30px padding innen, ohne dass sie breiter wird.
```start
<style>
  .box { background: gold; }
</style>
<div class="box">Kasten</div>
```
```loesung
<style>
  .box { background: gold; width: 300px; padding: 30px; box-sizing: border-box; }
</style>
<div class="box">Kasten</div>
```
% js $(".box").offsetWidth === 300 | Genau 300 breit
% stil .box padding-left /^30px/ | 30px Innenabstand
## Kurzformen für Abstände
`margin: 10px 20px` heißt oben und unten 10, links und rechts 20. Vier Werte gehen im Uhrzeigersinn: oben, rechts, unten, links. `margin: 0 auto` schiebt einen Kasten mit fester Breite in die **Mitte**.
```demo
<style>
  .mitte { width: 200px; margin: 20px auto; background: gold; } /*» Mitte */
  .innen { padding: 5px 40px 15px 0; background: #cde; } /*» oben rechts unten links */
</style>
<div class="mitte">In der Mitte</div>
<div class="innen">Verschieden</div>
```
?? Was bedeutet `padding: 5px 10px`?
+ Oben und unten 5, links und rechts 10
- Links 5, rechts 10
- Oben 5, unten 10
= Zwei Werte: erst senkrecht, dann waagrecht.
!! Mach `.box` 240 breit und setze sie waagrecht in die Mitte, oben 30px Abstand.
```start
<style>
  .box { background: gold; }
</style>
<div class="box">Mitte</div>
```
```loesung
<style>
  .box { background: gold; width: 240px; margin: 30px auto 0; }
</style>
<div class="box">Mitte</div>
```
% js Math.abs($(".box").getBoundingClientRect().left - (document.documentElement.clientWidth - 240) / 2) < 2 | Sie ist in der Mitte
% stil .box margin-top /^30px/ | Oben 30px
## Einheiten
`px` ist fest. `%` richtet sich nach dem Elternkasten. `rem` ist die Grundschriftgröße (16px), `em` die Schriftgröße des Elements. `vw` und `vh` sind Hundertstel vom Bildschirm, `ch` die Breite einer Null. Für Schrift und Abstände nimm am besten `rem`, dann wächst alles mit, wenn jemand größere Schrift einstellt.
```demo
<style>
  .halb { width: 50%; background: gold; }
  .gross { font-size: 2rem; }      /*» 32px */
  .hoch { height: 20vh; background: #cde; } /*» 20 Prozent der Höhe */
  p { max-width: 30ch; }            /*» Etwa 30 Zeichen */
</style>
<div class="halb">50%</div><p class="gross">2rem</p><div class="hoch">20vh</div>
```
?? Wie groß ist `1.5rem` normalerweise?
+ 24px
- 15px
- 150px
= 16 mal 1.5.
!! Die Überschrift soll `2.5rem` groß sein, `.halb` halb so breit wie die Seite.
```start
<style>

</style>
<h1>Titel</h1>
<div class="halb" style="background: gold">Halb</div>
```
```loesung
<style>
  h1 { font-size: 2.5rem; }
  .halb { width: 50%; }
</style>
<h1>Titel</h1>
<div class="halb" style="background: gold">Halb</div>
```
% stil h1 font-size /^40px/ | 2.5rem sind 40px
% js Math.abs($(".halb").offsetWidth * 2 - $(".halb").parentElement.clientWidth) < 20 | Halb so breit
## Farben schreiben
Vier Arten: Namen (`gold`), Hex (`#ff8800`, je zwei Zeichen für Rot, Grün, Blau), `rgb(255 136 0)` und `hsl(32 100% 50%)`: Farbton im Kreis, Sättigung, Helligkeit. Mit hsl findest du leicht hellere und dunklere Töne. `/ 50%` macht durchsichtig.
```demo
<style>
  div { padding: 10px; color: white; }
  .a { background: hsl(210 80% 30%); }
  .b { background: hsl(210 80% 45%); } /*» Nur heller */
  .c { background: hsl(210 80% 45% / 40%); } /*» Halb durchsichtig */
</style>
<div class="a">dunkel</div><div class="b">heller</div><div class="c">durchsichtig</div>
```
?? Welche Zahl änderst du bei hsl für eine hellere Farbe?
+ Die dritte
- Die erste
- Die zweite
= Farbton, Sättigung, Helligkeit.
!! `.a` bekommt den Hintergrund `#ff0000`, `.b` dasselbe Rot mit halber Deckkraft (`rgb(255 0 0 / 50%)`).
```start
<style>

</style>
<p class="a">voll</p>
<p class="b">halb</p>
```
```loesung
<style>
  .a { background: #ff0000; }
  .b { background: rgb(255 0 0 / 50%); }
</style>
<p class="a">voll</p>
<p class="b">halb</p>
```
% stil .a background-color /rgb\(255, 0, 0\)/ | Volles Rot
% stil .b background-color /rgba\(255, 0, 0, 0\.5/ | Halb durchsichtig
## Farbverläufe
`linear-gradient(richtung, farbe1, farbe2)` ist ein Verlauf, `radial-gradient` geht von der Mitte aus, `conic-gradient` im Kreis. Mit harten Grenzen (`gold 50%, navy 50%`) werden daraus Streifen. Sie gehören zu `background`, nicht zu `color`.
```demo
<style>
  div { height: 60px; margin: 6px; }
  .a { background: linear-gradient(90deg, #14213d, #fca311); }
  .b { background: linear-gradient(135deg, gold 50%, navy 50%); } /*» Harte Grenze */
  .c { width: 60px; border-radius: 50%; background: conic-gradient(crimson 0 30%, #ddd 30%); } /*» Kreisdiagramm */
</style>
<div class="a"></div><div class="b"></div><div class="c"></div>
```
?? Was macht `linear-gradient(gold 50%, navy 50%)`?
+ Zwei Hälften mit harter Kante
- Einen weichen Verlauf
- Nur Gold
= Beide Farben beginnen an derselben Stelle.
!! Gib `.himmel` einen Verlauf von `#4a90d9` nach `#ffffff` von oben nach unten und 200px Höhe.
```start
<style>

</style>
<div class="himmel"></div>
```
```loesung
<style>
  .himmel { height: 200px; background: linear-gradient(#4a90d9, #ffffff); }
</style>
<div class="himmel"></div>
```
% stil .himmel background-image /linear-gradient/ | Ein Verlauf
% js $(".himmel").offsetHeight === 200 | 200px hoch
## Rahmen und Ecken
`border: 2px solid black` ist Dicke, Art und Farbe. Arten: `solid`, `dashed`, `dotted`, `double`. Einzeln geht `border-top` usw. `border-radius` rundet, `50%` macht aus einem Quadrat einen Kreis. `outline` liegt außen und verschiebt nichts.
```demo
<style>
  .a { border-left: 8px solid crimson; padding: 10px; } /*» Nur links */
  .b { width: 70px; height: 70px; border-radius: 50%; background: gold; margin: 10px; } /*» Kreis */
  .c { border: 3px dotted navy; border-radius: 10px 40px; padding: 10px; } /*» Zwei Ecken anders */
</style>
<div class="a">Zitat</div><div class="b"></div><div class="c">Ticket</div>
```
?? Wie wird ein Quadrat zum Kreis?
+ `border-radius: 50%`
- `shape: circle`
- `border: round`
= Bei einem Rechteck wird es eine Ellipse.
!! Mach `.kopf` 100 mal 100 groß, rund und mit einem 4px dicken Rand (`solid`).
```start
<style>
  .kopf { background: gold; }
</style>
<div class="kopf"></div>
```
```loesung
<style>
  .kopf { background: gold; width: 100px; height: 100px; box-sizing: border-box; border-radius: 50%; border: 4px solid black; }
</style>
<div class="kopf"></div>
```
% js $(".kopf").offsetWidth === $(".kopf").offsetHeight && $(".kopf").offsetWidth >= 100 | Gleich breit und hoch
% stil .kopf border-top-left-radius /50%/ | Rund
% stil .kopf border-top-width /^4px/ | 4px Rand
## Schatten
`box-shadow: x y weich farbe`. Mehrere trennst du mit Komma, `inset` macht einen Schatten nach innen. Ohne Unschärfe wirkt er wie ein Knopf, mit wenig und viel Unschärfe zusammen wirkt er echt. `text-shadow` ist für Schrift.
```demo
<style>
  div { padding: 16px; margin: 20px; background: white; }
  .a { box-shadow: 6px 6px 0 black; } /*» Hart */
  .b { box-shadow: 0 1px 2px rgb(0 0 0 / 20%), 0 10px 30px rgb(0 0 0 / 15%); } /*» Zwei Schichten */
  h2 { text-shadow: 2px 2px 0 gold; }
</style>
<div class="a">Hart</div><div class="b">Weich</div><h2>Schrift</h2>
```
?? Was ist der dritte Wert in `0 4px 12px black`?
+ Die Unschärfe
- Die Farbe
- Die Breite
= Davor kommen Verschiebung nach rechts und nach unten.
!! Gib `.karte` einen harten Schatten: 8px nach rechts, 8px nach unten, ohne Unschärfe, schwarz.
```start
<style>
  .karte { padding: 20px; width: 200px; background: gold; }
</style>
<div class="karte">Karte</div>
```
```loesung
<style>
  .karte { padding: 20px; width: 200px; background: gold; box-shadow: 8px 8px 0 black; }
</style>
<div class="karte">Karte</div>
```
% stil .karte box-shadow /rgb\(0, 0, 0\) 8px 8px 0px/ | Harter Schatten
## Schrift einstellen
`font-family` mit Ersatz am Ende, `font-weight` 100 bis 900, `font-style: italic`, `text-align`, `text-transform: uppercase`, `letter-spacing`, `line-height` (1.5 ist gut lesbar), `text-decoration`. `font-variant-numeric: tabular-nums` macht Ziffern gleich breit, gut für Punktestände.
```demo
<style>
  h1 { font: 900 40px/1 "Arial Black", sans-serif; letter-spacing: -2px; } /*» Dicke, Größe/Zeile, Art */
  .t { text-transform: uppercase; letter-spacing: 3px; font-size: 13px; }
  p { line-height: 1.6; text-align: justify; max-width: 260px; }
</style>
<h1>GROSS</h1><p class="t">Kleine Überzeile</p><p>Ein längerer Text, der über mehrere Zeilen läuft und gut lesbar sein soll.</p>
```
?? Welche Zeilenhöhe liest sich gut im Fließtext?
+ Etwa 1.5
- 1
- 3
= Für große Überschriften nimmt man etwa 1.1.
!! `.titel`: Dicke 800, alles groß geschrieben, 2px Buchstabenabstand, mittig.
```start
<style>

</style>
<h2 class="titel">Sommerfest</h2>
```
```loesung
<style>
  .titel { font-weight: 800; text-transform: uppercase; letter-spacing: 2px; text-align: center; }
</style>
<h2 class="titel">Sommerfest</h2>
```
% stil .titel font-weight /800/ | Dicke 800
% stil .titel text-transform /uppercase/ | Alles groß
% stil .titel letter-spacing /^2px/ | 2px Abstand
% stil .titel text-align /center/ | Mittig
## Zu lange Texte
`text-overflow: ellipsis` schneidet mit drei Punkten ab, braucht aber `overflow: hidden` und `white-space: nowrap`. Mehrere Zeilen begrenzt `line-clamp`. `overflow-wrap: anywhere` bricht riesige Wörter um.
```demo
<style>
  .eins { width: 180px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; background: gold; } /*» Alle drei nötig */
  .zwei { width: 180px; display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; background: #cde; margin-top: 10px; }
</style>
<div class="eins">Ein sehr langer Titel, der nicht passt</div>
<div class="zwei">Dieser Text ist viel länger als zwei Zeilen und wird darum nach der zweiten abgeschnitten.</div>
```
?? Die drei Punkte erscheinen nicht. Was fehlt oft?
+ white-space: nowrap
- color
- position
= Ohne bricht der Text einfach um.
!! Schneide `.name` bei 120px Breite in einer Zeile mit drei Punkten ab.
```start
<style>

</style>
<p class="name">Maximilian-Alexander der Große</p>
```
```loesung
<style>
  .name { width: 120px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
</style>
<p class="name">Maximilian-Alexander der Große</p>
```
% stil .name text-overflow /ellipsis/ | Drei Punkte
% js $(".name").scrollWidth > $(".name").clientWidth && $(".name").offsetHeight < 40 | Eine Zeile, abgeschnitten
## Bilder einpassen
Ein Bild soll einen festen Rahmen füllen, ohne sich zu verzerren: `object-fit: cover` schneidet ab, `contain` zeigt alles. `aspect-ratio: 16 / 9` hält ein Seitenverhältnis. `max-width: 100%` verhindert, dass Bilder über den Rand ragen.
```demo
<style>
  img { width: 140px; height: 140px; }
  .c { object-fit: cover; }   /*» Füllt, schneidet ab */
  .n { object-fit: contain; background: #ddd; } /*» Alles zu sehen */
</style>
<img src="foto/hafen.webp" alt="Hafen, verzerrt">
<img class="c" src="foto/hafen.webp" alt="Hafen, abgeschnitten">
<img class="n" src="foto/hafen.webp" alt="Hafen, ganz">
```
?? Profilbilder sollen rund und nicht verzerrt sein. Was brauchst du?
+ `object-fit: cover`
- `object-fit: fill`
- `zoom`
= fill ist die Vorgabe und verzerrt.
!! Mach aus dem Foto ein rundes Profilbild, 120 mal 120, ohne Verzerrung.
```start
<style>

</style>
<img src="foto/leuchtturm.webp" alt="Leuchtturm">
```
```loesung
<style>
  img { width: 120px; height: 120px; object-fit: cover; border-radius: 50%; }
</style>
<img src="foto/leuchtturm.webp" alt="Leuchtturm">
```
% js $("img").offsetWidth === 120 && $("img").offsetHeight === 120 | 120 mal 120
% stil img object-fit /cover/ | Nicht verzerrt
% stil img border-top-left-radius /50%/ | Rund
## Filter und Mischen
`filter` verändert ein Bild: `grayscale(1)`, `blur(4px)`, `brightness(1.2)`, `contrast`, `sepia`, `hue-rotate`. `opacity` macht alles durchsichtig. `backdrop-filter` macht Milchglas hinter einem Element.
```demo
<style>
  img { width: 130px; }
  .g { filter: grayscale(1); }
  .s { filter: sepia(.8) contrast(1.2); } /*» Mehrere hintereinander */
  .b { filter: blur(3px); }
</style>
<img class="g" src="foto/berge.webp" alt="grau">
<img class="s" src="foto/berge.webp" alt="alt">
<img class="b" src="foto/berge.webp" alt="unscharf">
```
?? Unterschied zwischen `opacity: .5` und einer durchsichtigen Hintergrundfarbe?
+ opacity macht auch den Text darin durchsichtig
- Keiner
- opacity geht nur bei Bildern
= Für nur den Hintergrund nimm rgb(... / 50%).
!! Alle Bilder sind schwarz-weiß, bei Berührung mit der Maus (`:hover`) wieder bunt.
```start
<style>
  img { width: 200px; }
</style>
<img src="foto/strand.webp" alt="Strand">
```
```loesung
<style>
  img { width: 200px; filter: grayscale(1); }
  img:hover { filter: none; }
</style>
<img src="foto/strand.webp" alt="Strand">
```
% stil img filter /grayscale\(1\)/ | Schwarz-weiß
% code /img:hover\s*\{[^}]*filter/ | Bei hover ändert sich der Filter

# CSS: Anordnen
Nebeneinander, übereinander, für jeden Bildschirm.
## display
`block` nimmt die ganze Breite und fängt eine neue Zeile an (div, p, h1). `inline` steht im Text, Breite und Höhe wirken nicht (a, span). `inline-block` steht im Text und darf eine Größe haben. `none` lässt es verschwinden.
```demo
<style>
  span { background: gold; }
  .ib { display: inline-block; width: 100px; height: 50px; } /*» Jetzt wirkt die Größe */
  .weg { display: none; }
</style>
<p>Text <span style="width: 100px">inline</span> Text</p>
<p>Text <span class="ib">inline-block</span> Text</p>
<p class="weg">Mich siehst du nicht</p>
```
?? Warum wirkt `width` bei einem Link nicht?
+ Er ist inline
- Links haben keine Größe
- Es fehlt eine Farbe
= Mit display: inline-block oder block klappt es.
!! Mach die Links zu Knöpfen: `inline-block`, 120px breit, und lass `.geheim` verschwinden.
```start
<style>
  a { background: gold; }
</style>
<a href="#">Start</a> <a href="#">Shop</a>
<p class="geheim">Geheim</p>
```
```loesung
<style>
  a { background: gold; display: inline-block; width: 120px; }
  .geheim { display: none; }
</style>
<a href="#">Start</a> <a href="#">Shop</a>
<p class="geheim">Geheim</p>
```
% js $("a").offsetWidth === 120 | Die Links sind 120 breit
% stil .geheim display /none/ | .geheim ist weg
## Flexbox: verteilen
`display: flex` stellt die Kinder nebeneinander. `justify-content` verteilt in der Richtung (`center`, `space-between`), `align-items` quer dazu. `gap` ist der Abstand dazwischen. Beides auf `center` und du hast perfekte Mitte.
```demo
<style>
  .leiste { display: flex; justify-content: space-between; align-items: center; background: #cde; padding: 10px; }
  .mitte { display: flex; justify-content: center; align-items: center; height: 100px; background: gold; margin-top: 10px; } /*» Mitte in beide Richtungen */
</style>
<div class="leiste"><b>Logo</b><span>Menü</span></div>
<div class="mitte">Ich bin genau in der Mitte</div>
```
?? Was schiebt Logo nach links und Menü nach rechts?
+ `justify-content: space-between`
- `align-items: center`
- `gap: 100%`
= Der freie Platz kommt dazwischen.
!! Setze `.punkt` genau in die Mitte von `.feld`, waagrecht und senkrecht.
```start
<style>
  .feld { height: 200px; background: #cde; }
  .punkt { width: 40px; height: 40px; background: crimson; }
</style>
<div class="feld"><div class="punkt"></div></div>
```
```loesung
<style>
  .feld { height: 200px; background: #cde; display: flex; justify-content: center; align-items: center; }
  .punkt { width: 40px; height: 40px; background: crimson; }
</style>
<div class="feld"><div class="punkt"></div></div>
```
% js (() => { const f = $(".feld").getBoundingClientRect(), p = $(".punkt").getBoundingClientRect(); return Math.abs(f.left + f.width / 2 - p.left - 20) < 2 && Math.abs(f.top + 100 - p.top - 20) < 2; })() | Genau in der Mitte
## Flexbox: wachsen und umbrechen
`flex: 1` bei einem Kind heißt: Nimm den freien Platz. `flex-wrap: wrap` bricht um, wenn es eng wird. `flex-direction: column` stapelt. `margin-left: auto` schiebt ein einzelnes Kind ganz nach rechts.
```demo
<style>
  .a { display: flex; gap: 8px; }
  .a input { flex: 1; } /*» Füllt den Rest */
  .b { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px; }
  .b div { flex: 1 1 120px; background: gold; padding: 12px; } /*» Mindestens 120 */
</style>
<div class="a"><input placeholder="Suche"><button>Los</button></div>
<div class="b"><div>1</div><div>2</div><div>3</div><div>4</div><div>5</div></div>
```
?? Zwei Kinder haben `flex: 1` und `flex: 2`. Was passiert?
+ Das zweite bekommt doppelt so viel Platz
- Das zweite ist immer 2px breit
- Beide gleich
= Die Zahlen sind Anteile.
!! In `.zeile` soll `.links` 1 Teil und `.rechts` 3 Teile bekommen, ohne Abstand dazwischen.
```start
<style>
  .links { background: gold; }
  .rechts { background: #cde; }
</style>
<div class="zeile"><div class="links">Menü</div><div class="rechts">Inhalt</div></div>
```
```loesung
<style>
  .zeile { display: flex; }
  .links { background: gold; flex: 1; }
  .rechts { background: #cde; flex: 3; }
</style>
<div class="zeile"><div class="links">Menü</div><div class="rechts">Inhalt</div></div>
```
% js Math.abs($(".rechts").offsetWidth / $(".links").offsetWidth - 3) < .1 | Rechts ist dreimal so breit
## Grid: Raster
`display: grid` baut Spalten und Zeilen. `grid-template-columns: 1fr 1fr 1fr` sind drei gleiche Spalten, `repeat(3, 1fr)` dasselbe kürzer. `fr` ist ein Anteil vom freien Platz. Mit `auto-fit` und `minmax` entscheidet das Raster selbst, wie viele passen.
```demo
<style>
  .g { display: grid; grid-template-columns: repeat(auto-fit, minmax(110px, 1fr)); gap: 10px; } /*» So viele wie passen */
  .g div { background: gold; padding: 16px; }
  .breit { grid-column: span 2; } /*» Über 2 Spalten */
</style>
<div class="g"><div class="breit">Breit</div><div>2</div><div>3</div><div>4</div><div>5</div></div>
```
?? Was ist `200px 1fr`?
+ Eine feste Spalte und eine, die den Rest nimmt
- Zwei gleiche Spalten
- Eine Spalte
= Typisch für Menü links und Inhalt rechts.
!! Mach aus `.galerie` ein Raster mit 3 gleichen Spalten und 12px Abstand. Das erste Kind geht über 3 Spalten.
```start
<style>
  .galerie div { background: gold; padding: 20px; }
</style>
<div class="galerie"><div>1</div><div>2</div><div>3</div><div>4</div></div>
```
```loesung
<style>
  .galerie { display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px; }
  .galerie div { background: gold; padding: 20px; }
  .galerie div:first-child { grid-column: span 3; }
</style>
<div class="galerie"><div>1</div><div>2</div><div>3</div><div>4</div></div>
```
% js getComputedStyle($(".galerie")).gridTemplateColumns.split(" ").length === 3 | Drei Spalten
% js (() => { const d = $$(".galerie div"); return Math.abs(d[0].offsetWidth - $(".galerie").clientWidth) < 2 && d[1].offsetTop === d[3].offsetTop && d[1].offsetTop > d[0].offsetTop; })() | Das erste geht über die ganze Breite
## Grid: Flächen benennen
Mit `grid-template-areas` **malst** du das Layout mit Namen, wie auf Papier. Jedes Kind bekommt mit `grid-area` seinen Namen. Für das Handy malst du in einer Media Query einfach ein anderes Bild.
```demo
<style>
  .seite { display: grid; gap: 8px; grid-template-columns: 90px 1fr;
    grid-template-areas: "kopf kopf" "menu text" "fuss fuss"; } /*» Drei Zeilen */
  .seite > * { background: gold; padding: 14px; }
  header { grid-area: kopf; } nav { grid-area: menu; } main { grid-area: text; } footer { grid-area: fuss; }
</style>
<div class="seite"><header>Kopf</header><nav>Menü</nav><main>Text</main><footer>Fuß</footer></div>
```
?? Was bedeutet `"kopf kopf"`?
+ Der Kopf geht über beide Spalten
- Zwei Köpfe
- Der Kopf ist doppelt so hoch
= Derselbe Name in zwei Feldern verbindet sie.
!! Baue mit areas: oben `kopf` über beide Spalten, darunter links `text` und rechts `info` (100px breit).
```start
<style>
  header, main, aside { background: gold; padding: 12px; }

</style>
<div class="seite"><header>Kopf</header><main>Text</main><aside>Info</aside></div>
```
```loesung
<style>
  header, main, aside { background: gold; padding: 12px; }
  .seite { display: grid; gap: 8px; grid-template-columns: 1fr 100px; grid-template-areas: "kopf kopf" "text info"; }
  header { grid-area: kopf; }
  main { grid-area: text; }
  aside { grid-area: info; }
</style>
<div class="seite"><header>Kopf</header><main>Text</main><aside>Info</aside></div>
```
% code /grid-template-areas/ | Benutze grid-template-areas
% js (() => { const [h, m, a] = ["header", "main", "aside"].map(q => $(q).getBoundingClientRect()); return Math.abs(h.right - a.right) < 2 && a.left > m.right && Math.abs(m.top - a.top) < 2 && m.top >= h.bottom; })() | Die Flächen liegen richtig
## position
`relative` verschiebt ein wenig und ist der Bezugspunkt. `absolute` schwebt frei, ausgerichtet am nächsten Eltern-Element mit position. `fixed` klebt am Bildschirm, `sticky` klebt erst, wenn man daran vorbeiscrollt. `z-index` sagt, was oben liegt.
```demo
<style>
  .bild { position: relative; width: 200px; height: 110px; background: gold; } /*» Bezugspunkt */
  .rabatt { position: absolute; top: 8px; right: 8px; background: crimson; color: white; padding: 4px 8px; } /*» Oben rechts */
</style>
<div class="bild">Fahrrad<span class="rabatt">-20%</span></div>
```
?? `absolute` landet ganz oben auf der Seite statt in der Karte. Warum?
+ Die Karte hat kein `position: relative`
- top fehlt
- z-index fehlt
= Dann ist die ganze Seite der Bezugspunkt.
!! Setze `.zahl` unten rechts in die Ecke von `.symbol` (0px Abstand).
```start
<style>
  .symbol { width: 100px; height: 100px; background: gold; }
  .zahl { background: crimson; color: white; }
</style>
<div class="symbol">Post<span class="zahl">3</span></div>
```
```loesung
<style>
  .symbol { width: 100px; height: 100px; background: gold; position: relative; }
  .zahl { background: crimson; color: white; position: absolute; right: 0; bottom: 0; }
</style>
<div class="symbol">Post<span class="zahl">3</span></div>
```
% js (() => { const s = $(".symbol").getBoundingClientRect(), z = $(".zahl").getBoundingClientRect(); return Math.abs(s.right - z.right) < 1 && Math.abs(s.bottom - z.bottom) < 1; })() | Unten rechts in der Ecke
## Klebende Kopfzeile
`position: sticky` mit `top: 0` bleibt beim Scrollen oben kleben, solange der Elternkasten zu sehen ist. Ohne `top` klebt nichts. Gib ihr einen Hintergrund, sonst scheint der Text durch.
```demo
<style>
  header { position: sticky; top: 0; background: gold; padding: 12px; } /*» top ist Pflicht */
  p { height: 200px; }
</style>
<header>Ich bleibe oben</header>
<p>Scroll</p><p>weiter</p><p>runter</p>
```
?? Unterschied zwischen fixed und sticky?
+ sticky nimmt erst seinen normalen Platz ein und klebt dann
- Keiner
- sticky geht nur am Handy
= fixed schwebt von Anfang an über allem.
!! Lass die Überschrift beim Scrollen oben kleben, mit Hintergrund.
```start
<style>
  p { height: 900px; }
</style>
<h2>Buchstabe A</h2>
<p>Viele Einträge</p>
```
```loesung
<style>
  p { height: 900px; }
  h2 { position: sticky; top: 0; margin: 0; background: gold; }
</style>
<h2>Buchstabe A</h2>
<p>Viele Einträge</p>
```
% js (async () => { scrollTo({ top: 300, behavior: "instant" }); await warte(80); const o = $("h2").getBoundingClientRect().top; scrollTo({ top: 0, behavior: "instant" }); return Math.abs(o) < 2; })() | Klebt beim Scrollen oben
## Überlauf
Passt der Inhalt nicht in den Kasten, sagt `overflow`, was passiert: `visible` ragt heraus, `hidden` schneidet ab, `auto` zeigt Rollbalken, wenn nötig. Mit `overflow-x: auto` baust du eine Reihe zum Wischen, `scroll-snap` lässt sie einrasten.
```demo
<style>
  .reihe { display: flex; gap: 10px; overflow-x: auto; scroll-snap-type: x mandatory; } /*» Wischen */
  .reihe div { flex: 0 0 70%; height: 90px; background: gold; scroll-snap-align: start; } /*» Schrumpft nicht */
</style>
<div class="reihe"><div>1</div><div>2</div><div>3</div></div>
```
?? Was macht `overflow: hidden`?
+ Was übersteht, ist unsichtbar
- Der Kasten verschwindet
- Der Kasten wird größer
= Damit rundet man auch Bilder in Karten mit ab.
!! `.liste` ist 120px hoch und soll innen rollen.
```start
<style>
  .liste { background: gold; }
</style>
<div class="liste"><p>1</p><p>2</p><p>3</p><p>4</p><p>5</p><p>6</p></div>
```
```loesung
<style>
  .liste { background: gold; height: 120px; overflow-y: auto; }
</style>
<div class="liste"><p>1</p><p>2</p><p>3</p><p>4</p><p>5</p><p>6</p></div>
```
% js $(".liste").offsetHeight === 120 | 120px hoch
% stil .liste overflow-y /auto|scroll/ | Man kann darin rollen
## Media Queries
`@media (max-width: 600px) { }` gilt nur auf schmalen Bildschirmen. Klüger ist es andersherum: erst fürs Handy bauen, dann mit `(min-width: 700px)` für große erweitern. `(prefers-color-scheme: dark)` erkennt das dunkle Design.
```demo
<style>
  .g { display: grid; gap: 8px; }
  .g div { background: gold; padding: 16px; }
  @media (min-width: 500px) { .g { grid-template-columns: 1fr 1fr 1fr; } } /*» Ab 500px drei Spalten */
</style>
<div class="g"><div>1</div><div>2</div><div>3</div></div>
```
?? Wann gilt `@media (min-width: 700px)`?
+ Ab 700px Breite und mehr
- Bis 700px
- Nur bei genau 700px
= min heißt mindestens.
!! Normal ist `.menu` unsichtbar (`display: none`), ab 300px Breite zeigt es sich als `flex`.
```start
<style>

</style>
<nav class="menu"><a href="#">A</a><a href="#">B</a></nav>
```
```loesung
<style>
  .menu { display: none; }
  @media (min-width: 300px) { .menu { display: flex; } }
</style>
<nav class="menu"><a href="#">A</a><a href="#">B</a></nav>
```
% code /@media\s*\(\s*min-width:\s*300px\s*\)/ | Media Query ab 300px
% code /\.menu\s*\{\s*display:\s*none/ | Normal ist es weg
% stil .menu display /flex/ | Ab 300px zu sehen
## Variablen und clamp
`--farbe: #e4572e` legt eine Variable an, `var(--farbe)` benutzt sie. In `:root` gilt sie überall. Ändert man sie an einer Stelle, ändert sich alles. `clamp(20px, 5vw, 60px)` wächst mit dem Bildschirm, aber nie unter oder über die Grenzen. `calc()` rechnet.
```demo
<style>
  :root { --haupt: #14213d; --luft: 16px; }
  .rot { --haupt: crimson; } /*» Hier drin gilt eine andere */
  .karte { background: var(--haupt); color: white; padding: var(--luft); margin-bottom: calc(var(--luft) / 2); }
  h1 { font-size: clamp(24px, 8vw, 60px); }
</style>
<h1>Mitwachsend</h1>
<div class="karte">Blau</div><div class="rot"><div class="karte">Rot</div></div>
```
?? Was ist `clamp(20px, 5vw, 40px)` auf einem 1000px breiten Bildschirm?
+ 40px
- 50px
- 20px
= 5vw wären 50, aber höchstens 40.
!! Lege in `:root` `--akzent: rgb(200, 50, 0)` an und benutze sie für die Farbe der h1 und den Hintergrund des Knopfes.
```start
<style>

</style>
<h1>Titel</h1>
<button>Los</button>
```
```loesung
<style>
  :root { --akzent: rgb(200, 50, 0); }
  h1 { color: var(--akzent); }
  button { background: var(--akzent); }
</style>
<h1>Titel</h1>
<button>Los</button>
```
% js (async () => { document.documentElement.style.setProperty("--akzent", "rgb(1, 2, 3)"); await warte(400); const ok = getComputedStyle($("h1")).color === "rgb(1, 2, 3)" && getComputedStyle($("button")).backgroundColor === "rgb(1, 2, 3)"; document.documentElement.style.removeProperty("--akzent"); return ok; })() | Beide hängen an der Variable
% js getComputedStyle(document.documentElement).getPropertyValue("--akzent").includes("200") | Die Variable hat die richtige Farbe
### Profilkarte
Eine Karte, bei der alles sitzt.
!! Baue `.karte`: 280px breit (border-box), 24px padding, runde Ecken, Schatten, in der Mitte der Seite (margin auto). Darin ein rundes Foto 96 mal 96 ohne Verzerrung, ein Name, und eine Zeile `.zahlen` mit drei Kästen nebeneinander, gleich breit.
```start
<style>

</style>
<div class="karte">
  <img src="foto/lager.webp" alt="Zelt am Abend">
  <h2>Mia Berg</h2>
  <div class="zahlen"><div>12<br>Bilder</div><div>340<br>Fans</div><div>8<br>Reisen</div></div>
</div>
```
```loesung
<style>
  body { font-family: system-ui, sans-serif; background: #e9e4d8; }
  .karte { box-sizing: border-box; width: 280px; padding: 24px; margin: 30px auto; border-radius: 18px; background: white; text-align: center; box-shadow: 0 12px 30px rgb(60 40 0 / 20%); }
  .karte img { width: 96px; height: 96px; object-fit: cover; border-radius: 50%; }
  .karte h2 { margin: 12px 0; }
  .zahlen { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; font-size: 14px; }
  .zahlen div { background: #f3efe6; border-radius: 8px; padding: 8px 0; }
</style>
<div class="karte">
  <img src="foto/lager.webp" alt="Zelt am Abend">
  <h2>Mia Berg</h2>
  <div class="zahlen"><div>12<br>Bilder</div><div>340<br>Fans</div><div>8<br>Reisen</div></div>
</div>
```
~ Erst die Karte: Breite, Luft, Ecken, Schatten, Mitte
~ Dann das Foto rund machen
~ Dann die drei Kästen mit flex oder grid
* `object-fit: cover` verhindert die Verzerrung.
% js $(".karte").offsetWidth === 280 | 280 breit
% js Math.abs($(".karte").getBoundingClientRect().left - (document.documentElement.clientWidth - 280) / 2) < 3 | In der Mitte
% stil .karte box-shadow /px/ | Mit Schatten
% js $("img").offsetWidth === 96 && getComputedStyle($("img")).objectFit === "cover" && getComputedStyle($("img")).borderTopLeftRadius === "50%" | Rundes Foto
% js (() => { const d = $$(".zahlen div"); return d[0].offsetTop === d[2].offsetTop && Math.abs(d[0].offsetWidth - d[2].offsetWidth) < 2; })() | Drei gleiche Kästen nebeneinander

# CSS: Bewegung
Weiche Übergänge und Animationen.
## transition
`transition: background .3s` macht Änderungen weich. Sie gehört an den **normalen** Zustand, nicht an `:hover`. Mehrere trennst du mit Komma. `ease-out` startet schnell und wird langsam, das wirkt am natürlichsten.
```demo
<style>
  button { background: gold; border: 0; padding: 14px 24px; transition: background .3s ease-out, transform .2s; } /*» Hier, nicht bei hover */
  button:hover { background: crimson; color: white; transform: translateY(-4px); }
</style>
<button>Fahr drüber</button>
```
?? Wo steht `transition`?
+ Bei der normalen Regel
- Nur bei :hover
- Im HTML
= Sonst ist nur der Hinweg weich, der Rückweg springt.
!! `.knopf` soll beim Drüberfahren in 0.3 Sekunden (`transform`) auf 1.1 wachsen.
```start
<style>
  .knopf { padding: 12px; }
</style>
<button class="knopf">Wachsen</button>
```
```loesung
<style>
  .knopf { padding: 12px; transition: transform .3s; }
  .knopf:hover { transform: scale(1.1); }
</style>
<button class="knopf">Wachsen</button>
```
% stil .knopf transition-duration /0\.3s/ | 0.3 Sekunden
% code /\.knopf:hover\s*\{[^}]*scale\(\s*1\.1\s*\)/ | Bei hover auf 1.1
## transform
`translate(x, y)` verschiebt, `rotate(10deg)` dreht, `scale(1.2)` vergrößert, `skew` verzerrt. Mehrere stehen hintereinander und wirken von **rechts nach links**. Der Platz im Layout bleibt gleich, darum ist es auch schnell. `transform-origin` ist der Drehpunkt.
```demo
<style>
  div { width: 80px; height: 80px; background: gold; display: inline-block; margin: 20px; }
  .a { transform: rotate(15deg); }
  .b { transform: translate(10px, 20px) scale(1.2); }
  .c { transform: rotate(20deg); transform-origin: top left; } /*» Dreht um die Ecke */
</style>
<div class="a"></div><div class="b"></div><div class="c"></div>
```
?? Verschiebt `transform` auch die Nachbarn?
+ Nein, ihr Platz bleibt gleich
- Ja
- Nur bei scale
= Darum ruckelt es nicht.
!! Dreh `.karte` um -5 Grad und verschiebe `.pfeil` 20px nach rechts.
```start
<style>
  .karte { width: 100px; padding: 20px; background: gold; }
</style>
<div class="karte">Schief</div>
<div class="pfeil">→</div>
```
```loesung
<style>
  .karte { width: 100px; padding: 20px; background: gold; transform: rotate(-5deg); }
  .pfeil { transform: translateX(20px); }
</style>
<div class="karte">Schief</div>
<div class="pfeil">→</div>
```
% js Math.abs(Math.atan2(new DOMMatrix(getComputedStyle($(".karte")).transform).b, new DOMMatrix(getComputedStyle($(".karte")).transform).a) * 180 / Math.PI + 5) < .1 | Um -5 Grad gedreht
% js Math.round(new DOMMatrix(getComputedStyle($(".pfeil")).transform).e) === 20 | 20px nach rechts
## keyframes
Mit `@keyframes name { from {} to {} }` oder Prozenten beschreibst du einen Ablauf, `animation: name 2s infinite` spielt ihn. `alternate` läuft vor und zurück, `forwards` bleibt am Ende stehen.
```demo
<style>
  @keyframes huepf {
    0%, 100% { transform: translateY(0); }
    50% { transform: translateY(-40px); }  /*» In der Mitte oben */
  }
  .ball { width: 50px; height: 50px; border-radius: 50%; background: crimson; margin-top: 60px; animation: huepf 1s ease-in-out infinite; }
</style>
<div class="ball"></div>
```
?? Was bewirkt `infinite`?
+ Die Animation läuft endlos
- Sie läuft unendlich langsam
- Sie bleibt am Ende stehen
= Ohne Angabe läuft sie einmal.
!! Lass `.rad` mit einer eigenen Animation in 2 Sekunden endlos um 360 Grad drehen, gleichmäßig (`linear`).
```start
<style>
  .rad { width: 80px; height: 80px; border: 10px dashed navy; border-radius: 50%; }
</style>
<div class="rad"></div>
```
```loesung
<style>
  @keyframes dreh { to { transform: rotate(360deg); } }
  .rad { width: 80px; height: 80px; border: 10px dashed navy; border-radius: 50%; animation: dreh 2s linear infinite; }
</style>
<div class="rad"></div>
```
% stil .rad animation-duration /^2s/ | 2 Sekunden
% stil .rad animation-iteration-count /infinite/ | Endlos
% stil .rad animation-timing-function /linear/ | Gleichmäßig
% code /@keyframes/ | Eigene Animation
## Nacheinander
Mit `animation-delay` startet etwas später. Gibst du jedem Kind eine eigene Nummer als Variable (`--i`), kommen alle schön nacheinander. `both` sorgt dafür, dass sie vorher schon unsichtbar sind.
```demo
<style>
  @keyframes rein { from { opacity: 0; transform: translateY(20px); } }
  li { animation: rein .5s both; animation-delay: calc(var(--i) * .15s); } /*» Jeder etwas später */
</style>
<ul><li style="--i:0">Eins</li><li style="--i:1">Zwei</li><li style="--i:2">Drei</li><li style="--i:3">Vier</li></ul>
```
?? Was ist die Verzögerung bei `--i: 3` und `.15s` pro Schritt?
+ 0.45 Sekunden
- 3 Sekunden
- 0.15 Sekunden
= 3 mal 0.15.
!! Drei `.punkt` blinken nacheinander: Der zweite startet nach `.2s`, der dritte nach `.4s`.
```start
<style>
  @keyframes blink { 50% { opacity: .1; } }
  .punkt { display: inline-block; width: 20px; height: 20px; border-radius: 50%; background: navy; animation: blink 1s infinite; }
</style>
<span class="punkt"></span> <span class="punkt"></span> <span class="punkt"></span>
```
```loesung
<style>
  @keyframes blink { 50% { opacity: .1; } }
  .punkt { display: inline-block; width: 20px; height: 20px; border-radius: 50%; background: navy; animation: blink 1s infinite; }
  .punkt:nth-child(2) { animation-delay: .2s; }
  .punkt:nth-child(3) { animation-delay: .4s; }
</style>
<span class="punkt"></span> <span class="punkt"></span> <span class="punkt"></span>
```
% js $$(".punkt").map(p => getComputedStyle(p).animationDelay).join() === "0s,0.2s,0.4s" | Einer nach dem anderen
## Rücksicht nehmen
Manchen wird von Bewegung schlecht. Sie stellen das am Gerät ein, und du achtest mit `@media (prefers-reduced-motion: reduce)` darauf. Bewege außerdem am besten nur `transform` und `opacity`, die laufen flüssig. `width`, `top` und Schatten ruckeln.
```demo
<style>
  @keyframes wackel { 50% { transform: rotate(8deg); } }
  .a { width: 80px; height: 80px; background: gold; animation: wackel .6s infinite; }
  @media (prefers-reduced-motion: reduce) { .a { animation: none; } } /*» Rücksicht */
</style>
<div class="a"></div>
```
?? Welche Eigenschaft bewegt sich am flüssigsten?
+ transform
- left
- width
= Der Browser muss dafür das Layout nicht neu berechnen.
!! Schalte in der Media Query für alle Elemente (`*`) Animationen und Übergänge aus.
```start
<style>
  .a { width: 80px; height: 80px; background: gold; transition: transform 1s; }
</style>
<div class="a"></div>
```
```loesung
<style>
  .a { width: 80px; height: 80px; background: gold; transition: transform 1s; }
  @media (prefers-reduced-motion: reduce) {
    * { animation: none !important; transition: none !important; }
  }
</style>
<div class="a"></div>
```
% code /@media\s*\(\s*prefers-reduced-motion:\s*reduce\s*\)\s*\{\s*\*[^{]*\{[^}]*animation/ | Animationen aus
% code /@media\s*\(\s*prefers-reduced-motion:\s*reduce\s*\)\s*\{\s*\*[^{]*\{[^}]*transition/ | Übergänge aus
