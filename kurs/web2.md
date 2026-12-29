# JavaScript denkt mit
HTML ist da, CSS macht es schön, JavaScript macht es lebendig. Ab jetzt reagiert deine Seite.
## Werte und Ausgaben
JavaScript steht in einem `<script>`, am besten ganz unten. `let` legt eine Variable an, die sich ändern darf, `const` eine, die gleich bleibt. `console.log` schreibt in die Konsole. Texte in schrägen Strichen können mit `${...}` Werte enthalten.
```demo
<script>
  const name = "Mina";       //» Bleibt gleich
  let punkte = 10;           //» Darf sich ändern
  punkte = punkte + 5;
  punkte += 5;               //» Kurzform
  console.log(`${name} hat ${punkte} Punkte`); //» Schräge Striche, dann geht ${ }
  console.log(7 / 2, 7 % 2, 2 ** 10);          //» Geteilt, Rest, hoch
</script>
```
?? Wann nimmst du `const`?
+ Wenn der Name immer auf denselben Wert zeigen soll
- Für Zahlen
- Für lange Texte
= Nimm const, und let nur, wenn du später etwas Neues zuweist.
!! Ein Film dauert 134 Minuten. Rechne aus, wie viele ganze Stunden und wie viele Minuten das sind, und gib aus: `Der Film dauert 2 Stunden und 14 Minuten`.
```start
<script>
  const minuten = 134;

</script>
```
```loesung
<script>
  const minuten = 134;
  const stunden = Math.floor(minuten / 60);
  const rest = minuten % 60;
  console.log(`Der Film dauert ${stunden} Stunden und ${rest} Minuten`);
</script>
```
* `Math.floor(...)` rundet ab, `%` gibt den Rest.
* Am Ende eine Zeile mit schrägen Strichen und `${stunden}`.
% js (() => { const o = console.log; let t = ""; console.log = (...a) => { t += a.join(" ") + "\n"; }; try { (0, eval)("(()=>{" + $$("script").at(-1).textContent + "})()"); } finally { console.log = o; } return /Der Film dauert 2 Stunden und 14 Minuten/.test(t); })() | Der Satz stimmt
% js (() => { const o = console.log; let t = ""; console.log = (...a) => { t += a.join(" ") + "\n"; }; try { (0, eval)("(()=>{" + $$("script").at(-1).textContent.replace("134", "95") + "})()"); } finally { console.log = o; } return /1 Stunden und 35 Minuten/.test(t); })() | Es klappt auch mit 95 Minuten
% bild konsole
## Die Seite ändern
Mit `document.querySelector("...")` holst du dir ein Element, mit derselben Auswahl wie in CSS. Danach kannst du alles ändern: `textContent` ist der Text, `style` das Aussehen, `src` das Bild.
```demo
<h1>Guten Tag</h1>
<p class="uhr">Es ist ...</p>
<img src="foto/berge.webp" alt="Berge" width="380">
<script>
  const titel = document.querySelector("h1");       //» Wie in CSS
  titel.textContent = "Guten Morgen";                //» Neuer Text
  titel.style.color = "seagreen";                    //» Neue Farbe

  const jetzt = new Date();                          //» Datum und Uhrzeit von jetzt
  document.querySelector(".uhr").textContent =
    `Es ist ${jetzt.getHours()} Uhr ${jetzt.getMinutes()}`;
</script>
```
?? Was findet `document.querySelector(".uhr")`?
+ Das erste Element mit class="uhr"
- Alle Uhren
- Das Element mit id="uhr"
= Für alle gibt es querySelectorAll.
!! Ändere mit JavaScript: Die Überschrift heißt `Ausverkauft`, der Preis bekommt die Farbe `crimson`, und das Bild wechselt zu `foto/lager.webp`.
```start
<h1>Noch Plätze frei</h1>
<p class="preis">12 € pro Nacht</p>
<img src="foto/strand.webp" alt="Platz am Strand" width="380">
<script>

</script>
```
```loesung
<h1>Noch Plätze frei</h1>
<p class="preis">12 € pro Nacht</p>
<img src="foto/strand.webp" alt="Platz am Strand" width="380">
<script>
  document.querySelector("h1").textContent = "Ausverkauft";
  document.querySelector(".preis").style.color = "crimson";
  document.querySelector("img").src = "foto/lager.webp";
</script>
```
* Drei Zeilen, jede beginnt mit `document.querySelector(...)`.
% js $("h1").textContent.trim() === "Ausverkauft" | Neue Überschrift
% stil .preis color /rgb\(220, 20, 60\)/ | Roter Preis
% js (() => { const s = $$("script").at(-1).textContent; return /querySelector|getElement/.test(s) && /\.src\s*=/.test(s) && $("img").naturalWidth > 0; })() | Das Bild wird vom Skript gewechselt
## Auf Klicks hören
`addEventListener("click", ...)` sagt: Wenn geklickt wird, tu das. Der zweite Teil ist eine Funktion. `() => { ... }` ist die kurze Schreibweise dafür, eine **Pfeilfunktion**.
```demo
<style> button { font-size: 28px; padding: 12px 28px; border-radius: 12px; border: 3px solid #222; background: #ffd166; cursor: pointer; } </style>
<button>0 Kekse</button>
<script>
  const knopf = document.querySelector("button");
  let kekse = 0;
  knopf.addEventListener("click", () => {  //» Das passiert bei jedem Klick
    kekse++;                               //» Eins mehr
    knopf.textContent = `${kekse} Kekse`;  //» Anzeige auffrischen
  });
</script>
```
?? Warum steht `let kekse = 0` **außerhalb** der Funktion?
+ Sonst fängt es bei jedem Klick wieder bei 0 an
- Weil es kürzer ist
- Damit CSS es sieht
= In der Funktion würde die Variable jedes Mal neu entstehen.
!! Baue einen Zähler mit zwei Knöpfen: `.plus` macht 1 mehr, `.minus` 1 weniger, aber nie unter 0. Die Zahl steht in `.zahl`.
```start
<style>
  body { font: 32px sans-serif; display: flex; gap: 20px; padding: 40px; }
  button { font-size: 32px; width: 64px; }
</style>
<button class="minus">-</button>
<span class="zahl">0</span>
<button class="plus">+</button>
<script>

</script>
```
```loesung
<style>
  body { font: 32px sans-serif; display: flex; gap: 20px; padding: 40px; }
  button { font-size: 32px; width: 64px; }
</style>
<button class="minus">-</button>
<span class="zahl">0</span>
<button class="plus">+</button>
<script>
  const zahl = document.querySelector(".zahl");
  let n = 0;
  document.querySelector(".plus").addEventListener("click", () => {
    n++;
    zahl.textContent = n;
  });
  document.querySelector(".minus").addEventListener("click", () => {
    n = Math.max(0, n - 1);
    zahl.textContent = n;
  });
</script>
```
* `Math.max(0, n - 1)` wird nie kleiner als 0.
% js ($(".plus").click(), $(".plus").click(), $(".plus").click(), $(".zahl").textContent.trim() === "3") | Dreimal Plus macht 3
% js ($(".minus").click(), $(".zahl").textContent.trim() === "2") | Minus zieht eins ab
% js ((() => { for (let i = 0; i < 6; i++) $(".minus").click(); })(), $(".zahl").textContent.trim() === "0") | Nie unter 0
% js ($(".plus").click(), $(".zahl").textContent.trim() === "1") | Danach geht Plus sofort wieder
## Entscheiden
`if`, `else if` und `else` kennst du vielleicht schon. In JavaScript vergleichst du mit **drei** Gleichheitszeichen: `===`. `&&` heißt und, `||` oder, `!` nicht. Kurz geht es mit `bedingung ? ja : nein`.

Eine Funktion mit Namen schreibst du mit `function` und gibst mit `return` etwas zurück.
```demo
<h1>Ampel</h1>
<button>Weiter</button>
<script>
  function naechste(farbe) {             //» Bekommt eine Farbe ...
    if (farbe === "rot") return "gruen"; //» ... und gibt die nächste zurück
    if (farbe === "gruen") return "gelb";
    return "rot";
  }
  const code = { rot: "#d00000", gelb: "#ffba08", gruen: "#38b000" };
  let farbe = "rot";
  const titel = document.querySelector("h1");
  document.querySelector("button").addEventListener("click", () => {
    farbe = naechste(farbe);
    titel.style.background = code[farbe];              //» Wert unter diesem Namen
    titel.textContent = farbe === "gruen" ? "Fahr!" : "Warten"; //» Kurzes if
  });
</script>
```
?? Was ist der Unterschied zwischen `=` und `===`?
+ = weist zu, === vergleicht
- Keiner
- === ist genauer beim Zuweisen
= Ein einzelnes = in einem if ist einer der häufigsten Fehler.
!! Schreibe `eintritt(alter)`: unter 6 kostet es `0`, bis einschließlich 17 `5`, ab 65 `7`, sonst `10`. Der Knopf zeigt den Preis für 30 Jahre in `.preis`.
```start
<button>Preis für 30 Jahre</button>
<p class="preis"></p>
<script>
  function eintritt(alter) {

  }
</script>
```
```loesung
<button>Preis für 30 Jahre</button>
<p class="preis"></p>
<script>
  function eintritt(alter) {
    if (alter < 6) return 0;
    if (alter <= 17) return 5;
    if (alter >= 65) return 7;
    return 10;
  }
  document.querySelector("button").addEventListener("click", () => {
    document.querySelector(".preis").textContent = `${eintritt(30)} €`;
  });
</script>
```
* Von oben nach unten prüfen. Nach einem `return` ist Schluss, darum brauchst du kein `else`.
% js eintritt(5) === 0 && eintritt(0) === 0 | Kleine Kinder sind frei
% js eintritt(6) === 5 && eintritt(17) === 5 | Kinder zahlen 5
% js eintritt(18) === 10 && eintritt(64) === 10 | Erwachsene zahlen 10
% js eintritt(65) === 7 | Ab 65 kostet es 7
% bild $("button").click()
% js ($("button").click(), /10/.test($(".preis").textContent)) | Der Knopf zeigt den Preis
## Eingaben lesen
Was in einem Feld steht, liegt in `value`, und zwar **immer als Text**. Zum Rechnen machst du mit `Number(...)` eine Zahl daraus. Das Ereignis `input` kommt bei jedem Tastendruck, so rechnet die Seite sofort mit.
```demo
<style> body { font: 20px sans-serif; padding: 24px; } input { font: inherit; width: 100px; } </style>
<label>Hundejahre: <input type="number" value="4" min="0"></label>
<p>Das sind etwa <strong></strong> Menschenjahre.</p>
<script>
  const feld = document.querySelector("input");
  const aus = document.querySelector("strong");
  function rechne() {
    const jahre = Number(feld.value);  //» Text wird Zahl
    aus.textContent = jahre * 7;
  }
  feld.addEventListener("input", rechne); //» Bei jeder Änderung
  rechne();                               //» Einmal gleich am Anfang
</script>
```
?? Was ergibt `"5" + 1`?
+ "51"
- 6
- Einen Fehler
= Mit Text klebt + zusammen. Darum erst Number(...) benutzen.
!! Baue einen Umrechner: Tippt man in `.celsius` eine Zahl, steht in `.fahrenheit` sofort das Ergebnis (`c * 1.8 + 32`), auf eine Stelle gerundet. Über 30 Grad wird der Hintergrund der Seite `tomato`, sonst `lightblue`.
```start
<label>Celsius <input class="celsius" type="number" value="20"></label>
<p><span class="fahrenheit"></span> Grad Fahrenheit</p>
<script>

</script>
```
```loesung
<label>Celsius <input class="celsius" type="number" value="20"></label>
<p><span class="fahrenheit"></span> Grad Fahrenheit</p>
<script>
  const c = document.querySelector(".celsius");
  const f = document.querySelector(".fahrenheit");
  function rechne() {
    const grad = Number(c.value);
    f.textContent = (grad * 1.8 + 32).toFixed(1);
    document.body.style.background = grad > 30 ? "tomato" : "lightblue";
  }
  c.addEventListener("input", rechne);
  rechne();
</script>
```
* `zahl.toFixed(1)` rundet auf eine Stelle und macht Text daraus.
% js Number($(".fahrenheit").textContent) === 68 | 20 Grad sind schon am Anfang umgerechnet
% js (tippe(".celsius", "36.6"), $(".fahrenheit").textContent.trim() === "97.9") | 36.6 Grad sind 97.9
% stil body background-color /rgb\(255, 99, 71\)/ | Heiß ist tomatenrot
% js (tippe(".celsius", "0"), Number($(".fahrenheit").textContent) === 32 && stil("body", "background-color") === "rgb(173, 216, 230)") | Kalt ist hellblau
## Listen und Schleifen
Ein **Array** ist eine Liste: `["a", "b"]`. `push` hängt an, `length` ist die Anzahl, gezählt wird ab 0. `for (const x of liste)` geht alles durch. Neue Elemente baust du mit `document.createElement` und hängst sie mit `append` ein.
```demo
<ul></ul>
<script>
  const planeten = ["Merkur", "Venus", "Erde"];
  planeten.push("Mars");                      //» Hinten anhängen
  const ul = document.querySelector("ul");
  for (const p of planeten) {                 //» Jeden einmal
    const li = document.createElement("li");  //» Neues Element, noch nirgends
    li.textContent = p;
    if (p === "Erde") li.style.fontWeight = "bold";
    ul.append(li);                            //» Jetzt steht es auf der Seite
  }
  console.log(planeten.length, planeten[0], planeten.at(-1)); //» Anzahl, erster, letzter
</script>
```
?? Was ist `liste[1]`?
+ Der zweite Eintrag
- Der erste Eintrag
- Die Anzahl
= Gezählt wird ab 0.
!! Baue aus der Liste farbige Kacheln: für jede Farbe ein `div` mit der Klasse `kachel`, dem passenden Hintergrund und dem Namen als Text, alles in `.palette`.
```start
<style>
  .palette { display: flex; gap: 8px; flex-wrap: wrap; font-family: sans-serif; }
  .kachel { width: 120px; height: 120px; padding: 10px; border-radius: 8px; box-sizing: border-box; }
</style>
<div class="palette"></div>
<script>
  const farben = ["coral", "gold", "turquoise", "orchid", "yellowgreen"];

</script>
```
```loesung
<style>
  .palette { display: flex; gap: 8px; flex-wrap: wrap; font-family: sans-serif; }
  .kachel { width: 120px; height: 120px; padding: 10px; border-radius: 8px; box-sizing: border-box; }
</style>
<div class="palette"></div>
<script>
  const farben = ["coral", "gold", "turquoise", "orchid", "yellowgreen"];
  const palette = document.querySelector(".palette");
  for (const farbe of farben) {
    const kachel = document.createElement("div");
    kachel.className = "kachel";
    kachel.style.background = farbe;
    kachel.textContent = farbe;
    palette.append(kachel);
  }
</script>
```
* Die Klasse setzt du mit `kachel.className = "kachel"`.
% js $$(".palette .kachel").map(k => k.textContent.trim()).join() === "coral,gold,turquoise,orchid,yellowgreen" | Fünf Kacheln mit Namen
% js stil(".kachel", "background-color") === "rgb(255, 127, 80)" && getComputedStyle($$(".kachel")[1]).backgroundColor === "rgb(255, 215, 0)" | Jede hat ihre Farbe
% code /for\s*\(|forEach|\.map\(/ | Mit einer Schleife gebaut
## Klassen umschalten
Statt viele Stile einzeln zu setzen, schaltest du nur eine **Klasse** um und überlässt CSS den Rest. `classList.toggle("an")` macht sie an oder aus, `add` und `remove` tun nur eins davon. So baut man Menüs, dunkle Themen und Aufklapper.
```demo
<style>
  body { font-family: Georgia, serif; padding: 24px; background: #fffdf5; color: #222; transition: background .3s, color .3s; }
  body.dunkel { background: #161a1d; color: #f5f3f4; }     /*» Nur wenn body die Klasse hat */
  .antwort { max-height: 0; overflow: hidden; transition: max-height .3s; }
  .offen .antwort { max-height: 120px; }                   /*» Aufgeklappt */
  button { font: inherit; padding: 8px 14px; }
</style>
<button class="licht">Licht aus</button>
<div class="frage">
  <button>Darf ich meinen Hund mitbringen?</button>
  <p class="antwort">Ja, wenn er die Katze in Ruhe lässt.</p>
</div>
<script>
  document.querySelector(".licht").addEventListener("click", () => {
    const an = document.body.classList.toggle("dunkel");  //» Gibt zurück, ob sie jetzt da ist
    document.querySelector(".licht").textContent = an ? "Licht an" : "Licht aus";
  });
  const frage = document.querySelector(".frage");
  frage.querySelector("button").addEventListener("click", () => frage.classList.toggle("offen"));
</script>
```
?? Was macht `classList.toggle("offen")`, wenn die Klasse schon da ist?
+ Es nimmt sie weg
- Nichts
- Es fügt sie doppelt hinzu
= Umschalten heißt: an wird aus, aus wird an.
!! Baue ein Handymenü: Ein Klick auf `.menue` öffnet und schließt die `nav` (Klasse `offen`). Klickt man auf einen Link darin, schließt sie sich. `aria-expanded` am Knopf ist `"true"` oder `"false"`, damit Vorleseprogramme Bescheid wissen.
```start
<style>
  body { margin: 0; font-family: sans-serif; }
  nav { display: none; background: #1d3557; padding: 12px 20px; }
  nav a { display: block; color: white; padding: 12px 0; }

  .menue { font-size: 18px; padding: 12px 18px; margin: 12px; }
</style>
<button class="menue" aria-expanded="false">Menü</button>
<nav>
  <a href="#a">Start</a>
  <a href="#b">Kurse</a>
  <a href="#c">Kontakt</a>
</nav>
<script>

</script>
```
```loesung
<style>
  body { margin: 0; font-family: sans-serif; }
  nav { display: none; background: #1d3557; padding: 12px 20px; }
  nav a { display: block; color: white; padding: 12px 0; }
  nav.offen { display: block; }
  .menue { font-size: 18px; padding: 12px 18px; margin: 12px; }
</style>
<button class="menue" aria-expanded="false">Menü</button>
<nav>
  <a href="#a">Start</a>
  <a href="#b">Kurse</a>
  <a href="#c">Kontakt</a>
</nav>
<script>
  const knopf = document.querySelector(".menue");
  const nav = document.querySelector("nav");
  function setze(offen) {
    nav.classList.toggle("offen", offen);
    knopf.setAttribute("aria-expanded", offen);
  }
  knopf.addEventListener("click", () => setze(!nav.classList.contains("offen")));
  nav.addEventListener("click", e => {
    if (e.target.closest("a")) setze(false);
  });
</script>
```
* `toggle("offen", wert)` mit zweitem Wert setzt genau auf an oder aus.
* Ein Zuhörer an `nav` reicht für alle Links. `e.target` ist das, was angeklickt wurde.
% js stil("nav", "display") === "none" | Am Anfang ist das Menü zu
% js ($(".menue").click(), stil("nav", "display") !== "none" && $(".menue").getAttribute("aria-expanded") === "true") | Ein Klick öffnet es
% js ($(".menue").click(), stil("nav", "display") === "none" && $(".menue").getAttribute("aria-expanded") === "false") | Noch ein Klick schließt es
% js ($(".menue").click(), $("nav a").click(), stil("nav", "display") === "none") | Ein Link schließt es auch
% bild $(".menue").click()
### Taschenrechner
!! Baue einen Taschenrechner, der aussieht wie ein echter und richtig rechnet.
~ Ein Feld `.anzeige` und Tasten als `button` mit den Texten `0` bis `9`, `+`, `-`, `*`, `/`, `.`, `=` und `C`
~ Tasten in einem Raster mit 4 Spalten
~ Rechnen mit mehreren Zahlen hintereinander: `5 + 3 * 2 =` darf von links nach rechts `16` oder nach Punkt vor Strich `11` ergeben
~ `C` löscht alles, danach steht `0` da
~ Geteilt durch 0 zeigt `Fehler`
~ Auch die Tastatur funktioniert
```start
<style>
  * { box-sizing: border-box; }
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; font-family: sans-serif; }

</style>
<div class="rechner">
  <div class="anzeige">0</div>
  <div class="tasten"></div>
</div>
<script>

</script>
```
```loesung
<style>
  * { box-sizing: border-box; }
  body { margin: 0; min-height: 100vh; display: grid; place-items: center; font-family: sans-serif; background: #d9c9a5; }
  .rechner { width: 320px; background: #2f3e46; padding: 20px; border-radius: 22px; box-shadow: 0 14px 0 #1b2529; }
  .anzeige {
    background: #cad2a5; color: #1b2529; font: 700 40px/1 "Courier New", monospace;
    height: 76px; padding: 18px 14px; margin-bottom: 18px; border-radius: 8px;
    text-align: right; overflow: hidden; box-shadow: inset 0 4px 0 rgb(0 0 0 / .18);
  }
  .tasten { display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; }
  .tasten button {
    height: 58px; border: 0; border-radius: 10px; font: 700 24px sans-serif; cursor: pointer;
    background: #f4f1de; color: #2f3e46; box-shadow: 0 5px 0 #b9b59b; transition: transform .06s, box-shadow .06s;
  }
  .tasten button:active { transform: translateY(5px); box-shadow: none; }
  .tasten .op { background: #84a98c; box-shadow: 0 5px 0 #52796f; }
  .tasten .c { background: #e76f51; color: white; box-shadow: 0 5px 0 #a8452c; }
  .tasten .gleich { background: #e9c46a; box-shadow: 0 5px 0 #b08d3c; }
</style>
<div class="rechner">
  <div class="anzeige">0</div>
  <div class="tasten"></div>
</div>
<script>
  const anzeige = document.querySelector(".anzeige");
  const tasten = document.querySelector(".tasten");

  let zahl = "0";      // was gerade getippt wird
  let speicher = null; // Ergebnis bis hierher
  let op = null;
  let neu = true;      // die nächste Ziffer beginnt eine neue Zahl

  function rechne(a, b, op) {
    if (op === "+") return a + b;
    if (op === "-") return a - b;
    if (op === "*") return a * b;
    return a / b;
  }
  function schoen(n) {
    return Number.isFinite(n) ? String(Number(n.toPrecision(10))) : "Fehler";
  }
  function druecke(t) {
    if (t === "C") {
      zahl = "0"; speicher = null; op = null; neu = true;
    } else if ("0123456789".includes(t)) {
      zahl = neu || zahl === "0" ? t : zahl + t;
      neu = false;
    } else if (t === ".") {
      if (neu) zahl = "0";
      if (!zahl.includes(".")) zahl += ".";
      neu = false;
    } else {
      if (op && !neu) speicher = rechne(speicher, Number(zahl), op);
      else speicher = Number(zahl);
      zahl = schoen(speicher);
      op = t === "=" ? null : t;
      neu = true;
      if (zahl === "Fehler") { anzeige.textContent = zahl; zahl = "0"; speicher = null; op = null; return; }
    }
    anzeige.textContent = zahl;
  }

  for (const t of "C/*-789+456.1230=") {
    const b = document.createElement("button");
    b.textContent = t;
    if ("+-*/".includes(t)) b.className = "op";
    if (t === "C") b.className = "c";
    if (t === "=") b.className = "gleich";
    b.addEventListener("click", () => druecke(t));
    tasten.append(b);
  }
  document.querySelector(".gleich").style.gridColumn = "span 3";

  addEventListener("keydown", e => {
    const t = e.key === "Enter" ? "=" : e.key === "Escape" ? "C" : e.key === "," ? "." : e.key;
    if (t.length === 1 && "0123456789+-*/.=C".includes(t)) { e.preventDefault(); druecke(t); }
  });
</script>
```
* Merke dir drei Dinge: die Zahl, die gerade getippt wird (als Text), das Ergebnis bisher und das letzte Rechenzeichen.
* Alle Tasten laufen durch **eine** Funktion. Dann ist die Tastatur danach geschenkt.
* Geteilt durch 0 ergibt `Infinity`. `Number.isFinite(n)` erkennt das.
% js ["0","1","2","3","4","5","6","7","8","9","+","-","*","/",".","=","C"].every(t => $$("button").some(b => b.textContent.trim() === t)) | Alle Tasten sind da
% js (() => { const d = t => { for (const z of t) $$("button").find(b => b.textContent.trim() === z).click(); }; window.d = d; d("C12+30="); return $(".anzeige").textContent.trim() === "42"; })() | 12 + 30 = 42
% js (d("C5+3*2="), ["16", "11"].includes($(".anzeige").textContent.trim())) | 5 + 3 * 2 geht hintereinander
% js (d("C1.5*4="), $(".anzeige").textContent.trim() === "6") | 1.5 * 4 = 6
% js (d("C.1+.2="), $(".anzeige").textContent.trim() === "0.3") | 0.1 + 0.2 zeigt sauber 0.3
% js (d("C7/0="), /fehler/i.test($(".anzeige").textContent)) | Geteilt durch 0 zeigt Fehler
% js (d("C"), $(".anzeige").textContent.trim() === "0") | C löscht alles
% js (() => { for (const key of ["8", "*", "8", "Enter"]) (document.activeElement || document.body).dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true })); return $(".anzeige").textContent.trim() === "64"; })() | Die Tastatur geht auch
% js (() => { const r = $$("button").slice(0, 4).map(b => Math.round(b.getBoundingClientRect().top)); return r.every(y => y === r[0]); })() | Vier Tasten pro Reihe
% bild (() => { for (const t of "12.5*8") $$("button").find(b => b.textContent === t).click(); })()

