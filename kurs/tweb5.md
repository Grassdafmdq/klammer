# JavaScript auf der Seite
Elemente finden, ändern und auf Klicks hören.
## Elemente finden
`document.querySelector(".karte")` findet das **erste** passende Element, mit derselben Schreibweise wie in CSS. `querySelectorAll` findet alle. Findet es nichts, kommt `null`, und der nächste Befehl meldet einen Fehler. Das script steht darum am Ende der Seite.
```demo
<p class="a">Eins</p>
<p class="a">Zwei</p>
<script>
  const erster = document.querySelector(".a");
  erster.style.color = "crimson"; //» Nur der erste
  const alle = document.querySelectorAll(".a");
  console.log(alle.length);
</script>
```
?? Was liefert `querySelector("#gibtsnicht")`?
+ null
- undefined
- Einen Fehler
= Erst der Zugriff darauf wäre ein Fehler.
!! Färbe **alle** Elemente mit der Klasse `rot` rot (`style.color = "red"`), mit einer Schleife.
```start
<p class="rot">A</p>
<p>B</p>
<p class="rot">C</p>
<script>

</script>
```
```loesung
<p class="rot">A</p>
<p>B</p>
<p class="rot">C</p>
<script>
  for (const p of document.querySelectorAll(".rot")) {
    p.style.color = "red";
  }
</script>
```
% js $$("p").map(p => p.style.color).join() === "red,,red" | Nur die mit der Klasse
% code /querySelectorAll|getElementsByClassName/ | Finde alle
## Text und HTML ändern
`el.textContent = "..."` setzt den Text, sicher. `el.innerHTML = "<b>..."` setzt HTML. Benutze innerHTML **nie** mit Texten von Nutzern, sonst kann jemand fremden Code einschleusen (XSS).
```demo
<h1>Alt</h1>
<div id="b"></div>
<script>
  document.querySelector("h1").textContent = "Neu";
  document.querySelector("#b").innerHTML = "<em>schräg</em>"; //» Wird zu HTML
</script>
```
?? Du zeigst einen Kommentar, den jemand geschrieben hat. Was nimmst du?
+ textContent
- innerHTML
- Beides ist gleich
= textContent zeigt Tags nur an, statt sie auszuführen.
!! Setze den Text von `#name` auf `Mia` und zähle die Zahl in `#punkte` um 5 hoch (lesen, umwandeln, setzen).
```start
<p id="name">?</p>
<p id="punkte">40</p>
<script>

</script>
```
```loesung
<p id="name">?</p>
<p id="punkte">40</p>
<script>
  document.querySelector("#name").textContent = "Mia";
  const p = document.querySelector("#punkte");
  p.textContent = Number(p.textContent) + 5;
</script>
```
% js $("#name").textContent === "Mia" && $("#punkte").textContent === "45" | Beide Texte stimmen
% code /Number\(|parseInt\(|\+p|\+document/ | Wandle in eine Zahl um
## classList
Statt einzelner Stile schaltest du **Klassen** um: `el.classList.add("an")`, `remove`, `toggle`, `contains`. Wie es aussieht, steht dann in CSS, das bleibt übersichtlich.
```demo
<style>.an { background: gold; font-weight: bold; }</style>
<p id="x">Schalter</p>
<script>
  const x = document.querySelector("#x");
  x.classList.add("an");
  console.log(x.classList.contains("an"));
  x.classList.toggle("an"); //» Jetzt wieder aus
  x.classList.toggle("an", true); //» Mit true sicher an
</script>
```
?? Was macht `toggle`?
+ An, wenn aus. Aus, wenn an
- Immer an
- Löscht das Element
= Perfekt für Menüs und dunkles Design.
!! Gib nur dem dritten `li` die Klasse `aktiv` und nimm sie dem ersten weg.
```start
<style>.aktiv { background: gold; }</style>
<ul><li class="aktiv">A</li><li>B</li><li>C</li></ul>
<script>

</script>
```
```loesung
<style>.aktiv { background: gold; }</style>
<ul><li class="aktiv">A</li><li>B</li><li>C</li></ul>
<script>
  const li = document.querySelectorAll("li");
  li[0].classList.remove("aktiv");
  li[2].classList.add("aktiv");
</script>
```
% js $$("li").map(l => l.classList.contains("aktiv") ? 1 : 0).join("") === "001" | Nur C ist aktiv
% code /classList/ | Benutze classList
## Elemente bauen
`document.createElement("li")` baut ein Element, `eltern.append(el)` hängt es an, `el.remove()` löscht es. `prepend` setzt nach vorn. `replaceChildren()` ohne etwas leert einen Kasten.
```demo
<ul></ul>
<script>
  const ul = document.querySelector("ul");
  for (const n of ["Mia", "Ben"]) {
    const li = document.createElement("li");
    li.textContent = n;
    ul.append(li); //» Erst jetzt ist es zu sehen
  }
</script>
```
?? Warum sieht man ein neues Element nach createElement noch nicht?
+ Es hängt noch nirgends in der Seite
- Es ist durchsichtig
- Es braucht eine id
= append setzt es hinein.
!! Baue aus `waren` für jede ein `li` mit dem Text `Heft: 2 Euro` in die Liste.
```start
<ul></ul>
<script>
  const waren = [{ n: "Heft", p: 2 }, { n: "Stift", p: 1 }];

</script>
```
```loesung
<ul></ul>
<script>
  const waren = [{ n: "Heft", p: 2 }, { n: "Stift", p: 1 }];
  for (const w of waren) {
    const li = document.createElement("li");
    li.textContent = `${w.n}: ${w.p} Euro`;
    document.querySelector("ul").append(li);
  }
</script>
```
% js $$("li").map(l => l.textContent.trim()).join("|") === "Heft: 2 Euro|Stift: 1 Euro" | Beide Zeilen stimmen
% code /createElement|innerHTML|insertAdjacentHTML/ | Baue Elemente
## Auf Klicks hören
`el.addEventListener("click", f)` ruft f bei jedem Klick auf. Übergib die Funktion **ohne** Klammern: `f`, nicht `f()`. Mit Klammern würde sie sofort laufen, statt beim Klick.
```demo
<button>0</button>
<script>
  let n = 0;
  const b = document.querySelector("button");
  b.addEventListener("click", () => { //» Läuft bei jedem Klick
    n++;
    b.textContent = n;
  });
</script>
```
?? Was ist falsch an `addEventListener("click", zaehle())`?
+ zaehle läuft sofort, nicht beim Klick
- Nichts
- click muss groß sein
= Ohne Klammern übergibst du die Funktion selbst.
!! Baue einen Zähler: `+` erhöht, `-` verringert `#zahl`, nie unter 0.
```start
<button id="minus">-</button> <b id="zahl">0</b> <button id="plus">+</button>
<script>

</script>
```
```loesung
<button id="minus">-</button> <b id="zahl">0</b> <button id="plus">+</button>
<script>
  let n = 0;
  const zeig = () => { document.querySelector("#zahl").textContent = n; };
  document.querySelector("#plus").addEventListener("click", () => { n++; zeig(); });
  document.querySelector("#minus").addEventListener("click", () => { n = Math.max(0, n - 1); zeig(); });
</script>
```
% js (() => { const z = () => $("#zahl").textContent.trim(); $("#minus").click(); const a = z(); $("#plus").click(); $("#plus").click(); $("#minus").click(); const r = a === "0" && z() === "1"; $("#minus").click(); return r; })() | Zählt richtig, nie unter 0
## Das Ereignis-Objekt
Die Funktion bekommt ein Ereignis `e`: `e.target` ist das angeklickte Element, `e.key` die Taste, `e.clientX` die Mausposition. `e.preventDefault()` verhindert, was der Browser sonst täte, zum Beispiel das Neuladen beim Absenden.
```demo
<p>Klick in den Kasten:</p>
<div style="height: 100px; background: gold; position: relative" id="k"></div>
<script>
  document.querySelector("#k").addEventListener("click", e => {
    const p = document.createElement("i");
    p.style.cssText = `position:absolute;left:${e.offsetX - 5}px;top:${e.offsetY - 5}px;width:10px;height:10px;background:navy;border-radius:50%`; //» Punkt an der Mausstelle
    e.target.append(p);
  });
</script>
```
?? Was tut `e.preventDefault()` bei einem Formular?
+ Die Seite lädt beim Absenden nicht neu
- Es löscht das Formular
- Es prüft die Felder
= Danach kümmert sich dein JavaScript darum.
!! Beim Absenden des Formulars soll die Seite nicht neu laden, sondern `Hallo Mia` (Wert des Feldes) in `#aus` stehen.
```start
<form><input name="n" value="Mia"><button>Ok</button></form>
<p id="aus"></p>
<script>

</script>
```
```loesung
<form><input name="n" value="Mia"><button>Ok</button></form>
<p id="aus"></p>
<script>
  document.querySelector("form").addEventListener("submit", e => {
    e.preventDefault();
    document.querySelector("#aus").textContent = "Hallo " + document.querySelector("input").value;
  });
</script>
```
% js (async () => { $("input").value = "Zoe"; $("form").requestSubmit(); await warte(50); return $("#aus").textContent.trim() === "Hallo Zoe"; })() | Grüßt beim Absenden
% code /preventDefault\(\)/ | Benutze preventDefault
## input und change
`input` feuert bei **jedem** Buchstaben, `change` erst, wenn man fertig ist (Feld verlässt, Häkchen setzt). So filterst du live. Bei Häkchen liest du `el.checked`, sonst `el.value`.
```demo
<input placeholder="Tippe etwas"> <b></b>
<p><label><input type="checkbox"> Ton</label> <i>aus</i></p>
<script>
  const [text, haken] = document.querySelectorAll("input");
  text.addEventListener("input", () => { document.querySelector("b").textContent = text.value.length; }); //» Jeder Buchstabe
  haken.addEventListener("change", () => { document.querySelector("i").textContent = haken.checked ? "an" : "aus"; });
</script>
```
?? Wie liest du, ob ein Häkchen gesetzt ist?
+ `el.checked`
- `el.value`
- `el.on`
= value wäre bei Häkchen immer derselbe Text.
!! `#preis` zeigt immer Menge mal 4 (`12 Euro`), sofort beim Tippen in das Zahlenfeld.
```start
<input type="number" value="1"> <b id="preis">4 Euro</b>
<script>

</script>
```
```loesung
<input type="number" value="1"> <b id="preis">4 Euro</b>
<script>
  const m = document.querySelector("input");
  m.addEventListener("input", () => {
    document.querySelector("#preis").textContent = `${m.value * 4} Euro`;
  });
</script>
```
% js (() => { tippe("input", "7"); return $("#preis").textContent.trim() === "28 Euro"; })() | 7 Stück kosten 28 Euro
## Tasten
`keydown` meldet gedrückte Tasten, am besten am `document`. `e.key` ist das Zeichen (`"a"`, `"Enter"`, `"ArrowLeft"`), `e.code` die Stelle auf der Tastatur (`"KeyA"`). `e.ctrlKey` und `e.shiftKey` sagen, was mitgedrückt ist.
```demo
<p>Drück Tasten: <b>nichts</b></p>
<script>
  document.addEventListener("keydown", e => {
    document.querySelector("b").textContent = `${e.key} (${e.code})`; //» Zeichen und Stelle
  });
</script>
```
?? Welchen Namen hat die linke Pfeiltaste in `e.key`?
+ ArrowLeft
- left
- 37
= Zahlencodes sind veraltet.
!! Mit den Pfeiltasten links und rechts ändert sich `#x` um 10.
```start
<b id="x">50</b>
<script>

</script>
```
```loesung
<b id="x">50</b>
<script>
  let x = 50;
  document.addEventListener("keydown", e => {
    if (e.key === "ArrowLeft") x -= 10;
    if (e.key === "ArrowRight") x += 10;
    document.querySelector("#x").textContent = x;
  });
</script>
```
% js (() => { const d = k => document.body.dispatchEvent(new KeyboardEvent("keydown", { key: k, code: k, bubbles: true })); const v = +$("#x").textContent; d("ArrowRight"); d("ArrowRight"); d("ArrowLeft"); const ok = +$("#x").textContent === v + 10; d("ArrowLeft"); return ok; })() | Zwei rechts, einer links: plus 10
## Ein Zuhörer für viele
Klicks steigen von innen nach außen auf. Hör darum **einmal** an der Liste zu und frag mit `e.target.closest("li")`, was gemeint war. Das klappt auch für Einträge, die erst später dazukommen.
```demo
<ul><li>Milch</li><li>Brot</li></ul>
<button>Neu</button>
<script>
  document.querySelector("ul").addEventListener("click", e => {
    const li = e.target.closest("li"); //» Welches li war es?
    if (li) li.style.textDecoration = "line-through";
  });
  document.querySelector("button").addEventListener("click", () => {
    document.querySelector("ul").insertAdjacentHTML("beforeend", "<li>Eier</li>");
  });
</script>
```
?? Was ist der Vorteil?
+ Auch später hinzugefügte Einträge funktionieren
- Es ist bunter
- Klicks kommen doppelt
= Und es braucht nur einen Zuhörer statt hundert.
!! Ein Klick auf einen `.weg`-Knopf löscht sein `li`. Benutze **einen** Zuhörer an der Liste.
```start
<ul>
  <li>A <button class="weg">x</button></li>
  <li>B <button class="weg">x</button></li>
</ul>
<script>

</script>
```
```loesung
<ul>
  <li>A <button class="weg">x</button></li>
  <li>B <button class="weg">x</button></li>
</ul>
<script>
  document.querySelector("ul").addEventListener("click", e => {
    if (e.target.closest(".weg")) e.target.closest("li").remove();
  });
</script>
```
% js (() => { $("ul").insertAdjacentHTML("beforeend", '<li>C <button class="weg">x</button></li>'); $("li:last-child .weg").click(); $("li .weg").click(); return $$("li").map(l => l.textContent.trim()[0]).join("") === "B"; })() | Auch neue Einträge lassen sich löschen
% code /closest|target/ | Finde heraus, was angeklickt wurde
## data-Attribute
Mit `data-preis="5"` hängst du eigene Werte an ein Element. In JavaScript liest du sie mit `el.dataset.preis` (immer Text). In CSS kannst du sie auch auswählen: `[data-art="obst"]`.
```demo
<button data-preis="5" data-name="Heft">Heft</button>
<button data-preis="9" data-name="Buch">Buch</button>
<p id="s">0</p>
<script>
  let summe = 0;
  for (const b of document.querySelectorAll("button")) {
    b.addEventListener("click", () => {
      summe += Number(b.dataset.preis); //» Text zu Zahl
      document.querySelector("#s").textContent = summe;
    });
  }
</script>
```
?? Wie liest du `data-user-id`?
+ `el.dataset.userId`
- `el.dataset.user-id`
- `el.data.userId`
= Aus dem Bindestrich wird ein großer Buchstabe.
!! Zeige nur die `li`, deren `data-art` gleich `obst` ist, verstecke die anderen (`hidden = true`).
```start
<ul><li data-art="obst">Apfel</li><li data-art="brot">Toast</li><li data-art="obst">Kiwi</li></ul>
<script>

</script>
```
```loesung
<ul><li data-art="obst">Apfel</li><li data-art="brot">Toast</li><li data-art="obst">Kiwi</li></ul>
<script>
  for (const li of document.querySelectorAll("li")) {
    li.hidden = li.dataset.art !== "obst";
  }
</script>
```
% js $$("li").map(l => l.hidden ? 0 : 1).join("") === "101" | Nur Obst ist zu sehen
% code /dataset|data-art/ | Benutze data-art
## Merken
`localStorage.setItem("name", "Mia")` speichert im Browser, auch nach dem Schließen. `getItem` liest, fehlt etwas, kommt null. Es geht nur Text, für alles andere nimmst du JSON. Keine Passwörter hineinlegen!
```demo
<p>Besuche: <b></b></p>
<script>
  const n = Number(localStorage.getItem("besuche") ?? 0) + 1; //» Beim ersten Mal 0
  localStorage.setItem("besuche", n);
  document.querySelector("b").textContent = n;
</script>
```
?? Was liefert `getItem` für etwas, das nie gespeichert wurde?
+ null
- 0
- ""
= Darum die Vorgabe mit ??.
!! Der Text im Feld soll beim Tippen gespeichert und beim nächsten Laden wieder da sein.
```start
<input placeholder="Dein Name">
<script>

</script>
```
```loesung
<input placeholder="Dein Name">
<script>
  const f = document.querySelector("input");
  f.value = localStorage.getItem("name") ?? "";
  f.addEventListener("input", () => localStorage.setItem("name", f.value));
</script>
```
% js (() => { tippe("input", "Zoe"); return true; })() | Tippen klappt
% js neuladen() | Seite neu laden
% js $("input").value === "Zoe" | Nach dem Neuladen steht Zoe noch da
## Bild für Bild
`requestAnimationFrame(f)` ruft f vor dem nächsten Bild auf, etwa 60-mal pro Sekunde. f bekommt die Zeit in Millisekunden. Rechne mit der **vergangenen Zeit**, dann ist es auf jedem Gerät gleich schnell.
```demo
<div id="b" style="width: 40px; height: 40px; background: crimson; border-radius: 50%"></div>
<script>
  const b = document.querySelector("#b");
  function bild(t) {
    b.style.transform = `translateX(${100 + Math.sin(t / 500) * 100}px)`; //» t ist die Zeit
    requestAnimationFrame(bild); //» Und nochmal
  }
  requestAnimationFrame(bild);
</script>
```
?? Warum rechnet man mit der Zeit statt „pro Bild 5 Pixel“?
+ Sonst ist es auf schnellen Bildschirmen schneller
- Es ist kürzer
- Es spart Strom
= Manche Bildschirme zeigen 120 Bilder pro Sekunde.
!! Lass `#balken` in 0.4 Sekunden von 0 auf 100 Prozent Breite wachsen und dann stehen bleiben.
```start
<div style="background: #ddd"><div id="balken" style="height: 20px; background: navy; width: 0"></div></div>
<script>

</script>
```
```loesung
<div style="background: #ddd"><div id="balken" style="height: 20px; background: navy; width: 0"></div></div>
<script>
  let start;
  function bild(t) {
    start ??= t;
    const anteil = Math.min(1, (t - start) / 400);
    document.querySelector("#balken").style.width = anteil * 100 + "%";
    if (anteil < 1) requestAnimationFrame(bild);
  }
  requestAnimationFrame(bild);
</script>
```
% code /requestAnimationFrame\(/ | Benutze requestAnimationFrame
% js (async () => { await warte(900); return $("#balken").style.width === "100%"; })() | Am Ende ist er voll
### Aufgabenliste
Die berühmteste Übung im Web: eine To-do-Liste.
!! Ein Formular fügt Aufgaben hinzu (leere nicht), das Feld leert sich danach. Klick auf eine Aufgabe hakt sie ab (Klasse `fertig`). `#offen` zeigt immer, wie viele noch offen sind.
```start
<style>
  .fertig { text-decoration: line-through; opacity: .5; }
</style>
<form><input placeholder="Was ist zu tun?"><button>Dazu</button></form>
<ul></ul>
<p>Offen: <b id="offen">0</b></p>
<script>

</script>
```
```loesung
<style>
  .fertig { text-decoration: line-through; opacity: .5; }
</style>
<form><input placeholder="Was ist zu tun?"><button>Dazu</button></form>
<ul></ul>
<p>Offen: <b id="offen">0</b></p>
<script>
  const feld = document.querySelector("input");
  const liste = document.querySelector("ul");
  function zaehle() {
    document.querySelector("#offen").textContent = liste.querySelectorAll("li:not(.fertig)").length;
  }
  document.querySelector("form").addEventListener("submit", e => {
    e.preventDefault();
    const text = feld.value.trim();
    if (!text) return;
    const li = document.createElement("li");
    li.textContent = text;
    liste.append(li);
    feld.value = "";
    zaehle();
  });
  liste.addEventListener("click", e => {
    const li = e.target.closest("li");
    if (!li) return;
    li.classList.toggle("fertig");
    zaehle();
  });
</script>
```
~ Beim Absenden: nicht neu laden, Text prüfen, li bauen, Feld leeren
~ Ein Zuhörer an der Liste hakt ab
~ Eine Funktion zählt die offenen, ruf sie nach jeder Änderung auf
* `li:not(.fertig)` findet alle offenen.
% js (() => { const dazu = t => { $("input").value = t; $("form").requestSubmit(); }; dazu("Mathe"); dazu("   "); dazu("Müll"); return $$("li").length === 2 && $("input").value === ""; })() | Fügt hinzu, aber nichts Leeres
% js $("#offen").textContent.trim() === "2" | Zwei sind offen
% js (() => { $("li").click(); return $("li").classList.contains("fertig") && $("#offen").textContent.trim() === "1"; })() | Abhaken klappt und zählt mit
