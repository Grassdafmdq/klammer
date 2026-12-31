// Skripte der Vorlage „Haus im Nebel“, einmal in Luau und einmal in C++. Beide Fassungen erzählen dieselbe Geschichte.
import { neueId } from './welt2.js';
import { klassen } from './demo-horror-cpp.js';
const S = (an, name, code, art = 'script') => ({ id: neueId('s'), an, art, name, code: code.trim() + '\n' });

/** Diese Vorlage kommt mit diesen Skripten. P: Projekt, W: Werkstatt mit den Modellen */
export function skripte(P, W) {
  P.lua = [
    S('@SSS', 'Geschichte', GESCHICHTE), S('@SSS', 'Regie', REGIE, 'modul'), S('@SSS', 'Gestalt', GESTALT, 'modul'), S('@SSS', 'Tueren', TUEREN), S('@SSS', 'Lampen', LAMPEN), S('@SSS', 'Pendeln', PENDELN),
    S('@Spieler', 'Gehen', GEHEN, 'lokal'), S('@Spieler', 'Taschenlampe', TASCHENLAMPE, 'lokal'), S('@Spieler', 'Stimmung', STIMMUNG, 'lokal'), S('@Spieler', 'Anzeige', ANZEIGE, 'lokal'), S('@Spieler', 'Autofahrt', AUTOFAHRT, 'lokal'),
  ];
  const h = W.fertig.SM_Handlampe.c, c = v => String(Math.round(v * 25 * 10) / 10);
  P.cpp = klassen(`FVector(${c(.8 + h[2])}.f, ${c(-h[0])}.f, ${c(-h[1])}.f)`.replace(/(\.\d+)\.f/g, '$1f')); P.modus = 'AGeschichte'; P.pawn = 'ABesucher'; P.hud = 'AAnzeige';
}

