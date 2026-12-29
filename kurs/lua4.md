# Luau für Profis
Die Technik hinter großen Spielen. Ab hier denkst du wie jemand, der das beruflich macht.
## Klassen aus Tabellen
Luau hat keine Klassen, aber einen Trick: die **Metatabelle**. Findet Luau einen Eintrag nicht, schaut es dort unter `__index` nach. So teilen sich alle Hunde dieselben Funktionen, und jeder hat seine eigenen Werte.

Der Doppelpunkt ist eine Abkürzung: `hund:belle()` heißt `hund.belle(hund)`. In der Funktion heißt das Objekt dann `self`.
```demo
local Hund = {}
Hund.__index = Hund  --» Was im Objekt fehlt, steht in Hund

function Hund.new(name)  --» Baut ein neues Objekt
    local self = setmetatable({}, Hund)  --» Leere Tabelle, verbunden mit Hund
    self.name = name
    self.hunger = 0
    return self
end

function Hund:laufe(km)  --» Doppelpunkt: self ist der Hund, der läuft
    self.hunger += km * 2
    print(`{self.name} läuft {km} km, Hunger {self.hunger}`)
end

local rex, bella = Hund.new("Rex"), Hund.new("Bella")
rex:laufe(3)
bella:laufe(1)
rex:laufe(2)  --» Rex hat seinen eigenen Hunger
```
?? Was bedeutet `rex:laufe(3)` ausgeschrieben?
+ rex.laufe(rex, 3)
- rex.laufe(3)
- laufe(rex.name, 3)
= Der Doppelpunkt schiebt das Objekt als ersten Wert hinein.
!! Baue die Klasse `Konto` mit `Konto.new(besitzer)`, `konto:einzahlen(n)`, `konto:abheben(n)` (gibt `false` zurück, wenn zu wenig da ist) und dem Wert `stand`.
```start
local Konto = {}
Konto.__index = Konto


local a = Konto.new("Mina")
a:einzahlen(100)
print(a:abheben(30), a.stand)
print(a:abheben(500), a.stand)
```
```loesung
local Konto = {}
Konto.__index = Konto

function Konto.new(besitzer)
    local self = setmetatable({}, Konto)
    self.besitzer = besitzer
    self.stand = 0
    return self
end

function Konto:einzahlen(n)
    self.stand += n
end

function Konto:abheben(n)
    if n > self.stand then
        return false
    end
    self.stand -= n
    return true
end

local a = Konto.new("Mina")
a:einzahlen(100)
print(a:abheben(30), a.stand)
print(a:abheben(500), a.stand)
```
* `new` hat einen Punkt, die anderen einen Doppelpunkt.
% test (function() local x, y = Konto.new("A"), Konto.new("B") x:einzahlen(10) return x.stand == 10 and y.stand == 0 end)() | Jedes Konto hat seinen eigenen Stand
% code /setmetatable/ | Nutze `setmetatable`
## Vererbung
Ein Drache ist ein Gegner, der zusätzlich Feuer spuckt. Er soll alles können, was Gegner können, ohne dass du es abschreibst. Dafür bekommt die Klasse `Drache` selbst eine Metatabelle, die auf `Gegner` zeigt.
```demo
local Gegner = {}
Gegner.__index = Gegner
function Gegner.new(name, leben)
    return setmetatable({name = name, leben = leben}, Gegner)
end
function Gegner:treffer(n)
    self.leben = math.max(self.leben - n, 0)
    print(`{self.name}: {self.leben} Leben`)
end

local Drache = setmetatable({}, {__index = Gegner})  --» Was Drache fehlt, kann Gegner
Drache.__index = Drache
function Drache.new(name)
    local self = Gegner.new(name, 300)  --» Erst ein normaler Gegner ...
    return setmetatable(self, Drache)  --» ... dann wird er zum Drachen
end
function Drache:feuer()
    print(self.name .. " spuckt Feuer!")
end

local smo = Drache.new("Smo")
smo:feuer()
smo:treffer(80)  --» Von Gegner geerbt
```
?? Wo findet Luau `smo:treffer`?
+ Erst in smo, dann in Drache, dann in Gegner
- Nur in smo
- In workspace
= Es geht die Kette entlang, bis es etwas findet.
!! Baue `Panzer` als Kind von `Gegner`: Er hat 200 Leben und `ruestung = 15`. Seine eigene Version von `treffer` zieht die Rüstung vom Schaden ab (mindestens 1 Schaden) und ruft dann die von `Gegner` auf.
```start
local Gegner = {}
Gegner.__index = Gegner
function Gegner.new(name, leben)
    return setmetatable({name = name, leben = leben}, Gegner)
end
function Gegner:treffer(n)
    self.leben = math.max(self.leben - n, 0)
    print(`{self.name}: {self.leben} Leben`)
end


Gegner.new("Zombie", 50):treffer(20)
local p = Panzer.new("Koloss")
p:treffer(40)
p:treffer(5)
```
```loesung
local Gegner = {}
Gegner.__index = Gegner
function Gegner.new(name, leben)
    return setmetatable({name = name, leben = leben}, Gegner)
end
function Gegner:treffer(n)
    self.leben = math.max(self.leben - n, 0)
    print(`{self.name}: {self.leben} Leben`)
end

local Panzer = setmetatable({}, {__index = Gegner})
Panzer.__index = Panzer
function Panzer.new(name)
    local self = Gegner.new(name, 200)
    self.ruestung = 15
    return setmetatable(self, Panzer)
end
function Panzer:treffer(n)
    Gegner.treffer(self, math.max(n - self.ruestung, 1))
end

Gegner.new("Zombie", 50):treffer(20)
local p = Panzer.new("Koloss")
p:treffer(40)
p:treffer(5)
```
* Die alte Version aufrufen geht nur mit Punkt: `Gegner.treffer(self, schaden)`.
% test p.leben == 174 | 25 und 1 Schaden gehen durch
% code /Gegner\.treffer\s*\(\s*self/ | Die Version von `Gegner` wird mitbenutzt
## Typen
Schreibst du dazu, was hineingehört, findet Studio Fehler, **bevor** du das Spiel startest. `name: string` heißt: Hier kommt Text. Ein `?` heißt: Darf auch `nil` sein. Mit `type` gibst du einer Form einen eigenen Namen. Beim Laufen ändern Typen nichts, sie sind ein Netz für dich.
```demo
--!strict  --» Ganz oben: strenge Prüfung an
type Waffe = {
    name: string,
    schaden: number,
    zauber: string?,  --» Darf fehlen
}

local function beschreibe(w: Waffe): string  --» Bekommt eine Waffe, gibt Text zurück
    local text = `{w.name} ({w.schaden})`
    if w.zauber then text ..= " mit " .. w.zauber end
    return text
end

local tasche: {Waffe} = {  --» Eine Liste aus Waffen
    {name = "Dolch", schaden = 8},
    {name = "Stab", schaden = 14, zauber = "Eis"},
}
for _, w in tasche do print(beschreibe(w)) end
```
?? Was bedeutet `ziel: Player?`
+ Ein Player oder nil
- Eine Frage an den Spieler
- Zwei Spieler
= Das Fragezeichen erlaubt, dass nichts da ist. Studio erinnert dich dann ans Prüfen.
!! Gib der Funktion Typen: Sie bekommt eine Liste von `Punktestand` (Name und Punkte) und eine Mindestzahl und gibt eine Liste von Namen (`{string}`) zurück. Lege den Typ `Punktestand` an.
```start
--!strict

local function bestanden(liste, minimum)
    local namen = {}
    for _, p in liste do
        if p.punkte >= minimum then table.insert(namen, p.name) end
    end
    return namen
end

print(table.concat(bestanden({{name = "Mina", punkte = 80}, {name = "Leo", punkte = 35}, {name = "Zoe", punkte = 50}}, 50), ", "))
```
```loesung
--!strict
type Punktestand = {
    name: string,
    punkte: number,
}

local function bestanden(liste: {Punktestand}, minimum: number): {string}
    local namen: {string} = {}
    for _, p in liste do
        if p.punkte >= minimum then table.insert(namen, p.name) end
    end
    return namen
end

print(table.concat(bestanden({{name = "Mina", punkte = 80}, {name = "Leo", punkte = 35}, {name = "Zoe", punkte = 50}}, 50), ", "))
```
* So sieht der Kopf aus: `(liste: {Punktestand}, minimum: number): {string}`
% code /type\s+Punktestand\s*=/ | Der Typ `Punktestand` ist angelegt
% code /minimum\s*:\s*number/ | `minimum` ist eine Zahl
% code /\)\s*:\s*\{\s*string\s*\}/ | Die Rückgabe ist eine Liste aus Text
## Fehler abfangen
`error("Text")` bricht ab, `assert(bedingung, "Text")` bricht ab, wenn etwas nicht stimmt. `pcall(funktion)` probiert etwas aus, **ohne** dass dein Spiel stirbt: Es gibt `true` und das Ergebnis zurück, oder `false` und die Meldung. Immer nötig bei allem, was übers Netz geht.
```demo
local function teile(a, b)
    assert(b ~= 0, "Durch null geht nicht")  --» Bricht ab, wenn b null ist
    return a / b
end

local ok, ergebnis = pcall(teile, 10, 2)  --» Funktion und ihre Werte
print(ok, ergebnis)

local ok2, meldung = pcall(function()
    return teile(1, 0)
end)
print(ok2, meldung:match("Durch.*"))  --» Die Meldung enthält auch die Zeile
print("Es geht trotzdem weiter")
```
?? Was gibt `pcall` als **ersten** Wert zurück?
+ true oder false: Hat es geklappt?
- Das Ergebnis
- Die Fehlermeldung
= Danach kommt das Ergebnis oder die Meldung.
!! Schreibe `versuche(funktion, anzahl)`: Sie probiert die Funktion bis zu `anzahl` mal. Klappt es, gibt sie `true` und das Ergebnis zurück. Sonst `false`. Bei jedem Fehlschlag steht `Versuch 1 ging schief` in der Ausgabe.
```start
local function versuche(funktion, anzahl)

end

local zaehler = 0
local function wackelig()
    zaehler += 1
    if zaehler < 3 then error("Netz weg") end
    return "Daten"
end
print(versuche(wackelig, 5))
print(versuche(function() error("immer kaputt") end, 2))
```
```loesung
local function versuche(funktion, anzahl)
    for i = 1, anzahl do
        local ok, ergebnis = pcall(funktion)
        if ok then
            return true, ergebnis
        end
        print(`Versuch {i} ging schief`)
    end
    return false
end

local zaehler = 0
local function wackelig()
    zaehler += 1
    if zaehler < 3 then error("Netz weg") end
    return "Daten"
end
print(versuche(wackelig, 5))
print(versuche(function() error("immer kaputt") end, 2))
```
* Eine `for`-Schleife, darin `pcall`. Bei Erfolg sofort `return`.
% test (function() local ok, x = versuche(function() return 7 end, 1) return ok and x == 7 end)() | Klappt es sofort, kommt das Ergebnis
## Pausieren und weitermachen
Eine **Coroutine** ist eine Funktion, die mittendrin anhalten kann. `coroutine.yield(wert)` pausiert und gibt etwas heraus, `coroutine.resume(co)` macht genau dort weiter. So funktionieren auch `task.wait` und `:Wait()`. Mit `coroutine.wrap` bekommst du eine Funktion, die bei jedem Aufruf den nächsten Wert liefert.
```demo
local dialog = coroutine.wrap(function()
    coroutine.yield("Halt! Wer da?")  --» Hier hält sie an
    coroutine.yield("Ach, du bist es.")  --» Beim nächsten Aufruf geht es hier weiter
    coroutine.yield("Komm rein.")
end)

print(dialog())
print("(Spieler drückt E)")
print(dialog())
print(dialog())

local function primzahlen()  --» Liefert eine nach der anderen, ohne Ende
    return coroutine.wrap(function()
        local n = 2
        while true do
            local prim = true
            for i = 2, math.floor(math.sqrt(n)) do if n % i == 0 then prim = false break end end
            if prim then coroutine.yield(n) end
            n += 1
        end
    end)
end
for p in primzahlen() do
    if p > 20 then break end
    print(p)
end
```
?? Was passiert mit den Variablen der Funktion bei `yield`?
+ Sie bleiben erhalten, bis es weitergeht
- Sie werden gelöscht
- Sie werden nil
= Die Funktion schläft nur.
!! Schreibe `welle()`: einen Erzeuger, der nacheinander die Gegner einer Welle liefert. Welle `n` besteht aus `n` mal `Zombie`, danach einmal `Boss`, wenn `n` durch 3 teilbar ist. Dann kommt Welle `n + 1`, ohne Ende.
```start
local function welle()

end

local naechster = welle()
local t = {}
for i = 1, 11 do table.insert(t, (naechster())) end
print(table.concat(t, " "))
```
```loesung
local function welle()
    return coroutine.wrap(function()
        local n = 1
        while true do
            for i = 1, n do
                coroutine.yield("Zombie")
            end
            if n % 3 == 0 then
                coroutine.yield("Boss")
            end
            n += 1
        end
    end)
end

local naechster = welle()
local t = {}
for i = 1, 11 do table.insert(t, (naechster())) end
print(table.concat(t, " "))
```
* In der Coroutine darf eine Endlosschleife stehen, sie pausiert ja bei jedem `yield`.
% code /coroutine\.yield/ | Nutze `coroutine.yield`
## Muster im Text
`string.match`, `gmatch` und `gsub` verstehen **Muster**: `%d` ist eine Ziffer, `%a` ein Buchstabe, `%s` ein Leerzeichen, `.` irgendein Zeichen. `+` heißt „eins oder mehr“, `*` „null oder mehr“. Was in runden Klammern steht, bekommst du zurück.
```demo
local befehl = "/tp Mina 120 35"
local name, x, z = befehl:match("^/tp (%a+) (%d+) (%d+)$")  --» ^ ist der Anfang, $ das Ende
print(name, x + z)

for wort in ("Holz=5 Stein=12"):gmatch("%a+=%d+") do  --» Jeder Treffer einzeln
    print(wort)
end

local text = ("Preis: 1000000"):gsub("%d+", function(zahl)  --» Ersetzen mit einer Funktion
    return zahl:reverse():gsub("(%d%d%d)", "%1."):reverse():gsub("^%.", "")
end)
print(text)
```
?? Was findet `("Level 42!"):match("%d+")`?
+ 42
- 4
- Level
= %d+ nimmt so viele Ziffern, wie da sind.
!! Schreibe `lies(text)`: Aus `"leben=100;tempo=16;name=Leo"` wird eine Tabelle. Zahlen sollen echte Zahlen sein, alles andere bleibt Text.
```start
local function lies(text)

end

local t = lies("leben=100;tempo=16;name=Leo")
print(t.leben + 5, t.tempo * 2, t.name)
```
```loesung
local function lies(text)
    local t = {}
    for name, wert in text:gmatch("(%w+)=([^;]+)") do
        t[name] = tonumber(wert) or wert
    end
    return t
end

local t = lies("leben=100;tempo=16;name=Leo")
print(t.leben + 5, t.tempo * 2, t.name)
```
* `[^;]+` heißt: alles, was kein Strichpunkt ist.
* `tonumber(wert) or wert` macht eine Zahl daraus, wenn es geht.
% test lies("a=1").a == 1 and lies("b=x y").b == "x y" | Geht auch mit anderen Texten
% code /gmatch|split/ | Der Text wird zerlegt
## Eigene Ereignisse
`Touched:Connect(...)` kannst du auch selbst bauen. Ein **Signal** ist eine Liste von Funktionen. `Connect` trägt eine ein, `Fire` ruft alle auf. Damit müssen sich deine Systeme nicht kennen: Der Boss ruft „ich bin besiegt“, und Punkte, Musik und Türen reagieren jeder für sich.
```demo
local Signal = {}
Signal.__index = Signal
function Signal.new() return setmetatable({hoerer = {}}, Signal) end
function Signal:Connect(f)
    table.insert(self.hoerer, f)  --» Eintragen
    return function()  --» Gibt eine Funktion zum Abmelden zurück
        local i = table.find(self.hoerer, f)
        if i then table.remove(self.hoerer, i) end
    end
end
function Signal:Fire(...)  --» ... steht für beliebig viele Werte
    for _, f in self.hoerer do f(...) end
end

local bossBesiegt = Signal.new()
bossBesiegt:Connect(function(name) print("Punkte für " .. name) end)
local abmelden = bossBesiegt:Connect(function() print("Musik: Sieg!") end)
bossBesiegt:Fire("Smo")
abmelden()
bossBesiegt:Fire("Grom")
```
?? Was bringt das?
+ Der Boss muss nicht wissen, wer alles auf seinen Tod reagiert
- Es ist schneller
- Es spart Speicher
= Neue Reaktionen kommen dazu, ohne den Boss anzufassen.
!! Ergänze die Klasse um `Once(f)`: `f` wird nur beim **ersten** Fire aufgerufen und dann abgemeldet. Achte darauf, dass kein anderer Hörer übersprungen wird, wenn sich jemand während des Aufrufs abmeldet.
```start
local Signal = {}
Signal.__index = Signal
function Signal.new() return setmetatable({hoerer = {}}, Signal) end
function Signal:Connect(f)
    table.insert(self.hoerer, f)
    return function()
        local i = table.find(self.hoerer, f)
        if i then table.remove(self.hoerer, i) end
    end
end
function Signal:Fire(...)
    for _, f in self.hoerer do f(...) end
end


local s = Signal.new()
s:Once(function(x) print("einmal " .. x) end)
s:Connect(function(x) print("immer " .. x) end)
s:Fire("A")
s:Fire("B")
```
```loesung
local Signal = {}
Signal.__index = Signal
function Signal.new() return setmetatable({hoerer = {}}, Signal) end
function Signal:Connect(f)
    table.insert(self.hoerer, f)
    return function()
        local i = table.find(self.hoerer, f)
        if i then table.remove(self.hoerer, i) end
    end
end
function Signal:Fire(...)
    for _, f in table.clone(self.hoerer) do f(...) end
end
function Signal:Once(f)
    local abmelden
    abmelden = self:Connect(function(...)
        abmelden()
        f(...)
    end)
    return abmelden
end

local s = Signal.new()
s:Once(function(x) print("einmal " .. x) end)
s:Connect(function(x) print("immer " .. x) end)
s:Fire("A")
s:Fire("B")
```
* Laufe in `Fire` über eine **Kopie**: `table.clone(self.hoerer)`.
* `Once` meldet eine Hilfsfunktion an, die sich zuerst abmeldet und dann `f` aufruft.
% test (function() local a, n = Signal.new(), 0 for i = 1, 3 do a:Once(function() n += 1 end) end a:Fire() a:Fire() return n == 3 end)() | Drei Einmal-Hörer werden alle genau einmal gerufen
### Aufgabenbuch
!! Fast jedes große Spiel hat Aufgaben: „Sammle 5 Holz“, „Besiege 3 Zombies“. Bau das ganze System dahinter, sauber mit Klassen und Signalen.
~ Klasse `Aufgabe`: `Aufgabe.new(name, art, ziel, lohn)` mit `stand`, `fertig` und `:melde(art, menge)`
~ Klasse `Buch`: `:neu(aufgabe)`, `:melde(art, menge)` gibt es an alle offenen Aufgaben weiter, `:anzeigen()` listet alles auf
~ Ist eine Aufgabe fertig, feuert ein Signal `buch.fertig` mit der Aufgabe, und zwar nur **einmal**
~ Ein Hörer zählt das Gold. Am Ende steht es da
~ Anzeige: `[x] Holzfäller 5/5` oder `[ ] Zombiejagd 2/3`. Der Stand geht nie über das Ziel
```start
local Signal = {}
Signal.__index = Signal
function Signal.new() return setmetatable({hoerer = {}}, Signal) end
function Signal:Connect(f) table.insert(self.hoerer, f) end
function Signal:Fire(...) for _, f in table.clone(self.hoerer) do f(...) end end


local buch = Buch.new()
local gold = 0
buch.fertig:Connect(function(a)
    gold += a.lohn
    print(`Geschafft: {a.name}, +{a.lohn} Gold`)
end)

buch:neu(Aufgabe.new("Holzfäller", "holz", 5, 50))
buch:neu(Aufgabe.new("Zombiejagd", "zombie", 3, 120))
buch:neu(Aufgabe.new("Brennholz", "holz", 8, 70))

buch:melde("holz", 3)
buch:melde("zombie", 1)
buch:melde("holz", 4)
buch:melde("zombie", 1)
buch:melde("holz", 2)
buch:anzeigen()
print("Gold: " .. gold)
```
```loesung
local Signal = {}
Signal.__index = Signal
function Signal.new() return setmetatable({hoerer = {}}, Signal) end
function Signal:Connect(f) table.insert(self.hoerer, f) end
function Signal:Fire(...) for _, f in table.clone(self.hoerer) do f(...) end end

local Aufgabe = {}
Aufgabe.__index = Aufgabe
function Aufgabe.new(name, art, ziel, lohn)
    return setmetatable({name = name, art = art, ziel = ziel, lohn = lohn, stand = 0, fertig = false}, Aufgabe)
end
function Aufgabe:melde(art, menge)
    if self.fertig or art ~= self.art then return false end
    self.stand = math.min(self.stand + menge, self.ziel)
    self.fertig = self.stand == self.ziel
    return self.fertig
end

local Buch = {}
Buch.__index = Buch
function Buch.new()
    return setmetatable({aufgaben = {}, fertig = Signal.new()}, Buch)
end
function Buch:neu(aufgabe)
    table.insert(self.aufgaben, aufgabe)
end
function Buch:melde(art, menge)
    for _, a in self.aufgaben do
        if a:melde(art, menge) then
            self.fertig:Fire(a)
        end
    end
end
function Buch:anzeigen()
    for _, a in self.aufgaben do
        print(`[{if a.fertig then "x" else " "}] {a.name} {a.stand}/{a.ziel}`)
    end
end

local buch = Buch.new()
local gold = 0
buch.fertig:Connect(function(a)
    gold += a.lohn
    print(`Geschafft: {a.name}, +{a.lohn} Gold`)
end)

buch:neu(Aufgabe.new("Holzfäller", "holz", 5, 50))
buch:neu(Aufgabe.new("Zombiejagd", "zombie", 3, 120))
buch:neu(Aufgabe.new("Brennholz", "holz", 8, 70))

buch:melde("holz", 3)
buch:melde("zombie", 1)
buch:melde("holz", 4)
buch:melde("zombie", 1)
buch:melde("holz", 2)
buch:anzeigen()
print("Gold: " .. gold)
```
* Lass `Aufgabe:melde` zurückgeben, ob sie **gerade eben** fertig wurde. Dann feuert das Buch genau einmal.
* Begrenzen: `math.min(self.stand + menge, self.ziel)`
% test gold == 120 | Das Gold stimmt
% test (function() local b, n = Buch.new(), 0 b.fertig:Connect(function() n += 1 end) b:neu(Aufgabe.new("T", "x", 1, 1)) b:melde("x", 5) b:melde("x", 5) return n == 1 end)() | Fertig wird nur einmal gemeldet
% code /setmetatable[\s\S]*setmetatable[\s\S]*setmetatable/ | Aufgabe und Buch sind Klassen

