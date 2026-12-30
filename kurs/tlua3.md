# Roblox-Werte
Orte, Farben und Größen: die besonderen Typen von Roblox.
## Vector3
`Vector3.new(x, y, z)` ist ein Punkt oder eine Richtung im Raum. **Y ist oben**. Man kann Vektoren addieren, mit Zahlen malnehmen und vergleichen. Mit `.X`, `.Y`, `.Z` kommst du an die Teile, ändern kannst du sie nicht.
```demo
local a = Vector3.new(1, 5, 0)
local b = Vector3.new(2, 0, 3)
print(a + b)
print(a * 2)
print(a.Y)
```
?? Welche Achse zeigt in Roblox nach oben?
+ Y
- Z
- X
= In der Unreal Engine ist es dagegen Z.
!! Ein Teil steht bei `Vector3.new(10, 3, -5)`. Gib den Ort aus, der 7 Studs höher liegt.
```loesung
print(Vector3.new(10, 3, -5) + Vector3.new(0, 7, 0))
```
% code /Vector3\.new\(/ | Rechne mit Vector3
## Abstand mit Magnitude
`.Magnitude` ist die Länge eines Vektors. Ziehst du zwei Orte voneinander ab, ist die Länge davon der **Abstand**. Das ist die wichtigste Rechnung für Gegner, Türen und Fallen.
```demo
local spieler = Vector3.new(0, 0, 0)
local truhe = Vector3.new(3, 0, 4)
local abstand = (truhe - spieler).Magnitude  --» Klammern nicht vergessen
print(abstand)
print(abstand < 10)
```
?? Wie berechnest du den Abstand von a und b?
+ `(a - b).Magnitude`
- `a - b.Magnitude`
- `a.Magnitude - b.Magnitude`
= Erst abziehen, dann die Länge nehmen.
!! `local gegner = Vector3.new(20, 0, 15)` und `local ich = Vector3.new(8, 0, 6)`. Gib `Angriff` aus, wenn der Abstand kleiner als 16 ist, sonst `Warten`.
```start
local gegner = Vector3.new(20, 0, 15)
local ich = Vector3.new(8, 0, 6)
```
```loesung
local gegner = Vector3.new(20, 0, 15)
local ich = Vector3.new(8, 0, 6)
if (gegner - ich).Magnitude < 16 then
    print("Angriff")
else
    print("Warten")
end
```
% code /Magnitude/ | Benutze Magnitude
## Richtung mit Unit
`.Unit` macht einen Vektor genau 1 lang, die Richtung bleibt. So bekommst du „Richtung zum Ziel“ und kannst sie mit einem Tempo malnehmen. Vorsicht: Bei Länge 0 kommt Unsinn (nan) heraus.
```demo
local von = Vector3.new(0, 0, 0)
local nach = Vector3.new(0, 0, 50)
local richtung = (nach - von).Unit
print(richtung)
print(von + richtung * 16)  --» 16 Studs in Richtung Ziel
```
?? Wie lang ist `v.Unit`?
+ 1
- So lang wie v
- 0
= Nur die Richtung bleibt übrig.
!! Eine Kugel fliegt von (0, 5, 0) nach (30, 5, 40) mit Tempo 10 pro Sekunde. Gib ihren Ort nach 1 Sekunde aus.
```loesung
local von = Vector3.new(0, 5, 0)
local nach = Vector3.new(30, 5, 40)
print(von + (nach - von).Unit * 10)
```
% code /\.Unit/ | Benutze Unit
## Lerp: dazwischen
`a:Lerp(b, 0.5)` liefert den Punkt auf halbem Weg. 0 ist a, 1 ist b. Das geht mit Vector3, Color3, CFrame und UDim2. Weiche Bewegungen und Farbverläufe bestehen aus vielen kleinen Lerps.
```demo
local a = Vector3.new(0, 0, 0)
local b = Vector3.new(10, 20, 0)
print(a:Lerp(b, 0.5))
for t = 0, 1, 0.25 do
    print(a:Lerp(b, t).X)
end
```
?? Was ist `a:Lerp(b, 1)`?
+ b
- a
- Die Mitte
= 1 heißt ganz am Ziel.
!! Gib den Punkt aus, der auf 80 Prozent des Weges von (0, 0, 0) nach (100, 50, 0) liegt.
```loesung
print(Vector3.new(0, 0, 0):Lerp(Vector3.new(100, 50, 0), 0.8))
```
% code /:Lerp\(/ | Benutze Lerp
## Dot: schaut er mich an?
`a:Dot(b)` von zwei Richtungen ist 1, wenn sie gleich zeigen, 0 im rechten Winkel und -1, wenn sie entgegengesetzt sind. Damit merkst du, ob ein Gegner den Spieler **sieht**.
```demo
local blick = Vector3.new(0, 0, -1)
print(blick:Dot(Vector3.new(0, 0, -1)))  --» Genau davor
print(blick:Dot(Vector3.new(1, 0, 0)))  --» Zur Seite
print(blick:Dot(Vector3.new(0, 0, 1)))  --» Dahinter
```
?? Dot ist 0.9. Wo ist der Spieler?
+ Fast genau vor dem Gegner
- Hinter ihm
- Weit weg
= Nahe an 1 heißt: fast dieselbe Richtung.
!! Schreibe `sieht(blick, ich, ziel)`: wahr, wenn das Dot aus blick und der Richtung zum Ziel größer als 0.5 ist. Gib es für Blick (0, 0, -1), ich (0, 0, 0) und die Ziele (0, 0, -10) und (0, 0, 10) aus.
```loesung
local function sieht(blick, ich, ziel)
    return blick:Dot((ziel - ich).Unit) > 0.5
end
local b, i = Vector3.new(0, 0, -1), Vector3.new(0, 0, 0)
print(sieht(b, i, Vector3.new(0, 0, -10)))
print(sieht(b, i, Vector3.new(0, 0, 10)))
```
% code /:Dot\(/ | Benutze Dot
## CFrame: Ort und Drehung
Ein `CFrame` ist Ort **und** Drehung in einem. `CFrame.new(x, y, z)` hat keine Drehung. `.Position` ist der Ort, `.LookVector` die Richtung nach vorn. Vorn ist in Roblox **minus Z**.
```demo
local cf = CFrame.new(0, 5, 0)
print(cf.Position)
print(cf.LookVector)  --» Vorne: 0, 0, -1
print((cf + Vector3.new(0, 10, 0)).Position)
```
?? Was hat ein CFrame, was ein Vector3 nicht hat?
+ Eine Drehung
- Eine Farbe
- Eine Größe
= Darum benutzt man ihn zum Ausrichten.
!! Gib den Ort aus, der 10 Studs **vor** `CFrame.new(5, 0, 0)` liegt (Position plus LookVector mal 10).
```loesung
local cf = CFrame.new(5, 0, 0)
print(cf.Position + cf.LookVector * 10)
```
% code /LookVector/ | Benutze LookVector
## CFrame multiplizieren
`cf * CFrame.new(0, 0, -5)` bewegt 5 nach vorn, **aus Sicht des Teils**. `cf * CFrame.Angles(0, math.rad(90), 0)` dreht um die eigene Achse. Die Reihenfolge ist wichtig: erst drehen, dann gehen ist etwas anderes als umgekehrt.
```demo
local start = CFrame.new(0, 0, 0)
local gedreht = start * CFrame.Angles(0, math.rad(90), 0)
local vor = gedreht * CFrame.new(0, 0, -5)  --» Vorwärts, aus neuer Sicht
print(math.round(vor.X), math.round(vor.Z))
```
?? Was bewirkt `cf * CFrame.new(0, 3, 0)`?
+ 3 Studs nach oben, aus Sicht des Teils
- Immer 3 nach oben in der Welt
- Drehung um 3 Grad
= Ist das Teil gekippt, ist auch sein Oben gekippt.
!! Starte bei `CFrame.new(0, 0, 0)`, geh 10 vor, dreh dich um 180 Grad (Y), geh 4 vor. Gib X und Z gerundet aus.
```loesung
local cf = CFrame.new(0, 0, 0)
cf *= CFrame.new(0, 0, -10)
cf *= CFrame.Angles(0, math.rad(180), 0)
cf *= CFrame.new(0, 0, -4)
print(math.round(cf.X), math.round(cf.Z))
```
% code /CFrame\.Angles\(/ | Dreh mit CFrame.Angles
## Zu etwas hinschauen
`CFrame.lookAt(von, nach)` steht bei `von` und schaut zu `nach`. Damit drehen sich Türme zum Gegner und Kameras zum Spieler.
```demo
local turm = Vector3.new(0, 0, 0)
local ziel = Vector3.new(10, 0, 0)
local cf = CFrame.lookAt(turm, ziel)
print(cf.LookVector)  --» Zeigt nach +X
```
?? Was sind die beiden Argumente von `lookAt`?
+ Wo es steht und wohin es schaut
- Ort und Winkel
- Zwei Winkel
= Beide sind Vector3.
!! Ein Turm bei (0, 10, 0) schaut zu (0, 0, -10). Gib den Y-Wert seines LookVector auf 2 Stellen gerundet aus.
```loesung
local cf = CFrame.lookAt(Vector3.new(0, 10, 0), Vector3.new(0, 0, -10))
print(math.round(cf.LookVector.Y * 100) / 100)
```
% code /CFrame\.(lookAt|new)\(/ | Benutze CFrame.lookAt
## Aus Sicht eines Teils
`cf:PointToObjectSpace(punkt)` rechnet einen Punkt der Welt um: Wie liegt er **von mir aus**? Ist Z dabei negativ, liegt er vor mir. X größer als 0 heißt rechts. `PointToWorldSpace` geht zurück.
```demo
local tuer = CFrame.new(10, 0, 0) * CFrame.Angles(0, math.rad(90), 0)
local spieler = Vector3.new(5, 0, 0)
local lokal_ = tuer:PointToObjectSpace(spieler)
print(math.round(lokal_.X), math.round(lokal_.Z))
print(lokal_.Z < 0 and "vor der Tür" or "dahinter")
```
?? Wozu ist das gut?
+ Um zu wissen, auf welcher Seite einer Tür jemand steht
- Um Teile zu färben
- Um die Größe zu ändern
= Egal, wie die Tür gedreht ist.
!! `local ich = CFrame.new(0, 0, 0)` und das Ziel ist (4, 0, -2). Gib `rechts` oder `links` aus.
```start
local ich = CFrame.new(0, 0, 0)
```
```loesung
local ich = CFrame.new(0, 0, 0)
local p = ich:PointToObjectSpace(Vector3.new(4, 0, -2))
print(if p.X > 0 then "rechts" else "links")
```
% code /PointToObjectSpace\(/ | Benutze PointToObjectSpace
## Color3
Farben bestehen aus Rot, Grün und Blau. `Color3.fromRGB(255, 0, 0)` zählt bis 255, `Color3.new(1, 0, 0)` bis 1. **Die Verwechslung** ist ein Klassiker: `Color3.new(255, 0, 0)` ist nicht richtig. `fromHSV` wählt über den Farbkreis, gut für Regenbogen.
```demo
local rot = Color3.fromRGB(255, 0, 0)
print(rot)
print(Color3.fromHex("#00ff00"))
print(rot:Lerp(Color3.new(0, 0, 1), 0.5))  --» Zwischen Rot und Blau
print(Color3.fromHSV(0.5, 1, 1):ToHex())  --» Halb um den Farbkreis
```
?? Welche Zeile ist richtig für kräftiges Grün?
+ `Color3.fromRGB(0, 255, 0)`
- `Color3.new(0, 255, 0)`
- `Color3.fromRGB(0, 1, 0)`
= new will Werte von 0 bis 1.
!! Lebensfarbe: Schreibe `farbe(anteil)`, die zwischen Rot (0) und Grün (1) mischt. Gib `farbe(0.5):ToHex()` und `farbe(1):ToHex()` aus.
```loesung
local function farbe(anteil)
    return Color3.fromRGB(255, 0, 0):Lerp(Color3.fromRGB(0, 255, 0), anteil)
end
print(farbe(0.5):ToHex())
print(farbe(1):ToHex())
```
% code /:Lerp\(/ | Mische mit Lerp
## UDim2: Größen auf dem Bildschirm
Oberflächen haben Größen aus **Scale** (Anteil vom Bildschirm, 0 bis 1) und **Offset** (Pixel). `UDim2.new(0.5, 10, 0, 50)` heißt: halbe Breite plus 10 Pixel, 50 Pixel hoch. `fromScale` und `fromOffset` sind Kurzformen.
```demo
local u = UDim2.new(0.5, 10, 0, 50)
print(u)
print(u.X.Scale, u.X.Offset)
print(UDim2.fromScale(1, 0.2))
print(UDim2.fromOffset(200, 80))
```
?? Womit passt sich ein Knopf an Handy und PC an?
+ Mit Scale
- Mit Offset
- Mit beidem gleich
= Offset ist überall gleich viele Pixel, auf dem Handy also riesig.
!! Schreibe `breite(u, bildschirm)`, die die Breite in Pixeln liefert (Scale mal Bildschirm plus Offset). Gib sie für `UDim2.new(0.25, 20, 0, 0)` und 1000 aus.
```loesung
local function breite(u, bildschirm)
    return u.X.Scale * bildschirm + u.X.Offset
end
print(breite(UDim2.new(0.25, 20, 0, 0), 1000))
```
% test breite(UDim2.fromOffset(5, 0), 800) == 5 | Reiner Offset hängt nicht vom Bildschirm ab
## Enum
Roblox hat feste Auswahllisten, die **Enums**: `Enum.Material.Neon`, `Enum.KeyCode.E`, `Enum.EasingStyle.Quad`. Tippst du etwas, das es nicht gibt, bekommst du sofort einen Fehler.
```demo
local m = Enum.Material.Neon
print(m)
print(m.Name)
print(Enum.KeyCode.E == Enum.KeyCode.E)
```
?? Wofür ist `Enum.KeyCode`?
+ Für Tasten auf der Tastatur
- Für Geheimcodes
- Für Türen
= Zum Beispiel Enum.KeyCode.Space für die Leertaste.
!! Gib den Namen von `Enum.Material.Grass` aus und darunter, ob er gleich `"Grass"` ist.
```loesung
print(Enum.Material.Grass.Name)
print(Enum.Material.Grass.Name == "Grass")
```
% code /Enum\.Material/ | Benutze Enum.Material
### Umlaufbahn
Lass einen Mond um einen Planeten kreisen, erst mal nur als Zahlen.
!! Schreibe `mond(grad, radius, mitte)`: der Ort auf dem Kreis um `mitte` (Vector3), X mit cos, Z mit sin. Gib für 0, 90, 180 und 270 Grad, Radius 10 und Mitte (100, 5, 0) X und Z gerundet aus, je eine Zeile.
```loesung
local function mond(grad, radius, mitte)
    local w = math.rad(grad)
    return mitte + Vector3.new(math.cos(w) * radius, 0, math.sin(w) * radius)
end
for grad = 0, 270, 90 do
    local p = mond(grad, 10, Vector3.new(100, 5, 0))
    print(math.round(p.X), math.round(p.Z))
end
```
~ Grad in Radiant umwandeln
~ cos für X, sin für Z, beides mal Radius
~ Zur Mitte dazuzählen
* `mitte + Vector3.new(...)` verschiebt den Kreis.
% test math.round(mond(0, 5, Vector3.new(0, 0, 0)).Magnitude) == 5 | Der Abstand ist immer der Radius

# Objekte und Bäume
Wie Roblox alles ordnet: Workspace, Eltern, Kinder.
## Instance.new
Alles in Roblox ist eine **Instance**: Teile, Skripte, Lichter, Sounds. Mit `Instance.new("Part")` baust du eine. Sichtbar wird sie erst, wenn du `.Parent` setzt. Setz den Parent **zuletzt**, das ist schneller.
```demo
local teil = Instance.new("Part")
teil.Name = "Boden"
teil.Size = Vector3.new(20, 1, 20)
teil.Parent = workspace  --» Erst jetzt ist es in der Welt
print(teil.Name, teil.ClassName)
print(teil.Parent)
```
?? Warum sieht man ein neues Part ohne Parent nicht?
+ Es gehört noch nicht zur Welt
- Es ist durchsichtig
- Es ist zu klein
= Erst mit einem Platz im Baum wird es angezeigt.
!! Baue ein Part `Kiste` mit der Größe (4, 4, 4) in den workspace und gib seinen Namen und `Size.Y` aus.
```loesung
local kiste = Instance.new("Part")
kiste.Name = "Kiste"
kiste.Size = Vector3.new(4, 4, 4)
kiste.Parent = workspace
print(kiste.Name, kiste.Size.Y)
```
% code /Instance\.new\(\s*"Part"/ | Baue mit Instance.new
% test workspace:FindFirstChild("Kiste") ~= nil | Die Kiste ist in der Welt
## Eltern und Kinder
Alles hängt in einem **Baum**. `x.Parent` ist das Eltern-Objekt, `x:GetChildren()` liefert die direkten Kinder als Liste. `x:GetDescendants()` liefert alle, auch Enkel und Urenkel.
```demo
local haus = Instance.new("Model")
haus.Name = "Haus"
haus.Parent = workspace
for _, n in {"Wand", "Dach"} do
    local p = Instance.new("Part")
    p.Name = n
    p.Parent = haus
end
local licht = Instance.new("PointLight")
licht.Parent = haus.Dach  --» Enkel des Hauses
print(#haus:GetChildren(), #haus:GetDescendants())
```
?? Was liefert `GetChildren` nicht?
+ Kinder von Kindern
- Teile
- Lichter
= Dafür gibt es GetDescendants.
!! Baue einen Folder `Muenzen` im workspace mit 6 Parts darin (Schleife) und gib die Zahl seiner Kinder aus.
```loesung
local ordner = Instance.new("Folder")
ordner.Name = "Muenzen"
ordner.Parent = workspace
for i = 1, 6 do
    local p = Instance.new("Part")
    p.Name = "Muenze" .. i
    p.Parent = ordner
end
print(#ordner:GetChildren())
```
% test #workspace.Muenzen:GetChildren() == 6 | Sechs Kinder im Ordner
## FindFirstChild
`workspace.Truhe` meldet einen Fehler, wenn es die Truhe nicht gibt. `workspace:FindFirstChild("Truhe")` liefert dann `nil`. Mit `true` als zweitem Argument sucht es auch in der Tiefe.
```demo
local truhe = workspace:FindFirstChild("Truhe")
if truhe then
    print("gefunden")
else
    print("Keine Truhe da")
end
```
?? Wann nimmst du FindFirstChild statt des Punktes?
+ Wenn das Objekt vielleicht fehlt
- Immer bei Parts
- Nur auf dem Server
= Zum Beispiel, ob ein Teil wirklich zu einer Figur gehört.
!! Schreibe `loesche(name)`: Gibt es das Objekt im workspace, zerstöre es und liefere true, sonst false. Baue ein Part `Mauer`, gib `loesche("Mauer")` und `loesche("Mauer")` aus.
```loesung
local function loesche(name)
    local o = workspace:FindFirstChild(name)
    if o then
        o:Destroy()
        return true
    end
    return false
end
local m = Instance.new("Part")
m.Name = "Mauer"
m.Parent = workspace
print(loesche("Mauer"))
print(loesche("Mauer"))
```
% code /FindFirstChild\(/ | Benutze FindFirstChild
## IsA und ClassName
`x.ClassName` ist die genaue Art, zum Beispiel `"Part"`. `x:IsA("BasePart")` fragt nach der Familie: Part, SpawnLocation und MeshPart gehören alle zu BasePart. Beim Durchsuchen nimmt man fast immer IsA.
```demo
local p = Instance.new("Part")
local l = Instance.new("PointLight")
print(p.ClassName, p:IsA("BasePart"))
print(l:IsA("BasePart"), l:IsA("Light"))
```
?? Warum ist IsA besser als `ClassName == "Part"`?
+ Es erkennt alle verwandten Arten
- Es ist kürzer
- ClassName gibt es nicht
= So wird auch ein MeshPart gefunden.
!! Lege in einem Model 2 Parts, 1 PointLight und 1 Part an. Zähle mit `IsA("BasePart")` die Teile und gib die Zahl aus.
```loesung
local m = Instance.new("Model")
for _, art in {"Part", "Part", "PointLight", "Part"} do
    local o = Instance.new(art)
    o.Parent = m
end
local n = 0
for _, k in m:GetChildren() do
    if k:IsA("BasePart") then
        n += 1
    end
end
print(n)
```
% code /:IsA\(/ | Benutze IsA
## Clone und Destroy
`x:Clone()` kopiert ein Objekt samt allem, was darin steckt. Die Kopie hat noch keinen Parent. `x:Destroy()` löscht es endgültig und trennt seine Ereignisse. Danach nicht mehr benutzen!
```demo
local vorlage = Instance.new("Part")
vorlage.Name = "Baum"
for i = 1, 3 do
    local kopie = vorlage:Clone()
    kopie.Position = Vector3.new(i * 10, 0, 0)
    kopie.Parent = workspace  --» Pflicht, sonst unsichtbar
end
local n = 0
for _, k in workspace:GetChildren() do
    if k.Name == "Baum" then n += 1 end
end
print(n)
```
?? Was fehlt, wenn man die Kopie nicht sieht?
+ Der Parent
- Der Name
- Destroy
= Clone setzt ihn absichtlich nicht.
!! Baue ein Part `Stein`, setze es in den workspace, klone es 4-mal (auch in den workspace), zerstöre dann das Original. Gib aus, wie viele `Stein` übrig sind.
```loesung
local stein = Instance.new("Part")
stein.Name = "Stein"
stein.Parent = workspace
for i = 1, 4 do
    stein:Clone().Parent = workspace
end
stein:Destroy()
local n = 0
for _, k in workspace:GetChildren() do
    if k.Name == "Stein" then
        n += 1
    end
end
print(n)
```
% code /:Clone\(\)/ | Benutze Clone
% code /:Destroy\(\)/ | Benutze Destroy
## Attribute
Mit **Attributen** gibst du jedem Objekt eigene Werte mit: `teil:SetAttribute("Schaden", 20)`. Man sieht sie im Studio bei den Eigenschaften. So kann ein Skript hundert Fallen mit verschiedenen Werten steuern.
```demo
local falle = Instance.new("Part")
falle:SetAttribute("Schaden", 20)
falle:SetAttribute("Aktiv", true)
print(falle:GetAttribute("Schaden"))
print(falle:GetAttribute("Farbe"))  --» Gibt es nicht: nil
```
?? Was liefert GetAttribute, wenn es das Attribut nicht gibt?
+ nil
- 0
- Einen Fehler
= Mit `or 10` setzt man eine Vorgabe.
!! Gib einem Part das Attribut `Wert` mit 5, erhöhe es um 10 (lesen, rechnen, setzen) und gib es aus.
```loesung
local p = Instance.new("Part")
p:SetAttribute("Wert", 5)
p:SetAttribute("Wert", p:GetAttribute("Wert") + 10)
print(p:GetAttribute("Wert"))
```
% code /SetAttribute\(/ | Benutze SetAttribute
% code /GetAttribute\(/ | Benutze GetAttribute
## Tags und CollectionService
Mit einem **Tag** markierst du viele Objekte auf einmal. `CollectionService:GetTagged("Lava")` liefert alle. So steuert ein einziges Skript jede Lava im Spiel, egal wo sie liegt.
```demo
local CollectionService = game:GetService("CollectionService")
for i = 1, 3 do
    local p = Instance.new("Part")
    p.Parent = workspace
    if i ~= 2 then
        p:AddTag("Lava")
    end
end
print(#CollectionService:GetTagged("Lava"))
```
?? Was ist der Vorteil von Tags?
+ Ein Skript für viele Objekte an verschiedenen Orten
- Die Objekte werden schneller
- Man spart Parts
= Sonst müsste man in jedes Teil ein eigenes Skript legen.
!! Baue 5 Parts im workspace. Teile mit gerader Nummer bekommen den Tag `Sprung`. Färbe alle mit dem Tag grün (`Color3.fromRGB(0, 255, 0)`) und gib ihre Anzahl aus.
```loesung
local CS = game:GetService("CollectionService")
for i = 1, 5 do
    local p = Instance.new("Part")
    p.Parent = workspace
    if i % 2 == 0 then
        p:AddTag("Sprung")
    end
end
for _, p in CS:GetTagged("Sprung") do
    p.Color = Color3.fromRGB(0, 255, 0)
end
print(#CS:GetTagged("Sprung"))
```
% code /GetTagged\(/ | Benutze GetTagged
## game und die Dienste
Ganz oben im Baum steht `game`. Darunter liegen die **Dienste** (Services): `Players`, `ReplicatedStorage`, `Lighting`, `TweenService`, `RunService` und viele mehr. Du holst sie mit `game:GetService("Name")` und legst sie oben im Skript in Variablen.
```demo
local Players = game:GetService("Players")
local Lighting = game:GetService("Lighting")
print(Players.ClassName)
print(workspace == game.Workspace)  --» workspace ist die Kurzform
print(Lighting:IsA("Lighting"))
```
?? Warum `GetService` statt `game.Players`?
+ Es klappt immer, auch wenn der Dienst noch nicht geladen ist
- Es ist kürzer
- game.Players gibt es nicht
= Darum steht es in fast jedem Skript ganz oben.
!! Hole `ReplicatedStorage`, lege darin ein Part `Vorlage` ab und gib mit `FindFirstChild` aus, ob es da ist (`~= nil`).
```loesung
local RS = game:GetService("ReplicatedStorage")
local p = Instance.new("Part")
p.Name = "Vorlage"
p.Parent = RS
print(RS:FindFirstChild("Vorlage") ~= nil)
```
% code /GetService\(\s*"ReplicatedStorage"/ | Benutze GetService

# Ereignisse und Zeit
Auf etwas warten und mehreres gleichzeitig tun.
## Connect
Ein **Ereignis** (Event) meldet, dass etwas passiert ist. Mit `:Connect(funktion)` sagst du, was dann laufen soll. Mit `BindableEvent` baust du ein eigenes: `:Fire(...)` löst aus, `.Event` ist zum Verbinden.
```demo
local alarm = Instance.new("BindableEvent")
alarm.Event:Connect(function(ort)
    print("Alarm in der " .. ort)
end)
alarm:Fire("Küche")
alarm:Fire("Garage")  --» Läuft jedes Mal
```
?? Wann läuft die Funktion in Connect?
+ Jedes Mal, wenn das Ereignis eintritt
- Sofort, einmal
- Nie von selbst
= Connect merkt sie sich nur vor.
!! Baue ein BindableEvent `treffer`. Beim Auslösen wird der Schaden zu einer Summe addiert. Feuere 10, 25 und 5, gib dann die Summe aus.
```loesung
local treffer = Instance.new("BindableEvent")
local summe = 0
treffer.Event:Connect(function(schaden)
    summe += schaden
end)
treffer:Fire(10)
treffer:Fire(25)
treffer:Fire(5)
task.wait()
print(summe)
```
% code /:Connect\(/ | Benutze Connect
## Disconnect und Once
Connect liefert eine **Verbindung**. Mit `verbindung:Disconnect()` hörst du auf zuzuhören. Vergisst man das, laufen immer mehr alte Funktionen mit, und das Spiel wird langsam. `:Once(f)` trennt sich nach dem ersten Mal selbst.
```demo
local e = Instance.new("BindableEvent")
local n = 0
local v = e.Event:Connect(function() n += 1 end)
e:Fire()
e:Fire()
task.wait()
v:Disconnect()  --» Ab jetzt nicht mehr
e:Fire()
task.wait()
print(n)
```
?? Wofür ist `:Once` gut?
+ Für etwas, das nur einmal passieren soll
- Damit es schneller geht
- Für alle Spieler
= Zum Beispiel eine Truhe, die sich nur einmal öffnet.
!! Lege ein BindableEvent an, höre mit `Once` zu und gib `Truhe offen` aus. Feuere dreimal.
```loesung
local e = Instance.new("BindableEvent")
e.Event:Once(function()
    print("Truhe offen")
end)
e:Fire()
e:Fire()
e:Fire()
```
% code /:Once\(/ | Benutze Once
## Wenn sich etwas ändert
`x:GetPropertyChangedSignal("Name")` meldet, wenn sich **eine** Eigenschaft ändert. `x:GetAttributeChangedSignal("Wert")` dasselbe für Attribute. So muss man nicht ständig nachsehen.
```demo
local p = Instance.new("Part")
p:GetPropertyChangedSignal("Transparency"):Connect(function()
    print("Jetzt", p.Transparency)
end)
p.Transparency = 0.5
task.wait()
p.Transparency = 1
```
?? Was ist besser, als in einer Schleife immer nachzusehen?
+ Auf das Änderungs-Ereignis hören
- Seltener nachsehen
- Zwei Schleifen
= Es kostet nichts, solange nichts passiert.
!! Ein Part bekommt das Attribut `Leben` mit 100. Höre auf Änderungen: Bei 0 oder weniger gib `Zerstört` aus, sonst das Leben. Setze es auf 60 und dann auf 0.
```loesung
local p = Instance.new("Part")
p:SetAttribute("Leben", 100)
p:GetAttributeChangedSignal("Leben"):Connect(function()
    local l = p:GetAttribute("Leben")
    if l <= 0 then
        print("Zerstört")
    else
        print(l)
    end
end)
p:SetAttribute("Leben", 60)
task.wait()
p:SetAttribute("Leben", 0)
```
% code /GetAttributeChangedSignal\(/ | Benutze GetAttributeChangedSignal
## task.wait
`task.wait(2)` hält **nur dieses Skript** 2 Sekunden an, das Spiel läuft weiter. Es liefert die Zeit, die wirklich verging. `wait()` ohne task ist veraltet und ungenauer.
```demo
print("Los")
local echt = task.wait(0.5)
print("Fertig", echt >= 0.5)  --» Nie kürzer
```
?? Was hält `task.wait(3)` an?
+ Nur das Skript, das es aufruft
- Das ganze Spiel
- Alle Skripte
= Alles andere bewegt sich weiter.
!! Gib 3, 2, 1 mit jeweils 0.2 Sekunden Pause aus und dann `Start`.
```loesung
for i = 3, 1, -1 do
    print(i)
    task.wait(0.2)
end
print("Start")
```
% code /task\.wait\(/ | Benutze task.wait
## task.spawn
`task.spawn(f)` startet eine Funktion **nebenher**. Dein Skript läuft sofort weiter, auch wenn f wartet. So können zwei Dinge gleichzeitig passieren.
```demo
task.spawn(function()
    task.wait(0.2)
    print("Bombe!")
end)
print("Ich laufe weiter")  --» Kommt zuerst
task.wait(0.4)
print("Ende")
```
?? In welcher Reihenfolge kommt das Beispiel?
+ Ich laufe weiter, Bombe!, Ende
- Bombe!, Ich laufe weiter, Ende
- Ich laufe weiter, Ende, Bombe!
= spawn wartet nicht auf die Funktion.
!! Starte zwei Läufer mit `task.spawn`: A gibt nach 0.3 Sekunden `A im Ziel` aus, B nach 0.1 Sekunden `B im Ziel`. Gib sofort `Peng` aus.
```loesung
task.spawn(function()
    task.wait(0.3)
    print("A im Ziel")
end)
task.spawn(function()
    task.wait(0.1)
    print("B im Ziel")
end)
print("Peng")
```
% code /task\.spawn\([\s\S]*task\.spawn\(/ | Starte beide mit task.spawn
## task.delay und cancel
`task.delay(3, f)` ruft f **später** auf und läuft sofort weiter. Es liefert einen Faden, den du mit `task.cancel(faden)` abbrichst. So machst du „Tür schließt nach 3 Sekunden, außer jemand kommt“.
```demo
task.delay(0.2, function() print("Tür zu") end)
local bombe = task.delay(0.3, function() print("Bumm") end)
print("Entschärft")
task.cancel(bombe)  --» Kommt nie
task.wait(0.5)
print("Ruhe")
```
?? Was tut `task.cancel`?
+ Es bricht etwas Geplantes ab
- Es beendet das Spiel
- Es wartet
= Dafür muss man sich den Faden gemerkt haben.
!! Plane mit `task.delay` nach 0.1 Sekunden `Tick` und nach 0.2 Sekunden `Tack`. Gib sofort `Uhr läuft` aus.
```loesung
task.delay(0.1, function() print("Tick") end)
task.delay(0.2, function() print("Tack") end)
print("Uhr läuft")
```
% code /task\.delay\(/ | Benutze task.delay
## Abklingzeit
`os.clock()` ist eine genaue Stoppuhr. Für eine Abklingzeit merkst du dir den letzten Zeitpunkt und prüfst, ob genug Zeit vergangen ist. Das ist besser als ein `task.wait` im Angriff.
```demo
local letzter = -math.huge  --» Am Anfang sofort erlaubt
local function angriff()
    if os.clock() - letzter < 0.3 then
        return "noch nicht"
    end
    letzter = os.clock()
    return "Zack"
end
print(angriff())
print(angriff())
task.wait(0.4)
print(angriff())
```
?? Warum startet `letzter` mit minus unendlich?
+ Damit der erste Angriff sofort klappt
- Weil os.clock negativ ist
- Um Fehler zu finden
= Der Abstand ist dann sicher groß genug.
!! Schreibe `bereit(zeit)`, das eine Funktion liefert: true, wenn seit dem letzten true mindestens `zeit` Sekunden vergingen, sonst false. Teste mit 0.2: zweimal direkt, dann nach 0.3 Sekunden.
```loesung
local function bereit(zeit)
    local letzter = -math.huge
    return function()
        if os.clock() - letzter < zeit then
            return false
        end
        letzter = os.clock()
        return true
    end
end
local b = bereit(0.2)
print(b())
print(b())
task.wait(0.3)
print(b())
```
% code /os\.clock\(\)|time\(\)|tick\(\)/ | Miss die Zeit
### Ampelschaltung
Eine Ampel, die von allein läuft und Bescheid sagt.
!! Baue ein BindableEvent `wechsel`. Eine nebenher laufende Funktion schaltet zweimal durch: `Rot` 0.2 s, `Grün` 0.2 s, `Gelb` 0.1 s, und feuert jedes Mal den Namen. Wer zuhört, gibt den Namen aus. Nach 0.6 Sekunden soll nichts mehr ausgegeben werden (trennen). Gib danach `Aus` aus.
```loesung
local wechsel = Instance.new("BindableEvent")
local v = wechsel.Event:Connect(function(name)
    print(name)
end)
task.spawn(function()
    for i = 1, 2 do
        for _, p in {{"Rot", 0.2}, {"Grün", 0.2}, {"Gelb", 0.1}} do
            wechsel:Fire(p[1])
            task.wait(p[2])
        end
    end
end)
task.wait(0.6)
v:Disconnect()
print("Aus")
```
~ Erst zuhören, dann starten
~ Die Phasen stehen als Paare in einer Liste
~ Nach `task.wait(0.6)` trennen
* Nach 0.5 Sekunden beginnt Rot zum zweiten Mal.
% code /:Disconnect\(\)/ | Trenne die Verbindung
% code /task\.spawn\(/ | Lass die Ampel nebenher laufen