const GESCHICHTE = String.raw`
-- Geschichte: Was passiert wann? Lies von oben nach unten, so läuft das Spiel ab.
-- Die Helfer Regie und Gestalt sind Module, sie liegen gleich daneben.
local CollectionService = game:GetService("CollectionService")
local Players = game:GetService("Players")
local RunService = game:GetService("RunService")
local Regie = require(script.Parent.Regie)
local Gestalt = require(script.Parent.Gestalt)

local anfang = os.clock()
local auto = CollectionService:GetTagged("Auto")[1]
local hat = {} -- was du schon gefunden hast
local war = {} -- was schon passiert ist

-- true beim ersten Mal, danach false
local function einmal(was: string): boolean
	if war[was] then
		return false
	end
	war[was] = true
	return true
end

local function finde(name: string): BasePart
	return workspace:FindFirstChild(name, true)
end

-- Der Fernseher rauscht, solange er an ist
local fernseher = CollectionService:GetTagged("Fernseher")[1]
local rauschen = Regie.ton("rauschen", fernseher, 0.22, true)

local function fernsehen(an: boolean, laut: number?)
	fernseher.Transparency = if an then 0 else 1
	fernseher.Licht.Enabled = an
	if an then
		rauschen.Volume = laut or 0.22
		rauschen:Play()
	else
		rauschen:Stop()
	end
end

-- Die Spieluhr im Kinderzimmer spielt erst, wenn du die Treppe hochgehst
local spieluhr = Regie.ton("spieluhr", CollectionService:GetTagged("Spieluhr")[1], 0.9, true)
spieluhr:Stop()

-- Sachen, die du aufheben kannst. Der Name steht im Attribut "Fund" am Teil
local fund = {}

function fund.Taschenlampe(teil: BasePart)
	teil:Destroy()
	workspace:SetAttribute("HatLampe", true)
	Regie.auftrag("Such im Haus nach Hilfe")
end

function fund.Brief(teil: BasePart)
	workspace:SetAttribute("Brief", true)
	if einmal("Brief") and not hat.Schluessel then
		Regie.auftrag("Hol den Schlüssel aus dem Kinderzimmer")
	end
	-- Mit E geht der Brief auch wieder zu. So lange darf der Hinweis nicht reagieren
	teil.ProximityPrompt.Enabled = false
	workspace:GetAttributeChangedSignal("Brief"):Wait()
	task.wait(0.5)
	teil.ProximityPrompt.Enabled = true
end

function fund.Schluessel(teil: BasePart)
	teil:Destroy()
	hat.Schluessel = true
	workspace:SetAttribute("HatSchluessel", true)
	-- Mit einem Schlag ist alles dunkel und still
	spieluhr:Stop()
	fernsehen(false)
	Regie.licht("Kinderlicht", false)
	Regie.licht("Hauslicht", false)
	Regie.sage("Auf dem Anhänger steht: Schuppen.")
	Regie.auftrag("Geh zum Schuppen hinter dem Haus")
	task.wait(4)
	local zimmer = finde("Verschlossenes Zimmer")
	Regie.ton("klopfen", zimmer, 1.4)
	task.wait(3)
	Regie.sage("Im Zimmer nebenan ist jemand.")
	task.wait(3)
	Regie.ton("fluestern", zimmer, 1)
	finde("Haustür"):SetAttribute("Auf", false)
	Regie.ton("schlag", finde("Haustür"), 1.2)
end

local jagen -- steht weiter unten

function fund.Kanister(teil: BasePart, figur: Model)
	teil:Destroy()
	hat.Kanister = true
	auto.ProximityPrompt.ActionText = "Tanken und losfahren"
	auto.ProximityPrompt.HoldDuration = 1.5
	Regie.auftrag("Lauf zum Auto!")
	Regie.blitz(120)
	-- Sie steht vor dem Schuppen und wartet
	Gestalt.zeige(Vector3.new(-30, 3, -36), figur)
	Regie.ton("schreck", Gestalt.teil, 0.8)
	task.wait(2.5)
	Gestalt.weg()
	task.wait(5)
	jagen(figur)
end

-- Orte: Gehst du durch ein unsichtbares Teil mit dem Tag "Ausloeser", läuft hier die passende Funktion
local ort = {}

function ort.Wald()
	if not workspace:GetAttribute("HatLampe") then
		Regie.sage("Ohne Licht sehe ich nichts. Auf der Motorhaube liegt die Taschenlampe.")
	elseif einmal("Wald") then
		for _ = 1, 4 do
			Regie.licht("Scheinwerfer", false)
			task.wait(0.07)
			Regie.licht("Scheinwerfer", true)
			task.wait(0.13)
		end
		Regie.licht("Scheinwerfer", false)
		Regie.sage("Wer hat das Licht am Auto ausgemacht?")
	end
end

function ort.Tor()
	if einmal("Tor") then
		Regie.licht("Kinderlicht", false)
		Regie.ton("fluestern", finde("Kinderbett"), 1.5)
		Regie.sage("Oben im Haus war gerade noch Licht.")
	end
end

function ort.Haus()
	if einmal("Haus") then
		Regie.sage("Hallo? Ist hier jemand?")
		Regie.auftrag("Sieh dich im Haus um")
	end
end

function ort.Wohnzimmer()
	if not war.Brief and einmal("Wohnzimmer") then
		Regie.sage("Auf dem Tisch liegt ein Brief.")
	end
end

function ort.Treppe()
	if hat.Schluessel then
		-- Der Fernseher geht von selbst wieder an, viel zu laut
		if einmal("Fernseher") then
			fernsehen(true, 1.5)
		end
	elseif einmal("Spieluhr") then
		spieluhr:Play()
		Regie.licht("Kinderlicht", true)
	end
end

function ort.Flurende()
	if not hat.Schluessel and einmal("Flurende") then
		Regie.ton("atem", finde("Verschlossenes Zimmer"), 1)
	end
end

ort["Flur oben"] = function(figur: Model)
	if hat.Schluessel and einmal("Begegnung") then
		Gestalt.zeige(Vector3.new(1.6, 16, -17.6), figur)
		Regie.blitz(60)
		Regie.ton("schreck", Gestalt.teil, 0.6)
		task.wait(1.3)
		Gestalt.weg()
	end
end

function ort.Garten()
	if hat.Schluessel and einmal("Garten") then
		Regie.ton("fluestern", finde("Brunnen"), 1.4)
		Regie.sage("Die Schaukel bewegt sich. Es ist doch gar kein Wind.")
	end
end

-- Der Rückweg: Sie folgt dir, solange du nicht hinsiehst
function jagen(figur: Model)
	Gestalt.zeige(figur.HumanoidRootPart.Position - figur.HumanoidRootPart.CFrame.LookVector * 48, figur)
	Gestalt.verfolge(figur, 13, function()
		Regie.ton("schreck", figur.Head, 1)
		Regie.blende(1, 0.12)
		figur:PivotTo(CFrame.new(-32, 4, -34) * CFrame.Angles(0, math.pi, 0))
		Regie.sage("Sieh sie an, dann bleibt sie stehen.")
		task.wait(1.2)
		Regie.blende(0, 1.5)
		task.wait(5)
		if hat.Kanister then
			jagen(figur)
		end
	end)
end

-- Das Ende: tanken, einsteigen, weg hier
local function losfahren(figur: Model)
	hat.Kanister = false
	Gestalt.weg()
	Regie.auftrag("")
	figur.HumanoidRootPart.Anchored = true
	Regie.blende(1, 0.5)
	workspace:SetAttribute("Fahrt", true) -- die Kamera steigt ein
	Regie.blende(0, 0.6)
	Regie.ton("anlasser", auto, 1)
	task.wait(1.9)

	-- Licht an, und da steht sie
	Gestalt.zeige(auto.Position + auto.CFrame.LookVector * 34, figur)
	Regie.licht("Scheinwerfer", true)
	Regie.ton("schreck", Gestalt.teil, 0.7)
	local motor = Regie.ton("motor", auto, 0.7, true)

	-- Rückwärts weg. Lampen und Auto bewegen sich zusammen
	local teile = { [auto] = CFrame.identity }
	for _, lampe in CollectionService:GetTagged("Scheinwerfer") do
		teile[lampe] = auto.CFrame:ToObjectSpace(lampe.CFrame)
	end
	local zeit, tempo, start = 0, 0, auto.CFrame
	local strecke = 0
	while zeit < 5 do
		local dt = RunService.Heartbeat:Wait()
		zeit += dt
		if zeit > 0.7 then
			tempo = math.min(tempo + 9 * dt, 24)
		end
		strecke += tempo * dt
		motor.PlaybackSpeed = 0.9 + tempo / 30
		for teil, versatz in teile do
			teil.CFrame = start * CFrame.new(0, 0, strecke) * versatz
		end
		if zeit > 3.6 and einmal("Dunkel") then
			Regie.licht("Scheinwerfer", false)
			Gestalt.weg()
		end
		if zeit > 4.2 and einmal("Nah") then
			Gestalt.zeige(auto.Position + auto.CFrame.LookVector * 13, figur)
			Regie.licht("Scheinwerfer", true)
			Regie.ton("schreck", figur.Head, 1)
		end
	end
	motor:Stop()
	local sekunden = math.floor(os.clock() - anfang)
	workspace:SetAttribute("Ende", string.format("%d:%02d", sekunden // 60, sekunden % 60))
	Regie.blende(1, 0.1)
end

for _, teil in CollectionService:GetTagged("Ausloeser") do
	local name = teil:GetAttribute("Name")
	teil.Touched:Connect(function(anderes)
		local spieler = Players:GetPlayerFromCharacter(anderes.Parent)
		if spieler and ort[name] then
			ort[name](spieler.Character)
		end
	end)
end

-- Los geht's. Hinweise mit der Taste E gibt es erst, wenn der Titel weg ist
Regie.auftrag("Nimm die Taschenlampe von der Motorhaube")
task.wait(4)

local function hinweis(teil: BasePart, text: string, weite: number): ProximityPrompt
	local prompt = Instance.new("ProximityPrompt")
	prompt.ActionText = text
	prompt.MaxActivationDistance = weite
	prompt.RequiresLineOfSight = false
	prompt.Parent = teil
	return prompt
end

for _, teil in CollectionService:GetTagged("Fund") do
	local name = teil:GetAttribute("Fund")
	local prompt = hinweis(teil, teil:GetAttribute("Text"), 9)
	prompt.Triggered:Connect(function(spieler)
		Regie.ton(if name == "Brief" then "papier" else "klick", spieler.Character.Head, 0.7)
		fund[name](teil, spieler.Character)
	end)
end

hinweis(auto, "Einsteigen", 13).Triggered:Connect(function(spieler)
	if hat.Kanister then
		auto.ProximityPrompt.Enabled = false
		losfahren(spieler.Character)
	else
		Regie.sage("Ohne Benzin geht nichts.")
	end
end)

task.wait(2)
Regie.sage("Der Tank ist leer. Weit und breit nur dieses Haus.")
`;