# Gegner und Kampf | art roblox
Zombies, die dich jagen, Strahlen, die treffen, Wellen, die stärker werden.
## Verfolgen
Der Pfeil von A nach B ist `B - A`. Seine Länge (`.Magnitude`) ist die Entfernung, `.Unit` ist nur die Richtung mit Länge 1. Richtung mal Tempo mal Zeit ist ein Schritt. Mehr steckt nicht hinter einem Zombie.
```demo
local RunService = game:GetService("RunService")
local zombie = Instance.new("Part")
zombie.Name = "Zombie"
zombie.Size = Vector3.new(3, 6, 2)
zombie.Position = Vector3.new(25, 3, -30)
zombie.Color = Color3.fromRGB(110, 160, 90)
zombie.Anchored = true
zombie.Parent = workspace

RunService.Heartbeat:Connect(function(dt)
    local figur = game.Players.LocalPlayer.Character
    if not figur then return end
    local weg = figur:GetPivot().Position - zombie.Position  --» Pfeil vom Zombie zu dir
    weg = Vector3.new(weg.X, 0, weg.Z)  --» Die Höhe ignorieren
    if weg.Magnitude > 4 then  --» Noch nicht da
        local neu = zombie.Position + weg.Unit * 8 * dt  --» 8 Studs pro Sekunde
        zombie.CFrame = CFrame.lookAt(neu, neu + weg)  --» Dorthin und in Laufrichtung schauen
    end
end)
```
?? Was ist `(B - A).Unit`?
+ Die Richtung von A nach B, mit Länge 1
- Die Entfernung
- Die Mitte zwischen beiden
= So ist der Zombie immer gleich schnell, egal wie weit weg er ist.
!! Bau einen Wächter `Waechter` bei `0, 3, -40`: Ist der Spieler näher als 30 Studs, verfolgt er ihn mit Tempo 10 und ist rot. Sonst kehrt er zu seinem Platz zurück und ist blau (`Color3.fromRGB(60, 110, 230)`).
```start
local RunService = game:GetService("RunService")
local HEIM = Vector3.new(0, 3, -40)
local ROT, BLAU = Color3.fromRGB(230, 60, 60), Color3.fromRGB(60, 110, 230)

local waechter = Instance.new("Part")
waechter.Name = "Waechter"
waechter.Size = Vector3.new(3, 6, 3)
waechter.Position = HEIM
waechter.Color = BLAU
waechter.Anchored = true
waechter.Parent = workspace

```
```loesung
local RunService = game:GetService("RunService")
local HEIM = Vector3.new(0, 3, -40)
local ROT, BLAU = Color3.fromRGB(230, 60, 60), Color3.fromRGB(60, 110, 230)

local waechter = Instance.new("Part")
waechter.Name = "Waechter"
waechter.Size = Vector3.new(3, 6, 3)
waechter.Position = HEIM
waechter.Color = BLAU
waechter.Anchored = true
waechter.Parent = workspace

RunService.Heartbeat:Connect(function(dt)
    local figur = game.Players.LocalPlayer.Character
    if not figur then return end
    local spieler = figur:GetPivot().Position
    local jagt = (spieler - waechter.Position).Magnitude < 30
    local ziel = if jagt then spieler else HEIM
    waechter.Color = if jagt then ROT else BLAU

    local weg = (ziel - waechter.Position) * Vector3.new(1, 0, 1)
    if weg.Magnitude > (if jagt then 4 else 0.2) then
        local neu = waechter.Position + weg.Unit * math.min(10 * dt, weg.Magnitude)
        waechter.CFrame = CFrame.lookAt(neu, neu + weg)
    end
end)
```
* Bestimme zuerst das Ziel (Spieler oder Heim), dann bewege dich dorthin. Das Laufen ist in beiden Fällen dasselbe.
% test workspace.Waechter.Color == Color3.fromRGB(60, 110, 230) and (workspace.Waechter.Position - Vector3.new(0, 3, -40)).Magnitude < 1 | Von weitem bleibt er stehen
% szene W:5-70 frames:110
% test workspace.Waechter.Color == Color3.fromRGB(230, 60, 60) and workspace.Waechter.Position.Z > -36 | Kommst du näher, jagt er dich
% szene W:5-60 S:70-400 frames:700
% test workspace.Waechter.Color == Color3.fromRGB(60, 110, 230) and (workspace.Waechter.Position - Vector3.new(0, 3, -40)).Magnitude < 2 | Läufst du weg, geht er heim
% bild W:5-70 frames:105
## Strahlen
Ein **Raycast** ist ein unsichtbarer Faden: von hier, in diese Richtung, so weit. Er sagt dir, was er zuerst trifft: `Instance`, `Position` und `Distance`. Damit baut man Laser, Schüsse, Sichtlinien und Bodenprüfung. In `RaycastParams` steht, was er ignorieren soll, meistens dich selbst.
```demo
local figur = game.Players.LocalPlayer.Character or game.Players.LocalPlayer.CharacterAdded:Wait()

local wand = Instance.new("Part")
wand.Name = "Wand"
wand.Size = Vector3.new(16, 10, 1)
wand.Position = Vector3.new(0, 5, -28)
wand.Anchored = true
wand.Parent = workspace

local regeln = RaycastParams.new()
regeln.FilterDescendantsInstances = {figur}  --» Mich selbst nicht treffen

local laser = Instance.new("Part")
laser.Color = Color3.fromRGB(255, 50, 50)
laser.Material = Enum.Material.Neon
laser.Anchored, laser.CanCollide, laser.CanQuery = true, false, false
laser.Parent = workspace

game:GetService("RunService").Heartbeat:Connect(function()
    local cf = figur:GetPivot()
    local treffer = workspace:Raycast(cf.Position, cf.LookVector * 100, regeln)  --» Richtung mal Reichweite
    local ende = if treffer then treffer.Position else cf.Position + cf.LookVector * 100
    laser.Size = Vector3.new(0.2, 0.2, (ende - cf.Position).Magnitude)
    laser.CFrame = CFrame.lookAt((cf.Position + ende) / 2, ende)  --» In die Mitte, zum Ende gedreht
    if treffer then treffer.Instance.Color = Color3.fromRGB(255, 200, 60) end
end)
```
?? Was gibt `Raycast` zurück, wenn nichts im Weg ist?
- Die größte Entfernung
+ nil
- false
= Darum immer erst if treffer prüfen.
!! Bau eine Überwachungskamera `Kamera` bei `0, 12, -40`: Sie prüft 10 mal pro Sekunde per Raycast, ob sie den Spieler **sieht** (keine Mauer dazwischen). `Alarm` ist dann rot, sonst grün.
```start
local function teil(name, ort, groesse, farbe)
    local p = Instance.new("Part")
    p.Name = name
    p.Position = ort
    p.Size = groesse
    p.Color = farbe
    p.Anchored = true
    p.Parent = workspace
    return p
end
local ROT, GRUEN = Color3.fromRGB(230, 50, 50), Color3.fromRGB(70, 200, 100)
local kamera = teil("Kamera", Vector3.new(0, 12, -40), Vector3.new(2, 2, 3), Color3.fromRGB(50, 52, 62))
local alarm = teil("Alarm", Vector3.new(0, 16, -40), Vector3.new(3, 3, 3), GRUEN)
teil("Mauer", Vector3.new(0, 7, -14), Vector3.new(12, 14, 2), Color3.fromRGB(150, 120, 100))

```
```loesung
local function teil(name, ort, groesse, farbe)
    local p = Instance.new("Part")
    p.Name = name
    p.Position = ort
    p.Size = groesse
    p.Color = farbe
    p.Anchored = true
    p.Parent = workspace
    return p
end
local ROT, GRUEN = Color3.fromRGB(230, 50, 50), Color3.fromRGB(70, 200, 100)
local kamera = teil("Kamera", Vector3.new(0, 12, -40), Vector3.new(2, 2, 3), Color3.fromRGB(50, 52, 62))
local alarm = teil("Alarm", Vector3.new(0, 16, -40), Vector3.new(3, 3, 3), GRUEN)
teil("Mauer", Vector3.new(0, 7, -14), Vector3.new(12, 14, 2), Color3.fromRGB(150, 120, 100))
alarm.Material = Enum.Material.Neon

local regeln = RaycastParams.new()
regeln.FilterDescendantsInstances = {kamera}

while true do
    task.wait(0.1)
    local figur = game.Players.LocalPlayer.Character
    if not figur then continue end
    local weg = figur:GetPivot().Position - kamera.Position
    kamera.CFrame = CFrame.lookAt(kamera.Position, kamera.Position + weg)
    local treffer = workspace:Raycast(kamera.Position, weg.Unit * (weg.Magnitude + 2), regeln)
    local sieht = treffer and treffer.Instance:IsDescendantOf(figur)
    alarm.Color = if sieht then ROT else GRUEN
end
```
* Richtung: `(Figur - Kamera)`. Ist das **erste**, was der Strahl trifft, ein Teil der Figur, dann sieht sie dich.
* `treffer.Instance:IsDescendantOf(figur)` prüft, ob ein Teil zur Figur gehört.
% test workspace.Alarm.Color == Color3.fromRGB(70, 200, 100) | Hinter der Mauer bist du sicher
% szene D:5-70 frames:100
% test workspace.Alarm.Color == Color3.fromRGB(230, 50, 50) | Neben der Mauer sieht sie dich
% code /Raycast\s*\(/ | Nutze `Raycast`
% bild D:5-70 frames:100 cam:28,20,14,2,4,-16
## Schießen
Ein Geschoss ist ein kleines Teil mit Geschwindigkeit: `AssemblyLinearVelocity`. Es fliegt von selbst weiter, und `Touched` meldet den Treffer. `Debris:AddItem(teil, 3)` räumt es nach 3 Sekunden weg, falls es nichts trifft.
```demo
local UIS = game:GetService("UserInputService")
local Debris = game:GetService("Debris")

for i = 1, 5 do
    local dose = Instance.new("Part")
    dose.Name = "Dose"
    dose.Size = Vector3.new(2, 3, 2)
    dose.Position = Vector3.new(i * 4 - 12, 1.5, -25)
    dose.Color = Color3.fromRGB(230, 90, 60)
    dose.Parent = workspace
end

UIS.InputBegan:Connect(function(eingabe, verarbeitet)
    if verarbeitet or eingabe.KeyCode ~= Enum.KeyCode.F then return end
    local cf = game.Players.LocalPlayer.Character:GetPivot()
    local ball = Instance.new("Part")
    ball.Shape = Enum.PartType.Ball
    ball.Size = Vector3.new(1.6, 1.6, 1.6)
    ball.Color = Color3.fromRGB(255, 220, 60)
    ball.Material = Enum.Material.Neon
    ball.CFrame = cf + cf.LookVector * 4  --» Vor der Figur, nicht in ihr
    ball.AssemblyLinearVelocity = cf.LookVector * 90 + Vector3.new(0, 12, 0)  --» Nach vorn und etwas hoch
    ball.Parent = workspace
    Debris:AddItem(ball, 3)  --» In 3 Sekunden weg
    ball.Touched:Connect(function(teil)
        if teil.Name == "Dose" then
            teil:Destroy()
            ball:Destroy()
        end
    end)
end)
```
?? Warum startet der Ball 4 Studs vor der Figur?
+ Sonst berührt er sofort die Figur selbst
- Damit er schneller ist
- Damit man ihn sieht
= Er würde im eigenen Körper entstehen.
!! Bau einen Feuerball auf Taste `F`: Er fliegt geradeaus, trifft Gegner namens `Gegner` und zieht ihrem Attribut `Leben` 40 ab. Bei 0 verschwindet der Gegner. Höchstens ein Feuerball alle 0.4 Sekunden.
```start
local UIS = game:GetService("UserInputService")
local Debris = game:GetService("Debris")

local gegner = Instance.new("Part")
gegner.Name = "Gegner"
gegner.Size = Vector3.new(6, 8, 3)
gegner.Position = Vector3.new(0, 4, -28)
gegner.Color = Color3.fromRGB(110, 160, 90)
gegner.Anchored = true
gegner:SetAttribute("Leben", 100)
gegner.Parent = workspace

```
```loesung
local UIS = game:GetService("UserInputService")
local Debris = game:GetService("Debris")

local gegner = Instance.new("Part")
gegner.Name = "Gegner"
gegner.Size = Vector3.new(6, 8, 3)
gegner.Position = Vector3.new(0, 4, -28)
gegner.Color = Color3.fromRGB(110, 160, 90)
gegner.Anchored = true
gegner:SetAttribute("Leben", 100)
gegner.Parent = workspace

local bereit = true
UIS.InputBegan:Connect(function(eingabe, verarbeitet)
    if verarbeitet or eingabe.KeyCode ~= Enum.KeyCode.F or not bereit then return end
    bereit = false

    local cf = game.Players.LocalPlayer.Character:GetPivot()
    local ball = Instance.new("Part")
    ball.Name = "Feuerball"
    ball.Shape = Enum.PartType.Ball
    ball.Size = Vector3.new(2, 2, 2)
    ball.Color = Color3.fromRGB(255, 130, 40)
    ball.Material = Enum.Material.Neon
    ball.CFrame = cf + cf.LookVector * 4
    ball.AssemblyLinearVelocity = cf.LookVector * 100 + Vector3.new(0, 20, 0)
    ball.CanCollide = false
    ball.Parent = workspace
    Instance.new("Fire", ball)
    Debris:AddItem(ball, 3)

    ball.Touched:Connect(function(teil)
        if teil.Name ~= "Gegner" then return end
        ball:Destroy()
        local leben = teil:GetAttribute("Leben") - 40
        teil:SetAttribute("Leben", leben)
        if leben <= 0 then teil:Destroy() end
    end)

    task.wait(0.4)
    bereit = true
end)
```
* Der Gegner ist verankert, der Ball nicht. Etwas Schwung nach oben gleicht die Schwerkraft aus.
* Zerstöre den Ball beim Treffer, sonst trifft er mehrmals.
% szene F:20-23 frames:60
% test workspace.Gegner:GetAttribute("Leben") == 60 | Ein Treffer zieht 40 ab
% szene F:20-23 F:28-31 frames:75
% test workspace.Gegner:GetAttribute("Leben") == 60 | Zu schnelles Schießen geht nicht
% szene F:20-23 F:60-63 F:100-103 frames:150
% test workspace:FindFirstChild("Gegner") == nil | Nach drei Treffern ist er weg
% bild F:20-23 frames:30
## Gegner mit Kopf
Ein Haufen `if` wird schnell zum Knoten. Profis geben Gegnern **Zustände**: Er patrouilliert, jagt oder greift an, immer genau eines davon. Jeder Zustand ist eine Funktion, die den nächsten zurückgibt. Neue Ideen sind dann nur eine neue Funktion.
```demo
local RunService = game:GetService("RunService")
local wache = Instance.new("Part")
wache.Name = "Wache"
wache.Size = Vector3.new(3, 6, 3)
wache.Position = Vector3.new(-15, 3, -30)
wache.Anchored = true
wache.Parent = workspace

local punkte = {Vector3.new(-15, 3, -30), Vector3.new(15, 3, -30)}
local naechster = 2
local function abstand()
    local f = game.Players.LocalPlayer.Character
    return if f then (f:GetPivot().Position - wache.Position).Magnitude else 999
end
local function geh(ziel, tempo, dt)
    local weg = (ziel - wache.Position) * Vector3.new(1, 0, 1)
    if weg.Magnitude > 0.5 then wache.Position += weg.Unit * tempo * dt end
    return weg.Magnitude < 1
end

local zustaende = {}
function zustaende.patrouille(dt)
    wache.Color = Color3.fromRGB(80, 140, 230)
    if geh(punkte[naechster], 8, dt) then naechster = naechster % 2 + 1 end
    return if abstand() < 20 then "jagd" else "patrouille"  --» Was kommt als Nächstes?
end
function zustaende.jagd(dt)
    wache.Color = Color3.fromRGB(230, 70, 60)
    geh(game.Players.LocalPlayer.Character:GetPivot().Position, 13, dt)
    return if abstand() > 30 then "patrouille" else "jagd"
end

local zustand = "patrouille"
RunService.Heartbeat:Connect(function(dt)
    zustand = zustaende[zustand](dt)  --» Führt genau einen Zustand aus
end)
```
?? Warum jagt die Wache ab 20, gibt aber erst ab 30 auf?
+ Sonst würde sie an der Grenze ständig hin und her schalten
- Damit sie schneller ist
- Das ist ein Fehler
= Der Abstand zwischen beiden Werten macht das Verhalten ruhig.
!! Ergänze den Zustand `angriff`: Ist der Spieler näher als 6 Studs, bleibt die Wache stehen, wird gelb (`Color3.fromRGB(255, 210, 60)`) und zieht alle 0.5 Sekunden 10 Leben ab. Ab 8 Studs jagt sie weiter.
```start
local RunService = game:GetService("RunService")
local wache = Instance.new("Part")
wache.Name = "Wache"
wache.Size = Vector3.new(3, 6, 3)
wache.Position = Vector3.new(0, 3, -17)
wache.Anchored = true
wache.Parent = workspace

local function figur()
    return game.Players.LocalPlayer.Character
end
local function abstand()
    return if figur() then (figur():GetPivot().Position - wache.Position).Magnitude else 999
end

local zustaende = {}
function zustaende.warten(dt)
    wache.Color = Color3.fromRGB(80, 140, 230)
    return if abstand() < 20 then "jagd" else "warten"
end
function zustaende.jagd(dt)
    wache.Color = Color3.fromRGB(230, 70, 60)
    local weg = (figur():GetPivot().Position - wache.Position) * Vector3.new(1, 0, 1)
    wache.Position += weg.Unit * 12 * dt
    return if abstand() > 30 then "warten" else "jagd"
end

local zustand = "warten"
RunService.Heartbeat:Connect(function(dt)
    zustand = zustaende[zustand](dt)
end)
```
```loesung
local RunService = game:GetService("RunService")
local wache = Instance.new("Part")
wache.Name = "Wache"
wache.Size = Vector3.new(3, 6, 3)
wache.Position = Vector3.new(0, 3, -17)
wache.Anchored = true
wache.Parent = workspace

local function figur()
    return game.Players.LocalPlayer.Character
end
local function abstand()
    return if figur() then (figur():GetPivot().Position - wache.Position).Magnitude else 999
end

local zustaende = {}
function zustaende.warten(dt)
    wache.Color = Color3.fromRGB(80, 140, 230)
    return if abstand() < 20 then "jagd" else "warten"
end
function zustaende.jagd(dt)
    wache.Color = Color3.fromRGB(230, 70, 60)
    local weg = (figur():GetPivot().Position - wache.Position) * Vector3.new(1, 0, 1)
    wache.Position += weg.Unit * 12 * dt
    if abstand() < 6 then return "angriff" end
    return if abstand() > 30 then "warten" else "jagd"
end
local pause = 0
function zustaende.angriff(dt)
    wache.Color = Color3.fromRGB(255, 210, 60)
    pause -= dt
    if pause <= 0 then
        pause = 0.5
        figur().Humanoid:TakeDamage(10)
    end
    return if abstand() > 8 then "jagd" else "angriff"
end

local zustand = "warten"
RunService.Heartbeat:Connect(function(dt)
    zustand = zustaende[zustand](dt)
end)
```
* `jagd` muss zu `angriff` wechseln können.
* Eine Variable `pause` zählt mit `dt` herunter. Bei 0 schlägt die Wache zu.
% szene frames:120
% test workspace.Wache.Color == Color3.fromRGB(255, 210, 60) | Sie kommt und greift an
% test workspace.Spieler.Humanoid.Health < 100 and workspace.Spieler.Humanoid.Health >= 60 | Alle halbe Sekunde 10 Schaden
% szene S:60-110 frames:112
% test workspace.Wache.Color == Color3.fromRGB(230, 70, 60) | Läufst du weg, jagt sie wieder
### Zombienacht
!! Halte so lange durch, wie du kannst. Jede Welle ist größer und schneller als die vorige.
~ Nacht mit Nebel. Eine Anzeige `Welle` zeigt `Welle 1` und wie viele Gegner noch leben
~ Welle `n` hat `2 + n` Zombies namens `Zombie`, die am Rand erscheinen und dich verfolgen. Tempo steigt mit der Welle
~ Berührung kostet dich Leben (10, höchstens zweimal pro Sekunde)
~ Taste `F` oder der Knopf `Feuer` schießt auf den nächsten Zombie. Zwei Treffer besiegen ihn
~ Sind alle weg, kommt nach 2 Sekunden die nächste Welle
~ `leaderstats` mit `Besiegt`. Stirbst du, geht es bei Welle 1 weiter
```start
local Players = game:GetService("Players")
local RunService = game:GetService("RunService")
local UIS = game:GetService("UserInputService")
local Lighting = game:GetService("Lighting")
local spieler = Players.LocalPlayer

local zombies = {}

```
```loesung
local Players = game:GetService("Players")
local RunService = game:GetService("RunService")
local UIS = game:GetService("UserInputService")
local Debris = game:GetService("Debris")
local Lighting = game:GetService("Lighting")
local spieler = Players.LocalPlayer

Lighting.ClockTime = 0
Lighting.FogEnd = 150
Lighting.FogColor = Color3.fromRGB(24, 32, 44)

local zombies = {}  -- Teil -> Leben
local welle = 0

local stats = Instance.new("Folder")
stats.Name = "leaderstats"
stats.Parent = spieler
local besiegt = Instance.new("IntValue")
besiegt.Name = "Besiegt"
besiegt.Parent = stats

-- Umgebung: Grabsteine und ein paar Lichter
for i = 1, 26 do
    local w = i / 26 * math.pi * 2
    local r = 26 + (i % 4) * 9
    local stein = Instance.new("Part")
    stein.Name = "Grab"
    stein.Size = Vector3.new(3, 4, 1)
    stein.CFrame = CFrame.new(math.cos(w) * r, 1.8, math.sin(w) * r) * CFrame.Angles(0, w * 3, math.rad(i % 3 * 6 - 6))
    stein.Color = Color3.fromRGB(110, 116, 126)
    stein.Material = Enum.Material.Slate
    stein.Anchored = true
    stein.Parent = workspace
end
for i = 1, 4 do
    local w = i / 4 * math.pi * 2 + 0.8
    local laterne = Instance.new("Part")
    laterne.Name = "Laterne"
    laterne.Size = Vector3.new(1, 11, 1)
    laterne.Position = Vector3.new(math.cos(w) * 16, 5.5, math.sin(w) * 16)
    laterne.Color = Color3.fromRGB(40, 42, 50)
    laterne.Anchored = true
    laterne.Parent = workspace
    local glas = laterne:Clone()
    glas.Size = Vector3.new(2, 2, 2)
    glas.Position = laterne.Position + Vector3.new(0, 6, 0)
    glas.Color = Color3.fromRGB(255, 200, 120)
    glas.Material = Enum.Material.Neon
    glas.Parent = workspace
    local licht = Instance.new("PointLight")
    licht.Range = 40
    licht.Brightness = 2
    licht.Color = Color3.fromRGB(255, 180, 100)
    licht.Parent = glas
end

-- Anzeige
local gui = Instance.new("ScreenGui")
gui.Parent = spieler:WaitForChild("PlayerGui")
local anzeige = Instance.new("TextLabel")
anzeige.Name = "Welle"
anzeige.Size = UDim2.fromOffset(300, 54)
anzeige.Position = UDim2.new(0.5, -150, 0, 20)
anzeige.BackgroundColor3 = Color3.fromRGB(20, 24, 32)
anzeige.BackgroundTransparency = 0.25
anzeige.BorderSizePixel = 0
anzeige.TextColor3 = Color3.fromRGB(190, 240, 160)
anzeige.TextSize = 26
anzeige.Font = Enum.Font.GothamBold
anzeige.Parent = gui
local knopf = Instance.new("TextButton")
knopf.Name = "Feuer"
knopf.Text = "Feuer"
knopf.Size = UDim2.fromOffset(110, 110)
knopf.Position = UDim2.new(1, -140, 1, -230)
knopf.BackgroundColor3 = Color3.fromRGB(232, 110, 50)
knopf.TextColor3 = Color3.new(1, 1, 1)
knopf.TextSize = 24
knopf.Font = Enum.Font.GothamBold
knopf.Parent = gui
local ecke = Instance.new("UICorner")
ecke.CornerRadius = UDim.new(0.5, 0)
ecke.Parent = knopf

local function lebende()
    local n = 0
    for _ in zombies do n += 1 end
    return n
end
local function zeige()
    anzeige.Text = `Welle {welle}: noch {lebende()}`
end

local function neuerZombie()
    local w = math.random() * math.pi * 2
    local z = Instance.new("Part")
    z.Name = "Zombie"
    z.Size = Vector3.new(3, 5, 2)
    z.Position = Vector3.new(math.cos(w) * 45, 2.5, math.sin(w) * 45)
    z.Color = Color3.fromRGB(96, 146, 84)
    z.Anchored = true
    z.CanCollide = false
    z.Parent = workspace
    local kopf = Instance.new("Part")
    kopf.Name = "Kopf"
    kopf.Size = Vector3.new(2, 2, 2)
    kopf.Color = Color3.fromRGB(130, 180, 104)
    kopf.Anchored = true
    kopf.CanCollide = false
    kopf.Parent = z
    zombies[z] = 2
end

local function naechsteWelle()
    welle += 1
    for i = 1, 2 + welle do neuerZombie() end
    zeige()
end

-- Schießen: immer auf den nächsten
local bereit = true
local function feuer()
    local figur = spieler.Character
    if not bereit or not figur or figur.Humanoid.Health <= 0 then return end
    local ort = figur:GetPivot().Position
    local ziel, nah = nil, 80
    for z in zombies do
        local d = (z.Position - ort).Magnitude
        if d < nah then ziel, nah = z, d end
    end
    if not ziel then return end
    bereit = false

    local strahl = Instance.new("Part")
    strahl.Size = Vector3.new(0.4, 0.4, nah)
    strahl.CFrame = CFrame.lookAt((ort + ziel.Position) / 2, ziel.Position)
    strahl.Color = Color3.fromRGB(255, 210, 90)
    strahl.Material = Enum.Material.Neon
    strahl.Anchored, strahl.CanCollide, strahl.CanTouch = true, false, false
    strahl.Parent = workspace
    Debris:AddItem(strahl, 0.08)

    zombies[ziel] -= 1
    if zombies[ziel] <= 0 then
        zombies[ziel] = nil
        ziel:Destroy()
        besiegt.Value += 1
        if lebende() == 0 then
            anzeige.Text = "Geschafft!"
            task.delay(2, naechsteWelle)
        else
            zeige()
        end
    end
    task.wait(0.3)
    bereit = true
end
knopf.Activated:Connect(feuer)
UIS.InputBegan:Connect(function(e, verarbeitet)
    if not verarbeitet and e.KeyCode == Enum.KeyCode.F then feuer() end
end)

-- Verfolgen und beißen
local biss, zeit = 0, 0
RunService.Heartbeat:Connect(function(dt)
    biss -= dt
    zeit += dt
    local figur = spieler.Character
    if not figur or figur.Humanoid.Health <= 0 then return end
    local ort = figur:GetPivot().Position
    for z in zombies do
        local weg = (ort - z.Position) * Vector3.new(1, 0, 1)
        if weg.Magnitude > 3 then
            local neu = z.Position + weg.Unit * (6 + welle * 0.8) * dt
            z.CFrame = CFrame.lookAt(neu, neu + weg)
        elseif biss <= 0 then
            biss = 0.5
            figur.Humanoid:TakeDamage(10)
        end
        z.Kopf.CFrame = z.CFrame * CFrame.new(0, 3.4, -0.2) * CFrame.Angles(0, 0, math.sin(zeit * 5 + z.Position.X) * 0.15)
    end
end)

spieler.CharacterAdded:Connect(function(figur)
    figur:WaitForChild("Humanoid").Died:Connect(function()
        for z in table.clone(zombies) do z:Destroy() end
        table.clear(zombies)
        welle = 0
        anzeige.Text = "Erwischt! Neustart ..."
        task.delay(4, naechsteWelle)
    end)
end)

task.wait(1)
naechsteWelle()
```
* Halte alle Zombies in einer Tabelle: Schlüssel ist das Teil, Wert sind die Leben. Dann ist „den nächsten suchen“ eine kurze Schleife.
* Prüfe nach jedem Sieg, ob die Tabelle leer ist. Dann startet mit `task.delay` die nächste Welle.
% gui Welle | Die Anzeige ist da
% gui Feuer | Der Knopf für Handys ist da
% test (function() local n = 0 for _, z in workspace:GetDescendants() do if z.Name == "Zombie" then n += 1 end end return n end)() == 3 | Welle 1 hat 3 Zombies
% test game.Lighting.ClockTime < 6 or game.Lighting.ClockTime > 18 | Es ist Nacht
% szene F:90-93 F:120-123 frames:140
% test game.Players.Spieler.leaderstats.Besiegt.Value == 1 | Zwei Treffer besiegen einen Zombie
% szene frames:700
% test workspace.Spieler.Humanoid.Health < 100 | Wer nichts tut, wird gebissen
% szene F:90-93 F:120-123 F:150-153 F:180-183 F:210-213 F:240-243 F:270-273 F:300-303 frames:460
% test (function() local n = 0 for _, z in workspace:GetDescendants() do if z.Name == "Zombie" then n += 1 end end return n end)() == 4 | Danach kommt Welle 2 mit 4 Zombies
% bild S:5-30 F:328-331 frames:332 cam:14,12,30,0,1,2

# Große Spiele | art roblox
Alles zusammen. Am Ende steht ein ganzes Abenteuer, das du von Grund auf gebaut hast.
## Welten aus Zufall
`math.noise(x, y)` ist weicher Zufall: Nahe Stellen haben ähnliche Werte, so entstehen Hügel statt Chaos. Teile die Koordinaten durch eine Zahl, um die Hügel breiter zu machen. Eine andere `saat` ergibt eine andere Welt. So machen es auch die großen Bauspiele.
```demo
workspace.Baseplate:Destroy()  --» Weg mit dem flachen Boden
local saat = 7
for x = -14, 14 do
    for z = -14, 14 do
        local h = math.noise(x / 9, z / 9, saat) * 14  --» Weiche Höhe, ungefähr -7 bis 7
        local p = Instance.new("Part")
        p.Size = Vector3.new(4, 20, 4)
        p.Position = Vector3.new(x * 4, h - 12, z * 4)
        p.Anchored = true
        if h > 3 then p.Color = Color3.fromRGB(240, 244, 248)  --» Oben Schnee
        elseif h > -2 then p.Color = Color3.fromRGB(96, 160, 84)
        else p.Color = Color3.fromRGB(222, 200, 140) end  --» Unten Sand
        p.Parent = workspace
    end
end
```
?? Warum `x / 9` und nicht einfach `x`?
+ So ändert sich der Wert langsam, und die Hügel werden breit
- Weil 9 die Größe eines Blocks ist
- Damit es schneller geht
= Bei ganzen Zahlen gibt noise immer 0 zurück. Kommazahlen machen die Hügel.
!! Bau eine Insel: Blöcke `Land` in einem Raster (4 Studs) mit 25 mal 25 Feldern. Die Höhe fällt nach außen ab, sodass rundherum Wasser ist. `Wasser` ist ein großes, halb durchsichtiges Teil. Auf Gras stehen mindestens 5 Bäume `Baum`.
```start
workspace.Baseplate:Destroy()
local saat = 3

local function teil(name, ort, groesse, farbe)
    local p = Instance.new("Part")
    p.Name = name
    p.Position = ort
    p.Size = groesse
    p.Color = farbe
    p.Anchored = true
    p.Parent = workspace
    return p
end

```
```loesung
workspace.Baseplate:Destroy()
local saat = 3

local function teil(name, ort, groesse, farbe)
    local p = Instance.new("Part")
    p.Name = name
    p.Position = ort
    p.Size = groesse
    p.Color = farbe
    p.Anchored = true
    p.Parent = workspace
    return p
end

local wasser = teil("Wasser", Vector3.new(0, -7, 0), Vector3.new(400, 4, 400), Color3.fromRGB(60, 150, 200))
wasser.Transparency = 0.35
wasser.Material = Enum.Material.Water
wasser.CanCollide = false

local function baum(ort)
    local stamm = teil("Baum", ort + Vector3.new(0, 3, 0), Vector3.new(1.2, 7, 1.2), Color3.fromRGB(120, 86, 58))
    stamm.Material = Enum.Material.Wood
    for i = 0, 2 do
        local krone = teil("Krone", ort + Vector3.new(0, 6 + i * 1.8, 0), Vector3.one * (6 - i * 1.5), Color3.fromRGB(66 + i * 16, 136 + i * 14, 74))
        krone.Shape = Enum.PartType.Ball
    end
end

for x = -12, 12 do
    for z = -12, 12 do
        local rand = math.sqrt(x * x + z * z) / 12
        local h = 3 + math.noise(x / 6, z / 6, saat) * 10 - rand * rand * 14
        if x * x + z * z < 6 then h = 0 end
        local farbe, material = Color3.fromRGB(104, 166, 88), Enum.Material.Grass
        if h < -3 then
            farbe, material = Color3.fromRGB(226, 206, 150), Enum.Material.Sand
        elseif h > 5 then
            farbe, material = Color3.fromRGB(142, 142, 150), Enum.Material.Slate
        end
        local land = teil("Land", Vector3.new(x * 4, h - 10, z * 4), Vector3.new(4, 20, 4), farbe)
        land.Material = material
        if material == Enum.Material.Grass and (x * 7 + z * 13) % 11 == 0 and x * x + z * z > 8 then
            baum(Vector3.new(x * 4, h, z * 4))
        end
    end
end
```
* Abstand zur Mitte: `math.sqrt(x * x + z * z) / 12` ist innen 0 und außen 1. Zieh davon ein Vielfaches ab.
* Halte die Mitte flach, damit die Figur gut startet.
% test (function() local n = 0 for _, p in workspace:GetChildren() do if p.Name == "Land" then n += 1 end end return n end)() >= 625 | 25 mal 25 Felder Land
% test (function() local h = {} for _, p in workspace:GetChildren() do if p.Name == "Land" then h[math.round(p.Position.Y * 4)] = true end end local n = 0 for _ in h do n += 1 end return n > 10 end)() | Das Land ist hügelig
% test workspace.Wasser.Transparency > 0.1 | Es gibt durchsichtiges Wasser
% test (function() local n = 0 for _, p in workspace:GetDescendants() do if p.Name == "Baum" then n += 1 end end return n end)() >= 5 | Mindestens 5 Bäume
% code /math\.noise/ | Nutze `math.noise`
% bild frames:60 cam:44,38,52,0,-4,0
## Förderbänder
Tycoons leben von Fließbändern. Ein **verankertes** Teil mit `AssemblyLinearVelocity` bewegt sich nicht selbst, schiebt aber alles, was darauf liegt. Oben fallen Blöcke heraus, unten wird bezahlt.
```demo
local function teil(name, ort, groesse, farbe)
    local p = Instance.new("Part")
    p.Name = name
    p.Position = ort
    p.Size = groesse
    p.Color = farbe
    p.Anchored = true
    p.Parent = workspace
    return p
end

local band = teil("Band", Vector3.new(0, 2, -20), Vector3.new(30, 1, 6), Color3.fromRGB(70, 74, 88))
band.AssemblyLinearVelocity = Vector3.new(10, 0, 0)  --» Schiebt nach rechts
local quelle = teil("Quelle", Vector3.new(-13, 11, -20), Vector3.new(5, 3, 5), Color3.fromRGB(200, 90, 70))

while true do
    local erz = Instance.new("Part")
    erz.Name = "Erz"
    erz.Size = Vector3.new(2, 2, 2)
    erz.Position = quelle.Position - Vector3.new(0, 3, 0)  --» Fällt unten heraus
    erz.Color = Color3.fromRGB(240, 190, 70)
    erz.Parent = workspace  --» Nicht verankert
    game:GetService("Debris"):AddItem(erz, 6)
    task.wait(0.8)
end
```
?? Warum bewegt sich das Band nicht selbst?
+ Es ist verankert, nur die Oberfläche schiebt
- Es ist zu schwer
- Velocity gilt nur für Kugeln
= Genau so funktioniert ein Fließband.
!! Bau das Ende dazu: ein Sammelbecken `Becken` am Ende des Bands. Jedes `Erz`, das es berührt, verschwindet und bringt `wert` (Attribut am Erz, hier 5) in `leaderstats` unter `Geld`.
```start
local spieler = game.Players.LocalPlayer
local stats = Instance.new("Folder")
stats.Name = "leaderstats"
stats.Parent = spieler
local geld = Instance.new("IntValue")
geld.Name = "Geld"
geld.Parent = stats

local function teil(name, ort, groesse, farbe)
    local p = Instance.new("Part")
    p.Name = name
    p.Position = ort
    p.Size = groesse
    p.Color = farbe
    p.Anchored = true
    p.Parent = workspace
    return p
end

local band = teil("Band", Vector3.new(0, 2, -20), Vector3.new(24, 1, 6), Color3.fromRGB(70, 74, 88))
band.AssemblyLinearVelocity = Vector3.new(12, 0, 0)


while true do
    local erz = Instance.new("Part")
    erz.Name = "Erz"
    erz.Size = Vector3.new(2, 2, 2)
    erz.Position = Vector3.new(-9, 8, -20)
    erz.Color = Color3.fromRGB(240, 190, 70)
    erz:SetAttribute("wert", 5)
    erz.Parent = workspace
    task.wait(1)
end
```
```loesung
local spieler = game.Players.LocalPlayer
local stats = Instance.new("Folder")
stats.Name = "leaderstats"
stats.Parent = spieler
local geld = Instance.new("IntValue")
geld.Name = "Geld"
geld.Parent = stats

local function teil(name, ort, groesse, farbe)
    local p = Instance.new("Part")
    p.Name = name
    p.Position = ort
    p.Size = groesse
    p.Color = farbe
    p.Anchored = true
    p.Parent = workspace
    return p
end

local band = teil("Band", Vector3.new(0, 2, -20), Vector3.new(24, 1, 6), Color3.fromRGB(70, 74, 88))
band.AssemblyLinearVelocity = Vector3.new(12, 0, 0)

local becken = teil("Becken", Vector3.new(15, 2, -20), Vector3.new(6, 5, 8), Color3.fromRGB(80, 200, 130))
becken.Material = Enum.Material.Neon
becken.Transparency = 0.3
becken.Touched:Connect(function(t)
    if t.Name == "Erz" and t.Parent then
        geld.Value += t:GetAttribute("wert")
        t:Destroy()
    end
end)

while true do
    local erz = Instance.new("Part")
    erz.Name = "Erz"
    erz.Size = Vector3.new(2, 2, 2)
    erz.Position = Vector3.new(-9, 8, -20)
    erz.Color = Color3.fromRGB(240, 190, 70)
    erz:SetAttribute("wert", 5)
    erz.Parent = workspace
    task.wait(1)
end
```
* Prüfe im `Touched` den Namen: Nur `Erz` zählt, nicht die Füße des Spielers.
* Das Ereignis muss **vor** der Endlosschleife angemeldet werden.
% szene frames:420
% test game.Players.Spieler.leaderstats.Geld.Value >= 10 and game.Players.Spieler.leaderstats.Geld.Value % 5 == 0 | Nach sieben Sekunden ist Geld da
% test (function() local n = 0 for _, p in workspace:GetChildren() do if p.Name == "Erz" then n += 1 end end return n end)() <= 5 | Eingesammeltes Erz verschwindet
% bild frames:260 cam:10,13,0,0,3,-19
## Knöpfe, die bauen
Das Herz jedes Tycoons: Platten mit Preis. Draufsteigen, bezahlen, etwas entsteht, und der nächste Knopf erscheint. Alles kommt aus **einer** Tabelle. Dann ist ein neues Gebäude nur eine neue Zeile.
```demo
local spieler = game.Players.LocalPlayer
local geld = 100

local bauten = {
    {name = "Haus", preis = 30, ort = Vector3.new(-12, 0, -25), farbe = Color3.fromRGB(230, 170, 90)},
    {name = "Turm", preis = 50, ort = Vector3.new(12, 0, -25), farbe = Color3.fromRGB(120, 150, 210)},
}

for _, bau in bauten do
    local platte = Instance.new("Part")
    platte.Size = Vector3.new(6, 0.6, 6)
    platte.Position = bau.ort + Vector3.new(0, 0.3, 14)
    platte.Color = Color3.fromRGB(90, 210, 120)
    platte.Anchored = true
    platte.Parent = workspace

    platte.Touched:Connect(function(teil)
        if not teil.Parent:FindFirstChild("Humanoid") then return end
        if not platte.Parent or geld < bau.preis then return end  --» Schon gebaut oder zu arm
        geld -= bau.preis
        platte:Destroy()
        local g = Instance.new("Part")
        g.Name = bau.name
        g.Size = Vector3.new(8, 10, 8)
        g.Position = bau.ort + Vector3.new(0, 5, 0)
        g.Color = bau.farbe
        g.Anchored = true
        g.Parent = workspace
        print(`{bau.name} gebaut, noch {geld} Geld`)
    end)
end
```
?? Was müsstest du für ein drittes Gebäude tun?
+ Nur eine Zeile in die Tabelle schreiben
- Den ganzen Code kopieren
- Ein neues Spiel anfangen
= Das ist der Sinn davon, Daten und Code zu trennen.
!! Erweitere die Idee: Jeder Bau hat ein `braucht`. Seine Platte erscheint erst, wenn das Genannte steht. Benutze die Tabelle im Start: erst nur die Platte `KnopfMauer`, nach dem Kauf `KnopfTor`, dann `KnopfTurm`.
```start
local geld = 500
local bauten = {
    {name = "Mauer", preis = 50, ort = Vector3.new(0, 4, -40), groesse = Vector3.new(50, 8, 2)},
    {name = "Tor", preis = 80, ort = Vector3.new(0, 7, -37), groesse = Vector3.new(12, 14, 3), braucht = "Mauer"},
    {name = "Turm", preis = 120, ort = Vector3.new(-25, 10, -38), groesse = Vector3.new(9, 20, 9), braucht = "Tor"},
}

local function platteFuer(bau, i)
    local p = Instance.new("Part")
    p.Name = "Knopf" .. bau.name
    p.Size = Vector3.new(6, 0.6, 5)
    p.Position = Vector3.new(0, 0.3, -5 - i * 8)
    p.Color = Color3.fromRGB(90, 210, 120)
    p.Anchored = true
    p.Parent = workspace

end

```
```loesung
local geld = 500
local bauten = {
    {name = "Mauer", preis = 50, ort = Vector3.new(0, 4, -40), groesse = Vector3.new(50, 8, 2)},
    {name = "Tor", preis = 80, ort = Vector3.new(0, 7, -37), groesse = Vector3.new(12, 14, 3), braucht = "Mauer"},
    {name = "Turm", preis = 120, ort = Vector3.new(-25, 10, -38), groesse = Vector3.new(9, 20, 9), braucht = "Tor"},
}

local platteFuer

local function zeigeNeue(nach)
    for i, bau in bauten do
        if bau.braucht == nach then
            platteFuer(bau, i)
        end
    end
end

function platteFuer(bau, i)
    local p = Instance.new("Part")
    p.Name = "Knopf" .. bau.name
    p.Size = Vector3.new(6, 0.6, 5)
    p.Position = Vector3.new(0, 0.3, -5 - i * 8)
    p.Color = Color3.fromRGB(90, 210, 120)
    p.Anchored = true
    p.Parent = workspace

    p.Touched:Connect(function(teil)
        if not teil.Parent:FindFirstChild("Humanoid") or not p.Parent or geld < bau.preis then return end
        geld -= bau.preis
        p:Destroy()
        local g = Instance.new("Part")
        g.Name = bau.name
        g.Size = bau.groesse
        g.Position = bau.ort
        g.Material = Enum.Material.Brick
        g.Color = Color3.fromRGB(190, 150, 120)
        g.Anchored = true
        g.Parent = workspace
        zeigeNeue(bau.name)
    end)
end

zeigeNeue(nil)
```
* Eine Funktion `zeigeNeue(nach)` geht die Tabelle durch und baut alle Platten, deren `braucht` gleich `nach` ist. Am Anfang rufst du sie mit `nil` auf.
% test workspace:FindFirstChild("KnopfMauer") and not workspace:FindFirstChild("KnopfTor") and not workspace:FindFirstChild("KnopfTurm") | Am Anfang gibt es nur den ersten Knopf
% szene geh:KnopfMauer@20 frames:40
% test workspace:FindFirstChild("Mauer") and workspace:FindFirstChild("KnopfTor") and not workspace:FindFirstChild("KnopfMauer") | Die Mauer steht, der nächste Knopf erscheint
% szene W:5-120 frames:130
% test workspace:FindFirstChild("Turm") ~= nil | Alle drei Gebäude lassen sich bauen
% bild W:5-120 frames:130 cam:26,22,2,-4,4,-36
## Treue Begleiter
Haustiere, die dir folgen, machen Spiele beliebt. Der Trick: Ein Ziel **neben** der Figur, und in jedem Bild ein Stück dorthin mit `Lerp`. Das sieht weich und lebendig aus. Mehrere Tiere bekommen verschiedene Plätze.
```demo
local RunService = game:GetService("RunService")
local tier = Instance.new("Part")
tier.Name = "Tier"
tier.Size = Vector3.new(2.4, 2.4, 2.4)
tier.Color = Color3.fromRGB(250, 170, 90)
tier.Anchored = true
tier.CanCollide = false
tier.Position = Vector3.new(6, 3, 0)
tier.Parent = workspace

local zeit = 0
RunService.Heartbeat:Connect(function(dt)
    zeit += dt
    local figur = game.Players.LocalPlayer.Character
    if not figur then return end
    local huepf = math.abs(math.sin(zeit * 6)) * 1.2  --» Immer über 0: ein Hüpfen
    local ziel = figur:GetPivot() * CFrame.new(4, huepf - 1.5, 3)  --» Rechts hinter der Figur
    tier.CFrame = tier.CFrame:Lerp(ziel, math.min(dt * 6, 1))  --» Ein Stück näher
end)
```
?? Warum `figur:GetPivot() * CFrame.new(4, 0, 3)` und nicht einfach plus?
+ So ist „rechts hinten“ immer aus Sicht der Figur, auch wenn sie sich dreht
- Weil Plus nicht geht
- Damit es schneller ist
= Mal heißt: in der eigenen Richtung weitergehen.
!! Lass **drei** Tiere namens `Tier` in einem Halbkreis hinter der Figur folgen: Tier `i` steht beim Winkel `i * 45 + 0` Grad, Abstand 6 (45, 90 und 135 Grad, hinten ist `+z`).
```start
local RunService = game:GetService("RunService")
local tiere = {}
for i = 1, 3 do
    local t = Instance.new("Part")
    t.Name = "Tier"
    t.Size = Vector3.new(2, 2, 2)
    t.Color = Color3.fromHSV(i / 3, 0.5, 1)
    t.Anchored = true
    t.CanCollide = false
    t.Position = Vector3.new(i * 5, 2, 10)
    t.Parent = workspace
    tiere[i] = t
end

```
```loesung
local RunService = game:GetService("RunService")
local tiere = {}
for i = 1, 3 do
    local t = Instance.new("Part")
    t.Name = "Tier"
    t.Size = Vector3.new(2, 2, 2)
    t.Color = Color3.fromHSV(i / 3, 0.5, 1)
    t.Anchored = true
    t.CanCollide = false
    t.Position = Vector3.new(i * 5, 2, 10)
    t.Parent = workspace
    tiere[i] = t
end

local zeit = 0
RunService.Heartbeat:Connect(function(dt)
    zeit += dt
    local figur = game.Players.LocalPlayer.Character
    if not figur then return end
    for i, t in tiere do
        local w = math.rad(i * 45)
        local huepf = math.abs(math.sin(zeit * 6 + i)) * 0.9
        local ziel = figur:GetPivot() * CFrame.new(math.cos(w) * 6, huepf - 2, math.sin(w) * 6)
        t.CFrame = t.CFrame:Lerp(ziel, math.min(dt * 7, 1))
    end
end)
```
* Platz im Kreis: `CFrame.new(math.cos(w) * 6, 0, math.sin(w) * 6)` mit `w = math.rad(i * 45)`.
% test (function() local f = workspace.Spieler:GetPivot().Position for _, t in workspace:GetChildren() do if t.Name == "Tier" then local d = ((t.Position - f) * Vector3.new(1, 0, 1)).Magnitude if d > 7.5 or d < 4.5 then return false end end end return true end)() | Alle drei sind im Abstand 6
% szene W:5-120 frames:200
% test (function() local f = workspace.Spieler:GetPivot().Position for _, t in workspace:GetChildren() do if t.Name == "Tier" and t.Position.Z < f.Z then return false end end return f.Z < -20 end)() | Sie folgen und bleiben hinter dir
% bild W:5-60 frames:100 cam:13,8,2,1,2,-11
## Runden
Viele Spiele laufen in Runden: Warten, Karte laden, spielen, Sieger, von vorn. Das ist eine einzige Schleife auf dem Server. Der Text für alle liegt in einem `StringValue`, die Anzeige hört auf seine Änderung.
```demo
local status = Instance.new("StringValue")
status.Name = "Status"
status.Parent = game:GetService("ReplicatedStorage")
status.Changed:Connect(function(text) print(text) end)  --» Hier könnte ein TextLabel stehen

local function warte(text, sekunden)
    for s = sekunden, 1, -1 do
        status.Value = `{text} {s}`
        task.wait(1)
    end
end

local karten = {"Vulkan", "Eisberg", "Dschungel"}
while true do
    warte("Nächste Runde in", 3)
    local karte = karten[math.random(#karten)]
    status.Value = "Karte: " .. karte
    task.wait(1)
    warte("Noch", 5)
    status.Value = "Runde vorbei!"
    task.wait(2)
end
```
?? Warum steht der ganze Ablauf in einer Schleife?
+ Weil nach jeder Runde alles von vorn beginnt
- Damit es schneller geht
- Weil Server das verlangen
= Eine Runde ist ein Durchgang.
!! Bau „Der Boden verschwindet“: Ein Feld aus 5 mal 5 Kacheln `Kachel` hoch in der Luft bei y = 20. In jeder Runde wird die Figur hinaufgesetzt, dann verschwindet alle 0.3 Sekunden eine zufällige Kachel. Sind alle weg, baut die nächste Runde sie neu.
```start
local feld = {}

local function baueFeld()

end

```
```loesung
local feld = {}

local function baueFeld()
    for _, k in feld do k:Destroy() end
    table.clear(feld)
    for x = -2, 2 do
        for z = -2, 2 do
            local k = Instance.new("Part")
            k.Name = "Kachel"
            k.Size = Vector3.new(7.6, 1, 7.6)
            k.Position = Vector3.new(x * 8, 20, -30 + z * 8)
            k.Color = Color3.fromHSV((x + z + 4) / 10, 0.55, 1)
            k.Anchored = true
            k.Parent = workspace
            table.insert(feld, k)
        end
    end
end

while true do
    baueFeld()
    task.wait(0.5)
    local figur = game.Players.LocalPlayer.Character
    if figur then
        figur:PivotTo(CFrame.new(0, 25, -30))
    end
    task.wait(1)
    while #feld > 0 do
        local k = table.remove(feld, math.random(#feld))
        k.Color = Color3.fromRGB(255, 60, 60)
        task.wait(0.3)
        k:Destroy()
    end
    task.wait(1)
end
```
* `table.remove(feld, math.random(#feld))` zieht eine zufällige Kachel aus der Liste.
% szene frames:60
% test (function() local n = 0 for _, k in workspace:GetDescendants() do if k.Name == "Kachel" then n += 1 end end return n end)() == 25 | 25 Kacheln
% test workspace.Spieler.HumanoidRootPart.Position.Y > 21 | Die Figur steht oben
% szene frames:300
% test (function() local n = 0 for _, k in workspace:GetDescendants() do if k.Name == "Kachel" then n += 1 end end return n end)() < 18 | Nach und nach verschwinden sie
% szene frames:690
% test (function() local n = 0 for _, k in workspace:GetDescendants() do if k.Name == "Kachel" then n += 1 end end return n end)() >= 20 | Die nächste Runde beginnt mit neuen
% bild frames:230 cam:26,42,2,0,18,-30
### Fabrik-Tycoon | gross
!! Ein kompletter Tycoon, wie es ihn hundertfach in Roblox gibt, nur diesmal von dir.
~ `leaderstats` mit `Geld`, Start 50. Eine Fabrikhalle mit Boden und Wänden
~ Eine Maschine `Bohrer` wirft Erz auf ein Förderband, am Ende steht ein `Ofen`, der es in Geld verwandelt
~ Mindestens 6 Kaufplatten aus einer Tabelle, jede mit einem Schild für Name und Preis. Was noch nicht dran ist, sieht man nicht
~ Mindestens ein zweiter Bohrer und ein `Veredler` über dem Band, der den Wert verdoppelt und das Erz sichtbar verändert
~ Zu teuer: Die Platte wird kurz rot
~ Eine Anzeige zeigt das Geld **pro Sekunde**
~ Am Ende kann man etwas Großes kaufen, das zeigt: Ich habe es geschafft
```start
local Players = game:GetService("Players")
local Debris = game:GetService("Debris")
local spieler = Players.LocalPlayer

local function teil(name, ort, groesse, farbe, material)
    local p = Instance.new("Part")
    p.Name = name
    p.Position = ort
    p.Size = groesse
    p.Color = farbe
    p.Material = material or Enum.Material.SmoothPlastic
    p.Anchored = true
    p.Parent = workspace
    return p
end

local kaeufe = {
    {name = "Bohrer", preis = 0, ort = Vector3.new(-8, 0, -12)},
}

```
```loesung
local Players = game:GetService("Players")
local Debris = game:GetService("Debris")
local TweenService = game:GetService("TweenService")
local spieler = Players.LocalPlayer

local function teil(name, ort, groesse, farbe, material)
    local p = Instance.new("Part")
    p.Name = name
    p.Position = ort
    p.Size = groesse
    p.Color = farbe
    p.Material = material or Enum.Material.SmoothPlastic
    p.Anchored = true
    p.Parent = workspace
    return p
end

-- Geld
local stats = Instance.new("Folder")
stats.Name = "leaderstats"
stats.Parent = spieler
local geld = Instance.new("IntValue")
geld.Name = "Geld"
geld.Value = 50
geld.Parent = stats

-- Halle
local beton, stahl = Color3.fromRGB(176, 180, 188), Color3.fromRGB(72, 80, 98)
teil("Boden", Vector3.new(0, 0.2, -36), Vector3.new(76, 0.4, 56), beton, Enum.Material.Concrete)
teil("Rueckwand", Vector3.new(0, 9, -64), Vector3.new(76, 18, 1), Color3.fromRGB(206, 122, 84), Enum.Material.Brick)
for _, s in {-1, 1} do
    teil("Seite", Vector3.new(s * 38, 9, -36), Vector3.new(1, 18, 56), Color3.fromRGB(206, 122, 84), Enum.Material.Brick)
    for i = 0, 3 do
        teil("Pfeiler", Vector3.new(s * 37, 9.5, -12 - i * 16), Vector3.new(2, 19, 2), stahl, Enum.Material.Metal)
    end
end

-- Band und Ofen
local band = teil("Band", Vector3.new(0, 2.5, -52), Vector3.new(56, 1, 6), Color3.fromRGB(52, 56, 68))
band.AssemblyLinearVelocity = Vector3.new(11, 0, 0)
for i = -4, 4 do
    teil("Fuss", Vector3.new(i * 6.5, 1.2, -52), Vector3.new(1, 1.8, 5), stahl)
end
for _, z in {-48.6, -55.4} do
    teil("Kante", Vector3.new(0, 3.4, z), Vector3.new(56, 0.8, 0.6), Color3.fromRGB(240, 186, 60))
end
local ofen = teil("Ofen", Vector3.new(32, 4.5, -52), Vector3.new(9, 9, 10), Color3.fromRGB(84, 60, 62), Enum.Material.Brick)
local glut = teil("Glut", Vector3.new(27.6, 4.6, -52), Vector3.new(0.6, 4, 5.4), Color3.fromRGB(255, 130, 40), Enum.Material.Neon)
local licht = Instance.new("PointLight")
licht.Color = Color3.fromRGB(255, 140, 60)
licht.Range = 26
licht.Brightness = 2
licht.Parent = glut
glut.CanCollide = false

-- Geld pro Sekunde: alles, was in den letzten 5 Sekunden kam
local einnahmen = {}
glut.Touched:Connect(function(t)
    if t.Name ~= "Erz" or not t.Parent then return end
    local wert = t:GetAttribute("wert")
    geld.Value += wert
    table.insert(einnahmen, {zeit = os.clock(), wert = wert})
    t:Destroy()
end)

local gui = Instance.new("ScreenGui")
gui.Parent = spieler:WaitForChild("PlayerGui")
local anzeige = Instance.new("TextLabel")
anzeige.Name = "ProSekunde"
anzeige.Size = UDim2.fromOffset(260, 50)
anzeige.Position = UDim2.new(0.5, -130, 0, 18)
anzeige.BackgroundColor3 = Color3.fromRGB(28, 32, 44)
anzeige.TextColor3 = Color3.fromRGB(255, 214, 110)
anzeige.TextSize = 24
anzeige.Font = Enum.Font.GothamBold
anzeige.BorderSizePixel = 0
anzeige.Text = "0 pro Sekunde"
anzeige.Parent = gui
local ecke = Instance.new("UICorner")
ecke.CornerRadius = UDim.new(0, 14)
ecke.Parent = anzeige

-- Maschinen
local function bohrer(x, wert, farbe, pause)
    teil("Bohrer", Vector3.new(x, 11, -52), Vector3.new(6, 5, 6), farbe, Enum.Material.Metal)
    teil("Arm", Vector3.new(x, 11, -58), Vector3.new(2, 2, 11), stahl, Enum.Material.Metal)
    teil("Trichter", Vector3.new(x, 8, -52), Vector3.new(3, 1.4, 3), stahl, Enum.Material.Metal)
    task.spawn(function()
        while true do
            local erz = Instance.new("Part")
            erz.Name = "Erz"
            erz.Size = Vector3.new(1.8, 1.8, 1.8)
            erz.Position = Vector3.new(x, 6.2, -52)
            erz.Color = farbe
            erz:SetAttribute("wert", wert)
            erz.Parent = workspace
            Debris:AddItem(erz, 20)
            task.wait(pause)
        end
    end)
end

local function veredler(x, farbe)
    for _, z in {-48, -56} do
        teil("Veredler", Vector3.new(x, 5, z), Vector3.new(3, 9, 1), stahl, Enum.Material.Metal)
    end
    teil("Veredler", Vector3.new(x, 10, -52), Vector3.new(3, 1.4, 9), stahl, Enum.Material.Metal)
    local strahl = teil("Strahl", Vector3.new(x, 6, -52), Vector3.new(0.6, 6.4, 7), farbe, Enum.Material.Neon)
    strahl.Transparency = 0.6
    strahl.CanCollide = false
    local schon = {}
    strahl.Touched:Connect(function(t)
        if t.Name ~= "Erz" or schon[t] then return end
        schon[t] = true
        t:SetAttribute("wert", t:GetAttribute("wert") * 2)
        t.Color = farbe
        t.Material = Enum.Material.Neon
    end)
end

local function rakete()
    local mitte = Vector3.new(0, 0, -30)
    local rumpf = teil("Rakete", mitte + Vector3.new(0, 11, 0), Vector3.new(18, 6, 6), Color3.fromRGB(244, 244, 248), Enum.Material.Metal)
    rumpf.Shape = Enum.PartType.Cylinder
    rumpf.CFrame = CFrame.new(rumpf.Position) * CFrame.Angles(0, 0, math.rad(90))
    local spitze = teil("Spitze", mitte + Vector3.new(0, 21, 0), Vector3.new(6, 6, 6), Color3.fromRGB(222, 72, 64))
    spitze.Shape = Enum.PartType.Ball
    for i = 1, 4 do
        local f = teil("Flosse", mitte, Vector3.new(0.6, 6, 4), Color3.fromRGB(222, 72, 64))
        f.CFrame = CFrame.new(mitte + Vector3.new(0, 4, 0)) * CFrame.Angles(0, i * math.pi / 2, 0) * CFrame.new(0, 0, 4)
    end
    local feuer = Instance.new("Fire")
    feuer.Size = 12
    feuer.Parent = teil("Duese", mitte + Vector3.new(0, 1.4, 0), Vector3.new(3, 1, 3), stahl)
    print("Du hast es geschafft: Die Rakete steht!")
end

-- Alles, was man kaufen kann
local kaeufe = {
    {name = "Kupferbohrer", preis = 0, platz = Vector3.new(0, 0, -16), tu = function() bohrer(-22, 5, Color3.fromRGB(214, 130, 84), 1.4) end},
    {name = "Eisenbohrer", preis = 60, platz = Vector3.new(-14, 0, -26), braucht = "Kupferbohrer", tu = function() bohrer(-14, 8, Color3.fromRGB(196, 204, 216), 1.4) end},
    {name = "Veredler", preis = 150, platz = Vector3.new(14, 0, -26), braucht = "Kupferbohrer", tu = function() veredler(6, Color3.fromRGB(80, 220, 230)) end},
    {name = "Goldbohrer", preis = 400, platz = Vector3.new(-14, 0, -36), braucht = "Eisenbohrer", tu = function() bohrer(-6, 20, Color3.fromRGB(255, 204, 70), 1.4) end},
    {name = "Turbo-Band", preis = 600, platz = Vector3.new(14, 0, -36), braucht = "Veredler", tu = function()
        band.AssemblyLinearVelocity = Vector3.new(20, 0, 0)
        band.Color = Color3.fromRGB(60, 120, 150)
    end},
    {name = "Super-Veredler", preis = 1200, platz = Vector3.new(24, 0, -26), braucht = "Turbo-Band", tu = function() veredler(16, Color3.fromRGB(240, 90, 200)) end},
    {name = "Rakete", preis = 5000, platz = Vector3.new(0, 0, -20), braucht = "Super-Veredler", tu = rakete},
}

local platteFuer
local function freischalten(nach)
    for _, k in kaeufe do
        if k.braucht == nach then platteFuer(k) end
    end
end

function platteFuer(k)
    local gruen = Color3.fromRGB(84, 206, 122)
    local p = teil("Platte " .. k.name, k.platz + Vector3.new(0, 0.7, 0), Vector3.new(6, 0.6, 6), gruen, Enum.Material.Neon)
    local schild = Instance.new("BillboardGui")
    schild.Size = UDim2.fromOffset(170, 56)
    schild.StudsOffset = Vector3.new(0, 4, 0)
    local text = Instance.new("TextLabel")
    text.Size = UDim2.fromScale(1, 1)
    text.Text = `{k.name}\n{if k.preis == 0 then "gratis" else k.preis .. " Geld"}`
    text.TextSize = 18
    text.Font = Enum.Font.GothamBold
    text.TextColor3 = Color3.new(1, 1, 1)
    text.TextStrokeTransparency = 0
    text.BackgroundTransparency = 1
    text.Parent = schild
    schild.Parent = p

    p.Touched:Connect(function(t)
        if not Players:GetPlayerFromCharacter(t.Parent) or not p.Parent then return end
        if geld.Value < k.preis then
            p.Color = Color3.fromRGB(230, 70, 70)
            task.wait(0.6)
            p.Color = gruen
            return
        end
        geld.Value -= k.preis
        p:Destroy()
        k.tu()
        freischalten(k.name)
    end)
end
freischalten(nil)

while true do
    task.wait(0.5)
    local summe = 0
    for i = #einnahmen, 1, -1 do
        if os.clock() - einnahmen[i].zeit > 5 then
            table.remove(einnahmen, i)
        else
            summe += einnahmen[i].wert
        end
    end
    anzeige.Text = `{math.round(summe / 5)} pro Sekunde`
end
```
* Bau zuerst den kleinsten Kreislauf, der läuft: ein Bohrer, ein Band, ein Ofen. Dann erst kaufen, dann verschönern.
* Jeder Eintrag der Tabelle bekommt eine Funktion `tu`. Die Platte ruft sie nach dem Bezahlen auf.
* Der Veredler merkt sich, welches Erz schon durch ist, sonst verdoppelt er es mehrmals.
% test game.Players.Spieler.leaderstats.Geld.Value == 50 | Es beginnt mit 50 Geld
% test (function() local n = 0 for _, g in workspace:GetDescendants() do if g:IsA("BillboardGui") then n += 1 end end return n >= 1 end)() | Kaufplatten haben Schilder
% code /braucht/ | Neues wird nach und nach freigeschaltet
% code /BillboardGui/ | Schilder schweben über den Platten
% szene W:5-300 frames:900
% test (function() for _, p in workspace:GetDescendants() do if p.Name:find("ohrer") then return true end end end)() | Der erste Bohrer lässt sich kaufen
% test game.Players.Spieler.leaderstats.Geld.Value ~= 50 | Es kommt Geld herein
% bild W:5-62 S:70-100 frames:560 cam:30,24,6,-4,3,-46
### Die Insel | gross
!! Dein Meisterwerk: ein kleines Abenteuer mit eigener Insel, Tag und Nacht, Sammeln, Händler, Gegnern und einem Ziel. Alles, was du gelernt hast, in einem Spiel.
~ Eine Insel aus `math.noise` mit Strand, Wiese, Bergen, Wasser und mindestens 15 Bäumen
~ Tag und Nacht wechseln. Nachts leuchten die Laternen am Lager
~ 12 leuchtende `Kristall`e, die sich drehen. Einsammeln zählt in `leaderstats`
~ Nachts kommen `Schatten`: Sie jagen dich, aber nicht ins Licht des Lagers. Am Tag verschwinden sie
~ Ein Händler im Lager verkauft gegen Kristalle ein Upgrade (schneller laufen)
~ Oben steht immer die aktuelle Aufgabe. Wer alle Kristalle hat, öffnet das `Portal` und gewinnt
```start
local Players = game:GetService("Players")
local RunService = game:GetService("RunService")
local Lighting = game:GetService("Lighting")
local spieler = Players.LocalPlayer

workspace.Baseplate:Destroy()
local LAGER = Vector3.new(0, 0, 0)

local function hoehe(x, z)
    return 0
end

```
```loesung
local Players = game:GetService("Players")
local RunService = game:GetService("RunService")
local Lighting = game:GetService("Lighting")
local spieler = Players.LocalPlayer

workspace.Baseplate:Destroy()
local FELD, WEITE, SAAT = 5, 19, 11
local LAGER_RADIUS = 20

local function teil(name, ort, groesse, farbe, material, eltern)
    local p = Instance.new("Part")
    p.Name = name
    p.Position = ort
    p.Size = groesse
    p.Color = farbe
    p.Material = material or Enum.Material.SmoothPlastic
    p.Anchored = true
    p.Parent = eltern or workspace
    return p
end

-- Insel ---------------------------------------------------------------
local function hoehe(x, z)  -- x und z in Studs
    local d = math.sqrt(x * x + z * z)
    local rand = d / (WEITE * FELD)
    local h = 5 + math.noise(x / 42, z / 42, SAAT) * 16 + math.noise(x / 17, z / 17, SAAT) * 3 - rand ^ 3 * 24
    local lager = math.clamp((d - 14) / 14, 0, 1)  -- in der Mitte flach
    return h * lager
end

local inselOrdner = Instance.new("Folder")
inselOrdner.Name = "Insel"
inselOrdner.Parent = workspace

for ix = -WEITE, WEITE do
    for iz = -WEITE, WEITE do
        local x, z = ix * FELD, iz * FELD
        if x * x + z * z < (WEITE * FELD) ^ 2 then
            local h = math.round(hoehe(x, z) * 2) / 2
            local farbe, material = Color3.fromRGB(106, 162, 84), Enum.Material.Grass
            if h < -4 then farbe, material = Color3.fromRGB(230, 210, 156), Enum.Material.Sand
            elseif h > 11 then farbe, material = Color3.fromRGB(236, 240, 244), Enum.Material.Snow
            elseif h > 7.5 then farbe, material = Color3.fromRGB(134, 134, 142), Enum.Material.Slate end
            teil("Land", Vector3.new(x, h - 12, z), Vector3.new(FELD, 24, FELD), farbe, material, inselOrdner)
        end
    end
end
local wasser = teil("Wasser", Vector3.new(0, -10, 0), Vector3.new(700, 7, 700), Color3.fromRGB(52, 134, 178), Enum.Material.Water)
wasser.Transparency = 0.25
wasser.Touched:Connect(function(t)
    local h = t.Parent:FindFirstChild("Humanoid")
    if h then h.Health = 0 end
end)

local zufall = Random.new(5)
local function platz(von, bis)  -- eine trockene Stelle auf der Insel
    while true do
        local w, d = zufall:NextNumber(0, math.pi * 2), zufall:NextNumber(von, bis)
        local x, z = math.cos(w) * d, math.sin(w) * d
        local h = hoehe(x, z)
        if h > -3 and h < 9 then return Vector3.new(x, h, z) end
    end
end

for i = 1, 34 do
    local ort = platz(26, 84)
    local g = zufall:NextNumber(0.8, 1.4)
    teil("Baum", ort + Vector3.new(0, 3 * g, 0), Vector3.new(1.1 * g, 8 * g, 1.1 * g), Color3.fromRGB(112, 80, 56), Enum.Material.Wood, inselOrdner)
    for k = 0, 2 do
        local krone = teil("Krone", ort + Vector3.new(0, (6.5 + k * 2) * g, 0), Vector3.one * (6.4 - k * 1.5) * g, Color3.fromRGB(58 + k * 18, 124 + k * 16, 74), Enum.Material.Grass, inselOrdner)
        krone.Shape = Enum.PartType.Ball
    end
end

-- Lager ---------------------------------------------------------------
for i = 1, 5 do
    local w = i / 5 * math.pi * 2
    local s = CFrame.new(math.cos(w) * 0.9, 0.7, 8 + math.sin(w) * 0.9) * CFrame.Angles(0, -w, math.rad(60))
    teil("Scheit", s.Position, Vector3.new(3, 0.7, 0.7), Color3.fromRGB(96, 66, 46), Enum.Material.Wood).CFrame = s
end
local flamme = teil("Lagerfeuer", Vector3.new(0, 1.2, 8), Vector3.new(1, 1, 1), Color3.fromRGB(255, 140, 50), Enum.Material.Neon)
flamme.CanCollide = false
local feuer = Instance.new("Fire")
feuer.Size = 8
feuer.Parent = flamme

local lichter = {}
for i = 1, 4 do
    local w = i / 4 * math.pi * 2 + math.pi / 4
    local ort = Vector3.new(math.cos(w) * 13, 0, math.sin(w) * 13)
    teil("Pfosten", ort + Vector3.new(0, 4, 0), Vector3.new(0.8, 8, 0.8), Color3.fromRGB(70, 58, 54), Enum.Material.Wood)
    local lampe = teil("Laterne", ort + Vector3.new(0, 8.8, 0), Vector3.new(1.8, 1.8, 1.8), Color3.fromRGB(255, 206, 120), Enum.Material.Neon)
    local l = Instance.new("PointLight")
    l.Range = 34
    l.Brightness = 2.2
    l.Color = Color3.fromRGB(255, 184, 104)
    l.Parent = lampe
    table.insert(lichter, l)
end

local haendler = teil("Haendler", Vector3.new(-10, 3, -3), Vector3.new(3, 6, 2.4), Color3.fromRGB(122, 84, 150))
local kopf = teil("Kopf", Vector3.new(-10, 7.2, -3), Vector3.new(2.4, 2.4, 2.4), Color3.fromRGB(236, 196, 156))
kopf.Shape = Enum.PartType.Ball
teil("Theke", Vector3.new(-7, 1.6, -3), Vector3.new(1.6, 3.2, 7), Color3.fromRGB(150, 108, 72), Enum.Material.WoodPlanks)

local portal = Instance.new("Model")
portal.Name = "Portal"
portal.Parent = workspace
for i = 0, 11 do
    local w = i / 12 * math.pi * 2
    local s = teil("Stein", Vector3.new(), Vector3.new(3, 3.4, 2), Color3.fromRGB(120, 124, 136), Enum.Material.Slate, portal)
    s.CFrame = CFrame.new(10, 7 + math.sin(w) * 6, -9) * CFrame.Angles(0, math.rad(-30), 0) * CFrame.new(math.cos(w) * 6, 0, 0) * CFrame.Angles(0, 0, w)
end
local tor = teil("Tor", Vector3.new(10, 7, -9), Vector3.new(0.6, 9.6, 9.6), Color3.fromRGB(40, 44, 60), Enum.Material.Glass, portal)
tor.Shape = Enum.PartType.Cylinder
tor.CFrame = CFrame.new(10, 7, -9) * CFrame.Angles(0, math.rad(60), 0)
tor.CanCollide = false
tor.Transparency = 0.4

-- Anzeige -------------------------------------------------------------
local stats = Instance.new("Folder")
stats.Name = "leaderstats"
stats.Parent = spieler
local kristalle = Instance.new("IntValue")
kristalle.Name = "Kristalle"
kristalle.Parent = stats

local gui = Instance.new("ScreenGui")
gui.Parent = spieler:WaitForChild("PlayerGui")
local aufgabe = Instance.new("TextLabel")
aufgabe.Name = "Aufgabe"
aufgabe.Size = UDim2.fromOffset(440, 48)
aufgabe.Position = UDim2.new(0.5, -220, 0, 16)
aufgabe.BackgroundColor3 = Color3.fromRGB(24, 30, 42)
aufgabe.BackgroundTransparency = 0.15
aufgabe.BorderSizePixel = 0
aufgabe.TextColor3 = Color3.fromRGB(240, 244, 250)
aufgabe.TextSize = 20
aufgabe.Font = Enum.Font.GothamBold
aufgabe.Parent = gui
local ecke = Instance.new("UICorner")
ecke.CornerRadius = UDim.new(0, 24)
ecke.Parent = aufgabe

local ANZAHL = 12
local gesammelt, offen, gewonnen = 0, false, false
local function neueAufgabe()
    if gewonnen then aufgabe.Text = "Du hast die Insel gerettet!"
    elseif offen then aufgabe.Text = "Geh durch das Portal am Lager"
    else aufgabe.Text = `Finde die Kristalle: {gesammelt} von {ANZAHL}` end
end
neueAufgabe()

-- Kristalle -----------------------------------------------------------
local alleKristalle = {}
for i = 1, ANZAHL do
    local ort = platz(28, 78)
    local k = teil("Kristall", ort + Vector3.new(0, 3, 0), Vector3.new(1.8, 3, 1.8), Color3.fromHSV(0.48 + i * 0.012, 0.6, 1), Enum.Material.Neon)
    k.CanCollide = false
    local l = Instance.new("PointLight")
    l.Range = 12
    l.Color = k.Color
    l.Parent = k
    alleKristalle[k] = i
    k.Touched:Connect(function(t)
        if not Players:GetPlayerFromCharacter(t.Parent) or not k.Parent then return end
        alleKristalle[k] = nil
        k:Destroy()
        gesammelt += 1
        kristalle.Value += 1
        if gesammelt == ANZAHL then
            offen = true
            tor.Color = Color3.fromRGB(110, 230, 255)
            tor.Material = Enum.Material.Neon
        end
        neueAufgabe()
    end)
end

tor.Touched:Connect(function(t)
    if offen and not gewonnen and Players:GetPlayerFromCharacter(t.Parent) then
        gewonnen = true
        neueAufgabe()
        print("Gewonnen!")
    end
end)

-- Händler -------------------------------------------------------------
local tempo = 18
local hinweis = Instance.new("ProximityPrompt")
hinweis.ObjectText = "Schnelle Stiefel"
hinweis.ActionText = "Kaufen (3 Kristalle)"
hinweis.MaxActivationDistance = 9
hinweis.Parent = haendler
hinweis.Triggered:Connect(function()
    if kristalle.Value < 3 then
        aufgabe.Text = "Händler: Komm mit 3 Kristallen wieder!"
        task.delay(2, neueAufgabe)
        return
    end
    kristalle.Value -= 3
    tempo = 28
    spieler.Character.Humanoid.WalkSpeed = tempo
    hinweis.Enabled = false
end)
spieler.CharacterAdded:Connect(function(figur)
    figur:WaitForChild("Humanoid").WalkSpeed = tempo
end)

-- Schatten ------------------------------------------------------------
local schatten = {}
local function neuerSchatten()
    local ort = platz(45, 80)
    local s = teil("Schatten", ort + Vector3.new(0, 3, 0), Vector3.new(3, 6, 3), Color3.fromRGB(26, 22, 44))
    s.Transparency = 0.25
    s.CanCollide = false
    for _, x in {-0.7, 0.7} do
        local auge = teil("Auge", s.Position, Vector3.new(0.5, 0.5, 0.3), Color3.fromRGB(255, 70, 90), Enum.Material.Neon, s)
        auge.CanCollide = false
        auge:SetAttribute("x", x)
    end
    table.insert(schatten, s)
end

-- Alles, was in jedem Bild passiert -----------------------------------
Lighting.ClockTime = 15
Lighting.FogEnd = 320
local zeit, biss = 0, 0
RunService.Heartbeat:Connect(function(dt)
    zeit += dt
    biss -= dt
    Lighting.ClockTime = (Lighting.ClockTime + dt * 0.35) % 24
    local nacht = Lighting.ClockTime > 18.5 or Lighting.ClockTime < 5.5
    Lighting.FogColor = if nacht then Color3.fromRGB(20, 26, 50) else Color3.fromRGB(190, 214, 230)
    for _, l in lichter do l.Enabled = nacht end

    for k, i in alleKristalle do
        k.CFrame = CFrame.new(k.Position) * CFrame.Angles(0, zeit * 1.5 + i, 0.3)
    end

    if nacht and #schatten < 5 and math.random() < dt then neuerSchatten() end
    if not nacht and #schatten > 0 then
        for _, s in schatten do s:Destroy() end
        table.clear(schatten)
    end

    local figur = spieler.Character
    if not figur or figur.Humanoid.Health <= 0 then return end
    local ort = figur:GetPivot().Position
    for _, s in schatten do
        local weg = (ort - s.Position) * Vector3.new(1, 0, 1)
        if weg.Magnitude > 2.5 then
            local neu = s.Position + weg.Unit * 11 * dt
            local lager = (neu * Vector3.new(1, 0, 1)).Magnitude
            if lager > LAGER_RADIUS then  -- das Licht hält sie fern
                neu = Vector3.new(neu.X, hoehe(neu.X, neu.Z) + 3.4 + math.sin(zeit * 3 + neu.X) * 0.4, neu.Z)
                s.CFrame = CFrame.lookAt(neu, Vector3.new(ort.X, neu.Y, ort.Z))
            end
        elseif biss <= 0 then
            biss = 0.6
            figur.Humanoid:TakeDamage(18)
        end
        for _, auge in s:GetChildren() do
            auge.CFrame = s.CFrame * CFrame.new(auge:GetAttribute("x"), 1.6, -1.5)
        end
    end
end)
```
* Fang mit der Insel an und lauf darauf herum. Füge dann ein System nach dem anderen dazu und probiere jedes aus, bevor das nächste kommt.
* Eine Funktion `hoehe(x, z)` hilft überall: beim Boden, bei Bäumen, Kristallen und Schatten.
* Halte die Mitte der Insel flach, damit das Lager Platz hat.
* Eine Funktion `neueAufgabe()`, die den Text aus dem Spielstand berechnet, wird einfach nach jeder Änderung aufgerufen.
% test (function() local n = 0 for _, p in workspace:GetDescendants() do if p.Name == "Kristall" then n += 1 end end return n end)() == 12 | 12 Kristalle liegen bereit
% test (function() local n = 0 for _, p in workspace:GetDescendants() do if p.Name == "Baum" then n += 1 end end return n end)() >= 15 | Mindestens 15 Bäume
% test workspace:FindFirstChild("Portal", true) ~= nil | Es gibt ein Portal
% code /math\.noise/ | Die Insel entsteht aus `math.noise`
% code /ClockTime/ | Tag und Nacht wechseln
% code /ProximityPrompt/ | Es gibt einen Händler
% szene geh:Kristall@30 frames:60
% test (function() for _, v in game.Players.Spieler.leaderstats:GetChildren() do if v.Value == 1 then return true end end end)() | Einsammeln zählt
% bild frames:40 cam:62,46,66,0,0,-8