# Daten und Ideen
Shops, Playlists, Ranglisten: Fast jede Seite zeigt Daten. Hier lernst du, damit umzugehen.
## Objekte
Ein **Objekt** hält zusammen, was zusammengehört: `{ name: "Mina", punkte: 40 }`. An die Werte kommst du mit einem Punkt. Eine Liste aus Objekten ist das wichtigste Muster überhaupt. Mit `innerHTML` und schrägen Strichen machst du daraus HTML.
```demo
<style> article { border-left: 8px solid var(--f); padding: 8px 16px; margin: 12px 0; font-family: sans-serif; } </style>
<main></main>
<script>
  const songs = [                                  //» Eine Liste aus Objekten
    { titel: "Nordlicht", dauer: 201, farbe: "#7209b7" },
    { titel: "Asphalt", dauer: 174, farbe: "#f3722c" },
  ];
  songs[1].dauer = 180;                            //» Wert ändern
  const zeit = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, "0")}`; //» 180 wird 3:00
  let html = "";
  for (const s of songs) {
    html += `<article style="--f:${s.farbe}"><h2>${s.titel}</h2>${zeit(s.dauer)}</article>`;
  }
  document.querySelector("main").innerHTML = html; //» Alles auf einmal einsetzen
</script>
```
?? Wie bekommst du den Titel des ersten Songs?
+ songs[0].titel
- songs.titel[0]
- songs[1].titel
= Erst den Eintrag aus der Liste, dann den Wert aus dem Objekt.
!! Zeige die Tiere als Karten in `main`: für jedes ein `article` mit dem Namen in `h2` und dem Satz `Wohnt in Gehege 3`. Ist ein Tier gerade `krank`, bekommt das `article` die Klasse `krank`.
```start
<style>
  body { font-family: sans-serif; }
  main { display: flex; gap: 12px; }
  article { background: #e9f5db; padding: 4px 20px 16px; border-radius: 10px; }
  .krank { background: #ffccd5; }
</style>
<main></main>
<script>
  const tiere = [
    { name: "Otter Olli", gehege: 3, krank: false },
    { name: "Lama Luis", gehege: 7, krank: true },
    { name: "Eule Edda", gehege: 1, krank: false },
  ];

</script>
```
```loesung
<style>
  body { font-family: sans-serif; }
  main { display: flex; gap: 12px; }
  article { background: #e9f5db; padding: 4px 20px 16px; border-radius: 10px; }
  .krank { background: #ffccd5; }
</style>
<main></main>
<script>
  const tiere = [
    { name: "Otter Olli", gehege: 3, krank: false },
    { name: "Lama Luis", gehege: 7, krank: true },
    { name: "Eule Edda", gehege: 1, krank: false },
  ];
  let html = "";
  for (const t of tiere) {
    html += `<article class="${t.krank ? "krank" : ""}">
      <h2>${t.name}</h2>
      Wohnt in Gehege ${t.gehege}
    </article>`;
  }
  document.querySelector("main").innerHTML = html;
</script>
```
* Die Klasse: `class="${t.krank ? "krank" : ""}"`
% js $$("main article h2").map(h => h.textContent.trim()).join() === "Otter Olli,Lama Luis,Eule Edda" | Alle drei Tiere sind da
% js /Wohnt in Gehege 7/.test($$("article")[1].textContent) | Das Gehege steht dabei
% js $$("article.krank").length === 1 && $$("article")[1].classList.contains("krank") | Nur Luis ist als krank markiert
## map, filter, sort
Drei Werkzeuge ersetzen fast alle Schleifen: `map` macht aus jedem Eintrag etwas Neues, `filter` behält nur, was passt, `sort` ordnet. `reduce` rechnet alles zu einem Wert zusammen. Du kannst sie aneinanderhängen und liest den Code dann fast wie einen Satz.
```demo
<pre></pre>
<script>
  const kinder = [
    { name: "Ada", alter: 9, punkte: 31 },
    { name: "Ben", alter: 12, punkte: 27 },
    { name: "Cem", alter: 11, punkte: 44 },
  ];
  const zeilen = kinder
    .filter(k => k.alter > 10)                 //» Nur die über 10
    .sort((a, b) => b.punkte - a.punkte)       //» Größte zuerst
    .map(k => `${k.name}: ${k.punkte}`);       //» Aus jedem wird ein Text
  const summe = kinder.reduce((s, k) => s + k.punkte, 0); //» Beginnt bei 0
  document.querySelector("pre").textContent = zeilen.join("\n") + `\nZusammen: ${summe}`;
</script>
```
?? Was gibt `[1, 2, 3].map(n => n * 2)`?
+ [2, 4, 6]
- [1, 2, 3]
- 12
= map macht aus jedem Eintrag einen neuen, die Anzahl bleibt.
!! Schreibe `guenstige(liste, maximal)`: Sie gibt die **Namen** aller Spiele zurück, die höchstens `maximal` kosten, das billigste zuerst. Zeige das Ergebnis für 20 als Liste in `ul`.
```start
<ul></ul>
<script>
  const spiele = [
    { name: "Drachenschach", preis: 24 },
    { name: "Würfelpiraten", preis: 12 },
    { name: "Stapelturm", preis: 19 },
    { name: "Nachtexpress", preis: 45 },
    { name: "Quartett", preis: 5 },
  ];
  function guenstige(liste, maximal) {

  }
</script>
```
```loesung
<ul></ul>
<script>
  const spiele = [
    { name: "Drachenschach", preis: 24 },
    { name: "Würfelpiraten", preis: 12 },
    { name: "Stapelturm", preis: 19 },
    { name: "Nachtexpress", preis: 45 },
    { name: "Quartett", preis: 5 },
  ];
  function guenstige(liste, maximal) {
    return liste
      .filter(s => s.preis <= maximal)
      .sort((a, b) => a.preis - b.preis)
      .map(s => s.name);
  }
  document.querySelector("ul").innerHTML = guenstige(spiele, 20).map(n => `<li>${n}</li>`).join("");
</script>
```
* Reihenfolge: erst `filter`, dann `sort`, zum Schluss `map`.
* Kleinste zuerst: `(a, b) => a.preis - b.preis`
% js guenstige(spiele, 20).join() === "Quartett,Würfelpiraten,Stapelturm" | Für 20 stimmt es
% js guenstige([{ name: "A", preis: 3 }, { name: "B", preis: 1 }], 3).join() === "B,A" | Auch mit anderen Spielen, höchstens heißt: genau so viel ist erlaubt
% js spiele[0].name === "Drachenschach" && spiele.length === 5 | Die Liste selbst bleibt unverändert
% js $$("ul li").map(l => l.textContent.trim()).join() === "Quartett,Würfelpiraten,Stapelturm" | Die Liste steht auf der Seite
## Suchen und Filtern
Jetzt kommt alles zusammen. Das Muster heißt **Zustand und Zeichnen**: Merke dir in Variablen, was gerade gilt (Suchtext, Sortierung). Eine Funktion `zeige()` baut daraus die Seite. Bei jeder Änderung rufst du einfach wieder `zeige()` auf. So arbeiten auch die großen Werkzeuge wie React.
```demo
<style> body { font-family: sans-serif; } input { font-size: 18px; padding: 8px; } li { padding: 4px 0; } </style>
<input placeholder="Stadt suchen">
<ul></ul>
<script>
  const staedte = ["Kiel", "Köln", "Krakau", "Kapstadt", "Lima", "Lissabon", "Oslo"];
  let suche = "";                                          //» Der Zustand
  function zeige() {                                       //» Baut die Liste aus dem Zustand
    const treffer = staedte.filter(s => s.toLowerCase().includes(suche.toLowerCase())); //» Groß und klein ist egal
    document.querySelector("ul").innerHTML =
      treffer.map(s => `<li>${s}</li>`).join("") || "<li>Nichts gefunden</li>"; //» Leer? Dann ein Hinweis
  }
  document.querySelector("input").addEventListener("input", e => {
    suche = e.target.value;                                //» Zustand ändern ...
    zeige();                                               //» ... und neu zeichnen
  });
  zeige();
</script>
```
?? Was ist der Vorteil von Zustand und Zeichnen?
+ Die Seite passt immer zu den Daten, weil sie jedes Mal daraus gebaut wird
- Man braucht kein HTML mehr
- Es verbraucht weniger Strom
= Du musst nie überlegen, was gerade noch auf der Seite steht.
!! Baue einen Filter für Filme: Das Suchfeld sucht im Titel, mit den Knöpfen wählst du die Art (`alle`, `lustig`, `gruselig`). Beides gilt **gleichzeitig**. Der gewählte Knopf hat die Klasse `an`. Jeder Film ist ein `li`.
```start
<style> body { font-family: sans-serif; padding: 20px; } button, input { font-size: 16px; padding: 8px 14px; } .an { background: #222; color: white; } </style>
<input placeholder="Titel suchen">
<button class="an" data-art="alle">Alle</button>
<button data-art="lustig">Lustig</button>
<button data-art="gruselig">Gruselig</button>
<ul></ul>
<script>
  const filme = [
    { titel: "Der Keller", art: "gruselig" },
    { titel: "Opa im All", art: "lustig" },
    { titel: "Keller voller Enten", art: "lustig" },
    { titel: "Nebelhaus", art: "gruselig" },
  ];
  let suche = "";
  let art = "alle";

</script>
```
```loesung
<style> body { font-family: sans-serif; padding: 20px; } button, input { font-size: 16px; padding: 8px 14px; } .an { background: #222; color: white; } </style>
<input placeholder="Titel suchen">
<button class="an" data-art="alle">Alle</button>
<button data-art="lustig">Lustig</button>
<button data-art="gruselig">Gruselig</button>
<ul></ul>
<script>
  const filme = [
    { titel: "Der Keller", art: "gruselig" },
    { titel: "Opa im All", art: "lustig" },
    { titel: "Keller voller Enten", art: "lustig" },
    { titel: "Nebelhaus", art: "gruselig" },
  ];
  let suche = "";
  let art = "alle";
  const knoepfe = document.querySelectorAll("button");

  function zeige() {
    const treffer = filme
      .filter(f => art === "alle" || f.art === art)
      .filter(f => f.titel.toLowerCase().includes(suche.toLowerCase()));
    document.querySelector("ul").innerHTML = treffer.map(f => `<li>${f.titel}</li>`).join("");
    for (const k of knoepfe) k.classList.toggle("an", k.dataset.art === art);
  }
  document.querySelector("input").addEventListener("input", e => {
    suche = e.target.value;
    zeige();
  });
  for (const k of knoepfe) {
    k.addEventListener("click", () => {
      art = k.dataset.art;
      zeige();
    });
  }
  zeige();
</script>
```
* `data-art="lustig"` liest du mit `knopf.dataset.art`.
* Zwei `filter` hintereinander: erst die Art, dann der Text.
% js $$("li").length === 4 | Am Anfang sieht man alle
% js (tippe("input", "keller"), $$("li").length === 2) | Suchen geht, groß und klein ist egal
% js ($("[data-art=lustig]").click(), $$("li").length === 1 && /Enten/.test($("li").textContent)) | Suche und Art gelten zusammen
% js $("[data-art=lustig]").classList.contains("an") && $$("button.an").length === 1 | Der gewählte Knopf ist markiert
% js (tippe("input", ""), $("[data-art=alle]").click(), $$("li").length === 4) | Zurück zu allen
## Merken
Lädst du die Seite neu, ist alles weg. `localStorage` merkt sich Text im Browser, auch nach dem Schließen. Für Listen und Objekte machst du mit `JSON.stringify` Text daraus und mit `JSON.parse` wieder Daten. `??` heißt: Wenn da nichts ist, nimm das hier.
```demo
<style> body { font: 22px sans-serif; padding: 30px; } button { font: inherit; } </style>
<p>Du warst schon <strong></strong> mal hier.</p>
<button>Vergessen</button>
<script>
  let besuche = Number(localStorage.getItem("besuche") ?? 0); //» Noch nichts da? Dann 0
  besuche++;
  localStorage.setItem("besuche", besuche);                   //» Name und Wert
  document.querySelector("strong").textContent = besuche;
  document.querySelector("button").addEventListener("click", () => localStorage.removeItem("besuche")); //» Löschen

  const plan = { tag: "Mo", kurse: ["Judo", "Chor"] };
  const text = JSON.stringify(plan);                          //» Objekt wird Text
  console.log(text, JSON.parse(text).kurse[1]);               //» und wieder zurück
</script>
```
?? Warum brauchst du `JSON.stringify`?
+ localStorage kann nur Text speichern
- Damit es geheim bleibt
- Damit es schneller geht
= Ein Objekt würde sonst als [object Object] gespeichert.
!! Der Notizzettel soll sich merken, was man schreibt: Bei jeder Eingabe speicherst du unter dem Namen `notiz`. Beim Laden steht der Text wieder da. Drücke zum Testen zweimal auf Start.
```start
<style> textarea { width: 90%; height: 200px; font: 20px Georgia, serif; background: #fff9c4; padding: 16px; border: 0; } </style>
<textarea placeholder="Schreib was"></textarea>
<script>
  const feld = document.querySelector("textarea");

</script>
```
```loesung
<style> textarea { width: 90%; height: 200px; font: 20px Georgia, serif; background: #fff9c4; padding: 16px; border: 0; } </style>
<textarea placeholder="Schreib was"></textarea>
<script>
  const feld = document.querySelector("textarea");
  feld.value = localStorage.getItem("notiz") ?? "";
  feld.addEventListener("input", () => {
    localStorage.setItem("notiz", feld.value);
  });
</script>
```
* Zwei Teile: beim Start `feld.value = localStorage.getItem("notiz") ?? ""`, beim Tippen `setItem`.
% js $("textarea").value === "" | Beim ersten Mal ist der Zettel leer
% js (tippe("textarea", "Brot kaufen"), localStorage.getItem("notiz") === "Brot kaufen") | Beim Tippen wird gespeichert
% js neuladen() | Seite neu laden
% js $("textarea").value === "Brot kaufen" | Nach dem Neuladen ist der Text noch da
% bild tippe("textarea", "Brot kaufen\nOma anrufen\nSchlüssel suchen")
## Zeit
`setTimeout(f, 2000)` ruft `f` einmal nach 2 Sekunden auf, `setInterval(f, 1000)` jede Sekunde wieder. Beide geben eine Nummer zurück, mit der du sie stoppst: `clearInterval(nummer)`. Verlass dich bei Uhren nicht auf das Zählen, sondern auf die echte Zeit: `Date.now()` in Millisekunden.
```demo
<style> body { font: 700 90px "Courier New", monospace; text-align: center; padding-top: 60px; } </style>
<div>0.0</div>
<script>
  const start = Date.now();                          //» Startzeit merken
  const uhr = document.querySelector("div");
  const nummer = setInterval(() => {                 //» 10 mal pro Sekunde
    const s = (Date.now() - start) / 1000;           //» Wirklich vergangene Zeit
    uhr.textContent = s.toFixed(1);
    if (s >= 10) { clearInterval(nummer); uhr.textContent = "Ende"; } //» Anhalten
  }, 100);
</script>
```
?? Wie hältst du ein `setInterval` an?
+ clearInterval mit der Nummer, die es zurückgegeben hat
- stopInterval()
- Es hört von selbst auf
= Merke dir die Nummer in einer Variable.
!! Baue einen Eierwecker: `.start` zählt in `.rest` von 3 herunter (3, 2, 1), danach steht dort `Fertig!`. Ein zweiter Klick während des Zählens darf keinen zweiten Zähler starten.
```start
<style> body { font: 40px sans-serif; text-align: center; padding: 40px; } button { font: inherit; } </style>
<p class="rest">3</p>
<button class="start">Start</button>
<script>

</script>
```
```loesung
<style> body { font: 40px sans-serif; text-align: center; padding: 40px; } button { font: inherit; } </style>
<p class="rest">3</p>
<button class="start">Start</button>
<script>
  const rest = document.querySelector(".rest");
  let nummer = null;
  document.querySelector(".start").addEventListener("click", () => {
    if (nummer) return;
    let n = 3;
    rest.textContent = n;
    nummer = setInterval(() => {
      n--;
      rest.textContent = n > 0 ? n : "Fertig!";
      if (n <= 0) {
        clearInterval(nummer);
        nummer = null;
      }
    }, 1000);
  });
</script>
```
* Merke dir die Nummer. Solange sie da ist, läuft der Wecker: `if (nummer) return;`
% js (async () => { $(".start").click(); $(".start").click(); await warte(1250); return $(".rest").textContent.trim() === "2"; })() | Nach einer Sekunde steht 2 da, auch bei zwei Klicks
% js (async () => { await warte(2150); return /fertig/i.test($(".rest").textContent); })() | Nach drei Sekunden ist er fertig
% js (async () => { await warte(1100); return /fertig/i.test($(".rest").textContent); })() | Danach zählt nichts weiter
## Daten laden
Echte Seiten holen ihre Daten von einem Server. `fetch` fragt an, die Antwort kommt **später**. Mit `await` wartest du darauf, ohne dass die Seite einfriert. `await` geht nur in einer `async`-Funktion. Netze fallen aus, darum gehört `try`/`catch` dazu.

In der App liegt `foto/orte.json` für dich bereit, eine Liste mit Ausflugszielen.
```demo
<style> body { font-family: sans-serif; } .fehler { color: crimson; } </style>
<p class="status">Lade ...</p>
<ul></ul>
<script>
  async function lade() {                                    //» async: hier darf man warten
    const status = document.querySelector(".status");
    try {
      const antwort = await fetch("foto/orte.json");         //» Warten, bis die Antwort kommt
      if (!antwort.ok) throw new Error("Server sagt nein");  //» Zum Beispiel 404
      const orte = await antwort.json();                     //» Text wird zu Daten
      document.querySelector("ul").innerHTML = orte.map(o => `<li>${o.name}: ${o.text}</li>`).join("");
      status.textContent = `${orte.length} Orte geladen`;
    } catch (f) {                                            //» Falls irgendetwas schiefgeht
      status.textContent = "Das hat nicht geklappt: " + f.message;
      status.className = "fehler";
    }
  }
  lade();
</script>
```
?? Was macht `await`?
+ Es wartet auf das Ergebnis, während die Seite benutzbar bleibt
- Es hält den ganzen Browser an
- Es macht den Code schneller
= Nur diese Funktion pausiert, alles andere läuft weiter.
!! Lade `foto/orte.json` und zeige alle Orte als Karten in `main`: ein `article` mit Bild (`bild`, mit `alt`), Name und `15 min`. Sortiere nach `minuten`, der nächste zuerst. Bis die Daten da sind, steht `Lade` in `main`.
```start
<style>
  body { font-family: Georgia, serif; margin: 20px; }
  main { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 14px; }
  article img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; }
  h2 { font-size: 20px; margin: 6px 0 0; }
</style>
<main>Lade</main>
<script>

</script>
```
```loesung
<style>
  body { font-family: Georgia, serif; margin: 20px; }
  main { display: grid; grid-template-columns: repeat(auto-fit, minmax(170px, 1fr)); gap: 14px; }
  article img { width: 100%; aspect-ratio: 4 / 3; object-fit: cover; }
  h2 { font-size: 20px; margin: 6px 0 0; }
</style>
<main>Lade</main>
<script>
  async function lade() {
    const main = document.querySelector("main");
    try {
      const antwort = await fetch("foto/orte.json");
      const orte = await antwort.json();
      orte.sort((a, b) => a.minuten - b.minuten);
      main.innerHTML = orte.map(o => `
        <article>
          <img src="${o.bild}" alt="${o.name}">
          <h2>${o.name}</h2>
          ${o.minuten} min
        </article>`).join("");
    } catch {
      main.textContent = "Leider keine Verbindung.";
    }
  }
  lade();
</script>
```
* Der Name des Bildes steht schon in den Daten: `src="${o.bild}"`.
% js (async () => { await warte(300); return $$("main article").length === 5; })() | Fünf Karten
% js $("article h2, article h3").textContent.trim() === "Hafen" && /5 min/.test($("article").textContent) | Der nächste Ort zuerst
% js (async () => { await warte(200); return $$("article img").length === 5 && $$("article img").every(b => b.alt); })() | Jede Karte hat ein beschriebenes Bild
% code /await\s+fetch|fetch\([^)]*\)\s*\.then/ | Mit `fetch` geladen
### Aufgabenliste
!! Eine App, die du wirklich benutzen kannst: Aufgaben eintragen, abhaken, löschen, und nach dem Neuladen ist alles noch da.
~ Ein Formular mit Feld und Knopf. Enter geht auch. Leere Aufgaben werden nicht angenommen
~ Jede Aufgabe ist ein `li` mit einem Häkchen, dem Text und einem Knopf `.weg`
~ Erledigte bekommen die Klasse `fertig` und werden durchgestrichen
~ Eine Zeile `.offen` zeigt, wie viele noch offen sind: `2 offen`
~ Alles liegt in `localStorage` und ist nach dem Neuladen wieder da
~ Tippt jemand `<b>Hallo</b>`, erscheint genau dieser Text und kein fettes Wort
```start
<style>
  * { box-sizing: border-box; }
  body { margin: 0; min-height: 100vh; font-family: "Trebuchet MS", sans-serif; }

</style>
<main>
  <h1>Heute</h1>
  <form>
    <input placeholder="Was steht an?" aria-label="Neue Aufgabe">
    <button>Dazu</button>
  </form>
  <ul></ul>
  <p class="offen"></p>
</main>
<script>
  let aufgaben = [];

</script>
```
```loesung
<style>
  * { box-sizing: border-box; }
  body { margin: 0; min-height: 100vh; font-family: "Trebuchet MS", sans-serif; background: #ff9f1c; color: #2b2118; padding: 40px 16px; }
  main { max-width: 520px; margin: 0 auto; background: #fffdf7; padding: 30px 30px 20px 64px; position: relative; box-shadow: 8px 10px 0 rgb(0 0 0 / .15); }
  main::before { content: ""; position: absolute; left: 46px; top: 0; bottom: 0; border-left: 2px solid #ef8a8a; }
  h1 { font: 700 44px Georgia, serif; margin: 0 0 18px; }
  form { display: flex; gap: 8px; margin-bottom: 14px; }
  input:not([type=checkbox]) { flex: 1; min-width: 0; font: inherit; font-size: 18px; padding: 10px 12px; border: 2px solid #2b2118; background: white; }
  form button { font: inherit; font-weight: 700; padding: 0 18px; border: 2px solid #2b2118; background: #2ec4b6; cursor: pointer; }
  ul { list-style: none; padding: 0; margin: 0; }
  li { display: flex; align-items: center; gap: 12px; min-height: 52px; border-bottom: 1px solid #cfe3f0; font-size: 19px; }
  li label { flex: 1; display: flex; gap: 12px; align-items: center; cursor: pointer; overflow-wrap: anywhere; }
  li input { width: 22px; height: 22px; accent-color: #2ec4b6; }
  .fertig span { text-decoration: line-through; opacity: .45; }
  .weg { border: 0; background: none; font-size: 24px; cursor: pointer; color: #b23a48; padding: 6px 10px; }
  .offen { color: #7a6a5a; }
</style>
<main>
  <h1>Heute</h1>
  <form>
    <input placeholder="Was steht an?" aria-label="Neue Aufgabe">
    <button>Dazu</button>
  </form>
  <ul></ul>
  <p class="offen"></p>
</main>
<script>
  let aufgaben = JSON.parse(localStorage.getItem("aufgaben") ?? "[]");
  const liste = document.querySelector("ul");
  const feld = document.querySelector("form input");

  function zeige() {
    localStorage.setItem("aufgaben", JSON.stringify(aufgaben));
    liste.innerHTML = "";
    aufgaben.forEach((a, i) => {
      const li = document.createElement("li");
      li.classList.toggle("fertig", a.fertig);
      li.innerHTML = `<label><input type="checkbox"><span></span></label><button class="weg" aria-label="Löschen">×</button>`;
      li.querySelector("span").textContent = a.text; // textContent: HTML bleibt einfacher Text
      const haken = li.querySelector("input");
      haken.checked = a.fertig;
      haken.addEventListener("change", () => {
        a.fertig = haken.checked;
        zeige();
      });
      li.querySelector(".weg").addEventListener("click", () => {
        aufgaben.splice(i, 1);
        zeige();
      });
      liste.append(li);
    });
    const n = aufgaben.filter(a => !a.fertig).length;
    document.querySelector(".offen").textContent = n ? `${n} offen` : "0 offen, alles geschafft";
  }

  document.querySelector("form").addEventListener("submit", e => {
    e.preventDefault(); // sonst lädt die Seite neu
    const text = feld.value.trim();
    if (!text) return;
    aufgaben.push({ text, fertig: false });
    feld.value = "";
    zeige();
  });
  zeige();
</script>
```
* Der Zustand ist eine Liste aus `{ text, fertig }`. Jede Änderung: Liste ändern, dann `zeige()`.
* Beim Formular hörst du auf `submit` und rufst `e.preventDefault()` auf.
* Fremden Text immer mit `textContent` einsetzen, nie mit `innerHTML`. Sonst könnte jemand Code einschleusen.
* Speichere in `zeige()`, dann vergisst du es nie.
% js (() => { window.neu = t => { tippe("form input", t); $("form").requestSubmit(); }; neu("Müll raus"); neu("Flöte üben"); neu("   "); return $$("ul li").length === 2; })() | Zwei Aufgaben, leere werden ignoriert
% js $("form input").value.trim() === "" || $("form input").value === "   " | Das Feld ist danach leer
% js /2 offen/.test($(".offen").textContent) | Zeigt 2 offen
% js ($("li input[type=checkbox]").click(), $$("li.fertig").length === 1 && /1 offen/.test($(".offen").textContent)) | Abhaken funktioniert
% js neuladen() | Seite neu laden
% js $$("ul li").length === 2 && $$("li.fertig").length === 1 && $("li input[type=checkbox]").checked | Nach dem Neuladen ist alles noch da
% js ($(".weg").click(), $$("ul li").length === 1 && /Flöte/.test($("li").textContent)) | Löschen trifft die richtige
% js (tippe("form input", "<b>Hallo</b>"), $("form").requestSubmit(), !$("li b") && $$("li").at(-1).textContent.includes("<b>Hallo</b>")) | HTML wird als Text gezeigt
% bild (() => { for (const t of ["Müll raus", "Flöte üben", "Oma anrufen", "Fahrrad flicken"]) { tippe("form input", t); $("form").requestSubmit(); } $("li input[type=checkbox]").click(); })()

# Spiele im Browser
Auf einer Leinwand malst du 60 Bilder pro Sekunde. Mehr braucht ein Spiel nicht.
## Die Leinwand
`canvas` ist eine Leinwand aus Pixeln. Mit `getContext("2d")` bekommst du den Pinsel. Erst die Farbe wählen (`fillStyle`), dann malen: `fillRect(x, y, breite, hoehe)`. Kreise sind Bögen: `arc(x, y, radius, 0, Math.PI * 2)`. Links oben ist 0,0 und y wächst nach **unten**.
```demo
<canvas width="600" height="360"></canvas>
<script>
  const c = document.querySelector("canvas").getContext("2d"); //» Der Pinsel
  c.fillStyle = "#1d3557";
  c.fillRect(0, 0, 600, 360);                 //» x, y, Breite, Höhe
  c.fillStyle = "#f1faee";
  c.beginPath();                              //» Neue Form anfangen
  c.arc(470, 90, 40, 0, Math.PI * 2);         //» Mitte, Radius, ganzer Kreis
  c.fill();
  for (let i = 0; i < 9; i++) {               //» 9 Häuser
    const h = 80 + (i * 67) % 120;
    c.fillStyle = "#0b1b2b";
    c.fillRect(i * 68, 360 - h, 60, h);
    c.fillStyle = "#ffd166";
    c.fillRect(i * 68 + 14, 360 - h + 16, 12, 14); //» Ein Fenster
  }
  c.font = "700 28px Georgia";
  c.fillText("Gute Nacht", 24, 44);           //» Text, x, y
</script>
```
?? Wo liegt der Punkt 0, 0?
+ Links oben
- In der Mitte
- Links unten
= Und nach unten wird y größer.
!! Male eine Zielscheibe in die Mitte (300, 180): fünf Kreise mit den Radien 150, 120, 90, 60, 30, abwechselnd `#d62828` und `#ffffff`, außen rot.
```start
<canvas width="600" height="360"></canvas>
<script>
  const c = document.querySelector("canvas").getContext("2d");
  c.fillStyle = "#a8dadc";
  c.fillRect(0, 0, 600, 360);

</script>
```
```loesung
<canvas width="600" height="360"></canvas>
<script>
  const c = document.querySelector("canvas").getContext("2d");
  c.fillStyle = "#a8dadc";
  c.fillRect(0, 0, 600, 360);
  for (let i = 0; i < 5; i++) {
    c.fillStyle = i % 2 === 0 ? "#d62828" : "#ffffff";
    c.beginPath();
    c.arc(300, 180, 150 - i * 30, 0, Math.PI * 2);
    c.fill();
  }
</script>
```
* Von außen nach innen malen, sonst verdeckt der große Kreis die kleinen.
* Vor jedem Kreis `beginPath()`.
% js (() => { window.px = (x, y) => [...$("canvas").getContext("2d").getImageData(x, y, 1, 1).data].slice(0, 3).join(); return px(300, 180) === "214,40,40"; })() | Die Mitte ist rot
% js px(345, 180) === "255,255,255" && px(300, 75) === "255,255,255" | Der vierte und zweite Ring sind weiß
% js px(375, 180) === "214,40,40" && px(300, 45) === "214,40,40" | Der dritte und erste Ring sind rot
% js px(480, 180) === "168,218,220" | Außen ist der Hintergrund
## Bewegung
Ein Spiel ist eine Schleife: Alles ein Stück bewegen, Leinwand leeren, neu malen, von vorn. `requestAnimationFrame(schleife)` ruft deine Funktion vor jedem Bild auf und gibt ihr die Zeit. Rechne mit der Zeit zwischen zwei Bildern (`dt`), dann läuft das Spiel auf jedem Gerät gleich schnell.
```demo
<canvas width="600" height="360"></canvas>
<script>
  const c = document.querySelector("canvas").getContext("2d");
  let x = 80, y = 60, vx = 260, vy = 0;       //» Ort und Tempo in Pixel pro Sekunde
  let vorher = performance.now();
  function schleife(jetzt) {
    const dt = Math.min((jetzt - vorher) / 1000, 0.05); //» Sekunden seit dem letzten Bild
    vorher = jetzt;
    vy += 900 * dt;                           //» Schwerkraft macht schneller nach unten
    x += vx * dt; y += vy * dt;
    if (y > 330) { y = 330; vy = -vy * 0.88; }  //» Aufprall: umdrehen, etwas langsamer
    if (x < 30 || x > 570) vx = -vx;
    x = Math.max(30, Math.min(570, x));
    c.fillStyle = "#ffe8d6"; c.fillRect(0, 0, 600, 360); //» Altes Bild wegwischen
    c.fillStyle = "#cb997e"; c.beginPath(); c.arc(x, y, 30, 0, 7); c.fill();
    requestAnimationFrame(schleife);          //» Nächstes Bild bitte
  }
  requestAnimationFrame(schleife);
</script>
```
?? Warum rechnest du mit `dt`?
+ Damit das Spiel auf schnellen und langsamen Geräten gleich läuft
- Damit es ruckelt
- Weil canvas das verlangt
= Tempo mal Zeit ist Weg, egal wie viele Bilder das Gerät schafft.
!! Lass ein Auto (Rechteck 80 mal 36, `#e63946`) mit 200 Pixeln pro Sekunde nach rechts fahren, auf der Höhe y = 220. Ist es rechts ganz draußen, kommt es links wieder herein. Merke dir den Ort in `x`, Start bei 0.
```start
<canvas width="600" height="360"></canvas>
<script>
  const c = document.querySelector("canvas").getContext("2d");
  let x = 0;
  let vorher = performance.now();
  function schleife(jetzt) {

    c.fillStyle = "#8ecae6"; c.fillRect(0, 0, 600, 360);
    c.fillStyle = "#495057"; c.fillRect(0, 240, 600, 60);

    requestAnimationFrame(schleife);
  }
  requestAnimationFrame(schleife);
</script>
```
```loesung
<canvas width="600" height="360"></canvas>
<script>
  const c = document.querySelector("canvas").getContext("2d");
  let x = 0;
  let vorher = performance.now();
  function schleife(jetzt) {
    const dt = Math.min((jetzt - vorher) / 1000, 0.05);
    vorher = jetzt;
    x += 200 * dt;
    if (x > 600) x = -80;

    c.fillStyle = "#8ecae6"; c.fillRect(0, 0, 600, 360);
    c.fillStyle = "#495057"; c.fillRect(0, 240, 600, 60);
    c.fillStyle = "#e63946"; c.fillRect(x, 220, 80, 36);
    requestAnimationFrame(schleife);
  }
  requestAnimationFrame(schleife);
</script>
```
* Ganz draußen heißt `x > 600`. Links ganz draußen ist `-80`.
% js (async () => { const a = x, t = performance.now(); await warte(500); const v = (x - a) / ((performance.now() - t) / 1000); return v > 90 && v < 260; })() | Es fährt mit etwa 200 Pixeln pro Sekunde
% js (async () => { x = 598; await warte(250); return x < 60 && x >= -81; })() | Rechts raus, links wieder rein
% js (async () => { x = 200; await warte(60); const d = $("canvas").getContext("2d").getImageData(0, 230, 600, 1).data; let n = 0; for (let i = 0; i < 2400; i += 4) if (d[i] === 230 && d[i + 1] === 57) n++; return n > 70 && n < 90; })() | Das Auto ist zu sehen
% bild (async () => { x = 240; })()
## Tasten und Finger
`keydown` und `keyup` melden Tasten, `e.key` sagt welche. Merke dir in einem Set, was gerade **gedrückt ist**, und frage das in der Schleife ab. Dann läuft die Figur flüssig. Für Handys gibt es `pointerdown` und `pointermove`: Das gilt für Finger, Stift und Maus zugleich.
```demo
<canvas width="600" height="360" style="touch-action:none;max-width:100%"></canvas>
<p>Pfeiltasten, oder zieh mit dem Finger</p>
<script>
  const leinwand = document.querySelector("canvas"), c = leinwand.getContext("2d");
  const tasten = new Set();                                  //» Was ist gerade gedrückt?
  addEventListener("keydown", e => { tasten.add(e.key); if (e.key.startsWith("Arrow")) e.preventDefault(); }); //» Sonst scrollt die Seite
  addEventListener("keyup", e => tasten.delete(e.key));
  let x = 300, y = 180, vorher = 0;
  leinwand.addEventListener("pointermove", e => {
    if (!e.buttons) return;                                  //» Nur wenn gedrückt wird
    const r = leinwand.getBoundingClientRect();
    x = (e.clientX - r.left) * 600 / r.width;                //» Von der Seite auf die Leinwand umrechnen
    y = (e.clientY - r.top) * 360 / r.height;
  });
  function schleife(t) {
    const dt = Math.min((t - vorher) / 1000, .05); vorher = t;
    if (tasten.has("ArrowLeft")) x -= 300 * dt;
    if (tasten.has("ArrowRight")) x += 300 * dt;
    if (tasten.has("ArrowUp")) y -= 300 * dt;
    if (tasten.has("ArrowDown")) y += 300 * dt;
    c.fillStyle = "#606c38"; c.fillRect(0, 0, 600, 360);
    c.fillStyle = "#fefae0"; c.beginPath(); c.arc(x, y, 22, 0, 7); c.fill();
    requestAnimationFrame(schleife);
  }
  requestAnimationFrame(schleife);
</script>
```
?? Warum ein Set und nicht direkt bei `keydown` bewegen?
+ Beim Gedrückthalten kommt keydown erst einmal, dann nach einer Pause ruckelig
- Ein Set ist kleiner
- keydown funktioniert nicht im Browser
= Mit dem Set fragst du in jedem Bild ab, was gerade gilt.
!! Steuere den Schläger `x` (100 breit, unten bei y = 330) mit den Pfeiltasten, 400 Pixel pro Sekunde, und mit dem Finger oder der Maus (Mitte des Schlägers folgt). Er bleibt immer ganz im Bild (0 bis 500).
```start
<canvas width="600" height="360" style="touch-action:none;max-width:100%"></canvas>
<script>
  const leinwand = document.querySelector("canvas"), c = leinwand.getContext("2d");
  let x = 250, vorher = performance.now();

  function schleife(t) {
    const dt = Math.min((t - vorher) / 1000, .05); vorher = t;

    c.fillStyle = "#003049"; c.fillRect(0, 0, 600, 360);
    c.fillStyle = "#fcbf49"; c.fillRect(x, 330, 100, 14);
    requestAnimationFrame(schleife);
  }
  requestAnimationFrame(schleife);
</script>
```
```loesung
<canvas width="600" height="360" style="touch-action:none;max-width:100%"></canvas>
<script>
  const leinwand = document.querySelector("canvas"), c = leinwand.getContext("2d");
  let x = 250, vorher = performance.now();
  const tasten = new Set();
  addEventListener("keydown", e => tasten.add(e.key));
  addEventListener("keyup", e => tasten.delete(e.key));
  leinwand.addEventListener("pointermove", e => {
    const r = leinwand.getBoundingClientRect();
    x = (e.clientX - r.left) * 600 / r.width - 50;
  });

  function schleife(t) {
    const dt = Math.min((t - vorher) / 1000, .05); vorher = t;
    if (tasten.has("ArrowLeft")) x -= 400 * dt;
    if (tasten.has("ArrowRight")) x += 400 * dt;
    x = Math.max(0, Math.min(500, x));

    c.fillStyle = "#003049"; c.fillRect(0, 0, 600, 360);
    c.fillStyle = "#fcbf49"; c.fillRect(x, 330, 100, 14);
    requestAnimationFrame(schleife);
  }
  requestAnimationFrame(schleife);
</script>
```
* Begrenzen in einer Zeile: `x = Math.max(0, Math.min(500, x));`
* Damit die Mitte folgt, ziehst du die halbe Breite ab: `- 50`.
% js (async () => { window.taste = (art, key) => window.dispatchEvent(new KeyboardEvent(art, { key, bubbles: true })); const a = x; taste("keydown", "ArrowRight"); await warte(250); taste("keyup", "ArrowRight"); await warte(40); const b = x; await warte(100); return b > a + 30 && x === b; })() | Rechts bewegt, Loslassen stoppt
% js (async () => { taste("keydown", "ArrowLeft"); await warte(1500); taste("keyup", "ArrowLeft"); return x === 0; })() | Links ist bei 0 Schluss
% js (async () => { const r = $("canvas").getBoundingClientRect(); $("canvas").dispatchEvent(new PointerEvent("pointermove", { clientX: r.left + r.width / 2, clientY: r.top + 20, buttons: 1, bubbles: true })); await warte(60); return Math.abs(x - 250) < 3; })() | Der Finger steuert auch
## Treffer
Zwei Kreise berühren sich, wenn der Abstand ihrer Mitten kleiner ist als beide Radien zusammen. `Math.hypot(dx, dy)` rechnet den Abstand aus. Bei Rechtecken prüfst du, ob sie sich in **beiden** Richtungen überlappen. Viele Dinge hältst du in einem Array und löschst Getroffene mit `filter`.
```demo
<canvas width="600" height="360" style="max-width:100%"></canvas>
<script>
  const l = document.querySelector("canvas"), c = l.getContext("2d");
  const zufall = (a, b) => a + Math.random() * (b - a);
  let blasen = Array.from({ length: 14 }, () => ({ x: zufall(30, 570), y: zufall(40, 320), r: zufall(14, 34) })); //» 14 Stück
  let punkte = 0;
  function male() {
    c.fillStyle = "#e0fbfc"; c.fillRect(0, 0, 600, 360);
    for (const b of blasen) { c.fillStyle = "#3d5a8099"; c.beginPath(); c.arc(b.x, b.y, b.r, 0, 7); c.fill(); }
    c.fillStyle = "#293241"; c.font = "700 22px sans-serif"; c.fillText(`${punkte} zerplatzt`, 16, 30);
  }
  l.addEventListener("pointerdown", e => {
    const r = l.getBoundingClientRect(), x = (e.clientX - r.left) * 600 / r.width, y = (e.clientY - r.top) * 360 / r.height;
    const vorher = blasen.length;
    blasen = blasen.filter(b => Math.hypot(b.x - x, b.y - y) > b.r);  //» Behalte, was NICHT getroffen ist
    punkte += vorher - blasen.length;
    male();
  });
  male();
</script>
```
?? Wann berühren sich zwei Kreise mit Radius 10 und 20?
+ Wenn ihre Mitten weniger als 30 auseinander sind
- Wenn sie gleich groß sind
- Wenn ihre Mitten weniger als 10 auseinander sind
= Beide Radien zusammen sind die Grenze.
!! Schreibe `kreise(a, b)` (beide haben `x`, `y`, `r`) und `kasten(a, b)` (beide haben `x`, `y`, `b`, `h`). Beide geben `true` zurück, wenn sie sich überlappen. Bloßes Aneinanderstoßen zählt nicht.
```start
<p>Die Tests laufen beim Prüfen. Probiere in der Konsole:</p>
<script>
  function kreise(a, b) {

  }
  function kasten(a, b) {

  }
  console.log(kreise({ x: 0, y: 0, r: 10 }, { x: 20, y: 0, r: 15 }));
</script>
```
```loesung
<p>Die Tests laufen beim Prüfen. Probiere in der Konsole:</p>
<script>
  function kreise(a, b) {
    return Math.hypot(a.x - b.x, a.y - b.y) < a.r + b.r;
  }
  function kasten(a, b) {
    return a.x < b.x + b.b && b.x < a.x + a.b && a.y < b.y + b.h && b.y < a.y + a.h;
  }
  console.log(kreise({ x: 0, y: 0, r: 10 }, { x: 20, y: 0, r: 15 }));
</script>
```
* Kästen: Das linke Ende des einen muss vor dem rechten Ende des anderen liegen, und umgekehrt. Dasselbe für oben und unten.
% js kreise({ x: 0, y: 0, r: 10 }, { x: 20, y: 0, r: 15 }) === true && kreise({ x: 0, y: 0, r: 5 }, { x: 30, y: 40, r: 44 }) === false | Kreise stimmen
% js kreise({ x: 0, y: 0, r: 10 }, { x: 20, y: 0, r: 10 }) === false | Berühren allein zählt nicht
% js kasten({ x: 0, y: 0, b: 10, h: 10 }, { x: 5, y: 5, b: 10, h: 10 }) === true && kasten({ x: 0, y: 0, b: 100, h: 100 }, { x: 40, y: 40, b: 5, h: 5 }) === true | Überlappen und Drinsein wird erkannt
% js kasten({ x: 0, y: 0, b: 10, h: 10 }, { x: 5, y: 50, b: 10, h: 10 }) === false && kasten({ x: 0, y: 0, b: 10, h: 10 }, { x: 10, y: 0, b: 10, h: 10 }) === false | Nur in einer Richtung reicht nicht
% bild konsole
### Schlange
!! Der Klassiker, komplett von dir, für Tastatur und Handy.
~ Spielfeld auf einer Leinwand als Raster. Die Schlange läuft in festen Schritten von selbst
~ Pfeiltasten lenken, auf dem Handy wischen. Direkt umdrehen geht nicht
~ Futter macht die Schlange länger und gibt einen Punkt, neues Futter erscheint nie auf der Schlange
~ Wand oder eigener Körper beendet das Spiel, ein Knopf `.nochmal` startet neu
~ `.punkte` zeigt die Punkte, `.rekord` den Rekord aus `localStorage`
~ Mit jedem Futter wird sie etwas schneller
```start
<style>
  body { margin: 0; min-height: 100vh; display: grid; place-content: center; justify-items: center; font-family: sans-serif; }

</style>
<p>Punkte <b class="punkte">0</b> Rekord <b class="rekord">0</b></p>
<canvas width="480" height="480"></canvas>
<button class="nochmal" hidden>Nochmal</button>
<script>
  const c = document.querySelector("canvas").getContext("2d");
  const N = 16, G = 30; // 16 mal 16 Felder, jedes 30 Pixel

</script>
```
```loesung
<style>
  body { margin: 0; min-height: 100vh; display: grid; place-content: center; justify-items: center; gap: 12px; font-family: "Trebuchet MS", sans-serif; background: #283618; color: #fefae0; }
  p { margin: 0; display: flex; gap: 28px; font-size: 20px; }
  .feld { position: relative; }
  canvas { display: block; width: min(92vw, 78vh, 480px); height: auto; border-radius: 10px; touch-action: none; }
  .nochmal { position: absolute; inset: 0; margin: auto; width: 190px; height: 64px; font: 700 22px inherit; border: 0; border-radius: 10px; background: #bc4749; color: white; cursor: pointer; }
  .nochmal[hidden] { display: none; }
</style>
<p><span>Punkte <b class="punkte">0</b></span> <span>Rekord <b class="rekord">0</b></span></p>
<div class="feld">
  <canvas width="480" height="480"></canvas>
  <button class="nochmal" hidden>Nochmal</button>
</div>
<script>
  const leinwand = document.querySelector("canvas"), c = leinwand.getContext("2d");
  const knopf = document.querySelector(".nochmal");
  const N = 16, G = 30;
  let schlange, richtung, geplant, futter, punkte, lebt, uhr;
  let rekord = Number(localStorage.getItem("schlange") ?? 0);

  function neuesFutter() {
    const frei = [];
    for (let x = 0; x < N; x++) for (let y = 0; y < N; y++)
      if (!schlange.some(s => s.x === x && s.y === y)) frei.push({ x, y });
    futter = frei[Math.floor(Math.random() * frei.length)];
  }
  function start() {
    schlange = [{ x: 5, y: 8 }, { x: 4, y: 8 }, { x: 3, y: 8 }];
    richtung = { x: 1, y: 0 };
    geplant = [];
    punkte = 0;
    lebt = true;
    knopf.hidden = true;
    neuesFutter();
    male();
    clearTimeout(uhr);
    uhr = setTimeout(schritt, 400);
  }
  function lenke(x, y) {
    const letzte = geplant.at(-1) ?? richtung;
    if (x === -letzte.x && y === -letzte.y) return; // nicht direkt umdrehen
    if (geplant.length < 2) geplant.push({ x, y });
  }
  function schritt() {
    if (geplant.length) {
      const g = geplant.shift();
      if (g.x !== -richtung.x || g.y !== -richtung.y) richtung = g;
    }
    const kopf = { x: schlange[0].x + richtung.x, y: schlange[0].y + richtung.y };
    const frisst = futter && kopf.x === futter.x && kopf.y === futter.y;
    if (!frisst) schlange.pop(); // das Ende rückt nach, außer sie frisst
    if (kopf.x < 0 || kopf.y < 0 || kopf.x >= N || kopf.y >= N || schlange.some(s => s.x === kopf.x && s.y === kopf.y)) {
      lebt = false;
      knopf.hidden = false;
      return;
    }
    schlange.unshift(kopf);
    if (frisst) {
      punkte++;
      if (punkte > rekord) {
        rekord = punkte;
        localStorage.setItem("schlange", rekord);
      }
      neuesFutter();
    }
    male();
    uhr = setTimeout(schritt, Math.max(70, 170 - punkte * 5));
  }
  function male() {
    document.querySelector(".punkte").textContent = punkte;
    document.querySelector(".rekord").textContent = rekord;
    for (let x = 0; x < N; x++) for (let y = 0; y < N; y++) {
      c.fillStyle = (x + y) % 2 ? "#a7c957" : "#9bbd4d";
      c.fillRect(x * G, y * G, G, G);
    }
    if (futter) {
      c.fillStyle = "#bc4749";
      c.beginPath(); c.arc((futter.x + .5) * G, (futter.y + .55) * G, G * .38, 0, 7); c.fill();
      c.strokeStyle = "#583101"; c.lineWidth = 3;
      c.beginPath(); c.moveTo((futter.x + .5) * G, (futter.y + .25) * G); c.lineTo((futter.x + .62) * G, (futter.y + .05) * G); c.stroke();
    }
    c.lineCap = c.lineJoin = "round"; c.strokeStyle = "#386641"; c.lineWidth = G * .78;
    c.beginPath();
    for (const s of schlange) c.lineTo((s.x + .5) * G, (s.y + .5) * G);
    c.stroke();
    const k = schlange[0];
    for (const s of [-1, 1]) {
      const ax = (k.x + .5 + richtung.x * .12 + richtung.y * .2 * s) * G, ay = (k.y + .5 + richtung.y * .12 + richtung.x * .2 * s) * G;
      c.fillStyle = "white"; c.beginPath(); c.arc(ax, ay, 5, 0, 7); c.fill();
      c.fillStyle = "black"; c.beginPath(); c.arc(ax + richtung.x * 2, ay + richtung.y * 2, 2.5, 0, 7); c.fill();
    }
  }

  const wege = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] };
  addEventListener("keydown", e => {
    if (wege[e.key]) { e.preventDefault(); lenke(...wege[e.key]); }
  });
  let finger = null;
  leinwand.addEventListener("pointerdown", e => { finger = [e.clientX, e.clientY]; });
  leinwand.addEventListener("pointermove", e => {
    if (!finger) return;
    const dx = e.clientX - finger[0], dy = e.clientY - finger[1];
    if (Math.hypot(dx, dy) < 24) return;
    if (Math.abs(dx) > Math.abs(dy)) lenke(Math.sign(dx), 0); else lenke(0, Math.sign(dy));
    finger = [e.clientX, e.clientY];
  });
  addEventListener("pointerup", () => { finger = null; });
  knopf.addEventListener("click", start);
  start();
</script>
```
* Die Schlange ist ein Array aus Feldern, der Kopf vorn. Ein Schritt: vorn ein Feld dazu (`unshift`), hinten eins weg (`pop`). Beim Fressen lässt du das Wegnehmen aus.
* Für den Takt nimm `setTimeout`, das sich selbst wieder aufruft. So kannst du die Zeit jedes Mal ändern.
* Suche für neues Futter erst alle freien Felder, dann wähle eines davon.
% el canvas | Es gibt eine Leinwand
% js (async () => { const b = () => $("canvas").toDataURL(); const a = b(); await warte(900); return b() !== a; })() | Die Schlange läuft von selbst
% js (async () => { const nk = $(".nochmal"); const zu = () => nk.hidden || getComputedStyle(nk).display === "none"; for (let i = 0; i < 60 && zu(); i++) await warte(100); return !zu(); })() | An der Wand ist Schluss, der Knopf erscheint
% js (async () => { $(".nochmal").click(); await warte(700); return getComputedStyle($(".nochmal")).display === "none" || $(".nochmal").hidden; })() | Nochmal startet neu
% js $(".punkte").textContent.trim() !== "" && $(".rekord").textContent.trim() !== "" | Punkte und Rekord werden angezeigt
% code /localStorage/ | Der Rekord wird gemerkt
% code /pointer|touch/ | Wischen auf dem Handy
% code /Arrow(Up|Left)/ | Pfeiltasten lenken
% bild (async () => { const d = (x, y) => dispatchEvent(new KeyboardEvent("keydown", { key: x })); schlange = [[9, 6], [9, 7], [9, 8], [8, 8], [7, 8], [6, 8], [5, 8], [5, 9], [5, 10], [4, 10], [3, 10]].map(([x, y]) => ({ x, y })); richtung = { x: 0, y: -1 }; futter = { x: 12, y: 4 }; punkte = 8; rekord = 14; clearTimeout(uhr); male(); })()

# Ganze Websites
Fertige Seiten bestehen aus vielen kleinen Teilen. Die letzten Bausteine, und dann baust du wirklich ganze Websites.
## Fenster und Formulare
`<dialog>` ist ein echtes Fenster über der Seite: `showModal()` öffnet, `close()` schließt, Escape geht von selbst. Bei Formularen prüft der Browser schon viel (`required`, `type="email"`, `minlength`, `pattern`). Mit `setCustomValidity` ergänzt du eigene Regeln, und mit `new FormData(formular)` liest du alles auf einmal.
```demo
<style>
  body { font-family: sans-serif; padding: 30px; }
  dialog { border: 3px solid #222; border-radius: 12px; padding: 24px; max-width: 320px; }
  dialog::backdrop { background: rgb(0 0 0 / .55); }      /*» Der dunkle Bereich dahinter */
  input:user-invalid { border-color: crimson; }           /*» Erst nach dem Ausfüllen rot */
</style>
<button class="auf">Newsletter</button> <span class="danke"></span>
<dialog>
  <form>
    <p><label>E-Mail<br><input type="email" name="mail" required></label></p>
    <button>Anmelden</button> <button type="button" class="zu">Lieber nicht</button>
  </form>
</dialog>
<script>
  const fenster = document.querySelector("dialog");
  document.querySelector(".auf").addEventListener("click", () => fenster.showModal()); //» Öffnen
  document.querySelector(".zu").addEventListener("click", () => fenster.close());
  fenster.querySelector("form").addEventListener("submit", e => { //» Kommt nur, wenn alles gültig ist
    e.preventDefault();
    const daten = Object.fromEntries(new FormData(e.target));     //» { mail: "..." }
    document.querySelector(".danke").textContent = `Danke, ${daten.mail}!`;
    fenster.close();
  });
</script>
```
?? Warum hat der zweite Knopf `type="button"`?
+ Sonst würde er das Formular abschicken
- Damit er grau ist
- Ohne type ist er unsichtbar
= Ein Knopf im Formular ist von selbst ein Absende-Knopf.
!! Baue eine Anmeldung: `.auf` öffnet das Fenster. Die beiden Passwörter müssen mindestens 8 Zeichen haben und gleich sein, sonst kommt die Meldung `Die Passwörter sind verschieden`. Bei Erfolg schließt sich das Fenster und `.status` zeigt `Willkommen, Mina!`.
```start
<style> body { font-family: sans-serif; padding: 30px; } </style>
<button class="auf">Konto anlegen</button>
<p class="status"></p>
<dialog>
  <form>
    <p><label>Name <input name="name" required></label></p>
    <p><label>Passwort <input name="p1" type="password" required></label></p>
    <p><label>Nochmal <input name="p2" type="password" required></label></p>
    <button>Los</button>
  </form>
</dialog>
<script>

</script>
```
```loesung
<style> body { font-family: sans-serif; padding: 30px; } </style>
<button class="auf">Konto anlegen</button>
<p class="status"></p>
<dialog>
  <form>
    <p><label>Name <input name="name" required></label></p>
    <p><label>Passwort <input name="p1" type="password" minlength="8" required></label></p>
    <p><label>Nochmal <input name="p2" type="password" required></label></p>
    <button>Los</button>
  </form>
</dialog>
<script>
  const fenster = document.querySelector("dialog");
  const form = fenster.querySelector("form");
  document.querySelector(".auf").addEventListener("click", () => fenster.showModal());

  form.addEventListener("input", () => {
    const gleich = form.elements.p1.value === form.elements.p2.value;
    form.elements.p2.setCustomValidity(gleich ? "" : "Die Passwörter sind verschieden");
  });
  form.addEventListener("submit", e => {
    e.preventDefault();
    const daten = Object.fromEntries(new FormData(form));
    document.querySelector(".status").textContent = `Willkommen, ${daten.name}!`;
    fenster.close();
  });
</script>
```
* `setCustomValidity("Text")` macht das Feld ungültig, `setCustomValidity("")` wieder gültig.
* `form.elements.p1` ist das Feld mit `name="p1"`.
% js ($(".auf").click(), $("dialog").open) | Der Knopf öffnet das Fenster
% js (tippe("[name=name]", "Mina"), tippe("[name=p1]", "geheim123"), tippe("[name=p2]", "geheim124"), !$("form").checkValidity() && /verschieden/.test($("[name=p2]").validationMessage + $("dialog").textContent)) | Verschiedene Passwörter werden abgelehnt
% js +$("[name=p1]").minLength >= 8 || /\{8,/.test($("[name=p1]").pattern) | Mindestens 8 Zeichen
% js (tippe("[name=p2]", "geheim123"), $("form").requestSubmit(), !$("dialog").open && /Willkommen, Mina!/.test($(".status").textContent)) | Bei Erfolg: Fenster zu, Willkommen
% bild $(".auf").click()
## Mehrere Seiten in einer
Große Web-Apps laden nicht jede Seite neu. Sie schauen auf den Teil der Adresse hinter dem `#` und zeichnen den Inhalt um. Das nennt man **Routing**. Ändert sich das `#`, kommt das Ereignis `hashchange`. Vorteil: Zurück-Knopf und Lesezeichen funktionieren weiter.
```demo
<style> body { font-family: sans-serif; margin: 0; } nav { background: #6b2737; padding: 14px; } nav a { color: white; margin-right: 16px; } nav a.hier { font-weight: 700; text-decoration: none; } main { padding: 20px; } </style>
<nav><a href="#/">Start</a><a href="#/karte">Karte</a><a href="#/team">Team</a></nav>
<main></main>
<script>
  const seiten = {                                  //» Adresse und was dort steht
    "/": () => "<h1>Bistro Rund</h1><p>Willkommen!</p>",
    "/karte": () => "<h1>Karte</h1><ul><li>Suppe</li><li>Quiche</li></ul>",
    "/team": () => "<h1>Team</h1><p>Rosa kocht, Emil singt.</p>",
  };
  function zeige() {
    const pfad = location.hash.slice(1) || "/";     //» Alles nach dem #
    const seite = seiten[pfad] ?? (() => "<h1>Nicht gefunden</h1>");
    document.querySelector("main").innerHTML = seite();
    for (const a of document.querySelectorAll("nav a"))
      a.classList.toggle("hier", a.getAttribute("href") === "#" + pfad);
  }
  addEventListener("hashchange", zeige);            //» Bei jedem Wechsel
  zeige();
</script>
```
?? Was passiert beim Klick auf `#/karte`?
+ Die Adresse ändert sich, hashchange kommt, zeige() zeichnet neu
- Die ganze Seite lädt neu
- Nichts
= Der Teil hinter # wird nie an den Server geschickt.
!! Baue eine kleine Galerie: `#/` zeigt eine Liste mit Links zu allen Orten, `#/ort/2` zeigt **einen** Ort groß mit Name, Bild und einem Link zurück. Gibt es die Nummer nicht, steht dort `Nicht gefunden`.
```start
<style> body { font-family: Georgia, serif; padding: 20px; } img { width: 100%; max-width: 560px; display: block; } </style>
<main></main>
<script>
  const orte = [
    { name: "Hafen", bild: "foto/hafen.webp" },
    { name: "Strand", bild: "foto/strand.webp" },
    { name: "Leuchtturm", bild: "foto/leuchtturm.webp" },
  ];

</script>
```
```loesung
<style> body { font-family: Georgia, serif; padding: 20px; } img { width: 100%; max-width: 560px; display: block; } </style>
<main></main>
<script>
  const orte = [
    { name: "Hafen", bild: "foto/hafen.webp" },
    { name: "Strand", bild: "foto/strand.webp" },
    { name: "Leuchtturm", bild: "foto/leuchtturm.webp" },
  ];
  const main = document.querySelector("main");

  function zeige() {
    const [, art, nr] = (location.hash.slice(1) || "/").split("/");
    if (!art) {
      main.innerHTML = "<h1>Morro</h1><ul>" +
        orte.map((o, i) => `<li><a href="#/ort/${i}">${o.name}</a></li>`).join("") + "</ul>";
      return;
    }
    const o = art === "ort" && orte[nr];
    main.innerHTML = o
      ? `<a href="#/">Zurück</a><h1>${o.name}</h1><img src="${o.bild}" alt="${o.name}">`
      : `<h1>Nicht gefunden</h1><a href="#/">Zurück</a>`;
  }
  addEventListener("hashchange", zeige);
  zeige();
</script>
```
* `"/ort/2".split("/")` ergibt `["", "ort", "2"]`.
* Die Nummer im Link ist die Stelle im Array: `orte.map((o, i) => ...)`.
% js $$("main a").length >= 3 && /Hafen/.test($("main").textContent) | Die Startseite listet alle Orte
% js (async () => { location.hash = "#/ort/2"; await warte(120); return /Leuchtturm/.test($("main").textContent) && $$("main img").length === 1 && !/Hafen/.test($("main").textContent); })() | `#/ort/2` zeigt den Leuchtturm
% js (async () => { [...$$("main a")].find(a => /^#\/?$/.test(a.getAttribute("href"))).click(); await warte(120); return /Hafen/.test($("main").textContent) && /Strand/.test($("main").textContent); })() | Ein Link führt zurück
% js (async () => { location.hash = "#/ort/99"; await warte(120); return /nicht gefunden/i.test($("main").textContent); })() | Unbekanntes wird abgefangen
% bild (() => { location.hash = "#/ort/2"; })()
## Beim Scrollen
Der `IntersectionObserver` sagt dir, wenn ein Element ins Bild kommt. Damit blendest du Inhalte ein, lädst Bilder erst, wenn man sie braucht, oder markierst in der Navigation, wo man gerade ist. Viel sparsamer, als bei jedem Scrollen nachzurechnen.
```demo
<style>
  body { margin: 0; font-family: Georgia, serif; background: #fefae0; }
  h1 { height: 90vh; display: grid; place-items: center; margin: 0; }
  .teil { max-width: 460px; margin: 0 auto 40vh; opacity: 0; transform: translateY(60px); transition: opacity .7s, transform .7s; }
  .teil.da { opacity: 1; transform: none; }             /*» So sieht es aus, wenn es da ist */
  .teil img { width: 100%; }
</style>
<h1>Scroll nach unten</h1>
<div class="teil"><img src="foto/berge.webp" alt="Berge"><p>Erst der Wald.</p></div>
<div class="teil"><img src="foto/lager.webp" alt="Zelte bei Nacht"><p>Dann die Nacht.</p></div>
<div class="teil"><img src="foto/strand.webp" alt="Strand"><p>Dann das Meer.</p></div>
<script>
  const waechter = new IntersectionObserver(liste => {
    for (const x of liste) {
      if (x.isIntersecting) {                           //» Ist gerade ins Bild gekommen
        x.target.classList.add("da");
        waechter.unobserve(x.target);                   //» Einmal reicht
      }
    }
  }, { threshold: 0.2 });                               //» Wenn 20% zu sehen sind
  for (const t of document.querySelectorAll(".teil")) waechter.observe(t);
</script>
```
?? Was bedeutet `isIntersecting`?
+ Das Element ist im sichtbaren Bereich
- Zwei Elemente überlappen sich
- Die Maus ist darüber
= Es überschneidet sich mit dem Fenster.
!! Zahlen, die hochzählen: Kommt `.zahl` ins Bild, zählt sie in etwa einer Sekunde von 0 bis zu ihrem Wert in `data-bis`. Vorher steht dort 0.
```start
<style> body { margin: 0; font-family: sans-serif; } .oben { height: 120vh; padding: 30px; background: #cce3de; } .zahl { font: 700 90px Georgia, serif; padding: 40px 30px 0; } p { padding: 0 34px 60px; margin: 0; } </style>
<div class="oben">Scroll runter</div>
<div class="zahl" data-bis="198">0</div><p>Stufen im Leuchtturm</p>
<div class="zahl" data-bis="42">0</div><p>Boote im Hafen</p>
<script>

</script>
```
```loesung
<style> body { margin: 0; font-family: sans-serif; } .oben { height: 120vh; padding: 30px; background: #cce3de; } .zahl { font: 700 90px Georgia, serif; padding: 40px 30px 0; } p { padding: 0 34px 60px; margin: 0; } </style>
<div class="oben">Scroll runter</div>
<div class="zahl" data-bis="198">0</div><p>Stufen im Leuchtturm</p>
<div class="zahl" data-bis="42">0</div><p>Boote im Hafen</p>
<script>
  function zaehle(e) {
    const bis = Number(e.dataset.bis), start = performance.now();
    function bild(t) {
      const p = Math.min(Math.max(t - start, 0) / 1000, 1);
      e.textContent = Math.round(bis * (1 - (1 - p) ** 3)); // am Ende langsamer
      if (p < 1) requestAnimationFrame(bild);
    }
    requestAnimationFrame(bild);
  }
  const waechter = new IntersectionObserver(liste => {
    for (const x of liste) {
      if (!x.isIntersecting) continue;
      waechter.unobserve(x.target);
      zaehle(x.target);
    }
  });
  for (const z of document.querySelectorAll(".zahl")) waechter.observe(z);
</script>
```
* Anteil der Zeit: `const p = Math.min((t - start) / 1000, 1)`. Die Zahl ist dann `Math.round(bis * p)`.
* Mit `unobserve` zählt jede nur einmal.
% js $$(".zahl")[0].textContent.trim() === "0" | Vor dem Scrollen steht 0 da
% js (async () => { $(".zahl").scrollIntoView(); for (let i = 0; i < 30 && $(".zahl").textContent.trim() !== "198"; i++) await warte(100); return $(".zahl").textContent.trim() === "198"; })() | Im Bild zählt sie bis 198
% js (async () => { $$(".zahl")[1].scrollIntoView(); for (let i = 0; i < 30 && $$(".zahl")[1].textContent.trim() !== "42"; i++) await warte(100); return $$(".zahl")[1].textContent.trim() === "42"; })() | Die zweite zählt bis 42
% code /IntersectionObserver/ | Nutze den `IntersectionObserver`
% bild (async () => { $(".zahl").scrollIntoView(); await warte(1300); })()
## Drei Dimensionen
CSS kann auch 3D. `perspective` am Eltern gibt Tiefe, `rotateX`, `rotateY` und `translateZ` bewegen im Raum. `transform-style: preserve-3d` sorgt dafür, dass Kinder im selben Raum bleiben. So drehen sich Karten um, und ein Würfel braucht nur sechs Quadrate.
```demo
<style>
  body { height: 90vh; display: grid; place-items: center; background: #3a0ca3; perspective: 900px; } /*» Kleiner Wert: starke Tiefe */
  .wuerfel { width: 160px; height: 160px; position: relative; transform-style: preserve-3d; animation: dreh 9s linear infinite; }
  .wuerfel div { position: absolute; inset: 0; border: 4px solid #4cc9f0; background: rgb(76 201 240 / .25); color: white; font: 700 60px/152px sans-serif; text-align: center; }
  .wuerfel div:nth-child(1) { transform: translateZ(80px); }                  /*» Vorn: halbe Breite nach vorn */
  .wuerfel div:nth-child(2) { transform: rotateY(90deg) translateZ(80px); }   /*» Erst drehen, dann schieben */
  .wuerfel div:nth-child(3) { transform: rotateY(180deg) translateZ(80px); }
  .wuerfel div:nth-child(4) { transform: rotateY(270deg) translateZ(80px); }
  .wuerfel div:nth-child(5) { transform: rotateX(90deg) translateZ(80px); }
  .wuerfel div:nth-child(6) { transform: rotateX(-90deg) translateZ(80px); }
  @keyframes dreh { to { transform: rotateX(360deg) rotateY(720deg); } }
</style>
<div class="wuerfel"><div>1</div><div>2</div><div>3</div><div>4</div><div>5</div><div>6</div></div>
```
?? Was macht `perspective`?
+ Es bestimmt, wie stark Nahes groß und Fernes klein wirkt
- Es dreht das Element
- Es macht die Seite breiter
= Ohne perspective sieht 3D flach aus.
!! Baue eine Lernkarte, die sich beim Klick umdreht: `.karte` bekommt die Klasse `um`, ihr Inneres `.innen` dreht sich weich um 180 Grad um die y-Achse. Vorn die Frage, hinten die Antwort (`backface-visibility: hidden`, die Rückseite ist schon vorgedreht).
```start
<style>
  body { height: 90vh; display: grid; place-items: center; font-family: Georgia, serif; }
  .karte { width: 300px; height: 190px; border: 0; background: none; font: 26px Georgia, serif; cursor: pointer; }
  .innen { position: relative; width: 100%; height: 100%; }
  .seite { position: absolute; inset: 0; display: grid; place-items: center; border-radius: 16px; background: #ffd6a5; }

</style>
<button class="karte">
  <div class="innen">
    <div class="seite vorn">Hauptstadt von Peru?</div>
    <div class="seite hinten">Lima</div>
  </div>
</button>
<script>

</script>
```
```loesung
<style>
  body { height: 90vh; display: grid; place-items: center; font-family: Georgia, serif; }
  .karte { width: 300px; height: 190px; border: 0; background: none; font: 26px Georgia, serif; cursor: pointer; perspective: 1000px; }
  .innen { position: relative; width: 100%; height: 100%; transform-style: preserve-3d; transition: transform .6s; }
  .seite { position: absolute; inset: 0; display: grid; place-items: center; border-radius: 16px; background: #ffd6a5; backface-visibility: hidden; }
  .hinten { background: #9bf6ff; transform: rotateY(180deg); }
  .um .innen { transform: rotateY(180deg); }
</style>
<button class="karte">
  <div class="innen">
    <div class="seite vorn">Hauptstadt von Peru?</div>
    <div class="seite hinten">Lima</div>
  </div>
</button>
<script>
  const karte = document.querySelector(".karte");
  karte.addEventListener("click", () => karte.classList.toggle("um"));
</script>
```
* `.innen` braucht `transform-style: preserve-3d` und `transition`.
* `.hinten` ist von Anfang an mit `rotateY(180deg)` vorgedreht.
% stil .innen transform-style /preserve-3d/ | Die Seiten liegen im selben Raum
% stil .seite backface-visibility /hidden/ | Rückseiten sind unsichtbar
% js stil(".karte", "perspective") !== "none" || stil("body", "perspective") !== "none" | Es gibt Tiefe
% js (async () => { $(".karte").click(); await warte(1100); const m = new DOMMatrix(stil(".innen", "transform")); return m.a < -.95; })() | Ein Klick dreht die Karte um
% js (async () => { $(".karte").click(); await warte(1100); const t = stil(".innen", "transform"); return t === "none" || new DOMMatrix(t).a > .95; })() | Noch ein Klick dreht sie zurück
% bild (async () => { $(".innen").style.transition = "none"; $(".innen").style.transform = "rotateY(38deg)"; })()
## Eigene Bausteine
Mit **Custom Elements** erfindest du eigene HTML-Elemente. Der Name braucht einen Bindestrich. Die Klasse erbt von `HTMLElement`, und `connectedCallback` läuft, sobald das Element auf der Seite steht. Danach benutzt du es wie jedes andere, so oft du willst.
```demo
<style> sterne-wertung { font-size: 34px; color: #f4a300; letter-spacing: 3px; cursor: pointer; display: block; } </style>
<h2>Pizza</h2>
<sterne-wertung wert="4"></sterne-wertung>
<h2>Service</h2>
<sterne-wertung wert="2"></sterne-wertung>
<script>
  class SterneWertung extends HTMLElement {          //» Erbt alles, was Elemente können
    connectedCallback() {                            //» Läuft, wenn es auf der Seite ist
      this.zeige(Number(this.getAttribute("wert"))); //» Attribut lesen
      this.addEventListener("click", e => {
        const r = this.getBoundingClientRect();
        this.zeige(Math.ceil((e.clientX - r.left) / 37));
      });
    }
    zeige(n) { n = Math.max(1, Math.min(5, n)); this.textContent = "★".repeat(n) + "☆".repeat(5 - n); }
  }
  customElements.define("sterne-wertung", SterneWertung); //» Anmelden: Name und Klasse
</script>
```
?? Welcher Name ist erlaubt?
+ preis-schild
- preisschild
- Preis
= Der Bindestrich verhindert, dass es sich mit echten HTML-Elementen beißt.
!! Baue `<count-down bis="5">`: Es zeigt die Zahl, jede Sekunde eins weniger, bei 0 steht dort der Text aus dem Attribut `text`. Zwei davon auf einer Seite dürfen sich nicht stören.
```start
<style> count-down { display: inline-block; font: 700 64px sans-serif; background: #ffe5ec; padding: 20px 40px; margin: 10px; border-radius: 14px; } </style>
<count-down bis="5" text="Los!"></count-down>
<count-down bis="2" text="Fertig"></count-down>
<script>

</script>
```
```loesung
<style> count-down { display: inline-block; font: 700 64px sans-serif; background: #ffe5ec; padding: 20px 40px; margin: 10px; border-radius: 14px; } </style>
<count-down bis="5" text="Los!"></count-down>
<count-down bis="2" text="Fertig"></count-down>
<script>
  class CountDown extends HTMLElement {
    connectedCallback() {
      this.n = Number(this.getAttribute("bis"));
      this.textContent = this.n;
      this.uhr = setInterval(() => {
        this.n--;
        if (this.n > 0) {
          this.textContent = this.n;
        } else {
          this.textContent = this.getAttribute("text");
          clearInterval(this.uhr);
        }
      }, 1000);
    }
    disconnectedCallback() {
      clearInterval(this.uhr);
    }
  }
  customElements.define("count-down", CountDown);
</script>
```
* Speichere Zahl und Uhr in `this`, dann hat jedes Element seine eigenen.
% js !!customElements.get("count-down") | Das Element ist angemeldet
% js $$("count-down")[0].textContent.trim() === "5" && $$("count-down")[1].textContent.trim() === "2" | Beide beginnen richtig
% js (async () => { await warte(1250); return $$("count-down")[0].textContent.trim() === "4" && $$("count-down")[1].textContent.trim() === "1"; })() | Nach einer Sekunde sind beide eins kleiner
% js (async () => { await warte(1050); return $$("count-down")[1].textContent.trim() === "Fertig" && $$("count-down")[0].textContent.trim() === "3"; })() | Der zweite ist fertig, der erste läuft weiter
## Für alle bedienbar
Manche Menschen sehen die Seite nicht, sondern hören sie. Manche benutzen keine Maus. Gute Websites funktionieren trotzdem. Das ist Handwerk, kein Extra, und meistens leicht: das **richtige Element** nehmen, Bilder beschreiben, Farben mit genug Kontrast, sichtbarer Fokus, Beschriftungen an jedem Feld. Wo Text fehlt, hilft `aria-label`.
```demo
<style>
  body { font: 18px sans-serif; padding: 24px; }
  :focus-visible { outline: 4px solid #1d4ed8; outline-offset: 3px; }      /*» Man sieht, wo man ist */
  .schlecht { color: #bbb; }  .gut { color: #333; }                        /*» Kontrast */
  .symbol { font-size: 24px; padding: 8px 14px; }
</style>
<p class="schlecht">Hellgrau auf Weiß kann kaum jemand lesen.</p>
<p class="gut">Dunkelgrau geht gut.</p>
<div onclick="alert('Hallo')">Ich bin nur ein Kasten. Mit Tab kommst du nicht zu mir.</div> <!--» Falsch -->
<button onclick="alert('Hallo')">Ich bin ein echter Knopf</button> <!--» Richtig: Tab, Enter und Vorlesen gehen von selbst -->
<button class="symbol" aria-label="Suche öffnen">⌕</button> <!--» Vorgelesen wird: Suche öffnen -->
<p role="status">Hier vorgelesene Meldungen</p> <!--» Änderungen werden angesagt -->
```
?? Warum `button` statt eines `div` mit Klick?
+ Es geht mit Tastatur und wird richtig vorgelesen
- div kann man nicht anklicken
- button lädt schneller
= Das richtige Element bringt alles schon mit.
!! Repariere den Player: Aus den `div` werden echte Knöpfe mit `aria-label`, das Bild bekommt eine Beschreibung, das Feld ein `label`, der graue Text genug Kontrast (`#444` oder dunkler), und der Fokus ist sichtbar (`:focus-visible`).
```start
<style>
  body { font: 18px sans-serif; padding: 24px; }
  * { outline: none; }
  .info { color: #ccc; }
  .knopf { display: inline-block; font-size: 26px; padding: 10px 18px; background: #e5e5e5; border: 0; }
</style>
<img src="foto/lager.webp" width="260">
<p class="info">Lied 3 von 12</p>
<div class="knopf">⏮</div>
<div class="knopf">⏯</div>
<div class="knopf">⏭</div>
<p>Lautstärke <input type="range"></p>
```
```loesung
<style>
  body { font: 18px sans-serif; padding: 24px; }
  :focus-visible { outline: 4px solid #1d4ed8; outline-offset: 3px; }
  .info { color: #444; }
  .knopf { display: inline-block; font-size: 26px; padding: 10px 18px; background: #e5e5e5; border: 0; }
</style>
<img src="foto/lager.webp" width="260" alt="Plattenhülle: Zelte am Lagerfeuer">
<p class="info">Lied 3 von 12</p>
<button class="knopf" aria-label="Voriges Lied">⏮</button>
<button class="knopf" aria-label="Abspielen oder Pause">⏯</button>
<button class="knopf" aria-label="Nächstes Lied">⏭</button>
<p><label>Lautstärke <input type="range"></label></p>
```
* Die Zeile `* { outline: none; }` muss weg. Sie versteckt den Fokus.
% js $$("button").length === 3 && $$("button").every(b => (b.getAttribute("aria-label") || "").length > 3) | Drei echte Knöpfe mit Namen
% js $("img").alt.trim().length > 4 | Das Bild ist beschrieben
% js $("input[type=range]").labels.length === 1 || !!$("input[type=range]").getAttribute("aria-label") | Das Feld ist beschriftet
% js (() => { const [r, g, b] = stil(".info", "color").match(/\d+/g).map(Number); return Math.max(r, g, b) <= 0x55; })() | Genug Kontrast
% code /:focus(-visible)?\s*\{[^}]*outline/ | Der Fokus ist sichtbar
% nicht /outline:\s*none/ | Der Fokus wird nicht mehr versteckt
### Der Laden | gross
!! Ein Onlineshop, der wirklich funktioniert: für Murmeln. Produkte, Suche, Warenkorb, Kasse.
~ Mindestens 6 Produkte aus einer Liste von Objekten, jedes als `.produkt` mit gezeichneter Murmel, Name, Preis und Knopf
~ Ein Suchfeld filtert sofort, ein `select` sortiert nach Preis
~ Der Korb `.korb` zeigt Mengen und Summe. Mit `+` und `-` ändert man die Menge, bei 0 verschwindet der Artikel
~ `.anzahl` am Korb-Knopf zeigt, wie viele Murmeln drin sind
~ Preise wie `4,50 €`
~ Der Korb bleibt nach dem Neuladen erhalten
~ `.kasse` öffnet einen `dialog` mit Name und Adresse. Nach dem Bestellen ist der Korb leer und es kommt ein Dank
```start
<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Murmelwerk</title>
  <style>

  </style>
</head>
<body>

<script>
  const produkte = [
    { id: 1, name: "Katzenauge", preis: 1.2, farben: ["#2a9d8f", "#e9f5db"] },
  ];
  const euro = n => n.toLocaleString("de-DE", { style: "currency", currency: "EUR" });

</script>
</body>
</html>
```
```loesung
<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Murmelwerk</title>
  <style>
    :root { --papier: #f6efe2; --tinte: #251f1a; --rot: #c8402a; --linie: #251f1a; }
    * { box-sizing: border-box; margin: 0; }
    body { font: 16px/1.5 "Trebuchet MS", sans-serif; background: var(--papier); color: var(--tinte); }
    button, input, select { font: inherit; color: inherit; }
    button { cursor: pointer; }
    :focus-visible { outline: 3px solid var(--rot); outline-offset: 2px; }
    header { position: sticky; top: 0; z-index: 2; display: flex; flex-wrap: wrap; align-items: center; gap: 12px; padding: 14px clamp(14px, 4vw, 40px); background: var(--papier); border-bottom: 2px solid var(--linie); }
    header strong { font: 700 26px Georgia, serif; margin-right: auto; }
    input, select { border: 2px solid var(--linie); background: white; padding: 8px 12px; border-radius: 0; min-width: 0; }
    .knopf { border: 2px solid var(--linie); background: var(--tinte); color: var(--papier); padding: 8px 16px; font-weight: 700; }
    .anzahl { background: var(--rot); color: white; border-radius: 99px; padding: 0 9px; margin-left: 6px; }

    .seite { display: grid; gap: 30px; padding: 28px clamp(14px, 4vw, 40px) 60px; }
    @media (min-width: 820px) { .seite { grid-template-columns: 1fr 300px; align-items: start; } .korb { position: sticky; top: 90px; } }
    .regal { display: grid; gap: 26px 18px; grid-template-columns: repeat(auto-fill, minmax(150px, 1fr)); }
    .produkt { text-align: center; }
    .murmel {
      width: 118px; aspect-ratio: 1; margin: 0 auto 16px; border-radius: 50%; position: relative;
      background:
        radial-gradient(circle at 32% 26%, #fffffff0 0 5%, #ffffff55 11%, transparent 22%),
        radial-gradient(circle at 70% 84%, #ffffff66, transparent 28%),
        radial-gradient(circle at 50% 50%, transparent 52%, #0000004d 72%),
        conic-gradient(from 40deg at 46% 54%, var(--a), var(--b), var(--a) 38%, var(--b) 52%, var(--a) 70%, var(--b) 86%, var(--a));
      transition: transform .5s;
    }
    .murmel::after { content: ""; position: absolute; left: 14%; right: 14%; bottom: -11px; height: 12px; border-radius: 50%; background: radial-gradient(closest-side, #00000055, transparent); }
    .produkt:hover .murmel { transform: rotate(140deg); }
    .produkt:hover .murmel::after { opacity: 0; }
    .produkt h2 { font: 700 19px Georgia, serif; }
    .produkt button { margin-top: 8px; border: 2px solid var(--linie); background: transparent; padding: 6px 14px; font-weight: 700; }
    .produkt button:hover { background: var(--tinte); color: var(--papier); }

    .korb { border: 2px solid var(--linie); background: white; padding: 18px; }
    .korb h2 { font: 700 24px Georgia, serif; margin-bottom: 8px; }
    .korb ul { list-style: none; padding: 0; }
    .korb li { display: grid; grid-template-columns: 1fr auto; gap: 2px 8px; align-items: center; padding: 10px 0; border-bottom: 1px dashed #999; }
    .menge { display: flex; align-items: center; gap: 8px; }
    .menge button { width: 34px; height: 34px; border: 2px solid var(--linie); background: var(--papier); font-weight: 700; }
    .summe { display: flex; justify-content: space-between; font: 700 20px Georgia, serif; margin: 16px 0; }
    .kasse { width: 100%; padding: 12px; background: var(--rot); border-color: var(--rot); }
    .kasse:disabled { opacity: .35; cursor: default; }
    dialog { border: 2px solid var(--linie); padding: 26px; width: min(92vw, 380px); margin: auto; background: var(--papier); }
    dialog::backdrop { background: rgb(37 31 26 / .6); }
    dialog label { display: block; margin: 12px 0; } dialog input { width: 100%; }
  </style>
</head>
<body>
<header>
  <strong>Murmelwerk</strong>
  <input type="search" placeholder="Suchen" aria-label="Murmeln suchen">
  <select aria-label="Sortieren">
    <option value="">Neueste</option>
    <option value="auf">Preis aufsteigend</option>
    <option value="ab">Preis absteigend</option>
  </select>
  <button class="knopf zumkorb">Korb<span class="anzahl">0</span></button>
</header>
<div class="seite">
  <main class="regal"></main>
  <aside class="korb">
    <h2>Dein Korb</h2>
    <ul></ul>
    <p class="summe"><span>Summe</span><span class="wert"></span></p>
    <button class="knopf kasse">Zur Kasse</button>
    <p class="danke" role="status"></p>
  </aside>
</div>
<dialog>
  <form>
    <h2>Wohin damit?</h2>
    <label>Name <input name="name" required></label>
    <label>Adresse <input name="adresse" required></label>
    <button class="knopf">Bestellen</button>
    <button class="knopf abbruch" type="button">Zurück</button>
  </form>
</dialog>
<script>
  const produkte = [
    { id: 1, name: "Katzenauge", preis: 1.2, farben: ["#2a9d8f", "#e9f5db"] },
    { id: 2, name: "Vulkan", preis: 2.8, farben: ["#7f1d1d", "#fb8500"] },
    { id: 3, name: "Tiefsee", preis: 3.5, farben: ["#03045e", "#48cae4"] },
    { id: 4, name: "Bernstein", preis: 4.5, farben: ["#bc6c25", "#ffd97d"] },
    { id: 5, name: "Milchstraße", preis: 6.9, farben: ["#10002b", "#c77dff"] },
    { id: 6, name: "Pistazie", preis: 1.9, farben: ["#588157", "#dad7cd"] },
    { id: 7, name: "Kirschkern", preis: 2.2, farben: ["#9d0208", "#ffb3c1"] },
    { id: 8, name: "Nebel", preis: 5.4, farben: ["#6c757d", "#f8f9fa"] },
  ];
  const euro = n => n.toLocaleString("de-DE", { style: "currency", currency: "EUR" });
  const $ = q => document.querySelector(q);

  // Der ganze Zustand des Ladens
  let suche = "", ordnung = "";
  let korb = JSON.parse(localStorage.getItem("korb") ?? "{}"); // id -> Menge

  function zeigeRegal() {
    let liste = produkte.filter(p => p.name.toLowerCase().includes(suche.trim().toLowerCase()));
    if (ordnung) liste = liste.toSorted((a, b) => ordnung === "auf" ? a.preis - b.preis : b.preis - a.preis);
    $(".regal").innerHTML = liste.map(p => `
      <article class="produkt">
        <div class="murmel" style="--a:${p.farben[0]};--b:${p.farben[1]}"></div>
        <h2>${p.name}</h2>
        <p class="preis">${euro(p.preis)}</p>
        <button data-dazu="${p.id}" aria-label="${p.name} in den Korb">In den Korb</button>
      </article>`).join("") || "<p>Keine Murmel gefunden.</p>";
  }
  function zeigeKorb() {
    localStorage.setItem("korb", JSON.stringify(korb));
    const drin = produkte.filter(p => korb[p.id]);
    $(".korb ul").innerHTML = drin.map(p => `
      <li>
        <span>${p.name}</span><span>${euro(p.preis * korb[p.id])}</span>
        <span class="menge">
          <button data-weg="${p.id}" aria-label="${p.name} weniger">-</button>
          <span>${korb[p.id]}</span>
          <button data-dazu="${p.id}" aria-label="${p.name} mehr">+</button>
        </span>
      </li>`).join("") || "<li>Noch leer.</li>";
    $(".wert").textContent = euro(drin.reduce((s, p) => s + p.preis * korb[p.id], 0));
    $(".anzahl").textContent = drin.reduce((s, p) => s + korb[p.id], 0);
    $(".kasse").disabled = !drin.length;
  }
  function aendere(id, um) {
    korb[id] = (korb[id] ?? 0) + um;
    if (korb[id] <= 0) delete korb[id];
    $(".danke").textContent = "";
    zeigeKorb();
  }

  // Ein Zuhörer für alle Knöpfe, auch für die, die erst später entstehen
  document.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (b?.dataset.dazu) aendere(b.dataset.dazu, 1);
    if (b?.dataset.weg) aendere(b.dataset.weg, -1);
  });
  $("input[type=search]").addEventListener("input", e => { suche = e.target.value; zeigeRegal(); });
  $("select").addEventListener("change", e => { ordnung = e.target.value; zeigeRegal(); });
  $(".zumkorb").addEventListener("click", () => $(".korb").scrollIntoView({ behavior: "smooth", block: "center" }));
  $(".kasse").addEventListener("click", () => $("dialog").showModal());
  $(".abbruch").addEventListener("click", () => $("dialog").close());
  $("dialog form").addEventListener("submit", e => {
    e.preventDefault();
    const { name } = Object.fromEntries(new FormData(e.target));
    korb = {};
    zeigeKorb();
    $("dialog").close();
    e.target.reset();
    $(".danke").textContent = `Danke, ${name}! Deine Murmeln rollen los.`;
  });

  zeigeRegal();
  zeigeKorb();
</script>
</body>
</html>
```
* Zustand: `suche`, `ordnung` und `korb` als Objekt aus Nummer und Menge. Zwei Funktionen zeichnen: eine das Regal, eine den Korb.
* Ein Zuhörer am ganzen Dokument mit `e.target.closest("button")` reicht für alle Knöpfe, auch für neu gezeichnete.
* Eine Murmel ist ein runder Kasten mit mehreren Verläufen übereinander: Glanzpunkt, dunkler Rand, Farben.
* `toLocaleString("de-DE", { style: "currency", currency: "EUR" })` schreibt Preise richtig.
% js $$(".produkt").length >= 6 && $$(".produkt").every(p => p.querySelector("button") && /\d,\d\d\s*€/.test(p.textContent)) | Mindestens 6 Produkte mit Preis und Knopf
% js (() => { window.zahlen = () => $$(".produkt").map(p => Number(p.textContent.match(/(\d+),(\d\d)\s*€/).slice(1).join("."))); const s = $("select"); for (const o of s.options) { s.value = o.value; s.dispatchEvent(new Event("input", { bubbles: true })); s.dispatchEvent(new Event("change", { bubbles: true })); const z = zahlen(); if (z.every((x, i) => !i || z[i - 1] <= x)) return true; } return false; })() | Sortieren nach Preis klappt
% js (() => { const f = $("input[type=search], header input, input"), name = $(".produkt h2, .produkt h3, .produkt strong").textContent.trim(), n = $$(".produkt").length; f.value = name; f.dispatchEvent(new Event("input", { bubbles: true })); const k = $$(".produkt").length; f.value = ""; f.dispatchEvent(new Event("input", { bubbles: true })); return k >= 1 && k < n && $$(".produkt").length === n; })() | Die Suche filtert sofort
% js ($(".produkt button").click(), $(".produkt button").click(), $$(".produkt")[1].querySelector("button").click(), $(".anzahl").textContent.trim() === "3") | Drei Klicks, drei Murmeln
% js (() => { const z = zahlen(), s = (z[0] * 2 + z[1]).toFixed(2).replace(".", ","); return $(".korb").textContent.includes(s); })() | Die Summe stimmt
% js neuladen() | Seite neu laden
% js $(".anzahl").textContent.trim() === "3" | Der Korb ist noch voll
% js (() => { const m = $$(".korb button").filter(b => b.textContent.trim() === "-"); m.at(-1).click(); return $(".anzahl").textContent.trim() === "2" && $$(".korb button").filter(b => b.textContent.trim() === "-").length === m.length - 1; })() | Mit Minus auf 0 verschwindet der Artikel
% js ($(".kasse").click(), $("dialog").open) | Die Kasse öffnet ein Fenster
% js (() => { for (const f of $$("dialog input")) { f.value = "Mina 1"; f.dispatchEvent(new Event("input", { bubbles: true })); } $("dialog form").requestSubmit(); return !$("dialog").open && $(".anzahl").textContent.trim() === "0" && /dank/i.test(document.body.textContent); })() | Nach dem Bestellen: Korb leer und ein Dank
% js document.documentElement.scrollWidth <= innerWidth + 1 | Nichts ragt seitlich heraus
% bild (() => { for (const i of [2, 2, 4]) $$(".produkt button")[i].click(); $$(".produkt button")[1].click(); })()
### Inselportal | gross
!! Dein Abschluss: eine ganze Website mit mehreren Seiten, geladenen Daten, Suche, Merkliste, Buchung und dunklem Thema. Was du hier baust, könntest du morgen veröffentlichen.
~ Kopf mit Navigation auf jeder Seite, die aktuelle Seite ist markiert. Drei Adressen: `#/`, `#/orte`, `#/buchen`, dazu eine Seite pro Ort, zum Beispiel `#/ort/2`
~ Startseite mit großem Bild, das leicht mitscrollt oder sich bewegt, und den drei nächsten Zielen
~ Orte aus `foto/orte.json`, mit Knöpfen nach Art gefiltert
~ Ein Herz merkt sich Orte, auch nach dem Neuladen, die Zahl steht im Kopf in `.gemerkt`
~ Buchen: Datum, Personen, Unterkunft, der Preis `.gesamt` rechnet sofort mit
~ Umschalter `.thema` für hell und dunkel, wird gemerkt
~ Sieht auf dem Handy und am PC gut aus, geht mit der Tastatur
```start
<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Morro</title>
  <style>

  </style>
</head>
<body>
  <header></header>
  <main></main>
  <footer></footer>
<script>
  let orte = [];

  async function start() {

  }
  start();
</script>
</body>
</html>
```
```loesung
<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Morro</title>
  <style>
    :root { --papier: #faf6ea; --flaeche: #ffffff; --tinte: #14283a; --leise: #51616e; --rot: #cf3f2b; --meer: #0f6e84; --titel: Georgia, "Times New Roman", serif; }
    [data-thema=dunkel] { --papier: #0f1b26; --flaeche: #182836; --tinte: #f3ecdc; --leise: #a9b7c0; --rot: #ff7657; --meer: #5cc0d3; }
    * { box-sizing: border-box; margin: 0; }
    body { background: var(--papier); color: var(--tinte); font: 17px/1.6 "Trebuchet MS", sans-serif; min-height: 100vh; display: flex; flex-direction: column; transition: background .3s, color .3s; }
    main { flex: 1; }
    a { color: inherit; }
    button, input, select { font: inherit; color: inherit; }
    button { cursor: pointer; }
    :focus-visible { outline: 3px solid var(--meer); outline-offset: 3px; }
    .rand { padding-inline: clamp(16px, 5vw, 64px); }

    header { position: sticky; top: 0; z-index: 9; display: flex; flex-wrap: wrap; align-items: center; gap: 6px 22px; padding-block: 12px; background: var(--papier); border-bottom: 3px solid var(--tinte); }
    .name { font: 700 28px/1 var(--titel); text-decoration: none; margin-right: auto; }
    nav { display: flex; gap: 20px; }
    nav a { text-decoration: none; font-weight: 700; padding: 4px 0; border-bottom: 3px solid transparent; }
    nav a.hier { border-color: var(--rot); }
    .thema, .chip { background: none; border: 2px solid var(--tinte); padding: 5px 14px; font-weight: 700; }
    .chip.an { background: var(--tinte); color: var(--papier); }

    .held { position: relative; height: min(74vh, 600px); overflow: hidden; }
    .held img { position: absolute; inset: -60px 0 auto; width: 100%; height: calc(100% + 120px); object-fit: cover; }
    .held::after { content: ""; position: absolute; inset: 0; background: linear-gradient(transparent 30%, rgb(8 20 32 / .78)); }
    .held div { position: absolute; z-index: 1; bottom: 38px; color: white; }
    h1 { font: 700 clamp(40px, 8vw, 96px)/.95 var(--titel); letter-spacing: -.02em; }
    h2 { font: 700 clamp(28px, 4vw, 44px)/1.1 var(--titel); }
    .held p { font-size: 20px; margin: 12px 0 20px; }
    .knopf { display: inline-block; background: var(--rot); color: white; border: 0; padding: 13px 26px; font-weight: 700; text-decoration: none; transition: transform .15s; }
    [data-thema=dunkel] .knopf { color: #14283a; }
    .knopf:hover { transform: translateY(-3px); }

    .inhalt { padding-block: 52px 72px; }
    .raster { display: grid; gap: 28px 22px; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); margin-top: 26px; }
    .ort { position: relative; }
    .ort img { display: block; width: 100%; aspect-ratio: 4 / 3; object-fit: cover; }
    .ort h3 { font: 700 23px var(--titel); margin-top: 12px; }
    .ort h3 a { text-decoration: none; }
    .ort h3 a::after { content: ""; position: absolute; inset: 0; }
    .ort:hover h3 a { text-decoration: underline; text-decoration-color: var(--rot); }
    .leise { color: var(--leise); }
    .herz { position: absolute; z-index: 1; top: 12px; right: 12px; width: 46px; height: 46px; border: 0; border-radius: 50%; background: var(--flaeche); display: grid; place-items: center; }
    .herz svg { width: 24px; fill: none; stroke: var(--rot); stroke-width: 2.2; transition: transform .2s; }
    .herz[aria-pressed=true] svg { fill: var(--rot); transform: scale(1.12); }
    .filter { display: flex; flex-wrap: wrap; gap: 8px; margin-top: 18px; }

    .einzeln { display: grid; gap: 30px; align-items: center; }
    .einzeln img { width: 100%; display: block; }
    form { background: var(--flaeche); padding: clamp(18px, 3vw, 34px); display: grid; gap: 16px; border-top: 6px solid var(--meer); }
    form label { display: grid; gap: 4px; font-weight: 700; }
    form input, form select { border: 2px solid var(--leise); background: var(--papier); padding: 10px 12px; border-radius: 0; width: 100%; }
    .gesamt { font: 700 40px var(--titel); }
    @media (min-width: 800px) { .einzeln { grid-template-columns: 1.4fr 1fr; } }

    footer { background: var(--tinte); color: var(--papier); padding-block: 28px; }
    @keyframes rein { from { opacity: 0; transform: translateY(14px); } }
    main > * { animation: rein .35s ease-out; }
    @media (prefers-reduced-motion: reduce) { * { animation: none !important; transition: none !important; } }
  </style>
</head>
<body>
  <header class="rand">
    <a class="name" href="#/">Morro</a>
    <nav aria-label="Hauptmenü">
      <a href="#/orte">Orte</a>
      <a href="#/buchen">Buchen</a>
    </nav>
    <span title="Gemerkte Orte">♥ <span class="gemerkt">0</span></span>
    <button class="thema">Dunkel</button>
  </header>
  <main tabindex="-1">Lade die Insel ...</main>
  <footer class="rand">Inselbüro Morro, Hafenstraße 1. Bei Sturm fährt keine Fähre.</footer>
<script>
  const main = document.querySelector("main");
  const lies = (name, sonst) => JSON.parse(localStorage.getItem(name) ?? JSON.stringify(sonst));
  const merke = (name, wert) => localStorage.setItem(name, JSON.stringify(wert));
  const euro = n => n.toLocaleString("de-DE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });

  // Zustand
  let orte = [];
  let herzen = lies("herzen", []);
  let thema = lies("thema", "hell");
  let art = "alle";

  // Bausteine
  const karte = o => `
    <article class="ort">
      <img src="${o.bild}" alt="${o.name}">
      <button class="herz" data-herz="${o.nr}" aria-pressed="${herzen.includes(o.nr)}" aria-label="${o.name} merken">
        <svg viewBox="0 0 24 24"><path d="M12 20.5 4.2 12.6a4.9 4.9 0 0 1 6.9-6.9l.9.9.9-.9a4.9 4.9 0 0 1 6.9 6.9Z"/></svg>
      </button>
      <h3><a href="#/ort/${o.nr}">${o.name}</a></h3>
      <p class="leise">${o.art}, ${o.minuten} min ab Fähre</p>
    </article>`;

  // Seiten
  const seiten = {
    start: () => `
      <div class="held">
        <img src="foto/strand.webp" alt="Palmen und Sonnenschirme am Strand">
        <div class="rand"><h1>Eine Insel.<br>Kein Stau.</h1><p>85 Minuten mit der Fähre, dann ist Ruhe.</p><a class="knopf" href="#/buchen">Überfahrt buchen</a></div>
      </div>
      <section class="rand inhalt"><h2>Gleich um die Ecke</h2><div class="raster">${orte.toSorted((a, b) => a.minuten - b.minuten).slice(0, 3).map(karte).join("")}</div></section>`,
    orte: () => {
      const arten = ["alle", ...new Set(orte.map(o => o.art))];
      const treffer = orte.filter(o => art === "alle" || o.art === art);
      return `
        <section class="rand inhalt"><h2>Alle Orte</h2>
          <div class="filter">${arten.map(a => `<button class="chip ${a === art ? "an" : ""}" data-art="${a}">${a}</button>`).join("")}</div>
          <div class="raster">${treffer.map(karte).join("")}</div>
        </section>`;
    },
    ort: nr => {
      const o = orte[nr];
      return o ? `
        <section class="rand inhalt einzeln">
          <img src="${o.bild}" alt="${o.name}">
          <div><h2>${o.name}</h2><p class="leise">${o.art}, ${o.minuten} min ab Fähre</p><p>${o.text}</p><br><a class="knopf" href="#/buchen">Hinfahren</a> &nbsp; <a href="#/orte">Alle Orte</a></div>
        </section>` : seiten.fehlt();
    },
    buchen: () => `
      <section class="rand inhalt einzeln">
        <div><h2>Überfahrt buchen</h2><p class="leise">Hin und zurück 18 € pro Person. Unterkunft nach Nächten.</p><br><img src="foto/hafen.webp" alt="Boote im Hafen"></div>
        <form>
          <label>Abfahrt <input name="tag" type="date" required></label>
          <label>Nächte <input name="naechte" type="number" min="1" max="21" value="3" required></label>
          <label>Personen <input name="personen" type="number" min="1" max="8" value="2" required></label>
          <label>Schlafen <select name="wo"><option value="12">Zelt</option><option value="48" selected>Hütte</option><option value="95">Hotel am Hafen</option></select></label>
          <p class="gesamt" role="status"></p>
          <button class="knopf">Verbindlich buchen</button>
        </form>
      </section>`,
    fehlt: () => `<section class="rand inhalt"><h2>Hier ist nur Meer.</h2><p>Diese Seite gibt es nicht. <a href="#/">Zurück an Land</a></p></section>`,
  };

  function zeige() {
    const [, name, nr] = (location.hash.slice(1) || "/").split("/");
    main.innerHTML = (Object.hasOwn(seiten, name || "start") ? seiten[name || "start"] : seiten.fehlt)(nr);
    for (const a of document.querySelectorAll("nav a")) {
      const hier = a.getAttribute("href") === "#/" + name || (name === "ort" && a.hash === "#/orte");
      a.classList.toggle("hier", hier);
      if (hier) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    }
    if (name === "buchen") rechne();
  }
  function kopf() {
    document.querySelector(".gemerkt").textContent = herzen.length;
    document.documentElement.dataset.thema = thema;
    document.querySelector(".thema").textContent = thema === "hell" ? "Dunkel" : "Hell";
  }
  function rechne() {
    const f = Object.fromEntries(new FormData(main.querySelector("form")));
    const summe = f.personen * 18 + f.naechte * f.wo * Math.ceil(f.personen / 2);
    main.querySelector(".gesamt").textContent = euro(summe);
  }

  // Ereignisse: einmal angemeldet, gelten für jede Seite
  addEventListener("hashchange", () => { zeige(); scrollTo(0, 0); main.focus({ preventScroll: true }); });
  addEventListener("scroll", () => {
    const bild = document.querySelector(".held img");
    if (bild) bild.style.transform = `translateY(${Math.min(scrollY * .12, 60)}px)`;
  }, { passive: true });
  document.addEventListener("click", e => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.herz) {
      const nr = Number(b.dataset.herz);
      herzen = herzen.includes(nr) ? herzen.filter(x => x !== nr) : [...herzen, nr];
      merke("herzen", herzen);
      b.setAttribute("aria-pressed", herzen.includes(nr));
      kopf();
    } else if (b.dataset.art) {
      art = b.dataset.art;
      zeige();
      main.querySelector(".chip.an").focus();
    } else if (b.classList.contains("thema")) {
      thema = thema === "hell" ? "dunkel" : "hell";
      merke("thema", thema);
      kopf();
    }
  });
  main.addEventListener("input", e => { if (e.target.closest("form")) rechne(); });
  main.addEventListener("submit", e => {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.target));
    main.innerHTML = `<section class="rand inhalt"><h2>Leinen los!</h2><p>Am ${new Date(f.tag).toLocaleDateString("de-DE", { day: "numeric", month: "long" })} geht es los, mit ${f.personen} Personen. Danke für deine Buchung.</p></section>`;
  });

  async function start() {
    kopf();
    try {
      const antwort = await fetch("foto/orte.json");
      orte = (await antwort.json()).map((o, nr) => ({ ...o, nr }));
      zeige();
    } catch {
      main.innerHTML = `<section class="rand inhalt"><h2>Keine Verbindung zur Insel</h2><p>Versuch es gleich noch einmal.</p></section>`;
    }
  }
  start();
</script>
</body>
</html>
```
* Beginne mit dem Routing und leeren Seiten. Fülle dann eine nach der anderen.
* Eine Funktion `karte(ort)` für die Ortskarte benutzt du auf der Startseite **und** bei den Orten.
* Für das dunkle Thema änderst du nur die Variablen: `[data-thema=dunkel] { --papier: ...; }`.
* Ereignisse meldest du einmal am Dokument an, nicht auf jeder Seite neu.
% js (async () => { window.zu = async h => { location.hash = h; await warte(160); }; await warte(350); return $$("main img").length >= 4 && $$("main img").every(b => b.alt); })() | Startseite mit großem Bild und drei Zielen
% js (async () => { await zu("#/orte"); return $$("main img").length === 5 && /Leuchtturm/.test($("main").textContent); })() | Die Seite Orte zeigt alle fünf
% js $$("nav a").some(a => a.className || a.getAttribute("aria-current")) && $$("nav a").filter(a => a.getAttribute("aria-current") || a.className).length === 1 | Die aktuelle Seite ist im Menü markiert
% js (async () => { [...$$("main button")].find(b => /^\s*meer\s*$/i.test(b.textContent)).click(); await warte(100); return $$("main img").length === 2; })() | Der Filter Meer zeigt zwei
% js (async () => { await zu("#/ort/2"); return /198 Stufen/.test($("main").textContent) && !/Lagerfeuer/.test($("main").textContent); })() | Jeder Ort hat seine Seite
% js (async () => { await zu("#/gibtesnicht"); return $("main").textContent.trim().length > 10 && !!$("main a"); })() | Falsche Adressen werden abgefangen
% js (async () => { await zu("#/orte"); [...$$("main button")].find(b => /^\s*alle\s*$/i.test(b.textContent))?.click(); await warte(80); $$("main button[aria-label], main button[aria-pressed]")[0].click(); await warte(50); return $(".gemerkt").textContent.trim() === "1"; })() | Das Herz merkt sich einen Ort
% js (async () => { const a = stil("body", "background-color"); $(".thema").click(); await warte(450); return stil("body", "background-color") !== a; })() | Das Thema schaltet um
% js neuladen() | Seite neu laden
% js (async () => { await warte(350); const [r, g, b] = stil("body", "background-color").match(/\d+/g).map(Number); return $(".gemerkt").textContent.trim() === "1" && r + g + b < 250; })() | Herz und dunkles Thema bleiben
% js (async () => { location.hash = "#/buchen"; await warte(160); const p = () => Number($(".gesamt").textContent.replace(/[^\d]/g, "")), a = p(), f = $$("main input[type=number]"); f.at(-1).value = Number(f.at(-1).value) + 2; f.at(-1).dispatchEvent(new Event("input", { bubbles: true })); await warte(50); return a > 0 && p() > a; })() | Der Preis rechnet sofort mit
% js document.documentElement.scrollWidth <= innerWidth + 1 | Nichts ragt seitlich heraus