const REGIE = String.raw`
-- Regie: kleine Helfer für die Geschichte. Andere Skripte holen sie sich mit require.
-- Text, Auftrag und Schwarzbild stehen als Werte am Workspace. Das LocalScript "Anzeige" zeigt sie an.
local CollectionService = game:GetService("CollectionService")
local Debris = game:GetService("Debris")
local Lighting = game:GetService("Lighting")

local Regie = {}

-- ein Satz unten auf dem Bildschirm. Erst leeren, sonst kommt derselbe Satz kein zweites Mal
function Regie.sage(text: string)
	workspace:SetAttribute("Text", "")
	workspace:SetAttribute("Text", text)
end

-- Was ist zu tun? Steht oben links
function Regie.auftrag(text: string)
	workspace:SetAttribute("Auftrag", text)
end

-- Bildschirm: 1 ist schwarz, 0 ist frei. Wartet, bis es so weit ist
function Regie.blende(wert: number, dauer: number)
	workspace:SetAttribute("BlendeDauer", dauer)
	workspace:SetAttribute("Blende", wert)
	task.wait(dauer)
end

-- ein Ton an einem Ort in der Welt. Ohne Schleife räumt er sich selbst weg
function Regie.ton(name: string, ort: Instance, laut: number?, schleife: boolean?): Sound
	local ton = Instance.new("Sound")
	ton.SoundId = "klang://" .. name
	ton.Volume = laut or 0.6
	ton.Looped = schleife or false
	ton.RollOffMinDistance = 8
	ton.Parent = ort
	ton:Play()
	if not schleife then
		Debris:AddItem(ton, 12)
	end
	return ton
end

-- alles mit diesem Tag an- oder ausschalten: Lichter, Flammen und leuchtende Birnen
function Regie.licht(tag: string, an: boolean)
	for _, teil in CollectionService:GetTagged(tag) do
		for _, ding in teil:GetChildren() do
			if ding:IsA("Light") or ding:IsA("Fire") then
				ding.Enabled = an
			end
		end
		if teil.Material == Enum.Material.Neon then
			teil.Transparency = if an then 0 else 1
		end
	end
end

-- ein Blitz in der Nähe. "Weather" gibt es nur in Klammer, im echten Roblox passiert hier nichts
function Regie.blitz(weit: number)
	local wetter = Lighting:FindFirstChildOfClass("Weather")
	if wetter then
		wetter:Strike(weit)
	end
end

return Regie
`;

