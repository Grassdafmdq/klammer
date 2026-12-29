# Oberflächen | art roblox
Knöpfe, Anzeigen, Shops: alles, was flach auf dem Bildschirm liegt.
## Text auf dem Schirm
Oberflächen heißen in Roblox **GUI**. Ein `ScreenGui` ist die durchsichtige Folie vor dem Bild, sie kommt in `PlayerGui`. Darauf legst du Dinge, zum Beispiel ein `TextLabel` für Text.

Das läuft in einem **LocalScript**, also beim Spieler auf dem Gerät. Darum gibt es dort `Players.LocalPlayer`: Das bist du.
```demo
local Players = game:GetService("Players")
local gui = Instance.new("ScreenGui")
gui.Parent = Players.LocalPlayer:WaitForChild("PlayerGui")  --» Die Folie vor deinem Bild

local titel = Instance.new("TextLabel")
titel.Name = "Titel"
titel.Text = "Meine Insel"
titel.Size = UDim2.new(0, 320, 0, 70)  --» 320 Pixel breit, 70 hoch
titel.Position = UDim2.new(0, 30, 0, 90)  --» 30 von links, 90 von oben
titel.TextSize = 36
titel.Font = Enum.Font.GothamBold
titel.BackgroundColor3 = Color3.fromRGB(30, 34, 52)
titel.TextColor3 = Color3.fromRGB(255, 255, 255)
titel.Parent = gui
```
?? Warum erscheint ein TextLabel nicht, wenn sein Parent `workspace` ist?
+ GUI-Dinge brauchen eine Folie wie ScreenGui
- workspace ist voll
- Text geht nur mit print
= workspace ist die 3D-Welt. Flache Dinge gehören auf ein ScreenGui.
!! Bau einen Countdown: Das TextLabel `Zeit` zeigt `10`, dann jede Sekunde eins weniger, und bei 0 `Los!`
```start
local Players = game:GetService("Players")
local gui = Instance.new("ScreenGui")
gui.Parent = Players.LocalPlayer:WaitForChild("PlayerGui")

local zeit = Instance.new("TextLabel")
zeit.Name = "Zeit"
zeit.Size = UDim2.new(0, 160, 0, 90)
zeit.Position = UDim2.new(0.5, -80, 0, 80)
zeit.TextSize = 60
zeit.Font = Enum.Font.GothamBold
zeit.Parent = gui

```
```loesung
local Players = game:GetService("Players")
local gui = Instance.new("ScreenGui")
gui.Parent = Players.LocalPlayer:WaitForChild("PlayerGui")

local zeit = Instance.new("TextLabel")
zeit.Name = "Zeit"
zeit.Size = UDim2.new(0, 160, 0, 90)
zeit.Position = UDim2.new(0.5, -80, 0, 80)
zeit.TextSize = 60
zeit.Font = Enum.Font.GothamBold
zeit.Parent = gui

for i = 10, 1, -1 do
    zeit.Text = i
    task.wait(1)
end
zeit.Text = "Los!"
```
* Eine rückwärts zählende `for`-Schleife mit `task.wait(1)`.
% gui Zeit | `Zeit` ist zu sehen
% szene frames:30
% test tostring(PlayerGui:FindFirstChild("Zeit", true).Text) == "10" | Am Anfang steht 10
% szene frames:200
% test tostring(PlayerGui:FindFirstChild("Zeit", true).Text) == "7" | Nach drei Sekunden 7
% szene frames:640
% test PlayerGui:FindFirstChild("Zeit", true).Text == "Los!" | Am Ende steht `Los!`
## Größe und Ort
Handys, Laptops, riesige Bildschirme: Feste Pixel passen nirgends überall. `UDim2.new(anteilX, pixelX, anteilY, pixelY)` mischt beides. `UDim2.new(0.5, 0, 1, -80)` heißt: halb nach rechts, ganz nach unten, dann 80 Pixel zurück.

Der `AnchorPoint` sagt, **welcher** Punkt des Elements dort sitzt: `(0, 0)` ist seine Ecke oben links, `(0.5, 0.5)` seine Mitte.
```demo
local gui = Instance.new("ScreenGui")
gui.Parent = game.Players.LocalPlayer:WaitForChild("PlayerGui")

local function kasten(farbe, ort, anker)
    local f = Instance.new("Frame")  --» Ein einfacher Kasten
    f.Size = UDim2.new(0, 120, 0, 60)
    f.Position = ort
    f.AnchorPoint = anker
    f.BackgroundColor3 = farbe
    f.BorderSizePixel = 0
    f.Parent = gui
end

kasten(Color3.fromRGB(226, 80, 70), UDim2.fromScale(0.5, 0.5), Vector2.new(0.5, 0.5))  --» Genau in der Mitte
kasten(Color3.fromRGB(70, 150, 230), UDim2.new(1, -20, 1, -20), Vector2.new(1, 1))  --» Unten rechts, 20 Pixel Rand
kasten(Color3.fromRGB(90, 190, 110), UDim2.new(0, 20, 1, -20), Vector2.new(0, 1))  --» Unten links
```
?? Wo ist `UDim2.fromScale(1, 0)` mit AnchorPoint `(1, 0)`?
- Unten links
+ Oben rechts
- In der Mitte
= Ganz rechts, ganz oben, und die rechte obere Ecke des Elements sitzt dort.
!! Bau ein Fenster `Fenster`: genau in der Mitte, 60 Prozent so breit und 50 Prozent so hoch wie der Schirm. Darin oben, über die ganze Breite, ein TextLabel `Kopf` mit 50 Pixel Höhe.
```start
local gui = Instance.new("ScreenGui")
gui.Parent = game.Players.LocalPlayer:WaitForChild("PlayerGui")

local fenster = Instance.new("Frame")
fenster.Name = "Fenster"

fenster.Parent = gui
```
```loesung
local gui = Instance.new("ScreenGui")
gui.Parent = game.Players.LocalPlayer:WaitForChild("PlayerGui")

local fenster = Instance.new("Frame")
fenster.Name = "Fenster"
fenster.Size = UDim2.fromScale(0.6, 0.5)
fenster.Position = UDim2.fromScale(0.5, 0.5)
fenster.AnchorPoint = Vector2.new(0.5, 0.5)
fenster.BackgroundColor3 = Color3.fromRGB(245, 240, 228)
fenster.BorderSizePixel = 0
fenster.Parent = gui

local kopf = Instance.new("TextLabel")
kopf.Name = "Kopf"
kopf.Text = "Einstellungen"
kopf.TextSize = 26
kopf.Font = Enum.Font.GothamBold
kopf.Size = UDim2.new(1, 0, 0, 50)
kopf.BackgroundColor3 = Color3.fromRGB(226, 104, 62)
kopf.TextColor3 = Color3.new(1, 1, 1)
kopf.BorderSizePixel = 0
kopf.Parent = fenster
```
* Mitte: `Position` ist `UDim2.fromScale(0.5, 0.5)` **und** `AnchorPoint` ist `Vector2.new(0.5, 0.5)`.
* Der Kopf gehört in das Fenster. Seine Breite `UDim2.new(1, 0, 0, 50)` bezieht sich dann auf das Fenster.
% test (function() local f = PlayerGui:FindFirstChild("Fenster", true) return f.Size == UDim2.fromScale(0.6, 0.5) end)() | Die Größe stimmt
% test (function() local f = PlayerGui:FindFirstChild("Fenster", true) return f.Position == UDim2.fromScale(0.5, 0.5) and f.AnchorPoint == Vector2.new(0.5, 0.5) end)() | Es sitzt genau in der Mitte
% test (function() local k = PlayerGui:FindFirstChild("Kopf", true) return k.Parent.Name == "Fenster" and k.Size == UDim2.new(1, 0, 0, 50) end)() | Der Kopf sitzt im Fenster, volle Breite, 50 Pixel hoch
## Schön machen
Standard-GUIs sehen grau und eckig aus. Diese Zutaten legst du **in** ein Element hinein:

- `UICorner`: runde Ecken
- `UIStroke`: ein Rand
- `UIPadding`: Abstand nach innen
- `UIGradient`: Farbverlauf

