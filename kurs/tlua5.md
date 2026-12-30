# Fehler finden
Kaputte Skripte zum Reparieren. Genau diese Fehler passieren in Roblox am häufigsten.
## Das fehlende end
Jedes `if`, `for`, `while` und jede `function` braucht ein `end`. Fehlt eins, meldet Luau den Fehler oft erst ganz am Schluss. Rücke sauber ein, dann siehst du sofort, was offen ist.
```demo
for i = 1, 3 do
    if i == 2 then
        print("Mitte")
    end  --» gehört zum if
end  --» gehört zum for
```
?? Luau meldet „Expected 'end' (to close 'for' at line 3)“. Was heißt das?
+ Die Schleife aus Zeile 3 wurde nicht geschlossen
- In Zeile 3 ist ein end zu viel
- for ist falsch geschrieben
= Die Zeile in der Meldung zeigt, wo der offene Block **beginnt**.
!! Dem Skript fehlen ein `then` und ein `end`. Repariere es.
```start
local leben = 30
if leben < 50
    print("Vorsicht!")
print("Leben:", leben)
```
```loesung
local leben = 30
if leben < 50 then
    print("Vorsicht!")
end
print("Leben:", leben)
```
% code /if leben < 50 then/ | Das if ist noch da
## Punkt oder Doppelpunkt?
Eigenschaften holst du mit Punkt: `teil.Name`. Funktionen eines Objekts rufst du mit **Doppelpunkt**: `teil:Destroy()`. Mit Punkt fehlt der Funktion das Objekt, und du siehst „Expected ':' not '.'“ oder „missing argument“.
```demo
local text = "Roblox"
print(text:upper())  --» Doppelpunkt: text wird mitgegeben
print(string.upper(text))  --» Dasselbe von Hand
```
?? Was ist dasselbe wie `obj:Tanze(5)`?
+ `obj.Tanze(obj, 5)`
- `obj.Tanze(5)`
- `Tanze(obj.5)`
= Der Doppelpunkt gibt das Objekt als ersten Wert mit.
!! Repariere die beiden Aufrufe, sodass 6 und `xobolR` ausgegeben werden.
```start
local text = "Roblox"
print(text.len())
print(text.reverse())
```
```loesung
local text = "Roblox"
print(text:len())
print(text:reverse())
```
% code /:\s*reverse\(|string\.reverse\(/ | Benutze reverse
## attempt to index nil
Die häufigste Meldung überhaupt. Sie heißt: Vor dem Punkt steht **nichts**. Entweder ist der Name falsch geschrieben, oder das Ding gibt es noch nicht. Prüfe mit `if`, bevor du zugreifst.
```demo
local spieler = { Name = "Mia" }
local team = spieler.Team  --» Gibt es nicht, also nil
if team then
    print(team.Name)
else
    print("Kein Team")
end
```
?? `workspace.Tuer.Farbe` meldet „attempt to index nil with 'Farbe'“. Was ist nil?
+ `workspace.Tuer`
- `workspace`
- `Farbe`
= nil ist immer das, was **vor** dem genannten Namen steht.
!! Nicht jeder Spieler hat ein Haustier. Repariere die Schleife, sodass bei fehlendem Haustier „keins“ steht: `Mia: Hund`, dann `Tom: keins`.
```start
local spieler = {
    { Name = "Mia", Tier = { Art = "Hund" } },
    { Name = "Tom" },
}
for _, s in spieler do
    print(s.Name .. ": " .. s.Tier.Art)
end
```
```loesung
local spieler = {
    { Name = "Mia", Tier = { Art = "Hund" } },
    { Name = "Tom" },
}
for _, s in spieler do
    local art = if s.Tier then s.Tier.Art else "keins"
    print(s.Name .. ": " .. art)
end
```
% code /for\s/ | Behalte die Schleife
## Vergessenes local
Ohne `local` entsteht eine **globale** Variable, die das ganze Skript teilt. Zwei Funktionen mit demselben Namen überschreiben sich dann gegenseitig. Schreibe immer `local`.
```demo
local function zaehle()
    local n = 0  --» Eigenes n
    for _ = 1, 3 do n += 1 end
    return n
end
local n = 100
print(zaehle(), n)  --» Das äußere n bleibt
```
?? Was passiert ohne `local` in der Funktion?
+ Sie verändert die Variable, die überall gilt
- Es gibt sofort einen Fehler
- Nichts
= Solche Fehler tauchen oft an ganz anderer Stelle auf.
!! `berechne` überschreibt aus Versehen `summe` von außen. Am Ende soll `6` und dann `1000` erscheinen. Ändere nur die Funktion.
```start
summe = 1000

local function berechne(liste)
    summe = 0
    for _, x in liste do
        summe += x
    end
    return summe
end

print(berechne({1, 2, 3}))
print(summe)
```
```loesung
summe = 1000

local function berechne(liste)
    local summe = 0
    for _, x in liste do
        summe += x
    end
    return summe
end

print(berechne({1, 2, 3}))
print(summe)
```
% code /^summe\s*=\s*1000/m | Die erste Zeile bleibt
## Listen beginnen bei 1
In fast allen Sprachen ist der erste Platz 0, in Luau ist er **1**. `liste[0]` ist nil, und der letzte Eintrag ist `liste[#liste]`.
```demo
local farben = {"rot", "gelb", "blau"}
print(farben[0])  --» nil
print(farben[1], farben[#farben])  --» Erster und letzter
```
?? Eine Schleife läuft `for i = 0, #liste - 1`. Was ist falsch?
+ Der erste Zugriff ist nil und der letzte Eintrag fehlt
- Nichts
- Sie läuft endlos
= Richtig ist `for i = 1, #liste`.
!! Die Bestenliste soll `1. Mia`, `2. Tom`, `3. Ada` ausgeben. Repariere sie.
```start
local namen = {"Mia", "Tom", "Ada"}
for i = 0, #namen - 1 do
    print(i .. ". " .. tostring(namen[i]))
end
```
```loesung
local namen = {"Mia", "Tom", "Ada"}
for i = 1, #namen do
    print(i .. ". " .. namen[i])
end
```
% code /for\s/ | Behalte eine Schleife
## Ungleich heißt ~=
In Luau schreibt man **ungleich** als `~=`, nicht `!=`. Auch `&&`, `||` und `!` gibt es nicht. Hier heißen sie `and`, `or` und `not`.
```demo
local team = "Rot"
if team ~= "Blau" and not (team == "Grün") then
    print("Team", team)
end
```
?? Wie sagt man „nicht tot und Level mindestens 5“?
+ `not tot and level >= 5`
- `!tot && level >= 5`
- `tot ~= and level => 5`
= Das Gleichzeichen steht immer hinten: >=, <=, ~=.
!! Dieses Skript wurde aus einer anderen Sprache abgetippt. Übersetze die Bedingung nach Luau.
```start
local waffe = "Schwert"
local mana = 20
if waffe != "Bogen" && mana >= 10 {
    print("Zauberschlag")
}
```
```loesung
local waffe = "Schwert"
local mana = 20
if waffe ~= "Bogen" and mana >= 10 then
    print("Zauberschlag")
end
```
% code /~=/ | Ungleich mit ~=
% code /\band\b/ | Und mit and
## Die Schleife, die alles einfriert
`while true do` ohne `task.wait()` hält das ganze Spiel an, denn nichts anderes kommt mehr dran. Roblox bricht nach einer Weile ab: „Script timeout: exhausted allowed execution time“.
```demo
local zeit = 3
while zeit > 0 do
    print(zeit)
    zeit -= 1
    task.wait(0.1)  --» Lässt das Spiel weiterlaufen
end
print("Los!")
```
?? Wo muss `task.wait()` stehen?
+ In der Schleife
- Vor der Schleife
- Nach der Schleife
= Nur dann gibt jede Runde kurz ab.
!! Der Countdown vergisst herunterzuzählen und würde ewig laufen. Repariere ihn: 3, 2, 1, Start. Warte in jeder Runde kurz.
```start
local zeit = 3
while zeit > 0 do
    print(zeit)
    task.wait(0.1)
    if zeit < 0 then break end
    if zeit == 3 then zeit = 3 end
end
print("Start")
```
```loesung
local zeit = 3
while zeit > 0 do
    print(zeit)
    task.wait(0.1)
    zeit -= 1
end
print("Start")
```
* Jede Runde muss `zeit` kleiner werden.
% code /task\.wait\(/ | Warte in der Schleife
## Berührt wird man oft
`Touched` feuert bei **jedem** Körperteil und bei jeder kleinen Bewegung, oft zehnmal pro Sekunde. Ohne Sperre bekommt der Spieler zehn Münzen statt einer. Die Lösung heißt **Debounce**: ein Schalter, der kurz sperrt.
```demo
local gesperrt = false
local function beruehrt()
    if gesperrt then return end  --» Läuft schon
    gesperrt = true
    print("Münze!")
    task.delay(1, function() gesperrt = false end)  --» Nach 1 Sekunde wieder frei
end
beruehrt()
beruehrt()  --» Wird ignoriert
```
?? Wann muss `gesperrt = true` gesetzt werden?
+ Sofort nach der Prüfung
- Ganz am Ende
- Erst nach dem Warten
= Sonst rutscht die nächste Berührung noch durch.
!! `treffer()` wird fünfmal schnell hintereinander aufgerufen, soll aber nur einmal zählen. Baue die Sperre ein.
```start
local punkte = 0

local function treffer()
    punkte += 1
end

for _ = 1, 5 do treffer() end
print(punkte)
```
```loesung
local punkte = 0
local gesperrt = false

local function treffer()
    if gesperrt then return end
    gesperrt = true
    punkte += 1
    task.delay(1, function() gesperrt = false end)
end

for _ = 1, 5 do treffer() end
print(punkte)
```
% code /for _ = 1, 5 do/ | Die fünf Aufrufe bleiben
% code /if\s+(not\s+)?\w+[^\n]*then/ | Prüfe die Sperre
## Das Teil fällt aus der Welt
Dein Teil ist nicht zu sehen? Prüfe drei Dinge: Hat es einen **Parent**? Ist es **Anchored**, oder ist es durch den Boden gefallen? Liegt seine **Position** unter der Erde?
```demo
local teil = Instance.new("Part")
teil.Size = Vector3.new(4, 1, 4)
teil.Position = Vector3.new(0, 5, 0)  --» Über dem Boden
teil.Anchored = true  --» Bleibt in der Luft
teil.Parent = workspace  --» Zuletzt, erst dann ist es in der Welt
print(teil.Parent)
```
?? Warum setzt man `Parent` am besten zuletzt?
+ Dann ist alles schon eingestellt, wenn das Teil erscheint
- Sonst gibt es einen Fehler
- Weil P spät im Alphabet kommt
= Außerdem ist es schneller, weil Roblox nicht jede Änderung übertragen muss.
!! Die Plattform soll schweben, fehlt aber in der Welt. Ergänze die zwei fehlenden Zeilen.
```start
local plattform = Instance.new("Part")
plattform.Name = "Plattform"
plattform.Size = Vector3.new(10, 1, 10)
plattform.Position = Vector3.new(0, 20, 0)
print(plattform.Parent)
```
```loesung
local plattform = Instance.new("Part")
plattform.Name = "Plattform"
plattform.Size = Vector3.new(10, 1, 10)
plattform.Position = Vector3.new(0, 20, 0)
plattform.Anchored = true
plattform.Parent = workspace
print(plattform.Parent)
```
% test workspace:FindFirstChild("Plattform") ~= nil | Die Plattform ist in der Welt
% test workspace.Plattform.Anchored == true | Sie schwebt
### Kaputter Laden
In diesem Laden stecken fünf Fehler. Starte nach jeder Reparatur neu und lies die Meldung.
!! Erwartet wird: `Schwert gekauft`, dann `Zu teuer: Drache`, dann `Rest: 50`.
```start
local gold = 150
local preise = { Schwert = 100, Drache = 900 }

local function kaufe(name)
    local preis = preise.name
    if gold > preis then
        gold -= preis
        print(name + " gekauft")
    else
        print("Zu teuer: " .. name)
end

for i = 0, 2 do
    local ware = ({"Schwert", "Drache"})[i]
    kaufe(ware)
end
print("Rest: " .. Gold)
```
```loesung
local gold = 150
local preise = { Schwert = 100, Drache = 900 }

local function kaufe(name)
    local preis = preise[name]
    if gold >= preis then
        gold -= preis
        print(name .. " gekauft")
    else
        print("Zu teuer: " .. name)
    end
end

for i = 1, 2 do
    local ware = ({"Schwert", "Drache"})[i]
    kaufe(ware)
end
print("Rest: " .. gold)
```
~ Schließe jeden Block mit end
~ Hole den Preis mit dem **Inhalt** von name
~ Verbinde Texte richtig
~ Beginne die Liste bei 1 und achte auf große Buchstaben
* `preise.name` sucht den Schlüssel „name“, `preise[name]` den Schlüssel, der in name steht.
% code /preise\[name\]/ | Schlüssel aus der Variable

# Denkaufgaben
Knobeln mit Luau. Die Befehle kennst du, jetzt zählt die Idee.
## Größtes selbst suchen
Den größten Wert findest du, indem du dir den **bisher besten** merkst und mit jedem neuen vergleichst. Das Muster brauchst du ständig: nächster Gegner, bester Spieler, billigster Preis.
```demo
local zahlen = {4, 9, 2}
local best = -math.huge  --» Kleiner als alles
for _, z in zahlen do
    if z > best then best = z end
end
print(best)
```
?? Warum startet man mit `-math.huge` und nicht mit 0?
+ Weil alle Zahlen negativ sein könnten
- Weil 0 verboten ist
- Weil es schneller ist
= Bei {-5, -2} bliebe sonst die 0 stehen, die gar nicht dabei ist.
!! Finde den Gegner mit dem **kleinsten** Abstand und gib seinen Namen aus.
```start
local gegner = {
    { Name = "Slime", Abstand = 40 },
    { Name = "Ork", Abstand = 12 },
    { Name = "Geist", Abstand = 25 },
}
```
```loesung
local gegner = {
    { Name = "Slime", Abstand = 40 },
    { Name = "Ork", Abstand = 12 },
    { Name = "Geist", Abstand = 25 },
}
local naechster, best = nil, math.huge
for _, g in gegner do
    if g.Abstand < best then
        naechster, best = g, g.Abstand
    end
end
print(naechster.Name)
```
* Starte diesmal mit `math.huge`.
% code /for\s|table\.sort/ | Suche mit einer Schleife oder sortiere
## Jeder nur einmal
Um Doppelte zu finden, nimm eine Tabelle als **Merkzettel**: `gesehen[x] = true`. Nachschauen geht sofort, egal wie lang die Liste ist.
```demo
local gesehen = {}
for _, name in {"Mia", "Tom", "Mia"} do
    if gesehen[name] then
        print("doppelt:", name)
    end
    gesehen[name] = true  --» Merken
end
```
?? Warum ist das besser als `table.find` in der Schleife?
+ table.find muss jedes Mal die Liste absuchen
- table.find gibt es nicht mehr
- Es braucht keinen Speicher
= Bei 10 000 Einträgen ist der Unterschied riesig.
!! Schreibe `ohneDoppelte(liste)`, die eine neue Liste liefert, in der alles nur einmal vorkommt, in gleicher Reihenfolge. Gib das Ergebnis mit Komma verbunden aus.
```start
local liste = {"Rot", "Blau", "Rot", "Gelb", "Blau"}
```
```loesung
local liste = {"Rot", "Blau", "Rot", "Gelb", "Blau"}

function ohneDoppelte(l)
    local gesehen, neu = {}, {}
    for _, x in l do
        if not gesehen[x] then
            gesehen[x] = true
            table.insert(neu, x)
        end
    end
    return neu
end

print(table.concat(ohneDoppelte(liste), ", "))
```
% enthaelt /^Rot, Blau, Gelb$/m | Rot, Blau, Gelb
## Gerecht verteilen
Mit dem Rest `%` verteilst du reihum: Spieler 1 in Team 1, Spieler 2 in Team 2, Spieler 3 in Team 1. Weil Listen bei 1 beginnen, rechnet man erst minus 1 und am Ende plus 1.
```demo
local teams = {"Rot", "Blau", "Grün"}
for i = 1, 5 do
    print(i, teams[(i - 1) % #teams + 1])  --» 1, 2, 3, 1, 2
end
```
?? Was ist `(7 - 1) % 3 + 1`?
+ 1
- 2
- 3
= 6 geteilt durch 3 geht auf, Rest 0, plus 1.
!! Verteile die Spieler auf zwei Teams und gib aus, wer in Team 1 ist: `Ada, Cem, Eva`.
```start
local spieler = {"Ada", "Ben", "Cem", "Dana", "Eva"}
```
```loesung
local spieler = {"Ada", "Ben", "Cem", "Dana", "Eva"}
local teams = {{}, {}}
for i, s in spieler do
    table.insert(teams[(i - 1) % 2 + 1], s)
end
print(table.concat(teams[1], ", "))
```
% code /%/ | Verteile mit dem Rest
## Mischen
Zum Mischen gehst du von hinten nach vorn und tauschst jeden Eintrag mit einem **zufälligen davor**. Das Verfahren heißt Fisher-Yates und ist fair: Jede Reihenfolge ist gleich wahrscheinlich.
```demo
local karten = {1, 2, 3, 4, 5}
for i = #karten, 2, -1 do
    local j = math.random(i)  --» 1 bis i
    karten[i], karten[j] = karten[j], karten[i]  --» Tauschen
end
print(#karten, "Karten gemischt")
```
?? Was macht `a, b = b, a`?
+ Es tauscht die beiden
- Beide bekommen den Wert von b
- Es vergleicht sie
= Rechts wird zuerst alles gelesen, dann zugewiesen.
!! Schreibe `mische(liste)`, die eine Liste an Ort und Stelle mischt. Mische die Zahlen 1 bis 10 und gib ihre Summe aus, die muss 55 bleiben.
```loesung
function mische(l)
    for i = #l, 2, -1 do
        local j = math.random(i)
        l[i], l[j] = l[j], l[i]
    end
end

local zahlen = {}
for i = 1, 10 do
    zahlen[i] = i
end
mische(zahlen)
local summe = 0
for _, z in zahlen do
    summe += z
end
print(summe)
```
% code /math\.random|Random\.new|NextInteger/ | Mische zufällig
% test (function() local l = {} for i = 1, 40 do l[i] = i end mische(l) for i = 1, 40 do if l[i] ~= i then return true end end return false end)() | Die Reihenfolge ändert sich wirklich
## Schere, Stein, Papier
Statt neun ifs nimmst du eine **Tabelle, wer wen schlägt**. Regeln als Daten sind kürzer und lassen sich leicht erweitern.
```demo
local schlaegt = { Feuer = "Eis", Eis = "Wasser", Wasser = "Feuer" }
print(schlaegt.Feuer == "Eis")  --» Feuer gewinnt gegen Eis
print(schlaegt.Eis == "Feuer")
```
?? Du willst zwei neue Zeichen dazunehmen. Was musst du ändern?
+ Nur die Tabelle
- Jede einzelne if-Abfrage
- Das ganze Spiel
= Darum steckt man Regeln gern in Daten.
!! Schreibe `duell(a, b)` für Schere, Stein und Papier. Sie liefert `"a"`, `"b"` oder `"gleich"`. Gib die drei Ergebnisse für Schere gegen Papier, Schere gegen Stein und Stein gegen Stein aus.
```loesung
local schlaegt = { Schere = "Papier", Stein = "Schere", Papier = "Stein" }

function duell(a, b)
    if a == b then
        return "gleich"
    end
    return if schlaegt[a] == b then "a" else "b"
end

print(duell("Schere", "Papier"))
print(duell("Schere", "Stein"))
print(duell("Stein", "Stein"))
```
% test duell("Papier", "Stein") == "a" | Papier schlägt Stein
% test duell("Stein", "Papier") == "b" | Umgekehrt auch
## Geheime Nachrichten
Bei der **Cäsar-Verschlüsselung** rückt jeder Buchstabe um ein paar Stellen weiter. `string.byte` macht aus einem Zeichen eine Zahl, `string.char` zurück. Mit `% 26` geht es nach z wieder bei a los.
```demo
local z = string.byte("y") - string.byte("a")  --» y ist Nummer 24
local neu = (z + 3) % 26  --» 27 wird zu 1
print(string.char(neu + string.byte("a")))
```
?? Wie entschlüsselst du eine Nachricht, die um 3 verschoben wurde?
+ Um 23 weiterschieben, oder 3 zurück
- Noch einmal um 3 weiterschieben
- Gar nicht
= 3 plus 23 ist eine volle Runde.
!! Schreibe `verschiebe(text, n)` für Kleinbuchstaben. Alles andere bleibt gleich. Gib `verschiebe("hallo welt", 3)` aus.
```loesung
function verschiebe(text, n)
    return (text:gsub("%l", function(b)
        return string.char((b:byte() - 97 + n) % 26 + 97)
    end))
end

print(verschiebe("hallo welt", 3))
```
* `text:gsub("%l", funktion)` ruft die Funktion für jeden Kleinbuchstaben auf.
% test verschiebe(verschiebe("geheim!", 5), 21) == "geheim!" | 5 und 21 ergeben wieder den Anfang
% test verschiebe("xyz", 3) == "abc" | Nach z kommt a
## Das Labyrinth ausgeben
Ein Spielfeld ist eine Tabelle in einer Tabelle: `feld[y][x]`. Zuerst die Zeile, dann die Spalte. Wer x und y vertauscht, bekommt ein gespiegeltes Feld.
```demo
local feld = {}
for y = 1, 3 do
    feld[y] = {}
    for x = 1, 5 do
        feld[y][x] = if x == 1 or x == 5 then "#" else "."  --» Rand links und rechts
    end
    print(table.concat(feld[y]))
end
```
?? Was ist `feld[2][4]`?
+ Zeile 2, Spalte 4
- Spalte 2, Zeile 4
- Das achte Feld
= Außen stehen die Zeilen.
!! Gib ein Feld aus, 7 breit und 5 hoch, mit `#` am ganzen Rand, `.` innen und einem `S` in der Mitte.
```loesung
for y = 1, 5 do
    local zeile = {}
    for x = 1, 7 do
        if x == 1 or x == 7 or y == 1 or y == 5 then
            zeile[x] = "#"
        elseif x == 4 and y == 3 then
            zeile[x] = "S"
        else
            zeile[x] = "."
        end
    end
    print(table.concat(zeile))
end
```
% code /for[\s\S]*for|rep/ | Baue es mit Schleifen
### Vier gewinnt
Die Regel eines ganzen Spiels: Wer hat vier in einer Reihe?
!! Schreibe `gewonnen(feld, wer)`. Sie liefert true, wenn `wer` irgendwo vier nebeneinander, untereinander oder schräg hat. Das Feld besteht aus Texten, `.` ist leer. Gib das Ergebnis für X und für O aus.
```start
local feld = {
    ".......",
    ".......",
    "...X...",
    "..XO...",
    ".XOO...",
    "XOOX...",
}
```
```loesung
local feld = {
    ".......",
    ".......",
    "...X...",
    "..XO...",
    ".XOO...",
    "XOOX...",
}

function gewonnen(f, wer)
    local function hat(x, y)
        return f[y] ~= nil and x >= 1 and f[y]:sub(x, x) == wer
    end
    for y = 1, #f do
        for x = 1, #f[y] do
            for _, r in {{1, 0}, {0, 1}, {1, 1}, {1, -1}} do
                local alle = true
                for i = 0, 3 do
                    if not hat(x + r[1] * i, y + r[2] * i) then
                        alle = false
                        break
                    end
                end
                if alle then
                    return true
                end
            end
        end
    end
    return false
end

print(gewonnen(feld, "X"))
print(gewonnen(feld, "O"))
```
~ Schreibe eine kleine Hilfsfunktion, die prüft, ob an x und y das Zeichen steht
~ Gehe jedes Feld durch
~ Prüfe vier Richtungen: rechts, unten, schräg nach unten und schräg nach oben
~ In jeder Richtung müssen vier Felder passen
* Die Richtungen passen gut in eine Tabelle: `{{1, 0}, {0, 1}, {1, 1}, {1, -1}}`.
% test gewonnen({"OOOO"}, "O") == true | Vier nebeneinander
% test gewonnen({"X", "X", "X", "X"}, "X") == true | Vier untereinander
% test gewonnen({"XXX.X"}, "X") == false | Mit Lücke zählt nicht

# Mathe hinter Spielen
Wie Spiele rechnen: Levelkurven, Wahrscheinlichkeit, Flugbahnen und Preise.
## Wie viel XP für Level 10?
Gute Spiele werden langsam schwerer. Oft braucht jedes Level mehr XP nach einer Formel wie `100 * level ^ 1.5`. Eine kleine Hochzahl macht die Kurve flach, eine große steil.
```demo
for level = 1, 5 do
    local xp = math.floor(100 * level ^ 1.5)  --» Glatte Zahl
    print("Level", level, "braucht", xp)
end
```
?? Was passiert mit der Hochzahl 1?
+ Jedes Level braucht gleich viel mehr
- Alle Level brauchen 100
- Es wird immer leichter
= 100, 200, 300: eine gerade Linie.
!! Ein Spieler hat 1000 XP. Level `n` kostet `100 * n` XP (Level 1 kostet 100, Level 2 kostet 200 und so weiter). Rechne mit einer Schleife aus, wie viele Level er bezahlen kann, und gib `Level: 4` aus.
```start
local xp = 1000
```
```loesung
local xp = 1000
local level = 0
while xp >= 100 * (level + 1) do
    level += 1
    xp -= 100 * level
end
print("Level: " .. level)
```
% code /while|for/ | Zähle mit einer Schleife
## Erwartungswert
Lohnt sich die Kiste für 50 Gold? Rechne jeden Gewinn mal seine Chance und zähle alles zusammen. Das ist der **Erwartungswert**, also was du im Durchschnitt bekommst.
```demo
local kiste = { { Wert = 10, Chance = 0.7 }, { Wert = 50, Chance = 0.25 }, { Wert = 400, Chance = 0.05 } }
local schnitt = 0
for _, g in kiste do
    schnitt += g.Wert * g.Chance  --» Gewinn mal Chance
end
print(schnitt)
```
?? Die Kiste kostet 50, der Erwartungswert ist 39.5. Was heißt das?
+ Auf Dauer verliert man etwa 10 pro Kiste
- Man gewinnt immer 39.5
- Man verliert jedes Mal
= Genau so verdienen Spiele an Kisten. Gut zu wissen, bevor man Geld ausgibt.
!! Bei einem Glücksrad gewinnt man mit 10 Prozent 200 Gold, sonst nichts. Eine Runde kostet 25. Gib aus, wie viel man im Schnitt pro Runde gewinnt oder verliert.
```loesung
local gewinn = 200 * 0.1
print(gewinn - 25)
```
% nicht /print\(\s*-?\s*5\s*\)/ | Lass Luau rechnen
## Stoßen zwei Kästen zusammen?
Zwei Kästen überlappen sich, wenn sie sich auf **jeder Achse** überlappen. Auf einer Achse heißt das: Der Abstand der Mitten ist kleiner als die halben Größen zusammen. Fast jedes Spiel prüft so zuerst.
```demo
local a, b = { x = 0, breite = 4 }, { x = 3, breite = 4 }
local abstand = math.abs(a.x - b.x)
print(abstand, (a.breite + b.breite) / 2)
print(abstand < (a.breite + b.breite) / 2)  --» Überlappt
```
?? Zwei Kästen überlappen sich in x, aber nicht in y. Berühren sie sich?
+ Nein
- Ja
- Nur manchmal
= Einer liegt dann über dem anderen.
!! Schreibe `trifft(a, b)` für zwei Teile mit `Position` und `Size` (beides Vector3). Prüfe alle drei Achsen. Gib das Ergebnis für die beiden Kästen aus.
```start
local a = { Position = Vector3.new(0, 0, 0), Size = Vector3.new(4, 4, 4) }
local b = { Position = Vector3.new(3, 1, 0), Size = Vector3.new(4, 4, 4) }
```
```loesung
local a = { Position = Vector3.new(0, 0, 0), Size = Vector3.new(4, 4, 4) }
local b = { Position = Vector3.new(3, 1, 0), Size = Vector3.new(4, 4, 4) }

function trifft(p, q)
    local d = p.Position - q.Position
    local g = (p.Size + q.Size) / 2
    return math.abs(d.X) < g.X and math.abs(d.Y) < g.Y and math.abs(d.Z) < g.Z
end

print(trifft(a, b))
```
% test trifft({ Position = Vector3.new(0, 0, 0), Size = Vector3.new(2, 2, 2) }, { Position = Vector3.new(0, 5, 0), Size = Vector3.new(2, 2, 2) }) == false | Übereinander ist kein Treffer
## Wie hoch springt man?
Beim Springen bremst die Schwerkraft. Die größte Höhe ist `v * v / (2 * g)`. In Roblox ist `g` normal 196.2 und die Sprungkraft 50. Mit halber Schwerkraft springst du doppelt so hoch.
```demo
local v, g = 50, 196.2
print(v * v / (2 * g))  --» Etwa 6.4 Studs
print(2 * v / g)  --» So viele Sekunden bist du in der Luft
```
?? Du verdoppelst die Sprungkraft. Wie viel höher springst du?
+ Viermal so hoch
- Doppelt so hoch
- Gleich hoch
= v kommt zweimal vor, also 2 mal 2.
!! Welche Sprungkraft braucht man für genau 20 Studs? Stelle die Formel um: `v = math.sqrt(2 * g * hoehe)`. Gib das Ergebnis mit `math.round` aus.
```loesung
local g = 196.2
local hoehe = 20
print(math.round(math.sqrt(2 * g * hoehe)))
```
% code /math\.sqrt/ | Zieh die Wurzel
## Die Flugbahn einer Kugel
Eine Kanonenkugel fliegt gleichmäßig nach vorn und wird nach unten immer schneller. Nach `t` Sekunden ist sie bei `start + v * t - 0.5 * g * t * t` (das letzte nur in y). So zeichnet man eine Ziellinie.
```demo
local start, v, g = Vector3.new(0, 5, 0), Vector3.new(30, 40, 0), 50
for t = 0, 1, 0.5 do
    local ort = start + v * t - Vector3.new(0, 0.5 * g * t * t, 0)
    print(t, ort)
end
```
?? Was passiert mit der Geschwindigkeit nach vorn?
+ Sie bleibt gleich
- Sie wird immer größer
- Sie wird 0
= Die Schwerkraft zieht nur nach unten. Luftwiderstand lassen Spiele meistens weg.
!! Schreibe `ortNach(start, v, g, t)`, die den Ort als Vector3 liefert. Gib `ortNach(Vector3.new(0, 0, 0), Vector3.new(10, 20, 0), 10, 2)` aus.
```loesung
function ortNach(start, v, g, t)
    return start + v * t - Vector3.new(0, 0.5 * g * t * t, 0)
end

print(ortNach(Vector3.new(0, 0, 0), Vector3.new(10, 20, 0), 10, 2))
```
% test ortNach(Vector3.new(1, 2, 3), Vector3.new(0, 0, 0), 10, 0) == Vector3.new(1, 2, 3) | Bei t = 0 ist sie am Start
## Uhrzeit schön schreiben
Eine Runde dauert 125 Sekunden, der Spieler will `2:05` sehen. Minuten mit `// 60`, Sekunden mit `% 60`, und `%02d` füllt mit einer Null auf.
```demo
local s = 125
print(s // 60, s % 60)
print(string.format("%d:%02d", s // 60, s % 60))  --» 2:05
```
?? Was kommt bei `string.format("%02d", 7)` heraus?
+ `07`
- `7`
- `70`
= Mindestens zwei Stellen, vorne mit Null.
!! Schreibe `uhr(s)`. Ab einer Stunde soll auch die Stunde erscheinen: `1:02:05`. Gib `uhr(125)` und `uhr(3725)` aus.
```loesung
function uhr(s)
    local h, m = s // 3600, s % 3600 // 60
    if h > 0 then
        return string.format("%d:%02d:%02d", h, m, s % 60)
    end
    return string.format("%d:%02d", m, s % 60)
end

print(uhr(125))
print(uhr(3725))
```
% test uhr(59) == "0:59" | 59 Sekunden sind 0:59
% test uhr(3600) == "1:00:00" | Genau eine Stunde
## Große Zahlen abkürzen
In Simulatoren hat man schnell 1500000 Münzen. Das liest niemand. Teile durch 1000, bis die Zahl klein ist, und hänge K, M oder B an.
```demo
local n = 45300
local kurz = n / 1000
print(string.format("%.1fK", kurz))  --» Eine Stelle nach dem Punkt
```
?? Was bedeutet `2.4M`?
+ 2 400 000
- 2 400
- 24 000 000
= M steht für Million.
!! Schreibe `kurz(n)`: unter 1000 die Zahl selbst, sonst mit einer Stelle und K, M oder B. Gib `kurz(950)`, `kurz(45300)` und `kurz(2400000)` aus.
```loesung
function kurz(n)
    if n < 1000 then
        return tostring(n)
    end
    for _, e in {"K", "M", "B"} do
        n /= 1000
        if n < 1000 or e == "B" then
            return string.format("%.1f%s", n, e)
        end
    end
    return ""
end

print(kurz(950))
print(kurz(45300))
print(kurz(2400000))
```
% test kurz(1000) == "1.0K" | Genau 1000 ist 1.0K
% test kurz(7000000000) == "7.0B" | Milliarden mit B
## Im Kreis aufstellen
Willst du 6 Fackeln im Kreis, teile 360 Grad durch 6. Mit `math.cos` für x und `math.sin` für z bekommst du jeden Platz. Beide rechnen in Radiant, dafür gibt es `math.rad`.
```demo
local anzahl, radius = 4, 10
for i = 1, anzahl do
    local w = math.rad(360 / anzahl * i)  --» Winkel
    print(math.round(math.cos(w) * radius), math.round(math.sin(w) * radius))
end
```
?? Wie groß ist der Abstand zwischen 8 Fackeln im Kreis?
+ 45 Grad
- 8 Grad
- 80 Grad
= 360 geteilt durch 8.
!! Stelle 6 Teile mit dem Namen „Fackel“ im Kreis mit Radius 12 um die Mitte auf, Höhe 3, verankert. Gib am Ende `6 Fackeln` aus.
```loesung
for i = 1, 6 do
    local w = math.rad(60 * i)
    local f = Instance.new("Part")
    f.Name = "Fackel"
    f.Size = Vector3.new(1, 6, 1)
    f.Position = Vector3.new(math.cos(w) * 12, 3, math.sin(w) * 12)
    f.Anchored = true
    f.Parent = workspace
end
print("6 Fackeln")
```
% test (function() local n = 0 for _, f in workspace:GetChildren() do if f.Name == "Fackel" then n += 1 end end return n end)() == 6 | Es sind 6 Fackeln
% test (function() for _, f in workspace:GetChildren() do if f.Name == "Fackel" and math.abs(Vector3.new(f.Position.X, 0, f.Position.Z).Magnitude - 12) > 0.1 then return false end end return true end)() | Alle sind 12 von der Mitte entfernt
## Weich hinterherlaufen
Eine Kamera, die dem Spieler sanft folgt, geht jedes Bild ein **Stück des Restwegs**. Damit das bei 30 und bei 120 Bildern pro Sekunde gleich aussieht, rechnet man den Anteil mit `1 - math.exp(-tempo * dt)` aus.
```demo
local ort, ziel = 0, 100
for bild = 1, 4 do
    ort += (ziel - ort) * 0.5  --» Immer die Hälfte vom Rest
    print(bild, ort)
end
```
?? Warum wird die Bewegung am Ende langsamer?
+ Weil der Rest immer kleiner wird
- Weil dt schrumpft
- Weil die Schleife bremst
= Genau das sieht so weich aus.
!! Schreibe `folge(ort, ziel, tempo, dt)`, die den neuen Ort liefert. Zeige, dass zwei kleine Schritte (dt 0.05) dasselbe ergeben wie ein großer (dt 0.1), beide von 0 nach 100 mit Tempo 5. Gib beide mit zwei Nachkommastellen aus.
```loesung
function folge(ort, ziel, tempo, dt)
    return ort + (ziel - ort) * (1 - math.exp(-tempo * dt))
end

local klein = folge(folge(0, 100, 5, 0.05), 100, 5, 0.05)
local gross = folge(0, 100, 5, 0.1)
print(string.format("%.2f", klein))
print(string.format("%.2f", gross))
```
% test math.abs(folge(0, 10, 1000, 1) - 10) < 0.001 | Mit viel Tempo ist man am Ziel
### Turmverteidigung
Alles zusammen: Türme, Reichweite, Schaden und Wege.
!! Ein Gegner läuft auf der x-Achse von 0 bis 100, mit 10 Studs pro Sekunde. Schreibe `simuliere(tuerme, leben)`. Jeder Turm hat `x`, `Reichweite`, `Schaden` und `Pause`. Rechne in Schritten von 0.1 Sekunden: erst bewegen, dann schießt jeder Turm, dessen Pause vorbei ist und in dessen Reichweite der Gegner steht (Abstand kleiner gleich Reichweite). Liefere `"besiegt"` und die Stelle x, oder `"durch"` und 100. Gib beides für die Türme im Start mit 60 Leben aus.
```start
local tuerme = {
    { x = 20, Reichweite = 10, Schaden = 10, Pause = 0.5 },
    { x = 60, Reichweite = 15, Schaden = 25, Pause = 1 },
}
```
```loesung
local tuerme = {
    { x = 20, Reichweite = 10, Schaden = 10, Pause = 0.5 },
    { x = 60, Reichweite = 15, Schaden = 25, Pause = 1 },
}

function simuliere(t, leben)
    local bereit = {}
    for schritt = 1, 100 do
        local x = schritt
        for i, turm in t do
            if schritt >= (bereit[i] or 0) and math.abs(x - turm.x) <= turm.Reichweite then
                leben -= turm.Schaden
                bereit[i] = schritt + math.round(turm.Pause * 10)
                if leben <= 0 then
                    return "besiegt", x
                end
            end
        end
    end
    return "durch", 100
end

print(simuliere(tuerme, 60))
```
~ Der Gegner schafft in 0.1 Sekunden genau 1 Stud, also 100 Schritte
~ Merke dir für jeden Turm, ab welchem Schritt er wieder schießen darf
~ Prüfe Pause und Reichweite, dann zieh Schaden ab
~ Bei 0 Leben ist sofort Schluss
* Zähle in ganzen Schritten statt in Sekunden, dann gibt es keine Rundungsfehler. 0.5 Sekunden sind 5 Schritte.
% test select(1, simuliere({}, 10)) == "durch" | Ohne Türme kommt er durch
% test select(2, simuliere({ { x = 50, Reichweite = 5, Schaden = 100, Pause = 1 } }, 10)) == 45 | Ein starker Turm trifft beim ersten Schritt in Reichweite