const GESTALT = String.raw`
-- Gestalt: erscheint, verschwindet und folgt dir, solange du nicht hinsiehst
local CollectionService = game:GetService("CollectionService")
local RunService = game:GetService("RunService")

local Gestalt = { teil = CollectionService:GetTagged("Gestalt")[1] }
local versteck = Gestalt.teil.CFrame -- tief unter dem Haus
local jagd: RBXScriptConnection? = nil

-- Wie hoch ist der Boden hier? Ein Strahl von oben nach unten findet es heraus
local function boden(ort: Vector3, figur: Model): number
	local filter = RaycastParams.new()
	filter.FilterDescendantsInstances = { Gestalt.teil, figur }
	local treffer = workspace:Raycast(ort + Vector3.new(0, 3, 0), Vector3.new(0, -14, 0), filter)
	if not treffer then
		-- Der Ort liegt unter der Erde. Noch einmal von weit oben, diesmal zählt nur die Landschaft
		filter.FilterType = Enum.RaycastFilterType.Include
		filter.FilterDescendantsInstances = { workspace.Terrain }
		treffer = workspace:Raycast(ort + Vector3.new(0, 80, 0), Vector3.new(0, -160, 0), filter)
	end
	return if treffer then treffer.Position.Y else ort.Y
end

-- auf den Boden an diesem Ort stellen, das Gesicht zu dir
function Gestalt.zeige(ort: Vector3, figur: Model)
	local y = boden(ort, figur) + Gestalt.teil.Size.Y / 2
	local ziel = figur.HumanoidRootPart.Position
	Gestalt.teil.CFrame = CFrame.lookAt(Vector3.new(ort.X, y, ort.Z), Vector3.new(ziel.X, y, ziel.Z))
end

function Gestalt.weg()
	if jagd then
		jagd:Disconnect()
		jagd = nil
	end
	Gestalt.teil.CFrame = versteck
end

-- Das Skalarprodukt sagt, ob du hinsiehst: 1 ist genau darauf, 0 ist zur Seite, -1 ist nach hinten
local function gesehen(figur: Model): boolean
	local hin = (Gestalt.teil.Position - figur.Head.Position).Unit
	return figur.Head.CFrame.LookVector:Dot(hin) > 0.5
end

-- hinter der Figur her, bis sie da ist. Dann läuft die Funktion gefangen
function Gestalt.verfolge(figur: Model, tempo: number, gefangen: () -> ())
	jagd = RunService.Heartbeat:Connect(function(dt)
		local du, sie = figur.HumanoidRootPart.Position, Gestalt.teil.Position
		local weg = Vector3.new(du.X - sie.X, 0, du.Z - sie.Z)
		if weg.Magnitude < 5 then
			Gestalt.weg()
			gefangen()
		elseif not gesehen(figur) then
			-- Wände halten sie nicht auf
			local schritt = weg.Unit * tempo * dt
			Gestalt.zeige(Vector3.new(sie.X + schritt.X, du.Y, sie.Z + schritt.Z), figur)
		end
	end)
end

return Gestalt
`;

const TUEREN = String.raw`
-- Türen: gehen mit E auf und zu. Jede Tür hat den Tag "Tuer" und diese Attribute:
--   Offen       so viele Grad geht sie auf
--   Angel       so weit ist die Angel von der Mitte weg, in Studs
--   Schluessel  fehlt: immer offen, "keiner": bleibt für immer zu, sonst: braucht den Schlüssel
-- Auch andere Skripte können Türen bewegen: tuer:SetAttribute("Auf", true)
local CollectionService = game:GetService("CollectionService")
local RunService = game:GetService("RunService")
local Regie = require(script.Parent.Regie)

local function baue(tuer: BasePart)
	local zu = tuer.CFrame
	local angel = CFrame.new(tuer:GetAttribute("Angel"), 0, 0)
	local offen = math.rad(tuer:GetAttribute("Offen"))
	local schloss = tuer:GetAttribute("Schluessel")
	local winkel, lauf = 0, 0

	local prompt = Instance.new("ProximityPrompt")
	prompt.ActionText = "Öffnen"
	prompt.MaxActivationDistance = 8
	prompt.RequiresLineOfSight = false
	prompt.Parent = tuer

	tuer:SetAttribute("Auf", false)
	tuer:GetAttributeChangedSignal("Auf"):Connect(function()
		local auf = tuer:GetAttribute("Auf")
		local ziel = if auf then offen else 0
		prompt.ActionText = if auf then "Schließen" else "Öffnen"
		Regie.ton("knarren", tuer, 0.5)

		-- Nur die neueste Bewegung läuft weiter
		lauf += 1
		local meine = lauf
		tuer.CanCollide = false
		while lauf == meine and math.abs(ziel - winkel) > 0.001 do
			local schritt = RunService.Heartbeat:Wait() * 1.9
			winkel += math.clamp(ziel - winkel, -schritt, schritt)
			tuer.CFrame = zu * angel * CFrame.Angles(0, winkel, 0) * angel:Inverse()
		end
		if lauf == meine then
			tuer.CanCollide = true
		end
	end)

	prompt.Triggered:Connect(function()
		if schloss == "keiner" or schloss and not workspace:GetAttribute("Hat" .. schloss) then
			Regie.ton("klick", tuer, 1)
			Regie.sage("Abgeschlossen.")
			return
		end
		if schloss then
			schloss = nil -- ab jetzt ist sie offen
			Regie.ton("schloss", tuer, 1)
			task.wait(0.8)
		end
		tuer:SetAttribute("Auf", not tuer:GetAttribute("Auf"))
	end)
end

for _, tuer in CollectionService:GetTagged("Tuer") do
	baue(tuer)
end
`;

