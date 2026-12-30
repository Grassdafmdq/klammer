# Texte bearbeiten
Die string-Bibliothek von Luau.
## Länge und Methoden
`#text` ist die Länge. Alle Text-Befehle gibt es in zwei Schreibweisen: `string.upper(s)` oder kurz mit Doppelpunkt `s:upper()`. Der Text selbst ändert sich nie, du bekommst einen neuen.
```demo
local s = "Roblox"
print(#s)
print(s:upper(), string.lower(s))
print(s)  --» Unverändert
```
?? Was ist `#"Hallo"`?
+ 5
- 4
- Hallo
= Die Raute zählt die Zeichen.
!! `local name = "Mia"`. Gib den Namen in Großbuchstaben und darunter seine Länge aus.
```start
local name = "Mia"
```
```loesung
local name = "Mia"
print(name:upper())
print(#name)
```
% code /upper/ | Benutze upper
## sub: Stück ausschneiden
`s:sub(von, bis)` schneidet aus. Gezählt wird ab **1**, und **beide** Enden zählen mit. Negative Zahlen zählen von hinten. `s:sub(1, 1)` ist also das erste Zeichen.
```demo
local s = "Klammer"
print(s:sub(1, 1))
print(s:sub(2, 4))  --» Zeichen 2, 3 und 4
print(s:sub(-3))  --» Die letzten drei
```
?? Was ist `("abcdef"):sub(2, 3)`?
+ `bc`
- `cd`
- `bcd`
= Zeichen 2 und 3.
!! `local befehl = "/heile"`. Gib den Befehl ohne den Schrägstrich aus.
```start
local befehl = "/heile"
```
```loesung
local befehl = "/heile"
print(befehl:sub(2))
```
% code /:sub\(|string\.sub/ | Benutze sub
## find
`s:find("x")` liefert Anfang **und** Ende des ersten Treffers, oder nil. Einige Zeichen haben eine Sonderbedeutung (`.`, `%`, `+`, `-`, `*`, `?`). Mit `find(x, 1, true)` wird genau das gesucht, was dasteht.
```demo
print(("Hallo Welt"):find("Welt"))
print(("Hallo"):find("x"))
print(("Preis: 5.00"):find(".", 1, true))  --» true: der echte Punkt
```
?? Was liefert find, wenn nichts gefunden wird?
+ nil
- -1
- 0
= Darum kann man es direkt in ein if schreiben.
!! `local chat = "bitte komm her"`. Gib `Höflich` aus, wenn `bitte` vorkommt, sonst `Unhöflich`.
```start
local chat = "bitte komm her"
```
```loesung
local chat = "bitte komm her"
if chat:find("bitte") then
    print("Höflich")
else
    print("Unhöflich")
end
```
% code /find|match/ | Benutze find
## rep, reverse und len
`s:rep(3)` wiederholt, mit zweitem Argument setzt es etwas dazwischen. `s:reverse()` dreht um. Nützlich für Lebensbalken aus Zeichen.
```demo
print(("ab"):rep(3))
print(("ja"):rep(3, ", "))
print(("Lager"):reverse())
local leben = 6
print(("#"):rep(leben) .. ("-"):rep(10 - leben))  --» Lebensbalken
```
?? Was ist `("-"):rep(4)`?
+ `----`
- `-4`
- `4-`
= Viermal hintereinander.
!! Schreibe `balken(n)`, die n `=` und danach Punkte bis insgesamt 8 liefert. Gib `balken(3)` und `balken(8)` aus.
```loesung
local function balken(n)
    return ("="):rep(n) .. ("."):rep(8 - n)
end
print(balken(3))
print(balken(8))
```
% test balken(0) == "........" | Ein leerer Balken
## split
`s:split(",")` zerlegt in eine Tabelle. Damit liest du Chat-Befehle wie `/gib Mia 50`: erst am Leerzeichen trennen, dann die Teile auswerten.
```demo
local teile = ("rot,grün,blau"):split(",")
print(#teile, teile[2])
local befehl, name, menge = table.unpack(("/gib Mia 50"):split(" "))
print(name, tonumber(menge) + 1)
```
?? Wie kommst du an das zweite Stück von `t = s:split(" ")`?
+ `t[2]`
- `t[1]`
- `t.2`
= Tabellen beginnen bei 1.
!! `local zeit = "03:25"`. Zerlege sie und gib die Sekunden insgesamt aus.
```start
local zeit = "03:25"
```
```loesung
local zeit = "03:25"
local t = zeit:split(":")
print(tonumber(t[1]) * 60 + tonumber(t[2]))
```
% code /split/ | Benutze split
## format
`string.format` baut Texte nach Muster: `%d` ganze Zahl, `%.2f` zwei Nachkommastellen, `%s` Text, `%02d` mit Nullen auf zwei Stellen. Perfekt für Uhren und Preise.
```demo
print(string.format("%02d:%02d", 3, 7))
print(string.format("%.1f Prozent", 45.678))
print(("%s hat %d Gold"):format("Mia", 90))
```
?? Was macht `%02d` aus der 5?
+ `05`
- `5.0`
- `52`
= Zwei Stellen, vorne mit Null gefüllt.
!! `local sek = 185`. Gib die Zeit als `3:05` aus.
```start
local sek = 185
```
```loesung
local sek = 185
print(string.format("%d:%02d", sek // 60, sek % 60))
```
% code /format/ | Benutze format
## Muster: match
Mit Mustern beschreibst du, wonach du suchst: `%d` eine Ziffer, `%a` ein Buchstabe, `%s` Leerraum, `+` heißt eins oder mehr, `.` ein beliebiges Zeichen. `s:match(muster)` liefert den Treffer. Runde Klammern holen Teile heraus.
```demo
print(("Level 42 erreicht"):match("%d+"))
local name, punkte = ("Mia: 90"):match("(%a+): (%d+)")  --» Zwei Teile
print(name, punkte)
print(("abc"):match("%d"))
```
?? Was findet `%a+` in `"R2D2 geht"`?
+ `R`
- `R2D2`
- `geht`
= Nur Buchstaben am Stück, und nach R kommt eine 2.
!! `local s = "Welle 7 von 15"`. Hol beide Zahlen mit **einem** match und gib sie mit Leerzeichen aus.
```start
local s = "Welle 7 von 15"
```
```loesung
local s = "Welle 7 von 15"
local a, b = s:match("(%d+)%D+(%d+)")
print(a, b)
```
% code /match/ | Benutze match
## gsub: ersetzen
`s:gsub(muster, neu)` ersetzt alle Treffer und liefert zwei Werte: den neuen Text und die Anzahl. Statt eines Textes darf auch eine Funktion stehen.
```demo
local neu, anzahl = ("la la la"):gsub("la", "lu")
print(neu, anzahl)
print((("a1b2"):gsub("%d", "#")))  --» Klammern drumherum: nur der Text
print((("ich du"):gsub("%a+", function(w) return w:upper() end)))
```
?? Warum steht bei gsub oft eine extra Klammer drumherum?
+ Damit nur der Text kommt und nicht auch die Anzahl
- Sonst gibt es einen Fehler
- Für schnelleres Ersetzen
= Klammern behalten nur den ersten Wert.
!! `local s = "  zu   viele    Leerzeichen "`. Mach aus mehreren Leerzeichen eines (`%s+`) und gib das Ergebnis zwischen `[` und `]` aus.
```start
local s = "  zu   viele    Leerzeichen "
```
```loesung
local s = "  zu   viele    Leerzeichen "
local neu = s:gsub("%s+", " ")
print("[" .. neu .. "]")
```
% code /gsub/ | Benutze gsub
## gmatch: alle Treffer
`for wort in s:gmatch(muster) do` läuft durch **alle** Treffer. So zählst du Wörter oder sammelst alle Zahlen aus einem Text.
```demo
local summe = 0
for zahl in ("3 Äpfel, 5 Birnen, 12 Nüsse"):gmatch("%d+") do
    summe += tonumber(zahl)
end
print(summe)
```
?? Was liefert gmatch bei jedem Durchlauf?
+ Den nächsten Treffer
- Die Stelle des Treffers
- Den ganzen Text
= Mit Klammern im Muster auch mehrere Teile.
!! `local satz = "der hund jagt die katze"`. Zähle mit gmatch die Wörter und gib die Zahl aus.
```start
local satz = "der hund jagt die katze"
```
```loesung
local satz = "der hund jagt die katze"
local n = 0
for _ in satz:gmatch("%a+") do
    n += 1
end
print(n)
```
% code /gmatch/ | Benutze gmatch
## byte und char
Jedes Zeichen ist eine Zahl: `("A"):byte()` ist 65, `string.char(65)` ist `A`. Damit baust du Geheimschriften oder das Alphabet für ein Menü.
```demo
print(("A"):byte(), ("a"):byte())
print(string.char(72, 105))  --» Mehrere auf einmal
local t = ""
for i = 0, 4 do t ..= string.char(65 + i) end
print(t)
```
?? `("C"):byte()` ist 67. Was ist `string.char(68)`?
+ D
- C
- 68
= Der nächste Buchstabe.
!! Verschiebe jeden Buchstaben von `"HAL"` um eins weiter und gib das Wort aus.
```loesung
local neu = ""
for z in ("HAL"):gmatch(".") do
    neu ..= string.char(z:byte() + 1)
end
print(neu)
```
% code /byte/ | Benutze byte
### Chat-Befehle
Werte Befehle aus, wie es Admin-Skripte tun.
!! Schreibe `lies(chat)`: Beginnt der Text nicht mit `/`, liefert sie `nil`. Sonst liefert sie Befehl (klein geschrieben, ohne `/`) und eine Tabelle der Wörter danach. Gib für `"/Gib Mia 50"` Befehl, Anzahl der Wörter und das erste Wort in einer Zeile aus, danach `lies("hallo")`.
```loesung
local function lies(chat)
    if chat:sub(1, 1) ~= "/" then
        return nil
    end
    local teile = chat:sub(2):split(" ")
    local befehl = table.remove(teile, 1)
    return befehl:lower(), teile
end
local b, w = lies("/Gib Mia 50")
print(b, #w, w[1])
print(lies("hallo"))
```
~ Prüfe das erste Zeichen mit `sub(1, 1)`
~ Schneide den Schrägstrich weg und zerlege am Leerzeichen
~ `table.remove(teile, 1)` nimmt das erste Wort heraus
* `return befehl:lower(), teile` liefert zwei Werte.
% test lies("/STOPP") == "stopp" | Befehle ohne Zusatz gehen auch
% test #select(2, lies("/a b c d")) == 3 | Drei Wörter dahinter

# Tabellen
Die eine Sammlung, die in Luau alles kann.
## Listen
Eine Tabelle in geschweiften Klammern ist zuerst eine Liste. Die Nummern beginnen bei **1**. `#t` ist die Länge, `t[#t]` der letzte Eintrag. Fragst du nach einem, den es nicht gibt, kommt `nil`.
```demo
local t = {"Apfel", "Birne", "Kirsche"}
print(t[1], t[#t])
t[2] = "Banane"  --» Austauschen
print(t[2], t[99])
```
?? Was ist `({10, 20, 30})[2]`?
+ 20
- 30
- 10
= Gezählt wird ab 1.
!! `local punkte = {40, 95, 60}`. Ändere den ersten Eintrag zu 50 und gib den ersten und den letzten aus.
```start
local punkte = {40, 95, 60}
```
```loesung
local punkte = {40, 95, 60}
punkte[1] = 50
print(punkte[1], punkte[#punkte])
```
% code /punkte\[1\]\s*=/ | Ändere den Eintrag 1
## table.insert
`table.insert(t, wert)` hängt hinten an. Mit einer Zahl in der Mitte fügst du an einer Stelle ein, alles danach rutscht weiter. Noch schneller zum Anhängen: `t[#t + 1] = wert`.
```demo
local t = {"A", "C"}
table.insert(t, "D")
table.insert(t, 2, "B")  --» An Stelle 2
print(table.concat(t, " "))
```
?? Wohin kommt der Wert bei `table.insert(t, "x")`?
+ Ans Ende
- An den Anfang
- An eine zufällige Stelle
= Ohne Stelle immer hinten.
!! Lege eine leere Tabelle an, füge mit einer Schleife 1, 4, 9, 16, 25 ein und gib sie mit `table.concat(t, ", ")` aus.
```loesung
local t = {}
for i = 1, 5 do
    table.insert(t, i * i)
end
print(table.concat(t, ", "))
```
% code /table\.insert\(|\[#\w+\s*\+\s*1\]/ | Füge mit table.insert ein
## table.remove
`table.remove(t)` nimmt den letzten Eintrag heraus und gibt ihn zurück. `table.remove(t, 1)` nimmt den ersten, die anderen rücken nach. Setz Einträge einer Liste nie einfach auf nil, sonst entsteht ein **Loch**, und `#t` stimmt nicht mehr.
```demo
local karten = {"7", "Ass", "König"}
print(table.remove(karten))
print(table.remove(karten, 1))
print(#karten, karten[1])
```
?? Warum nicht `t[2] = nil` in einer Liste?
+ Es bleibt ein Loch, und die Länge stimmt nicht mehr
- Es ist verboten
- Es löscht alles
= table.remove schiebt die anderen nach.
!! `local schlange = {"Mia", "Ben", "Cem"}`. Nimm den ersten heraus, gib ihn aus und darunter, wie viele noch warten.
```start
local schlange = {"Mia", "Ben", "Cem"}
```
```loesung
local schlange = {"Mia", "Ben", "Cem"}
print(table.remove(schlange, 1))
print(#schlange)
```
% code /table\.remove\(/ | Benutze table.remove
## Rückwärts löschen
Löschst du in einer Schleife, rutschen die anderen nach, und du überspringst einen. Lösung: Lauf **rückwärts**, von `#t` bis 1. Dann rutscht nur, was du schon gesehen hast.
```demo
local t = {5, 0, 0, 8, 0}
for i = #t, 1, -1 do  --» Von hinten nach vorne
    if t[i] == 0 then
        table.remove(t, i)
    end
end
print(table.concat(t, " "))
```
?? Warum rückwärts?
+ Damit das Nachrutschen keine Einträge überspringt
- Weil es schneller ist
- Weil Tabellen hinten beginnen
= Vorwärts würde bei zwei Nullen hintereinander eine bleiben.
!! `local gegner = {30, -5, -2, 12}`. Lösche alle mit 0 oder weniger Leben und gib die übrigen mit Komma aus.
```start
local gegner = {30, -5, -2, 12}
```
```loesung
local gegner = {30, -5, -2, 12}
for i = #gegner, 1, -1 do
    if gegner[i] <= 0 then
        table.remove(gegner, i)
    end
end
print(table.concat(gegner, ","))
```
% code /,\s*1\s*,\s*-1/ | Lauf rückwärts
## table.find
`table.find(t, wert)` liefert die Nummer des ersten Treffers oder `nil`. Zusammen mit `table.remove` löschst du nach Wert statt nach Nummer.
```demo
local t = {"Rot", "Blau", "Grün"}
print(table.find(t, "Blau"))
print(table.find(t, "Pink"))
local i = table.find(t, "Rot")
if i then table.remove(t, i) end  --» Nur wenn gefunden
print(#t)
```
?? Wie prüfst du, ob `x` in der Liste steht?
+ `if table.find(t, x) then`
- `if x in t then`
- `if t.x then`
= Die Nummer zählt als wahr, nil als falsch.
!! `local banned = {"Troll1", "Troll2"}`. Schreibe `darf(name)`, die false für Gesperrte liefert. Gib `darf("Mia")` und `darf("Troll2")` aus.
```start
local banned = {"Troll1", "Troll2"}
```
```loesung
local banned = {"Troll1", "Troll2"}
local function darf(name)
    return table.find(banned, name) == nil
end
print(darf("Mia"))
print(darf("Troll2"))
```
% code /table\.find\(/ | Benutze table.find
## table.sort
`table.sort(t)` sortiert die Liste selbst, aufsteigend. Mit einer eigenen Funktion bestimmst du die Ordnung: Sie bekommt zwei Einträge und sagt, ob der erste **vor** den zweiten gehört.
```demo
local t = {30, 5, 12}
table.sort(t)
print(table.concat(t, " "))
table.sort(t, function(a, b) return a > b end)  --» Größte zuerst
print(table.concat(t, " "))
```
?? Was muss die Sortier-Funktion liefern?
+ true, wenn a vor b stehen soll
- Den größeren Wert
- Die Differenz
= Bei Gleichheit muss false kommen, sonst gibt es Fehler.
!! `local spieler = {{name = "Mia", p = 40}, {name = "Ben", p = 90}, {name = "Cem", p = 65}}`. Sortiere nach p absteigend und gib die Namen untereinander aus.
```start
local spieler = {{name = "Mia", p = 40}, {name = "Ben", p = 90}, {name = "Cem", p = 65}}
```
```loesung
local spieler = {{name = "Mia", p = 40}, {name = "Ben", p = 90}, {name = "Cem", p = 65}}
table.sort(spieler, function(a, b) return a.p > b.p end)
for _, s in spieler do
    print(s.name)
end
```
% code /table\.sort\(/ | Benutze table.sort
## table.concat
`table.concat(t, trenner)` macht aus einer Liste einen Text. Alle Einträge müssen Texte oder Zahlen sein. Bei vielen Teilen ist das viel schneller, als mit `..` zu kleben.
```demo
print(table.concat({"a", "b", "c"}, "-"))
print(table.concat({1, 2, 3}))
print(table.concat({"w", "x", "y", "z"}, "+", 2, 3))  --» Nur Einträge 2 bis 3
```
?? Was ist `table.concat({"H", "i"})`?
+ `Hi`
- `H i`
- `H,i`
= Ohne Trenner kommt nichts dazwischen.
!! `local tasche = {"Holz", "Stein", "Seil"}`. Gib `Du hast: Holz, Stein, Seil.` aus.
```start
local tasche = {"Holz", "Stein", "Seil"}
```
```loesung
local tasche = {"Holz", "Stein", "Seil"}
print("Du hast: " .. table.concat(tasche, ", ") .. ".")
```
% code /table\.concat\(/ | Benutze table.concat
## Namen statt Nummern
Eine Tabelle kann auch Schlüssel mit Namen haben: `{leben = 100}`. Zugriff mit Punkt `t.leben` oder mit Klammern `t["leben"]`. Klammern **brauchst** du, wenn der Name in einer Variable steht.
```demo
local held = {name = "Mia", leben = 100}
held.leben -= 30
held.gold = 5  --» Neu dazu
local feld = "gold"
print(held.leben, held[feld])  --» Name aus einer Variable
```
?? `local k = "gold"`. Was ist `t.k`?
+ Der Wert unter dem Namen k, nicht gold
- Der Wert unter gold
- Ein Fehler
= Für die Variable schreibt man t[k].
!! `local preise = {Schwert = 50, Trank = 10}` und `local wahl = "Trank"`. Gib den Preis der Wahl aus.
```start
local preise = {Schwert = 50, Trank = 10}
local wahl = "Trank"
```
```loesung
local preise = {Schwert = 50, Trank = 10}
local wahl = "Trank"
print(preise[wahl])
```
% code /preise\[wahl\]/ | Schlage mit der Variable nach
## Zählen und löschen
`#t` zählt nur Listen. Bei Namen musst du selbst zählen, mit einer Schleife. Löschen geht bei Namen einfach mit `t.name = nil`.
```demo
local t = {Holz = 4, Stein = 7}
print(#t)  --» 0, das ist keine Liste
t.Stein = nil  --» Gelöscht
local n = 0
for _ in t do n += 1 end
print(n)
print(next(t) == nil)  --» Ist sie leer?
```
?? Wie zählst du die Einträge einer Tabelle mit Namen?
+ Mit einer Schleife
- Mit #t
- Mit table.count(t)
= Oder man führt eine Zahl nebenher mit.
!! Schreibe `anzahl(t)` und gib sie für `{a = 1, b = 2, c = 3}` und `{}` aus.
```loesung
local function anzahl(t)
    local n = 0
    for _ in t do
        n += 1
    end
    return n
end
print(anzahl({a = 1, b = 2, c = 3}))
print(anzahl({}))
```
% test anzahl({1, 2, x = 3}) == 3 | Listen und Namen zusammen
## Die Kopier-Falle
`local b = a` kopiert eine Tabelle **nicht**, beide Namen meinen dieselbe. `table.clone(a)` macht eine echte Kopie, aber nur eine Schicht tief: Innere Tabellen bleiben geteilt.
```demo
local a = {1, 2}
local b = a
b[1] = 99
print(a[1])  --» 99, auch a ist geändert
local c = table.clone(a)
c[1] = 5
print(a[1], c[1])
```
?? Zwei Spieler sollen je einen eigenen Spielstand aus der Vorlage bekommen. Was nimmst du?
+ `table.clone(vorlage)`
- `vorlage`
- `{vorlage}`
= Sonst teilen sich beide ihr Gold.
!! Repariere den Code, sodass `100` und `150` herauskommt.
```start
local vorlage = {gold = 100}
local mia = vorlage
mia.gold += 50
print(vorlage.gold)
print(mia.gold)
```
```loesung
local vorlage = {gold = 100}
local mia = table.clone(vorlage)
mia.gold += 50
print(vorlage.gold)
print(mia.gold)
```
% code /table\.clone\(/ | Kopiere mit table.clone
## Tabellen in Tabellen
Spieldaten sind fast immer verschachtelt: Shop mit Waren, Spieler mit Tasche. Du gehst Schicht für Schicht: `shop.Schwert.preis`.
```demo
local shop = {
    Schwert = {preis = 50, schaden = 12},
    Bogen = {preis = 80, schaden = 20},
}
print(shop.Bogen.schaden)
shop.Bogen.preis = 60
local ware = shop["Axt"]
print(ware and ware.preis or "gibt es nicht")  --» Sicher nachsehen
```
?? Was passiert bei `shop.Axt.preis`, wenn es keine Axt gibt?
+ Ein Fehler: attempt to index nil
- Es kommt nil
- Es kommt 0
= Erst shop.Axt prüfen, dann weiterfragen.
!! Schreibe `kaufen(gold, ware)`: Gibt es die Ware im shop nicht, `"unbekannt"`; reicht das Gold nicht, `"zu teuer"`; sonst das Restgold. Gib `kaufen(100, "Bogen")`, `kaufen(10, "Schwert")` und `kaufen(5, "Axt")` aus.
```start
local shop = {
    Schwert = {preis = 50},
    Bogen = {preis = 80},
}
```
```loesung
local shop = {
    Schwert = {preis = 50},
    Bogen = {preis = 80},
}
local function kaufen(gold, ware)
    local w = shop[ware]
    if not w then return "unbekannt" end
    if gold < w.preis then return "zu teuer" end
    return gold - w.preis
end
print(kaufen(100, "Bogen"))
print(kaufen(10, "Schwert"))
print(kaufen(5, "Axt"))
```
% test kaufen(50, "Schwert") == 0 | Genau passend reicht
## unpack und pack
`table.unpack(t)` macht aus einer Liste einzelne Werte. Umgekehrt sammelt `{...}` alle Werte in einer Liste. So übergibst du eine Tabelle an eine Funktion, die einzelne Argumente will.
```demo
local farbe = {255, 128, 0}
print(table.unpack(farbe))
print(math.max(table.unpack({4, 9, 2})))  --» max will einzelne Zahlen
```
?? Was tut `math.max(t)` mit einer Liste t?
+ Ein Fehler, max will Zahlen, keine Tabelle
- Es findet das Größte
- Es liefert t
= Mit table.unpack klappt es.
!! `local ort = {10, 5, -3}`. Baue mit `Vector3.new` und `table.unpack` einen Vector3 und gib ihn aus.
```start
local ort = {10, 5, -3}
```
```loesung
local ort = {10, 5, -3}
print(Vector3.new(table.unpack(ort)))
```
% code /table\.unpack\(|\bunpack\(/ | Benutze table.unpack
## freeze und create
`table.freeze(t)` friert eine Tabelle ein, danach kann sie niemand mehr ändern. Gut für Einstellungen. `table.create(n, wert)` baut schnell eine Liste mit n gleichen Einträgen.
```demo
local regeln = table.freeze({maxSpieler = 12})
print(regeln.maxSpieler)
print(pcall(function() regeln.maxSpieler = 99 end) == false)  --» Ändern klappt nicht
print(table.concat(table.create(4, "x"), ""))
```
?? Wofür ist `table.freeze` gut?
+ Für Werte, die niemand ändern darf
- Damit das Spiel anhält
- Um Speicher zu sparen
= Versucht es doch jemand, kommt ein Fehler.
!! Lege mit `table.create` eine Liste mit 5 Nullen an, setze den dritten auf 7 und gib sie mit Leerzeichen aus.
```loesung
local t = table.create(5, 0)
t[3] = 7
print(table.concat(t, " "))
```
% code /table\.create\(/ | Benutze table.create
### Beutekiste
Zufall mit Gewichten: Seltenes soll selten sein.
!! `beute` hat Gewichte. Schreibe `ziehe(wurf)`: wurf liegt zwischen 1 und der Summe der Gewichte (100). Geh die Liste durch und zieh jedes Gewicht ab, bis der Wurf darin liegt. Gib `ziehe(1)`, `ziehe(70)`, `ziehe(71)`, `ziehe(96)` und `ziehe(100)` aus.
```start
local beute = {
    {name = "Holz", gewicht = 70},
    {name = "Silber", gewicht = 25},
    {name = "Drachenei", gewicht = 5},
}
```
```loesung
local beute = {
    {name = "Holz", gewicht = 70},
    {name = "Silber", gewicht = 25},
    {name = "Drachenei", gewicht = 5},
}
local function ziehe(wurf)
    for _, b in beute do
        if wurf <= b.gewicht then
            return b.name
        end
        wurf -= b.gewicht
    end
end
print(ziehe(1))
print(ziehe(70))
print(ziehe(71))
print(ziehe(96))
print(ziehe(100))
```
~ Liegt der Wurf im Gewicht des Eintrags, ist er es
~ Sonst zieh das Gewicht ab und geh weiter
* 71 minus 70 ist 1, und das liegt im Silber.
% test ziehe(95) == "Silber" | 95 ist noch Silber

# Funktionen
Eigene Befehle in Luau.
## local function
`local function name(parameter) ... end` legt eine Funktion an. Sie läuft erst beim Aufruf. Du kannst sie nur **unterhalb** ihrer Definition aufrufen.
```demo
local function gruss(name)
    print("Willkommen, " .. name)
end
gruss("Mia")
gruss("Ben")
```
?? Wo muss die Funktion stehen?
+ Über dem ersten Aufruf
- Ganz unten
- In einer eigenen Datei
= Luau liest von oben nach unten.
!! Schreibe `countdown(n)`, die von n bis 1 zählt und dann `Los` ausgibt. Rufe sie mit 3 auf.
```loesung
local function countdown(n)
    for i = n, 1, -1 do
        print(i)
    end
    print("Los")
end
countdown(3)
```
% code /function countdown\(/ | Schreibe die Funktion countdown
## return
`return` liefert ein Ergebnis und beendet die Funktion. Nach return darf im selben Block nichts mehr stehen. Ohne return kommt `nil`.
```demo
local function flaeche(b, h)
    return b * h
end
local f = flaeche(4, 5)
print(f + 1)
```
?? Was druckt `print(gruss("Mia"))`, wenn gruss kein return hat?
+ Den Gruß und danach nil oder nichts
- Nur den Gruß zweimal
- Einen Fehler
= Es gibt kein Ergebnis zum Ausgeben.
!! Schreibe `xpFuer(level)`: 100 mal level hoch 1.5, abgerundet. Gib `xpFuer(1)` und `xpFuer(4)` aus.
```loesung
local function xpFuer(level)
    return math.floor(100 * level ^ 1.5)
end
print(xpFuer(1))
print(xpFuer(4))
```
% test xpFuer(9) == 2700 | xpFuer(9) ist 2700
## Mehrere Werte zurückgeben
Luau-Funktionen dürfen mehrere Werte liefern: `return a, b`. Du fängst sie mit mehreren Variablen auf. Unwichtige überspringst du mit `_`.
```demo
local function teile(a, b)
    return a // b, a % b
end
local ganz, rest = teile(17, 5)
print(ganz, rest)
local _, nurRest = teile(20, 6)  --» Den ersten brauchen wir nicht
print(nurRest)
```
?? Wofür steht `_`?
+ Für einen Wert, den man nicht braucht
- Für eine leere Tabelle
- Für einen Fehler
= Es ist nur eine Gewohnheit, eine ganz normale Variable.
!! Schreibe `grenzen(t)`, die kleinsten und größten Wert liefert. Gib sie für `{4, 9, 1}` aus.
```loesung
local function grenzen(t)
    return math.min(table.unpack(t)), math.max(table.unpack(t))
end
print(grenzen({4, 9, 1}))
```
% test select(2, grenzen({5, 7})) == 7 | Der zweite Wert ist der größte
## Beliebig viele Argumente
Drei Punkte `...` nehmen beliebig viele Argumente an. Mit `{...}` machst du eine Liste daraus, `select("#", ...)` zählt sie.
```demo
local function summe(...)
    local s = 0
    for _, x in {...} do
        s += x
    end
    return s
end
print(summe(1, 2, 3), summe())
```
?? Was ist `{...}`?
+ Eine Liste mit allen Argumenten
- Eine leere Tabelle
- Ein Kommentar
= Danach geht alles wie bei normalen Listen.
!! Schreibe `laengstes(...)`, die den längsten Text liefert. Gib `laengstes("Axt", "Schwert", "Bogen")` aus.
```loesung
local function laengstes(...)
    local best = ""
    for _, s in {...} do
        if #s > #best then
            best = s
        end
    end
    return best
end
print(laengstes("Axt", "Schwert", "Bogen"))
```
% test laengstes("a") == "a" | Geht auch mit einem
## Funktionen ohne Namen
Eine Funktion ist ein Wert. Du kannst sie direkt übergeben, ohne ihr einen Namen zu geben. In Roblox tust du das ständig: `teil.Touched:Connect(function(hit) ... end)`.
```demo
local function wiederhole(n, f)
    for i = 1, n do f(i) end
end
wiederhole(3, function(i)  --» Funktion ohne Namen
    print("Nummer", i)
end)
```
?? Was bekommt `Connect` in Roblox?
+ Eine Funktion, die später aufgerufen wird
- Das Ergebnis einer Funktion
- Einen Text
= Darum steht dort function(...) ohne Aufruf.
!! Schreibe `filter(t, regel)`, die eine neue Liste mit allen Einträgen liefert, für die `regel(x)` wahr ist. Gib die geraden aus `{1, 2, 3, 4, 6}` mit Komma aus.
```loesung
local function filter(t, regel)
    local neu = {}
    for _, x in t do
        if regel(x) then
            table.insert(neu, x)
        end
    end
    return neu
end
print(table.concat(filter({1, 2, 3, 4, 6}, function(x) return x % 2 == 0 end), ","))
```
% test #filter({1, 2}, function() return false end) == 0 | Funktioniert mit jeder Regel
## Gedächtnis: Closures
Eine Funktion merkt sich die Variablen von außen, auch später noch. Damit baust du Dinge mit eigenem Zustand: einen Zähler, eine Abklingzeit, einen Kauf-Knopf für genau eine Ware.
```demo
local function zaehler()
    local n = 0
    return function()  --» Merkt sich n
        n += 1
        return n
    end
end
local a, b = zaehler(), zaehler()
a()
a()
print(a(), b())  --» Jeder hat sein eigenes n
```
?? Warum ist b hier 1?
+ Jeder Aufruf von zaehler legt ein neues n an
- Weil b später kommt
- Zufall
= a und b teilen sich nichts.
!! Schreibe `sparschwein()`, das eine Funktion liefert: Sie nimmt einen Betrag, zählt ihn dazu und liefert den Stand. Wirf 5, 10 und 20 ein und gib jedes Mal den Stand aus.
```loesung
local function sparschwein()
    local stand = 0
    return function(betrag)
        stand += betrag
        return stand
    end
end
local s = sparschwein()
print(s(5))
print(s(10))
print(s(20))
```
% test (function() local x = sparschwein(); x(1); return x(1) == 2 end)() | Jedes Schwein fängt bei 0 an
## Rekursion
Eine Funktion, die sich selbst aufruft. In Roblox praktisch, um durch alle Kinder eines Modells zu gehen, egal wie tief sie stecken. Wichtig ist ein Ende.
```demo
local function hoch(x, n)
    if n == 0 then return 1 end  --» Schluss
    return x * hoch(x, n - 1)
end
print(hoch(2, 8))
```
?? Was fehlt, wenn `stack overflow` kommt?
+ Der Fall, bei dem Schluss ist
- Ein return am Ende
- Mehr Speicher
= Die Funktion ruft sich dann endlos auf.
!! Schreibe `summe(t)`, die alle Zahlen in verschachtelten Tabellen addiert. Gib `summe({1, {2, 3}, {4, {5}}})` aus.
```loesung
local function summe(t)
    local s = 0
    for _, x in t do
        if type(x) == "table" then
            s += summe(x)
        else
            s += x
        end
    end
    return s
end
print(summe({1, {2, 3}, {4, {5}}}))
```
% test summe({}) == 0 | Leere Tabelle ist 0
