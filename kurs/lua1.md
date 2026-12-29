# Erste Befehle
Luau ist die Sprache von Roblox. Mit diesen paar Wörtern fängt jedes Spiel an.
## Hallo Roblox
Ein Skript ist eine Liste von Befehlen. Roblox liest sie von oben nach unten.

`print` schreibt etwas in die **Ausgabe**. In Roblox Studio ist das ein eigenes Fenster, dort siehst du, was dein Skript gerade macht. Text steht immer in Anführungszeichen.
```demo
print("Hallo Roblox")  --» Schreibt den Text in die Ausgabe
print("Mein erstes Skript")  --» Jeder print beginnt eine neue Zeile
-- Das hier ist ein Kommentar  --» Alles nach zwei Strichen überspringt Roblox
```
?? Was macht Roblox mit einer Zeile, die mit `--` beginnt?
+ Gar nichts, sie ist nur für Menschen
- Es zieht etwas ab
- Es druckt sie aus
= Kommentare helfen dir und anderen, den Code zu verstehen.
!! Gib genau diese zwei Zeilen aus: `Willkommen auf meiner Insel` und darunter `Drücke Start!`
```start
print("Willkommen ...")
```
```loesung
print("Willkommen auf meiner Insel")
print("Drücke Start!")
```
* Du brauchst zwei Befehle, jeden in einer eigenen Zeile.
* Groß- und Kleinschreibung und das Ausrufezeichen müssen stimmen.
## Rechnen
Zahlen brauchen keine Anführungszeichen. Kommazahlen schreibst du mit Punkt: `2.5`.

| Zeichen | Bedeutung |
|---|---|
| `+` `-` `*` `/` | plus, minus, mal, geteilt |
| `//` | geteilt, nur der ganze Teil |
| `%` | der Rest beim Teilen |
| `^` | hoch |
```demo
print(16 * 2)  --» Doppeltes Lauftempo
print(100 - 35)  --» Leben nach einem Treffer
print(7 / 2)
print(7 // 2)  --» Wie oft passt 2 ganz in 7? 3 mal
print(7 % 2)  --» Es bleibt 1 übrig
print(2 ^ 5)  --» 2 mal 2 mal 2 mal 2 mal 2
```
?? Was ergibt `17 % 5`?
- 3
+ 2
- 3.4
= 5 passt dreimal in 17, das sind 15. Es bleiben 2.
!! Ein Turm hat 12 Stockwerke, jedes ist 9 Studs hoch. Gib die Höhe des Turms aus. Darunter: Wie viele Münzen bleiben übrig, wenn 4 Spieler 50 Münzen gerecht teilen?
```start
print()
```
```loesung
print(12 * 9)
print(50 % 4)
```
* Höhe: Stockwerke mal Studs.
* Der Rest kommt mit `%`.
% code /\*/ | Rechne mit `*`
% code /%/ | Nutze `%` für den Rest
## Variablen
Eine Variable ist ein Name für einen Wert. In Luau legst du sie mit `local` an. Beim Ändern lässt du `local` weg, sonst entsteht eine neue.

Namen beginnen mit einem Buchstaben. In Roblox schreibt man sie meist so: `anzahlLeben`, jedes neue Wort groß.
```demo
local name = "Mina"  --» local legt die Variable an
local punkte = 10
print(name)  --» Ohne Anführungszeichen: der Inhalt
punkte = punkte + 5  --» Ändern geht ohne local
print(punkte)
punkte += 1  --» Kurzform für punkte = punkte + 1
print(punkte)
```
?? Was steht am Ende in `x`?
```code
local x = 4
x = x * 3
x -= 2
```
+ 10
- 4
- 12
= 4 mal 3 ist 12, minus 2 ist 10.
!! Lege `leben` mit 100 an und gib es aus. Dann trifft ein Schwert: zieh 30 ab und gib `leben` nochmal aus.
```start
local leben = 100
```
```loesung
local leben = 100
print(leben)
leben -= 30
print(leben)
```
* Abziehen: `leben = leben - 30` oder kurz `leben -= 30`.
% code /leben\s*(=\s*leben\s*-\s*30|-=\s*30)/ | Verändere die Variable, statt eine neue Zahl auszugeben
## Texte zusammenbauen
Zwei Wege, Text und Werte zu mischen: Mit `..` klebst du Stücke zusammen. Oder du setzt den ganzen Text zwischen zwei **schräge Striche** (die Taste neben dem ß, mit Umschalt) und schreibst die Variablen in geschweifte Klammern.
```demo
local name = "Mina"
local level = 4
print(name .. " ist auf Level " .. level)  --» .. klebt zusammen. Die Leerzeichen gehören in den Text
print(`{name} ist auf Level {level}`)  --» Dasselbe, mit schrägen Strichen
print(`Nächstes Level: {level + 1}`)  --» In den Klammern darf gerechnet werden
print("Zeile eins\nZeile zwei")  --» \n ist ein Zeilenumbruch
```
?? Was gibt `print("Level" .. 5)` aus?
+ Level5
- Level 5
- Einen Fehler
= `..` fügt kein Leerzeichen ein.
!! Gib aus: `Leo hat 3 Schwerter und kauft 2. Jetzt sind es 5.` Name und Anzahl kommen aus den Variablen, die Summe wird berechnet.
```start
local name = "Leo"
local schwerter = 3
local neu = 2

```
```loesung
local name = "Leo"
local schwerter = 3
local neu = 2
print(`{name} hat {schwerter} Schwerter und kauft {neu}. Jetzt sind es {schwerter + neu}.`)
```
* In den geschweiften Klammern kannst du rechnen: `{schwerter + neu}`.
% nicht /Jetzt sind es 5/ | Die 5 soll berechnet werden
### Robux-Rechner
!! Du verkaufst einen Hut im Shop. Roblox behält 30 Prozent, du bekommst 70 Prozent. Rechne aus, was übrig bleibt.
~ Variablen für den Namen, den Preis (`80`) und die Verkäufe (`25`)
~ Rechne Einnahmen, Gebühr und deinen Anteil aus
~ Gib vier Zeilen aus, genau wie im Ziel
```start
local hut = "Drachenhelm"
local preis = 80
local verkauft = 25

```
```loesung
local hut = "Drachenhelm"
local preis = 80
local verkauft = 25

local einnahmen = preis * verkauft
local gebuehr = einnahmen * 30 / 100

print(`{hut}: {verkauft} mal verkauft`)
print(`Einnahmen: {einnahmen}`)
print(`Roblox behält: {gebuehr}`)
print(`Für dich: {einnahmen - gebuehr}`)
```
* 30 Prozent von etwas: mal 30, geteilt durch 100.
* Speichere Zwischenergebnisse in eigenen Variablen, dann bleibt es lesbar.
% code /preis\s*\*\s*verkauft|verkauft\s*\*\s*preis/ | Die Einnahmen werden aus Preis und Verkäufen berechnet