const LAMPEN = String.raw`
-- Lampen: alte Birnen flackern, Kerzen und Glut bewegen sich ganz leicht.
-- Das Attribut "Ruhe" sagt, wie viele Sekunden die Lampe ruhig brennt. Unter 1 ist es ein Feuer.
local CollectionService = game:GetService("CollectionService")

local function flackere(teil: BasePart)
	local ruhe = teil:GetAttribute("Ruhe")
	local farbe = teil.Color
	local hell = {} -- volle Helligkeit von jedem Licht
	for _, licht in teil:GetChildren() do
		if licht:IsA("Light") then
			hell[licht] = licht.Brightness
		end
	end
	local function stelle(anteil: number)
		for licht, voll in hell do
			licht.Brightness = voll * anteil
		end
		teil.Color = Color3.new():Lerp(farbe, 0.25 + 0.75 * anteil)
	end

	while teil.Parent do
		if ruhe < 0.6 then
			stelle(0.72 + math.random() * 0.28)
			task.wait(0.06 + math.random() * 0.12)
		else
			task.wait(ruhe * (0.3 + math.random() * 1.4))
			for _ = 1, math.random(2, 6) do
				stelle(if math.random() < 0.4 then 0.05 else 0.4 + math.random() * 0.6)
				task.wait(0.03 + math.random() * 0.09)
			end
			stelle(1)
		end
	end
end

for _, teil in CollectionService:GetTagged("Flackert") do
	task.spawn(flackere, teil)
end
`;

const PENDELN = String.raw`
-- Pendeln: Schaukel, Schaukelstuhl, Schaukelpferd und das Tor bewegen sich hin und her.
-- Attribute: Achse ("X" oder "Y"), Punkt (darum dreht es sich), Weite in Grad, Dauer in Sekunden
local CollectionService = game:GetService("CollectionService")
local RunService = game:GetService("RunService")

local alle = {}
for _, teil in CollectionService:GetTagged("Pendelt") do
	table.insert(alle, {
		teil = teil,
		ruhe = teil.CFrame,
		punkt = CFrame.new(teil:GetAttribute("Punkt")),
		achse = teil:GetAttribute("Achse"),
		weite = math.rad(teil:GetAttribute("Weite")),
		dauer = teil:GetAttribute("Dauer"),
	})
end

RunService.Heartbeat:Connect(function()
	local t = os.clock()
	for _, p in alle do
		-- mal stärker, mal schwächer, sonst sieht es nach Maschine aus
		local kraft = 0.7 + 0.3 * math.sin(t * 0.37)
		local winkel = math.sin(t / p.dauer * 2 * math.pi) * p.weite * kraft
		local dreh = if p.achse == "X" then CFrame.Angles(winkel, 0, 0) else CFrame.Angles(0, winkel, 0)
		p.teil.CFrame = p.ruhe * p.punkt * dreh * p.punkt:Inverse()
	end
end)
`;

