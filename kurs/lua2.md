# Deine Welt | art roblox
Ab hier baust du mit Code. Jeder Block, den du beschreibst, steht sofort in deiner Welt.
## Ein Block entsteht
Alles in Roblox ist ein Objekt in einem großen Baum. Die sichtbare Welt heißt `workspace`. Mit `Instance.new("Part")` machst du einen neuen Block. Danach stellst du seine Eigenschaften ein, und mit `Parent` hängst du ihn in die Welt. Vorher sieht man ihn nicht.

`Vector3.new(x, y, z)` sind drei Zahlen: x nach rechts, **y nach oben**, z zu dir hin. Ein Stud ist etwa so lang wie der Fuß deiner Figur.
```demo
local block = Instance.new("Part")  --» Ein neuer Block, noch unsichtbar
block.Name = "Turm"  --» So findest du ihn später wieder
block.Size = Vector3.new(6, 12, 6)  --» Breite, Höhe, Tiefe
block.Position = Vector3.new(0, 6, -20)  --» Der Ort ist die Mitte. Halbe Höhe, dann steht er auf dem Boden
block.Anchored = true  --» Festgenagelt, fällt nicht um
block.Parent = workspace  --» Jetzt erscheint er
```
?? Ein Block ist 8 hoch und soll auf dem Boden stehen. Welches y braucht er?
- 0
+ 4
- 8
= Der Ort ist die Mitte, also die halbe Höhe.
!! Bau eine Mauer namens `Mauer`: 20 breit, 6 hoch, 2 tief, am Ort `0, 3, -18`, verankert.
```start
local mauer = Instance.new("Part")

```
```loesung
local mauer = Instance.new("Part")
mauer.Name = "Mauer"
mauer.Size = Vector3.new(20, 6, 2)
mauer.Position = Vector3.new(0, 3, -18)
mauer.Anchored = true
mauer.Parent = workspace
```
* Reihenfolge bei `Size`: Breite, Höhe, Tiefe.
* Siehst du nichts? Dann fehlt `mauer.Parent = workspace`.
% teil Mauer | `Mauer` ist in der Welt
% test workspace.Mauer.Size == Vector3.new(20, 6, 2) | Die Größe stimmt
% test (workspace.Mauer.Position - Vector3.new(0, 3, -18)).Magnitude < 0.5 | Sie steht am richtigen Ort
% test workspace.Mauer.Anchored | Sie ist verankert
## Farbe und Material
Farben gibst du mit `Color3.fromRGB(rot, grün, blau)` an, jede Zahl von 0 bis 255. Das Material wählst du aus einer festen Liste, sie heißt `Enum.Material`: `Brick`, `Wood`, `Grass`, `Metal`, `Glass`, `Neon` (leuchtet), `Ice`, `Slate` und mehr. `Transparency` geht von 0 (fest) bis 1 (unsichtbar).
```demo
local materialien = {"Brick", "Wood", "Metal", "Glass", "Neon"}
for i, name in materialien do
    local p = Instance.new("Part")
    p.Name = name
    p.Size = Vector3.new(5, 5, 5)
    p.Position = Vector3.new(i * 7 - 21, 2.5, -18)  --» Nebeneinander aufreihen
    p.Color = Color3.fromRGB(230, 60 + i * 30, 60)  --» Wird immer gelber
    p.Material = Enum.Material[name]  --» Name aus einer Variable: eckige Klammern
    p.Anchored = true
    p.Parent = workspace
end
```
?? Welche Farbe ist `Color3.fromRGB(0, 0, 255)`?
- Rot
- Grün
+ Blau
= Rot 0, Grün 0, Blau voll.
!! Bau ein leuchtendes Portal: ein Block `Portal`, 8 breit, 10 hoch, 1 tief, aus `Neon`, in einem Blauton (Blau über 200, Rot unter 100), halb durchsichtig (`0.5`) und zum Durchlaufen (`CanCollide = false`).
```start
local portal = Instance.new("Part")
portal.Name = "Portal"
portal.Position = Vector3.new(0, 5, -16)

portal.Anchored = true
portal.Parent = workspace
```
```loesung
local portal = Instance.new("Part")
portal.Name = "Portal"
portal.Position = Vector3.new(0, 5, -16)
portal.Size = Vector3.new(8, 10, 1)
portal.Color = Color3.fromRGB(40, 140, 255)
portal.Material = Enum.Material.Neon
portal.Transparency = 0.5
portal.CanCollide = false
portal.Anchored = true
portal.Parent = workspace
```
* `portal.CanCollide = false` lässt Figuren hindurch.
% test workspace.Portal.Material == Enum.Material.Neon | Es leuchtet
% test workspace.Portal.Color.B > 0.78 and workspace.Portal.Color.R < 0.4 | Es ist blau
% test workspace.Portal.Transparency == 0.5 | Es ist halb durchsichtig
% szene W:5-120 frames:130
% test workspace.Spieler.HumanoidRootPart.Position.Z < -18 | Man kann hindurchlaufen
## Viele Blöcke
Eine Schleife baut hundert Blöcke so leicht wie einen. Der Trick ist immer derselbe: Rechne den Ort aus der Nummer aus. Setze `Parent` zuletzt, dann ist der Block fertig, wenn er erscheint.
```demo
for i = 1, 12 do
    local stein = Instance.new("Part")
    stein.Size = Vector3.new(2, i, 2)  --» Jeder höher als der vorige
    stein.Position = Vector3.new(i * 2.5 - 16, i / 2, -20)  --» Halbe Höhe, damit alle auf dem Boden stehen
    stein.Color = Color3.fromHSV(i / 12, 0.7, 1)  --» Einmal durch den Regenbogen
    stein.Anchored = true
    stein.Parent = workspace
end
```
?? Wo steht der dritte Stein auf der x-Achse?
- 3
+ -8.5
- 7.5
= 3 mal 2.5 minus 16.
!! Bau eine Treppe aus 10 Stufen, jede heißt `Stufe`: 8 breit, 1 hoch, 2 tief. Die erste liegt bei `0, 0.5, -10`, jede weitere 1 höher und 2 weiter hinten.
```start
for i = 1, 10 do

end
```
```loesung
for i = 1, 10 do
    local stufe = Instance.new("Part")
    stufe.Name = "Stufe"
    stufe.Size = Vector3.new(8, 1, 2)
    stufe.Position = Vector3.new(0, i - 0.5, -8 - i * 2)
    stufe.Color = Color3.fromRGB(220 - i * 10, 180, 120 + i * 12)
    stufe.Material = Enum.Material.WoodPlanks
    stufe.Anchored = true
    stufe.Parent = workspace
end
```
* Höhe der Stufe `i`: `i - 0.5`. Tiefe: `-8 - i * 2`.
% form wuerfel>=10 | Es gibt mindestens zehn Blöcke
% test (function() local n = 0 for _, p in workspace:GetChildren() do if p.Name == "Stufe" then n += 1 end end return n end)() == 10 | Genau zehn Stufen
% test (function() for _, p in workspace:GetChildren() do if p.Name == "Stufe" and (p.Position - Vector3.new(0, 9.5, -28)).Magnitude < 0.6 then return true end end end)() | Die letzte Stufe ist am richtigen Ort
% szene W:5-110 frames:114
% test workspace.Spieler.HumanoidRootPart.Position.Y > 8 | Man kann hinauflaufen
## Dein Baukasten
Immer dieselben sechs Zeilen? Dann mach eine Funktion daraus. Sie baut den Block und **gibt ihn zurück**, falls du noch etwas ändern willst. Mit Vector3 kannst du auch rechnen: `ort + Vector3.new(0, 5, 0)` ist 5 höher.
```demo
local function block(ort, groesse, farbe)
    local p = Instance.new("Part")
    p.Size = groesse
    p.Position = ort
    p.Color = farbe
    p.Anchored = true
    p.Parent = workspace
    return p  --» Damit du ihn weiter bearbeiten kannst
end

local function baum(ort)  --» Eine Funktion, die die andere benutzt
    block(ort + Vector3.new(0, 3, 0), Vector3.new(2, 6, 2), Color3.fromRGB(110, 78, 50))
    local krone = block(ort + Vector3.new(0, 8, 0), Vector3.new(7, 7, 7), Color3.fromRGB(70, 140, 70))
    krone.Shape = Enum.PartType.Ball  --» Aus dem Block wird eine Kugel
end

baum(Vector3.new(-10, 0, -20))
baum(Vector3.new(0, 0, -26))
baum(Vector3.new(11, 0, -18))
```
?? Was ist `Vector3.new(1, 2, 3) + Vector3.new(0, 5, 0)`?
+ 1, 7, 3
- 1, 2, 3, 0, 5, 0
- 6, 7, 8
= Jede Zahl wird mit ihrer Partnerin addiert.
!! Schreibe `laterne(ort)`: ein dünner Pfosten (1 mal 9 mal 1) und oben eine leuchtende Kugel namens `Licht`. Stell damit links und rechts vom Weg je 4 Laternen auf, also 8.
```start
local function block(ort, groesse, farbe)
    local p = Instance.new("Part")
    p.Size = groesse
    p.Position = ort
    p.Color = farbe
    p.Anchored = true
    p.Parent = workspace
    return p
end

local function laterne(ort)

end

```
```loesung
local function block(ort, groesse, farbe)
    local p = Instance.new("Part")
    p.Size = groesse
    p.Position = ort
    p.Color = farbe
    p.Anchored = true
    p.Parent = workspace
    return p
end

local function laterne(ort)
    block(ort + Vector3.new(0, 4.5, 0), Vector3.new(1, 9, 1), Color3.fromRGB(60, 62, 74))
    local licht = block(ort + Vector3.new(0, 10, 0), Vector3.new(3, 3, 3), Color3.fromRGB(255, 214, 120))
    licht.Name = "Licht"
    licht.Shape = Enum.PartType.Ball
    licht.Material = Enum.Material.Neon
end

for i = 1, 4 do
    laterne(Vector3.new(-9, 0, -2 - i * 10))
    laterne(Vector3.new(9, 0, -2 - i * 10))
end
```
* Eine Schleife von 1 bis 4 reicht, wenn sie jedes Mal zwei Laternen aufstellt.
% form kugel>=8 | Acht leuchtende Kugeln
% test workspace.Licht.Material == Enum.Material.Neon | Die Kugeln leuchten
% code /function\s+laterne[\s\S]*block\s*\(/ | `laterne` benutzt deine Funktion `block`
## Drehen
Ein `CFrame` speichert Ort **und** Drehung zusammen. `CFrame.new(x, y, z) * CFrame.Angles(a, b, c)` heißt: geh dorthin, dann dreh dich. Winkel gibst du im Bogenmaß an, `math.rad(90)` rechnet Grad um. Mal heißt hier „und danach“: Die Reihenfolge zählt.
```demo
for i = 1, 16 do
    local p = Instance.new("Part")
    p.Size = Vector3.new(7, 1, 2)
    p.CFrame = CFrame.new(0, i * 1.2, -20)  --» Ort
        * CFrame.Angles(0, math.rad(i * 22.5), 0)  --» Um die Hochachse drehen
        * CFrame.new(4, 0, 0)  --» Von dort aus 4 nach rechts, in der neuen Richtung
    p.Color = Color3.fromRGB(200, 150 - i * 4, 90)
    p.Anchored = true
    p.Parent = workspace
end
```
?? Um welche Achse drehst du dich, wenn du dich auf der Stelle umdrehst?
- x
+ y
- z
= y zeigt nach oben, wie eine Stange durch deinen Kopf.
!! Bau einen Kreis aus 12 Steinen, jeder heißt `Stein`: Mitte bei `0, 3, -25`, Abstand 12, alle zeigen zur Mitte. Nimm denselben Trick wie im Beispiel.
```start
for i = 1, 12 do
    local p = Instance.new("Part")
    p.Name = "Stein"
    p.Size = Vector3.new(3, 6, 1.5)

    p.Anchored = true
    p.Parent = workspace
end
```
```loesung
for i = 1, 12 do
    local p = Instance.new("Part")
    p.Name = "Stein"
    p.Size = Vector3.new(3, 6, 1.5)
    p.CFrame = CFrame.new(0, 3, -25) * CFrame.Angles(0, math.rad(i * 30), 0) * CFrame.new(0, 0, 12)
    p.Material = Enum.Material.Slate
    p.Color = Color3.fromRGB(150, 152, 160)
    p.Anchored = true
    p.Parent = workspace
end
```
* 360 Grad durch 12 Steine sind 30 Grad pro Stein.
* Erst zur Mitte, dann drehen, dann 12 nach vorn: `CFrame.new(0, 0, 12)`.
% test (function() local n = 0 for _, p in workspace:GetChildren() do if p.Name == "Stein" and math.abs((p.Position - Vector3.new(0, 3, -25)).Magnitude - 12) < 0.3 then n += 1 end end return n end)() == 12 | Alle 12 Steine haben Abstand 12 zur Mitte
% test (function() local a = {} for _, p in workspace:GetChildren() do if p.Name == "Stein" then local k = math.round(p.Position.X) .. "," .. math.round(p.Position.Z) if a[k] then return false end a[k] = true end end return true end)() | Jeder steht woanders
% test (function() for _, p in workspace:GetChildren() do if p.Name == "Stein" then local r = (p.Position - Vector3.new(0, 3, -25)).Unit if math.abs(r:Dot(p.CFrame.LookVector)) < 0.95 then return false end end end return true end)() | Alle zeigen zur Mitte
## Kopieren mit Clone
Was zusammengehört, kommt in ein `Model`. Das kannst du mit `:Clone()` kopieren und mit `:PivotTo(CFrame)` als Ganzes verschieben. In echten Spielen baust du Dinge im Studio, legst sie in `ReplicatedStorage` (ein Lager, das man nicht sieht) und klonst sie mit Code.

Doppelpunkt oder Punkt? Eigenschaften mit Punkt, Befehle an ein Objekt mit Doppelpunkt.
```demo
local pilz = Instance.new("Model")
pilz.Name = "Pilz"
local stiel = Instance.new("Part")
stiel.Size = Vector3.new(1.5, 3, 1.5)
stiel.Position = Vector3.new(0, 1.5, 0)
stiel.Color = Color3.fromRGB(240, 228, 205)
stiel.Anchored = true
stiel.Parent = pilz  --» Gehört zum Model, nicht direkt in die Welt
local hut = stiel:Clone()  --» Kopie mit allen Eigenschaften
hut.Size = Vector3.new(5, 1.6, 5)
hut.Position = Vector3.new(0, 3.6, 0)
hut.Color = Color3.fromRGB(210, 60, 50)
hut.Parent = pilz
pilz.PrimaryPart = stiel  --» Das Teil, um das sich alles dreht

for i = 1, 14 do
    local neu = pilz:Clone()
    neu:PivotTo(CFrame.new(math.random(-25, 25), 1.5, math.random(-45, -12)))  --» Irgendwo hin
    neu.Parent = workspace
end
```
?? Warum erscheint das erste `pilz` nicht?
+ Es hat keinen Parent
- Es ist zu klein
- Es ist kopiert
= Nur was in workspace hängt, ist zu sehen. Das Original bleibt als Vorlage.
!! Bau ein Model `Kaktus` aus einem grünen Stamm und einem Arm. Stell 6 Klone in einer Reihe auf (Abstand 8), jeder Klon etwas anders gedreht.
```start
local kaktus = Instance.new("Model")
kaktus.Name = "Kaktus"

```
```loesung
local kaktus = Instance.new("Model")
kaktus.Name = "Kaktus"

local stamm = Instance.new("Part")
stamm.Size = Vector3.new(2, 9, 2)
stamm.Position = Vector3.new(0, 4.5, 0)
stamm.Color = Color3.fromRGB(74, 140, 84)
stamm.Anchored = true
stamm.Parent = kaktus

local arm = stamm:Clone()
arm.Size = Vector3.new(4, 1.4, 1.4)
arm.Position = Vector3.new(2.5, 4, 0)
arm.Parent = kaktus

local spitze = stamm:Clone()
spitze.Size = Vector3.new(1.4, 3.5, 1.4)
spitze.Position = Vector3.new(4, 5.5, 0)
spitze.Parent = kaktus
kaktus.PrimaryPart = stamm

for i = 1, 6 do
    local neu = kaktus:Clone()
    neu:PivotTo(CFrame.new(i * 8 - 28, 4.5, -22) * CFrame.Angles(0, math.rad(i * 50), 0))
    neu.Parent = workspace
end
```
* Setze `PrimaryPart`, bevor du klonst.
* Drehen beim Verschieben: `CFrame.new(...) * CFrame.Angles(0, math.rad(i * 50), 0)`.
% test (function() local n = 0 for _, m in workspace:GetChildren() do if m.Name == "Kaktus" and m:IsA("Model") and #m:GetChildren() >= 2 then n += 1 end end return n end)() == 6 | Sechs Kakteen aus mehreren Teilen
% code /:Clone\s*\(/ | Nutze `:Clone()`
% code /:PivotTo\s*\(/ | Nutze `:PivotTo()`
### Dein Haus
!! Bau ein Haus, in das man hineingehen kann. Nur mit Code, mit eigener Baukasten-Funktion.
~ Boden, vier Wände mit einer **Türöffnung** vorn, ein Dach
~ Alles in einem Model `Haus`, mindestens 10 Teile, mindestens 3 verschiedene Farben
~ Mindestens ein Fenster aus `Glass`
~ Es steht vor der Figur bei `z` um -25. Man kann durch die Tür hineinlaufen
```start
local haus = Instance.new("Model")
haus.Name = "Haus"
haus.Parent = workspace

local function teil(ort, groesse, farbe, material)
    local p = Instance.new("Part")
    p.Position = ort
    p.Size = groesse
    p.Color = farbe
    p.Material = material or Enum.Material.Plastic
    p.Anchored = true
    p.Parent = haus
    return p
end

teil(Vector3.new(0, 0.25, -25), Vector3.new(24, 0.5, 18), Color3.fromRGB(150, 110, 80), Enum.Material.WoodPlanks)
```
```loesung
local haus = Instance.new("Model")
haus.Name = "Haus"
haus.Parent = workspace

local function teil(ort, groesse, farbe, material)
    local p = Instance.new("Part")
    p.Position = ort
    p.Size = groesse
    p.Color = farbe
    p.Material = material or Enum.Material.Plastic
    p.Anchored = true
    p.Parent = haus
    return p
end

local wand = Color3.fromRGB(236, 222, 196)
local holz = Color3.fromRGB(122, 82, 54)
local dach = Color3.fromRGB(176, 72, 56)
local glas = Color3.fromRGB(160, 210, 235)

teil(Vector3.new(0, 0.25, -25), Vector3.new(24, 0.5, 18), Color3.fromRGB(150, 110, 80), Enum.Material.WoodPlanks)

-- hinten und an den Seiten
teil(Vector3.new(0, 5.5, -33.5), Vector3.new(24, 10, 1), wand, Enum.Material.Brick)
teil(Vector3.new(-11.5, 5.5, -25), Vector3.new(1, 10, 16), wand, Enum.Material.Brick)
teil(Vector3.new(11.5, 5.5, -25), Vector3.new(1, 10, 16), wand, Enum.Material.Brick)

-- vorn: links, rechts, über der Tür
for _, s in {-1, 1} do
    teil(Vector3.new(s * 7.5, 5.5, -16.5), Vector3.new(9, 10, 1), wand, Enum.Material.Brick)
    teil(Vector3.new(s * 7.5, 5.5, -16), Vector3.new(4.6, 4.6, 0.6), holz, Enum.Material.Wood)
    local fenster = teil(Vector3.new(s * 7.5, 5.5, -15.8), Vector3.new(4, 4, 0.6), glas, Enum.Material.Glass)
    fenster.Transparency = 0.3
    teil(Vector3.new(s * 3.2, 4.5, -16.2), Vector3.new(0.6, 8, 1.4), holz, Enum.Material.Wood)
end
teil(Vector3.new(0, 9.5, -16.5), Vector3.new(6, 2, 1), wand, Enum.Material.Brick)

-- Dach aus Schichten, die immer schmaler werden
for i = 0, 7 do
    teil(Vector3.new(0, 11 + i * 0.9, -25), Vector3.new(27, 0.9, 21 - i * 2.6), dach, Enum.Material.Slate)
end
teil(Vector3.new(7, 17, -29), Vector3.new(2.4, 8, 2.4), Color3.fromRGB(140, 90, 80), Enum.Material.Brick)
```
* Die Vorderwand besteht aus drei Stücken: links, rechts und über der Tür.
* Das Dach geht leicht mit einer Schleife: Jede Schicht ist höher und schmaler.
% test #workspace.Haus:GetDescendants() >= 10 | Mindestens 10 Teile
% test (function() local f, n = {}, 0 for _, p in workspace.Haus:GetDescendants() do if p:IsA("BasePart") then local h = p.Color:ToHex() if not f[h] then f[h] = true n += 1 end end end return n >= 3 end)() | Mindestens 3 Farben
% test (function() for _, p in workspace.Haus:GetDescendants() do if p:IsA("BasePart") and p.Material == Enum.Material.Glass then return true end end end)() | Es gibt ein Fenster aus Glas
% szene W:5-105 frames:115
% test workspace.Spieler.HumanoidRootPart.Position.Z < -19 | Man kommt durch die Tür hinein
% bild frames:60 cam:20,13,-2,0,5,-26
# Ereignisse | art roblox
Deine Welt fängt an zu reagieren: auf Berührung, Klicks und Zeit.
## Berührt!
Ein **Ereignis** passiert irgendwann. Du sagst vorher, was dann geschehen soll: `block.Touched:Connect(funktion)`. Roblox ruft deine Funktion jedes Mal auf, wenn etwas den Block berührt, und gibt mit, **was** ihn berührt hat.
```demo
local platte = Instance.new("Part")
platte.Name = "Platte"
platte.Size = Vector3.new(10, 1, 10)
platte.Position = Vector3.new(0, 0.5, -16)
platte.Color = Color3.fromRGB(120, 120, 130)
platte.Anchored = true
platte.Parent = workspace

platte.Touched:Connect(function(teil)  --» teil ist das, was die Platte berührt
    platte.Color = Color3.fromRGB(80, 220, 120)
    print("Berührt von " .. teil.Name)  --» Zum Beispiel Left Leg
end)  --» Klammer zu, weil die Funktion in Connect steckt
```
?? Wann läuft der Code in der Funktion?
- Sofort beim Start
+ Immer, wenn etwas die Platte berührt
- Nur einmal
= Connect meldet die Funktion nur an. Lauf mit WASD auf die Platte.
!! Bau eine Tür: Der Block `Tuer` steht im Weg. Berührt man die Platte `Knopf`, geht die Tür auf: `Transparency = 0.7` und `CanCollide = false`.
```start
local tuer = Instance.new("Part")
tuer.Name = "Tuer"
tuer.Size = Vector3.new(30, 10, 1)
tuer.Position = Vector3.new(0, 5, -22)
tuer.Color = Color3.fromRGB(150, 90, 60)
tuer.Anchored = true
tuer.Parent = workspace

local knopf = Instance.new("Part")
knopf.Name = "Knopf"
knopf.Size = Vector3.new(6, 0.5, 6)
knopf.Position = Vector3.new(0, 0.25, -14)
knopf.Color = Color3.fromRGB(230, 60, 60)
knopf.Anchored = true
knopf.Parent = workspace

```
```loesung
local tuer = Instance.new("Part")
tuer.Name = "Tuer"
tuer.Size = Vector3.new(30, 10, 1)
tuer.Position = Vector3.new(0, 5, -22)
tuer.Color = Color3.fromRGB(150, 90, 60)
tuer.Anchored = true
tuer.Parent = workspace

local knopf = Instance.new("Part")
knopf.Name = "Knopf"
knopf.Size = Vector3.new(6, 0.5, 6)
knopf.Position = Vector3.new(0, 0.25, -14)
knopf.Color = Color3.fromRGB(230, 60, 60)
knopf.Anchored = true
knopf.Parent = workspace

knopf.Touched:Connect(function()
    tuer.Transparency = 0.7
    tuer.CanCollide = false
    knopf.Color = Color3.fromRGB(80, 210, 110)
end)
```
* `knopf.Touched:Connect(function() ... end)`. In der Funktion änderst du die Tür.
% test workspace.Tuer.CanCollide | Am Anfang ist die Tür zu
% szene W:5-140 frames:150
% test workspace.Tuer.CanCollide == false and workspace.Tuer.Transparency == 0.7 | Der Knopf öffnet sie
% test workspace.Spieler.HumanoidRootPart.Position.Z < -24 | Man kommt hindurch
% bild W:5-70 frames:80
## Wer war das?
`Touched` meldet nur das Körperteil. Die Figur ist dessen `Parent`. Ob es wirklich eine Figur ist, verrät der `Humanoid`: Den hat nur, wer lebt. Er kennt Leben, Tempo und Sprungkraft.

`FindFirstChild("Name")` sucht ein Kind und gibt `nil`, wenn es keins gibt. Damit stürzt nichts ab, wenn ein Stein auf die Platte fällt.
```demo
local lava = Instance.new("Part")
lava.Size = Vector3.new(14, 1, 8)
lava.Position = Vector3.new(0, 0.5, -18)
lava.Color = Color3.fromRGB(255, 90, 20)
lava.Material = Enum.Material.CrackedLava
lava.Anchored = true
lava.Parent = workspace

lava.Touched:Connect(function(teil)
    local humanoid = teil.Parent:FindFirstChild("Humanoid")  --» Ist das eine Figur?
    if humanoid then
        humanoid.Health = 0  --» Leben auf 0
    end
end)
```
?? Warum die Prüfung `if humanoid then`?
+ Auch ein Stein könnte die Lava berühren, und der hat keinen Humanoid
- Damit es schneller geht
- Weil Health sonst unendlich ist
= Ohne Prüfung gäbe es einen Fehler, weil nil kein Health hat.
!! Bau ein Trampolin namens `Trampolin`: Wer es berührt, bekommt `JumpPower = 120` und springt sofort (`humanoid.Jump = true`).
```start
local trampolin = Instance.new("Part")
trampolin.Name = "Trampolin"
trampolin.Size = Vector3.new(10, 1, 10)
trampolin.Position = Vector3.new(0, 0.5, -18)
trampolin.Color = Color3.fromRGB(60, 120, 230)
trampolin.Anchored = true
trampolin.Parent = workspace

```
```loesung
local trampolin = Instance.new("Part")
trampolin.Name = "Trampolin"
trampolin.Size = Vector3.new(10, 1, 10)
trampolin.Position = Vector3.new(0, 0.5, -18)
trampolin.Color = Color3.fromRGB(60, 120, 230)
trampolin.Anchored = true
trampolin.Parent = workspace

trampolin.Touched:Connect(function(teil)
    local humanoid = teil.Parent:FindFirstChild("Humanoid")
    if humanoid then
        humanoid.JumpPower = 120
        humanoid.Jump = true
    end
end)
```
* Erst den Humanoid suchen, dann in `if humanoid then` die beiden Werte setzen.
% szene W:5-60 frames:85
% test workspace.Spieler.Humanoid.JumpPower == 120 | Die Sprungkraft ist 120
% test workspace.Spieler.HumanoidRootPart.Position.Y > 12 | Man fliegt hoch in die Luft
% bild W:5-60 frames:84
## Nur einmal, bitte
`Touched` feuert ständig: linkes Bein, rechtes Bein, nochmal links. Wer Münzen verteilt, gibt so aus Versehen zehn auf einmal. Die Lösung ist eine **Sperre**: eine Variable, die sagt „gerade nicht“. `task.wait(2)` wartet 2 Sekunden.
```demo
local knopf = Instance.new("Part")
knopf.Size = Vector3.new(8, 1, 8)
knopf.Position = Vector3.new(0, 0.5, -14)
knopf.Color = Color3.fromRGB(60, 200, 90)
knopf.Anchored = true
knopf.Parent = workspace

local gesperrt = false
local anzahl = 0
knopf.Touched:Connect(function()
    if gesperrt then return end  --» Gerade gesperrt: sofort wieder raus
    gesperrt = true
    anzahl += 1
    print("Gedrückt, Nummer " .. anzahl)
    knopf.Color = Color3.fromRGB(150, 150, 150)
    task.wait(2)  --» Zwei Sekunden Pause
    knopf.Color = Color3.fromRGB(60, 200, 90)
    gesperrt = false  --» Wieder frei
end)
```
?? Was passiert, wenn du `gesperrt = false` am Ende vergisst?
+ Der Knopf geht genau einmal und dann nie wieder
- Er geht doppelt so oft
- Nichts
= Die Sperre bleibt für immer zu.
!! Bau eine Münzmaschine `Automat`: Jede Berührung legt **einen** Block `Muenze` in die Welt, danach ist 1 Sekunde Pause.
```start
local automat = Instance.new("Part")
automat.Name = "Automat"
automat.Size = Vector3.new(6, 8, 4)
automat.Position = Vector3.new(0, 4, -16)
automat.Color = Color3.fromRGB(180, 50, 90)
automat.Anchored = true
automat.Parent = workspace

local function muenze()
    local m = Instance.new("Part")
    m.Name = "Muenze"
    m.Size = Vector3.new(2, 2, 2)
    m.Position = Vector3.new(math.random(-8, 8), 10, -11)
    m.Color = Color3.fromRGB(255, 200, 40)
    m.Shape = Enum.PartType.Ball
    m.Parent = workspace
end

automat.Touched:Connect(function(teil)
    muenze()
end)
```
```loesung
local automat = Instance.new("Part")
automat.Name = "Automat"
automat.Size = Vector3.new(6, 8, 4)
automat.Position = Vector3.new(0, 4, -16)
automat.Color = Color3.fromRGB(180, 50, 90)
automat.Anchored = true
automat.Parent = workspace

local function muenze()
    local m = Instance.new("Part")
    m.Name = "Muenze"
    m.Size = Vector3.new(2, 2, 2)
    m.Position = Vector3.new(math.random(-8, 8), 10, -11)
    m.Color = Color3.fromRGB(255, 200, 40)
    m.Shape = Enum.PartType.Ball
    m.Parent = workspace
end

local gesperrt = false
automat.Touched:Connect(function(teil)
    if gesperrt then return end
    if not teil.Parent:FindFirstChild("Humanoid") then return end
    gesperrt = true
    muenze()
    task.wait(1)
    gesperrt = false
end)
```
* Setze die Sperre, **bevor** du wartest.
* Die Münzen berühren den Automaten auch. Prüfe, ob es eine Figur war.
% szene W:5-62 S:64-72 W:74-90 frames:100
% test (function() local n = 0 for _, p in workspace:GetChildren() do if p.Name == "Muenze" then n += 1 end end return n end)() == 1 | Zweimal schnell berührt: nur eine Münze
% szene W:5-62 S:70-90 W:140-200 frames:210
% test (function() local n = 0 for _, p in workspace:GetChildren() do if p.Name == "Muenze" then n += 1 end end return n end)() == 2 | Nach der Pause kommt eine zweite
% bild W:5-62 S:70-90 W:140-200 frames:215
## Zeit planen
`task.wait(s)` hält **dieses** Stück Code an. Soll etwas nebenher laufen, starte es mit `task.spawn(funktion)`. Mit `task.delay(s, funktion)` läuft etwas später, ohne dass du wartest. `:Destroy()` löscht ein Objekt für immer.
```demo
task.spawn(function()  --» Läuft nebenher
    while true do
        local s = Instance.new("Part")
        s.Size = Vector3.new(3, 3, 3)
        s.Position = Vector3.new(math.random(-20, 20), 40, math.random(-35, -10))
        s.Color = Color3.fromHSV(math.random(), 0.6, 1)
        s.Parent = workspace  --» Nicht verankert: Er fällt
        task.delay(4, function() s:Destroy() end)  --» In 4 Sekunden wieder weg
        task.wait(0.15)  --» Ohne Pause friert alles ein
    end
end)
print("Das hier kommt sofort")
```
?? Warum steht die Endlosschleife in `task.spawn`?
+ Sonst käme der Code darunter nie dran
- Damit sie schneller läuft
- Weil while das braucht
= Die Schleife hört nie auf. Nebenher stört sie niemanden.
!! Baue bröckelnde Platten: 6 Platten namens `Platte` hintereinander. Wer eine berührt, dem wird sie nach 0.5 Sekunden rot, und nach einer weiteren Sekunde verschwindet sie.
```start
for i = 1, 6 do
    local platte = Instance.new("Part")
    platte.Name = "Platte"
    platte.Size = Vector3.new(8, 1, 6)
    platte.Position = Vector3.new(0, 1, -4 - i * 7)
    platte.Color = Color3.fromRGB(230, 200, 120)
    platte.Anchored = true
    platte.Parent = workspace

end
```
```loesung
for i = 1, 6 do
    local platte = Instance.new("Part")
    platte.Name = "Platte"
    platte.Size = Vector3.new(8, 1, 6)
    platte.Position = Vector3.new(0, 1, -4 - i * 7)
    platte.Color = Color3.fromRGB(230, 200, 120)
    platte.Anchored = true
    platte.Parent = workspace

    local broeckelt = false
    platte.Touched:Connect(function(teil)
        if broeckelt or not teil.Parent:FindFirstChild("Humanoid") then return end
        broeckelt = true
        task.wait(0.5)
        platte.Color = Color3.fromRGB(220, 60, 50)
        task.wait(1)
        platte:Destroy()
    end)
end
```
* Schreib das `Connect` **in** die Schleife. Dann hat jede Platte ihre eigene Sperre.
% test (function() local n = 0 for _, p in workspace:GetChildren() do if p.Name == "Platte" then n += 1 end end return n end)() == 6 | Ohne Berührung bleiben alle sechs
% szene W:5-55 frames:200
% test (function() local n = 0 for _, p in workspace:GetChildren() do if p.Name == "Platte" then n += 1 end end return n end)() < 6 | Berührte verschwinden
% bild W:5-75 frames:88
## Klicken
Mit einem `ClickDetector` im Block kannst du ihn anklicken (oder antippen). Sein Ereignis `MouseClick` verrät dir den **Spieler**.
```demo
local wuerfel = Instance.new("Part")
wuerfel.Name = "Wuerfel"
wuerfel.Size = Vector3.new(6, 6, 6)
wuerfel.Position = Vector3.new(0, 4, -16)
wuerfel.Anchored = true
wuerfel.Parent = workspace

local klick = Instance.new("ClickDetector")
klick.Parent = wuerfel  --» Steckt im Block

klick.MouseClick:Connect(function(spieler)  --» Wer hat geklickt?
    wuerfel.Color = Color3.fromHSV(math.random(), 0.7, 1)
    wuerfel.CFrame *= CFrame.Angles(0, math.rad(30), 0)  --» Ein Stück weiterdrehen
    print(spieler.Name .. " hat geklickt")
end)
```
?? Wohin gehört der ClickDetector?
+ In den Block, der anklickbar sein soll
- In den Spieler
- In workspace
= Sein Parent bestimmt, was man anklickt.
!! Bau einen Ballon `Ballon` (Kugel, 4 groß). Jeder Klick macht ihn 1 Stud größer. Bei Größe 8 platzt er (`Destroy`) und es steht `Peng!` in der Ausgabe.
```start
local ballon = Instance.new("Part")
ballon.Name = "Ballon"
ballon.Shape = Enum.PartType.Ball
ballon.Size = Vector3.new(4, 4, 4)
ballon.Position = Vector3.new(0, 7, -16)
ballon.Color = Color3.fromRGB(230, 60, 80)
ballon.Anchored = true
ballon.Parent = workspace

```
```loesung
local ballon = Instance.new("Part")
ballon.Name = "Ballon"
ballon.Shape = Enum.PartType.Ball
ballon.Size = Vector3.new(4, 4, 4)
ballon.Position = Vector3.new(0, 7, -16)
ballon.Color = Color3.fromRGB(230, 60, 80)
ballon.Anchored = true
ballon.Parent = workspace

local klick = Instance.new("ClickDetector")
klick.Parent = ballon

klick.MouseClick:Connect(function()
    ballon.Size += Vector3.new(1, 1, 1)
    if ballon.Size.X >= 8 then
        print("Peng!")
        ballon:Destroy()
    end
end)
```
* Größer: `ballon.Size += Vector3.new(1, 1, 1)`. Danach `ballon.Size.X` prüfen.
% szene klick:Ballon@20 frames:40
% test workspace.Ballon.Size.X == 5 | Ein Klick macht ihn größer
% szene klick:Ballon@20 klick:Ballon@30 klick:Ballon@40 klick:Ballon@50 frames:70
% test workspace:FindFirstChild("Ballon") == nil | Nach vier Klicks ist er geplatzt
% enthaelt /Peng!/ | Und es steht `Peng!` da
% bild klick:Ballon@20 klick:Ballon@30 klick:Ballon@40 frames:60
## Taste drücken
Ein `ProximityPrompt` zeigt „E drücken“, sobald man nah genug ist. Perfekt für Truhen, Türen und Händler. `Triggered` läuft, wenn jemand drückt.
```demo
local truhe = Instance.new("Part")
truhe.Name = "Truhe"
truhe.Size = Vector3.new(6, 4, 4)
truhe.Position = Vector3.new(0, 2, -14)
truhe.Color = Color3.fromRGB(140, 90, 50)
truhe.Material = Enum.Material.Wood
truhe.Anchored = true
truhe.Parent = workspace

local hinweis = Instance.new("ProximityPrompt")
hinweis.ActionText = "Öffnen"  --» Was passiert
hinweis.ObjectText = "Alte Truhe"  --» Womit
hinweis.MaxActivationDistance = 12  --» Ab wann man es sieht
hinweis.Parent = truhe

hinweis.Triggered:Connect(function(spieler)
    print(spieler.Name .. " findet Gold!")
    truhe.Color = Color3.fromRGB(255, 200, 60)
    hinweis.Enabled = false  --» Nur einmal
end)
```
?? Was macht `hinweis.Enabled = false`?
+ Der Hinweis verschwindet, man kann nicht nochmal drücken
- Die Truhe verschwindet
- Das Spiel endet
= So wird die Truhe nur einmal geleert.
!! Bau einen Lichtschalter: Der Block `Schalter` hat einen ProximityPrompt. Jedes Drücken schaltet `Lampe` um: an ist `Neon`, aus ist `Plastic`.
```start
local schalter = Instance.new("Part")
schalter.Name = "Schalter"
schalter.Size = Vector3.new(2, 4, 1)
schalter.Position = Vector3.new(0, 2, -9)
schalter.Anchored = true
schalter.Parent = workspace

local lampe = Instance.new("Part")
lampe.Name = "Lampe"
lampe.Shape = Enum.PartType.Ball
lampe.Size = Vector3.new(5, 5, 5)
lampe.Position = Vector3.new(0, 12, -16)
lampe.Color = Color3.fromRGB(255, 220, 130)
lampe.Material = Enum.Material.Plastic
lampe.Anchored = true
lampe.Parent = workspace

```
```loesung
local schalter = Instance.new("Part")
schalter.Name = "Schalter"
schalter.Size = Vector3.new(2, 4, 1)
schalter.Position = Vector3.new(0, 2, -9)
schalter.Anchored = true
schalter.Parent = workspace

local lampe = Instance.new("Part")
lampe.Name = "Lampe"
lampe.Shape = Enum.PartType.Ball
lampe.Size = Vector3.new(5, 5, 5)
lampe.Position = Vector3.new(0, 12, -16)
lampe.Color = Color3.fromRGB(255, 220, 130)
lampe.Material = Enum.Material.Plastic
lampe.Anchored = true
lampe.Parent = workspace

local hinweis = Instance.new("ProximityPrompt")
hinweis.ActionText = "Licht"
hinweis.MaxActivationDistance = 14
hinweis.Parent = schalter

local an = false
hinweis.Triggered:Connect(function()
    an = not an
    lampe.Material = if an then Enum.Material.Neon else Enum.Material.Plastic
end)
```
* Umschalten: `an = not an` macht aus wahr falsch und umgekehrt.
% test workspace.Lampe.Material == Enum.Material.Plastic | Am Anfang ist sie aus
% szene E:20-23 frames:40
% test workspace.Lampe.Material == Enum.Material.Neon | Einmal drücken: an
% szene E:20-23 E:40-43 frames:60
% test workspace.Lampe.Material == Enum.Material.Plastic | Zweimal drücken: wieder aus
% bild E:20-23 frames:50
## Schilder für Code
Hast du 50 Lavablöcke, willst du nicht 50 mal denselben Code. Gib ihnen ein **Tag**, also ein Etikett, und behandle alle mit einer Schleife. Der `CollectionService` findet sie. **Attribute** sind eigene Werte an einem Objekt: `block:SetAttribute("Schaden", 20)`.

Dienste wie diesen holst du oben im Skript mit `game:GetService("Name")`.
```demo
local CollectionService = game:GetService("CollectionService")

for i = 1, 5 do
    local p = Instance.new("Part")
    p.Name = "Stachel"
    p.Size = Vector3.new(6, 1, 4)
    p.Position = Vector3.new(0, 0.5, -8 - i * 8)
    p.Color = Color3.fromRGB(255, 200 - i * 35, 60)
    p.Anchored = true
    p:SetAttribute("Schaden", i * 10)  --» Jeder Block hat seinen eigenen Wert
    p:AddTag("Gefahr")  --» Das Etikett
    p.Parent = workspace
end

for _, block in CollectionService:GetTagged("Gefahr") do  --» Alle mit diesem Etikett
    block.Touched:Connect(function(teil)
        local h = teil.Parent:FindFirstChild("Humanoid")
        if h then h:TakeDamage(block:GetAttribute("Schaden")) end  --» Zieht Leben ab
    end)
end
```
?? Was ist der Vorteil von Tags?
+ Ein Stück Code gilt für alle Blöcke mit dem Etikett
- Blöcke werden schneller
- Man sieht die Tags im Spiel
= Neue Blöcke brauchen nur das Etikett, keinen neuen Code.
!! Es gibt drei Pads mit dem Tag `Tempo`. Jedes hat ein Attribut `Wert`. Schreibe **eine** Schleife, die allen beibringt: Wer mich berührt, bekommt `WalkSpeed = Wert`.
```start
local CollectionService = game:GetService("CollectionService")

for i, wert in {30, 50, 8} do
    local pad = Instance.new("Part")
    pad.Name = "Pad" .. i
    pad.Size = Vector3.new(8, 0.6, 5)
    pad.Position = Vector3.new(0, 0.3, i * -15)
    pad.Color = Color3.fromRGB(80, 160 + i * 25, 255 - i * 60)
    pad.Anchored = true
    pad:SetAttribute("Wert", wert)
    pad:AddTag("Tempo")
    pad.Parent = workspace
end

```
```loesung
local CollectionService = game:GetService("CollectionService")

for i, wert in {30, 50, 8} do
    local pad = Instance.new("Part")
    pad.Name = "Pad" .. i
    pad.Size = Vector3.new(8, 0.6, 5)
    pad.Position = Vector3.new(0, 0.3, i * -15)
    pad.Color = Color3.fromRGB(80, 160 + i * 25, 255 - i * 60)
    pad.Anchored = true
    pad:SetAttribute("Wert", wert)
    pad:AddTag("Tempo")
    pad.Parent = workspace
end

for _, pad in CollectionService:GetTagged("Tempo") do
    pad.Touched:Connect(function(teil)
        local humanoid = teil.Parent:FindFirstChild("Humanoid")
        if humanoid then
            humanoid.WalkSpeed = pad:GetAttribute("Wert")
        end
    end)
end
```
* `for _, pad in CollectionService:GetTagged("Tempo") do`
% szene W:5-58 frames:64
% test workspace.Spieler.Humanoid.WalkSpeed == 30 | Das erste Pad macht dich schneller
% szene W:5-75 frames:82
% test workspace.Spieler.Humanoid.WalkSpeed == 50 | Das zweite noch mehr
% code /GetTagged/ | Nutze `GetTagged`
### Schatzkammer
!! Ein kleines Rätsel aus drei Teilen: Erst die Platte finden, dann den Hebel, dann die Truhe.
~ Die Tür `Tuer` versperrt die Kammer. Sie geht erst auf, wenn die Platte `Platte` berührt **und** der Hebel `Hebel` angeklickt wurde, egal in welcher Reihenfolge
~ Beide werden grün, wenn sie aktiv sind
~ Offen heißt: `CanCollide = false`, `Transparency = 0.8`
~ In der Kammer steht `Truhe` mit einem ProximityPrompt. Beim Öffnen steht `Schatz gefunden!` in der Ausgabe, aber nur beim ersten Mal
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

local grau = Color3.fromRGB(130, 130, 140)
local gruen = Color3.fromRGB(80, 210, 110)
teil("Wand", Vector3.new(-13, 6, -20), Vector3.new(18, 12, 2), grau)
teil("Wand", Vector3.new(13, 6, -20), Vector3.new(18, 12, 2), grau)
local tuer = teil("Tuer", Vector3.new(0, 6, -20), Vector3.new(8, 12, 1), Color3.fromRGB(140, 90, 50))
local platte = teil("Platte", Vector3.new(0, 0.3, -12), Vector3.new(5, 0.6, 4), Color3.fromRGB(200, 60, 60))
local hebel = teil("Hebel", Vector3.new(9, 5, -18.5), Vector3.new(2, 4, 1), Color3.fromRGB(200, 60, 60))
local truhe = teil("Truhe", Vector3.new(0, 2, -32), Vector3.new(6, 4, 4), Color3.fromRGB(230, 180, 60))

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

local grau = Color3.fromRGB(130, 130, 140)
local gruen = Color3.fromRGB(80, 210, 110)
teil("Wand", Vector3.new(-13, 6, -20), Vector3.new(18, 12, 2), grau).Material = Enum.Material.Brick
teil("Wand", Vector3.new(13, 6, -20), Vector3.new(18, 12, 2), grau).Material = Enum.Material.Brick
local tuer = teil("Tuer", Vector3.new(0, 6, -20), Vector3.new(8, 12, 1), Color3.fromRGB(140, 90, 50))
local platte = teil("Platte", Vector3.new(0, 0.3, -12), Vector3.new(5, 0.6, 4), Color3.fromRGB(200, 60, 60))
local hebel = teil("Hebel", Vector3.new(9, 5, -18.5), Vector3.new(2, 4, 1), Color3.fromRGB(200, 60, 60))
local truhe = teil("Truhe", Vector3.new(0, 2, -32), Vector3.new(6, 4, 4), Color3.fromRGB(230, 180, 60))

local platteAn, hebelAn = false, false

local function pruefen()
    if platteAn and hebelAn then
        tuer.CanCollide = false
        tuer.Transparency = 0.8
    end
end

platte.Touched:Connect(function(t)
    if t.Parent:FindFirstChild("Humanoid") then
        platteAn = true
        platte.Color = gruen
        pruefen()
    end
end)

local klick = Instance.new("ClickDetector")
klick.Parent = hebel
klick.MouseClick:Connect(function()
    hebelAn = true
    hebel.Color = gruen
    pruefen()
end)

local hinweis = Instance.new("ProximityPrompt")
hinweis.ActionText = "Öffnen"
hinweis.Parent = truhe
hinweis.Triggered:Connect(function()
    hinweis.Enabled = false
    truhe.Material = Enum.Material.Neon
    print("Schatz gefunden!")
end)
```
* Zwei Variablen merken sich, was schon aktiv ist. Eine Funktion prüft beide und wird von beiden Ereignissen aufgerufen.
% szene W:5-50 frames:80
% test workspace.Tuer.CanCollide | Nur die Platte reicht nicht
% szene klick:Hebel@20 frames:80
% test workspace.Tuer.CanCollide | Nur der Hebel reicht nicht
% szene klick:Hebel@20 W:25-190 E:170-173 E:185-188 frames:200
% test not workspace.Tuer.CanCollide and workspace.Tuer.Transparency == 0.8 | Beides zusammen öffnet die Tür
% enthaelt /Schatz gefunden!/ | Die Truhe lässt sich öffnen
% bild klick:Hebel@20 W:25-75 frames:90 cam:12,14,8,0,4,-24

# Spieler und Punkte | art roblox
Wer spielt mit, wie viele Münzen hat jeder, und wo geht es nach dem Tod weiter?
## Ein Spieler kommt
Der Dienst `Players` kennt alle, die mitspielen. `PlayerAdded` meldet jeden neuen **Spieler**. Der Spieler ist nicht die Figur: Die Figur heißt `Character` und wird nach jedem Tod neu gebaut. Dafür gibt es `CharacterAdded`.
```demo
local Players = game:GetService("Players")

Players.PlayerAdded:Connect(function(spieler)  --» Einmal, wenn jemand beitritt
    print("Willkommen, " .. spieler.Name)
    spieler.CharacterAdded:Connect(function(figur)  --» Bei jedem neuen Leben
        local humanoid = figur:WaitForChild("Humanoid")  --» Wartet, bis er da ist
        humanoid.WalkSpeed = 24
        print("Neue Figur, Tempo " .. humanoid.WalkSpeed)
    end)
end)
```
?? Warum `CharacterAdded` und nicht alles direkt in `PlayerAdded`?
+ Nach jedem Tod gibt es eine neue Figur, und die Werte fangen von vorn an
- PlayerAdded ist zu langsam
- Es ist nur schöner
= Der Spieler bleibt, die Figur wechselt.
!! Gib jeder neuen Figur 200 Leben (`MaxHealth` **und** `Health`) und leuchtende Farbe: Alle Teile des Körpers bekommen `Enum.Material.Neon`.
```start
local Players = game:GetService("Players")

Players.PlayerAdded:Connect(function(spieler)

end)
```
```loesung
local Players = game:GetService("Players")

Players.PlayerAdded:Connect(function(spieler)
    spieler.CharacterAdded:Connect(function(figur)
        local humanoid = figur:WaitForChild("Humanoid")
        humanoid.MaxHealth = 200
        humanoid.Health = 200
        for _, teil in figur:GetChildren() do
            if teil:IsA("BasePart") then
                teil.Material = Enum.Material.Neon
            end
        end
    end)
end)
```
* `figur:GetChildren()` gibt alle Kinder. Nur Bausteine nehmen: `teil:IsA("BasePart")`.
* Setze `MaxHealth` zuerst, sonst wird `Health` bei 100 gekappt.
% test workspace.Spieler.Humanoid.Health == 200 and workspace.Spieler.Humanoid.MaxHealth == 200 | 200 Leben
% test workspace.Spieler.Head.Material == Enum.Material.Neon | Der Körper leuchtet
## Die Bestenliste
Leg in den Spieler einen Ordner namens genau `leaderstats`, alles klein. Darin liegen Zahlen als `IntValue`. Roblox zeigt sie dann von selbst oben rechts an. Den Wert änderst du mit `.Value`.
```demo
local Players = game:GetService("Players")

Players.PlayerAdded:Connect(function(spieler)
    local stats = Instance.new("Folder")
    stats.Name = "leaderstats"  --» Genau so geschrieben, sonst erscheint nichts
    stats.Parent = spieler

    local muenzen = Instance.new("IntValue")  --» Eine ganze Zahl zum Anzeigen
    muenzen.Name = "Münzen"
    muenzen.Value = 0
    muenzen.Parent = stats

    while true do
        task.wait(1)
        muenzen.Value += 5  --» Jede Sekunde 5 dazu
    end
end)
```
?? Was ist falsch an `muenzen += 5`?
+ muenzen ist ein Objekt, die Zahl steckt in muenzen.Value
- Es muss minus sein
- Nichts
= Das Objekt ist die Schachtel, Value der Inhalt.
!! Richte zwei Werte ein: `Gold` mit 100 und `Level` mit 1. Jede halbe Sekunde kommen 50 Gold dazu. Sobald 250 erreicht sind, kostet das 250 Gold und das Level steigt um 1.
```start
local Players = game:GetService("Players")

Players.PlayerAdded:Connect(function(spieler)

end)
```
```loesung
local Players = game:GetService("Players")

Players.PlayerAdded:Connect(function(spieler)
    local stats = Instance.new("Folder")
    stats.Name = "leaderstats"
    stats.Parent = spieler

    local gold = Instance.new("IntValue")
    gold.Name = "Gold"
    gold.Value = 100
    gold.Parent = stats

    local level = Instance.new("IntValue")
    level.Name = "Level"
    level.Value = 1
    level.Parent = stats

    while true do
        task.wait(0.5)
        gold.Value += 50
        if gold.Value >= 250 then
            gold.Value -= 250
            level.Value += 1
        end
    end
end)
```
* Zwei `IntValue`, beide mit `Parent = stats`.
% test game.Players.Spieler.leaderstats.Level.Value == 2 | Nach zweieinhalb Sekunden ist Level 2 erreicht
% szene frames:20
% test game.Players.Spieler.leaderstats.Gold.Value == 100 | Am Anfang sind es 100 Gold
% test game.Players.Spieler.leaderstats.Level.Value == 1 | Und Level 1
## Münzen sammeln
Jetzt kommt alles zusammen: Die Münze wird berührt, du findest die Figur, dann mit `Players:GetPlayerFromCharacter(figur)` den Spieler, und dessen Punkte steigen.
```demo
local Players = game:GetService("Players")

Players.PlayerAdded:Connect(function(spieler)
    local stats = Instance.new("Folder")
    stats.Name = "leaderstats"
    stats.Parent = spieler
    local m = Instance.new("IntValue")
    m.Name = "Münzen"
    m.Parent = stats
end)

for i = 1, 6 do
    local muenze = Instance.new("Part")
    muenze.Shape = Enum.PartType.Cylinder  --» Liegt auf der Seite, wie ein Rad
    muenze.Size = Vector3.new(0.6, 3, 3)
    muenze.CFrame = CFrame.new(0, 3, -6 - i * 6) * CFrame.Angles(0, math.rad(90), 0)
    muenze.Color = Color3.fromRGB(255, 200, 40)
    muenze.Anchored = true
    muenze.CanCollide = false  --» Man läuft hindurch
    muenze.Parent = workspace
    muenze.Touched:Connect(function(teil)
        local spieler = Players:GetPlayerFromCharacter(teil.Parent)  --» Von der Figur zum Spieler
        if spieler and muenze.Parent then  --» Noch nicht eingesammelt
            muenze:Destroy()
            spieler.leaderstats["Münzen"].Value += 1
        end
    end)
end
```
?? Was gibt `GetPlayerFromCharacter` zurück, wenn ein Stein die Münze berührt?
- Den nächsten Spieler
+ nil
- Den Stein
= Dann läuft der Code im if nicht.
!! Erweitere: Eine Reihe aus 5 Münzen namens `Muenze` und dahinter ein roter Edelstein `Rubin`. Eine Münze zählt 1, der Rubin 10. Beides verschwindet beim Einsammeln. Schreib **eine** Funktion `sammelbar(teil, wert)`.
```start
local Players = game:GetService("Players")

Players.PlayerAdded:Connect(function(spieler)
    local stats = Instance.new("Folder")
    stats.Name = "leaderstats"
    stats.Parent = spieler
    local p = Instance.new("IntValue")
    p.Name = "Punkte"
    p.Parent = stats
end)

local function sammelbar(teil, wert)

end

```
```loesung
local Players = game:GetService("Players")

Players.PlayerAdded:Connect(function(spieler)
    local stats = Instance.new("Folder")
    stats.Name = "leaderstats"
    stats.Parent = spieler
    local p = Instance.new("IntValue")
    p.Name = "Punkte"
    p.Parent = stats
end)

local function sammelbar(teil, wert)
    teil.Anchored = true
    teil.CanCollide = false
    teil.Parent = workspace
    teil.Touched:Connect(function(beruehrer)
        local spieler = Players:GetPlayerFromCharacter(beruehrer.Parent)
        if spieler and teil.Parent then
            teil:Destroy()
            spieler.leaderstats.Punkte.Value += wert
        end
    end)
end

for i = 1, 5 do
    local m = Instance.new("Part")
    m.Name = "Muenze"
    m.Shape = Enum.PartType.Ball
    m.Size = Vector3.new(2, 2, 2)
    m.Position = Vector3.new(0, 3, -8 - i * 5)
    m.Color = Color3.fromRGB(255, 200, 40)
    sammelbar(m, 1)
end

local rubin = Instance.new("Part")
rubin.Name = "Rubin"
rubin.Size = Vector3.new(2.4, 2.4, 2.4)
rubin.CFrame = CFrame.new(0, 3, -40) * CFrame.Angles(math.rad(45), 0, math.rad(45))
rubin.Color = Color3.fromRGB(230, 30, 70)
rubin.Material = Enum.Material.Neon
sammelbar(rubin, 10)
```
* Der Wert kommt als Parameter mit: `spieler.leaderstats.Punkte.Value += wert`.
% teil Rubin | Der Rubin ist da
% szene W:5-52 frames:60
% test game.Players.Spieler.leaderstats.Punkte.Value == 1 | Die erste Münze zählt 1
% szene W:5-190 geh:Rubin@195 frames:230
% test game.Players.Spieler.leaderstats.Punkte.Value == 15 | Alle fünf und der Rubin ergeben 15
% test workspace:FindFirstChild("Muenze") == nil | Alle Münzen sind weg
## Verstärker auf Zeit
Ein Tempo-Trank hält nur ein paar Sekunden. Merke dir den alten Wert, ändere ihn, warte und setze ihn zurück. Ein Attribut am Spieler verhindert, dass er doppelt wirkt.
```demo
local trank = Instance.new("Part")
trank.Name = "Trank"
trank.Shape = Enum.PartType.Ball
trank.Size = Vector3.new(3, 3, 3)
trank.Position = Vector3.new(0, 3, -12)
trank.Color = Color3.fromRGB(60, 220, 240)
trank.Material = Enum.Material.Neon
trank.Anchored = true
trank.CanCollide = false
trank.Parent = workspace

trank.Touched:Connect(function(teil)
    local figur = teil.Parent
    local h = figur:FindFirstChild("Humanoid")
    if not h or figur:GetAttribute("Schnell") then return end  --» Wirkt schon? Dann nichts tun
    figur:SetAttribute("Schnell", true)
    h.WalkSpeed = 50
    task.wait(3)
    h.WalkSpeed = 16  --» Zurück auf normal
    figur:SetAttribute("Schnell", nil)
end)
```
?? Was wäre ohne das Attribut?
+ Mehrere Tränke liefen gleichzeitig, und der erste würde alles zu früh beenden
- Der Trank wäre stärker
- Nichts
= Jede Berührung startet ihre eigene Uhr.
!! Bau einen Unsichtbarkeits-Stein `Geist`: Nach der Berührung ist der ganze Körper 2 Sekunden lang fast unsichtbar (`Transparency = 0.8`), dann wieder normal. Das `HumanoidRootPart` lässt du aus, es ist immer unsichtbar.
```start
local geist = Instance.new("Part")
geist.Name = "Geist"
geist.Size = Vector3.new(3, 3, 3)
geist.Position = Vector3.new(0, 3, -12)
geist.Color = Color3.fromRGB(200, 200, 255)
geist.Anchored = true
geist.CanCollide = false
geist.Parent = workspace

local function sichtbarkeit(figur, wert)

end

```
```loesung
local geist = Instance.new("Part")
geist.Name = "Geist"
geist.Size = Vector3.new(3, 3, 3)
geist.Position = Vector3.new(0, 3, -12)
geist.Color = Color3.fromRGB(200, 200, 255)
geist.Anchored = true
geist.CanCollide = false
geist.Parent = workspace

local function sichtbarkeit(figur, wert)
    for _, t in figur:GetChildren() do
        if t:IsA("BasePart") and t.Name ~= "HumanoidRootPart" then
            t.Transparency = wert
        end
    end
end

geist.Touched:Connect(function(teil)
    local figur = teil.Parent
    if not figur:FindFirstChild("Humanoid") or figur:GetAttribute("Geist") then return end
    figur:SetAttribute("Geist", true)
    sichtbarkeit(figur, 0.8)
    task.wait(2)
    sichtbarkeit(figur, 0)
    figur:SetAttribute("Geist", nil)
end)
```
* Eine Schleife über `figur:GetChildren()`, darin zwei Prüfungen.
% szene W:5-60 frames:80
% test workspace.Spieler.Head.Transparency == 0.8 | Nach der Berührung fast unsichtbar
% szene W:5-90 frames:230
% test workspace.Spieler.Head.Transparency == 0 | Danach wieder normal
% test workspace.Spieler.HumanoidRootPart.Transparency == 1 | Das HumanoidRootPart bleibt unsichtbar
% bild W:5-45 frames:70
## Speicherpunkte
In einem Hindernislauf willst du nach dem Tod nicht von vorn anfangen. Merke dir am **Spieler**, welcher Speicherpunkt der letzte war. Bei `CharacterAdded` setzt du die neue Figur dorthin, mit `figur:PivotTo(CFrame)`.
```demo
local Players = game:GetService("Players")
local letzter = {}  --» Zu jedem Spieler der letzte Punkt

for i = 1, 3 do
    local punkt = Instance.new("Part")
    punkt.Name = "Punkt" .. i
    punkt.Size = Vector3.new(8, 1, 8)
    punkt.Position = Vector3.new(0, 0.5, i * -18)
    punkt.Color = Color3.fromRGB(230, 230, 235)
    punkt.Anchored = true
    punkt.Parent = workspace
    punkt.Touched:Connect(function(teil)
        local spieler = Players:GetPlayerFromCharacter(teil.Parent)
        if spieler then
            letzter[spieler] = punkt  --» Der Spieler selbst ist der Schlüssel
            punkt.Color = Color3.fromRGB(80, 210, 110)
        end
    end)
end

Players.PlayerAdded:Connect(function(spieler)
    spieler.CharacterAdded:Connect(function(figur)
        local punkt = letzter[spieler]
        if punkt then
            task.wait()  --» Einen Moment warten, bis die Figur steht
            figur:PivotTo(punkt.CFrame + Vector3.new(0, 4, 0))
        end
    end)
end)
```
?? Warum wird der Punkt am Spieler gemerkt und nicht an der Figur?
+ Die Figur gibt es nach dem Tod nicht mehr
- Figuren haben keine Werte
- Das ist egal
= Was den Tod überleben soll, gehört zum Spieler.
!! Baue einen Speicherpunkt `Punkt` bei `0, 0.5, -20` und dahinter eine Lava `Lava` bei `0, 0.5, -34`. Wer in der Lava stirbt, macht am Punkt weiter. Setze `Players.RespawnTime = 1`, damit es schneller geht.
```start
local Players = game:GetService("Players")
Players.RespawnTime = 1
local letzter = {}

local function platte(name, z, farbe)
    local p = Instance.new("Part")
    p.Name = name
    p.Size = Vector3.new(14, 1, 8)
    p.Position = Vector3.new(0, 0.5, z)
    p.Color = farbe
    p.Anchored = true
    p.Parent = workspace
    return p
end

local punkt = platte("Punkt", -20, Color3.fromRGB(80, 210, 110))
local lava = platte("Lava", -34, Color3.fromRGB(255, 90, 30))

```
```loesung
local Players = game:GetService("Players")
Players.RespawnTime = 1
local letzter = {}

local function platte(name, z, farbe)
    local p = Instance.new("Part")
    p.Name = name
    p.Size = Vector3.new(14, 1, 8)
    p.Position = Vector3.new(0, 0.5, z)
    p.Color = farbe
    p.Anchored = true
    p.Parent = workspace
    return p
end

local punkt = platte("Punkt", -20, Color3.fromRGB(80, 210, 110))
local lava = platte("Lava", -34, Color3.fromRGB(255, 90, 30))
lava.Material = Enum.Material.CrackedLava

punkt.Touched:Connect(function(teil)
    local spieler = Players:GetPlayerFromCharacter(teil.Parent)
    if spieler then letzter[spieler] = punkt end
end)

lava.Touched:Connect(function(teil)
    local humanoid = teil.Parent:FindFirstChild("Humanoid")
    if humanoid then humanoid.Health = 0 end
end)

Players.PlayerAdded:Connect(function(spieler)
    spieler.CharacterAdded:Connect(function(figur)
        if letzter[spieler] then
            task.wait()
            figur:PivotTo(letzter[spieler].CFrame + Vector3.new(0, 4, 0))
        end
    end)
end)
```
* Drei Ereignisse: Punkt berührt (merken), Lava berührt (Leben 0), neue Figur (hinsetzen).
% szene W:5-140 frames:270
% test workspace.Spieler.Humanoid.Health > 0 | Nach dem Tod lebt man wieder
% test math.abs(workspace.Spieler.HumanoidRootPart.Position.Z + 20) < 6 | Und steht am Speicherpunkt
% bild W:5-80 frames:90
### Münzjagd
!! Dein erstes ganzes Roblox-Spiel: 30 Sekunden, überall Münzen, wer sammelt am meisten?
~ `leaderstats` mit `Münzen` und `Rekord`
~ 25 Münzen namens `Muenze` an zufälligen Stellen, höchstens 40 Studs vom Start. Eingesammelt erscheint sofort irgendwo eine neue
~ Nach 30 Sekunden ist die Runde vorbei: `Rekord` wird aktualisiert, `Münzen` geht auf 0, `Runde vorbei: 7 Münzen` steht in der Ausgabe, und die nächste Runde beginnt
~ Mindestens 10 Hindernisse (Bäume, Felsen, Mauern), damit es nicht zu leicht ist
```start
local Players = game:GetService("Players")

Players.PlayerAdded:Connect(function(spieler)

end)

```
```loesung
local Players = game:GetService("Players")
local RUNDE = 30

local function wert(name, eltern)
    local w = Instance.new("IntValue")
    w.Name = name
    w.Parent = eltern
    return w
end

Players.PlayerAdded:Connect(function(spieler)
    local stats = Instance.new("Folder")
    stats.Name = "leaderstats"
    stats.Parent = spieler
    wert("Münzen", stats)
    wert("Rekord", stats)
    spieler.CharacterAdded:Connect(function(figur)
        figur:WaitForChild("Humanoid").WalkSpeed = 24
    end)
end)

local function zufallsort(hoehe)
    return Vector3.new(math.random(-40, 40), hoehe, math.random(-40, 40))
end

local function neueMuenze()
    local m = Instance.new("Part")
    m.Name = "Muenze"
    m.Shape = Enum.PartType.Cylinder
    m.Size = Vector3.new(0.5, 3, 3)
    m.Position = zufallsort(2.6)
    m.Color = Color3.fromRGB(255, 196, 40)
    m.Material = Enum.Material.Metal
    m.Anchored = true
    m.CanCollide = false
    m.Parent = workspace

    m.Touched:Connect(function(teil)
        local spieler = Players:GetPlayerFromCharacter(teil.Parent)
        if spieler and m.Parent then
            m:Destroy()
            spieler.leaderstats["Münzen"].Value += 1
            neueMuenze()
        end
    end)
end

local function baum(ort)
    local stamm = Instance.new("Part")
    stamm.Size = Vector3.new(1.6, 6, 1.6)
    stamm.Position = ort + Vector3.new(0, 3, 0)
    stamm.Color = Color3.fromRGB(112, 80, 54)
    stamm.Material = Enum.Material.Wood
    stamm.Anchored = true
    stamm.Parent = workspace
    for i = 0, 2 do
        local krone = Instance.new("Part")
        krone.Shape = Enum.PartType.Ball
        krone.Size = Vector3.one * (7 - i * 1.6)
        krone.Position = ort + Vector3.new(0, 7 + i * 2.4, 0)
        krone.Color = Color3.fromRGB(64 + i * 14, 132 + i * 14, 72)
        krone.Material = Enum.Material.Grass
        krone.Anchored = true
        krone.Parent = workspace
    end
end

for i = 1, 14 do
    local ort = zufallsort(0)
    if ort.Magnitude > 12 then baum(ort) end
end
for i = 1, 8 do
    local fels = Instance.new("Part")
    fels.Size = Vector3.new(math.random(4, 8), math.random(3, 6), math.random(4, 8))
    local ort = zufallsort(1)
    if ort.Magnitude < 12 then ort += Vector3.new(24, 0, 0) end
    fels.CFrame = CFrame.new(ort) * CFrame.Angles(0, math.random() * 6, 0.15)
    fels.Color = Color3.fromRGB(140, 142, 150)
    fels.Material = Enum.Material.Slate
    fels.Anchored = true
    fels.Parent = workspace
end
for i = 1, 25 do neueMuenze() end

while true do
    task.wait(RUNDE)
    for _, spieler in Players:GetPlayers() do
        local stats = spieler:FindFirstChild("leaderstats")
        if stats then
            local anzahl = stats["Münzen"].Value
            print(`Runde vorbei: {anzahl} Münzen`)
            stats.Rekord.Value = math.max(stats.Rekord.Value, anzahl)
            stats["Münzen"].Value = 0
        end
    end
end
```
* Schreibe `neueMuenze()` als Funktion. Sie ruft sich beim Einsammeln selbst wieder auf.
* Zufälliger Ort: `Vector3.new(math.random(-40, 40), 2.6, math.random(-40, 40))`
* Die Rundenuhr ist eine `while true do` mit `task.wait(30)`, ganz unten im Skript.
% test (function() local n = 0 for _, p in workspace:GetDescendants() do if p.Name == "Muenze" then n += 1 end end return n end)() == 25 | 25 Münzen liegen herum
% test (function() local n = 0 for _, p in workspace:GetDescendants() do if p:IsA("BasePart") and p.Name ~= "Muenze" and p.CanCollide and not p.Parent:FindFirstChild("Humanoid") then n += 1 end end return n end)() >= 12 | Mindestens 10 Hindernisse
% test game.Players.Spieler.leaderstats.Rekord.Value == 0 | Der Rekord beginnt bei 0
% szene geh:Muenze@20 geh:Muenze@80 geh:Muenze@140 frames:200
% test game.Players.Spieler.leaderstats["Münzen"].Value >= 2 | Berühren sammelt ein
% test (function() local n = 0 for _, p in workspace:GetDescendants() do if p.Name == "Muenze" then n += 1 end end return n end)() == 25 | Eingesammelte Münzen kommen neu
% szene geh:Muenze@20 geh:Muenze@80 geh:Muenze@140 frames:1830
% enthaelt /Runde vorbei: \d+ Münzen/ | Nach 30 Sekunden endet die Runde
% test game.Players.Spieler.leaderstats.Rekord.Value > 0 and game.Players.Spieler.leaderstats["Münzen"].Value <= 1 | Der Rekord wird gemerkt, die Münzen beginnen neu
% bild W:5-40 frames:60 cam:26,24,30,0,0,-2
### Hindernislauf | gross
!! Ein kompletter Obby über dem Abgrund, wie er in Roblox jeden Tag gespielt wird.
~ Mindestens 20 Plattformen in der Luft, die zusammen einen Weg bilden, mit Lücken zum Springen
~ Mindestens 3 Lavateile, die töten, und mindestens 2 bröckelnde Platten
~ 3 Speicherpunkte (`Punkt1` bis `Punkt3`). Nach dem Tod geht es am letzten weiter
~ `leaderstats` mit `Etappe` und `Tode`
~ Am Ende eine Plattform `Ziel`: Wer sie erreicht, sieht `Geschafft in 42 Sekunden!` in der Ausgabe
~ Schön machen: Farbe, Material, ein roter Faden
```start
local Players = game:GetService("Players")
Players.RespawnTime = 1

local function platte(name, ort, groesse, farbe)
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
local Players = game:GetService("Players")
Players.RespawnTime = 1

local letzter = {}
local start = {}

local function platte(name, ort, groesse, farbe, material)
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

local function lava(ort, groesse)
    local p = platte("Lava", ort, groesse, Color3.fromRGB(255, 88, 28), Enum.Material.CrackedLava)
    p.Touched:Connect(function(teil)
        local h = teil.Parent:FindFirstChild("Humanoid")
        if h then h.Health = 0 end
    end)
end

local function broeckelnd(ort, groesse)
    local p = platte("Broeckelt", ort, groesse, Color3.fromRGB(214, 176, 112), Enum.Material.Sand)
    local an = false
    p.Touched:Connect(function(teil)
        if an or not teil.Parent:FindFirstChild("Humanoid") then return end
        an = true
        for i = 1, 4 do
            task.wait(0.2)
            p.Transparency = i * 0.2
        end
        p.CanCollide = false
        p.Transparency = 1
        task.wait(2)
        p.CanCollide = true
        p.Transparency = 0
        an = false
    end)
end

local function speicherpunkt(nummer, ort)
    local p = platte("Punkt" .. nummer, ort, Vector3.new(10, 1, 10), Color3.fromRGB(236, 238, 242), Enum.Material.Marble)
    p.Touched:Connect(function(teil)
        local spieler = Players:GetPlayerFromCharacter(teil.Parent)
        if spieler and spieler.leaderstats.Etappe.Value < nummer then
            spieler.leaderstats.Etappe.Value = nummer
            letzter[spieler] = p
            p.Color = Color3.fromRGB(88, 214, 124)
            p.Material = Enum.Material.Neon
        end
    end)
end

-- Der Weg: Jeder Schritt geht von hier aus weiter nach vorn
local ort = Vector3.new(0, 10, -14)
local function weiter(dx, dy, dz)
    ort += Vector3.new(dx, dy, dz)
    return ort
end
local function farbe(i)
    return Color3.fromHSV(0.52 + i * 0.012, 0.55, 0.9)
end

-- Aufgang vom Start
for i = 1, 9 do
    platte("Stufe", Vector3.new(0, i - 0.5, -6 - i * 1.4), Vector3.new(8, 1, 1.4), farbe(i))
end

-- Etappe 1: einfache Sprünge
platte("Weg", weiter(0, 0, -10), Vector3.new(8, 1, 8), farbe(1))
for i = 1, 6 do
    platte("Weg", weiter(if i % 2 == 0 then 4 else -4, 0.8, -9), Vector3.new(5, 1, 5), farbe(i + 1))
end
speicherpunkt(1, weiter(0, 0, -12))

-- Etappe 2: Lava auf dem Weg
for i = 1, 4 do
    local p = weiter(0, 0, -13)
    platte("Weg", p, Vector3.new(9, 1, 9), farbe(i + 8))
    lava(p + Vector3.new(if i % 2 == 0 then 2.5 else -2.5, 1, 0), Vector3.new(4, 1, 2))
end
speicherpunkt(2, weiter(0, 0, -13))

-- Etappe 3: bröckelnde Platten und dünne Balken
for i = 1, 4 do
    broeckelnd(weiter(if i % 2 == 0 then -5 else 5, 0.6, -8), Vector3.new(5, 1, 5))
end
platte("Balken", weiter(0, 0, -14), Vector3.new(1.6, 1, 20), farbe(15), Enum.Material.Neon)
speicherpunkt(3, weiter(0, 0, -17))

-- Etappe 4: hoch hinaus
for i = 1, 6 do
    platte("Weg", weiter(math.sin(i) * 5, 3, -7), Vector3.new(4.5, 1, 4.5), farbe(i + 15))
end
local ziel = platte("Ziel", weiter(0, 1, -12), Vector3.new(14, 1, 14), Color3.fromRGB(255, 205, 60), Enum.Material.Neon)

ziel.Touched:Connect(function(teil)
    local spieler = Players:GetPlayerFromCharacter(teil.Parent)
    if spieler and start[spieler] then
        print(`Geschafft in {math.floor(os.clock() - start[spieler])} Sekunden!`)
        start[spieler] = nil
    end
end)

Players.PlayerAdded:Connect(function(spieler)
    local stats = Instance.new("Folder")
    stats.Name = "leaderstats"
    stats.Parent = spieler
    for _, name in {"Etappe", "Tode"} do
        local w = Instance.new("IntValue")
        w.Name = name
        w.Parent = stats
    end
    start[spieler] = os.clock()

    spieler.CharacterAdded:Connect(function(figur)
        local h = figur:WaitForChild("Humanoid")
        h.Died:Connect(function() stats.Tode.Value += 1 end)
        if letzter[spieler] then
            task.wait()
            figur:PivotTo(letzter[spieler].CFrame + Vector3.new(0, 4, 0))
        end
    end)
end)

-- Wer herunterfällt, stirbt sofort
task.spawn(function()
    while true do
        task.wait(0.2)
        for _, spieler in Players:GetPlayers() do
            local figur = spieler.Character
            if figur and spieler.leaderstats.Etappe.Value > 0 and figur:GetPivot().Position.Y < 5 then
                figur.Humanoid.Health = 0
            end
        end
    end
end)
```
* Merke dir den aktuellen Ort in einer Variable und schiebe ihn mit einer Funktion `weiter(dx, dy, dz)` vorwärts. So planst du nur Schritte, keine festen Orte.
* Ein normaler Sprung schafft etwa 7 Studs hoch und 12 weit.
* Eigene Funktionen für Lava, Bröckeln und Speicherpunkt halten alles übersichtlich.
% form wuerfel>=26 | Mindestens 20 Plattformen
% test (function() local n = 0 for _, p in workspace:GetDescendants() do if p:IsA("BasePart") and p.Position.Y > 3 and p.Anchored then n += 1 end end return n end)() >= 20 | Der Weg liegt in der Luft
% test workspace.Punkt1 and workspace.Punkt2 and workspace.Punkt3 | Drei Speicherpunkte
% teil Ziel | Es gibt ein Ziel
% test game.Players.Spieler.leaderstats.Etappe.Value == 0 and game.Players.Spieler.leaderstats.Tode.Value == 0 | `Etappe` und `Tode` beginnen bei 0
% szene geh:Lava@30 frames:60
% test game.Players.Spieler.leaderstats.Tode.Value == 1 | Lava tötet und wird gezählt
% szene geh:Punkt2@30 geh:Lava@60 frames:200
% test (workspace.Spieler.HumanoidRootPart.Position - workspace.Punkt2.Position).Magnitude < 9 | Nach dem Tod steht man am letzten Speicherpunkt
% szene geh:Ziel@90 frames:130
% enthaelt /Geschafft in \d+ Sekunden/ | Am Ziel steht die Zeit
% bild W:5-75 frames:90 cam:34,26,4,0,8,-52