# Entscheidungen
Dein Spiel reagiert: Tür auf oder zu, gewonnen oder verloren.
## Wahr oder falsch
Ein Vergleich hat immer eines von zwei Ergebnissen: `true` (wahr) oder `false` (falsch).

| Zeichen | Bedeutung |
|---|---|
| `==` | gleich |
| `~=` | ungleich |
| `<` `>` | kleiner, größer |
| `<=` `>=` | kleiner oder gleich, größer oder gleich |

Ein `=` **setzt** einen Wert, zwei `==` **vergleichen**. Das verwechselt jeder am Anfang.
```demo
local level = 7
print(level > 5)
print(level == 10)
print(level ~= 10)  --» Ungleich. In anderen Sprachen heißt das !=
local hatSchluessel = true  --» true und false kann man auch speichern
print(hatSchluessel)
```
?? Womit prüfst du, ob `x` gleich 5 ist?
- x = 5
+ x == 5
- x ~= 5
= Ein einzelnes = würde x auf 5 setzen.
!! `muenzen` ist 45, ein Schwert kostet 50. Gib zwei Zeilen aus: ob du es dir leisten kannst, und ob dir **genau** 5 Münzen fehlen.
```start
local muenzen = 45
local preis = 50
```
```loesung
local muenzen = 45
local preis = 50
print(muenzen >= preis)
print(preis - muenzen == 5)
```
* Die erste Frage: `muenzen >= preis`.
* Was fehlt, ist `preis - muenzen`. Vergleiche es mit 5.
% code />=/ | Vergleiche mit `>=`
## Wenn, dann
`if` führt Code nur aus, wenn etwas wahr ist. Dahinter kommt `then`, am Ende des Blocks `end`. Dazwischen rückst du ein. `else` ist für alle anderen Fälle.
```demo
local leben = 20

if leben <= 0 then  --» if Bedingung then
    print("Besiegt")
elseif leben < 30 then  --» Nächster Versuch, nur wenn der erste falsch war
    print("Vorsicht, wenig Leben!")
else  --» Alles andere
    print("Alles gut")
end  --» Schließt den ganzen Block
```
?? Was fehlt hier?
```code
if punkte > 10 then
    print("Super")
```
+ end am Schluss
- Ein Doppelpunkt
- Klammern um punkte > 10
= Jedes if braucht sein end.
!! Gib je nach `punkte` aus: ab 100 `Gold`, ab 50 `Silber`, sonst `Bronze`.
```start
local punkte = 64

```
```loesung
local punkte = 64

if punkte >= 100 then
    print("Gold")
elseif punkte >= 50 then
    print("Silber")
else
    print("Bronze")
end
```
* Prüfe zuerst den höchsten Wert, dann mit `elseif` den nächsten.
% code /elseif/ | Nutze `elseif`
% code /Gold[\s\S]*Bronze|Bronze[\s\S]*Gold/ | Alle drei Fälle sind da
## Und, oder, nicht
`and` ist wahr, wenn **beides** stimmt. `or` ist wahr, wenn **mindestens eins** stimmt. `not` dreht um.

In Luau gelten nur `false` und `nil` als falsch. `nil` heißt: gar nichts da. Eine Variable, die du nie angelegt hast, ist `nil`. Praktisch: `wert or ersatz` nimmt den Ersatz, wenn `wert` fehlt.
```demo
local level = 12
local hatPass = false

if level >= 10 and hatPass then
    print("VIP-Raum offen")
elseif level >= 10 or hatPass then  --» Eines von beiden reicht
    print("Nur die Lobby")
end
if not hatPass then print("Kein Pass") end  --» Kurze Blöcke dürfen in eine Zeile

local spitzname = nil
print(spitzname or "Unbekannt")  --» Ersatzwert, wenn nichts da ist
```
?? Was ist `true and false`?
- true
+ false
- nil
= Bei and muss beides wahr sein.
!! Eine Tür öffnet sich, wenn man einen Schlüssel hat **oder** Level 20 erreicht hat, aber **nie**, wenn der Alarm an ist. Gib `Offen` oder `Zu` aus.
```start
local schluessel = true
local level = 5
local alarm = false

```
```loesung
local schluessel = true
local level = 5
local alarm = false

if (schluessel or level >= 20) and not alarm then
    print("Offen")
else
    print("Zu")
end
```
* Setze Klammern um den Oder-Teil: `(a or b) and not c`.
% code /\bor\b/ | Nutze `or`
% code /not\s+alarm|alarm\s*==\s*false|if\s+alarm/ | Der Alarm wird beachtet
## Die kurze Form
Manchmal brauchst du nur einen von zwei Werten. Dafür gibt es `if ... then ... else ...` mitten in einer Zeile, ohne `end`.