const GEHEN = String.raw`
-- Gehen: Blick aus den Augen, Laufen mit Shift, Schritte je nach Boden
local CollectionService = game:GetService("CollectionService")
local ContextActionService = game:GetService("ContextActionService")
local RunService = game:GetService("RunService")
local spieler = game:GetService("Players").LocalPlayer

local GEHT, RENNT = 9, 15 -- Studs je Sekunde
local AUGEN = 2.1         -- so viel höher als der Kopf, dann passt die Größe zum Haus

-- Welcher Boden klingt wie? Name, Lautstärke, Tempo
local KLANG = {
	Holz = { "holzschritt", 0.4, 1 },
	Teppich = { "schritt", 0.16, 0.8 },
	Stein = { "schritt", 0.35, 1.1 },
	Metall = { "schritt", 0.4, 1.5 },
}
local MATSCH = { "matsch", 0.3, 1 }

local figur = spieler.Character or spieler.CharacterAdded:Wait()
local mensch = figur:WaitForChild("Humanoid")
local wurzel = figur:WaitForChild("HumanoidRootPart")
spieler.CameraMode = Enum.CameraMode.LockFirstPerson
mensch.WalkSpeed = GEHT
mensch.UseJumpPower = false
mensch.JumpHeight = 3

-- Shift am PC, ein Knopf am Handy
ContextActionService:BindAction("Laufen", function(_, zustand)
	mensch.WalkSpeed = if zustand == Enum.UserInputState.Begin then RENNT else GEHT
end, true, Enum.KeyCode.LeftShift)
ContextActionService:SetTitle("Laufen", "Laufen")

local ton = Instance.new("Sound")
ton.Parent = wurzel

local filter = RaycastParams.new()
filter.FilterDescendantsInstances = { figur }

local function schritt(kraft: number)
	local treffer = workspace:Raycast(wurzel.Position, Vector3.new(0, -5, 0), filter)
	if not treffer then
		return
	end
	local klang = KLANG.Stein
	if treffer.Instance == workspace.Terrain then
		klang = MATSCH
	else
		for tag, k in KLANG do
			if CollectionService:HasTag(treffer.Instance, tag) then
				klang = k
			end
		end
	end
	ton.SoundId = "klang://" .. klang[1]
	ton.Volume = klang[2] * kraft
	ton.PlaybackSpeed = klang[3] * (0.9 + math.random() * 0.2)
	ton:Play()
	-- alte Dielen knarren manchmal
	if klang == KLANG.Holz and math.random() < 0.07 then
		local dielen = Instance.new("Sound")
		dielen.SoundId = "klang://knarren"
		dielen.Volume = 0.16
		dielen.PlaybackSpeed = 0.7 + math.random() * 0.5
		dielen.Parent = wurzel
		dielen:Play()
		game:GetService("Debris"):AddItem(dielen, 4)
	end
end

local weg = 0 -- so viele Schritte bist du schon gegangen
RunService.RenderStepped:Connect(function(dt)
	local tempo = (wurzel.AssemblyLinearVelocity * Vector3.new(1, 0, 1)).Magnitude
	local davor = math.floor(weg)
	if mensch.FloorMaterial ~= Enum.Material.Air then
		weg += tempo * dt / (2.2 + tempo * 0.09)
	end
	if math.floor(weg) > davor then
		schritt(if tempo > 11 then 1.4 else 1)
	end
	-- der Kopf wippt beim Gehen
	local wippen = math.min(tempo / GEHT, 1.3)
	mensch.CameraOffset = Vector3.new(math.cos(weg * math.pi) * 0.07, AUGEN - math.abs(math.sin(weg * math.pi)) * 0.12, 0) * Vector3.new(wippen, 1, 0)
end)
`;

const TASCHENLAMPE = String.raw`
-- Taschenlampe: liegt in der Hand und folgt dem Blick etwas träge. F schaltet sie um
local ContextActionService = game:GetService("ContextActionService")
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local RunService = game:GetService("RunService")
local UserInputService = game:GetService("UserInputService")
local kamera = workspace.CurrentCamera

-- So wird das Licht wie bei einer echten Lampe: ein enger heller Kegel und ein weiter schwacher Schein
local function strahler(teil: BasePart, winkel: number, weite: number, hell: number, schatten: boolean): SpotLight
	local licht = Instance.new("SpotLight")
	licht.Face = Enum.NormalId.Front
	licht.Angle = winkel
	licht.Range = weite
	licht.Brightness = hell
	licht.Color = Color3.fromRGB(255, 238, 206)
	licht.Shadows = schatten
	licht.Parent = teil
	return licht
end

local hand, kopf
local lichter = {}

local function nimm()
	hand = ReplicatedStorage:WaitForChild("Hand mit Taschenlampe"):Clone()
	hand.Anchored = true
	hand.CanCollide = false
	hand.Parent = workspace

	kopf = Instance.new("Part")
	kopf.Size = Vector3.new(0.2, 0.2, 0.2)
	kopf.Transparency = 1
	kopf.Anchored = true
	kopf.CanCollide = false
	kopf.CanQuery = false
	kopf.Parent = workspace
	lichter = { strahler(kopf, 46, 100, 6.3, true), strahler(kopf, 104, 34, 0.7, false) }

	local an = true
	local klick = Instance.new("Sound")
	klick.SoundId = "klang://klick"
	klick.Volume = 0.5
	klick.Parent = kopf
	ContextActionService:BindAction("Licht", function(_, zustand)
		if zustand ~= Enum.UserInputState.Begin then
			return
		end
		an = not an
		klick:Play()
		for _, licht in lichter do
			licht.Enabled = an
		end
	end, true, Enum.KeyCode.F)
	ContextActionService:SetTitle("Licht", "Licht")
	workspace:SetAttribute("Text", if UserInputService.TouchEnabled then "Der Knopf „Licht“ schaltet die Lampe um." else "F schaltet die Lampe um. Mit Shift läufst du schneller.")

	-- träge hinter der Kamera her
	local richtung = kamera.CFrame.Rotation
	local mitte = Vector3.new(0.95, -1.05, -2.1) + hand:GetAttribute("Mitte")
	local linse = CFrame.new(hand:GetAttribute("Linse"))
	RunService.RenderStepped:Connect(function(dt)
		richtung = richtung:Lerp(kamera.CFrame.Rotation, 1 - math.exp(-14 * dt))
		local t = os.clock()
		local zittern = CFrame.Angles(math.sin(t * 1.3) * 0.006, math.sin(t * 0.9) * 0.008, 0)
		hand.CFrame = CFrame.new(kamera.CFrame.Position) * richtung * zittern * CFrame.new(mitte)
		kopf.CFrame = hand.CFrame * linse
	end)
end

if workspace:GetAttribute("HatLampe") then
	nimm()
else
	workspace:GetAttributeChangedSignal("HatLampe"):Once(nimm)
end
`;

