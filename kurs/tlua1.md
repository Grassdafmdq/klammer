# Ausgeben und Werte
Die Grundbausteine von Luau, der Sprache von Roblox.
## print
`print()` schreibt etwas ins **Ausgabe-Fenster** von Roblox Studio (Output). Spieler sehen das nicht, es ist für dich zum Testen. Mehrere Dinge trennst du mit Kommas, Luau setzt ein Leerzeichen dazwischen.
```demo
print("Hallo Roblox")
print("Level", 5, true)  --» Drei Dinge, mit Leerzeichen dazwischen
print(2 + 3)
```
?? Wer sieht die Ausgabe von `print`?
+ Du als Entwickler im Output-Fenster
- Alle Spieler im Chat
- Niemand
= Für Spieler brauchst du eine Oberfläche, etwa ein TextLabel.
!! Gib `Punkte: 100` aus, die 100 als Zahl.
```loesung
print("Punkte:", 100)
```
% code /,\s*100\s*\)/ | Schreibe 100 als Zahl mit Komma davor
## warn und error
`warn()` schreibt in Gelb und zeigt: Hier stimmt etwas nicht ganz. `error()` schreibt in Rot und **stoppt** das Skript sofort. Im Spiel laufen andere Skripte weiter.
```demo
print("normal")
warn("Kein Schwert gefunden")  --» Nur eine Warnung
print("läuft weiter")
```
?? Was macht `error("Halt")`?
+ Es stoppt das Skript mit einer roten Meldung
- Es gibt nur Text aus
- Es beendet das ganze Spiel
= Nur dieses Skript hört auf.
!! Gib mit `warn` den Text `Leben niedrig` aus und danach mit `print` `Weiter`.
```loesung
warn("Leben niedrig")
print("Weiter")
```
% code /warn\(/ | Benutze warn
## Kommentare
`--` macht den Rest der Zeile zu einem Kommentar. `--[[ ... ]]` geht über mehrere Zeilen. So schaltest du auch Code ab, ohne ihn zu löschen.
```demo
-- Startgeld für neue Spieler
print(100)
--[[ Diese beiden Zeilen
     liest nur der Mensch ]]
print(200) -- auch am Ende möglich
```
?? Wie beginnt ein Kommentar in Luau?
+ `--`
- `//`
- `#`
= Die beiden anderen gehören zu C++ und Python.
!! Schalte die zweite Zeile mit `--` ab.
```start
print("A")
print("Test")
print("B")
```
```loesung
print("A")
-- print("Test")
print("B")
```
## local
Mit `local` legst du eine Variable an. Lass es nie weg: Ohne local wird sie **global**, ist langsamer und kann von überall geändert werden. Beim Ändern schreibst du kein local mehr.
```demo
local muenzen = 5
muenzen = muenzen + 10  --» Ändern ohne local
print(muenzen)
```
?? Warum immer `local`?
+ Es ist schneller und niemand ändert sie aus Versehen
- Sonst gibt es einen Fehler
- Damit alle Skripte sie sehen
= Global geht auch, macht aber Ärger.
!! Lege `leben` mit 100 an, zieh 35 ab und gib es aus.
```loesung
local leben = 100
leben = leben - 35
print(leben)
```
% code /local\s+leben/ | Lege leben mit local an
## Mehrere Variablen auf einmal
Du kannst mehrere in einer Zeile anlegen und auch direkt tauschen: Erst wird rechts alles ausgerechnet, dann links abgelegt. Fehlt rechts etwas, wird die Variable `nil`.
```demo
local a, b = 1, 2
a, b = b, a  --» Getauscht
print(a, b)
local x, y = 5
print(x, y)  --» y ist nil
```
?? Was ist c nach `local a, b, c = 1, 2`?
+ nil
- 0
- 2
= Für c war kein Wert mehr da.
!! `local rot, blau = "Mia", "Ben"` sind zwei Teams. Tausche sie in einer Zeile und gib beide aus.
```start
local rot, blau = "Mia", "Ben"
```
```loesung
local rot, blau = "Mia", "Ben"
rot, blau = blau, rot
print(rot, blau)
```
% code /rot\s*,\s*blau\s*=\s*blau\s*,\s*rot/ | Tausche in einer Zeile
## Die Typen
Die wichtigsten Typen: `number`, `string`, `boolean`, `nil`, `table`, `function`. Anders als in Python gibt es für ganze Zahlen und Kommazahlen nur **einen** Typ. `type()` verrät ihn, `typeof()` kennt auch Roblox-Typen wie Vector3.
```demo
print(type(5), type(2.5))  --» Beide number
print(type("Hi"), type(true), type(nil))
print(type({}), type(print))
print(typeof(Vector3.new(1, 2, 3)))  --» Das kann nur typeof
```
?? Was ist `type(3.7)`?
+ number
- float
- string
= Es gibt nur diesen einen Zahlentyp.
!! Gib den Typ von `"42"` und darunter den Typ von `42` aus.
```loesung
print(type("42"))
print(type(42))
```
## nil
`nil` heißt „nichts“. Jede Variable, die es nicht gibt, ist nil. Du löschst etwas, indem du es auf nil setzt. Der häufigste Roblox-Fehler heißt `attempt to index nil with ...`: Du willst etwas von nichts haben.
```demo
local schwert = nil
print(schwert)
print(schwert == nil)
if not schwert then  --» nil zählt als falsch
    print("Kein Schwert")
end
```
?? Was bedeutet `attempt to index nil with 'Name'`?
+ Du fragst nach `.Name`, aber davor steht nil
- Der Name ist zu lang
- Name ist ein verbotenes Wort
= Meist wurde vorher etwas nicht gefunden.
!! Lege `ziel` ohne Wert an. Ist es nil, gib `Kein Ziel` aus.
```loesung
local ziel
if ziel == nil then
    print("Kein Ziel")
end
```
% code /nil|not ziel/ | Prüfe auf nil
## Text und Zahlen verbinden
`..` klebt Texte zusammen. Zahlen werden dabei von selbst zu Text. Mit `+` geht das nicht, `+` rechnet immer. Vorsicht: `"5" + 3` ist in Luau 8, weil der Text in eine Zahl verwandelt wird.
```demo
local level = 7
print("Level " .. level)
print("5" + 3)  --» 8, der Text wird zur Zahl
print("5" .. 3)  --» 53
```
?? Was ergibt `"2" .. 2`?
+ `22`
- 4
- Ein Fehler
= Zwei Punkte kleben, Plus rechnet.
!! `local name = "Mia"`, `local xp = 250`. Gib `Mia hat 250 XP` mit `..` aus.
```start
local name = "Mia"
local xp = 250
```
```loesung
local name = "Mia"
local xp = 250
print(name .. " hat " .. xp .. " XP")
```
% code /\.\./ | Benutze ..
## Lücken im Text
Mit **Backticks** `` ` `` statt Anführungszeichen darfst du Werte in geschweiften Klammern einsetzen. Auch Rechnungen gehen. Das ist meist lesbarer als viele `..`.
```demo
local name, gold = "Ben", 40
print(`{name} hat {gold} Gold`)
print(`Doppelt: {gold * 2}`)  --» Rechnen in der Lücke
```
?? Womit beginnt ein Text mit Lücken?
+ Mit einem Backtick
- Mit einem f
- Mit doppelten Anführungszeichen
= In "..." würden die Klammern einfach stehen bleiben.
!! `local runde, max = 3, 10`. Gib `Runde 3 von 10, noch 7` aus, alles mit Lücken, die 7 berechnet.
```start
local runde, max = 3, 10
```
```loesung
local runde, max = 3, 10
print(`Runde {runde} von {max}, noch {max - runde}`)
```
% code /`.*\{/ | Benutze Backticks mit Lücken
## tonumber und tostring
`tonumber("12")` macht eine Zahl aus Text. Klappt es nicht, kommt `nil` statt eines Fehlers. `tostring(x)` macht aus allem Text. Das brauchst du bei Eingabefeldern, denn dort ist alles Text.
```demo
print(tonumber("12") + 1)
print(tonumber("abc"))  --» nil
print(tonumber("3.5"))
print(tostring(true) .. "!")
print(tonumber("ff", 16))  --» Auch andere Zahlensysteme
```
?? Was liefert `tonumber("zehn")`?
+ nil
- 10
- 0
= Es muss eine geschriebene Zahl sein.
!! `local eingabe = "x9"`. Gib die Zahl aus oder `Keine Zahl`, wenn es keine ist.
```start
local eingabe = "x9"
```
```loesung
local eingabe = "x9"
local z = tonumber(eingabe)
if z then
    print(z)
else
    print("Keine Zahl")
end
```
% code /tonumber\(/ | Benutze tonumber

# Rechnen
Alle Zeichen und die ganze math-Bibliothek.
## Rechenzeichen
`+ - * /` wie in der Schule, dazu `^` für hoch, `%` für den Rest und `//` für ganzzahlig teilen. `/` liefert immer den genauen Wert. Glatte Ergebnisse zeigt Luau ohne Komma an.
```demo
print(10 / 4, 10 // 4, 10 % 4)
print(2 ^ 10)
print(8 / 2)  --» 4, nicht 4.0
```
?? Wie rechnest du 3 hoch 4?
+ `3 ^ 4`
- `3 ** 4`
- `pow(3, 4)`
= Das Dach ist in Luau wirklich hoch.
!! 100 Münzen, ein Trank kostet 30. Gib aus, wie viele Tränke man kaufen kann, darunter den Rest.
```loesung
print(100 // 30)
print(100 % 30)
```
% code /\/\// | Benutze //
% code /%/ | Benutze %
## Kurzformen
`x += 5` ist kurz für `x = x + 5`. Es gibt auch `-=`, `*=`, `/=`, `//=`, `%=`, `^=` und `..=` für Texte. `x++` wie in C++ gibt es **nicht**.
```demo
local xp = 10
xp += 5
xp *= 2
print(xp)
local s = "Ha"
s ..= "ha"  --» Text anhängen
print(s)
```
?? Wie zählst du in Luau eins dazu?
+ `x += 1`
- `x++`
- `++x`
= Das ++ gibt es nur in anderen Sprachen.
!! `local gold = 80`. Halbiere es, dann zieh 15 ab, nur mit Kurzformen. Gib es aus.
```start
local gold = 80
```
```loesung
local gold = 80
gold /= 2
gold -= 15
print(gold)
```
% code /\/=/ | Benutze /=
% code /-=/ | Benutze -=
## math.floor, ceil und round
`math.floor` rundet ab, `math.ceil` auf, `math.round` normal. Für zwei Nachkommastellen: mal 100, runden, durch 100.
```demo
print(math.floor(3.9), math.ceil(3.1), math.round(3.5))
local preis = 3.14159
print(math.round(preis * 100) / 100)  --» Zwei Stellen
```
?? Was ist `math.ceil(2.01)`?
+ 3
- 2
- 2.1
= ceil geht immer nach oben.
!! 37 Spieler, 8 pro Runde. Gib aus, wie viele Runden nötig sind.
```loesung
print(math.ceil(37 / 8))
```
% code /math\.ceil\(/ | Benutze math.ceil
## math.min, max und clamp
`math.max` liefert das Größte, `math.min` das Kleinste. `math.clamp(x, unten, oben)` hält einen Wert in Grenzen: perfekt für Leben, das nie unter 0 und nie über das Maximum geht.
```demo
print(math.max(3, 9, 5), math.min(3, 9, 5))
print(math.clamp(150, 0, 100))
print(math.clamp(-20, 0, 100))
```
?? Was ist `math.clamp(50, 0, 100)`?
+ 50
- 0
- 100
= Der Wert liegt schon in den Grenzen.
!! `local leben = 90`. Ein Heiltrank gibt 25, das Maximum ist 100. Gib das neue Leben aus.
```start
local leben = 90
```
```loesung
local leben = 90
leben = math.clamp(leben + 25, 0, 100)
print(leben)
```
% code /math\.(clamp|min)\(/ | Benutze math.clamp
## math.random
`math.random()` liefert eine Kommazahl von 0 bis 1, `math.random(6)` eine ganze Zahl von 1 bis 6, `math.random(5, 10)` von 5 bis 10. Beide Grenzen zählen mit.
```demo
local w = math.random(6)
print(w >= 1 and w <= 6)
local namen = {"Rot", "Blau", "Gelb"}
local zufall = namen[math.random(#namen)]  --» Zufälliger Eintrag
print(zufall ~= nil)
```
?? Wie ziehst du einen zufälligen Eintrag aus `t`?
+ `t[math.random(#t)]`
- `math.random(t)`
- `t.random()`
= Von 1 bis zur Länge, das passt genau zu den Nummern.
!! Würfle 200-mal mit `math.random(6)` und zähle mit, wie oft etwas **außerhalb** von 1 bis 6 kam. Gib die Zahl aus.
```loesung
local falsch = 0
for i = 1, 200 do
    local w = math.random(6)
    if w < 1 or w > 6 then
        falsch += 1
    end
end
print(falsch)
```
% code /math\.random\(\s*(1\s*,\s*)?6\s*\)/ | Würfle mit math.random(6)
## Random.new
Für bessere Kontrolle gibt es das `Random`-Objekt. Mit einer Startzahl (Seed) kommt immer dieselbe Folge heraus. So bekommen alle Spieler dieselbe Zufallswelt. `NextInteger(a, b)` für ganze Zahlen, `NextNumber(a, b)` mit Komma.
```demo
local a = Random.new(42)
local b = Random.new(42)  --» Gleiche Startzahl
print(a:NextInteger(1, 100) == b:NextInteger(1, 100))  --» Gleiche Folge
local z = a:NextNumber(0, 1)
print(z >= 0 and z <= 1)
```
?? Warum benutzt man eine feste Startzahl?
+ Damit immer dieselbe Zufallswelt entsteht
- Damit es zufälliger wird
- Weil es sonst nicht geht
= So kann man eine Welt über ihre Nummer teilen.
!! Lege zwei `Random.new(7)` an, zieh aus beiden 5 Zahlen von 1 bis 1000 und zähle, wie viele gleich sind. Gib die Anzahl aus.
```loesung
local a, b = Random.new(7), Random.new(7)
local gleich = 0
for i = 1, 5 do
    if a:NextInteger(1, 1000) == b:NextInteger(1, 1000) then
        gleich += 1
    end
end
print(gleich)
```
% code /Random\.new\(\s*7\s*\)/ | Benutze Random.new(7)
## Winkel mit math.rad
Roblox rechnet Winkel in **Radiant**. `math.rad(90)` macht aus Grad Radiant, `math.deg` geht zurück. Mit `math.cos` und `math.sin` findest du Punkte auf einem Kreis, zum Beispiel um Säulen im Kreis aufzustellen.
```demo
print(math.rad(180) == math.pi)
for grad = 0, 270, 90 do
    local w = math.rad(grad)
    print(grad, math.round(math.cos(w) * 10), math.round(math.sin(w) * 10))  --» x und z
end
```
?? Warum `math.rad(45)` bei `CFrame.Angles`?
+ Weil Roblox Radiant erwartet, nicht Grad
- Um zu runden
- Damit es sich dreht
= Ohne math.rad wären 45 über sieben volle Drehungen.
!! Gib den Sinus von 30 Grad aus, auf 2 Stellen gerundet.
```loesung
print(math.round(math.sin(math.rad(30)) * 100) / 100)
```
% code /math\.rad\(/ | Benutze math.rad
## abs, sqrt, sign und huge
`math.abs` ist der Betrag, `math.sqrt` die Wurzel, `math.sign` liefert 1, 0 oder -1 je nach Vorzeichen. `math.huge` ist unendlich, gut als Startwert, wenn du das **Kleinste** suchst.
```demo
print(math.abs(-7), math.sqrt(81), math.sign(-3))
local naechster = math.huge  --» Alles ist kleiner
for _, d in {40, 12, 33} do
    if d < naechster then
        naechster = d
    end
end
print(naechster)
```
?? Warum startet man bei der Suche nach dem Kleinsten mit `math.huge`?
+ Dann ist jeder echte Wert kleiner
- Es ist der kleinste Wert
- Damit nichts gefunden wird
= Mit 0 als Start würde man nie etwas finden.
!! `local abstaende = {25, 8, 60, 14}`. Finde mit einer Schleife den kleinsten, starte mit `math.huge`, und gib ihn aus.
```start
local abstaende = {25, 8, 60, 14}
```
```loesung
local abstaende = {25, 8, 60, 14}
local kleinster = math.huge
for _, a in abstaende do
    if a < kleinster then
        kleinster = a
    end
end
print(kleinster)
```
% code /math\.huge/ | Benutze math.huge

# Entscheiden
Vergleiche, Logik und die Tricks mit and und or.
## Vergleichen
`==` gleich, `~=` ungleich (nicht `!=`!), `<`, `>`, `<=`, `>=`. Text und Zahl sind nie gleich: `"5" == 5` ist falsch. Und vergleichst du mit `<` Text und Zahl, gibt es einen Fehler.
```demo
print(5 == 5, 5 ~= 5)
print("5" == 5)  --» Falsch, verschiedene Typen
print("Apfel" < "Birne")
```
?? Wie schreibt man „ungleich“ in Luau?
+ `~=`
- `!=`
- `<>`
= Die Tilde bedeutet hier „nicht“.
!! Gib in drei Zeilen aus: ob 7 ungleich 8 ist, ob `"a"` gleich `"A"` ist, ob 3 kleiner oder gleich 3 ist.
```loesung
print(7 ~= 8)
print("a" == "A")
print(3 <= 3)
```
% code /~=/ | Benutze ~=
## if, elseif, else
Jedes `if` braucht ein `then` und am Schluss ein `end`. `elseif` schreibt man in **einem** Wort. Schreibst du `else if` getrennt, brauchst du ein `end` mehr.
```demo
local punkte = 75
if punkte >= 90 then
    print("Gold")
elseif punkte >= 60 then  --» Ein Wort
    print("Silber")
else
    print("Bronze")
end
```
?? Wie viele `end` braucht ein if mit zwei `elseif`?
+ Eines
- Drei
- Keines
= Alles zusammen ist ein einziger Block.
!! `local leben = 15`. Unter 1 `Tot`, unter 30 `Kritisch`, sonst `Gut`.
```start
local leben = 15
```
```loesung
local leben = 15
if leben < 1 then
    print("Tot")
elseif leben < 30 then
    print("Kritisch")
else
    print("Gut")
end
```
% code /elseif/ | Benutze elseif
## Was zählt als wahr?
In Luau sind nur `false` und `nil` falsch. **Alles andere ist wahr**, auch `0` und der leere Text! Das ist anders als in Python und C++ und führt zu Fehlern, wenn man es nicht weiß.
```demo
if 0 then print("0 ist wahr!") end
if "" then print("Leerer Text auch") end
if not nil then print("nil ist falsch") end
```
?? Was passiert bei `if 0 then print("ja") end`?
+ Es gibt ja aus
- Nichts
- Ein Fehler
= Für 0 musst du ausdrücklich `== 0` schreiben.
!! `local gold = 0`. Gib `Pleite` aus, wenn gold 0 ist, sonst `Reich`.
```start
local gold = 0
```
```loesung
local gold = 0
if gold == 0 then
    print("Pleite")
else
    print("Reich")
end
```
## and, or, not
`and`: beide müssen stimmen. `or`: mindestens eines. `not`: dreht um. Luau hört auf, sobald es feststeht. Das schützt vor Fehlern: `teil and teil.Name` fragt erst, ob es teil gibt.
```demo
local alter, ticket = 14, false
print(alter >= 12 and ticket)
print(alter >= 18 or ticket == false)
local teil = nil
print(teil and teil.Name)  --» Kein Fehler, nur nil
```
?? Warum ist `spieler and spieler.Name` sicher?
+ Ist spieler nil, wird .Name nie gefragt
- Weil and Fehler abfängt
- Es ist nicht sicher
= Links nil, also ist schon Schluss.
!! `local level, key = 12, true`. Gib aus, ob man in die Höhle darf: Level mindestens 10 **und** key.
```start
local level, key = 12, true
```
```loesung
local level, key = 12, true
print(level >= 10 and key)
```
% code /\band\b/ | Benutze and
## Vorgabe mit or
`a or b` liefert a, wenn a nicht falsch oder nil ist, sonst b. Damit setzt man **Vorgabewerte** in einem Wort. Das siehst du in fast jedem Roblox-Skript.
```demo
local eingestellt = nil
local tempo = eingestellt or 16  --» Kein Wert? Dann 16
print(tempo)
local name = "Mia" or "Gast"
print(name)
```
?? Was ist `false or 5`?
+ 5
- false
- true
= Vorsicht: Bei `false` als gewolltem Wert geht der Trick schief.
!! `local spielstand = {gold = 70}`. Gib `spielstand.gold` mit der Vorgabe 0 aus und darunter `spielstand.level` mit der Vorgabe 1.
```start
local spielstand = {gold = 70}
```
```loesung
local spielstand = {gold = 70}
print(spielstand.gold or 0)
print(spielstand.level or 1)
```
% code /\bor\s+1/ | Benutze or für die Vorgabe
## if als Wert
`if frage then a else b` darf auch rechts vom `=` stehen und liefert dann einen Wert. Dabei gibt es **kein** `end`. Älter ist der Trick `frage and a or b`, der aber schiefgeht, wenn a falsch oder nil ist.
```demo
local leben = 20
local farbe = if leben > 50 then "grün" else "rot"  --» Kein end
print(farbe)
print(leben > 0 and "lebt" or "tot")  --» Der alte Trick
```
?? Was fehlt der Wert-Form von if?
+ Das `end`
- Das `then`
- Das `else`
= else ist hier sogar Pflicht.
!! `local punkte = 1`. Gib `1 Punkt` oder `x Punkte` aus, mit if als Wert.
```start
local punkte = 1
```
```loesung
local punkte = 1
print(punkte .. " " .. if punkte == 1 then "Punkt" else "Punkte")
```
% code /=?\s*\(?\s*if\b.*then.*else/ | Benutze if als Wert in einer Zeile
### Schaden berechnen
Ein echter Kampfwert aus mehreren Regeln.
!! Schreibe `schaden(grund, krit, schild)`: Bei `krit` doppelter Schaden, dann `schild` abziehen, nie unter 1, gerundet mit `math.round`. Gib `schaden(20, false, 5)`, `schaden(20, true, 5)` und `schaden(3, false, 50)` aus.
```loesung
local function schaden(grund, krit, schild)
    local s = if krit then grund * 2 else grund
    return math.max(1, math.round(s - schild))
end
print(schaden(20, false, 5))
print(schaden(20, true, 5))
print(schaden(3, false, 50))
```
~ Erst verdoppeln, falls kritisch
~ Dann den Schild abziehen
~ `math.max(1, ...)` sorgt für mindestens 1
* `if krit then grund * 2 else grund` geht als Wert.
% test schaden(10, true, 0) == 20 | Ein kritischer Treffer ohne Schild

# Schleifen
for, while, repeat und wie man durch Tabellen läuft.
## for mit Zahlen
`for i = 1, 5 do ... end` zählt von 1 bis 5, und **beide** Grenzen zählen mit. Eine dritte Zahl ist die Schrittweite. Das ist anders als `range` in Python.
```demo
for i = 1, 3 do
    print("Runde", i)
end
for i = 10, 0, -5 do  --» Rückwärts
    print(i)
end
```
?? Wie oft läuft `for i = 0, 10 do`?
+ 11-mal
- 10-mal
- 9-mal
= 0 und 10 zählen beide mit.
!! Gib alle geraden Zahlen von 2 bis 10 aus, mit der Schrittweite.
```loesung
for i = 2, 10, 2 do
    print(i)
end
```
% code /for\s+\w+\s*=\s*2\s*,\s*10\s*,\s*2/ | Benutze die Schrittweite 2
## while
`while frage do ... end` läuft, solange die Frage stimmt. In Roblox ist `while true do` üblich für etwas, das ewig läuft. Dann **muss** `task.wait()` darin stehen, sonst friert alles ein.
```demo
local gold, tage = 0, 0
while gold < 100 do
    gold += 30
    tage += 1
end
print(tage, gold)
```
?? Was passiert bei `while true do end` ohne Pause?
+ Das Spiel friert ein
- Nichts
- Es läuft einmal
= Roblox bricht so ein Skript nach einer Weile ab.
!! Ein Virus verdoppelt sich: Starte mit 1, bis mehr als 500 da sind. Gib die Zahl der Runden aus.
```loesung
local n, runden = 1, 0
while n <= 500 do
    n *= 2
    runden += 1
end
print(runden)
```
% code /\bwhile\b/ | Benutze while
## repeat until
`repeat ... until frage` läuft **mindestens einmal** und hört auf, wenn die Frage **stimmt**. Das ist genau andersherum als bei while.
```demo
local versuche = 0
repeat
    versuche += 1
until versuche * versuche > 50  --» Stopp, sobald es stimmt
print(versuche)
```
?? Wann endet `repeat ... until x > 5`?
+ Sobald x größer als 5 ist
- Solange x größer als 5 ist
- Nach 5 Runden
= until heißt „bis“.
!! Zieh mit `repeat` von 100 immer 17 ab, **bis** die Zahl unter 20 liegt, und gib sie aus.
```loesung
local n = 100
repeat
    n -= 17
until n < 20
print(n)
```
% code /\brepeat\b/ | Benutze repeat
## Durch Listen laufen
`for nummer, wert in liste do` gibt dir Nummer und Eintrag. Die Nummern beginnen in Luau bei **1**, nicht bei 0. Brauchst du die Nummer nicht, schreib `_` dafür. In älteren Skripten steht `ipairs(liste)`, das geht genauso.
```demo
local tiere = {"Hund", "Katze", "Maus"}
for i, tier in tiere do
    print(i, tier)
end
for _, tier in ipairs(tiere) do  --» Ältere Schreibweise
    print(tier)
end
```
?? Welche Nummer hat der erste Eintrag?
+ 1
- 0
- Es kommt darauf an
= Luau zählt wie Menschen.
!! `local waffen = {"Bogen", "Axt", "Stab"}`. Gib `1. Bogen` und so weiter aus.
```start
local waffen = {"Bogen", "Axt", "Stab"}
```
```loesung
local waffen = {"Bogen", "Axt", "Stab"}
for i, w in waffen do
    print(i .. ". " .. w)
end
```
% code /\bin\b/ | Lauf mit for ... in
## Durch Wörterbücher laufen
Bei Tabellen mit Namen liefert die Schleife Schlüssel und Wert, aber in **beliebiger Reihenfolge**! Willst du eine feste, sammelst du die Schlüssel und sortierst sie. `pairs(t)` ist die ältere Schreibweise.
```demo
local preise = {Schwert = 50, Trank = 10}
local summe = 0
for name, preis in preise do
    summe += preis
end
print(summe)
local namen = {}
for name in preise do table.insert(namen, name) end
table.sort(namen)  --» Jetzt fest sortiert
print(table.concat(namen, ", "))
```
?? In welcher Reihenfolge kommen die Schlüssel?
+ Das ist nicht festgelegt
- Alphabetisch
- Wie eingetragen
= Verlass dich nie darauf.
!! `local tasche = {Holz = 4, Stein = 7, Gold = 2}`. Gib die Summe aller Mengen aus.
```start
local tasche = {Holz = 4, Stein = 7, Gold = 2}
```
```loesung
local tasche = {Holz = 4, Stein = 7, Gold = 2}
local summe = 0
for _, menge in tasche do
    summe += menge
end
print(summe)
```
% code /\bin\b/ | Lauf mit einer Schleife durch
## break und continue
`break` beendet die Schleife, `continue` springt zum nächsten Durchlauf. In Listen mit gemischten Dingen überspringt man damit alles Unpassende.
```demo
for i = 1, 10 do
    if i % 2 == 0 then continue end  --» Gerade überspringen
    if i > 7 then break end
    print(i)
end
```
?? Du suchst einen bestimmten Spieler in einer Liste. Was tust du, wenn du ihn hast?
+ `break`, der Rest ist egal
- `continue`
- Weiterlaufen
= So spart man unnötige Arbeit.
!! `local werte = {5, 0, 8, 0, 3, 99, 4}`. Zähle zusammen, überspringe Nullen mit `continue` und höre bei 99 mit `break` auf. Gib die Summe aus.
```start
local werte = {5, 0, 8, 0, 3, 99, 4}
```
```loesung
local werte = {5, 0, 8, 0, 3, 99, 4}
local summe = 0
for _, w in werte do
    if w == 0 then continue end
    if w == 99 then break end
    summe += w
end
print(summe)
```
% code /\bcontinue\b/ | Benutze continue
% code /\bbreak\b/ | Benutze break
## Schleifen verschachteln
Eine Schleife in der anderen baut Flächen, eine dritte baut Würfel. In Roblox entstehen so Böden aus Blöcken: außen x, innen z. 20 mal 20 sind schon 400 Teile, also Vorsicht mit großen Zahlen.
```demo
local anzahl = 0
for x = 1, 4 do
    for z = 1, 5 do
        anzahl += 1
    end
end
print(anzahl)
for y = 1, 3 do
    print(string.rep("#", y))
end
```
?? Wie viele Teile baut `for x = 1, 10` mit `for y = 1, 10` und `for z = 1, 10` darin?
+ 1000
- 30
- 100
= Zehn mal zehn mal zehn.
!! Gib ein Schachbrett aus 4 Zeilen aus: abwechselnd `#` und `.`, erste Zeile `#.#.`, zweite `.#.#`.
```loesung
for y = 1, 4 do
    local zeile = ""
    for x = 1, 4 do
        zeile ..= if (x + y) % 2 == 0 then "#" else "."
    end
    print(zeile)
end
```
% code /for[\s\S]*for/ | Benutze zwei Schleifen