`math` hat viele Helfer: `math.max` gibt den größten Wert, `math.min` den kleinsten, `math.floor` rundet ab, `math.clamp` hält eine Zahl in Grenzen, `math.random(1, 6)` würfelt.
```demo
local muenzen = 1
print(`{muenzen} {if muenzen == 1 then "Münze" else "Münzen"}`)  --» Einer von zwei Werten
local leben = 130
leben = math.clamp(leben, 0, 100)  --» Nie unter 0, nie über 100
print(leben)
print(math.floor(7.9), math.max(3, 9, 5))  --» print kann mehrere Werte
local wurf = math.random(1, 6)  --» Jedes Mal anders
print(wurf >= 1 and wurf <= 6)
```
?? Was ergibt `math.clamp(-20, 0, 100)`?
- -20
+ 0
- 100
= Der Wert wird an die untere Grenze geholt.
!! Ein Heiltrank gibt 50 Leben, aber nie über `maximum`. Rechne das neue Leben aus und gib aus: `Leben: 100 (voll)`. Ist es nicht voll, steht `(verletzt)` da.
```start
local leben = 70
local maximum = 100

```
```loesung
local leben = 70
local maximum = 100

leben = math.min(leben + 50, maximum)
print(`Leben: {leben} ({if leben == maximum then "voll" else "verletzt"})`)
```
* `math.min(leben + 50, maximum)` nimmt den kleineren Wert.
% code /math\.(min|clamp)/ | Nutze `math.min` oder `math.clamp`
### Türsteher
!! Vor dem Boss-Raum steht ein Wächter. Er prüft alles der Reihe nach und sagt genau, was fehlt.
~ Level unter 15: `Zu schwach. Dir fehlen 3 Level.` (die Zahl wird berechnet)
~ Sonst, wenn das Leben unter 50 ist: `Erst heilen!`
~ Sonst, wenn weder Schwert noch Zauberstab da ist: `Ohne Waffe? Nein.`
~ Sonst: `Viel Glück, Mina!` mit dem Namen aus der Variable
```start
local name = "Mina"
local level = 12
local leben = 80
local schwert = false
local zauberstab = true

```
```loesung
local name = "Mina"
local level = 12
local leben = 80
local schwert = false
local zauberstab = true

if level < 15 then
    print(`Zu schwach. Dir fehlen {15 - level} Level.`)
elseif leben < 50 then
    print("Erst heilen!")
elseif not schwert and not zauberstab then
    print("Ohne Waffe? Nein.")
else
    print(`Viel Glück, {name}!`)
end
```
* Die Reihenfolge zählt: Beim ersten Treffer ist Schluss.
* Weder noch heißt: `not schwert and not zauberstab`.
* Ändere die Werte oben und probiere alle vier Antworten aus.
% code /15\s*-\s*level/ | Die fehlenden Level werden berechnet
% code /Erst heilen[\s\S]*Ohne Waffe|Ohne Waffe[\s\S]*Erst heilen/ | Alle Fälle sind da
% code /not\s+schwert\s+and\s+not\s+zauberstab|not\s*\(\s*schwert\s+or\s+zauberstab\s*\)|not\s+zauberstab\s+and\s+not\s+schwert/ | Beide Waffen werden geprüft

# Schleifen
Hundert Blöcke bauen? Einmal schreiben, hundertmal ausführen.
## Zählen mit for
`for i = 1, 5 do` wiederholt den Block fünfmal. `i` ist beim ersten Mal 1, dann 2 und so weiter. Mit einer dritten Zahl bestimmst du die Schrittweite, auch rückwärts.
```demo
for i = 1, 3 do  --» Von 1 bis 3, beide zählen mit
    print("Runde " .. i)
end

for i = 10, 0, -5 do  --» Schrittweite minus 5
    print(i)
end
print("Los!")
```
?? Wie oft läuft `for i = 2, 10, 2 do`?
- 10 mal
+ 5 mal
- 2 mal
= Mit 2, 4, 6, 8 und 10.
!! Gib einen Countdown aus: `5`, `4`, `3`, `2`, `1` und danach `Start!`
```start

```
```loesung
for i = 5, 1, -1 do
    print(i)
end
print("Start!")
```
* Start 5, Ende 1, Schritt -1.
* `Start!` kommt erst nach dem `end`.
% code /for\s+\w+\s*=/ | Nutze `for`
## Wiederholen, solange
`while` läuft, **solange** etwas wahr ist. Damit sie endet, muss sich drinnen etwas ändern. `repeat ... until` läuft mindestens einmal und hört auf, **sobald** etwas wahr wird.