Wenige Farben, viel Abstand und zwei Schriftgrößen reichen fast immer.
```demo
local gui = Instance.new("ScreenGui")
gui.Parent = game.Players.LocalPlayer:WaitForChild("PlayerGui")

local karte = Instance.new("Frame")
karte.Size = UDim2.fromOffset(300, 120)
karte.Position = UDim2.new(0.5, 0, 0, 100)
karte.AnchorPoint = Vector2.new(0.5, 0)
karte.BackgroundColor3 = Color3.fromRGB(28, 34, 46)
karte.Parent = gui

local ecke = Instance.new("UICorner")
ecke.CornerRadius = UDim.new(0, 18)  --» 18 Pixel rund
ecke.Parent = karte

local rand = Instance.new("UIStroke")
rand.Color = Color3.fromRGB(255, 196, 70)
rand.Thickness = 3
rand.Parent = karte

local text = Instance.new("TextLabel")
text.Text = "Neues Schwert!"
text.Size = UDim2.fromScale(1, 1)  --» Füllt die Karte
text.BackgroundTransparency = 1  --» Kein eigener Hintergrund
text.TextColor3 = Color3.fromRGB(255, 240, 210)
text.TextSize = 28
text.Font = Enum.Font.GothamBold
text.Parent = karte
```
?? Wo muss ein `UICorner` hinein?
+ In das Element, das runde Ecken bekommen soll
- In das ScreenGui
- In workspace
= Es wirkt immer auf seinen Parent.
!! Schreibe `stil(element, farbe)`: Die Funktion gibt jedem Element runde Ecken (`UDim.new(0, 12)`), die Farbe als Hintergrund und keinen Standard-Rand (`BorderSizePixel = 0`). Benutze sie für drei Kästen `A`, `B`, `C` nebeneinander.
```start
local gui = Instance.new("ScreenGui")
gui.Parent = game.Players.LocalPlayer:WaitForChild("PlayerGui")

local function stil(element, farbe)

end

```
```loesung
local gui = Instance.new("ScreenGui")
gui.Parent = game.Players.LocalPlayer:WaitForChild("PlayerGui")

local function stil(element, farbe)
    element.BackgroundColor3 = farbe
    element.BorderSizePixel = 0
    local ecke = Instance.new("UICorner")
    ecke.CornerRadius = UDim.new(0, 12)
    ecke.Parent = element
end

local farben = {A = Color3.fromRGB(232, 92, 74), B = Color3.fromRGB(250, 190, 70), C = Color3.fromRGB(64, 150, 146)}
for i, name in {"A", "B", "C"} do
    local f = Instance.new("TextLabel")
    f.Name = name
    f.Text = name
    f.TextSize = 40
    f.TextColor3 = Color3.new(1, 1, 1)
    f.Font = Enum.Font.GothamBold
    f.Size = UDim2.fromOffset(110, 110)
    f.Position = UDim2.new(0.5, (i - 2) * 130 - 55, 0, 100)
    stil(f, farben[name])
    f.Parent = gui
end
```
* Die Funktion erzeugt den `UICorner` und hängt ihn in das Element.
% test (function() for _, n in {"A", "B", "C"} do local e = PlayerGui:FindFirstChild(n, true) local c = e:FindFirstChildOfClass("UICorner") if not c or c.CornerRadius ~= UDim.new(0, 12) or e.BorderSizePixel ~= 0 then return false end end return true end)() | Alle drei sind rund und ohne Rand
% test PlayerGui:FindFirstChild("A", true).BackgroundColor3 ~= PlayerGui:FindFirstChild("B", true).BackgroundColor3 | Sie haben verschiedene Farben
## Knöpfe
Ein `TextButton` ist ein TextLabel zum Drücken. Nimm das Ereignis `Activated`, das geht mit Maus, Finger und Controller.
```demo
local gui = Instance.new("ScreenGui")
gui.Parent = game.Players.LocalPlayer:WaitForChild("PlayerGui")

local knopf = Instance.new("TextButton")
knopf.Name = "Klicker"
knopf.Size = UDim2.fromOffset(240, 90)
knopf.Position = UDim2.fromScale(0.5, 0.35)
knopf.AnchorPoint = Vector2.new(0.5, 0.5)
knopf.BackgroundColor3 = Color3.fromRGB(80, 180, 100)
knopf.TextColor3 = Color3.new(1, 1, 1)
knopf.TextSize = 32
knopf.Font = Enum.Font.GothamBold
knopf.Text = "Klick mich"
knopf.Parent = gui

local klicks = 0
knopf.Activated:Connect(function()  --» Bei jedem Druck
    klicks += 1
    knopf.Text = "Klicks: " .. klicks
end)
```
?? Warum ist `Activated` besser als ein Mausklick-Ereignis?
+ Es geht auch mit Fingern und Controllern
- Es ist schneller
- Es braucht keine Funktion
= Über die Hälfte aller Leute spielt am Handy.
!! Ein Knopf `Menue` öffnet und schließt das Fenster `Fenster`. Am Anfang ist es zu (`Visible = false`). Der Text des Knopfs wechselt zwischen `Öffnen` und `Schließen`.
```start
local gui = Instance.new("ScreenGui")
gui.Parent = game.Players.LocalPlayer:WaitForChild("PlayerGui")

local fenster = Instance.new("Frame")
fenster.Name = "Fenster"
fenster.Size = UDim2.fromOffset(320, 180)
fenster.Position = UDim2.fromScale(0.5, 0.45)
fenster.AnchorPoint = Vector2.new(0.5, 0.5)
fenster.BackgroundColor3 = Color3.fromRGB(250, 236, 205)
fenster.Parent = gui

local knopf = Instance.new("TextButton")
knopf.Name = "Menue"
knopf.Size = UDim2.fromOffset(150, 50)
knopf.Position = UDim2.new(0, 20, 0, 90)
knopf.TextSize = 22
knopf.Parent = gui

```
```loesung
local gui = Instance.new("ScreenGui")
gui.Parent = game.Players.LocalPlayer:WaitForChild("PlayerGui")

local fenster = Instance.new("Frame")
fenster.Name = "Fenster"
fenster.Size = UDim2.fromOffset(320, 180)
fenster.Position = UDim2.fromScale(0.5, 0.45)
fenster.AnchorPoint = Vector2.new(0.5, 0.5)
fenster.BackgroundColor3 = Color3.fromRGB(250, 236, 205)
fenster.Visible = false
fenster.Parent = gui

local knopf = Instance.new("TextButton")
knopf.Name = "Menue"
knopf.Size = UDim2.fromOffset(150, 50)
knopf.Position = UDim2.new(0, 20, 0, 90)
knopf.TextSize = 22
knopf.Text = "Öffnen"
knopf.Parent = gui

knopf.Activated:Connect(function()
    fenster.Visible = not fenster.Visible
    knopf.Text = if fenster.Visible then "Schließen" else "Öffnen"
end)
```
* Umschalten: `fenster.Visible = not fenster.Visible`
% test PlayerGui:FindFirstChild("Fenster", true).Visible == false and PlayerGui:FindFirstChild("Menue", true).Text == "Öffnen" | Am Anfang ist es zu
% szene klick:Menue@20 frames:40
% test PlayerGui:FindFirstChild("Fenster", true).Visible and PlayerGui:FindFirstChild("Menue", true).Text == "Schließen" | Ein Klick öffnet
% szene klick:Menue@20 klick:Menue@40 frames:60
% test PlayerGui:FindFirstChild("Fenster", true).Visible == false | Der zweite schließt
% bild klick:Menue@20 frames:40
## Von selbst ordnen
Zehn Knöpfe von Hand ausrichten? Nein. Ein `UIListLayout` stapelt alles, was im selben Element liegt. Ein `UIGridLayout` macht ein Raster. Die Inhalte kommen aus einer Tabelle: neuer Eintrag, neuer Knopf, fertig.
```demo
local gui = Instance.new("ScreenGui")
gui.Parent = game.Players.LocalPlayer:WaitForChild("PlayerGui")

local tasche = Instance.new("Frame")
tasche.Size = UDim2.fromOffset(330, 220)
tasche.Position = UDim2.new(0.5, -165, 0, 80)
tasche.BackgroundColor3 = Color3.fromRGB(40, 44, 60)
tasche.Parent = gui

local raster = Instance.new("UIGridLayout")
raster.CellSize = UDim2.fromOffset(100, 100)  --» So groß ist jedes Feld
raster.CellPadding = UDim2.fromOffset(10, 10)  --» Abstand dazwischen
raster.SortOrder = Enum.SortOrder.LayoutOrder  --» Reihenfolge nach Nummer
raster.Parent = tasche

for i, ding in {"Schwert", "Seil", "Apfel", "Karte", "Helm"} do
    local feld = Instance.new("TextButton")
    feld.Text = ding
    feld.LayoutOrder = i  --» Die Nummer in der Reihe
    feld.TextSize = 18
    feld.BackgroundColor3 = Color3.fromHSV(i / 6, 0.45, 0.95)
    feld.Parent = tasche  --» Position braucht es nicht
end
```
?? Was passiert mit `Position` bei Elementen in einem UIGridLayout?
+ Sie wird ignoriert, das Layout entscheidet
- Sie wird addiert
- Es gibt einen Fehler
= Darum musst du sie gar nicht setzen.
!! Bau eine Rangliste: ein Frame `Liste` mit `UIListLayout` (Abstand 6 Pixel) und für jeden Eintrag aus `spieler` ein TextLabel, sortiert nach Punkten: `1. Leo   75`.
```start
local spieler = {
    {name = "Mina", punkte = 40},
    {name = "Leo", punkte = 75},
    {name = "Zoe", punkte = 60},
}
local gui = Instance.new("ScreenGui")
gui.Parent = game.Players.LocalPlayer:WaitForChild("PlayerGui")

local liste = Instance.new("Frame")
liste.Name = "Liste"
liste.Size = UDim2.fromOffset(260, 160)
liste.Position = UDim2.new(0, 20, 0, 90)
liste.BackgroundTransparency = 1
liste.Parent = gui

```
```loesung
local spieler = {
    {name = "Mina", punkte = 40},
    {name = "Leo", punkte = 75},
    {name = "Zoe", punkte = 60},
}
local gui = Instance.new("ScreenGui")
gui.Parent = game.Players.LocalPlayer:WaitForChild("PlayerGui")

local liste = Instance.new("Frame")
liste.Name = "Liste"
liste.Size = UDim2.fromOffset(260, 160)
liste.Position = UDim2.new(0, 20, 0, 90)
liste.BackgroundTransparency = 1
liste.Parent = gui

local layout = Instance.new("UIListLayout")
layout.Padding = UDim.new(0, 6)
layout.SortOrder = Enum.SortOrder.LayoutOrder
layout.Parent = liste

table.sort(spieler, function(a, b) return a.punkte > b.punkte end)

for i, s in spieler do
    local zeile = Instance.new("TextLabel")
    zeile.Name = s.name
    zeile.Text = `{i}. {s.name}   {s.punkte}`
    zeile.LayoutOrder = i
    zeile.Size = UDim2.new(1, 0, 0, 44)
    zeile.TextSize = 22
    zeile.Font = Enum.Font.GothamBold
    zeile.BackgroundColor3 = if i == 1 then Color3.fromRGB(255, 200, 70) else Color3.fromRGB(238, 240, 246)
    zeile.BorderSizePixel = 0
    zeile.Parent = liste
end
```
* Erst sortieren, dann in der Schleife bauen. `LayoutOrder = i` hält die Reihenfolge fest.
% test (function() local n = {} for _, e in PlayerGui:FindFirstChild("Liste", true):GetChildren() do if e:IsA("TextLabel") then table.insert(n, e) end end table.sort(n, function(a, b) return a.LayoutOrder < b.LayoutOrder end) return #n == 3 and n[1].Text:find("Leo") and n[2].Text:find("Zoe") and n[3].Text:find("Mina") end)() | Leo, Zoe, Mina in dieser Reihenfolge
% test PlayerGui:FindFirstChild("Liste", true):FindFirstChildOfClass("UIListLayout").Padding == UDim.new(0, 6) | Das Layout hat 6 Pixel Abstand
## Lebensbalken
Ein Balken ist ein Kasten im Kasten. Die Breite des inneren ist ein Anteil: `UDim2.fromScale(leben / maximum, 1)`. Damit er immer stimmt, hörst du auf `HealthChanged`, statt ständig nachzusehen.
```demo
local spieler = game.Players.LocalPlayer
local gui = Instance.new("ScreenGui")
gui.Parent = spieler:WaitForChild("PlayerGui")

local aussen = Instance.new("Frame")
aussen.Size = UDim2.fromOffset(300, 28)
aussen.Position = UDim2.new(0.5, -150, 1, -60)
aussen.BackgroundColor3 = Color3.fromRGB(40, 20, 24)
aussen.Parent = gui

local innen = Instance.new("Frame")
innen.Name = "Balken"
innen.Size = UDim2.fromScale(1, 1)  --» Voll
innen.BackgroundColor3 = Color3.fromRGB(230, 60, 70)
innen.BorderSizePixel = 0
innen.Parent = aussen

local figur = spieler.Character or spieler.CharacterAdded:Wait()  --» Jetzige Figur, sonst auf die nächste warten
local humanoid = figur:WaitForChild("Humanoid")
humanoid.HealthChanged:Connect(function(leben)  --» Meldet das neue Leben
    innen.Size = UDim2.fromScale(leben / humanoid.MaxHealth, 1)
end)

while humanoid.Health > 0 do
    task.wait(0.5)
    humanoid:TakeDamage(12)
end
```
?? Der Spieler hat 30 von 120 Leben. Wie breit ist der Balken?
- 30 Prozent
+ 25 Prozent
- 90 Pixel
= 30 geteilt durch 120 ist 0.25.
!! Bau eine Aufladeanzeige `Balken` (innen) in einem Rahmen: Sie füllt sich in genau 2 Sekunden von 0 auf 1 und leert sich dann schlagartig, immer wieder. Benutze die Zeit von `task.wait()`: Es gibt zurück, wie lange es gewartet hat.
```start
local gui = Instance.new("ScreenGui")
gui.Parent = game.Players.LocalPlayer:WaitForChild("PlayerGui")

local rahmen = Instance.new("Frame")
rahmen.Size = UDim2.fromOffset(400, 40)
rahmen.Position = UDim2.new(0.5, -200, 0, 110)
rahmen.BackgroundColor3 = Color3.fromRGB(30, 34, 50)
rahmen.Parent = gui

local balken = Instance.new("Frame")
balken.Name = "Balken"
balken.Size = UDim2.fromScale(0, 1)
balken.BackgroundColor3 = Color3.fromRGB(80, 200, 255)
balken.BorderSizePixel = 0
balken.Parent = rahmen

```
```loesung
local gui = Instance.new("ScreenGui")
gui.Parent = game.Players.LocalPlayer:WaitForChild("PlayerGui")

local rahmen = Instance.new("Frame")
rahmen.Size = UDim2.fromOffset(400, 40)
rahmen.Position = UDim2.new(0.5, -200, 0, 110)
rahmen.BackgroundColor3 = Color3.fromRGB(30, 34, 50)
rahmen.Parent = gui

local balken = Instance.new("Frame")
balken.Name = "Balken"
balken.Size = UDim2.fromScale(0, 1)
balken.BackgroundColor3 = Color3.fromRGB(80, 200, 255)
balken.BorderSizePixel = 0
balken.Parent = rahmen

local zeit = 0
while true do
    zeit += task.wait()
    if zeit >= 2 then zeit = 0 end
    balken.Size = UDim2.fromScale(zeit / 2, 1)
end
```
* `zeit += task.wait()` zählt die Sekunden mit.
% szene frames:62
% test math.abs(PlayerGui:FindFirstChild("Balken", true).Size.X.Scale - 0.5) < 0.08 | Nach einer Sekunde ist er halb voll
% szene frames:110
% test PlayerGui:FindFirstChild("Balken", true).Size.X.Scale > 0.8 | Kurz vor Schluss fast voll
% szene frames:140
% test PlayerGui:FindFirstChild("Balken", true).Size.X.Scale < 0.35 | Danach beginnt er von vorn
% bild frames:90
## Schilder in der Welt
Ein `BillboardGui` schwebt über einem Ding in der Welt und schaut immer zur Kamera: Namen, Preise, Ausrufezeichen. Es wird in das Teil gelegt, über dem es schweben soll.
```demo
local haendler = Instance.new("Part")
haendler.Name = "Haendler"
haendler.Size = Vector3.new(4, 7, 4)
haendler.Position = Vector3.new(0, 3.5, -16)
haendler.Color = Color3.fromRGB(90, 130, 200)
haendler.Anchored = true
haendler.Parent = workspace

local schild = Instance.new("BillboardGui")
schild.Size = UDim2.fromOffset(180, 50)
schild.StudsOffset = Vector3.new(0, 6, 0)  --» So weit über der Mitte
schild.Parent = haendler

local text = Instance.new("TextLabel")
text.Text = "Händler"
text.Size = UDim2.fromScale(1, 1)
text.TextSize = 26
text.Font = Enum.Font.GothamBold
text.BackgroundColor3 = Color3.fromRGB(255, 220, 110)
text.Parent = schild
```
?? Was macht `StudsOffset`?
+ Es verschiebt das Schild im Raum, zum Beispiel nach oben
- Es macht es größer
- Es dreht es
= Ohne Verschiebung steckt es mitten im Block.
!! Bau eine Zielscheibe `Ziel` mit 100 Leben. Jeder Klick darauf zieht 10 bis 20 ab (Zufall) und lässt die Zahl als Schild aufsteigen: Das BillboardGui wandert in 1 Sekunde nach oben und verschwindet dann.
```start
local ziel = Instance.new("Part")
ziel.Name = "Ziel"
ziel.Shape = Enum.PartType.Ball
ziel.Size = Vector3.new(7, 7, 7)
ziel.Position = Vector3.new(0, 5, -16)
ziel.Color = Color3.fromRGB(230, 70, 70)
ziel.Anchored = true
ziel:SetAttribute("Leben", 100)
ziel.Parent = workspace

local klick = Instance.new("ClickDetector")
klick.Parent = ziel

local function schadenszahl(zahl)

end

```
```loesung
local ziel = Instance.new("Part")
ziel.Name = "Ziel"
ziel.Shape = Enum.PartType.Ball
ziel.Size = Vector3.new(7, 7, 7)
ziel.Position = Vector3.new(0, 5, -16)
ziel.Color = Color3.fromRGB(230, 70, 70)
ziel.Anchored = true
ziel:SetAttribute("Leben", 100)
ziel.Parent = workspace

local klick = Instance.new("ClickDetector")
klick.Parent = ziel

local function schadenszahl(zahl)
    local schild = Instance.new("BillboardGui")
    schild.Size = UDim2.fromOffset(120, 60)
    local x = math.random(-3, 3)
    schild.StudsOffset = Vector3.new(x, 3, 0)

    local text = Instance.new("TextLabel")
    text.Text = "-" .. zahl
    text.Size = UDim2.fromScale(1, 1)
    text.BackgroundTransparency = 1
    text.TextColor3 = Color3.fromRGB(255, 230, 90)
    text.TextStrokeTransparency = 0
    text.TextSize = 40
    text.Font = Enum.Font.GothamBlack
    text.Parent = schild
    schild.Parent = ziel

    for i = 1, 20 do
        schild.StudsOffset = Vector3.new(x, 3 + i * 0.25, 0)
        task.wait(0.05)
    end
    schild:Destroy()
end

klick.MouseClick:Connect(function()
    local schaden = math.random(10, 20)
    ziel:SetAttribute("Leben", ziel:GetAttribute("Leben") - schaden)
    schadenszahl(schaden)
end)
```
* Aufsteigen: eine Schleife mit 20 Schritten und `task.wait(0.05)`, die `StudsOffset` erhöht.
% szene klick:Ziel@20 frames:45
% test workspace.Ziel:GetAttribute("Leben") <= 90 and workspace.Ziel:GetAttribute("Leben") >= 80 | Ein Klick zieht 10 bis 20 ab
% test workspace.Ziel:FindFirstChildOfClass("BillboardGui") ~= nil | Die Zahl schwebt über der Kugel
% szene klick:Ziel@20 frames:120
% test workspace.Ziel:FindFirstChildOfClass("BillboardGui") == nil | Nach einer Sekunde ist sie weg
% bild klick:Ziel@20 klick:Ziel@30 frames:48
### Der Shop
!! Ein Shop, wie ihn jedes große Spiel hat: Karten aus einer Tabelle, Preise, Kaufen, Ausrüsten.
~ `leaderstats` mit `Münzen`, Start 100
~ Ein Fenster `Shop` mit Überschrift und einem Raster. Für jeden Eintrag der Tabelle `waren` eine Karte mit Name, Preis und einem Knopf, der wie die Ware heißt: `Turboschuhe`, `Sprungfedern`, `Heiltrank`, `Goldhaut`
~ Kaufen zieht den Preis ab und wirkt sofort. Zu wenig Geld: Der Knopf zeigt `Zu teuer`
~ Was man schon hat, zeigt `Gekauft` und kostet nicht nochmal
~ Wirkung: Tempo 32, Sprungkraft 90, volles Leben, goldener Körper
```start
local Players = game:GetService("Players")
local spieler = Players.LocalPlayer

local waren = {
    {name = "Turboschuhe", preis = 40, wirkung = function(figur) figur.Humanoid.WalkSpeed = 32 end},
    {name = "Sprungfedern", preis = 50, wirkung = function(figur) figur.Humanoid.JumpPower = 90 end},
}

```
```loesung
local Players = game:GetService("Players")
local spieler = Players.LocalPlayer

local waren = {
    {name = "Turboschuhe", preis = 40, farbe = Color3.fromRGB(86, 170, 220), wirkung = function(figur) figur.Humanoid.WalkSpeed = 32 end},
    {name = "Sprungfedern", preis = 50, farbe = Color3.fromRGB(108, 190, 120), wirkung = function(figur) figur.Humanoid.JumpPower = 90 end},
    {name = "Heiltrank", preis = 10, farbe = Color3.fromRGB(230, 96, 100), wirkung = function(figur) figur.Humanoid.Health = figur.Humanoid.MaxHealth end},
    {name = "Goldhaut", preis = 90, farbe = Color3.fromRGB(246, 192, 70), wirkung = function(figur)
        for _, t in figur:GetChildren() do
            if t:IsA("BasePart") then t.Color = Color3.fromRGB(255, 200, 60) end
        end
    end},
}

local stats = Instance.new("Folder")
stats.Name = "leaderstats"
stats.Parent = spieler
local muenzen = Instance.new("IntValue")
muenzen.Name = "Münzen"
muenzen.Value = 100
muenzen.Parent = stats

local gui = Instance.new("ScreenGui")
gui.Parent = spieler:WaitForChild("PlayerGui")

local function neu(klasse, eltern, werte)
    local e = Instance.new(klasse)
    for name, w in werte do e[name] = w end
    e.Parent = eltern
    return e
end
local function rund(e, r)
    neu("UICorner", e, {CornerRadius = UDim.new(0, r)})
end

local shop = neu("Frame", gui, {
    Name = "Shop",
    Size = UDim2.fromOffset(560, 330),
    Position = UDim2.fromScale(0.5, 0.52),
    AnchorPoint = Vector2.new(0.5, 0.5),
    BackgroundColor3 = Color3.fromRGB(34, 38, 54),
    BorderSizePixel = 0,
})
rund(shop, 20)
neu("TextLabel", shop, {
    Text = "Ausrüstung",
    Size = UDim2.new(1, -40, 0, 56),
    Position = UDim2.fromOffset(20, 6),
    BackgroundTransparency = 1,
    TextColor3 = Color3.new(1, 1, 1),
    TextSize = 30,
    Font = Enum.Font.GothamBlack,
    TextXAlignment = Enum.TextXAlignment.Left,
})

local raster = neu("Frame", shop, {
    Size = UDim2.new(1, -40, 1, -80),
    Position = UDim2.fromOffset(20, 64),
    BackgroundTransparency = 1,
})
neu("UIGridLayout", raster, {
    CellSize = UDim2.fromOffset(253, 116),
    CellPadding = UDim2.fromOffset(14, 14),
    SortOrder = Enum.SortOrder.LayoutOrder,
})

for i, ware in waren do
    local karte = neu("Frame", raster, {LayoutOrder = i, BackgroundColor3 = Color3.fromRGB(50, 56, 78), BorderSizePixel = 0})
    rund(karte, 14)
    local streifen = neu("Frame", karte, {Size = UDim2.new(0, 10, 1, -24), Position = UDim2.fromOffset(12, 12), BackgroundColor3 = ware.farbe, BorderSizePixel = 0})
    rund(streifen, 5)
    neu("TextLabel", karte, {
        Text = ware.name, Size = UDim2.new(1, -44, 0, 30), Position = UDim2.fromOffset(34, 10), BackgroundTransparency = 1,
        TextColor3 = Color3.new(1, 1, 1), TextSize = 21, Font = Enum.Font.GothamBold, TextXAlignment = Enum.TextXAlignment.Left,
    })
    neu("TextLabel", karte, {
        Text = ware.preis .. " Münzen", Size = UDim2.new(1, -44, 0, 22), Position = UDim2.fromOffset(34, 38), BackgroundTransparency = 1,
        TextColor3 = Color3.fromRGB(180, 188, 214), TextSize = 16, TextXAlignment = Enum.TextXAlignment.Left,
    })
    local knopf = neu("TextButton", karte, {
        Name = ware.name, Text = "Kaufen", Size = UDim2.new(1, -48, 0, 36), Position = UDim2.new(0, 34, 1, -48),
        BackgroundColor3 = ware.farbe, TextColor3 = Color3.fromRGB(24, 26, 36), TextSize = 18, Font = Enum.Font.GothamBold, BorderSizePixel = 0,
    })
    rund(knopf, 9)

    local gekauft = false
    knopf.Activated:Connect(function()
        if gekauft then return end
        if muenzen.Value < ware.preis then
            knopf.Text = "Zu teuer"
            task.wait(1)
            if not gekauft then knopf.Text = "Kaufen" end
            return
        end
        gekauft = true
        muenzen.Value -= ware.preis
        ware.wirkung(spieler.Character)
        knopf.Text = "Gekauft"
        knopf.BackgroundColor3 = Color3.fromRGB(96, 104, 130)
    end)
end
```
* Lege die Wirkung als Funktion in die Tabelle, dann braucht der Kauf kein einziges `if` pro Ware.
* Eine Hilfsfunktion `neu(klasse, eltern, werte)`, die eine Tabelle von Eigenschaften setzt, spart sehr viele Zeilen.
% gui Shop | Der Shop ist zu sehen
% gui Goldhaut | Alle vier Waren haben einen Knopf
% szene klick:Turboschuhe@30 frames:60
% test workspace.Spieler.Humanoid.WalkSpeed == 32 and game.Players.Spieler.leaderstats["Münzen"].Value == 60 | Kaufen wirkt und kostet
% szene klick:Turboschuhe@30 klick:Turboschuhe@40 frames:60
% test game.Players.Spieler.leaderstats["Münzen"].Value == 60 and PlayerGui:FindFirstChild("Turboschuhe", true).Text == "Gekauft" | Zweimal kaufen geht nicht
% szene klick:Turboschuhe@30 klick:Goldhaut@40 frames:55
% test game.Players.Spieler.leaderstats["Münzen"].Value == 60 and PlayerGui:FindFirstChild("Goldhaut", true).Text == "Zu teuer" | Zu teuer bleibt zu teuer
% bild klick:Sprungfedern@30 frames:50

# Bewegung und Effekte | art roblox
Das Geheimnis guter Spiele: Alles bewegt sich weich, leuchtet und antwortet.
## Weiche Bewegung
Der `TweenService` verändert Werte fließend über die Zeit: Ort, Größe, Farbe, Durchsichtigkeit. Du sagst nur, **wie lange** und **wohin**. Der Stil (`EasingStyle`) bestimmt das Gefühl: `Quad` ist weich, `Bounce` hüpft, `Back` schwingt über, `Linear` ist gleichmäßig.
```demo
local TweenService = game:GetService("TweenService")

for i, stil in {"Linear", "Quad", "Back", "Bounce"} do
    local p = Instance.new("Part")
    p.Size = Vector3.new(3, 3, 3)
    p.Position = Vector3.new(-14, 2, -10 - i * 5)
    p.Color = Color3.fromHSV(i / 5, 0.7, 1)
    p.Anchored = true  --» Muss verankert sein, sonst kämpft die Schwerkraft dagegen
    p.Parent = workspace

    local info = TweenInfo.new(2, Enum.EasingStyle[stil], Enum.EasingDirection.Out)  --» Dauer, Stil, Richtung
    local ziel = {Position = Vector3.new(14, 2, -10 - i * 5)}  --» Was sich ändern soll
    TweenService:Create(p, info, ziel):Play()  --» Bauen und starten
end
```
?? Was kommt in die dritte Klammer von `Create`?
+ Eine Tabelle mit den Zielwerten
- Der Startwert
- Der Name des Teils
= Vom jetzigen Wert zum Ziel rechnet Roblox selbst.
!! Bau eine Schiebetür `Tuer`: Berührt man `Platte`, fährt die Tür in 1 Sekunde 10 Studs nach oben. Nach 2 weiteren Sekunden fährt sie wieder herunter.
```start
local TweenService = game:GetService("TweenService")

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
teil("Wand", Vector3.new(-11, 5, -20), Vector3.new(14, 10, 2), Color3.fromRGB(120, 124, 140))
teil("Wand", Vector3.new(11, 5, -20), Vector3.new(14, 10, 2), Color3.fromRGB(120, 124, 140))
local tuer = teil("Tuer", Vector3.new(0, 5, -20), Vector3.new(8, 10, 1), Color3.fromRGB(220, 150, 60))
local platte = teil("Platte", Vector3.new(0, 0.3, -12), Vector3.new(6, 0.6, 5), Color3.fromRGB(80, 180, 230))

```
```loesung
local TweenService = game:GetService("TweenService")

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
teil("Wand", Vector3.new(-11, 5, -20), Vector3.new(14, 10, 2), Color3.fromRGB(120, 124, 140))
teil("Wand", Vector3.new(11, 5, -20), Vector3.new(14, 10, 2), Color3.fromRGB(120, 124, 140))
local tuer = teil("Tuer", Vector3.new(0, 5, -20), Vector3.new(8, 10, 1), Color3.fromRGB(220, 150, 60))
local platte = teil("Platte", Vector3.new(0, 0.3, -12), Vector3.new(6, 0.6, 5), Color3.fromRGB(80, 180, 230))

local info = TweenInfo.new(1, Enum.EasingStyle.Quad, Enum.EasingDirection.InOut)
local auf = TweenService:Create(tuer, info, {Position = Vector3.new(0, 15, -20)})
local zu = TweenService:Create(tuer, info, {Position = Vector3.new(0, 5, -20)})

local offen = false
platte.Touched:Connect(function()
    if offen then return end
    offen = true
    auf:Play()
    task.wait(3)
    zu:Play()
    task.wait(1)
    offen = false
end)
```
* Baue zwei Tweens, einen nach oben und einen nach unten, und starte sie nacheinander.
* `auf:Play()` wartet nicht. Bis die Tür wieder zugeht, vergehen 1 plus 2 Sekunden.
% szene W:5-45 frames:110
% test workspace.Tuer.Position.Y > 14 | Die Tür fährt hoch
% szene W:5-45 frames:75
% test workspace.Tuer.Position.Y > 5.5 and workspace.Tuer.Position.Y < 14.5 | Und zwar weich, nicht auf einen Schlag
% szene W:5-45 S:60-110 frames:320
% test workspace.Tuer.Position.Y < 5.5 | Danach geht sie wieder zu
% bild W:5-45 frames:90
## Hin und her
`TweenInfo` kann mehr: Wiederholungen und Rückweg. `TweenInfo.new(dauer, stil, richtung, wiederholungen, zurück)`. Mit `-1` läuft es für immer. So baust du Aufzüge und fahrende Plattformen. Steht jemand darauf, fährt er mit.
```demo
local TweenService = game:GetService("TweenService")

local fahrt = Instance.new("Part")
fahrt.Name = "Aufzug"
fahrt.Size = Vector3.new(10, 1, 10)
fahrt.Position = Vector3.new(0, 1, -14)
fahrt.Color = Color3.fromRGB(240, 170, 60)
fahrt.Anchored = true
fahrt.Parent = workspace

TweenService:Create(fahrt,
    TweenInfo.new(3, Enum.EasingStyle.Sine, Enum.EasingDirection.InOut, -1, true),  --» Für immer, hin und zurück
    {Position = Vector3.new(0, 16, -14)}
):Play()
```
?? Was bedeuten `-1` und `true` am Ende?
+ Endlos wiederholen und jedes Mal zurückfahren
- Rückwärts starten
- Eine Sekunde warten
= Ohne true würde sie am Ende zurückspringen.
!! Bau drei Hämmer `Hammer1` bis `Hammer3`, die auf und ab stampfen (von y = 12 auf y = 3, endlos, hin und zurück), jeder etwas schneller als der vorige: Dauer 1.6, 1.2 und 0.8.
```start
local TweenService = game:GetService("TweenService")

for i = 1, 3 do
    local h = Instance.new("Part")
    h.Name = "Hammer" .. i
    h.Size = Vector3.new(7, 6, 5)
    h.Position = Vector3.new(0, 12, -8 - i * 10)
    h.Color = Color3.fromRGB(150, 150, 165)
    h.Material = Enum.Material.Metal
    h.Anchored = true
    h.Parent = workspace

end
```
```loesung
local TweenService = game:GetService("TweenService")

for i = 1, 3 do
    local h = Instance.new("Part")
    h.Name = "Hammer" .. i
    h.Size = Vector3.new(7, 6, 5)
    h.Position = Vector3.new(0, 12, -8 - i * 10)
    h.Color = Color3.fromRGB(150, 150, 165)
    h.Material = Enum.Material.Metal
    h.Anchored = true
    h.Parent = workspace

    local info = TweenInfo.new(2 - i * 0.4, Enum.EasingStyle.Quad, Enum.EasingDirection.In, -1, true)
    TweenService:Create(h, info, {Position = Vector3.new(0, 3, h.Position.Z)}):Play()
end
```
* Dauer aus der Nummer: `2 - i * 0.4`.
* Nur y ändert sich. x und z bleiben, wie sie sind: `h.Position.Z`.
% szene frames:97
% test workspace.Hammer1.Position.Y < 4 | Hammer 1 ist nach 1.6 Sekunden unten
% test workspace.Hammer3.Position.Y > 9 | Hammer 3 ist dann schon wieder oben
% szene frames:194
% test workspace.Hammer1.Position.Y > 11 | Danach geht es zurück nach oben
% bild frames:50
## In jedem Bild
Für Bewegung, die nie aufhört, gibt es `RunService.Heartbeat`. Es feuert in jedem Bild und gibt dir die vergangene Zeit `dt`. Mit `math.sin` entsteht ein Schweben, mit `CFrame.Angles` eine Drehung. Rechne immer mit `dt` oder einer Uhr, sonst läuft es auf schnellen Geräten schneller.
```demo
local RunService = game:GetService("RunService")

local kristall = Instance.new("Part")
kristall.Name = "Kristall"
kristall.Size = Vector3.new(3, 3, 3)
kristall.Color = Color3.fromRGB(90, 240, 220)
kristall.Material = Enum.Material.Neon
kristall.Anchored = true
kristall.Parent = workspace

local zeit = 0
RunService.Heartbeat:Connect(function(dt)  --» dt: Sekunden seit dem letzten Bild
    zeit += dt
    local hoehe = 6 + math.sin(zeit * 2) * 1.5  --» Schwebt zwischen 4.5 und 7.5
    kristall.CFrame = CFrame.new(0, hoehe, -15)
        * CFrame.Angles(math.rad(45), zeit, 0)  --» Dreht sich mit der Zeit
end)
```
?? Welche Werte gibt `math.sin` zurück?
+ Zahlen zwischen -1 und 1, immer hin und her
- Nur 0 oder 1
- Immer größere Zahlen
= Perfekt zum Schweben, Pendeln und Pulsieren.
!! Lass 8 Kugeln namens `Mond` um die Mitte `0, 8, -22` kreisen: Abstand 10, gleichmäßig verteilt, eine ganze Runde in 4 Sekunden.
```start
local RunService = game:GetService("RunService")

local monde = {}
for i = 1, 8 do
    local m = Instance.new("Part")
    m.Name = "Mond"
    m.Shape = Enum.PartType.Ball
    m.Size = Vector3.new(2.4, 2.4, 2.4)
    m.Color = Color3.fromHSV(i / 8, 0.6, 1)
    m.Material = Enum.Material.Neon
    m.Anchored = true
    m.Parent = workspace
    monde[i] = m
end

```
```loesung
local RunService = game:GetService("RunService")

local monde = {}
for i = 1, 8 do
    local m = Instance.new("Part")
    m.Name = "Mond"
    m.Shape = Enum.PartType.Ball
    m.Size = Vector3.new(2.4, 2.4, 2.4)
    m.Color = Color3.fromHSV(i / 8, 0.6, 1)
    m.Material = Enum.Material.Neon
    m.Anchored = true
    m.Parent = workspace
    monde[i] = m
end

local zeit = 0
RunService.Heartbeat:Connect(function(dt)
    zeit += dt
    for i, m in monde do
        local winkel = i / 8 * math.pi * 2 + zeit / 4 * math.pi * 2
        m.Position = Vector3.new(math.cos(winkel) * 10, 8, -22 + math.sin(winkel) * 10)
    end
end)
```
* Ein ganzer Kreis ist `math.pi * 2`. Mond `i` startet bei `i / 8` davon.
* x ist `math.cos(winkel) * 10`, z ist `-22 + math.sin(winkel) * 10`.
% test (function() local n = 0 for _, m in workspace:GetChildren() do if m.Name == "Mond" and math.abs((m.Position - Vector3.new(0, 8, -22)).Magnitude - 10) < 0.3 then n += 1 end end return n end)() == 8 | Alle acht haben Abstand 10
% test (function() local s = Vector3.zero for _, m in workspace:GetChildren() do if m.Name == "Mond" then s += m.Position - Vector3.new(0, 8, -22) end end return s.Magnitude < 0.5 end)() | Sie sind gleichmäßig verteilt
% bewegt | Sie bewegen sich
## Licht und Stimmung
`Lighting` steuert die Sonne: `ClockTime` ist die Uhrzeit von 0 bis 24. Ein `PointLight` in einem Teil leuchtet in alle Richtungen, `Fire` brennt, ein `ParticleEmitter` streut Teilchen. Nebel macht jede Welt größer und geheimnisvoller.
```demo
local Lighting = game:GetService("Lighting")
Lighting.ClockTime = 21  --» Abend
Lighting.FogEnd = 140  --» Ab hier verschwindet alles
Lighting.FogColor = Color3.fromRGB(30, 34, 60)

for i = 1, 4 do
    local fackel = Instance.new("Part")
    fackel.Size = Vector3.new(1, 7, 1)
    fackel.Position = Vector3.new(if i % 2 == 0 then 7 else -7, 3.5, -6 - math.ceil(i / 2) * 10)
    fackel.Color = Color3.fromRGB(90, 60, 40)
    fackel.Anchored = true
    fackel.Parent = workspace
    local feuer = Instance.new("Fire")
    feuer.Parent = fackel  --» Brennt am Teil
    local licht = Instance.new("PointLight")
    licht.Color = Color3.fromRGB(255, 160, 70)
    licht.Range = 24  --» Reichweite in Studs
    licht.Brightness = 2
    licht.Parent = fackel
end
```
?? Welche Uhrzeit ist `ClockTime = 0`?
- Mittag
+ Mitternacht
- Sonnenaufgang
= Wie auf einer Uhr mit 24 Stunden.
!! Bau einen Tag, der vergeht: Die Zeit läuft von 6 Uhr an, 1 Sekunde ist 2 Stunden. Die Lampe `Lampe` hat ein PointLight, das nur zwischen 18 und 6 Uhr an ist (`Enabled`).
```start
local Lighting = game:GetService("Lighting")
Lighting.ClockTime = 6

local lampe = Instance.new("Part")
lampe.Name = "Lampe"
lampe.Shape = Enum.PartType.Ball
lampe.Size = Vector3.new(3, 3, 3)
lampe.Position = Vector3.new(0, 10, -16)
lampe.Color = Color3.fromRGB(255, 220, 140)
lampe.Anchored = true
lampe.Parent = workspace

```
```loesung
local Lighting = game:GetService("Lighting")
Lighting.ClockTime = 6

local lampe = Instance.new("Part")
lampe.Name = "Lampe"
lampe.Shape = Enum.PartType.Ball
lampe.Size = Vector3.new(3, 3, 3)
lampe.Position = Vector3.new(0, 10, -16)
lampe.Color = Color3.fromRGB(255, 220, 140)
lampe.Anchored = true
lampe.Parent = workspace

local licht = Instance.new("PointLight")
licht.Range = 40
licht.Brightness = 3
licht.Color = Color3.fromRGB(255, 210, 130)
licht.Parent = lampe

while true do
    local dt = task.wait()
    Lighting.ClockTime = (Lighting.ClockTime + dt * 2) % 24
    local nacht = Lighting.ClockTime >= 18 or Lighting.ClockTime < 6
    licht.Enabled = nacht
    lampe.Material = if nacht then Enum.Material.Neon else Enum.Material.Glass
end
```
* Nach 24 geht es bei 0 weiter: `% 24`.
* Nacht heißt: ab 18 **oder** vor 6.
% szene frames:182
% test math.abs(game.Lighting.ClockTime - 12) < 0.4 | Nach drei Sekunden ist Mittag
% test workspace.Lampe:FindFirstChildOfClass("PointLight").Enabled == false | Mittags ist die Lampe aus
% szene frames:480
% test workspace.Lampe:FindFirstChildOfClass("PointLight").Enabled | Nachts ist sie an
% bild frames:450
## Kamerafahrt
Die Kamera ist `workspace.CurrentCamera`. Setzt du `CameraType` auf `Scriptable`, gehört sie dir: Du bestimmst ihren `CFrame`. `CFrame.lookAt(von, nach)` baut einen Ort mit Blickrichtung. So macht man Vorspänne, Menü-Hintergründe und Zwischenszenen.
```demo
local kamera = workspace.CurrentCamera
kamera.CameraType = Enum.CameraType.Scriptable  --» Ab jetzt steuerst du

local burg = Instance.new("Part")
burg.Size = Vector3.new(12, 20, 12)
burg.Position = Vector3.new(0, 10, -30)
burg.Material = Enum.Material.Slate
burg.Anchored = true
burg.Parent = workspace

local zeit = 0
game:GetService("RunService").RenderStepped:Connect(function(dt)  --» Vor jedem Bild
    zeit += dt
    local w = zeit * 0.5
    local von = burg.Position + Vector3.new(math.cos(w) * 40, 18, math.sin(w) * 40)
    kamera.CFrame = CFrame.lookAt(von, burg.Position)  --» Hier stehen, dorthin schauen
end)
```
?? Wie gibst du dem Spieler die normale Kamera zurück?
+ CameraType wieder auf Custom setzen
- Das Spiel neu starten
- Die Kamera löschen
= Custom ist die Kamera, die der Figur folgt.
!! Ein Vorspann: Die Kamera startet bei `0, 40, 30` und fliegt mit einem Tween in 2 Sekunden zu `0, 8, 0`. Dabei schaut sie immer auf `Turm`. Danach bekommt der Spieler seine Kamera zurück.
```start
local TweenService = game:GetService("TweenService")
local kamera = workspace.CurrentCamera

local turm = Instance.new("Part")
turm.Name = "Turm"
turm.Size = Vector3.new(8, 24, 8)
turm.Position = Vector3.new(0, 12, -30)
turm.Color = Color3.fromRGB(200, 170, 130)
turm.Material = Enum.Material.Brick
turm.Anchored = true
turm.Parent = workspace

```
```loesung
local TweenService = game:GetService("TweenService")
local kamera = workspace.CurrentCamera

local turm = Instance.new("Part")
turm.Name = "Turm"
turm.Size = Vector3.new(8, 24, 8)
turm.Position = Vector3.new(0, 12, -30)
turm.Color = Color3.fromRGB(200, 170, 130)
turm.Material = Enum.Material.Brick
turm.Anchored = true
turm.Parent = workspace

kamera.CameraType = Enum.CameraType.Scriptable
kamera.CFrame = CFrame.lookAt(Vector3.new(0, 40, 30), turm.Position)

local info = TweenInfo.new(2, Enum.EasingStyle.Sine, Enum.EasingDirection.InOut)
local flug = TweenService:Create(kamera, info, {CFrame = CFrame.lookAt(Vector3.new(0, 8, 0), turm.Position)})
flug:Play()
flug.Completed:Wait()
kamera.CameraType = Enum.CameraType.Custom
```
* Auch der CFrame der Kamera lässt sich tweenen.
* `flug.Completed:Wait()` wartet, bis der Tween fertig ist.
% szene frames:20
% test workspace.CurrentCamera.CameraType == Enum.CameraType.Scriptable and workspace.CurrentCamera.CFrame.Position.Y > 35 | Der Flug beginnt oben
% szene frames:122
% test workspace.CurrentCamera.CFrame.Position.Y < 11 | Nach zwei Sekunden ist sie unten
% szene frames:160
% test workspace.CurrentCamera.CameraType == Enum.CameraType.Custom | Danach gehört die Kamera wieder dem Spieler
% bild frames:40
## Eigene Tasten
Der `UserInputService` meldet jede Taste. `InputBegan` läuft beim Drücken, `InputEnded` beim Loslassen. Der zweite Wert `verarbeitet` ist wahr, wenn der Spieler gerade im Chat tippt: Dann nichts tun.
```demo
local UIS = game:GetService("UserInputService")
local spieler = game.Players.LocalPlayer

UIS.InputBegan:Connect(function(eingabe, verarbeitet)
    if verarbeitet then return end  --» Tippt gerade im Chat
    if eingabe.KeyCode == Enum.KeyCode.LeftShift then
        spieler.Character.Humanoid.WalkSpeed = 32  --» Rennen
    end
end)

UIS.InputEnded:Connect(function(eingabe)
    if eingabe.KeyCode == Enum.KeyCode.LeftShift then
        spieler.Character.Humanoid.WalkSpeed = 16  --» Wieder gehen
    end
end)
```
?? Wofür ist `verarbeitet` da?
+ Damit Tippen im Chat keine Spielaktionen auslöst
- Für die Geschwindigkeit
- Es zählt die Tasten
= Sonst springst du beim Schreiben von „hallo“ womöglich herum.
!! Bau einen Dash: Die Taste `Q` schleudert die Figur 25 Studs in ihre Blickrichtung (`CFrame.LookVector`). Danach ist 1 Sekunde Pause.
```start
local UIS = game:GetService("UserInputService")
local spieler = game.Players.LocalPlayer

```
```loesung
local UIS = game:GetService("UserInputService")
local spieler = game.Players.LocalPlayer
local bereit = true

UIS.InputBegan:Connect(function(eingabe, verarbeitet)
    if verarbeitet or not bereit then return end
    if eingabe.KeyCode ~= Enum.KeyCode.Q then return end
    local figur = spieler.Character
    if not figur then return end
    bereit = false
    local cf = figur:GetPivot()
    figur:PivotTo(cf + cf.LookVector * 25)
    task.wait(1)
    bereit = true
end)
```
* `figur:PivotTo(cf + cf.LookVector * 25)` versetzt sie nach vorn.
% szene Q:30-33 frames:45
% test workspace.Spieler.HumanoidRootPart.Position.Magnitude > 22 | Q bringt dich weit nach vorn
% szene Q:30-33 Q:45-48 frames:60
% test workspace.Spieler.HumanoidRootPart.Position.Magnitude < 32 | Zu schnell nochmal geht nicht
% szene Q:30-33 Q:110-113 frames:125
% test workspace.Spieler.HumanoidRootPart.Position.Magnitude > 45 | Nach der Pause geht es wieder
### Freizeitpark
!! Bau ein Fahrgeschäft, das sich dreht, leuchtet und Musik für die Augen ist: ein Karussell oder ein Riesenrad.
~ Ein Model `Karussell` mit mindestens 8 Gondeln `Gondel`, die um eine Mitte kreisen, in jedem Bild
~ Die Gondeln fahren dabei auf und ab, jede versetzt
~ Abendstimmung: `ClockTime` nach 18 oder vor 6, mindestens 6 Lichter oder Neon-Teile
~ Ein ProximityPrompt an der Mitte `Steuerung` hält das Karussell an und startet es wieder, weich: Das Tempo steigt und fällt langsam
```start
local RunService = game:GetService("RunService")
local Lighting = game:GetService("Lighting")

local karussell = Instance.new("Model")
karussell.Name = "Karussell"
karussell.Parent = workspace
local MITTE = Vector3.new(0, 0, -30)

```
```loesung
local RunService = game:GetService("RunService")
local Lighting = game:GetService("Lighting")
Lighting.ClockTime = 19.5

local karussell = Instance.new("Model")
karussell.Name = "Karussell"
karussell.Parent = workspace
local MITTE = Vector3.new(0, 0, -30)

local function teil(name, groesse, farbe, material)
    local p = Instance.new("Part")
    p.Name = name
    p.Size = groesse
    p.Color = farbe
    p.Material = material or Enum.Material.SmoothPlastic
    p.Anchored = true
    p.Parent = karussell
    return p
end

local liegend = CFrame.Angles(0, 0, math.rad(90))
local boden = teil("Boden", Vector3.new(1, 36, 36), Color3.fromRGB(196, 70, 74))
boden.Shape = Enum.PartType.Cylinder
boden.CFrame = CFrame.new(MITTE + Vector3.new(0, 0.5, 0)) * liegend
local saeule = teil("Steuerung", Vector3.new(16, 5, 5), Color3.fromRGB(250, 226, 178))
saeule.Shape = Enum.PartType.Cylinder
saeule.CFrame = CFrame.new(MITTE + Vector3.new(0, 9, 0)) * liegend

-- Dach aus Ringen, oben eine Kugel
for i = 0, 4 do
    local d = teil("Dach", Vector3.new(1.1, 38 - i * 8, 38 - i * 8), if i % 2 == 0 then Color3.fromRGB(214, 78, 78) else Color3.fromRGB(252, 232, 190))
    d.Shape = Enum.PartType.Cylinder
    d.CFrame = CFrame.new(MITTE + Vector3.new(0, 17.5 + i * 1.1, 0)) * liegend
end
local spitze = teil("Spitze", Vector3.new(3, 3, 3), Color3.fromRGB(255, 210, 90), Enum.Material.Neon)
spitze.Shape = Enum.PartType.Ball
spitze.Position = MITTE + Vector3.new(0, 24, 0)

-- Lichterkette am Dachrand
local lampen = {}
for i = 1, 20 do
    local l = teil("Lampe", Vector3.new(1.1, 1.1, 1.1), Color3.fromRGB(255, 220, 130), Enum.Material.Neon)
    l.Shape = Enum.PartType.Ball
    lampen[i] = l
end
for i = 1, 4 do
    local s = Instance.new("PointLight")
    s.Range = 30
    s.Brightness = 1.6
    s.Color = Color3.fromRGB(255, 200, 120)
    s.Parent = lampen[i * 5]
end

local farben = {Color3.fromRGB(94, 170, 214), Color3.fromRGB(250, 190, 72), Color3.fromRGB(116, 188, 120), Color3.fromRGB(232, 120, 150)}
local gondeln, stangen = {}, {}
for i = 1, 8 do
    gondeln[i] = teil("Gondel", Vector3.new(3, 3, 5.4), farben[(i - 1) % 4 + 1])
    stangen[i] = teil("Stange", Vector3.new(0.4, 16, 0.4), Color3.fromRGB(240, 214, 140), Enum.Material.Metal)
end

local laeuft = true
local tempo, winkel, zeit = 0, 0, 0

local hinweis = Instance.new("ProximityPrompt")
hinweis.ActionText = "Anhalten"
hinweis.ObjectText = "Karussell"
hinweis.MaxActivationDistance = 45
hinweis.Parent = saeule
hinweis.Triggered:Connect(function()
    laeuft = not laeuft
    hinweis.ActionText = if laeuft then "Anhalten" else "Starten"
end)

RunService.Heartbeat:Connect(function(dt)
    local ziel = if laeuft then 0.8 else 0
    tempo += (ziel - tempo) * math.min(dt * 1.5, 1)
    winkel += tempo * dt
    zeit += dt * tempo / 0.8
    for i, g in gondeln do
        local w = CFrame.new(MITTE) * CFrame.Angles(0, winkel + i / 8 * math.pi * 2, 0) * CFrame.new(13, 0, 0)
        local hoch = 6 + math.sin(zeit * 2.4 + i * 1.6) * 2
        g.CFrame = w * CFrame.new(0, hoch, 0)
        stangen[i].CFrame = w * CFrame.new(0, 9, 0)
    end
    for i, l in lampen do
        l.CFrame = CFrame.new(MITTE) * CFrame.Angles(0, winkel + i / 20 * math.pi * 2, 0) * CFrame.new(19, 16.6, 0)
    end
end)
```
* Ort einer Gondel: `CFrame.new(MITTE) * CFrame.Angles(0, winkel, 0) * CFrame.new(13, hoehe, 0)`.
* Weich bremsen: `tempo += (ziel - tempo) * dt * 1.5` in jedem Bild.
% test (function() local n = 0 for _, g in workspace.Karussell:GetDescendants() do if g.Name == "Gondel" then n += 1 end end return n end)() >= 8 | Mindestens 8 Gondeln
% test game.Lighting.ClockTime >= 18 or game.Lighting.ClockTime < 6 | Es ist Abend
% test (function() local n = 0 for _, g in workspace:GetDescendants() do if g:IsA("Light") or g:IsA("BasePart") and g.Material == Enum.Material.Neon then n += 1 end end return n end)() >= 6 | Mindestens 6 Lichter
% bewegt | Es dreht sich
% taste E
% bild W:5-20 frames:140 cam:22,14,10,0,5,-26

# Client und Server | art roblox
Warum Roblox zwei Arten von Skripten hat, und wie man Cheater aussperrt.
## Zwei Welten
Ein Roblox-Spiel läuft an zwei Orten zugleich. Der **Server** ist der eine Computer, der die Wahrheit kennt: Punkte, Besitz, Leben. Jeder Spieler hat einen **Client**, sein eigenes Gerät: Tasten, Kamera, Knöpfe.

- `Script`: läuft auf dem Server
- `LocalScript`: läuft beim Spieler
- `RemoteEvent`: ein Briefkasten zwischen beiden. Er liegt in `ReplicatedStorage`, das sehen beide

Der Client ruft `briefkasten:FireServer(daten)`, der Server hört mit `OnServerEvent` zu und bekommt **immer zuerst den Spieler**. In dieser App laufen beide Teile in einem Skript. Die Trennlinie zeigen wir mit Kommentaren.
```demo
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local ruf = Instance.new("RemoteEvent")
ruf.Name = "Ruf"
ruf.Parent = ReplicatedStorage

-- SERVER (Script)
ruf.OnServerEvent:Connect(function(spieler, text)  --» Spieler kommt von selbst dazu
    print(`Server: {spieler.Name} sagt {text}`)
    ruf:FireClient(spieler, "Hallo zurück!")  --» Antwort an genau diesen Spieler
end)

-- CLIENT (LocalScript)
ruf.OnClientEvent:Connect(function(antwort)
    print("Client bekommt: " .. antwort)
end)
ruf:FireServer("Moin")  --» Ab die Post
```
?? Wo gehören die Münzen eines Spielers hin?
+ Auf den Server
- Auf den Client
- Egal
= Was auf dem Gerät des Spielers liegt, kann er verändern.
!! Bau eine Lampen-Steuerung über das Netz: Der Knopf `Schalter` (Client) schickt eine Farbe über das RemoteEvent `FarbeSetzen`. Der Server färbt damit das Teil `Lampe`. Bei jedem Klick kommt die nächste Farbe aus der Liste.
```start
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local farbeSetzen = Instance.new("RemoteEvent")
farbeSetzen.Name = "FarbeSetzen"
farbeSetzen.Parent = ReplicatedStorage

-- SERVER
local lampe = Instance.new("Part")
lampe.Name = "Lampe"
lampe.Size = Vector3.new(8, 8, 8)
lampe.Position = Vector3.new(0, 6, -18)
lampe.Material = Enum.Material.Neon
lampe.Anchored = true
lampe.Parent = workspace


-- CLIENT
local farben = {Color3.fromRGB(255, 80, 80), Color3.fromRGB(80, 220, 120), Color3.fromRGB(80, 140, 255)}
local gui = Instance.new("ScreenGui")
gui.Parent = game.Players.LocalPlayer:WaitForChild("PlayerGui")
local schalter = Instance.new("TextButton")
schalter.Name = "Schalter"
schalter.Text = "Farbe"
schalter.TextSize = 24
schalter.Size = UDim2.fromOffset(160, 60)
schalter.Position = UDim2.new(0, 20, 0, 90)
schalter.Parent = gui

```
```loesung
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local farbeSetzen = Instance.new("RemoteEvent")
farbeSetzen.Name = "FarbeSetzen"
farbeSetzen.Parent = ReplicatedStorage

-- SERVER
local lampe = Instance.new("Part")
lampe.Name = "Lampe"
lampe.Size = Vector3.new(8, 8, 8)
lampe.Position = Vector3.new(0, 6, -18)
lampe.Material = Enum.Material.Neon
lampe.Anchored = true
lampe.Parent = workspace

farbeSetzen.OnServerEvent:Connect(function(spieler, farbe)
    lampe.Color = farbe
end)

-- CLIENT
local farben = {Color3.fromRGB(255, 80, 80), Color3.fromRGB(80, 220, 120), Color3.fromRGB(80, 140, 255)}
local gui = Instance.new("ScreenGui")
gui.Parent = game.Players.LocalPlayer:WaitForChild("PlayerGui")
local schalter = Instance.new("TextButton")
schalter.Name = "Schalter"
schalter.Text = "Farbe"
schalter.TextSize = 24
schalter.Size = UDim2.fromOffset(160, 60)
schalter.Position = UDim2.new(0, 20, 0, 90)
schalter.Parent = gui

local nummer = 0
schalter.Activated:Connect(function()
    nummer = nummer % #farben + 1
    farbeSetzen:FireServer(farben[nummer])
end)
```
* Vergiss beim Server den ersten Parameter `spieler` nicht, sonst landet die Farbe am falschen Platz.
* Im Kreis zählen: `nummer = nummer % #farben + 1`
% szene klick:Schalter@20 frames:40
% test workspace.Lampe.Color == Color3.fromRGB(255, 80, 80) | Erster Klick: Rot
% szene klick:Schalter@20 klick:Schalter@30 klick:Schalter@40 klick:Schalter@50 frames:60
% test workspace.Lampe.Color == Color3.fromRGB(255, 80, 80) | Nach dem dritten geht es von vorn los
% code /FireServer/ | Der Client schickt
% code /OnServerEvent/ | Der Server hört zu
% bild klick:Schalter@20 klick:Schalter@30 frames:40
## Traue niemandem
Cheater können von ihrem Gerät **alles** schicken. Darum gilt die wichtigste Regel in Roblox: Der Client darf nur **bitten**. Der Server prüft und entscheidet. Schick nie „gib mir 1000 Münzen“ oder einen Preis, sondern nur „ich möchte das Schwert kaufen“.
```demo
local kaufen = Instance.new("RemoteEvent")
kaufen.Name = "Kaufen"
kaufen.Parent = game:GetService("ReplicatedStorage")

-- SERVER
local PREISE = {Schwert = 50, Schild = 30}  --» Die Preise kennt nur der Server wirklich
local gold = {}

kaufen.OnServerEvent:Connect(function(spieler, ware)  --» Nur der Name der Ware, kein Preis
    gold[spieler] = gold[spieler] or 60
    local preis = PREISE[ware]
    if not preis then  --» Gibt es das überhaupt?
        warn("Unbekannte Ware: " .. tostring(ware))
        return
    end
    if gold[spieler] < preis then print("Zu wenig Gold") return end
    gold[spieler] -= preis
    print(`{ware} gekauft, noch {gold[spieler]} Gold`)
end)

-- CLIENT (auch ein Cheater kann das hier schicken)
kaufen:FireServer("Schwert")
kaufen:FireServer("Schild")
kaufen:FireServer("Laserdrache")
```
?? Ein Client schickt `kaufen:FireServer("Schwert", 0)` mit dem Preis 0. Was tut guter Server-Code?
+ Er ignoriert den Preis und nimmt seinen eigenen
- Er verkauft es für 0
- Er schickt eine 0 zurück
= Werte vom Client sind Wünsche, keine Tatsachen.
!! Dieser Server ist unsicher. Repariere ihn: `heilen` darf höchstens alle 2 Sekunden wirken, heilt immer genau 20 (egal, was der Client schickt) und nie über 100.
```start
local heilen = Instance.new("RemoteEvent")
heilen.Name = "Heilen"
heilen.Parent = game:GetService("ReplicatedStorage")

-- SERVER
local leben = 30

heilen.OnServerEvent:Connect(function(spieler, menge)
    leben += menge
    print("Leben: " .. leben)
end)

-- CLIENT: ein Cheater versucht alles
heilen:FireServer(99999)
heilen:FireServer(-50)
task.wait(2.1)
heilen:FireServer("quatsch")
task.wait(0.5)
heilen:FireServer(20)
```
```loesung
local heilen = Instance.new("RemoteEvent")
heilen.Name = "Heilen"
heilen.Parent = game:GetService("ReplicatedStorage")

-- SERVER
local leben = 30
local zuletzt = {}

heilen.OnServerEvent:Connect(function(spieler)
    local jetzt = os.clock()
    if zuletzt[spieler] and jetzt - zuletzt[spieler] < 2 then
        return
    end
    zuletzt[spieler] = jetzt
    leben = math.min(leben + 20, 100)
    print("Leben: " .. leben)
end)

-- CLIENT: ein Cheater versucht alles
heilen:FireServer(99999)
heilen:FireServer(-50)
task.wait(2.1)
heilen:FireServer("quatsch")
task.wait(0.5)
heilen:FireServer(20)
```
* `os.clock()` gibt die Zeit in Sekunden. Merke sie dir für jeden Spieler in einer Tabelle.
* Den Wert vom Client brauchst du gar nicht.
% szene frames:240
% enthaelt /Leben: 50\nLeben: 70\s*$/ | Es wird genau zweimal geheilt, von 30 auf 50 auf 70
% code /os\.clock|tick\s*\(|time\s*\(/ | Die Zeit wird geprüft
## Speichern
Beim Verlassen ist alles weg, außer du speicherst es. Ein `DataStore` ist ein Schrank bei Roblox: Schlüssel und Wert. Als Schlüssel nimmst du die `UserId`, denn Namen können sich ändern. Weil das Netz ausfallen kann, steckt jeder Zugriff in `pcall`: Es fängt Fehler ab und gibt zurück, ob es geklappt hat.
```demo
local DataStoreService = game:GetService("DataStoreService")
local schrank = DataStoreService:GetDataStore("Spielstand")
local Players = game:GetService("Players")

Players.PlayerAdded:Connect(function(spieler)
    local ok, daten = pcall(function()  --» Versuch es, ohne abzustürzen
        return schrank:GetAsync(spieler.UserId)
    end)
    if not ok then warn("Laden ging schief: " .. daten) return end

    daten = daten or {besuche = 0}  --» Beim allerersten Mal ist nichts da
    daten.besuche += 1
    print("Besuch Nummer " .. daten.besuche)  --» Starte das Beispiel mehrmals!

    pcall(function()
        schrank:SetAsync(spieler.UserId, daten)  --» Ganze Tabellen gehen auch
    end)
end)
```
?? Warum `UserId` und nicht der Name?
+ Namen kann man ändern, die Nummer bleibt immer gleich
- Nummern sind kürzer
- Namen sind geheim
= Sonst wäre nach einer Umbenennung der Spielstand weg.
!! Schreibe `laden(spieler)` und `speichern(spieler, daten)`, beide mit `pcall`. `laden` gibt bei neuen Spielern `{gold = 100, level = 1}` zurück. Der Rest prüft deine Funktionen.
```start
local schrank = game:GetService("DataStoreService"):GetDataStore("Helden")

local function laden(spieler)

end

local function speichern(spieler, daten)

end

game:GetService("Players").PlayerAdded:Connect(function(spieler)
    local daten = laden(spieler)
    print("Anfang: " .. daten.gold .. " Gold, Level " .. daten.level)
    daten.gold += 50
    daten.level += 1
    print("Gespeichert: " .. tostring(speichern(spieler, daten)))
    local neu = laden(spieler)
    print("Danach: " .. neu.gold .. " Gold, Level " .. neu.level)
end)
```
```loesung
local schrank = game:GetService("DataStoreService"):GetDataStore("Helden")

local function laden(spieler)
    local ok, daten = pcall(function()
        return schrank:GetAsync(spieler.UserId)
    end)
    if ok and daten then
        return daten
    end
    return {gold = 100, level = 1}
end

local function speichern(spieler, daten)
    local ok, fehler = pcall(function()
        schrank:SetAsync(spieler.UserId, daten)
    end)
    if not ok then warn(fehler) end
    return ok
end

game:GetService("Players").PlayerAdded:Connect(function(spieler)
    local daten = laden(spieler)
    print("Anfang: " .. daten.gold .. " Gold, Level " .. daten.level)
    daten.gold += 50
    daten.level += 1
    print("Gespeichert: " .. tostring(speichern(spieler, daten)))
    local neu = laden(spieler)
    print("Danach: " .. neu.gold .. " Gold, Level " .. neu.level)
end)
```
* `speichern` gibt zurück, ob es geklappt hat: das erste Ergebnis von `pcall`.
% enthaelt /Anfang: 100 Gold, Level 1/ | Neue Spieler bekommen die Startwerte
% enthaelt /Gespeichert: true/ | Speichern meldet Erfolg
% enthaelt /Danach: 150 Gold, Level 2/ | Geladen kommt das Gespeicherte
% code /pcall[\s\S]*pcall/ | Beide Zugriffe stecken in `pcall`
## Glück und Wahrscheinlichkeit
Kisten, Haustiere, Beute: Seltenes soll selten sein. Gib jedem Ding ein **Gewicht**. Zähle alle zusammen, würfle eine Zahl bis zur Summe und gehe die Liste durch, bis die Zahl aufgebraucht ist. Das passiert immer auf dem **Server**.
```demo
local beute = {
    {name = "Holzschwert", gewicht = 70},
    {name = "Eisenschwert", gewicht = 25},
    {name = "Drachenklinge", gewicht = 5},  --» 5 von 100: selten
}

local function ziehen()
    local summe = 0
    for _, b in beute do summe += b.gewicht end
    local wurf = math.random() * summe  --» Irgendwo zwischen 0 und 100
    for _, b in beute do
        wurf -= b.gewicht
        if wurf <= 0 then return b.name end  --» Hier ist die Zahl gelandet
    end
end

local zaehler = {}
for i = 1, 10000 do
    local name = ziehen()
    zaehler[name] = (zaehler[name] or 0) + 1
end
for name, n in zaehler do print(name, n / 100 .. " %") end
```
?? Gewichte 1, 1 und 2. Wie oft kommt das dritte?
- In einem Drittel der Fälle
+ In der Hälfte der Fälle
- Immer
= 2 von insgesamt 4.
!! Bau eine Kiste `Kiste` zum Anklicken: Jeder Klick (höchstens einer pro 0.5 Sekunden) zieht ein Haustier nach Gewicht und stellt es als farbige Kugel `Haustier` neben die Kiste. Die Farbe kommt aus der Tabelle.
```start
local tiere = {
    {name = "Hund", gewicht = 60, farbe = Color3.fromRGB(180, 130, 80)},
    {name = "Fuchs", gewicht = 30, farbe = Color3.fromRGB(240, 130, 50)},
    {name = "Einhorn", gewicht = 10, farbe = Color3.fromRGB(250, 170, 230)},
}
local kiste = Instance.new("Part")
kiste.Name = "Kiste"
kiste.Size = Vector3.new(7, 5, 5)
kiste.Position = Vector3.new(0, 2.5, -16)
kiste.Color = Color3.fromRGB(150, 100, 60)
kiste.Material = Enum.Material.WoodPlanks
kiste.Anchored = true
kiste.Parent = workspace

```
```loesung
local tiere = {
    {name = "Hund", gewicht = 60, farbe = Color3.fromRGB(180, 130, 80)},
    {name = "Fuchs", gewicht = 30, farbe = Color3.fromRGB(240, 130, 50)},
    {name = "Einhorn", gewicht = 10, farbe = Color3.fromRGB(250, 170, 230)},
}
local kiste = Instance.new("Part")
kiste.Name = "Kiste"
kiste.Size = Vector3.new(7, 5, 5)
kiste.Position = Vector3.new(0, 2.5, -16)
kiste.Color = Color3.fromRGB(150, 100, 60)
kiste.Material = Enum.Material.WoodPlanks
kiste.Anchored = true
kiste.Parent = workspace

local function ziehen()
    local summe = 0
    for _, t in tiere do summe += t.gewicht end
    local wurf = math.random() * summe
    for _, t in tiere do
        wurf -= t.gewicht
        if wurf <= 0 then return t end
    end
    return tiere[1]
end

local klick = Instance.new("ClickDetector")
klick.Parent = kiste
local gesperrt, anzahl = false, 0

klick.MouseClick:Connect(function()
    if gesperrt then return end
    gesperrt = true
    local tier = ziehen()
    anzahl += 1
    local k = Instance.new("Part")
    k.Name = "Haustier"
    k.Shape = Enum.PartType.Ball
    k.Size = Vector3.new(3, 3, 3)
    k.Position = Vector3.new(-12 + (anzahl - 1) % 7 * 4, 1.5, -10)
    k.Color = tier.farbe
    k.Anchored = true
    k.Parent = workspace
    print("Du hast bekommen: " .. tier.name)
    task.wait(0.5)
    gesperrt = false
end)
```
* `ziehen()` gibt am besten die ganze Tabelle des Tiers zurück, dann hast du Name und Farbe.
% szene klick:Kiste@20 frames:40
% test workspace:FindFirstChild("Haustier") ~= nil | Ein Klick bringt ein Haustier
% szene klick:Kiste@20 klick:Kiste@25 klick:Kiste@70 frames:90
% test (function() local n = 0 for _, p in workspace:GetChildren() do if p.Name == "Haustier" then n += 1 end end return n end)() == 2 | Zu schnelles Klicken wird ignoriert
% code /gewicht/ | Die Gewichte werden benutzt
% bild klick:Kiste@20 klick:Kiste@60 klick:Kiste@100 klick:Kiste@140 klick:Kiste@180 frames:200
### Sicherer Klicker
!! Klick-Spiele sind riesig in Roblox, und Cheater lieben sie. Bau einen, der sicher ist und den Stand speichert.
~ `ReplicatedStorage` enthält die RemoteEvents `Klick` und `Kaufen`
~ Client: ein großer Knopf `Klicken` und ein Knopf `Upgrade`, der den Preis zeigt
~ Server: höchstens 10 Klicks pro Sekunde zählen (also mindestens 0.1 Sekunden Abstand). Jeder Klick gibt so viele Punkte, wie `Stärke` sagt
~ `Kaufen` erhöht `Stärke` um 1. Preis: 10 mal die jetzige Stärke. Der Server prüft ihn
~ `leaderstats` mit `Punkte` und `Stärke` (Start 1), gespeichert mit DataStore, alle 5 Sekunden
```start
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local Players = game:GetService("Players")

local klick = Instance.new("RemoteEvent")
klick.Name = "Klick"
klick.Parent = ReplicatedStorage
local kaufen = Instance.new("RemoteEvent")
kaufen.Name = "Kaufen"
kaufen.Parent = ReplicatedStorage

-- SERVER


-- CLIENT

```
```loesung
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local Players = game:GetService("Players")

local klick = Instance.new("RemoteEvent")
klick.Name = "Klick"
klick.Parent = ReplicatedStorage
local kaufen = Instance.new("RemoteEvent")
kaufen.Name = "Kaufen"
kaufen.Parent = ReplicatedStorage

-- SERVER
local schrank = game:GetService("DataStoreService"):GetDataStore("Klicker")
local zuletzt = {}

Players.PlayerAdded:Connect(function(spieler)
    local ok, daten = pcall(function() return schrank:GetAsync(spieler.UserId) end)
    daten = ok and daten or {punkte = 0, staerke = 1}

    local stats = Instance.new("Folder")
    stats.Name = "leaderstats"
    local punkte = Instance.new("IntValue")
    punkte.Name = "Punkte"
    punkte.Value = daten.punkte
    punkte.Parent = stats
    local staerke = Instance.new("IntValue")
    staerke.Name = "Stärke"
    staerke.Value = daten.staerke
    staerke.Parent = stats
    stats.Parent = spieler

    while spieler.Parent do
        task.wait(5)
        pcall(function()
            schrank:SetAsync(spieler.UserId, {punkte = punkte.Value, staerke = staerke.Value})
        end)
    end
end)

klick.OnServerEvent:Connect(function(spieler)
    local jetzt = os.clock()
    if zuletzt[spieler] and jetzt - zuletzt[spieler] < 0.1 then return end
    zuletzt[spieler] = jetzt
    local stats = spieler:FindFirstChild("leaderstats")
    if stats then stats.Punkte.Value += stats["Stärke"].Value end
end)

kaufen.OnServerEvent:Connect(function(spieler)
    local stats = spieler:FindFirstChild("leaderstats")
    if not stats then return end
    local preis = stats["Stärke"].Value * 10
    if stats.Punkte.Value < preis then return end
    stats.Punkte.Value -= preis
    stats["Stärke"].Value += 1
end)

-- CLIENT
local ich = Players.LocalPlayer
local gui = Instance.new("ScreenGui")
gui.Parent = ich:WaitForChild("PlayerGui")

local function knopf(name, text, y, hoehe, farbe)
    local k = Instance.new("TextButton")
    k.Name = name
    k.Text = text
    k.Size = UDim2.fromOffset(300, hoehe)
    k.Position = UDim2.new(0.5, 0, 0, y)
    k.AnchorPoint = Vector2.new(0.5, 0)
    k.BackgroundColor3 = farbe
    k.TextColor3 = Color3.new(1, 1, 1)
    k.TextSize = if hoehe > 80 then 38 else 22
    k.Font = Enum.Font.GothamBlack
    k.BorderSizePixel = 0
    local ecke = Instance.new("UICorner")
    ecke.CornerRadius = UDim.new(0, 18)
    ecke.Parent = k
    k.Parent = gui
    return k
end

local gross = knopf("Klicken", "KLICK!", 90, 130, Color3.fromRGB(232, 88, 70))
local upgrade = knopf("Upgrade", "Stärker: 10 Punkte", 236, 60, Color3.fromRGB(52, 132, 130))

gross.Activated:Connect(function() klick:FireServer() end)
upgrade.Activated:Connect(function() kaufen:FireServer() end)

local staerke = ich:WaitForChild("leaderstats"):WaitForChild("Stärke")
staerke.Changed:Connect(function(wert)
    upgrade.Text = `Stärker: {wert * 10} Punkte`
end)
```
* Der Client schickt bei beiden Events **keine** Zahlen mit.
* Die Zeit des letzten Klicks merkt sich der Server pro Spieler in einer Tabelle.
* `staerke.Changed` meldet jede Änderung. Damit zeigt der Knopf immer den richtigen Preis.
% gui Klicken | Der große Knopf ist da
% gui Upgrade | Der Upgrade-Knopf ist da
% szene klick:Klicken@20 klick:Klicken@22 klick:Klicken@40 frames:60
% test game.Players.Spieler.leaderstats.Punkte.Value == 2 | Zu schnelle Klicks zählen nicht
% szene klick:Upgrade@20 frames:40
% test game.Players.Spieler.leaderstats["Stärke"].Value == 1 and game.Players.Spieler.leaderstats.Punkte.Value == 0 | Ohne Punkte kein Upgrade
% szene klick:Klicken@20 klick:Klicken@30 klick:Klicken@40 klick:Klicken@50 klick:Klicken@60 klick:Klicken@70 klick:Klicken@80 klick:Klicken@90 klick:Klicken@100 klick:Klicken@110 klick:Upgrade@120 klick:Klicken@130 frames:150
% test game.Players.Spieler.leaderstats["Stärke"].Value == 2 and game.Players.Spieler.leaderstats.Punkte.Value == 2 | Das Upgrade kostet 10 und verdoppelt
% code /SetAsync/ | Der Stand wird gespeichert
% code /pcall/ | Mit `pcall` abgesichert
% bild klick:Klicken@20 klick:Klicken@30 klick:Klicken@40 frames:60
