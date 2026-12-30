// Übungen für das Studio im Roblox-Stil. Code: Zeilen mit + am Anfang stehen nur in der Lösung, Zeilen mit - nur am Start.
import { teil, ding, guiteil, gruppe } from './welt2.js';
const T = (name, p, g, farbe = '#a3a2a5', o = {}) => teil({ name, p, g, farbe, ...o });
export const LUA = [
  // Erste Schritte ---------------------------------------------------------------------------------------------------
  { id: 'l-hallo', bild: false, st: 1, t: 'Hallo Welt', s: 'Der erste Befehl: print', text: `Ein **Skript** ist eine Liste von Befehlen. Roblox arbeitet sie von oben nach unten ab, sobald du Play drückst.

\`print\` schreibt etwas in die **Ausgabe** unten.

\`\`\`lua
print("Guten Morgen")
\`\`\`

**Aufgabe:** Öffne das Skript „Hallo“ und gib genau \`Hallo Welt\` aus.`, tipp: 'Der Text steht in Anführungszeichen und in Klammern: `print("...")`.', name: 'Hallo', code: `-- Dein erster Befehl
+print("Hallo Welt")`, pruef: [['aus', 'In der Ausgabe steht „Hallo Welt“', /^Hallo Welt$/m]] },

  { id: 'l-farbe', st: 1, t: 'Ein Teil anmalen', s: 'Eigenschaften mit Code ändern', teile: () => [T('Block', [0, 3, -14], [6, 6, 6])], an: 'Block', name: 'Anmalen', text: `Alles, was rechts unter **Properties** steht, kannst du auch mit Code ändern. Das Skript liegt im Block, deshalb ist \`script.Parent\` der Block.

\`\`\`lua
local teil = script.Parent
teil.Transparency = 0.5
\`\`\`

**Aufgabe:** Mach den Block mit Code rot, also \`Color3.fromRGB(255, 0, 0)\`, und gib ihm das Material \`Neon\`.`, tipp: 'Materialien stehen in einer Liste: `Enum.Material.Neon`.', code: `local teil = script.Parent
+teil.Color = Color3.fromRGB(255, 0, 0)
+teil.Material = Enum.Material.Neon`, pruef: [['lauf', 'Der Block ist rot', 'workspace.Block.Color == Color3.fromRGB(255, 0, 0)'], ['lauf', 'Der Block leuchtet (Neon)', 'workspace.Block.Material == Enum.Material.Neon'], ['code', 'Du hast es mit Code gemacht', /\.\s*(Brick)?Color\s*=/]] },

  { id: 'l-variable', st: 1, t: 'Werte merken', s: 'Variablen mit local', teile: () => [T('Turm', [0, 1, -16], [4, 2, 4], '#2352e8', { mat: 'Brick' })], an: 'Turm', name: 'Wachsen', text: `Mit \`local\` gibst du einem Wert einen Namen. Danach kannst du mit ihm rechnen.

\`\`\`lua
local hoehe = 5
hoehe = hoehe * 2 -- jetzt 10
\`\`\`

**Aufgabe:** Lege \`local hoehe = 4\` an, verdreifache sie und benutze sie für die Größe des Turms. X und Z bleiben 4.`, tipp: '`teil.Size = Vector3.new(4, hoehe, 4)`', code: `local teil = script.Parent
+local hoehe = 4
+hoehe = hoehe * 3
+teil.Size = Vector3.new(4, hoehe, 4)
+teil.Position = Vector3.new(0, hoehe / 2, -16)`, pruef: [['lauf', 'Der Turm ist 12 Studs hoch', 'math.abs(workspace.Turm.Size.Y - 12) < 0.01'], ['lauf', 'Breite und Tiefe sind 4', 'workspace.Turm.Size.X == 4 and workspace.Turm.Size.Z == 4'], ['code', 'Es gibt eine Variable „hoehe“', /\blocal\s+hoehe\b/]] },

  { id: 'l-neu', st: 1, t: 'Teile aus dem Nichts', s: 'Instance.new', name: 'Bauen', text: `Mit \`Instance.new("Part")\` erschaffst du ein neues Teil. Es erscheint erst, wenn du ihm einen **Parent** gibst.

\`\`\`lua
local ball = Instance.new("Part")
ball.Shape = Enum.PartType.Ball
ball.Parent = workspace
\`\`\`

**Aufgabe:** Baue ein Teil mit dem Namen \`Kiste\`, der Größe 4, 4, 4, an der Stelle 0, 15, -14. Es soll herunterfallen, also nicht verankert sein.`, tipp: 'Setze Parent ganz zum Schluss. So ist alles fertig, bevor das Teil erscheint.', code: `-- Baue hier die Kiste
+local kiste = Instance.new("Part")
+kiste.Name = "Kiste"
+kiste.Size = Vector3.new(4, 4, 4)
+kiste.Position = Vector3.new(0, 15, -14)
+kiste.Material = Enum.Material.WoodPlanks
+kiste.Color = Color3.fromRGB(170, 120, 70)
+kiste.Anchored = false
+kiste.Parent = workspace`, pruef: [['lauf', 'Es gibt ein Teil mit dem Namen „Kiste“', 'workspace:FindFirstChild("Kiste") ~= nil'], ['lauf', 'Es ist 4 mal 4 mal 4 groß', 'workspace.Kiste.Size == Vector3.new(4, 4, 4)'], ['lauf', 'Es ist auf den Boden gefallen', 'workspace.Kiste.Position.Y < 3 and workspace.Kiste.Position.Y > 0']] },

  { id: 'l-treppe', st: 1, t: 'Treppe mit einer Schleife', s: 'for zählt für dich', name: 'Treppe', text: `Zehn Stufen einzeln zu bauen wäre mühsam. Eine **for-Schleife** wiederholt Code und zählt dabei mit.

\`\`\`lua
for i = 1, 3 do
	print("Runde", i)
end
\`\`\`

**Aufgabe:** Baue 10 Teile mit dem Namen \`Stufe\`. Jede Stufe liegt 1 Stud höher und 2 Studs weiter hinten als die davor.`, tipp: 'Rechne mit `i`: `Vector3.new(0, i, -10 - i * 2)`. Vergiss `Anchored = true` nicht.', code: `for i = 1, 10 do
	local stufe = Instance.new("Part")
	stufe.Name = "Stufe"
	stufe.Size = Vector3.new(8, 1, 2)
	stufe.Color = Color3.fromHSV(i / 10, 0.7, 0.9)
-	stufe.Position = Vector3.new(0, 1, -10)
+	stufe.Position = Vector3.new(0, i, -10 - i * 2)
+	stufe.Anchored = true
	stufe.Parent = workspace
end`, pruef: [['lauf', 'Es gibt 10 Stufen', '(function() local n = 0 for _, t in workspace:GetChildren() do if t.Name == "Stufe" then n += 1 end end return n == 10 end)()'], ['lauf', 'Sie bleiben in der Luft stehen', '(function() for _, t in workspace:GetChildren() do if t.Name == "Stufe" and not t.Anchored then return false end end return true end)()'], ['lauf', 'Jede ist 1 höher als die davor', '(function() local h = {} for _, t in workspace:GetChildren() do if t.Name == "Stufe" then table.insert(h, t.Position.Y) end end table.sort(h) for i = 2, #h do if math.abs(h[i] - h[i - 1] - 1) > 0.05 then return false end end return #h > 1 end)()']] },

  { id: 'l-funktion', st: 1, t: 'Eigene Funktion', s: 'Einmal schreiben, oft benutzen', name: 'Saeulen', text: `Eine **Funktion** ist ein Stück Code mit Namen. In den Klammern stehen Werte, die du beim Aufruf mitgibst.

\`\`\`lua
local function gruss(name)
	print("Hallo " .. name)
end
gruss("Mia")
\`\`\`

**Aufgabe:** Die Funktion \`saeule\` baut eine Säule an der Stelle \`x\`. Mach sie fertig und rufe sie für x = -12, -4, 4 und 12 auf.`, tipp: 'Rufe sie viermal auf: `saeule(-12)` und so weiter. Oder mit einer Schleife: `for x = -12, 12, 8 do`.', code: `local function saeule(x)
	local s = Instance.new("Part")
	s.Name = "Saeule"
	s.Size = Vector3.new(2, 14, 2)
	s.Material = Enum.Material.Marble
	s.Color = Color3.fromRGB(235, 230, 220)
	s.Anchored = true
+	s.Position = Vector3.new(x, 7, -20)
	s.Parent = workspace
end
+
+for x = -12, 12, 8 do
+	saeule(x)
+end`, pruef: [['lauf', 'Es gibt 4 Säulen', '(function() local n = 0 for _, t in workspace:GetChildren() do if t.Name == "Saeule" then n += 1 end end return n == 4 end)()'], ['lauf', 'Sie stehen bei x = -12, -4, 4 und 12', '(function() local x = {} for _, t in workspace:GetChildren() do if t.Name == "Saeule" then table.insert(x, math.round(t.Position.X)) end end table.sort(x) return table.concat(x, ",") == "-12,-4,4,12" end)()'], ['code', 'Du benutzt die Funktion', c => (c.match(/\bsaeule\s*\(/g) || []).length > 1]] },

  { id: 'l-wenn', st: 1, t: 'Licht nur bei Nacht', s: 'if und else', o: { zeit: 21 }, teile: () => [T('Mast', [0, 6, -14], [1, 12, 1], '#30343a', { mat: 'Metal' }), T('Lampe', [0, 13, -14], [3, 3, 3], '#6b6f76', { form: 'kugel', mat: 'Glass' })], dinge: P => [ding('PointLight', P('Lampe'), { Color: '#ffd9a0', Range: 40, Brightness: 3, Enabled: false })], an: 'Lampe', name: 'Laterne', text: `Mit \`if\` entscheidet dein Code. Der Teil nach \`else\` läuft, wenn die Bedingung nicht stimmt.

\`\`\`lua
if punkte >= 10 then
	print("Gewonnen")
else
	print("Weiter")
end
\`\`\`

**Aufgabe:** \`uhr\` ist die Uhrzeit im Spiel. Ist es 18 Uhr oder später **oder** früher als 6 Uhr, dann schalte das Licht an und mach die Lampe zu Neon. Sonst bleibt es aus.`, tipp: 'Zwei Bedingungen verbindest du mit `or`: `if uhr >= 18 or uhr < 6 then`.', code: `local lampe = script.Parent
local licht = lampe.PointLight
local uhr = game:GetService("Lighting").ClockTime

+if uhr >= 18 or uhr < 6 then
+	licht.Enabled = true
+	lampe.Material = Enum.Material.Neon
+	lampe.Color = Color3.fromRGB(255, 220, 160)
+else
+	licht.Enabled = false
+end`, pruef: [['lauf', 'Das Licht ist an', 'workspace.Lampe.PointLight.Enabled'], ['lauf', 'Die Lampe leuchtet', 'workspace.Lampe.Material == Enum.Material.Neon'], ['code', 'Du prüfst die Uhrzeit mit if', /\bif\b[^\n]*\buhr\b/]] },

  { id: 'l-ampel', st: 1, t: 'Ampel', s: 'while und task.wait', bilder: 190, teile: () => [T('Mast', [0, 5, -14.6], [1, 10, 1], '#30343a', { mat: 'Metal' }), T('Ampel', [0, 11, -14], [3, 3, 1], '#444444', { mat: 'Neon' })], an: 'Ampel', name: 'Ampel', text: `\`while true do\` wiederholt für immer. Darin **muss** ein \`task.wait\` stehen, sonst hängt sich das Spiel auf.

\`\`\`lua
while true do
	print("tick")
	task.wait(1)
end
\`\`\`

**Aufgabe:** Die Ampel ist 1 Sekunde rot \`(255, 0, 0)\`, dann 1 Sekunde gelb \`(255, 200, 0)\`, dann 1 Sekunde grün \`(0, 255, 0)\`. Danach von vorn.`, tipp: 'In der Schleife stehen dreimal zwei Zeilen: Farbe setzen, 1 Sekunde warten.', code: `local ampel = script.Parent

while true do
-	task.wait(1)
+	ampel.Color = Color3.fromRGB(255, 0, 0)
+	task.wait(1)
+	ampel.Color = Color3.fromRGB(255, 200, 0)
+	task.wait(1)
+	ampel.Color = Color3.fromRGB(0, 255, 0)
+	task.wait(1)
end`, pruef: [['lauf', 'Nach 3 Sekunden ist die Ampel grün oder schon wieder rot', 'workspace.Ampel.Color == Color3.fromRGB(0, 255, 0) or workspace.Ampel.Color == Color3.fromRGB(255, 0, 0)'], ['code', 'Es gibt drei Pausen', c => (c.match(/task\.wait\s*\(\s*1/g) || []).length >= 3], ['code', 'Gelb kommt auch vor', /255\s*,\s*200\s*,\s*0/]] },

  { id: 'l-liste', st: 1, t: 'Regenbogenweg', s: 'Tabellen und Schleifen', name: 'Weg', text: `Eine **Tabelle** hält viele Werte zusammen. Mit \`for i, wert in\` gehst du alle durch.

\`\`\`lua
local tiere = { "Hund", "Katze" }
for i, tier in tiere do
	print(i, tier)
end
\`\`\`

**Aufgabe:** Für jede Farbe in \`farben\` baust du eine Platte mit dem Namen \`Platte\`. Platte 1 liegt bei z = -8, jede weitere 5 Studs dahinter.`, tipp: 'Die Stelle rechnest du aus `i`: `-3 - i * 5`.', code: `local farben = {
	Color3.fromRGB(226, 51, 42),
	Color3.fromRGB(245, 124, 31),
	Color3.fromRGB(255, 212, 59),
	Color3.fromRGB(67, 160, 71),
	Color3.fromRGB(35, 82, 232),
}
+
+for i, farbe in farben do
+	local platte = Instance.new("Part")
+	platte.Name = "Platte"
+	platte.Size = Vector3.new(8, 1, 4)
+	platte.Position = Vector3.new(0, 0.5, -3 - i * 5)
+	platte.Color = farbe
+	platte.Anchored = true
+	platte.Parent = workspace
+end`, pruef: [['lauf', 'Es gibt 5 Platten', '(function() local n = 0 for _, t in workspace:GetChildren() do if t.Name == "Platte" then n += 1 end end return n == 5 end)()'], ['lauf', 'Jede hat eine andere Farbe', '(function() local f, n = {}, 0 for _, t in workspace:GetChildren() do if t.Name == "Platte" and not f[t.Color:ToHex()] then f[t.Color:ToHex()] = true n += 1 end end return n == 5 end)()'], ['lauf', 'Die Abstände stimmen', '(function() local z = {} for _, t in workspace:GetChildren() do if t.Name == "Platte" then table.insert(z, t.Position.Z) end end table.sort(z) return #z == 5 and math.abs(z[5] + 8) < 0.1 and math.abs(z[1] + 28) < 0.1 end)()']] },

  // Spielregeln ------------------------------------------------------------------------------------------------------
  { id: 'l-tor', st: 2, t: 'Tor öffnet sich', s: 'Touched: auf Berührung reagieren', tasten: [[87, 20, 90]], teile: () => [T('Schalter', [0, .2, -8], [6, .4, 6], '#ffd43b', { mat: 'Neon' }), T('Tor', [0, 5, -20], [10, 10, 1], '#8a5a34', { mat: 'WoodPlanks' }), T('Wand', [-11, 5, -20], [12, 10, 1.5], '#8d9096', { mat: 'Brick' }), T('Wand', [11, 5, -20], [12, 10, 1.5], '#8d9096', { mat: 'Brick' })], an: 'Schalter', name: 'Schalter', text: `Ein **Ereignis** meldet sich, wenn etwas passiert. \`Touched\` läuft, wenn etwas das Teil berührt. Mit \`Connect\` sagst du, welche Funktion dann laufen soll.

\`\`\`lua
teil.Touched:Connect(function(treffer)
	print(treffer.Name)
end)
\`\`\`

**Aufgabe:** Wenn jemand auf den gelben Schalter tritt, wird das Tor durchsichtig (0.7) und durchlässig.`, tipp: 'Durchlässig heißt `tor.CanCollide = false`.', code: `local schalter = script.Parent
local tor = workspace.Tor

+schalter.Touched:Connect(function(treffer)
+	tor.Transparency = 0.7
+	tor.CanCollide = false
+end)`, pruef: [['lauf', 'Das Tor ist durchsichtig, nachdem jemand auf den Schalter getreten ist', 'workspace.Tor.Transparency > 0.6'], ['lauf', 'Man kann hindurchlaufen', 'not workspace.Tor.CanCollide'], ['code', 'Du benutzt Touched', /\.Touched\s*:\s*(Connect|Once)/]] },

  { id: 'l-lava', st: 2, t: 'Lava', s: 'Die Figur im Treffer finden', tasten: [[87, 20, 90]], bilder: 110, teile: () => [T('Lava', [0, .3, -16], [16, .6, 14], '#ff5a1f', { mat: 'CrackedLava' })], an: 'Lava', name: 'Lava', text: `\`Touched\` gibt dir das Teil, das berührt hat, zum Beispiel einen Fuß. Der **Humanoid** der Figur hat das Leben. Du findest ihn über den Parent:

\`\`\`lua
local humanoid = treffer.Parent:FindFirstChildOfClass("Humanoid")
if humanoid then
	humanoid:TakeDamage(10)
end
\`\`\`

**Aufgabe:** Wer die Lava berührt, hat sofort 0 Leben.`, tipp: 'Prüfe immer mit `if humanoid then`. Auch ein Ball kann die Lava berühren, und der hat keinen Humanoid.', code: `local lava = script.Parent

lava.Touched:Connect(function(treffer)
+	local humanoid = treffer.Parent:FindFirstChildOfClass("Humanoid")
+	if humanoid then
+		humanoid.Health = 0
+	end
end)`, pruef: [['lauf', 'Die Figur ist umgefallen, nachdem sie in die Lava gelaufen ist', '(function() local f = game.Players:GetPlayers()[1].Character return f == nil or f.Humanoid.Health <= 0 end)()'], ['code', 'Du prüfst, ob es einen Humanoid gibt', /\bif\b[^\n]*\bthen/]] },

  { id: 'l-entprellen', st: 2, t: 'Nur einmal zählen', s: 'Debounce', tasten: [[87, 20, 45], [83, 60, 85], [87, 90, 110]], teile: () => [T('Knopf', [0, .3, -9], [8, .6, 8], '#e2332a', { mat: 'SmoothPlastic' })], an: 'Knopf', name: 'Knopf', extra: P => { }, text: `Eine Figur hat zwei Füße, deshalb kommt \`Touched\` oft viele Male in einer Sekunde. Eine Variable merkt sich, ob gerade Pause ist:

\`\`\`lua
local bereit = true
-- im Ereignis:
if not bereit then return end
bereit = false
task.wait(5)
bereit = true
\`\`\`

**Aufgabe:** Der Knopf darf höchstens alle 5 Sekunden zählen. In der Prüfung läuft die Figur zweimal kurz hintereinander darüber, gezählt werden darf nur einmal.`, tipp: 'Die Zeile mit `return` gehört ganz an den Anfang der Funktion.', code: `local knopf = script.Parent
knopf:SetAttribute("Zaehler", 0)
+local bereit = true

knopf.Touched:Connect(function(treffer)
	if not treffer.Parent:FindFirstChildOfClass("Humanoid") then return end
+	if not bereit then return end
+	bereit = false
	knopf:SetAttribute("Zaehler", knopf:GetAttribute("Zaehler") + 1)
	print("Gedrückt:", knopf:GetAttribute("Zaehler"))
+	task.wait(5)
+	bereit = true
end)`, pruef: [['lauf', 'Es wurde genau einmal gezählt', 'workspace.Knopf:GetAttribute("Zaehler") == 1'], ['code', 'Es gibt eine Pause', /task\.(wait|delay)/]] },

  { id: 'l-punkte', st: 2, t: 'Punkteliste', s: 'leaderstats', name: 'Punkte', text: `Roblox zeigt oben rechts eine Liste, wenn der Spieler einen Ordner mit dem Namen \`leaderstats\` hat. Jeder \`IntValue\` darin wird eine Spalte.

\`\`\`lua
Players.PlayerAdded:Connect(function(spieler)
	print(spieler.Name, "ist da")
end)
\`\`\`

**Aufgabe:** Gib jedem Spieler den Ordner \`leaderstats\` mit einem IntValue \`Münzen\`. Der Startwert ist 10.`, tipp: 'Der Name muss genau stimmen, auch klein geschrieben: `leaderstats`.', code: `local Players = game:GetService("Players")

Players.PlayerAdded:Connect(function(spieler)
+	local stats = Instance.new("Folder")
+	stats.Name = "leaderstats"
+	stats.Parent = spieler
+
+	local muenzen = Instance.new("IntValue")
+	muenzen.Name = "Münzen"
+	muenzen.Value = 10
+	muenzen.Parent = stats
end)`, pruef: [['lauf', 'Der Spieler hat einen Ordner „leaderstats“', 'game.Players:GetPlayers()[1]:FindFirstChild("leaderstats") ~= nil'], ['lauf', 'Darin steht „Münzen“ mit 10', 'game.Players:GetPlayers()[1].leaderstats:FindFirstChild("Münzen").Value == 10']] },

  { id: 'l-muenzen', st: 2, t: 'Münzen einsammeln', s: 'Berühren, zählen, verschwinden', tasten: [[87, 20, 100]], teile: () => [0, 1, 2].map(i => T('Muenze', [0, 3, -8 - i * 6], [3, .4, 3], '#ffd43b', { form: 'zylinder', r: [90, 0, 0], mat: 'Metal', fest: false, tags: 'Muenze' })), name: 'Sammeln', text: `Jetzt kommt alles zusammen. Die Münzen haben das **Etikett** (Tag) \`Muenze\`. Ein einziges Skript kümmert sich um alle:

\`\`\`lua
for _, m in CollectionService:GetTagged("Muenze") do
	-- m ist eine Münze
end
\`\`\`

**Aufgabe:** Wer eine Münze berührt, bekommt 1 Punkt bei \`Münzen\`, und die Münze verschwindet.`, tipp: 'Den Spieler findest du mit `Players:GetPlayerFromCharacter(treffer.Parent)`. Prüfe mit einer Variable, dass eine Münze nicht doppelt zählt.', code: `local Players = game:GetService("Players")
local CollectionService = game:GetService("CollectionService")

Players.PlayerAdded:Connect(function(spieler)
	local stats = Instance.new("Folder")
	stats.Name = "leaderstats"
	stats.Parent = spieler
	local muenzen = Instance.new("IntValue")
	muenzen.Name = "Münzen"
	muenzen.Parent = stats
end)

for _, m in CollectionService:GetTagged("Muenze") do
+	local weg = false
	m.Touched:Connect(function(treffer)
+		local spieler = Players:GetPlayerFromCharacter(treffer.Parent)
+		if not spieler or weg then return end
+		weg = true
+		spieler.leaderstats["Münzen"].Value += 1
+		m:Destroy()
	end)
end`, pruef: [['lauf', 'Der Spieler hat 3 Münzen', 'game.Players:GetPlayers()[1].leaderstats["Münzen"].Value == 3'], ['lauf', 'Alle Münzen sind weg', 'workspace:FindFirstChild("Muenze") == nil']] },

  { id: 'l-attribut', st: 2, t: 'Fallen mit eigenem Schaden', s: 'Attribute', tasten: [[87, 20, 110]], bilder: 130, teile: () => [T('Dornen', [0, .3, -9], [10, .6, 3], '#8d9096', { mat: 'Metal', tags: 'Falle', attr: { Schaden: 15 } }), T('Saeure', [0, .3, -17], [10, .6, 3], '#7ac943', { mat: 'Neon', tags: 'Falle', attr: { Schaden: 30 } })], name: 'Fallen', text: `Ein **Attribut** ist ein eigener Wert an einem Teil. Du siehst ihn rechts unter Attributes. So kann ein Skript für viele Fallen gelten, und jede hat ihren eigenen Schaden.

\`\`\`lua
local wert = teil:GetAttribute("Preis")
\`\`\`

**Aufgabe:** Jede Falle zieht einmal so viel Leben ab, wie in ihrem Attribut \`Schaden\` steht. Die Dornen haben 15, die Säure 30.`, tipp: 'Schau dir an, was schon da ist: Nur der Schaden fehlt.', code: `local CollectionService = game:GetService("CollectionService")

for _, falle in CollectionService:GetTagged("Falle") do
	local schon = false
	falle.Touched:Connect(function(treffer)
		local humanoid = treffer.Parent:FindFirstChildOfClass("Humanoid")
		if not humanoid or schon then return end
		schon = true
+		humanoid:TakeDamage(falle:GetAttribute("Schaden"))
	end)
end`, pruef: [['lauf', 'Nach beiden Fallen sind 45 Leben weg', '(function() local h = game.Players:GetPlayers()[1].Character.Humanoid.Health return h > 54 and h < 60 end)()'], ['code', 'Du liest das Attribut', /GetAttribute\s*\(\s*["']Schaden/]] },

  { id: 'l-truhe', st: 2, t: 'Truhe mit E öffnen', s: 'ProximityPrompt', tasten: [[69, 60, 70]], teile: () => [T('Truhe', [0, 1.5, -7], [5, 3, 3], '#8a5a34', { mat: 'WoodPlanks' }), T('Deckel', [0, 3.5, -7], [5, 1, 3], '#6b4426', { mat: 'WoodPlanks' })], dinge: P => [ding('ProximityPrompt', P('Truhe'), { ActionText: 'Öffnen', ObjectText: 'Truhe', MaxActivationDistance: 14 })], an: 'Truhe', name: 'Truhe', text: `Ein **ProximityPrompt** zeigt „E Öffnen“, wenn man nah genug ist. Drückt jemand die Taste, kommt das Ereignis \`Triggered\`.

\`\`\`lua
hinweis.Triggered:Connect(function(spieler)
	print(spieler.Name)
end)
\`\`\`

**Aufgabe:** Beim Öffnen wandert der Deckel 3 Studs nach oben, und der Hinweis schaltet sich ab (\`Enabled = false\`).`, tipp: '`deckel.Position += Vector3.new(0, 3, 0)`', code: `local truhe = script.Parent
local deckel = workspace.Deckel
local hinweis = truhe.ProximityPrompt

+hinweis.Triggered:Connect(function(spieler)
+	deckel.Position += Vector3.new(0, 3, 0)
+	hinweis.Enabled = false
+end)`, pruef: [['lauf', 'Der Deckel ist oben', 'workspace.Deckel.Position.Y > 6'], ['lauf', 'Der Hinweis ist aus', 'not workspace.Truhe.ProximityPrompt.Enabled']] },

  { id: 'l-klick', st: 2, t: 'Anklicken', s: 'ClickDetector', klicks: [[480, 200, 70, 2, 0, '=Wuerfel'], [480, 200, 90, 2, 0, '=Wuerfel'], [480, 200, 110, 2, 0, '=Wuerfel']], teile: () => [T('Wuerfel', [0, 7, -16], [14, 14, 6], '#2352e8', { mat: 'SmoothPlastic' })], dinge: P => [ding('ClickDetector', P('Wuerfel'), { MaxActivationDistance: 60 })], an: 'Wuerfel', name: 'Klick', text: `Mit einem **ClickDetector** kann man ein Teil anklicken oder antippen.

\`\`\`lua
teil.ClickDetector.MouseClick:Connect(function(spieler)
	print("Klick")
end)
\`\`\`

**Aufgabe:** Jeder Klick macht den Würfel 1 Stud schmaler (nur X) und schreibt die neue Breite in die Ausgabe.`, tipp: '`teil.Size -= Vector3.new(1, 0, 0)`', code: `local teil = script.Parent

+teil.ClickDetector.MouseClick:Connect(function(spieler)
+	teil.Size -= Vector3.new(1, 0, 0)
+	print("Breite:", teil.Size.X)
+end)`, pruef: [['lauf', 'Nach 3 Klicks ist er 11 breit', 'math.abs(workspace.Wuerfel.Size.X - 11) < 0.01'], ['aus', 'Die Breite steht in der Ausgabe', /11/]] },

  { id: 'l-tempo', st: 2, t: 'Tempofeld', s: 'WalkSpeed ändern', tasten: [[87, 20, 45]], bilder: 100, teile: () => [T('Tempofeld', [0, .2, -10], [10, .4, 10], '#00c2ff', { mat: 'Neon' })], an: 'Tempofeld', name: 'Tempo', text: `Der Humanoid hat \`WalkSpeed\` (normal 16) und \`JumpHeight\` (normal 7.2).

**Aufgabe:** Wer das Feld berührt, läuft 5 Sekunden lang mit Tempo 40. Danach ist es wieder 16. In der Prüfung schauen wir kurz nach dem Betreten nach.`, tipp: 'Erst 40 setzen, dann `task.wait(5)`, dann 16.', code: `local feld = script.Parent

feld.Touched:Connect(function(treffer)
	local humanoid = treffer.Parent:FindFirstChildOfClass("Humanoid")
	if humanoid then
+		humanoid.WalkSpeed = 40
+		task.wait(5)
+		humanoid.WalkSpeed = 16
	end
end)`, pruef: [['lauf', 'Die Figur ist gerade schnell', 'game.Players:GetPlayers()[1].Character.Humanoid.WalkSpeed == 40'], ['code', 'Danach wird das Tempo wieder 16', /WalkSpeed\s*=\s*16/]] },

  { id: 'l-gift', st: 2, t: 'Giftwolke', s: 'Schaden, solange man darin steht', tasten: [[87, 20, 42]], bilder: 240, teile: () => [T('Gift', [0, 4, -9], [12, 8, 12], '#7ac943', { fest: false, durch: .6, mat: 'ForceField' })], name: 'Gift', text: `\`Touched\` meldet nur den Moment der Berührung. Willst du wissen, wer **gerade** darin steht, frag nach:

\`\`\`lua
for _, t in workspace:GetPartsInPart(zone) do
	print(t.Name)
end
\`\`\`

**Aufgabe:** Jede halbe Sekunde verliert jeder, der in der Wolke steht, 5 Leben. Aber nur einmal je Runde, auch wenn viele Körperteile drin sind.`, tipp: 'Merke dir in einer Tabelle, wen du in dieser Runde schon getroffen hast: `schon[humanoid] = true`.', code: `local zone = workspace.Gift

while true do
	task.wait(0.5)
	local schon = {}
+	for _, t in workspace:GetPartsInPart(zone) do
+		local humanoid = t.Parent:FindFirstChildOfClass("Humanoid")
+		if humanoid and not schon[humanoid] then
+			schon[humanoid] = true
+			humanoid:TakeDamage(5)
+		end
+	end
end`, pruef: [['lauf', 'Die Figur hat Leben verloren', 'game.Players:GetPlayers()[1].Character.Humanoid.Health < 95'], ['lauf', 'Aber nicht zu viel auf einmal', 'game.Players:GetPlayers()[1].Character.Humanoid.Health > 55']] },

  // Bewegung und Physik ----------------------------------------------------------------------------------------------
  { id: 'l-tween', st: 3, t: 'Tor fährt hoch', s: 'TweenService', bilder: 170, teile: () => [T('Tor', [0, 5, -18], [10, 10, 1], '#8d9096', { mat: 'DiamondPlate' }), T('Wand', [-10, 8, -18], [10, 16, 2], '#5b5f66', { mat: 'Concrete' }), T('Wand', [10, 8, -18], [10, 16, 2], '#5b5f66', { mat: 'Concrete' })], an: 'Tor', name: 'Tor', text: `Ein **Tween** ändert eine Eigenschaft weich über die Zeit. Du sagst, wie lange und wohin.

\`\`\`lua
local info = TweenInfo.new(1.5)
TweenService:Create(teil, info, { Transparency = 1 }):Play()
\`\`\`

**Aufgabe:** Das Tor fährt in 2 Sekunden 9 Studs nach oben.`, tipp: 'Das Ziel ist `{ Position = tor.Position + Vector3.new(0, 9, 0) }`. Vergiss `:Play()` nicht.', code: `local TweenService = game:GetService("TweenService")
local tor = script.Parent

+local info = TweenInfo.new(2, Enum.EasingStyle.Quad, Enum.EasingDirection.Out)
+local ziel = { Position = tor.Position + Vector3.new(0, 9, 0) }
+TweenService:Create(tor, info, ziel):Play()`, pruef: [['lauf', 'Das Tor ist oben', 'math.abs(workspace.Tor.Position.Y - 14) < 0.2'], ['code', 'Du benutzt einen Tween', /TweenService\s*:\s*Create/]] },

  { id: 'l-drehen', st: 3, t: 'Dauerhaft drehen', s: 'Heartbeat und dt', bilder: 130, teile: () => [T('Rotor', [0, 6, -14], [14, 1, 2], '#e2332a', { mat: 'Metal' }), T('Mast', [0, 2.7, -14], [1, 5.4, 1], '#30343a', { mat: 'Metal' })], an: 'Rotor', name: 'Rotor', text: `\`Heartbeat\` läuft in jedem Bild, etwa 60 Mal pro Sekunde. \`dt\` ist die Zeit seit dem letzten Bild. Multipliziere damit, dann ist das Tempo auf jedem Gerät gleich.

\`\`\`lua
RunService.Heartbeat:Connect(function(dt)
	-- jedes Bild ein kleines Stück
end)
\`\`\`

**Aufgabe:** Der Rotor dreht sich mit 90 Grad pro Sekunde um die Y-Achse.`, tipp: 'Winkel brauchen Bogenmaß: `CFrame.Angles(0, math.rad(90) * dt, 0)`.', code: `local RunService = game:GetService("RunService")
local rotor = script.Parent

+RunService.Heartbeat:Connect(function(dt)
+	rotor.CFrame *= CFrame.Angles(0, math.rad(90) * dt, 0)
+end)`, pruef: [['lauf', 'Der Rotor hat sich gedreht und ist an seinem Platz', '(function() local r = workspace.Rotor return (r.Position - Vector3.new(0, 6, -14)).Magnitude < 0.1 and math.abs(r.CFrame.LookVector.X) > 0.05 end)()'], ['code', 'Du rechnest mit dt', /\bdt\b[^\n]*\n?[\s\S]*\bdt\b|\*\s*\w*[dD](elta)?[tT]/]] },

  { id: 'l-katapult', st: 3, t: 'Katapult', s: 'ApplyImpulse', bilder: 120, teile: () => [T('Kugel', [0, 2, -10], [3, 3, 3], '#30343a', { form: 'kugel', anker: false, mat: 'Metal' }), T('Ziel', [0, 6, -70], [16, 12, 1], '#e2332a', { mat: 'SmoothPlastic' })], an: 'Kugel', name: 'Schuss', text: `Ein **Impuls** ist ein kurzer Stoß. Schwere Dinge brauchen mehr davon, deshalb multipliziert man mit der Masse:

\`\`\`lua
teil:ApplyImpulse(Vector3.new(0, 50, 0) * teil:GetMass())
\`\`\`

**Aufgabe:** Schieße die Kugel nach einer halben Sekunde so ab, dass sie weiter als z = -40 fliegt. Nach vorn ist minus Z.`, tipp: 'Zum Beispiel `Vector3.new(0, 50, -90) * kugel:GetMass()`.', code: `local kugel = script.Parent

task.wait(0.5)
+kugel:ApplyImpulse(Vector3.new(0, 50, -90) * kugel:GetMass())`, pruef: [['lauf', 'Die Kugel ist weit geflogen', 'workspace.Kugel.Position.Z < -40'], ['code', 'Du benutzt einen Impuls', /ApplyImpulse/]] },

  { id: 'l-trampolin', st: 3, t: 'Trampolin', s: 'Tempo direkt setzen', tasten: [[87, 20, 48]], bilder: 85, teile: () => [T('Trampolin', [0, .4, -9], [9, .8, 9], '#8e5bd0', { mat: 'Fabric' })], an: 'Trampolin', name: 'Trampolin', text: `\`AssemblyLinearVelocity\` ist das Tempo eines Körpers. Setzt du es, fliegt er sofort los. Bei Figuren nimmst du den \`HumanoidRootPart\`.

**Aufgabe:** Wer das Trampolin berührt, fliegt mit Tempo 120 nach oben.`, tipp: '`wurzel.AssemblyLinearVelocity = Vector3.new(0, 120, 0)`', code: `local trampolin = script.Parent

trampolin.Touched:Connect(function(treffer)
	local wurzel = treffer.Parent:FindFirstChild("HumanoidRootPart")
	if wurzel then
+		wurzel.AssemblyLinearVelocity = Vector3.new(0, 120, 0)
	end
end)`, pruef: [['lauf', 'Die Figur ist hoch in der Luft', 'game.Players:GetPlayers()[1].Character.HumanoidRootPart.Position.Y > 12']] },

  { id: 'l-motor', st: 3, t: 'Windrad mit Motor', s: 'HingeConstraint steuern', bilder: 150, teile: () => [T('Mast', [0, 8, -16], [2, 16, 2], '#d8dde4', { mat: 'Metal' }), T('Fluegel', [0, 15, -14.4], [18, 1.6, .5], '#f2f2f2', { anker: false, mat: 'SmoothPlastic' })], dinge: P => [ding('HingeConstraint', P('Mast'), { B: P('Fluegel'), ort: [0, 7, 1.4], achse: 'Z' })], an: 'Mast', name: 'Motor', text: `Zwischen Mast und Flügel sitzt schon ein **HingeConstraint**, also ein Scharnier. Es kann auch antreiben:

- \`ActuatorType = Enum.ActuatorType.Motor\` macht es zum Motor
- \`AngularVelocity\` ist das Drehtempo
- \`MotorMaxTorque\` ist die Kraft

**Aufgabe:** Mach das Scharnier zum Motor mit Tempo 3 und viel Kraft.`, tipp: 'Ohne Kraft dreht sich nichts. 1000000 reicht sicher.', code: `local gelenk = script.Parent:FindFirstChildWhichIsA("HingeConstraint", true)

+gelenk.ActuatorType = Enum.ActuatorType.Motor
+gelenk.AngularVelocity = 3
+gelenk.MotorMaxTorque = 1000000`, pruef: [['lauf', 'Der Flügel dreht sich', 'workspace.Fluegel.AssemblyAngularVelocity.Magnitude > 2'], ['lauf', 'Er hängt noch am Mast', '(workspace.Fluegel.Position - Vector3.new(0, 15, -14.4)).Magnitude < 1']] },

  { id: 'l-explosion', st: 3, t: 'Sprengung', s: 'Explosion auslösen', bilder: 150, teile: () => { const r = [T('Bombe', [0, 1.5, -18], [2.4, 2.4, 2.4], '#161616', { form: 'kugel', mat: 'Metal' })]; for (let y = 0; y < 4; y++) for (let x = -1; x < 2; x++) r.push(T('Kiste', [x * 3.1, 1.5 + y * 3.01, -23], [3, 3, 3], '#b07a45', { anker: false, mat: 'WoodPlanks' })); return r; }, an: 'Bombe', name: 'Bombe', text: `Eine **Explosion** ist ein Ding wie jedes andere: erschaffen, einstellen, in die Welt setzen.

- \`BlastRadius\` ist die Reichweite
- \`BlastPressure\` ist die Wucht
- \`Position\` ist die Mitte

**Aufgabe:** Nach 1 Sekunde explodiert die Bombe mit Radius 14 und verschwindet. Der Kistenturm soll umfallen.`, tipp: 'Merke dir die Position, bevor du die Bombe mit `Destroy()` entfernst.', code: `local bombe = script.Parent

task.wait(1)
+local e = Instance.new("Explosion")
+e.Position = bombe.Position
+e.BlastRadius = 14
+e.BlastPressure = 300000
+e.Parent = workspace
+bombe:Destroy()`, pruef: [['lauf', 'Die Bombe ist weg', 'workspace:FindFirstChild("Bombe") == nil'], ['lauf', 'Der Turm ist umgefallen', '(function() local n = 0 for _, t in workspace:GetChildren() do if t.Name == "Kiste" and (Vector3.new(t.Position.X, 0, t.Position.Z) - Vector3.new(math.clamp(t.Position.X, -3.2, 3.2), 0, -23)).Magnitude > 2 then n += 1 end end return n >= 4 end)()']] },

  { id: 'l-strahl', st: 3, t: 'Laser misst den Abstand', s: 'Raycast', teile: () => [T('Laser', [0, 4, -8], [1.5, 1.5, 3], '#30343a', { mat: 'Metal' }), T('Wand', [0, 6, -34], [20, 12, 2], '#b0482f', { mat: 'Brick' })], an: 'Laser', name: 'Laser', text: `Ein **Raycast** schießt einen unsichtbaren Strahl. Er hat einen Start und eine Richtung. Die Länge der Richtung ist die Reichweite.

\`\`\`lua
local treffer = workspace:Raycast(start, richtung * 100)
if treffer then
	print(treffer.Instance.Name, treffer.Distance)
end
\`\`\`

**Aufgabe:** Schieße aus dem Laser nach vorn (\`LookVector\`), 100 Studs weit. Gib den Namen des Teils aus und mach es grün.`, tipp: 'Der Start ist `laser.Position`, die Richtung `laser.CFrame.LookVector * 100`. Der Strahl trifft das Teil nicht, in dem er startet.', code: `local laser = script.Parent

+local treffer = workspace:Raycast(laser.Position, laser.CFrame.LookVector * 100)
+if treffer then
+	print(treffer.Instance.Name, treffer.Distance)
+	treffer.Instance.Color = Color3.fromRGB(0, 255, 0)
+end`, pruef: [['aus', '„Wand“ steht in der Ausgabe', /Wand/], ['lauf', 'Die Wand ist grün', 'workspace.Wand.Color == Color3.fromRGB(0, 255, 0)'], ['code', 'Du benutzt Raycast', /:\s*Raycast\s*\(/]] },

  { id: 'l-tunnel', st: 3, t: 'Tunnel durch den Fels', s: 'SubtractAsync', bilder: 60, foto: { von: [.3, .3, 1], nah: .72 }, teile: () => [T('Fels', [0, 7, -22], [30, 14, 10], '#8a8781', { mat: 'Slate' }), T('Schatz', [0, 2, -40], [4, 4, 4], '#ffd43b', { mat: 'Neon' })], an: 'Fels', name: 'Bohren', text: `Mit \`SubtractAsync\` schneidest du per Code ein Teil aus einem anderen heraus. Du bekommst ein neues Teil zurück. Das alte musst du selbst löschen.

\`\`\`lua
local neu = kiste:SubtractAsync({kugel})
neu.Parent = workspace
kiste:Destroy()
\`\`\`

In den geschweiften Klammern steht eine Liste, es dürfen auch mehrere Teile sein.

**Aufgabe:** Bohre einen Tunnel mitten durch den Fels, damit man zum Schatz laufen kann. Der Bohrer ist schon fertig. Nenne das neue Teil \`Tunnel\` und lösche den alten Fels.`, tipp: 'Der Fels ruft SubtractAsync auf, der Bohrer steht in der Liste: `fels:SubtractAsync({bohrer})`.', code: `local fels = script.Parent

local bohrer = Instance.new("Part")
bohrer.Shape = Enum.PartType.Cylinder
bohrer.Size = Vector3.new(20, 9, 9)
bohrer.CFrame = CFrame.new(0, 3, -22) * CFrame.Angles(0, math.rad(90), 0)

+local tunnel = fels:SubtractAsync({bohrer})
+tunnel.Name = "Tunnel"
+tunnel.Parent = workspace
+fels:Destroy()
-- Bohre hier den Tunnel`, pruef: [['lauf', 'Es gibt ein Teil mit dem Namen „Tunnel“', 'workspace:FindFirstChild("Tunnel") ~= nil and workspace.Tunnel:IsA("BasePart")'], ['lauf', 'Durch die Mitte ist der Weg frei', 'workspace:FindFirstChild("Tunnel") ~= nil and workspace:Raycast(Vector3.new(0, 3, -10), Vector3.new(0, 0, -24)) == nil'], ['lauf', 'Der alte Fels ist weg', 'workspace:FindFirstChild("Fels") == nil'], ['code', 'Du hast SubtractAsync benutzt', /:\s*SubtractAsync\s*\(/]] },

  { id: 'l-band', st: 3, t: 'Förderband', s: 'Bewegte Oberfläche', bilder: 200, teile: () => [T('Band', [0, 1, -14], [30, 2, 6], '#30343a', { mat: 'DiamondPlate' }), T('Kiste', [-12, 4, -14], [3, 3, 3], '#b07a45', { anker: false, mat: 'WoodPlanks' })], an: 'Band', name: 'Band', text: `Ein verankertes Teil bewegt sich nicht. Gibst du ihm trotzdem ein Tempo, schiebt seine Oberfläche alles, was darauf liegt.

**Aufgabe:** Lass das Band mit Tempo 10 nach rechts (plus X) laufen, sodass die Kiste mitfährt.`, tipp: '`band.AssemblyLinearVelocity = Vector3.new(10, 0, 0)`', code: `local band = script.Parent

+band.AssemblyLinearVelocity = Vector3.new(10, 0, 0)`, pruef: [['lauf', 'Die Kiste ist nach rechts gefahren', 'workspace.Kiste.Position.X > 0'], ['lauf', 'Das Band ist noch am Platz', 'math.abs(workspace.Band.Position.X) < 0.1']] },

  // Anzeigen und Daten -----------------------------------------------------------------------------------------------
  { id: 'l-knopf', st: 4, t: 'Klickzähler', s: 'GUI-Knopf mit LocalScript', gui: () => { const a = guiteil('TextLabel', { name: 'Anzeige', x: .35, y: .1, w: .3, h: .12, Text: '0', gr: 34 }), b = guiteil('TextButton', { name: 'Knopf', x: .35, y: .4, w: .3, h: .2, Text: 'Klick mich' }); return [a, b]; }, klicks: [[480, 270, 50, 1, 0, '=Knopf'], [480, 270, 70, 1, 0, '=Knopf'], [480, 270, 90, 1, 0, '=Knopf']], an: '@Gui', art: 'lokal', name: 'Zaehler', text: `Was auf dem Bildschirm passiert, gehört in ein **LocalScript**. Es läuft nur auf dem Gerät des Spielers. Die Elemente findest du im \`PlayerGui\`.

\`\`\`lua
knopf.Activated:Connect(function()
	print("gedrückt")
end)
\`\`\`

**Aufgabe:** Jeder Klick auf den Knopf erhöht die Zahl in der Anzeige um 1.`, tipp: 'Text und Zahl sind verschieden. Zähle in einer Variable und schreibe `anzeige.Text = tostring(zahl)`.', code: `local gui = game:GetService("Players").LocalPlayer:WaitForChild("PlayerGui")
local knopf = gui:FindFirstChild("Knopf", true)
local anzeige = gui:FindFirstChild("Anzeige", true)
local zahl = 0

+knopf.Activated:Connect(function()
+	zahl += 1
+	anzeige.Text = tostring(zahl)
+end)`, pruef: [['lauf', 'Nach 3 Klicks steht dort 3', 'game.Players.LocalPlayer.PlayerGui:FindFirstChild("Anzeige", true).Text == "3"']] },

  { id: 'l-leben', st: 4, t: 'Lebensbalken', s: 'Anzeige folgt dem Leben', gui: () => { return [guiteil('Frame', { name: 'Rahmen', x: .3, y: .06, w: .4, h: .06, farbe: '#30343a' }), guiteil('Frame', { name: 'Balken', x: .3, y: .06, w: .4, h: .06, farbe: '#43a047' })]; }, name: 'Lebensbalken', an: '@Gui', art: 'lokal', mehr: [['@SSS', 'Schaden', `task.wait(1)
for _, spieler in game:GetService("Players"):GetPlayers() do
	spieler.Character.Humanoid.Health = 40
end`]], text: `\`HealthChanged\` meldet jede Änderung des Lebens und gibt dir den neuen Wert.

\`\`\`lua
humanoid.HealthChanged:Connect(function(leben)
	print(leben)
end)
\`\`\`

**Aufgabe:** Der grüne Balken zeigt, wie viel Leben übrig ist. Voll ist er \`0.4\` breit und \`0.06\` hoch. Mit halbem Leben ist er halb so breit. Das Skript „Schaden“ setzt dein Leben nach einer Sekunde auf 40.`, tipp: '`balken.Size = UDim2.fromScale(0.4 * leben / humanoid.MaxHealth, 0.06)`', code: `local spieler = game:GetService("Players").LocalPlayer
local balken = spieler:WaitForChild("PlayerGui"):FindFirstChild("Balken", true)
local figur = spieler.Character or spieler.CharacterAdded:Wait()
local humanoid = figur:WaitForChild("Humanoid")

+humanoid.HealthChanged:Connect(function(leben)
+	balken.Size = UDim2.fromScale(0.4 * leben / humanoid.MaxHealth, 0.06)
+end)`, pruef: [['lauf', 'Bei 40 Leben ist der Balken etwa 0.16 breit', '(function() local b = game.Players.LocalPlayer.PlayerGui:FindFirstChild("Balken", true).Size.X.Scale return b > 0.15 and b < 0.19 end)()']] },

  { id: 'l-remote', st: 4, t: 'Knopf ruft den Server', s: 'RemoteEvent', gui: () => [guiteil('TextButton', { name: 'Bauen', x: .35, y: .75, w: .3, h: .14, Text: 'Ball bestellen' })], klicks: [[480, 440, 60, 1, 0, '=Bauen']], bilder: 120, name: 'Server', extra: P => { P.dinge.push(ding('RemoteEvent', '@RS', {}, 'Bestellung')); }, mehr: [['@Gui', 'Knopf', `local ruf = game:GetService("ReplicatedStorage"):WaitForChild("Bestellung")
local knopf = game:GetService("Players").LocalPlayer:WaitForChild("PlayerGui"):FindFirstChild("Bauen", true)

knopf.Activated:Connect(function()
	-- Sag hier dem Server Bescheid
end)`, 'lokal']], text: `Nur der **Server** darf die Welt für alle verändern. Der Spieler schickt ihm eine Nachricht über ein **RemoteEvent**.

- Spieler: \`ruf:FireServer(...)\`
- Server: \`ruf.OnServerEvent:Connect(function(spieler, ...) end)\`

**Aufgabe:** Im LocalScript „Knopf“ schickst du die Nachricht. Im Skript „Server“ baust du daraufhin einen \`Ball\` in der Welt.`, tipp: 'Es sind zwei Skripte. Der Server bekommt immer zuerst den Spieler, danach deine Werte.', code: `local ruf = game:GetService("ReplicatedStorage"):WaitForChild("Bestellung")

+ruf.OnServerEvent:Connect(function(spieler)
+	local ball = Instance.new("Part")
+	ball.Name = "Ball"
+	ball.Shape = Enum.PartType.Ball
+	ball.Size = Vector3.new(4, 4, 4)
+	ball.Color = Color3.fromRGB(245, 124, 31)
+	ball.Position = Vector3.new(0, 12, -12)
+	ball.Parent = workspace
+end)`, loesmehr: { Knopf: `local ruf = game:GetService("ReplicatedStorage"):WaitForChild("Bestellung")
local knopf = game:GetService("Players").LocalPlayer:WaitForChild("PlayerGui"):FindFirstChild("Bauen", true)

knopf.Activated:Connect(function()
	ruf:FireServer()
end)` }, pruef: [['lauf', 'Nach dem Klick gibt es einen „Ball“', 'workspace:FindFirstChild("Ball") ~= nil'], ['code', 'Der Spieler ruft den Server', /:\s*FireServer\s*\(/], ['code', 'Der Server hört zu', /OnServerEvent/]] },

  { id: 'l-speichern', bild: false, st: 4, t: 'Punkte speichern', s: 'DataStore und pcall', name: 'Speichern', text: `Ein **DataStore** merkt sich Werte, auch wenn das Spiel endet. Weil dabei das Internet beteiligt ist, kann es schiefgehen. \`pcall\` fängt Fehler ab.

\`\`\`lua
local ok, wert = pcall(function()
	return speicher:GetAsync("schluessel")
end)
\`\`\`

**Aufgabe:** Lies den alten Rekord. Gibt es keinen, ist er 0. Speichere dann den Rekord plus 1 und gib \`Rekord: \` und die neue Zahl aus.`, tipp: '`local alt = (ok and wert) or 0`. In der Prüfung ist der Speicher leer, es muss also 1 herauskommen.', code: `local speicher = game:GetService("DataStoreService"):GetDataStore("Rekorde")

+local ok, wert = pcall(function()
+	return speicher:GetAsync("rekord")
+end)
+local neu = ((ok and wert) or 0) + 1
+
+pcall(function()
+	speicher:SetAsync("rekord", neu)
+end)
+print("Rekord: " .. neu)`, pruef: [['aus', 'Ausgegeben wird „Rekord: “ und eine Zahl', /Rekord: ?\d+/], ['lauf', 'Der Wert ist gespeichert', 'game:GetService("DataStoreService"):GetDataStore("Rekorde"):GetAsync("rekord") == 1'], ['code', 'Du fängst Fehler mit pcall ab', /\bpcall\b/]] },

  // Profi ------------------------------------------------------------------------------------------------------------
  { id: 'l-modul', st: 5, t: 'Werte in einem Modul', s: 'ModuleScript und require', name: 'Start', teile: () => [T('Block', [0, 3, -14], [6, 6, 6])], mehr: [['@RS', 'Einstellungen', `-- Dieses Modul liefert eine Tabelle zurück
return {
	Farbe = Color3.fromRGB(142, 91, 208),
	Groesse = 9,
}`, 'modul']], text: `Ein **ModuleScript** läuft nicht von allein. Andere Skripte laden es mit \`require\` und bekommen, was es zurückgibt. So stehen alle Einstellungen an einem Ort.

\`\`\`lua
local Werte = require(game.ReplicatedStorage.Einstellungen)
print(Werte.Groesse)
\`\`\`

**Aufgabe:** Lade das Modul „Einstellungen“ und gib dem Block seine Farbe und Größe daraus.`, tipp: 'Die Größe gilt für alle drei Seiten: `Vector3.new(g, g, g)` oder `Vector3.one * g`.', code: `local ReplicatedStorage = game:GetService("ReplicatedStorage")
local block = workspace.Block

+local Werte = require(ReplicatedStorage:WaitForChild("Einstellungen"))
+block.Color = Werte.Farbe
+block.Size = Vector3.one * Werte.Groesse`, pruef: [['lauf', 'Der Block hat die Farbe aus dem Modul', 'workspace.Block.Color == Color3.fromRGB(142, 91, 208)'], ['lauf', 'Er ist 9 groß', 'workspace.Block.Size == Vector3.new(9, 9, 9)'], ['code', 'Du benutzt require', /\brequire\s*\(/]] },

  { id: 'l-klasse', st: 5, t: 'Eigene Klasse', s: 'Objekte mit setmetatable', name: 'Lampen', bilder: 100, text: `Mit einer **Klasse** baust du viele gleiche Dinge, die eigene Werte und eigene Funktionen haben. In Luau macht man das mit einer Metatabelle:

\`\`\`lua
local Hund = {}
Hund.__index = Hund
function Hund.neu(name)
	return setmetatable({ name = name }, Hund)
end
\`\`\`

**Aufgabe:** Schreibe die Methode \`Lampe:schalte(an)\`. Ist \`an\` wahr, wird das Teil zu Neon und gelb. Sonst wird es grau und Plastik. Schalte danach Lampe 1 und 3 an.`, tipp: 'Mit Doppelpunkt gibt es innen `self`: `self.teil.Material = ...`', code: `local Lampe = {}
Lampe.__index = Lampe

function Lampe.neu(nr)
	local teil = Instance.new("Part")
	teil.Name = "Lampe" .. nr
	teil.Shape = Enum.PartType.Ball
	teil.Size = Vector3.new(4, 4, 4)
	teil.Position = Vector3.new(-16 + nr * 8, 4, -16)
	teil.Anchored = true
	teil.Color = Color3.fromRGB(120, 120, 120)
	teil.Parent = workspace
	return setmetatable({ teil = teil }, Lampe)
end

+function Lampe:schalte(an)
+	self.teil.Material = if an then Enum.Material.Neon else Enum.Material.Plastic
+	self.teil.Color = if an then Color3.fromRGB(255, 220, 80) else Color3.fromRGB(120, 120, 120)
+end
+
local lampen = {}
for i = 1, 3 do
	lampen[i] = Lampe.neu(i)
end
+
+lampen[1]:schalte(true)
+lampen[2]:schalte(false)
+lampen[3]:schalte(true)`, pruef: [['lauf', 'Lampe 1 und 3 leuchten', 'workspace.Lampe1.Material == Enum.Material.Neon and workspace.Lampe3.Material == Enum.Material.Neon'], ['lauf', 'Lampe 2 ist aus', 'workspace.Lampe2.Material == Enum.Material.Plastic'], ['code', 'Es gibt die Methode „schalte“', /function\s+Lampe\s*[:.]\s*schalte/]] },

  { id: 'l-gegner', st: 5, t: 'Gegner verfolgt dich', s: 'MoveTo und Abstand', bilder: 210, teile: () => [T('Jaeger', [0, 3, -34], [4, 5, 2], '#7a2a2a', { form: 'figur', anker: false })], name: 'Jaeger', text: `Ein Gegner braucht drei Schritte, immer wieder: **suchen, Abstand messen, hinlaufen**.

\`\`\`lua
local abstand = (a.Position - b.Position).Magnitude
humanoid:MoveTo(ziel.Position)
\`\`\`

**Aufgabe:** Ist der Spieler näher als 60 Studs, läuft der Jäger zu ihm. Prüfe das alle 0,2 Sekunden.`, tipp: 'In die Schleife: Figur holen, prüfen, ob es sie gibt, Abstand messen, `MoveTo`.', code: `local jaeger = workspace:WaitForChild("Jaeger")
local humanoid = jaeger:WaitForChild("Humanoid")
local wurzel = jaeger:WaitForChild("HumanoidRootPart")

while task.wait(0.2) do
	for _, spieler in game:GetService("Players"):GetPlayers() do
		local ziel = spieler.Character and spieler.Character:FindFirstChild("HumanoidRootPart")
+		if ziel and (ziel.Position - wurzel.Position).Magnitude < 60 then
+			humanoid:MoveTo(ziel.Position)
+		end
	end
end`, pruef: [['lauf', 'Der Jäger ist bei dir angekommen', '(workspace.Jaeger.HumanoidRootPart.Position - game.Players:GetPlayers()[1].Character.HumanoidRootPart.Position).Magnitude < 8'], ['code', 'Du misst den Abstand', /\.Magnitude/]] },

  { id: 'l-weg', st: 5, t: 'Weg um die Mauer', s: 'PathfindingService', bilder: 420, teile: () => [T('Bote', [0, 3, -30], [4, 5, 2], '#2352e8', { form: 'figur', anker: false }), T('Mauer', [0, 5, -16], [30, 10, 2], '#8d9096', { mat: 'Brick' }), T('Flagge', [0, 4, -8], [2, 8, 2], '#ffd43b', { mat: 'Neon', fest: false })], name: 'Bote', text: `\`MoveTo\` läuft stur geradeaus und bleibt an Mauern hängen. Der **PathfindingService** findet einen Weg und gibt dir Punkte, die man nacheinander abläuft.

\`\`\`lua
local weg = PathfindingService:CreatePath()
weg:ComputeAsync(start, ziel)
for _, punkt in weg:GetWaypoints() do
	print(punkt.Position)
end
\`\`\`

**Aufgabe:** Der Bote läuft um die Mauer herum zur gelben Flagge.`, tipp: 'Warte nach jedem `MoveTo` auf `humanoid.MoveToFinished:Wait()`.', code: `local PathfindingService = game:GetService("PathfindingService")
local bote = workspace:WaitForChild("Bote")
local humanoid = bote:WaitForChild("Humanoid")
local ziel = workspace.Flagge.Position

task.wait(0.5)
-humanoid:MoveTo(ziel)
+local weg = PathfindingService:CreatePath()
+weg:ComputeAsync(bote.HumanoidRootPart.Position, ziel)
+
+if weg.Status == Enum.PathStatus.Success then
+	for _, punkt in weg:GetWaypoints() do
+		humanoid:MoveTo(punkt.Position)
+		humanoid.MoveToFinished:Wait()
+	end
+end`, pruef: [['lauf', 'Der Bote steht bei der Flagge', '(function() local d = workspace.Bote.HumanoidRootPart.Position - workspace.Flagge.Position return Vector3.new(d.X, 0, d.Z).Magnitude < 5 end)()']] },

  { id: 'l-gelaende', st: 5, t: 'Hügel aus Rauschen', s: 'Terrain mit math.noise', bilder: 60, name: 'Huegel', text: `\`math.noise\` ist weicher Zufall: Nachbarn haben ähnliche Werte. Daraus entstehen Hügel statt Zacken. Das Ergebnis liegt ungefähr zwischen -1 und 1.

\`\`\`lua
local h = math.noise(x / 10, z / 10)
\`\`\`

**Aufgabe:** Fülle für jedes Feld eine Säule aus Gras. Die Höhe ist \`8 + math.noise(x / 6, z / 6) * 6\`.`, tipp: 'Ein Block braucht Mitte und Größe: Mitte in halber Höhe, `CFrame.new(x * 4, hoehe / 2, -20 - z * 4)`.', code: `local terrain = workspace.Terrain

for x = -10, 10 do
	for z = 0, 16 do
+		local hoehe = 8 + math.noise(x / 6, z / 6) * 6
+		local mitte = CFrame.new(x * 4, hoehe / 2, -20 - z * 4)
+		terrain:FillBlock(mitte, Vector3.new(4, hoehe, 4), Enum.Material.Grass)
	end
end`, pruef: [['lauf', 'Es gibt Gelände', 'workspace:Raycast(Vector3.new(0, 60, -50), Vector3.new(0, -59, 0)) ~= nil and workspace:Raycast(Vector3.new(0, 60, -50), Vector3.new(0, -59, 0)).Instance == workspace.Terrain'], ['lauf', 'Es ist hügelig, nicht flach', '(function() local a, b = 1e9, -1e9 for x = -8, 8, 2 do local t = workspace:Raycast(Vector3.new(x * 4, 60, -50), Vector3.new(0, -60, 0)) if t then a = math.min(a, t.Position.Y) b = math.max(b, t.Position.Y) end end return b - a > 2 end)()'], ['code', 'Du benutzt math.noise', /math\.noise/]] },

  { id: 'l-werkzeug', st: 5, t: 'Zauberstab', s: 'Tool und Activated', klicks: [[480, 270, 80]], tasten: [[49, 40, 46]], bilder: 130, name: 'Zauber', extra: P => { const g = gruppe('Zauberstab', { art: 'Tool', tip: 'Klicken' }); P.gruppen.push(g); P.teile.push(teil({ name: 'Handle', p: [0, 2, 0], g: [.3, 3.6, .3], anker: false, farbe: '#5b3d26', mat: 'Wood', gruppe: g.id })); }, an: '@g:Zauberstab', text: `Ein **Tool** liegt im Rucksack des Spielers. Er nimmt es mit der Taste 1 in die Hand. Beim Klicken kommt \`Activated\`.

\`\`\`lua
tool.Activated:Connect(function()
	local figur = tool.Parent -- in der Hand gehört es zur Figur
end)
\`\`\`

**Aufgabe:** Beim Klicken erscheint 6 Studs vor der Figur eine leuchtende Kugel mit dem Namen \`Zauber\`, die nach 5 Sekunden verschwindet.`, tipp: 'Vor der Figur heißt: `wurzel.Position + wurzel.CFrame.LookVector * 6`. Zum Aufräumen hilft `Debris:AddItem(kugel, 5)`.', code: `local Debris = game:GetService("Debris")
local tool = script.Parent

tool.Activated:Connect(function()
	local wurzel = tool.Parent:FindFirstChild("HumanoidRootPart")
	if not wurzel then return end
+	local kugel = Instance.new("Part")
+	kugel.Name = "Zauber"
+	kugel.Shape = Enum.PartType.Ball
+	kugel.Size = Vector3.new(2, 2, 2)
+	kugel.Material = Enum.Material.Neon
+	kugel.Color = Color3.fromRGB(180, 90, 255)
+	kugel.Anchored = true
+	kugel.CanCollide = false
+	kugel.Position = wurzel.Position + wurzel.CFrame.LookVector * 6
+	kugel.Parent = workspace
+	Debris:AddItem(kugel, 5)
end)`, pruef: [['lauf', 'Nach dem Klick gibt es „Zauber“', 'workspace:FindFirstChild("Zauber") ~= nil'], ['lauf', 'Er schwebt vor der Figur', '(function() local f = game.Players:GetPlayers()[1].Character.HumanoidRootPart return ((f.Position + f.CFrame.LookVector * 6) - workspace.Zauber.Position).Magnitude < 2.5 end)()']] },

  { id: 'l-kamera', st: 5, t: 'Kamerafahrt', s: 'Eigene Kamera', an: '@Spieler', art: 'lokal', name: 'Kamera', bilder: 200, teile: () => [T('Statue', [0, 8, -30], [6, 16, 6], '#d8d2c4', { mat: 'Marble' })], text: `Setzt du \`CameraType\` auf \`Scriptable\`, steuerst du die Kamera selbst. Das geht nur im LocalScript.

\`\`\`lua
kamera.CFrame = CFrame.lookAt(vonWo, wohin)
\`\`\`

**Aufgabe:** Die Kamera kreist um die Statue: Abstand 30, Höhe 20, Blick zur Statue. Der Winkel wächst mit \`os.clock()\`.`, tipp: 'Einen Kreis bekommst du mit `math.cos(w) * 30` für X und `math.sin(w) * 30` für Z.', code: `local RunService = game:GetService("RunService")
local kamera = workspace.CurrentCamera
local statue = workspace:WaitForChild("Statue")

+kamera.CameraType = Enum.CameraType.Scriptable
+
+RunService.RenderStepped:Connect(function()
+	local w = os.clock() * 0.5
+	local ort = statue.Position + Vector3.new(math.cos(w) * 30, 12, math.sin(w) * 30)
+	kamera.CFrame = CFrame.lookAt(ort, statue.Position)
+end)`, pruef: [['lauf', 'Die Kamera gehorcht dir', 'workspace.CurrentCamera.CameraType == Enum.CameraType.Scriptable'], ['lauf', 'Sie ist ungefähr 30 Studs entfernt', '(function() local d = workspace.CurrentCamera.CFrame.Position - workspace.Statue.Position local a = Vector3.new(d.X, 0, d.Z).Magnitude return a > 27 and a < 33 end)()'], ['lauf', 'Sie schaut zur Statue', '(function() local k = workspace.CurrentCamera.CFrame return k.LookVector:Dot((workspace.Statue.Position - k.Position).Unit) > 0.97 end)()']] },

  { id: 'l-runden', bild: false, st: 5, t: 'Rundensystem', s: 'Pause, Runde, von vorn', bilder: 330, name: 'Runden', text: `Viele Spiele laufen in Runden: warten, spielen, wieder warten. Ein \`StringValue\` in ReplicatedStorage sagt allen, was gerade los ist.

**Aufgabe:** Immer im Wechsel: 2 Sekunden lang steht im Wert \`Status\` der Text \`Pause\`, dann 3 Sekunden lang \`Runde läuft\`. Zähle die Runden im Attribut \`Runde\` mit. In der ersten Runde ist es 1.`, tipp: 'Eine `while true do`-Schleife mit zwei Teilen. Vor der Runde: `runde += 1`.', code: `local ReplicatedStorage = game:GetService("ReplicatedStorage")
local status = Instance.new("StringValue")
status.Name = "Status"
status.Parent = ReplicatedStorage
local runde = 0

+while true do
+	status.Value = "Pause"
+	task.wait(2)
+	runde += 1
+	status:SetAttribute("Runde", runde)
+	status.Value = "Runde läuft"
+	print("Runde", runde)
+	task.wait(3)
+end`, pruef: [['lauf', 'Nach 5 Sekunden war Runde 1', 'game.ReplicatedStorage.Status:GetAttribute("Runde") == 1'], ['lauf', 'Danach ist wieder Pause', 'game.ReplicatedStorage.Status.Value == "Pause"']] },
];