In Roblox gehört in jede Endlosschleife ein `task.wait()`, sonst friert das Spiel ein.
```demo
local leben = 100
local treffer = 0
while leben > 0 do  --» Solange noch Leben da ist
    leben -= 35
    treffer += 1
end
print("Besiegt nach " .. treffer .. " Treffern")

local wurf
repeat  --» Läuft mindestens einmal
    wurf = math.random(1, 6)
until wurf == 6  --» Hört auf, sobald es eine 6 ist
print("Endlich eine " .. wurf)
```
?? Was passiert, wenn die Bedingung bei `while` nie falsch wird?
+ Die Schleife läuft endlos
- Sie läuft einmal
- Roblox überspringt sie
= Ohne task.wait() hängt dann das ganze Spiel.
!! Du hast 10 Münzen und verdoppelst sie jeden Tag. Zähle, nach wie vielen Tagen du **mehr als 1000** hast, und gib `Nach 7 Tagen: 1280 Münzen` aus.
```start
local muenzen = 10
local tage = 0

```
```loesung
local muenzen = 10
local tage = 0

while muenzen <= 1000 do
    muenzen *= 2
    tage += 1
end
print(`Nach {tage} Tagen: {muenzen} Münzen`)
```
* Die Schleife läuft, solange `muenzen <= 1000`.
% code /while|repeat/ | Nutze eine Schleife
## Abbrechen und überspringen
`break` verlässt die Schleife sofort. `continue` springt zur nächsten Runde. Oft baut man damit Schleifen, die etwas suchen.
```demo
for i = 1, 10 do
    if i % 2 == 1 then continue end  --» Ungerade überspringen
    if i > 7 then break end  --» Ab hier ist ganz Schluss
    print(i)
end
```
?? Was gibt das Beispiel aus?
+ 2, 4, 6
- 1 bis 7
- 2, 4, 6, 8
= Bei 8 greift break, bevor print kommt.
!! Gib alle Zahlen von 1 bis 30 aus, die durch 3 teilbar sind, aber **nicht** durch 2. Höre auf, sobald die **Summe** der ausgegebenen Zahlen über 40 ist, und gib dann die Summe aus.
```start
local summe = 0

```
```loesung
local summe = 0
for i = 1, 30 do
    if i % 3 ~= 0 or i % 2 == 0 then continue end
    print(i)
    summe += i
    if summe > 40 then break end
end
print("Summe " .. summe)
```
* Die letzte Zeile sieht so aus: `Summe 48`.
* Durch 3 teilbar heißt: `i % 3 == 0`.
% code /break/ | Nutze `break`
## Schleife in der Schleife
Für Flächen brauchst du zwei Schleifen: außen die Zeilen, innen die Spalten. So baust du später Böden, Mauern und ganze Städte.

`string.rep("#", 5)` wiederholt Text und ergibt `#####`.
```demo
for zeile = 1, 3 do
    local text = ""  --» Jede Zeile fängt leer an
    for spalte = 1, 5 do  --» Läuft für jede Zeile komplett durch
        text ..= if (zeile + spalte) % 2 == 0 then "#" else "."  --» ..= hängt an
    end
    print(text)
end
print(string.rep("=", 12))
```
?? Außen 4 Runden, innen 10. Wie oft läuft der innere Block?
- 14 mal
+ 40 mal
- 10 mal
= Jede der 4 Runden macht 10 innere.
!! Zeichne eine Pyramide aus 5 Stufen: oben 1 Stein, unten 9. Vor den Steinen stehen Leerzeichen, damit sie mittig ist.
```start
for stufe = 1, 5 do

end
```
```loesung
for stufe = 1, 5 do
    print(string.rep(" ", 5 - stufe) .. string.rep("#", stufe * 2 - 1))
end
```
* Stufe 1 hat 4 Leerzeichen und 1 Stein, Stufe 5 hat 0 und 9.
* Steine: `stufe * 2 - 1`. Leerzeichen: `5 - stufe`.
% code /for/ | Nutze eine Schleife
### Der Bosskampf
!! Ein ganzer Kampf, Runde für Runde ausgerechnet.
~ Der Boss hat 200 Leben, du hast 100
~ In jeder Runde machst du 25 Schaden, in jeder **dritten** Runde 60 (kritischer Treffer, hänge ` KRITISCH` an)
~ Danach schlägt der Boss mit 15 zurück, aber nur, wenn er noch lebt
~ Schluss, wenn einer bei 0 ist. Leben wird nie unter 0 angezeigt
~ Zeilen wie im Ziel, am Ende `Gewonnen in 6 Runden!` oder `Verloren.`
```start
local boss = 200
local ich = 100
local runde = 0

```
```loesung
local boss = 200
local ich = 100
local runde = 0

while boss > 0 and ich > 0 do
    runde += 1
    local kritisch = runde % 3 == 0
    boss = math.max(boss - (if kritisch then 60 else 25), 0)
    if boss > 0 then
        ich = math.max(ich - 15, 0)
    end
    print(`Runde {runde}: Boss {boss}, du {ich}{if kritisch then " KRITISCH" else ""}`)
end

if ich > 0 then
    print(`Gewonnen in {runde} Runden!`)
else
    print("Verloren.")
end
```
* Jede dritte Runde: `runde % 3 == 0`.
* `math.max(wert, 0)` verhindert negatives Leben.
% code /while|repeat/ | Der Kampf läuft in einer Schleife
% code /%\s*3/ | Jede dritte Runde ist besonders