const STIMMUNG = String.raw`
-- Stimmung: Geräusche rundherum. Drinnen klingt es anders als draußen
local CollectionService = game:GetService("CollectionService")
local Debris = game:GetService("Debris")
local SoundService = game:GetService("SoundService")
local TweenService = game:GetService("TweenService")
local kamera = workspace.CurrentCamera
local gestalt = CollectionService:GetTagged("Gestalt")[1]

local function schleife(name: string): Sound
	local ton = Instance.new("Sound")
	ton.SoundId = "klang://" .. name
	ton.Looped = true
	ton.Volume = 0
	ton.Parent = SoundService
	ton:Play()
	return ton
end

local wind, regen, droehnen, herz = schleife("wind"), schleife("regen"), schleife("grusel"), schleife("herz")

local function weich(ding: Instance, werte: { [string]: any })
	TweenService:Create(ding, TweenInfo.new(1.2), werte):Play()
end

-- ein Geräusch irgendwo in der Nähe, man sieht nicht, woher es kommt
local function irgendwo(name: string, laut: number)
	local winkel = math.random() * 2 * math.pi
	local stelle = Instance.new("Part")
	stelle.Size = Vector3.one
	stelle.Transparency = 1
	stelle.Anchored = true
	stelle.CanCollide = false
	stelle.CanQuery = false
	stelle.Position = kamera.CFrame.Position + Vector3.new(math.cos(winkel), 0.2, math.sin(winkel)) * math.random(18, 40)
	stelle.Parent = workspace
	local ton = Instance.new("Sound")
	ton.SoundId = "klang://" .. name
	ton.Volume = laut
	ton.PlaybackSpeed = 0.75 + math.random() * 0.3
	ton.RollOffMinDistance = 10
	ton.Parent = stelle
	ton:Play()
	Debris:AddItem(stelle, 8)
end

local DRAUSSEN = { "eule", "knarren", "kette", "fluestern" }
local DRINNEN = { "knarren", "tropfen", "holzschritt", "kratzen" }
local drinnen = nil
local naechstes = os.clock() + 20

while true do
	task.wait(0.4)
	-- Ist etwas über dir, dann bist du drinnen
	local dach = workspace:Raycast(kamera.CFrame.Position, Vector3.new(0, 40, 0)) ~= nil
	if dach ~= drinnen then
		drinnen = dach
		weich(wind, { Volume = if dach then 0.05 else 0.2 })
		weich(regen, { Volume = if dach then 0.08 else 0.32 })
		weich(droehnen, { Volume = if dach then 0.3 else 0.12 })
	end
	-- je näher sie ist, desto lauter schlägt das Herz
	local abstand = (gestalt.Position - kamera.CFrame.Position).Magnitude
	weich(herz, { Volume = math.clamp(1 - abstand / 60, 0, 1) * 0.9 })

	if os.clock() > naechstes then
		naechstes = os.clock() + math.random(14, 32)
		local liste = if drinnen then DRINNEN else DRAUSSEN
		irgendwo(liste[math.random(#liste)], 0.5)
	end
end
`;

