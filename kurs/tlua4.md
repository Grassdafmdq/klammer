# Klassen und Metatabellen
Eigene Typen bauen, wie es die großen Spiele tun.
## Der Doppelpunkt
`held:treffer(10)` ist kurz für `held.treffer(held, 10)`. Der Doppelpunkt gibt das Objekt selbst als ersten Wert mit, in der Funktion heißt er **self**. Verwechselst du Punkt und Doppelpunkt, bekommst du seltsame nil-Fehler.
```demo
local held = {name = "Mia", leben = 100}
function held:treffer(n)  --» self ist automatisch da
    self.leben -= n
end
held:treffer(30)
held.treffer(held, 10)  --» Genau dasselbe
print(held.leben)
```
?? Was ist `self`?
+ Das Objekt vor dem Doppelpunkt
- Das Skript
- Der Spieler
= Darum kann eine Funktion für viele Objekte arbeiten.
!! Gib `konto = {stand = 50}` die Methode `einzahlen(n)`, zahle 25 ein und gib den Stand aus.
```start
local konto = {stand = 50}
```
```loesung
local konto = {stand = 50}
function konto:einzahlen(n)
    self.stand += n
end
konto:einzahlen(25)
print(konto.stand)
```
% code /:einzahlen\(/ | Benutze den Doppelpunkt
## Was ist eine Metatabelle?
Eine **Metatabelle** sagt, was eine Tabelle in besonderen Fällen tun soll. `setmetatable(t, mt)` verbindet beide. Der wichtigste Eintrag ist `__index`: Fehlt etwas in t, wird **dort** weitergesucht.
```demo
local vorgabe = {tempo = 16, sprung = 50}
local spieler = setmetatable({tempo = 30}, {__index = vorgabe})
print(spieler.tempo)  --» Eigener Wert
print(spieler.sprung)  --» Fehlt, also aus vorgabe
```
?? Wann wird `__index` benutzt?
+ Wenn ein Schlüssel in der Tabelle fehlt
- Immer
- Beim Löschen
= Vorhandene Werte gehen vor.
!! `local standard = {ton = true, sprache = "de"}`. Baue `meine` mit `ton = false`, das den Rest aus standard holt. Gib ton und sprache aus.
```start
local standard = {ton = true, sprache = "de"}
```
```loesung
local standard = {ton = true, sprache = "de"}
local meine = setmetatable({ton = false}, {__index = standard})
print(meine.ton, meine.sprache)
```
% code /setmetatable\(/ | Benutze setmetatable
## Eine Klasse bauen
Das übliche Muster: Eine Tabelle ist die Klasse, `Klasse.__index = Klasse`. `new` baut ein Objekt und verbindet es mit der Klasse. Die Methoden stehen nur **einmal** in der Klasse, jedes Objekt hat nur seine eigenen Werte.
```demo
local Gegner = {}
Gegner.__index = Gegner
function Gegner.new(name, leben)
    local self = setmetatable({}, Gegner)
    self.name = name
    self.leben = leben
    return self
end
function Gegner:treffer(n)
    self.leben = math.max(0, self.leben - n)
end
local a, b = Gegner.new("Ork", 50), Gegner.new("Drache", 500)
a:treffer(20)
print(a.leben, b.leben)
```
?? Wozu `Gegner.__index = Gegner`?
+ Damit Objekte die Methoden der Klasse finden
- Damit es schneller geht
- Um den Namen zu setzen
= Ohne diese Zeile wäre a:treffer nil.
!! Schreibe die Klasse `Muenze` mit `new(wert)` und der Methode `doppelt()`, die den Wert verdoppelt. Baue eine mit 5, verdopple zweimal und gib den Wert aus.
```loesung
local Muenze = {}
Muenze.__index = Muenze
function Muenze.new(wert)
    return setmetatable({wert = wert}, Muenze)
end
function Muenze:doppelt()
    self.wert *= 2
end
local m = Muenze.new(5)
m:doppelt()
m:doppelt()
print(m.wert)
```
% code /__index/ | Setze __index
% test Muenze.new(3).wert == 3 | new merkt sich den Wert
## Vererbung
Ein Kind sucht erst bei sich, dann bei der Elternklasse: `setmetatable(Boss, {__index = Gegner})`. In `Boss.new` baust du erst einen Gegner und machst ihn dann zum Boss.
```demo
local Gegner = {}
Gegner.__index = Gegner
function Gegner.new(leben)
    return setmetatable({leben = leben}, Gegner)
end
function Gegner:lebt() return self.leben > 0 end

local Boss = setmetatable({}, {__index = Gegner})  --» Erbt alles
Boss.__index = Boss
function Boss.new()
    local self = setmetatable(Gegner.new(500), Boss)
    self.phase = 1
    return self
end
local b = Boss.new()
print(b:lebt(), b.phase)  --» lebt kommt vom Gegner
```
?? Wo wird `b:lebt()` gefunden?
+ Nicht im Objekt, nicht in Boss, sondern in Gegner
- Im Objekt b
- In Boss
= Die Suche geht Schritt für Schritt nach oben.
!! Ergänze `Katze`, die von `Tier` erbt, mit eigener Methode `laut()`, die `Miau` liefert. Gib für `Katze.new("Mimi")` den Namen und den Laut aus.
```start
local Tier = {}
Tier.__index = Tier
function Tier.new(name)
    return setmetatable({name = name}, Tier)
end
function Tier:laut() return "..." end
```
```loesung
local Tier = {}
Tier.__index = Tier
function Tier.new(name)
    return setmetatable({name = name}, Tier)
end
function Tier:laut() return "..." end

local Katze = setmetatable({}, {__index = Tier})
Katze.__index = Katze
function Katze.new(name)
    return setmetatable(Tier.new(name), Katze)
end
function Katze:laut() return "Miau" end

local k = Katze.new("Mimi")
print(k.name, k:laut())
```
% test Tier.new("x"):laut() == "..." | Tiere bleiben, wie sie sind
## Rechnen mit Tabellen
Mit `__add`, `__sub`, `__eq`, `__lt` und `__tostring` bestimmst du, was `+`, `-`, `==`, `<` und `print` mit deinen Objekten machen. So ist auch Vector3 gebaut.
```demo
local Geld = {}
Geld.__index = Geld
Geld.__add = function(a, b) return Geld.new(a.cent + b.cent) end
Geld.__tostring = function(g) return string.format("%.2f Euro", g.cent / 100) end
function Geld.new(cent) return setmetatable({cent = cent}, Geld) end
print(tostring(Geld.new(120) + Geld.new(230)))
```
?? Welcher Eintrag bestimmt, was `print` anzeigt?
+ `__tostring`
- `__print`
- `__index`
= tostring wird von print aufgerufen.
!! Schreibe `Punkt.new(x, y)` mit `__add` und `__tostring`, das `(3, 5)` liefert. Gib `Punkt.new(1, 2) + Punkt.new(2, 3)` mit tostring aus.
```loesung
local Punkt = {}
Punkt.__index = Punkt
function Punkt.new(x, y) return setmetatable({x = x, y = y}, Punkt) end
Punkt.__add = function(a, b) return Punkt.new(a.x + b.x, a.y + b.y) end
Punkt.__tostring = function(p) return "(" .. p.x .. ", " .. p.y .. ")" end
print(tostring(Punkt.new(1, 2) + Punkt.new(2, 3)))
```
% code /__add/ | Benutze __add
% code /__tostring/ | Benutze __tostring
## __newindex: Schreiben abfangen
`__newindex` läuft, wenn jemand einen **neuen** Schlüssel setzt. Damit kannst du Tippfehler verbieten oder mitbekommen, wenn sich etwas ändert.
```demo
local streng = setmetatable({}, {
    __newindex = function(t, k, v)
        print("Neu:", k, v)
        rawset(t, k, v)  --» Wirklich setzen, ohne Umweg
    end,
})
streng.gold = 5
streng.gold = 9  --» Gibt es schon, keine Meldung
print(streng.gold)
```
?? Wozu `rawset`?
+ Es setzt den Wert, ohne __newindex noch einmal auszulösen
- Es löscht den Wert
- Es friert die Tabelle ein
= Sonst würde sich das endlos selbst aufrufen.
!! Baue `nurZahlen`: Beim Setzen eines neuen Wertes, der keine Zahl ist, gib `Nein: ` und den Schlüssel aus und setze nichts. Setze `a = 5` und `b = "x"`, gib dann a und b aus.
```loesung
local nurZahlen = setmetatable({}, {
    __newindex = function(t, k, v)
        if type(v) == "number" then
            rawset(t, k, v)
        else
            print("Nein: " .. k)
        end
    end,
})
nurZahlen.a = 5
nurZahlen.b = "x"
print(nurZahlen.a, nurZahlen.b)
```
% code /__newindex/ | Benutze __newindex
## Module
In Roblox legst du gemeinsamen Code in ein **ModuleScript**. Es liefert am Ende mit `return` eine Tabelle, und andere holen sie mit `require(modul)`. Hier in Klammer gibt es nur ein Skript, aber das Muster ist dasselbe: eine Tabelle voller Funktionen.
```demo
local Werkzeug = (function()  --» So sieht ein Modul innen aus
    local M = {}
    local function geheim(x) return x * 2 end  --» Von außen unsichtbar
    function M.doppelt(x) return geheim(x) end
    return M
end)()
print(Werkzeug.doppelt(21))
print(Werkzeug.geheim)
```
?? Was sieht ein anderes Skript von einem Modul?
+ Nur, was in der zurückgegebenen Tabelle steht
- Alles
- Nichts
= Der Rest bleibt privat.
!! Baue nach dem Muster das Modul `Shop` mit einer privaten Preisliste (Schwert 50, Bogen 80) und `Shop.preis(name)`, das den Preis oder 0 liefert. Gib den Preis von Bogen und Axt aus und darunter `Shop.preise`.
```loesung
local Shop = (function()
    local M = {}
    local preise = {Schwert = 50, Bogen = 80}
    function M.preis(name)
        return preise[name] or 0
    end
    return M
end)()
print(Shop.preis("Bogen"), Shop.preis("Axt"))
print(Shop.preise)
```
% test Shop.preis("Schwert") == 50 | Das Schwert kostet 50
### Pokemon-Kampf
Zwei Monster, eine Klasse, ein Kampf.
!! Schreibe die Klasse `Monster` mit `new(name, leben, kraft)`, `angriff(ziel)` und `lebt()`. Lass `Glut` (45, 12) und `Tropfen` (60, 9) abwechselnd angreifen, Glut beginnt. Gib nach jedem Angriff `Glut trifft Tropfen: 48` aus (Leben nie unter 0) und am Ende `Sieger: ...`.
```loesung
local Monster = {}
Monster.__index = Monster
function Monster.new(name, leben, kraft)
    return setmetatable({name = name, leben = leben, kraft = kraft}, Monster)
end
function Monster:lebt()
    return self.leben > 0
end
function Monster:angriff(ziel)
    ziel.leben = math.max(0, ziel.leben - self.kraft)
    print(self.name .. " trifft " .. ziel.name .. ": " .. ziel.leben)
end
local a, b = Monster.new("Glut", 45, 12), Monster.new("Tropfen", 60, 9)
while true do
    a:angriff(b)
    if not b:lebt() then
        break
    end
    a, b = b, a
end
print("Sieger: " .. a.name)
```
~ Baue die Klasse mit `__index`
~ In der Schleife greift a an, dann tauschen a und b
~ Lebt das Ziel nicht mehr, ist Schluss
* `a, b = b, a` wechselt den Angreifer.
% code /setmetatable/ | Benutze eine Klasse

# Sicher programmieren
Fehler abfangen, Typen angeben, sauber aufräumen.
## pcall
`pcall(f, ...)` führt f **geschützt** aus. Geht etwas schief, stoppt das Skript nicht, sondern du bekommst `false` und die Meldung. Ohne Fehler kommt `true` und das Ergebnis. Bei allem, was über das Internet läuft (Speichern!), ist es Pflicht.
```demo
local ok, ergebnis = pcall(function()
    return 10 + 5
end)
print(ok, ergebnis)
local ok2 = pcall(function()
    local x = nil
    return x.Name  --» Das geht schief
end)
print(ok2)
```
?? Was ist der erste Wert von pcall?
+ Ob es geklappt hat
- Das Ergebnis
- Die Fehlermeldung
= Danach kommt Ergebnis oder Meldung.
!! Schreibe `sicher(f)`, die das Ergebnis von f liefert oder `"Fehler"`. Teste mit `function() return 7 end` und `function() error("x") end`.
```loesung
local function sicher(f)
    local ok, wert = pcall(f)
    if ok then
        return wert
    end
    return "Fehler"
end
print(sicher(function() return 7 end))
print(sicher(function() error("x") end))
```
% code /pcall\(/ | Benutze pcall
## Nochmal versuchen
Speichern kann mal kurz nicht klappen. Profis versuchen es dann **noch einmal**, mit einer Pause dazwischen, aber nicht endlos.
```demo
local aufrufe = 0
local function wacklig()  --» Klappt erst beim dritten Mal
    aufrufe += 1
    if aufrufe < 3 then error("Netz weg") end
    return "gespeichert"
end
for versuch = 1, 5 do
    local ok, wert = pcall(wacklig)
    if ok then
        print(versuch, wert)
        break
    end
    task.wait(0.05)
end
```
?? Warum nur begrenzt oft?
+ Sonst hängt das Skript fest, wenn es nie klappt
- Weil pcall nur 5-mal geht
- Um Fehler zu zählen
= Danach meldet man den Fehler.
!! Schreibe `versuche(f, max)`: liefert das Ergebnis, sobald es klappt, oder nil nach max Versuchen. Teste mit einer Funktion, die beim 2. Mal 42 liefert (max 3), und mit einer, die immer einen Fehler hat (max 2).
```loesung
local function versuche(f, max)
    for i = 1, max do
        local ok, wert = pcall(f)
        if ok then
            return wert
        end
        task.wait(0.02)
    end
    return nil
end
local n = 0
print(versuche(function()
    n += 1
    if n < 2 then error("nochmal") end
    return 42
end, 3))
print(versuche(function() error("nie") end, 2))
```
% code /pcall\(/ | Benutze pcall
## assert und error
`assert(wert, "Meldung")` stoppt mit deiner Meldung, wenn wert falsch oder nil ist. Damit prüfst du am Anfang einer Funktion, ob du bekommen hast, was du brauchst.
```demo
local function gib(menge)
    assert(type(menge) == "number", "menge muss eine Zahl sein")
    assert(menge > 0, "menge muss größer als 0 sein")
    return menge
end
print(gib(5))
local ok, meldung = pcall(gib, -1)
print(ok, meldung:match("menge.*"))  --» Unsere eigene Meldung
```
?? Was tut assert, wenn die Bedingung stimmt?
+ Nichts, es geht weiter
- Es gibt true aus
- Es stoppt
= Nur im Fehlerfall meldet es sich.
!! Schreibe `setzeLevel(n)`, die mit assert verlangt, dass n von 1 bis 100 geht. Gib mit pcall aus, ob `setzeLevel(50)` und ob `setzeLevel(999)` klappt (nur den ersten Wert).
```loesung
local function setzeLevel(n)
    assert(n >= 1 and n <= 100, "Level muss von 1 bis 100 gehen")
    return n
end
print((pcall(setzeLevel, 50)))
print((pcall(setzeLevel, 999)))
```
% code /assert\(/ | Benutze assert
## Typen angeben
Luau erlaubt **Typangaben**: `local gold: number = 5`. Studio zeigt dir dann schon beim Tippen, wenn etwas nicht passt. Beim Ausführen ändert sich nichts. Ganz oben schaltet `--!strict` die strenge Prüfung ein.
```demo
--!strict
local function heile(leben: number, menge: number): number
    return math.min(100, leben + menge)
end
local name: string = "Mia"
local ziel: string? = nil  --» ? heißt: darf auch nil sein
print(name, heile(90, 30), ziel)
```
?? Was bedeutet `number?`?
+ Eine Zahl oder nil
- Vielleicht eine Zahl oder Text
- Eine unbekannte Zahl
= Das Fragezeichen erlaubt „nichts“.
!! Schreibe mit Typangaben `preis(name: string, menge: number): number`: Äpfel kosten 2, alles andere 5, mal Menge. Gib `preis("Apfel", 4)` und `preis("Brot", 2)` aus.
```loesung
local function preis(name: string, menge: number): number
    if name == "Apfel" then
        return 2 * menge
    end
    return 5 * menge
end
print(preis("Apfel", 4))
print(preis("Brot", 2))
```
% code /:\s*number\s*\)\s*:\s*number/ | Gib alle Typen an
## Eigene Typen
Mit `type Name = {...}` beschreibst du, wie eine Tabelle aussieht. Dann weiß Studio, welche Felder es gibt, und schlägt sie beim Tippen vor.
```demo
type Item = {
    name: string,
    preis: number,
    selten: boolean?,  --» Darf fehlen
}
local schwert: Item = {name = "Schwert", preis = 50}
local items: {Item} = {schwert}  --» Liste von Items
print(items[1].name, items[1].selten)
```
?? Was bedeutet `{number}` als Typ?
+ Eine Liste von Zahlen
- Eine Zahl in Klammern
- Eine leere Tabelle
= Mit Namen schreibt man {[string]: number}.
!! Lege `type Spieler = {name: string, xp: number}` an und schreibe `bester(liste: {Spieler}): string`, die den Namen mit den meisten xp liefert. Teste mit Mia 50, Ben 80, Cem 20.
```loesung
type Spieler = {name: string, xp: number}
local function bester(liste: {Spieler}): string
    local b = liste[1]
    for _, s in liste do
        if s.xp > b.xp then
            b = s
        end
    end
    return b.name
end
print(bester({{name = "Mia", xp = 50}, {name = "Ben", xp = 80}, {name = "Cem", xp = 20}}))
```
% code /type\s+Spieler\s*=/ | Lege den Typ Spieler an
## Eingaben nie vertrauen
Alles, was ein Spieler schickt, kann gefälscht sein: Cheater rufen deine RemoteEvents mit Unsinn auf. Der **Server** prüft darum immer: richtiger Typ, erlaubter Wert, genug Geld? `x ~= x` ist nur bei `nan` wahr und fängt diesen Trick ab.
```demo
local function gueltig(menge)
    if type(menge) ~= "number" then return false end
    if menge ~= menge then return false end  --» nan
    if menge % 1 ~= 0 then return false end  --» Keine Kommazahlen
    return menge >= 1 and menge <= 99
end
print(gueltig(5), gueltig("5"), gueltig(-1), gueltig(0 / 0), gueltig(1.5))
```
?? Wer entscheidet, ob ein Kauf klappt?
+ Der Server
- Das Gerät des Spielers
- Beide zusammen
= Auf dem Gerät des Spielers kann alles verändert sein.
!! Schreibe `kaufe(gold, menge)`: Stückpreis 10. Bei ungültiger Menge (keine ganze Zahl ab 1) `nil`, bei zu wenig Gold auch `nil`, sonst das neue Gold. Gib es für (100, 3), (100, -5), (20, 3) und (100, "2") aus.
```loesung
local function kaufe(gold, menge)
    if type(menge) ~= "number" or menge ~= menge then return nil end
    if menge < 1 or menge % 1 ~= 0 then return nil end
    if menge * 10 > gold then return nil end
    return gold - menge * 10
end
print(kaufe(100, 3))
print(kaufe(100, -5))
print(kaufe(20, 3))
print(kaufe(100, "2"))
```
% test kaufe(100, 1.5) == nil and kaufe(100, 0 / 0) == nil | Kommazahlen und nan werden abgelehnt
## Aufräumen
Verbindungen, Teile und Fäden, die man vergisst, bremsen das Spiel. Profis sammeln sie in einer Liste und räumen alles auf einmal auf. Die bekannten Bibliotheken dafür heißen Maid, Janitor oder Trove.
```demo
local Putz = {}
Putz.__index = Putz
function Putz.new() return setmetatable({liste = {}}, Putz) end
function Putz:merke(f) table.insert(self.liste, f) end
function Putz:los()
    for _, f in self.liste do f() end
    table.clear(self.liste)
end
local p = Putz.new()
p:merke(function() print("Licht aus") end)
p:merke(function() print("Tür zu") end)
p:los()
p:los()  --» Nichts mehr übrig
```
?? Warum räumt man auf?
+ Vergessene Verbindungen machen das Spiel immer langsamer
- Damit der Code schöner aussieht
- Roblox verlangt es
= Das nennt man ein Speicherleck.
!! Baue ein BindableEvent und verbinde es 3-mal, jede Verbindung zählt `n` hoch. Sammle die Verbindungen in einer Liste. Feuere einmal, trenne alle, feuere noch einmal und gib n aus.
```loesung
local e = Instance.new("BindableEvent")
local n, liste = 0, {}
for i = 1, 3 do
    table.insert(liste, e.Event:Connect(function() n += 1 end))
end
e:Fire()
task.wait()
for _, v in liste do
    v:Disconnect()
end
e:Fire()
task.wait()
print(n)
```
% code /:Disconnect\(\)/ | Trenne alle Verbindungen

# Daten und Speichern
Spielstände, die auch morgen noch da sind.
## Standard-Spielstand
Neue Spieler brauchen Startwerte, alte Spielstände haben vielleicht Felder, die später dazukamen, noch nicht. Darum **ergänzt** man beim Laden alles, was fehlt.
```demo
local vorlage = {gold = 100, level = 1, tasche = {}}
local function ergaenze(daten)
    for k, v in vorlage do
        if daten[k] == nil then
            daten[k] = if type(v) == "table" then table.clone(v) else v
        end
    end
    return daten
end
local alt = ergaenze({gold = 7})  --» Alter Stand ohne Level
print(alt.gold, alt.level, #alt.tasche)
```
?? Warum wird die Tasche geklont?
+ Sonst teilen sich alle Spieler dieselbe Tasche
- Damit sie leer ist
- Weil Tabellen nicht gehen
= Tabellen werden nur verwiesen, nicht kopiert.
!! `local vorlage = {xp = 0, skin = "Blau", haustiere = 1}`. Ergänze `{skin = "Gold"}` und gib xp, skin und haustiere aus.
```start
local vorlage = {xp = 0, skin = "Blau", haustiere = 1}
```
```loesung
local vorlage = {xp = 0, skin = "Blau", haustiere = 1}
local daten = {skin = "Gold"}
for k, v in vorlage do
    if daten[k] == nil then
        daten[k] = v
    end
end
print(daten.xp, daten.skin, daten.haustiere)
```
% code /==\s*nil|or\b/ | Ergänze nur, was fehlt
## DataStore
Der `DataStoreService` speichert dauerhaft. `store:SetAsync(schlüssel, wert)` schreibt, `store:GetAsync(schlüssel)` liest. Als Schlüssel nimmt man die `UserId`, denn Namen können sich ändern. Beides gehört in `pcall`.
```demo
local DSS = game:GetService("DataStoreService")
local store = DSS:GetDataStore("TheorieDemo")
local ok = pcall(function()
    store:SetAsync("spieler_1", {gold = 75})
end)
print(ok)
local daten = store:GetAsync("spieler_1")
print(daten.gold)
print(store:GetAsync("spieler_unbekannt"))
```
?? Welcher Schlüssel ist am besten?
+ Die UserId des Spielers
- Der Name des Spielers
- Die Uhrzeit
= Die UserId bleibt für immer gleich.
!! Speichere im Store `TheorieAufgabe` unter `s1` die Zahl 250, lies sie wieder und gib sie plus 50 aus. Schreiben im pcall.
```loesung
local store = game:GetService("DataStoreService"):GetDataStore("TheorieAufgabe")
pcall(function()
    store:SetAsync("s1", 250)
end)
print(store:GetAsync("s1") + 50)
```
% code /SetAsync\(/ | Benutze SetAsync
% code /pcall\(/ | Schreibe im pcall
## JSON
`HttpService:JSONEncode(t)` macht aus einer Tabelle einen Text, `JSONDecode` geht zurück. So siehst du, wie groß deine Daten sind, oder schickst sie an andere Programme. Vector3 und Teile gehen nicht hinein, du musst sie zerlegen.
```demo
local Http = game:GetService("HttpService")
local text = Http:JSONEncode({1, 2, "drei"})
print(text)
local t = Http:JSONDecode('{"name": "Mia", "gold": 5}')
print(t.name, t.gold)
```
?? Wie speicherst du einen Vector3?
+ Als `{v.X, v.Y, v.Z}`
- Direkt als Vector3
- Gar nicht
= Beim Laden baust du ihn mit Vector3.new wieder zusammen.
!! Verwandle den Ort `Vector3.new(4, 0, -7)` in JSON als Liste von drei Zahlen, gib den Text aus, lies ihn wieder ein und gib den neuen Vector3 aus.
```loesung
local Http = game:GetService("HttpService")
local v = Vector3.new(4, 0, -7)
local text = Http:JSONEncode({v.X, v.Y, v.Z})
print(text)
local t = Http:JSONDecode(text)
print(Vector3.new(t[1], t[2], t[3]))
```
% code /JSONEncode\(/ | Benutze JSONEncode
% code /JSONDecode\(/ | Benutze JSONDecode
## Zeit und tägliche Belohnung
`os.time()` ist die Zahl der Sekunden seit 1970, auf der ganzen Welt gleich. Speicherst du sie, weißt du beim nächsten Mal, wie lange jemand weg war. `os.date("*t", zeit)` zerlegt sie in Jahr, Monat, Tag.
```demo
local TAG = 24 * 60 * 60
local function belohnung(letzte, jetzt)
    local tage = (jetzt - letzte) // TAG  --» Ganze Tage dazwischen
    if tage == 0 then return "Komm morgen wieder" end
    if tage == 1 then return "Serie geht weiter" end
    return "Serie verloren"
end
print(belohnung(0, 3600))
print(belohnung(0, TAG + 5))
print(belohnung(0, TAG * 3))
```
?? Warum os.time und nicht os.clock zum Speichern?
+ os.clock zählt nur, seit das Programm läuft
- os.time ist genauer
- os.clock gibt es nicht
= os.time bedeutet auf jedem Server dasselbe.
!! Schreibe `offline(letzte, jetzt)`: Pro ganze Minute gibt es 2 Gold, höchstens 100. Gib es für 0 bis 600, 0 bis 59 und 0 bis 99999 Sekunden aus.
```loesung
local function offline(letzte, jetzt)
    local minuten = (jetzt - letzte) // 60
    return math.min(100, minuten * 2)
end
print(offline(0, 600))
print(offline(0, 59))
print(offline(0, 99999))
```
% test offline(1000, 1120) == 4 | Zwei Minuten sind 4 Gold

# Abläufe steuern
Coroutinen, Warteschlangen und Zustände.
## Coroutinen
Eine **Coroutine** ist eine Funktion, die mitten drin pausieren kann. `coroutine.yield()` hält an, `coroutine.resume(co)` macht an derselben Stelle weiter. Genau so funktioniert `task.wait` im Inneren.
```demo
local co = coroutine.create(function()
    print("Teil 1")
    coroutine.yield()  --» Pause
    print("Teil 2")
end)
coroutine.resume(co)
print("Dazwischen")
coroutine.resume(co)
print(coroutine.status(co))
```
?? Was macht `coroutine.yield()`?
+ Es pausiert die Funktion, bis resume kommt
- Es beendet sie
- Es wartet eine Sekunde
= Alle Variablen bleiben erhalten.
!! Baue eine Coroutine, die nacheinander `Eins`, `Zwei`, `Drei` ausgibt und dazwischen pausiert. Gib nach jedem resume `...` aus.
```loesung
local co = coroutine.create(function()
    print("Eins")
    coroutine.yield()
    print("Zwei")
    coroutine.yield()
    print("Drei")
end)
for i = 1, 3 do
    coroutine.resume(co)
    print("...")
end
```
% code /coroutine\.yield\(/ | Benutze yield
## coroutine.wrap
`coroutine.wrap(f)` macht aus einer Funktion eine, die bei jedem Aufruf bis zum nächsten yield läuft und dessen Wert liefert. So baut man **Generatoren**, die man in einer for-Schleife benutzen kann.
```demo
local function gerade(max)
    return coroutine.wrap(function()
        for i = 2, max, 2 do
            coroutine.yield(i)  --» Einen Wert liefern
        end
    end)
end
for x in gerade(8) do
    print(x)
end
```
?? Wann endet die for-Schleife über so einen Generator?
+ Wenn er nil liefert, also fertig ist
- Nach 10 Werten
- Nie
= Am Ende der Funktion kommt nichts mehr.
!! Schreibe `fib(max)`, das alle Fibonacci-Zahlen bis max liefert (1, 1, 2, 3, 5, ...). Gib sie bis 30 mit Komma in einer Zeile aus.
```loesung
local function fib(max)
    return coroutine.wrap(function()
        local a, b = 1, 1
        while a <= max do
            coroutine.yield(a)
            a, b = b, a + b
        end
    end)
end
local t = {}
for x in fib(30) do
    table.insert(t, x)
end
print(table.concat(t, ","))
```
% code /coroutine\.wrap\(/ | Benutze wrap
## Zustände
Ein Gegner **patrouilliert**, **verfolgt** oder **greift an**, aber nie zwei Dinge gleichzeitig. Das nennt man Zustandsautomat: Eine Variable merkt sich den Zustand, und für jeden steht fest, wann er wechselt. Das hält auch große Gegner-KI übersichtlich.
```demo
local zustand = "Patrouille"
local function denke(abstand)
    if zustand == "Patrouille" and abstand < 30 then
        zustand = "Verfolgen"
    elseif zustand == "Verfolgen" then
        if abstand < 5 then zustand = "Angriff"
        elseif abstand > 50 then zustand = "Patrouille" end
    elseif zustand == "Angriff" and abstand > 5 then
        zustand = "Verfolgen"
    end
    return zustand
end
for _, d in {80, 20, 3, 10, 60} do print(d, denke(d)) end
```
?? Warum Zustände statt vieler einzelner ifs?
+ Man sieht genau, was gerade passiert und was als Nächstes kommen kann
- Es ist weniger Code
- Es ist schneller
= Und zwei Verhalten kommen sich nicht in die Quere.
!! Eine Tür: `zu` wird bei `"drücken"` zu `offen`, `offen` bei `"drücken"` zu `zu`. Bei `"abschließen"` wird `zu` zu `gesperrt`, bei `"aufschließen"` `gesperrt` zu `zu`. Alles andere ändert nichts. Gib den Zustand nach jedem von: drücken, abschließen, drücken, abschließen, drücken, aufschließen.
```loesung
local regeln = {
    zu = {["drücken"] = "offen", ["abschließen"] = "gesperrt"},
    offen = {["drücken"] = "zu"},
    gesperrt = {["aufschließen"] = "zu"},
}
local z = "zu"
for _, was in {"drücken", "abschließen", "drücken", "abschließen", "drücken", "aufschließen"} do
    z = regeln[z][was] or z
    print(z)
end
```
## Warteschlange
Kommen viele Aufträge auf einmal (Käufe, Meldungen), arbeitet man sie **der Reihe nach** ab. Hinten anstellen mit `table.insert`, vorne holen mit `table.remove(t, 1)`.
```demo
local schlange, laeuft = {}, false
local function melde(text)
    table.insert(schlange, text)
    if laeuft then return end  --» Es arbeitet schon jemand
    laeuft = true
    while #schlange > 0 do
        print("Zeige:", table.remove(schlange, 1))
        task.wait(0.1)
    end
    laeuft = false
end
task.spawn(melde, "Level 2!")
task.spawn(melde, "Neues Schwert")
task.wait(0.3)
print("Fertig")
```
?? Wozu die Variable `laeuft`?
+ Damit nur einer die Schlange abarbeitet
- Um die Zeit zu messen
- Sie ist unnötig
= Sonst würden zwei Meldungen gleichzeitig erscheinen.
!! Arbeite `auftraege = {"Holz", "Stein", "Eisen"}` ab: Nimm immer den ersten heraus, gib `Baue Holz` und danach `noch 2` aus, bis die Schlange leer ist.
```start
local auftraege = {"Holz", "Stein", "Eisen"}
```
```loesung
local auftraege = {"Holz", "Stein", "Eisen"}
while #auftraege > 0 do
    local a = table.remove(auftraege, 1)
    print("Baue " .. a)
    print("noch " .. #auftraege)
end
```
% code /table\.remove\(\s*auftraege\s*,\s*1\s*\)/ | Nimm immer den ersten
## Wegsuche im Raster
Gegner finden den Weg mit einer **Breitensuche**: Vom Start aus breitet sich eine Welle aus, Feld für Feld, bis sie das Ziel erreicht. Roblox hat dafür den PathfindingService, aber im Inneren passiert etwas Ähnliches.
```demo
local karte = {"S.#", ".##", "..Z"}
local weit, schlange = {["1,1"] = 0}, {{1, 1}}
while #schlange > 0 do
    local y, x = table.unpack(table.remove(schlange, 1))
    if karte[y]:sub(x, x) == "Z" then
        print("Schritte:", weit[y .. "," .. x])
        break
    end
    for _, d in {{1, 0}, {-1, 0}, {0, 1}, {0, -1}} do
        local ny, nx = y + d[1], x + d[2]
        local f = karte[ny] and karte[ny]:sub(nx, nx) or ""
        local k = ny .. "," .. nx
        if f ~= "" and f ~= "#" and nx > 0 and not weit[k] then  --» Frei und neu
            weit[k] = weit[y .. "," .. x] + 1
            table.insert(schlange, {ny, nx})
        end
    end
end
```
?? Warum findet die Breitensuche den **kürzesten** Weg?
+ Sie erreicht alle Felder mit Abstand 1, dann 2, dann 3
- Sie rät gut
- Sie geht immer geradeaus
= Der erste Treffer ist damit der kürzeste.
!! `netz` zeigt, welche Räume verbunden sind. Finde die wenigsten Schritte von `A` nach `F` und gib die Zahl aus.
```start
local netz = {
    A = {"B", "C"}, B = {"A", "D"}, C = {"A", "E"},
    D = {"B", "F"}, E = {"C"}, F = {"D"},
}
```
```loesung
local netz = {
    A = {"B", "C"}, B = {"A", "D"}, C = {"A", "E"},
    D = {"B", "F"}, E = {"C"}, F = {"D"},
}
local weit, schlange = {A = 0}, {"A"}
while #schlange > 0 do
    local raum = table.remove(schlange, 1)
    for _, n in netz[raum] do
        if not weit[n] then
            weit[n] = weit[raum] + 1
            table.insert(schlange, n)
        end
    end
end
print(weit.F)
```
% code /table\.remove\(/ | Benutze eine Warteschlange
### Wellen-Planer
Plane Gegnerwellen wie in einem Tower-Defense.
!! Schreibe `welle(n)`: liefert eine Tabelle mit `Zombie` = 3 + 2 mal n, `Läufer` = n durch 2 abgerundet, und in jeder 5. Welle `Boss` = n durch 5. Schreibe `text(n)`, das `Welle 5: 13 Zombie, 2 Läufer, 1 Boss` liefert und alles mit Anzahl 0 weglässt. Gib die Wellen 1, 4, 5 und 10 aus.
```loesung
local function welle(n)
    return {
        Zombie = 3 + 2 * n,
        ["Läufer"] = n // 2,
        Boss = if n % 5 == 0 then n // 5 else 0,
    }
end
local function text(n)
    local w, teile = welle(n), {}
    for _, art in {"Zombie", "Läufer", "Boss"} do
        if w[art] > 0 then
            table.insert(teile, w[art] .. " " .. art)
        end
    end
    return "Welle " .. n .. ": " .. table.concat(teile, ", ")
end
for _, n in {1, 4, 5, 10} do
    print(text(n))
end
```
~ Rechne die drei Zahlen aus
~ Geh die Arten in fester Reihenfolge durch
~ Sammle die Teile und verbinde sie mit `table.concat`
* Über ein Wörterbuch zu laufen hätte keine feste Reihenfolge.
% test welle(15).Boss == 3 and welle(3).Boss == 0 | Bosse kommen nur jede fünfte Welle