# Tabellen
Die eine Sache, die in Luau alles kann: Listen, Nachschlagewerke, ganze Spielstände.
## Listen
Eine **Tabelle** in geschweiften Klammern hält viele Werte. In Luau hat der erste Eintrag die Nummer **1**, nicht 0. `#liste` ist die Länge. Eine Schleife mit `for nummer, wert in liste do` geht alles durch.
```demo
local tasche = {"Schwert", "Seil", "Apfel"}
print(tasche[1])  --» Der erste Eintrag hat die Nummer 1
print(#tasche)  --» Wie viele sind drin?
tasche[3] = "Kuchen"  --» Eintrag ersetzen
print(tasche[99])  --» Gibt es nicht: nil

for nummer, ding in tasche do  --» Alle nacheinander
    print(nummer .. ". " .. ding)
end
```
?? Welche Nummer hat der erste Eintrag?
- 0
+ 1
- Er hat keine
= In den meisten Sprachen ist es 0, in Luau 1.
!! Rechne den Schnitt der Punkte aus, egal wie viele es sind, und gib `Schnitt: 25` aus.
```start
local punkte = {10, 40, 25, 30, 20}

```
```loesung
local punkte = {10, 40, 25, 30, 20}
local summe = 0
for _, p in punkte do
    summe += p
end
print(`Schnitt: {summe / #punkte}`)
```
* Erst alles in einer Schleife zusammenzählen, dann durch `#punkte` teilen.
* Brauchst du die Nummer nicht, schreib `_` dafür.
% code /#\s*punkte/ | Teile durch die Länge der Liste
## Einfügen und löschen
`table.insert(liste, wert)` hängt hinten an. `table.remove(liste, nummer)` nimmt einen Eintrag heraus, alles dahinter rückt auf. `table.find(liste, wert)` sagt, an welcher Stelle etwas steht, oder `nil`.
```demo
local schlange = {"Mina", "Leo"}
table.insert(schlange, "Zoe")  --» Hinten anstellen
table.insert(schlange, 1, "Boss")  --» An Stelle 1 vordrängeln
print(table.concat(schlange, ", "))  --» Alles zu einem Text verbinden
local dran = table.remove(schlange, 1)  --» Herausnehmen und merken
print(dran .. " ist dran")
local platz = table.find(schlange, "Zoe")  --» Suchen
if platz then print("Zoe steht auf Platz " .. platz) end
```
?? Was gibt `table.find({"a", "b"}, "z")` zurück?
- 0
- false
+ nil
= Nichts gefunden heißt nil. Darum passt es direkt in ein if.
!! Der Spieler trinkt den Trank: Entferne `Trank` aus der Tasche, egal wo er steht, hänge `Leere Flasche` an und gib alles mit `, ` verbunden aus.
```start
local tasche = {"Fackel", "Trank", "Karte"}

```
```loesung
local tasche = {"Fackel", "Trank", "Karte"}
local platz = table.find(tasche, "Trank")
if platz then
    table.remove(tasche, platz)
    table.insert(tasche, "Leere Flasche")
end
print(table.concat(tasche, ", "))
```
* Erst mit `table.find` die Nummer holen, dann mit `table.remove` löschen.
% code /table\.find/ | Suche mit `table.find`
% code /table\.concat/ | Verbinde mit `table.concat`
## Namen statt Nummern
Eine Tabelle kann ihre Einträge auch unter **Namen** ablegen. So beschreibst du ein Ding: einen Spieler, eine Waffe, ein Haustier. Mit Punkt kommst du an die Werte. Weißt du den Namen erst später, nimm eckige Klammern.
```demo
local drache = {
    name = "Smo",
    leben = 300,
    farbe = "rot",  --» Komma nach jedem Eintrag
}
print(drache.name .. " hat " .. drache.leben .. " Leben")
drache.leben -= 50  --» Ändern
drache.wuetend = true  --» Neu dazu, geht jederzeit
local was = "farbe"
print(drache[was])  --» Name aus einer Variable
drache.farbe = nil  --» nil löscht den Eintrag
print(drache.farbe)
```
?? Was ist der Unterschied zwischen `t.name` und `t[name]`?
+ t.name sucht den Eintrag „name“, t[name] den, der in der Variable name steht
- Keiner
- t[name] ist schneller
= Punkt: fester Name. Eckige Klammern: Name aus einer Variable.
!! Bau eine Tabelle `haustier` mit `art`, `name`, `level` (1) und `schaden` (5). Es steigt zwei Level auf: Jedes Level bringt 1 mehr `level` und verdoppelt den `schaden`. Gib aus: `Bello (Hund) Level 3, Schaden 20`
```start
local haustier = {

}
```
```loesung
local haustier = {
    art = "Hund",
    name = "Bello",
    level = 1,
    schaden = 5,
}
for i = 1, 2 do
    haustier.level += 1
    haustier.schaden *= 2
end
print(`{haustier.name} ({haustier.art}) Level {haustier.level}, Schaden {haustier.schaden}`)
```
* Ändern geht mit Punkt: `haustier.level += 1`.
% test haustier.level == 3 and haustier.schaden == 20 | Die Werte in der Tabelle stimmen
## Nachschlagen
Tabellen sind perfekte Wörterbücher: links der Name, rechts der Wert. Ein Shop braucht dann keine zwanzig `if`. Beim Durchgehen mit `for name, preis in preise` ist die Reihenfolge **nicht** festgelegt. Brauchst du eine, sammle die Namen in einer Liste und sortiere sie.
```demo
local preise = {
    Schwert = 50,
    Trank = 10,
    ["Goldener Helm"] = 200,  --» Mit Leerzeichen: in eckige Klammern
}
local wunsch = "Trank"
if preise[wunsch] then  --» Gibt es das überhaupt?
    print(wunsch .. " kostet " .. preise[wunsch])
end

local namen = {}
for name in preise do table.insert(namen, name) end
table.sort(namen)  --» Nach dem Alphabet
print(table.concat(namen, ", "))
```
?? Warum erst sortieren, statt direkt auszugeben?
+ Die Reihenfolge bei Namen ist zufällig
- Weil sonst etwas fehlt
- Weil print das braucht
= Nur bei Listen mit Nummern stimmt die Reihenfolge von selbst.
!! Zähle, wie oft jedes Ding gesammelt wurde, und gib das Ergebnis sortiert aus: `Apfel: 2`, `Gold: 3`, `Holz: 1`.
```start
local gesammelt = {"Gold", "Apfel", "Gold", "Holz", "Apfel", "Gold"}
local anzahl = {}

```
```loesung
local gesammelt = {"Gold", "Apfel", "Gold", "Holz", "Apfel", "Gold"}
local anzahl = {}
for _, ding in gesammelt do
    anzahl[ding] = (anzahl[ding] or 0) + 1
end

local namen = {}
for name in anzahl do table.insert(namen, name) end
table.sort(namen)
for _, name in namen do
    print(`{name}: {anzahl[name]}`)
end
```
* Beim ersten Mal ist `anzahl[ding]` noch `nil`. `(anzahl[ding] or 0) + 1` löst das.
% test anzahl.Gold == 3 and anzahl.Apfel == 2 and anzahl.Holz == 1 | Es wird richtig gezählt
## Tabellen in Tabellen
Eine Liste voller Dinge mit Namen: So sieht fast jede Datenbank in einem Roblox-Spiel aus. Zum Sortieren gibst du `table.sort` eine kleine Regel mit: Wann kommt `a` vor `b`?
```demo
local spieler = {
    {name = "Mina", punkte = 40},
    {name = "Leo", punkte = 75},
    {name = "Zoe", punkte = 60},
}
print(spieler[2].name)  --» Zweiter Eintrag, davon der Name

table.sort(spieler, function(a, b)  --» Regel: a kommt zuerst, wenn ...
    return a.punkte > b.punkte  --» ... es mehr Punkte hat
end)

for platz, s in spieler do
    print(`{platz}. {s.name} {s.punkte}`)
end
```
?? Wie sortierst du vom kleinsten zum größten?
+ return a.punkte < b.punkte
- return a.punkte > b.punkte
- return b.punkte
= Das kleinere a soll zuerst kommen.
!! Finde die **billigste** Waffe, die mindestens 20 Schaden macht, und gib `Kauf: Axt für 80` aus.
```start
local waffen = {
    {name = "Dolch", schaden = 8, preis = 20},
    {name = "Speer", schaden = 25, preis = 110},
    {name = "Axt", schaden = 30, preis = 80},
    {name = "Bogen", schaden = 20, preis = 95},
}

```
```loesung
local waffen = {
    {name = "Dolch", schaden = 8, preis = 20},
    {name = "Speer", schaden = 25, preis = 110},
    {name = "Axt", schaden = 30, preis = 80},
    {name = "Bogen", schaden = 20, preis = 95},
}

local beste = nil
for _, w in waffen do
    if w.schaden >= 20 and (beste == nil or w.preis < beste.preis) then
        beste = w
    end
end
print(`Kauf: {beste.name} für {beste.preis}`)
```
* Merke dir die beste Waffe in einer Variable und ersetze sie, wenn eine billigere kommt.
* Am Anfang ist `beste` noch `nil`, das musst du mitprüfen.
% code /for|table\.sort/ | Der Code sucht selbst
### Rucksack
!! Ein Rucksack wie in einem echten Spiel: Dinge mit Anzahl, einem Gewicht und einem Limit.
~ `gewicht` ist ein Nachschlagewerk: Was wiegt ein Stück?
~ Gehe die Liste `funde` durch und lege alles in `rucksack` (Name und Anzahl)
~ Passt etwas nicht mehr unter das Limit von 20, bleibt es liegen: `Zu schwer: Amboss`
~ Am Ende sortiert ausgeben, dann das Gesamtgewicht, siehe Ziel
```start
local gewicht = {Holz = 2, Stein = 4, Feder = 0.5, Amboss = 15}
local funde = {"Holz", "Stein", "Holz", "Amboss", "Feder", "Stein", "Holz", "Feder", "Stein", "Stein"}
local limit = 20
local rucksack = {}
local traegt = 0

```
```loesung
local gewicht = {Holz = 2, Stein = 4, Feder = 0.5, Amboss = 15}
local funde = {"Holz", "Stein", "Holz", "Amboss", "Feder", "Stein", "Holz", "Feder", "Stein", "Stein"}
local limit = 20
local rucksack = {}
local traegt = 0

for _, ding in funde do
    if traegt + gewicht[ding] > limit then
        print("Zu schwer: " .. ding)
        continue
    end
    rucksack[ding] = (rucksack[ding] or 0) + 1
    traegt += gewicht[ding]
end

local namen = {}
for name in rucksack do table.insert(namen, name) end
table.sort(namen)
for _, name in namen do
    print(`{rucksack[name]}x {name}`)
end
print(`Gewicht: {traegt} von {limit}`)
```
* Prüfe **vor** dem Einpacken: `traegt + gewicht[ding] > limit`.
* Eine Zeile sieht so aus: `3x Holz`.
% code /gewicht\s*\[/ | Schlage das Gewicht nach
% test rucksack.Holz == 3 and rucksack.Amboss == nil | Im Rucksack liegt das Richtige

# Funktionen
Eigene Befehle bauen. Ab hier wird aus Zeilen ein richtiges Programm.
## Eigene Befehle
Eine Funktion ist ein Stück Code mit Namen. Du schreibst sie einmal und rufst sie auf, so oft du willst. In die Klammern kommen die **Parameter**: Werte, die du beim Aufruf mitgibst.
```demo
local function begruesse(name, level)  --» name und level kommen beim Aufruf
    print(`Hallo {name}!`)
    if level >= 10 then
        print("Schön, dass du wieder da bist.")
    end
end  --» Auch Funktionen brauchen ihr end

begruesse("Mina", 3)  --» Aufruf mit Klammern
begruesse("Leo", 25)
```
?? Was passiert, wenn du eine Funktion nur schreibst, aber nie aufrufst?
+ Nichts
- Sie läuft einmal
- Es gibt einen Fehler
= Sie wartet, bis jemand sie ruft.
!! Schreibe `leiste(wert, maximum)`: Sie gibt einen Lebensbalken mit 10 Zeichen aus, volle als `#`, leere als `-`. `leiste(30, 100)` zeigt `[###-------] 30`.
```start
local function leiste(wert, maximum)

end

leiste(30, 100)
leiste(150, 200)
leiste(0, 50)
```
```loesung
local function leiste(wert, maximum)
    local voll = math.floor(wert / maximum * 10)
    print("[" .. string.rep("#", voll) .. string.rep("-", 10 - voll) .. "] " .. wert)
end

leiste(30, 100)
leiste(150, 200)
leiste(0, 50)
```
* Anzahl der vollen Zeichen: `math.floor(wert / maximum * 10)`.
* `string.rep("#", voll)` macht daraus Text.
% code /function\s+leiste/ | Es gibt die Funktion `leiste`
## Werte zurückgeben
Mit `return` gibt eine Funktion ein Ergebnis zurück. Damit kannst du weiterrechnen. Luau kann sogar **mehrere** Werte auf einmal zurückgeben. Nach `return` ist die Funktion zu Ende.
```demo
local function schaden(angriff, ruestung)
    return math.max(angriff - ruestung, 1)  --» Mindestens 1
end

local leben = 50
leben -= schaden(20, 5)  --» Das Ergebnis direkt benutzen
print(leben)

local function teile(a, b)
    return a // b, a % b  --» Zwei Ergebnisse
end
local ganz, rest = teile(17, 5)  --» Zwei Variablen fangen sie auf
print(ganz, rest)
```
?? Was ist der Unterschied zwischen `print` und `return`?
+ print zeigt etwas an, return gibt dem Programm einen Wert zurück
- Keiner
- return zeigt es größer an
= Mit einem return-Wert kannst du weiterrechnen, mit einem print nicht.
!! Schreibe `levelFuer(xp)`: Level 1 braucht 0 XP, jedes weitere Level kostet 100 XP. Gib zwei Werte zurück: das Level und die XP, die bis zum nächsten fehlen. Bei 250 XP sind das `3` und `50`.
```start
local function levelFuer(xp)

end

print(levelFuer(0))
print(levelFuer(250))
print(levelFuer(300))
```
```loesung
local function levelFuer(xp)
    local level = xp // 100 + 1
    return level, level * 100 - xp
end

print(levelFuer(0))
print(levelFuer(250))
print(levelFuer(300))
```
* `xp // 100` zählt die vollen Hunderter.
% test levelFuer(999) == 10 | 999 XP sind Level 10
% test select(2, levelFuer(999)) == 1 | Und 1 XP fehlt noch
## Wo Variablen leben
Eine `local`-Variable gilt nur in ihrem Block, also zwischen `function`, `if`, `for` und dem passenden `end`. Danach ist sie weg. Eine von draußen kannst du drinnen lesen und ändern. Lege Variablen immer so weit innen an wie möglich, dann kommen sie sich nicht in die Quere.
```demo
local muenzen = 0  --» Gilt im ganzen Skript

local function sammle(wert)
    local bonus = wert * 2  --» Gilt nur in dieser Funktion
    muenzen += bonus  --» Die Variable von draußen
end

sammle(5)
sammle(10)
print(muenzen)
print(bonus)  --» Hier gibt es kein bonus: nil
```
?? Warum ist `print(bonus)` hier `nil`?
+ bonus gibt es nur in der Funktion
- Weil bonus 0 ist
- Weil print kaputt ist
= Am end der Funktion ist sie verschwunden.
!! Bau ein Sparschwein: `einzahlen(betrag)` und `abheben(betrag)` ändern `stand`. Abheben gibt `true` zurück, wenn genug da ist, sonst `false`, und dann ändert sich nichts.
```start
local stand = 0


einzahlen(50)
print(abheben(80), stand)
print(abheben(20), stand)
```
```loesung
local stand = 0

local function einzahlen(betrag)
    stand += betrag
end

local function abheben(betrag)
    if betrag > stand then
        return false
    end
    stand -= betrag
    return true
end

einzahlen(50)
print(abheben(80), stand)
print(abheben(20), stand)
```
* Prüfe zuerst, ob zu wenig da ist, und geh dann sofort mit `return false` raus.
% test stand == 30 | Am Ende sind 30 drin
## Funktionen als Werte
Funktionen kannst du speichern, in Tabellen legen und weitergeben, wie Zahlen. Eine Funktion ohne Namen schreibst du direkt hin: `function(x) ... end`. In Roblox brauchst du das ständig: „Wenn jemand den Block berührt, mach **das**.“
```demo
local befehle = {  --» Funktionen in einer Tabelle
    heilen = function(x) return x + 20 end,
    gift = function(x) return x - 5 end,
}
print(befehle.heilen(50))

local function fuerJeden(liste, tu)  --» tu ist eine Funktion
    for _, x in liste do tu(x) end
end
fuerJeden({"Mina", "Leo"}, function(name)  --» Ohne Namen, direkt beim Aufruf
    print("Hi " .. name)
end)
```
?? Was bedeutet `tu(x)` im Beispiel?
+ Die übergebene Funktion wird mit x aufgerufen
- Es gibt eine Funktion namens tu im Spiel
- x wird gelöscht
= tu ist der Platzhalter für das, was beim Aufruf mitkam.
!! Schreibe `filtere(liste, regel)`: Sie gibt eine **neue** Liste mit allen Einträgen zurück, für die `regel(eintrag)` wahr ist.
```start
local function filtere(liste, regel)

end

local level = {3, 18, 7, 42, 11}
print(table.concat(filtere(level, function(l) return l >= 10 end), " "))
```
```loesung
local function filtere(liste, regel)
    local neu = {}
    for _, x in liste do
        if regel(x) then
            table.insert(neu, x)
        end
    end
    return neu
end

local level = {3, 18, 7, 42, 11}
print(table.concat(filtere(level, function(l) return l >= 10 end), " "))
```
* Leere Tabelle anlegen, passende einfügen, am Ende zurückgeben.
% test #filtere({1, 2, 3}, function(x) return x == 2 end) == 1 | Funktioniert mit jeder Regel
% test #filtere({}, function() return true end) == 0 | Und mit leeren Listen
## Mit Texten arbeiten
Für Texte gibt es `string`. Du kannst sie auch mit Doppelpunkt direkt an den Text hängen: `text:upper()`.

- `text:upper()` und `text:lower()`: groß und klein
- `#text`: Anzahl der Zeichen
- `text:sub(1, 3)`: Zeichen 1 bis 3
- `text:split(" ")`: an Leerzeichen zerteilen, ergibt eine Liste
- `text:find("abc", 1, true)`: suchen
- `tonumber(text)`: aus Text eine Zahl machen, oder `nil`
```demo
local chat = "/give Schwert 3"
if chat:sub(1, 1) == "/" then  --» Fängt es mit / an?
    local teile = chat:sub(2):split(" ")  --» Ab Zeichen 2, dann zerteilen
    local befehl, ding, anzahl = teile[1], teile[2], tonumber(teile[3])  --» Aus Text wird eine Zahl
    print(befehl:upper(), ding, anzahl * 2)
end
print(("na "):rep(3) .. "Batman")
```
?? Was ist `("Roblox"):sub(1, 2)`?
+ Ro
- Rob
- ob
= Zeichen 1 bis 2, beide zählen mit.
!! Schreibe einen Chatfilter `sauber(text)`: Jedes Wort aus `verboten` wird durch genauso viele `*` ersetzt. Groß und klein ist egal, der Rest bleibt, wie er ist.
```start
local verboten = {"doof", "noob"}

local function sauber(text)

end

print(sauber("Du bist ein Noob aber nicht doof"))
```
```loesung
local verboten = {"doof", "noob"}

local function sauber(text)
    local woerter = text:split(" ")
    for i, wort in woerter do
        if table.find(verboten, wort:lower()) then
            woerter[i] = ("*"):rep(#wort)
        end
    end
    return table.concat(woerter, " ")
end

print(sauber("Du bist ein Noob aber nicht doof"))
```
* Zerteile in Wörter, prüfe jedes klein geschrieben mit `table.find`, setze am Ende mit `table.concat` zusammen.
% test sauber("DOOF") == "****" | Groß geschrieben zählt auch
% test sauber("hallo du") == "hallo du" | Harmloses bleibt
### Der Admin-Befehl
!! Spiele haben Befehle für Admins, etwa `/heal Mina 50`. Bau das System dahinter, das jeden Befehl versteht.
~ `spieler` ist eine Tabelle: Name und dann Leben und Tempo
~ `befehle` ist eine Tabelle voller Funktionen: `heal`, `speed`, `kill`. Alle bekommen Ziel und Zahl
~ `ausfuehren(text)` zerlegt den Text und gibt eine Antwort zurück
~ Antworten bei Fehlern: `Unbekannter Befehl: fly`, `Spieler nicht gefunden: Tim`
~ Heilen geht höchstens bis 100. Fehlt die Zahl, nimm 100 beim Heilen und 16 beim Tempo
```start
local spieler = {
    Mina = {leben = 40, tempo = 16},
    Leo = {leben = 100, tempo = 16},
}

local befehle = {}

local function ausfuehren(text)

end

print(ausfuehren("/heal Mina 50"))
print(ausfuehren("/heal Mina"))
print(ausfuehren("/speed Leo 32"))
print(ausfuehren("/kill Leo"))
print(ausfuehren("/fly Leo"))
print(ausfuehren("/heal Tim 5"))
```
```loesung
local spieler = {
    Mina = {leben = 40, tempo = 16},
    Leo = {leben = 100, tempo = 16},
}

local befehle = {}

function befehle.heal(ziel, zahl)
    ziel.leben = math.min(ziel.leben + (zahl or 100), 100)
    return `hat jetzt {ziel.leben} Leben`
end

function befehle.speed(ziel, zahl)
    ziel.tempo = zahl or 16
    return `läuft jetzt mit {ziel.tempo}`
end

function befehle.kill(ziel)
    ziel.leben = 0
    return "ist besiegt"
end

local function ausfuehren(text)
    local teile = text:sub(2):split(" ")
    local befehl = befehle[teile[1]]
    if not befehl then
        return "Unbekannter Befehl: " .. teile[1]
    end
    local ziel = spieler[teile[2]]
    if not ziel then
        return "Spieler nicht gefunden: " .. tostring(teile[2])
    end
    return teile[2] .. " " .. befehl(ziel, tonumber(teile[3]))
end

print(ausfuehren("/heal Mina 50"))
print(ausfuehren("/heal Mina"))
print(ausfuehren("/speed Leo 32"))
print(ausfuehren("/kill Leo"))
print(ausfuehren("/fly Leo"))
print(ausfuehren("/heal Tim 5"))
```
* Die Antworten stehen im Ziel: `Mina hat jetzt 90 Leben`, `Leo läuft jetzt mit 32`, `Leo ist besiegt`.
* Kein langes `if`: `befehle[teile[1]]` findet die passende Funktion oder `nil`.
* Schreiben kannst du sie so: `function befehle.heal(ziel, zahl) ... end`
% code /befehle\s*\[/ | Die Funktion wird in der Tabelle nachgeschlagen
% test spieler.Leo.leben == 0 and spieler.Leo.tempo == 32 | Die Werte der Spieler ändern sich wirklich
% test ausfuehren("/speed Mina") == "Mina läuft jetzt mit 16" | Fehlende Zahlen bekommen einen Ersatz
