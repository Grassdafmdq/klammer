// Eigene Effekte in Luau: das Modul „Effekte“ mit echten ParticleEmittern, dazu der Start der Effekte, die schon an Teilen hängen. Reines JS ohne Browser.
import { BIB, finde, sichtbar } from './effektarten.js';
const z = n => String(Math.round((+n || 0) * 1000) / 1000 || 0), lq = s => '"' + String(s).replace(/[\\"]/g, '\\$&').replace(/\n/g, '\\n') + '"', LV = v => `Vector3.new(${v.map(z).join(', ')})`;
/** Welche Effekte braucht das Spiel? Eigene immer, fertige nur, wenn sie an einem Teil hängen oder im Code stehen */
export function benutzt(P) {
  const N = new Set((P.effekte || []).map(e => e.name)); for (const d of P.dinge || []) if (d.art === 'Effekt') N.add(d.w.Effekt); for (const s of P.lua || []) for (const m of s.code.matchAll(/Effekte\s*(?:\.\s*(\w+)|\[\s*["'](\w+)["']\s*\])/g)) if (BIB[m[1] || m[2]]) N.add(m[1] || m[2]); return [...N].map(n => { const e = finde(n, P.effekte || []); return e && { ...e, name: n }; }).filter(Boolean);
}
/** Teilchenbilder, die das echte Roblox schon mitbringt */
const ROBLOX = { feuer: 'fire_main', flamme: 'fire_main', muendung: 'fire_main', rauch: 'smoke_main', rauchwolke: 'smoke_main', schwaden: 'smoke_main', nebel: 'smoke_main', wolke: 'smoke_main', staub: 'smoke_main', einschlag: 'smoke_main', saeule: 'smoke_main', explosion: 'explosion01_core_main', welle: 'explosion01_shockwave_main', ring: 'explosion01_shockwave_main', glut: 'fire_sparks_main', wirbel: 'forcefield_vortex_main', schein: 'forcefield_glow_main', punkt: 'forcefield_glow_main', lichtfleck: 'forcefield_glow_main' };
export const robloxbild = t => `rbxasset://textures/particles/${ROBLOX[String(t).replace(/^\w+:\/\//, '')] || 'sparkles_main'}.dds`;
const mal = (v, k) => (Array.isArray(v) ? v.map(e => (Array.isArray(e) ? [e[0], e[1] * k] : e * k)) : (+v || 0) * k), tab = v => (Array.isArray(v) ? `{ ${v.map(e => (Array.isArray(e) ? `{ ${z(e[0])}, ${typeof e[1] === 'string' ? lq(e[1]) : z(e[1])} }` : z(e))).join(', ')} }` : typeof v === 'string' ? lq(v) : z(v)), bereich = v => `NumberRange.new(${v.map(z).join(', ')})`;
/** Eigenschaften, die es im echten Roblox gibt: [wie sie geschrieben werden, Vorgabe von Instance.new] */
const ECHT = { Rate: [z, 20], Lifetime: [bereich], SpreadAngle: [v => `Vector2.new(${v.map(z).join(', ')})`, '0,0'], EmissionDirection: [v => `Enum.NormalId.${v}`, 'Top'], Rotation: [bereich, '0,0'], RotSpeed: [bereich, '0,0'], LightEmission: [z, 0], LightInfluence: [z, 0], Brightness: [z, 1], Drag: [z, 0], Acceleration: [LV, '0,0,0'], LockedToPart: [String, false], VelocityInheritance: [z, 0], ZOffset: [z, 0], WindAffectsDrag: [String, false], Orientation: [v => `Enum.ParticleOrientation.${v}`, 'FacingCamera'], Shape: [v => `Enum.ParticleEmitterShape.${v}`, 'Box'], ShapeInOut: [v => `Enum.ParticleEmitterShapeInOut.${v}`, 'Outward'], ShapeStyle: [v => `Enum.ParticleEmitterShapeStyle.${v}`, 'Volume'], FlipbookLayout: [v => `Enum.ParticleFlipbookLayout.${v}`, 'None'], FlipbookMode: [v => `Enum.ParticleFlipbookMode.${v}`, 'Loop'], FlipbookFramerate: [bereich] };
const EXTRA = ['Dehnung', 'Streu', 'Streufarbe', 'bunt', 'Wirbel', 'WirbelGroesse', 'Strudel', 'Anziehung', 'Abprall', 'Reibung', 'innen', 'gerade', 'Darstellung', 'Vorlauf'];
const heiss = s => /^(feuer|explosion|muendung)$/.test(s.w.Texture) || s.w.LightEmission > .3;
function daten(e, cm, echt) {
  const k = e.eigen ? 1 : 25 / cm, S = sichtbar(e, false), warm = S.some(heiss), schleife = !!e.schleife, l = e.licht?.an && e.licht, t = !echt && e.ton?.n && e.ton; let rest = .5; const Z = S.map((s, i) => {
    const w = { LightInfluence: 1, Rate: 20, Speed: [5, 5], Lifetime: [1, 2], ...s.w }, W = [], X = [], ort = w.Ort || [0, 0, 0], dr = w.Dreh, fl = w.Flaeche; if (w.endlos) w.Lifetime = [2, 3]; rest = Math.max(rest, w.Lifetime[1]); W.push(`Texture = ${lq(echt ? /^rbx|^http/.test(w.Texture) ? w.Texture : robloxbild(w.Texture) : /:\/\//.test(w.Texture) ? w.Texture : 'bild://' + (w.Texture || 'funke'))}`);
    for (const [n, [um, std]] of Object.entries(ECHT)) if (w[n] !== undefined && String(w[n]) !== String(std)) W.push(`${n} = ${um(w[n])}`); if (!echt) { for (const n of EXTRA) if (w[n] !== undefined && w[n] !== null && w[n] !== false) X.push(`${n} = ${typeof w[n] === 'number' ? z(w[n]) : typeof w[n] === 'string' ? lq(w[n]) : w[n]}`); if (!i && e.wackeln) X.push(`Wackeln = ${z(e.wackeln)}`); }
    let da = w.EmitDuration || 0; if (!schleife && !da) da = Math.max(.05, e.dauer - (w.EmitDelay || 0)); if (schleife && da >= e.dauer - (w.EmitDelay || 0) - .01) da = 0;
    return `\t\t\t{\n\t\t\t\tName = ${lq(s.name)}, EmitCount = ${z(w.EmitCount)}, EmitDelay = ${z(w.EmitDelay)}, EmitDuration = ${w.Rate > 0 ? z(da) : 0}, Faerben = ${!w.bunt && (!warm || heiss(s))},\n\t\t\t\tOrt = CFrame.new(${ort.map(v => z(v * k)).join(', ')})${dr?.some(v => v) ? ` * CFrame.fromOrientation(${dr.map(v => `math.rad(${z(v)})`).join(', ')})` : ''},${fl ? ` Flaeche = ${LV(fl.map(v => Math.max(.05, v * k)))},` : ''}\n\t\t\t\tSize = ${tab(mal(w.Size ?? 1, k))},\n\t\t\t\tTransparency = ${tab(w.Transparency ?? 0)},\n\t\t\t\tColor = ${tab(w.Color || '#ffffff')},\n\t\t\t\tSpeed = ${tab(mal(w.Speed, Math.sqrt(k)))},\n\t\t\t\tWerte = { ${W.join(', ')} },${X.length ? `\n\t\t\t\tExtra = { ${X.join(', ')} },` : ''}\n\t\t\t},`;
  });
  return `\t${e.name} = {\n\t\tDauer = ${z(e.dauer)}, Schleife = ${schleife}, Rest = ${z(rest)},\n${l ? `\t\tLicht = { Color = Color3.fromHex(${lq(l.Color || '#ffffff')}), Brightness = ${z(l.Brightness ?? 2)}, Range = ${z((l.Range || 16) * k)}, Delay = ${z(l.Verz)}, Dauer = ${z(l.Dauer)}, Flackern = ${z(l.Flackern)}, Ort = ${LV((l.Ort || [0, 0, 0]).map(v => v * k))} },\n` : ''}${t ? `\t\tTon = { SoundId = ${lq(t.n.includes('://') ? t.n : 'klang://' + t.n)}, Volume = ${z(t.laut ?? .7)}, PlaybackSpeed = ${z(t.tempo ?? 1)}, Delay = ${z(t.verz)} },\n` : ''}\t\tSchichten = {\n${Z.join('\n')}\n\t\t},\n\t},`;
}
/** Quelltext des Moduls. echt: für das echte Roblox Studio, mit den Bildern, die es dort gibt */
export function effektmodul(P, echt = false) {
  const L = benutzt(P), b = L[0]?.name || 'Name', extra = !echt && L.some(e => sichtbar(e, false).some(s => EXTRA.some(n => s.w[n] !== undefined))); return `-- Effekte aus dem Effekt-Editor. Das Studio schreibt diese Datei bei jedem Start neu.
-- So benutzt du sie:
--   local Effekte = require(game:GetService("ReplicatedStorage"):WaitForChild("Effekte"))
--   Effekte.${b}:Play(Vector3.new(0, 5, 0))        an einer Stelle abspielen
--   local fx = Effekte.${b}:Attach(workspace.Part)  an einem Teil festmachen
--   fx:Stop()                                 ausschalten, der Rest verfliegt
--   Effekte.${b}:Play(ort, { Skala = 2, Color = Color3.fromRGB(80, 160, 255) })
local Debris = game:GetService("Debris")
local TweenService = game:GetService("TweenService")

-- Eine Schicht ist ein ParticleEmitter. Werte über die Lebenszeit stehen als { Zeit von 0 bis 1, Wert }.${extra ? '\n-- „Extra“ versteht nur dieses Studio, im echten Roblox passiert damit nichts.' : ''}
local DATEN = {
${L.map(e => daten(e, P.cm || 25, echt)).join('\n')}
}

local function kurve(werte, mal)
	if type(werte) == "number" then return NumberSequence.new(werte * mal) end
	local punkte = {}
	for i, w in werte do punkte[i] = NumberSequenceKeypoint.new(w[1], w[2] * mal) end
	return NumberSequence.new(punkte)
end

local function verlauf(werte, neu)
	if type(werte) == "string" then return ColorSequence.new(neu or Color3.fromHex(werte)) end
	local punkte = {}
	for i, w in werte do
		punkte[i] = ColorSequenceKeypoint.new(w[1], i > 1 and neu or Color3.fromHex(w[2]))
	end
	return ColorSequence.new(punkte)
end

-- Ein Effekt, der gerade läuft --------------------------------------------------
local Lauf = {}
Lauf.__index = Lauf

function Lauf:Stop()
	if not self.An then return end
	self.An = false
	for _, e in self.Emitter do e.Enabled = false end
	for _, licht in self.Lichter do
		TweenService:Create(licht, TweenInfo.new(0.3), { Brightness = 0 }):Play()
	end
	for _, ton in self.Toene do
		if ton.Looped then ton:Stop() end
	end
	-- Was schon fliegt, darf noch zu Ende fliegen.
	for _, t in self.Traeger do Debris:AddItem(t, self.Rest) end
end

-- Unsichtbares Teil, das nirgends anstößt
local function unsichtbar(groesse)
	local teil = Instance.new("Part")
	teil.Size = groesse
	teil.Transparency = 1
	teil.CanCollide = false
	teil.CanTouch = false
	teil.CanQuery = false
	teil.CastShadow = false
	teil.Massless = true
	return teil
end

-- Kommen die Teilchen aus einer Fläche, braucht der Emitter ein Teil, sonst reicht ein Attachment.
local function traegerFuer(s, eltern, skala)
	local lage = CFrame.new(s.Ort.Position * skala) * s.Ort.Rotation
	if not s.Flaeche then
		local punkt = Instance.new("Attachment")
		punkt.CFrame = lage
		return punkt
	end
	local teil = eltern
	if eltern:IsA("Attachment") then
		teil = eltern:FindFirstAncestorWhichIsA("BasePart")
		lage = teil.CFrame:ToObjectSpace(eltern.WorldCFrame) * lage
	end
	local flaeche = unsichtbar(s.Flaeche * skala)
	flaeche.CFrame = teil.CFrame * lage
	local w = Instance.new("Weld")
	w.Part0, w.Part1, w.C0 = teil, flaeche, lage
	w.Parent = flaeche
	return flaeche
end

local function baue(daten, eltern, opts)
	local skala = opts.Skala or 1
	local lauf = setmetatable({ An = true, Rest = daten.Rest, Emitter = {}, Lichter = {}, Toene = {}, Traeger = {} }, Lauf)
	for _, s in daten.Schichten do
		local e = Instance.new("ParticleEmitter")
		e.Name = s.Name
		e.Enabled = false
		for name, wert in s.Werte do e[name] = wert end${extra ? '\n\t\tfor name, wert in s.Extra or {} do e:SetAttribute(name, wert) end' : ''}
		e.Size = kurve(s.Size, skala)
		e.Transparency = kurve(s.Transparency, 1)
		e.Color = verlauf(s.Color, s.Faerben and opts.Color)
		e.Speed = NumberRange.new(s.Speed[1] * math.sqrt(skala), s.Speed[2] * math.sqrt(skala))
		-- So merken sich auch Effekte aus dem Internet, wann sie wie viel ausstoßen.
		e:SetAttribute("EmitCount", s.EmitCount)
		e:SetAttribute("EmitDelay", s.EmitDelay)
		e:SetAttribute("EmitDuration", s.EmitDuration)
		local traeger = traegerFuer(s, eltern, skala)
		traeger.Name = s.Name
		e.Parent = traeger
		traeger.Parent = eltern
		table.insert(lauf.Emitter, e)
		table.insert(lauf.Traeger, traeger)
	end
	local l = daten.Licht
	if l then
		local punkt = Instance.new("Attachment")
		punkt.Name = "Licht"
		punkt.Position = l.Ort * skala
		local licht = Instance.new("PointLight")
		licht.Color = opts.Color or l.Color
		licht.Range = math.min(60, l.Range * skala)
		licht.Brightness = l.Dauer > 0 and 0 or l.Brightness
		licht.Parent = punkt
		punkt.Parent = eltern
		table.insert(lauf.Lichter, licht)
		table.insert(lauf.Traeger, punkt)
	end
	local t = daten.Ton
	if t then
		local ton = Instance.new("Sound")
		ton.SoundId, ton.Volume, ton.PlaybackSpeed, ton.Looped = t.SoundId, t.Volume, t.PlaybackSpeed, daten.Schleife
		ton.Parent = eltern
		table.insert(lauf.Toene, ton)
		table.insert(lauf.Traeger, ton)
		task.delay(t.Delay, function() if lauf.An then ton:Play() end end)
	end
	return lauf
end

-- Ein Durchgang: jede Schicht wartet ihre Zeit ab und stößt dann aus.
local function runde(daten, lauf)
	for _, e in lauf.Emitter do
		task.delay(e:GetAttribute("EmitDelay"), function()
			if not lauf.An then return end
			local anzahl, dauer = e:GetAttribute("EmitCount"), e:GetAttribute("EmitDuration")
			if anzahl > 0 then e:Emit(anzahl) end
			if e.Rate > 0 then
				e.Enabled = true
				if dauer > 0 then task.delay(dauer, function() e.Enabled = false end) end
			end
		end)
	end
	local l, licht = daten.Licht, lauf.Lichter[1]
	if licht and l.Dauer > 0 then -- Blitz: geht an und wird wieder dunkel
		task.delay(l.Delay, function()
			licht.Brightness = l.Brightness
			TweenService:Create(licht, TweenInfo.new(l.Dauer), { Brightness = 0 }):Play()
		end)
	end
end

-- Die Effekte selbst --------------------------------------------------------------
local Effekt = {}
Effekt.__index = Effekt

-- Macht den Effekt an einem Teil oder Attachment fest.
function Effekt:Attach(eltern, opts)
	local lauf = baue(self, eltern, opts or {})
	local l, licht = self.Licht, lauf.Lichter[1]
	if licht and l.Dauer == 0 and l.Flackern > 0 then
		task.spawn(function()
			while lauf.An do
				licht.Brightness = l.Brightness * (1 - l.Flackern * math.random())
				task.wait(0.07)
			end
		end)
	end
	task.spawn(function()
		task.wait()
		repeat
			runde(self, lauf)
			task.wait(self.Dauer)
		until not self.Schleife or not lauf.An
		lauf:Stop()
	end)
	return lauf
end

-- Spielt den Effekt an einer Stelle: ein Vector3, ein CFrame, ein Teil oder ein Attachment.
function Effekt:Play(ort, opts)
	local lage = ort
	if typeof(ort) == "Vector3" then
		lage = CFrame.new(ort)
	elseif typeof(ort) == "Instance" then
		lage = ort:IsA("Attachment") and ort.WorldCFrame or ort.CFrame
	end
	local teil = unsichtbar(Vector3.new(0.1, 0.1, 0.1))
	teil.Name = "Effekt"
	teil.Anchored = true
	teil.CFrame = lage
	teil.Parent = workspace
	local lauf = self:Attach(teil, opts)
	table.insert(lauf.Traeger, teil)
	return lauf
end

local Effekte = {}
for name, daten in DATEN do
	Effekte[name] = setmetatable(daten, Effekt)
end

-- Effekte, die du im Studio an ein Teil gehängt hast: ein Attachment mit dem Tag „Effekt“.
-- An und aus per Code: attachment:SetAttribute("Enabled", false)
function Effekte.Starte(punkt)
	local effekt, lauf = Effekte[punkt:GetAttribute("Effekt")], nil
	if not effekt then return end
	local function schalte()
		if lauf then lauf:Stop() end
		lauf = nil
		if punkt:GetAttribute("Enabled") ~= false then
			lauf = effekt:Attach(punkt, { Skala = punkt:GetAttribute("Skala"), Color = punkt:GetAttribute("Color") })
		end
	end
	punkt:GetAttributeChangedSignal("Enabled"):Connect(schalte)
	schalte()
end

return Effekte
`;
}
const START = `-- Startet alle Effekte, die du im Studio an Teile gehängt hast.
local CollectionService = game:GetService("CollectionService")
local Effekte = require(game:GetService("ReplicatedStorage"):WaitForChild("Effekte"))

for _, punkt in CollectionService:GetTagged("Effekt") do
	if punkt:IsDescendantOf(workspace) then Effekte.Starte(punkt) end
end
CollectionService:GetInstanceAddedSignal("Effekt"):Connect(function(punkt)
	if punkt:IsDescendantOf(workspace) then Effekte.Starte(punkt) end
end)
`;
export const effektskripte = (P, echt) => (benutzt(P).length ? [{ id: '@effekte', an: '@RS', art: 'modul', name: 'Effekte', code: effektmodul(P, echt) }, ...(P.dinge.some(d => d.art === 'Effekt') ? [{ id: '@effektstart', an: '@SSS', art: 'script', name: 'EffekteStart', code: START }] : [])] : []);
/** Attachment in der Welt, das der Start oben findet */
export const effektanker = (w, lc, cf) => ({ attr: [['Effekt', lq(w.Effekt)], ...(w.Skala !== 1 ? [['Skala', z(w.Skala)]] : []), ...(w.Faerben ? [['Color', lc(w.Color)]] : []), ...(w.Enabled === false ? [['Enabled', 'false']] : [])], cf });