const ANZEIGE = String.raw`
-- Anzeige: Auftrag, Text, Brief und Schwarzbild. Die Werte setzt das Modul "Regie" am Workspace
local TweenService = game:GetService("TweenService")
local TeleportService = game:GetService("TeleportService")
local UserInputService = game:GetService("UserInputService")
local spieler = game:GetService("Players").LocalPlayer

local BRIEF = [[Lieber Jonas,

das Benzin steht im Schuppen hinter dem Haus. Der Schlüssel liegt oben im Kinderzimmer, neben der Spieluhr.

Geh leise. Sie schläft schlecht. Und wenn du sie siehst: Schau nicht weg.

Mama]]

local schirm = Instance.new("ScreenGui")
schirm.Name = "Anzeige"
schirm.IgnoreGuiInset = true
schirm.ResetOnSpawn = false

local function text(name: string, groesse: number, schrift: Enum.Font, oben: number): TextLabel
	local t = Instance.new("TextLabel")
	t.Name = name
	t.BackgroundTransparency = 1
	t.Size = UDim2.fromScale(0.8, 0.12)
	t.AnchorPoint = Vector2.new(0.5, 0.5)
	t.Position = UDim2.fromScale(0.5, oben)
	t.Font = schrift
	t.TextSize = groesse
	t.TextWrapped = true
	t.TextColor3 = Color3.fromRGB(232, 230, 222)
	t.TextStrokeTransparency = 0.4
	t.Text = ""
	t.Parent = schirm
	return t
end

local schwarz = Instance.new("Frame")
schwarz.Name = "Schwarz"
schwarz.Size = UDim2.fromScale(1, 1)
schwarz.BackgroundColor3 = Color3.new()
schwarz.BorderSizePixel = 0
schwarz.ZIndex = 1
schwarz.Parent = schirm

local titel = text("Titel", 54, Enum.Font.SpecialElite, 0.44)
local unten = text("Untertitel", 22, Enum.Font.Garamond, 0.82)
local auftrag = text("Auftrag", 17, Enum.Font.Garamond, 0.07)
auftrag.AnchorPoint = Vector2.new(0, 0.5)
auftrag.Position = UDim2.fromScale(0.03, 0.07)
auftrag.TextXAlignment = Enum.TextXAlignment.Left
for _, t in { titel, unten, auftrag } do
	t.ZIndex = 2
end

local brief = Instance.new("TextLabel")
brief.Name = "Brief"
brief.AnchorPoint = Vector2.new(0.5, 0.5)
brief.Position = UDim2.fromScale(0.5, 0.48)
brief.Size = UDim2.fromOffset(380, 330)
brief.Rotation = -1.5
brief.BackgroundColor3 = Color3.fromRGB(214, 203, 170)
brief.BorderSizePixel = 0
brief.Font = Enum.Font.Kalam
brief.TextSize = 17
brief.TextWrapped = true
brief.TextColor3 = Color3.fromRGB(38, 32, 44)
brief.TextXAlignment = Enum.TextXAlignment.Left
brief.Text = BRIEF
brief.ZIndex = 3
brief.Visible = false
local rand = Instance.new("UIPadding")
rand.PaddingLeft = UDim.new(0, 26)
rand.PaddingRight = UDim.new(0, 26)
rand.Parent = brief
brief.Parent = schirm
schirm.Parent = spieler:WaitForChild("PlayerGui")

local function weich(ding: GuiObject, dauer: number, werte: { [string]: any })
	TweenService:Create(ding, TweenInfo.new(dauer), werte):Play()
end

-- Führt eine Funktion aus, sobald sich ein Wert am Workspace ändert
local function bei(name: string, tu: (any) -> ())
	workspace:GetAttributeChangedSignal(name):Connect(function()
		tu(workspace:GetAttribute(name))
	end)
end

-- Der Satz tippt sich Buchstabe für Buchstabe und verschwindet dann
local nummer = 0
bei("Text", function(satz)
	nummer += 1
	local meine = nummer
	unten.Text = satz
	unten.TextTransparency = 0
	for i = 1, utf8.len(satz) do
		unten.MaxVisibleGraphemes = i
		task.wait(0.028)
		if nummer ~= meine then
			return
		end
	end
	unten.MaxVisibleGraphemes = -1
	task.wait(3.5)
	if nummer == meine then
		weich(unten, 0.8, { TextTransparency = 1 })
	end
end)

bei("Auftrag", function(satz)
	auftrag.TextTransparency = 1
	auftrag.Text = satz
	weich(auftrag, 1.5, { TextTransparency = 0.15 })
end)

bei("Blende", function(wert)
	weich(schwarz, workspace:GetAttribute("BlendeDauer"), { BackgroundTransparency = 1 - wert })
end)

-- Der Brief bleibt da, bis du eine Taste drückst oder tippst
local seit = 0
bei("Brief", function(offen)
	brief.Visible = offen
	seit = os.clock()
	if offen then
		unten.TextTransparency = 1
	end
end)

local vorbei = false
UserInputService.InputBegan:Connect(function()
	if brief.Visible and os.clock() - seit > 0.4 then
		workspace:SetAttribute("Brief", false)
	elseif vorbei then
		vorbei = false
		TeleportService:Teleport(game.PlaceId, spieler) -- noch einmal von vorn
	end
end)

bei("Ende", function(zeit)
	task.wait(1.5)
	auftrag.Text = ""
	titel.Text = "Entkommen"
	titel.TextTransparency = 1
	weich(titel, 2, { TextTransparency = 0 })
	task.wait(2.5)
	unten.MaxVisibleGraphemes = -1
	unten.TextTransparency = 0
	unten.Text = "Deine Zeit: " .. zeit .. "\nTaste oder Tippen: noch einmal"
	nummer += 1
	vorbei = true
end)

-- Vorspann
titel.Text = "Haus im Nebel"
titel.TextTransparency = 1
weich(titel, 1.4, { TextTransparency = 0 })
task.wait(3)
weich(titel, 1.2, { TextTransparency = 1 })
weich(schwarz, 3, { BackgroundTransparency = 1 })
`;

const AUTOFAHRT = String.raw`
-- Autofahrt: Am Ende sitzt die Kamera auf dem Fahrersitz
local CollectionService = game:GetService("CollectionService")
local RunService = game:GetService("RunService")
local kamera = workspace.CurrentCamera
local auto = CollectionService:GetTagged("Auto")[1]

local SITZ = CFrame.new(-1.5, 2.15, 0.7) -- vom Mittelpunkt des Autos aus, in Studs

workspace:GetAttributeChangedSignal("Fahrt"):Connect(function()
	kamera.CameraType = Enum.CameraType.Scriptable
	kamera.FieldOfView = 62
	RunService.RenderStepped:Connect(function()
		local t = os.clock()
		local wackeln = CFrame.new(math.sin(t * 23) * 0.01, math.sin(t * 31) * 0.014, 0)
		kamera.CFrame = auto.CFrame * SITZ * wackeln
	end)
end)
`;
