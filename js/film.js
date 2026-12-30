// Filme aus der Zeitleiste, ohne Oberfläche: Werte zwischen Schlüsselbildern, dazu der fertige Code für Luau und die Daten für C++.
// Film {id, name, dauer (in Bildern), schleife, auto, spuren}. Spur {id, ziel, was, keys: [{t (Bild), w (Wert), e (Übergang bis zum nächsten)}]}.
// ziel: Id eines Teils, einer Gruppe oder eines Dings, sonst '@kamera', '@licht', '@bild', '@ton' oder '@marke'.
export const FPS = 30;
/** Übergänge: deutsch, Name in Unreal, Name im Luau-Code */
export const WEICH = { glatt: ['Glatt', 'Cubic (Auto)', 'Glatt'], linear: ['Gleichmäßig', 'Linear', 'Linear'], sprung: ['Sprung', 'Constant', 'Constant'], sanft: ['Sanft los, sanft aus', 'Sine In-Out', 'Sine InOut'], rein: ['Langsam los', 'Quad In', 'Quad In'], raus: ['Langsam aus', 'Quad Out', 'Quad Out'], schwung: ['Schießt übers Ziel', 'Back Out', 'Back Out'], feder: ['Federt', 'Elastic Out', 'Elastic Out'], huepf: ['Hüpft', 'Bounce Out', 'Bounce Out'] };
/** was sich ändern kann: n Roblox, u Unreal, t deutsch, k Zahlen je Wert, ach Namen der Zahlen */
export const WAS = {
  p: { n: 'Position', u: 'Location', t: 'Ort', k: 3 }, r: { n: 'Orientation', u: 'Rotation', t: 'Drehung', k: 3 }, g: { n: 'Size', u: 'Scale', t: 'Größe', k: 3 }, farbe: { n: 'Color', u: 'Base Color', t: 'Farbe', art: 'farbe', k: 3 }, durch: { n: 'Transparency', u: 'Opacity', t: 'Durchsichtig', k: 1, a: 0, b: 1 },
  kamera: { n: 'Kamera', u: 'Camera Cuts', t: 'Kamera', k: 7 }, zeit: { n: 'ClockTime', u: 'Time of Day', t: 'Uhrzeit', k: 1, a: 0, b: 24 }, blende: { n: 'Blende', u: 'Fade', t: 'Schwarze Blende', k: 1, a: 0, b: 1 }, text: { n: 'Untertitel', u: 'Subtitle', t: 'Untertitel', art: 'text', k: 0 }, ton: { n: 'Ton', u: 'Audio', t: 'Ton', art: 'ton', k: 0 }, marke: { n: 'Marke', u: 'Event', t: 'Marke im Code', art: 'text', k: 0 },
};
// Rechnen ----------------------------------------------------------------------------------------------------------------
const huepf = t => { t = 1 - t; let r; if (t < .3636) r = 7.5625 * t * t; else if (t < .7273) { t -= .5455; r = 7.5625 * t * t + .75; } else if (t < .9091) { t -= .8182; r = 7.5625 * t * t + .9375; } else { t -= .9545; r = 7.5625 * t * t + .984375; } return 1 - r; };
const F = { linear: u => u, sanft: u => (u < .5 ? (1 - Math.cos(u * Math.PI)) / 2 : 1 - (1 - Math.cos((2 - u * 2) * Math.PI / 2)) / 2), rein: u => u * u, raus: u => 1 - (1 - u) ** 2, schwung: u => { const t = 1 - u; return 1 - t * t * (2.70158 * t - 1.70158); }, feder: u => { const t = 1 - u; return 1 - (t === 0 ? 0 : t === 1 ? 1 : -(2 ** (10 * t - 10)) * Math.sin((t * 10 - 10.75) * 2.0944)); }, huepf: u => 1 - huepf(1 - u) };
export const weich = (e, u) => (F[e] || F.linear)(u);
export const zahlen = w => (typeof w === 'number' ? [w] : Array.isArray(w) ? w : typeof w === 'string' && /^#[0-9a-f]{6}$/i.test(w) ? [1, 3, 5].map(i => parseInt(w.slice(i, i + 2), 16) / 255) : null);
const wie = (L, w) => (typeof w === 'number' ? L[0] : Array.isArray(w) ? L : '#' + L.map(v => Math.round(Math.max(0, Math.min(1, v)) * 255).toString(16).padStart(2, '0')).join(''));
const steig = (a, b, c, i) => { const v = b.z[i] - a.z[i], n = c.z[i] - b.z[i]; return v * n <= 0 ? 0 : (c.z[i] - a.z[i]) / (c.t - a.t); };
/** Wert zu einem Zeitpunkt (Bild, auch dazwischen). keys sind nach t sortiert */
export function bei(keys, t) {
  const n = keys.length; if (!n) return undefined; if (t <= keys[0].t) return keys[0].w; if (t >= keys[n - 1].t) return keys[n - 1].w; let i = 0; while (keys[i + 1].t <= t) i++; const a = keys[i], b = keys[i + 1], A = zahlen(a.w), B = zahlen(b.w); if (!A || !B || a.e === 'sprung') return a.w; const d = b.t - a.t, u = (t - a.t) / d;
  if (a.e && a.e !== 'glatt') { const v = weich(a.e, u); return wie(A.map((x, k) => x + (B[k] - x) * v), a.w); }
  const K = j => (keys[j] ? { t: keys[j].t, z: zahlen(keys[j].w) } : null), v = K(i - 1), x = K(i), y = K(i + 1), z = K(i + 2), u2 = u * u, u3 = u2 * u; return wie(A.map((p, k) => (2 * u3 - 3 * u2 + 1) * p + (u3 - 2 * u2 + u) * d * (v ? steig(v, x, y, k) : 0) + (3 * u2 - 2 * u3) * B[k] + (u3 - u2) * d * (z ? steig(x, y, z, k) : 0)), a.w);
}
/** setzt einen Schlüssel, ersetzt einen am selben Bild. Drehungen nehmen den kurzen Weg */
export function setze(spur, t, w, e) {
  t = Math.max(0, Math.round(t)); const da = spur.keys.find(k => k.t === t); if (spur.was === 'r' || spur.was === 'kamera') { const vor = spur.keys.filter(k => k.t < t).at(-1) || spur.keys.find(k => k.t > t); if (vor) { const o = spur.was === 'r' ? 0 : 3, n = nah(w.slice(o, o + 3), vor.w.slice(o, o + 3)); w = [...w.slice(0, o), ...n, ...w.slice(o + 3)]; } }
  if (da) { da.w = w; if (e) da.e = e; return da; } const k = { t, w, e: e || spur.keys.filter(q => q.t < t).at(-1)?.e || 'glatt' }; spur.keys.push(k); spur.keys.sort((a, b) => a.t - b.t); return k;
}
/** gleiche Drehung, aber mit Zahlen nah an den vorigen: 350 wird zu -10 */
export function nah(r, vor) { const rund = L => L.map((v, i) => v + Math.round((vor[i] - v) / 360) * 360), weit = L => L.reduce((s, v, i) => s + Math.abs(v - vor[i]), 0), a = rund(r), b = rund([180 - r[0], r[1] + 180, r[2] + 180]); return (weit(b) < weit(a) - .01 ? b : a).map(v => Math.round(v * 100) / 100); }
export const sek = t => Math.round(t / FPS * 1000) / 1000;
// Namen und Wege -------------------------------------------------------------------------------------------------------------
const WORT = new Set('and break do else elseif end false for function if in local nil not or repeat return then true until while continue type export'.split(' ')), SCHON = new Set('Name Parent Size Position Color Shape Material Orientation Transparency CFrame Anchored Archivable ClassName Touched Destroying Changed Mass Reflectance CanCollide CanTouch CanQuery Locked Massless Terrain CurrentCamera Gravity PrimaryPart WorldPivot Clone Destroy'.split(' ')), q = s => '"' + String(s).replace(/[\\"]/g, '\\$&').replace(/\n/g, '\\n') + '"';
const glied = n => (/^[A-Za-z_]\w*$/.test(n) && !WORT.has(n) && !SCHON.has(n) ? '.' + n : SCHON.has(n) ? `:FindFirstChild(${q(n)})` : `[${q(n)}]`);
/** Weg zu einem Teil, einer Gruppe oder einem Ding: {code, viele} */
export function weg(P, id) {
  const o = P.teile.find(x => x.id === id), g = P.gruppen.find(x => x.id === id), d = !o && !g && P.dinge.find(x => x.id === id); if (!o && !g && !d) return null; if (o?.vorlage || g?.vorlage) return null; const el = o ? o.gruppe : g ? g.an : d.an, eltern = d ? weg(P, d.an) : P.gruppen.some(x => x.id === el) ? weg(P, el) : { code: 'workspace', viele: false }; if (!eltern) return null; let ort = eltern.code; if (d && P.teile.find(x => x.id === d.an)?.form === 'figur') ort += '.Head'; if (d && P.teile.find(x => x.id === d.an)?.form === 'auto') ort += '.PrimaryPart';
  const x = o || g || d, gr = P.gruppen.some(y => y.id === el) ? el : '', G = P.gruppen.filter(y => (P.gruppen.some(w => w.id === y.an) ? y.an : '') === gr), T = P.teile.filter(y => !y.vorlage && (P.gruppen.some(w => w.id === y.gruppe) ? y.gruppe : '') === gr), L = (d ? P.dinge.filter(y => y.an === d.an) : [...G, ...T]).filter(y => y.name === x.name), i = L.indexOf(x); return i > 0 ? { code: `kind(${ort}, ${q(x.name)}, ${i + 1})`, viele: true } : { code: ort + glied(x.name), viele: eltern.viele };
}
/** Mittelpunkt einer Gruppe, um den sie sich dreht: Hauptteil oder Mitte aller Teile. H: {inGruppe} */
export function drehpunkt(P, gid, inGruppe) { const g = P.gruppen.find(x => x.id === gid), h = g?.haupt && P.teile.find(o => o.id === g.haupt); if (h) return { p: [...h.p], r: [...h.r], haupt: true }; const a = [1e9, 1e9, 1e9], b = [-1e9, -1e9, -1e9]; for (const o of inGruppe(gid)) for (let i = 0; i < 3; i++) { a[i] = Math.min(a[i], o.p[i] - o.g[i] / 2); b[i] = Math.max(b[i], o.p[i] + o.g[i] / 2); } return { p: a.map((v, i) => Math.round((v + b[i]) / 2 * 1000) / 1000), r: [0, 0, 0] }; }
const alleIn = P => { const f = gid => [...P.teile.filter(o => o.gruppe === gid && !o.vorlage), ...P.gruppen.filter(g => g.an === gid).flatMap(g => f(g.id))]; return f; };
/** Spuren, die es noch gibt und die Schlüssel haben */
const tief = (P, id) => { let n = 0, g = P.gruppen.find(x => x.id === id); if (!g) return 99; while (g && n < 50) { g = P.gruppen.find(x => x.id === g.an); n++; } return n; };
/** Reihenfolge beim Bewegen: äußere Gruppen zuerst, dann die inneren, dann einzelne Teile */
export const ordnung = (P, S) => { const T = new Map(S.map(s => [s.ziel, tief(P, s.ziel)])); return [...S].sort((a, b) => T.get(a.ziel) - T.get(b.ziel)); };
export const gute = (P, f) => ordnung(P, f.spuren).filter(s => s.keys.length && (s.ziel[0] === '@' || P.teile.some(o => o.id === s.ziel && !o.vorlage) || P.gruppen.some(g => g.id === s.ziel) || P.dinge.some(d => d.id === s.ziel)));
/** Spuren von Sachen, die es nicht mehr gibt, fliegen raus */
export function raeume(P) { const da = new Set([...P.teile, ...P.gruppen, ...P.dinge].map(x => x.id)); for (const f of P.filme) if (f.spuren.some(s => s.ziel[0] !== '@' && !da.has(s.ziel))) f.spuren = f.spuren.filter(s => s.ziel[0] === '@' || da.has(s.ziel)); }
export const brauchtSpieler = f => f.spuren.some(s => ['@kamera', '@bild', '@ton'].includes(s.ziel) && s.keys.length);
// Luau -------------------------------------------------------------------------------------------------------------------------
const zl = n => String(Math.round((+n || 0) * 1e4) / 1e4 || 0);
/** Name und Umrechnung für Luau. Zylinder liegen in Roblox entlang der X-Achse */
function luauSpur(P, s) {
  const o = P.teile.find(x => x.id === s.ziel), d = P.dinge.find(x => x.id === s.ziel), W = WAS[s.was], zyl = o?.form === 'zylinder'; let n = W ? W.n : s.was.slice(2), um = w => zahlen(w) || w; if (s.was === 'g' && zyl) um = ([x, y]) => [y, x, x]; else if (s.was === 'g' && o?.form === 'kugel') um = w => Array(3).fill(Math.min(...w)); else if (s.was === 'r' && zyl) um = ([x, y, z]) => [x, y, z + 90]; void d; return { n, um };
}
export function luauCode(P) {
  const L = P.filme.map(f => [f, gute(P, f)]).filter(([, S]) => S.length), viele = new Set(); let hat = new Set(); const drin = alleIn(P);
  const daten = L.map(([f, S]) => {
    const Z = S.map(s => {
      const { n, um } = luauSpur(P, s), w = s.ziel[0] === '@' ? null : weg(P, s.ziel); if (s.ziel[0] !== '@' && !w) return ''; if (w?.viele) viele.add(1); hat.add(s.was.startsWith('w:') ? 'w' : s.was); const g = P.gruppen.find(x => x.id === s.ziel), pv = g && drehpunkt(P, g.id, drin), kopf = w ? `Ziel = function() return ${w.code} end, ` : '';
      return `\t\t{ ${kopf}Was = ${q(n)}, ${pv && !pv.haupt && ['p', 'r'].includes(s.was) ? `Mitte = { ${pv.p.map(zl).join(', ')} }, ` : ''}Keys = {\n${s.keys.map((k, i) => { const v = um(k.w), t = typeof v === 'string' ? q(v) : typeof v === 'boolean' ? String(v) : `{ ${v.map(zl).join(', ')} }`; return `\t\t\t{ ${zl(sek(k.t))}, ${t}${i < s.keys.length - 1 && typeof v !== 'string' ? `, ${q((WEICH[k.e] || WEICH.glatt)[2])}` : ''} },`; }).join('\n')}\n\t\t} },`;
    }).filter(Boolean); return `\t[${q(f.name)}] = {\n\t\tLength = ${zl(sek(f.dauer))}, Looped = ${!!f.schleife},\n${Z.join('\n')}\n\t},`;
  });
  const da = (...k) => k.some(x => hat.has(x)), schirm = da('blende', 'text'); return `-- Filme aus der Zeitleiste. Das Studio schreibt diese Datei bei jedem Start neu.
-- So spielst du einen Film ab:
--   local Filme = require(game:GetService("ReplicatedStorage"):WaitForChild("Filme"))
--   ${L.length ? luauName(L[0][0]) : 'Filme.Name'}:Play()          vorwärts
--   ...:PlayReverse()   rückwärts, zum Beispiel um eine Tür wieder zu schließen
--   ...:Pause()  ...:Stop()  ...:AdjustSpeed(2)  ...Ended:Wait()
local RunService = game:GetService("RunService")
local TweenService = game:GetService("TweenService")
${viele.size ? `
-- das wievielte Kind mit diesem Namen
local function kind(ort, name, nr)
	for _, k in ort:GetChildren() do
		if k.Name == name then
			nr -= 1
			if nr == 0 then return k end
		end
	end
	return nil
end
` : ''}
-- Ein Schlüsselbild ist { Sekunde, Werte, Übergang bis zum nächsten }
local DATEN = {
${daten.join('\n')}
}

-- Wie steil ist die Kurve an einem Schlüsselbild?
local function steigung(a, b, c, k)
	local vor, nach = b[2][k] - a[2][k], c[2][k] - b[2][k]
	if vor * nach <= 0 then return 0 end
	return (c[2][k] - a[2][k]) / (c[1] - a[1])
end

-- Werte einer Spur zu einer Zeit. Jede Zahl wird für sich gerechnet.
local function werteBei(keys, zeit)
	local i = 1
	while keys[i + 1] and keys[i + 1][1] <= zeit do
		i += 1
	end
	local a, b = keys[i], keys[i + 1]
	if not b or zeit <= a[1] or type(a[2]) ~= "table" or a[3] == "Constant" then
		return a[2]
	end
	local dauer = b[1] - a[1]
	local u = (zeit - a[1]) / dauer
	local aus = {}
	if a[3] == "Glatt" then
		local vor, nach = keys[i - 1], keys[i + 2]
		for k, von in a[2] do
			local s1 = vor and steigung(vor, a, b, k) or 0
			local s2 = nach and steigung(a, b, nach, k) or 0
			aus[k] = (2 * u ^ 3 - 3 * u ^ 2 + 1) * von + (u ^ 3 - 2 * u ^ 2 + u) * dauer * s1
				+ (3 * u ^ 2 - 2 * u ^ 3) * b[2][k] + (u ^ 3 - u ^ 2) * dauer * s2
		end
		return aus
	end
	if a[3] ~= "Linear" then
		local stil, richtung = string.match(a[3], "(%a+) (%a+)")
		u = TweenService:GetValue(u, Enum.EasingStyle[stil], Enum.EasingDirection[richtung])
	end
	for k, von in a[2] do
		aus[k] = von + (b[2][k] - von) * u
	end
	return aus
end
${schirm ? `
-- schwarze Blende und Untertitel
local blende, text
local function schirm()
	if blende then return end
	local spieler = game:GetService("Players").LocalPlayer
	local gui = Instance.new("ScreenGui")
	gui.Name = "Film"
	gui.IgnoreGuiInset = true
	gui.ResetOnSpawn = false
	gui.DisplayOrder = 50
	blende = Instance.new("Frame")
	blende.Size = UDim2.fromScale(1, 1)
	blende.BackgroundColor3 = Color3.new(0, 0, 0)
	blende.BackgroundTransparency = 1
	blende.BorderSizePixel = 0
	blende.Parent = gui
	text = Instance.new("TextLabel")
	text.Size = UDim2.fromScale(0.9, 0.1)
	text.Position = UDim2.fromScale(0.05, 0.86)
	text.BackgroundTransparency = 1
	text.TextColor3 = Color3.new(1, 1, 1)
	text.TextStrokeTransparency = 0.3
	text.Font = Enum.Font.GothamBold
	text.TextSize = 26
	text.TextWrapped = true
	text.Text = ""
	text.Parent = gui
	gui.Parent = spieler:WaitForChild("PlayerGui")
end
` : ''}
-- Was mit den Werten passiert
local SETZE = {
	Position = function(o, w)
		if o:IsA("Model") then
			o:PivotTo(CFrame.new(w[1], w[2], w[3]) * o:GetPivot().Rotation)
		else
			o.Position = Vector3.new(w[1], w[2], w[3])
		end
	end,
	Orientation = function(o, w)
		local drehung = CFrame.fromOrientation(math.rad(w[1]), math.rad(w[2]), math.rad(w[3]))
		if o:IsA("Model") then
			o:PivotTo(CFrame.new(o:GetPivot().Position) * drehung)
		else
			o.CFrame = CFrame.new(o.Position) * drehung
		end
	end,${da('g') ? `
	Size = function(o, w)
		o.Size = Vector3.new(w[1], w[2], w[3])
	end,` : ''}${da('kamera') ? `
	Kamera = function(_, w)
		local kamera = workspace.CurrentCamera
		kamera.CameraType = Enum.CameraType.Scriptable
		kamera.CFrame = CFrame.new(w[1], w[2], w[3]) * CFrame.fromOrientation(math.rad(w[4]), math.rad(w[5]), math.rad(w[6]))
		kamera.FieldOfView = w[7]
	end,` : ''}${da('zeit') ? `
	ClockTime = function(_, w)
		game:GetService("Lighting").ClockTime = w[1] % 24
	end,` : ''}${da('blende') ? `
	Blende = function(_, w)
		schirm()
		blende.BackgroundTransparency = 1 - w[1]
	end,` : ''}${da('text') ? `
	Untertitel = function(_, w)
		schirm()
		text.Text = w
	end,` : ''}
}

-- alles andere heißt wie die Eigenschaft: Transparency, Color, Brightness, Enabled ...
local function setze(spur, o, w)
	local wie = SETZE[spur.Was]
	if wie then
		wie(o, w)
	elseif type(w) ~= "table" then
		o[spur.Was] = w
	elseif #w == 3 then
		o[spur.Was] = Color3.new(math.clamp(w[1], 0, 1), math.clamp(w[2], 0, 1), math.clamp(w[3], 0, 1))
	else
		o[spur.Was] = w[1]
	end
end

local Film = {}
Film.__index = Film

-- zeigt alles so, wie es zur jetzigen Zeit aussieht
function Film:_zeige()
	for _, spur in self._spuren do
		if spur.Was ~= "Ton" and spur.Was ~= "Marke" then
			if spur.Ziel and (spur.o == nil or spur.o and spur.o.Parent == nil) then
				local ok, o = pcall(spur.Ziel)
				spur.o = ok and o or false
				if not spur.o then warn("Film " .. self.Name .. ": Das Ziel der Spur " .. spur.Was .. " gibt es nicht mehr.") end
			end
			if spur.o ~= false then
				setze(spur, spur.o, werteBei(spur.Keys, self.TimePosition))
			end
		end
	end
end

-- Töne und Marken, über die die Zeit gerade gelaufen ist
function Film:_loeseAus(von, bis)
	for _, spur in self._spuren do
		if spur.Was == "Ton" or spur.Was == "Marke" then
			for _, key in spur.Keys do
				local dran = key[1] >= von and (key[1] < bis or key[1] == bis and bis == self.Length)
				if dran and spur.Was == "Marke" then
					if self._marken[key[2]] then self._marken[key[2]]:Fire(key[2]) end
				elseif dran then
					local ton = Instance.new("Sound")
					ton.SoundId = key[2]
					ton.Parent = game:GetService("SoundService")
					ton.Ended:Once(function() ton:Destroy() end)
					ton:Play()
				end
			end
		end
	end
end

function Film:_start(richtung)
	self:Pause()
	self._richtung = richtung
	if richtung > 0 and self.TimePosition >= self.Length then self.TimePosition = 0 end
	if richtung < 0 and self.TimePosition <= 0 then self.TimePosition = self.Length end
	self.IsPlaying = true
	self._offen = true
	self:_zeige()
	local takt = RunService:IsClient() and RunService.RenderStepped or RunService.Heartbeat
	local vorher = self.TimePosition
	self._lauf = takt:Connect(function(dt)
		self.TimePosition += (type(dt) == "number" and dt or 1 / 60) * self.Speed * self._richtung
		local ende = self._richtung > 0 and self.TimePosition >= self.Length or self._richtung < 0 and self.TimePosition <= 0
		if ende and self.Looped and self.Length > 0 then
			-- Schleife: Rest vom Ende auslösen, dann von vorn
			if self._richtung > 0 then self:_loeseAus(vorher, self.Length) end
			self.TimePosition %= self.Length
			vorher = 0
			ende = false
		end
		self.TimePosition = math.clamp(self.TimePosition, 0, self.Length)
		self:_zeige()
		if self._richtung > 0 then self:_loeseAus(vorher, self.TimePosition) end
		vorher = self.TimePosition
		if ende then
			self:Pause()
			self:_fertig()
		end
	end)
end

-- Der Film ist vorbei: Kamera, Blende und Untertitel gehen zurück, alles andere bleibt so stehen
function Film:_fertig()
	self._offen = false
${da('kamera') ? `	if self._kamera then
		workspace.CurrentCamera.CameraType = Enum.CameraType.Custom
		workspace.CurrentCamera.FieldOfView = 70
	end
` : ''}${schirm ? `	if blende and self._schirm then
		blende.BackgroundTransparency = 1
		text.Text = ""
	end
` : ''}	self._ende:Fire()
end

function Film:Play() self:_start(1) end
function Film:PlayReverse() self:_start(-1) end
function Film:Pause()
	if self._lauf then self._lauf:Disconnect() end
	self._lauf = nil
	self.IsPlaying = false
end
function Film:Stop()
	self:Pause()
	self.TimePosition = 0
	if self._offen then self:_fertig() end
end
function Film:AdjustSpeed(tempo) self.Speed = tempo end
function Film:GetMarkerReachedSignal(name)
	if not self._marken[name] then self._marken[name] = Instance.new("BindableEvent") end
	return self._marken[name].Event
end

local Filme = {}
for name, daten in DATEN do
	local film = setmetatable({ Name = name, Length = daten.Length, Looped = daten.Looped, Speed = 1, TimePosition = 0, IsPlaying = false }, Film)
	film._spuren = {}
	film._marken = {}
	film._ende = Instance.new("BindableEvent")
	film.Ended = film._ende.Event
	for _, spur in ipairs(daten) do
		table.insert(film._spuren, spur)
		if spur.Was == "Kamera" then film._kamera = true end${schirm ? `
		if spur.Was == "Blende" or spur.Was == "Untertitel" then film._schirm = true end` : ''}
		if spur.Mitte then
			local ok, o = pcall(spur.Ziel)
			if ok and o and not o.PrimaryPart then o.WorldPivot = CFrame.new(spur.Mitte[1], spur.Mitte[2], spur.Mitte[3]) end
		end
	end
	Filme[name] = film
end
return Filme
`;
}
/** Zugriff auf einen Film im Luau-Code */
export const luauName = f => (/^[A-Za-z_]\w*$/.test(f.name) && !WORT.has(f.name) ? 'Filme.' + f.name : `Filme[${q(f.name)}]`);
export const luauBeispiel = f => { const m = f.spuren.find(s => s.was === 'marke')?.keys[0]?.w; return `local ReplicatedStorage = game:GetService("ReplicatedStorage")
local Filme = require(ReplicatedStorage:WaitForChild("Filme"))
local film = ${luauName(f)}

film:Play()              -- abspielen
film.Ended:Wait()        -- warten, bis er fertig ist
print("Der Film ist zu Ende")

-- das geht auch:
-- film:PlayReverse()    rückwärts
-- film:Pause()          anhalten, Play macht weiter
-- film:Stop()           zurück auf Anfang
-- film:AdjustSpeed(2)   doppelt so schnell
-- film.Looped = true    immer wieder von vorn
${m ? `
film:GetMarkerReachedSignal(${q(m)}):Connect(function()
	print("Die Marke ist erreicht")
end)
` : ''}`; };
/** Skript, das alle Filme mit „Beim Start abspielen“ startet */
export function luauStart(P) { const L = P.filme.filter(f => f.auto && gute(P, f).length); if (!L.length) return null; const spieler = L.some(brauchtSpieler); return { lokal: spieler, code: `-- Diese Filme laufen von allein, wenn das Spiel beginnt.\nlocal Filme = require(game:GetService("ReplicatedStorage"):WaitForChild("Filme"))\n${L.map(f => `${luauName(f)}:Play()`).join('\n')}\n` }; }
// C++ ----------------------------------------------------------------------------------------------------------------------------
/** Zeilen für die Engine: F Film, Z Ziel mit Drehpunkt, S Spur, K Schlüssel. H: {UE, quat, qmal, qdreh, qinv, kennung, num, modellg, dinge} */
export function cppDaten(P, H) {
  const cm = P.cm || 25, { UE } = H, drin = alleIn(P), Z = [], z = v => zl(v), dr = r => [r[0], -r[1], -r[2]], unter = gid => P.gruppen.filter(g => g.an === gid).flatMap(g => [g.id, ...unter(g.id)]);
  for (const f of P.filme || []) {
    const S = gute(P, f); if (!S.length) continue; Z.push(['F', 'LS_' + H.kennung(f.name), z(sek(f.dauer)), f.schleife ? 1 : 0, f.auto ? 1 : 0].join('\t'));
    for (const id of new Set(S.map(s => s.ziel))) {
      const o = P.teile.find(x => x.id === id), g = P.gruppen.find(x => x.id === id), d = P.dinge.find(x => x.id === id), A = S.filter(s => s.ziel === id), N = '0,0,0'; if (o) { if (!H.num.has(id)) continue; Z.push(['Z', id, 't', N, N, '', '', H.num.get(id)].join('\t')); } else if (d) { if (!H.num.has(d.an)) continue; Z.push(['Z', id, 'd', N, N, '', '', H.num.get(d.an)].join('\t')); } else if (!g) Z.push(['Z', id, '-', N, N, '', ''].join('\t'));
      else { const pv = drehpunkt(P, id, drin), M = drin(id).filter(x => H.num.has(x.id)); if (!M.length) continue; Z.push(['Z', id, 'g', UE.p(pv.p, cm).map(z).join(), dr(pv.r).map(z).join(), pv.haupt ? H.num.get(g.haupt) : '', unter(id).join(), ...M.map(x => H.num.get(x.id))].join('\t')); }
      for (const s of A) {
        let art = { p: 'L', r: 'R', g: 'S', farbe: 'C', durch: 'O', kamera: 'V', zeit: 'T', blende: 'B', text: 'X', ton: 'N', marke: 'E' }[s.was], um = w => (s.was === 'text' ? String(w) : zahlen(w) || w); if (s.was === 'p') um = w => UE.p(w, cm); else if (s.was === 'r') um = dr; else if (s.was === 'g') um = w => UE.g(H.groesse({ ...o, g: w }), cm).map(v => v / 100); else if (s.was === 'durch') um = w => [1 - w]; else if (s.was === 'kamera') um = w => [...UE.p(w, cm), ...dr(w.slice(3, 6)), w[6]]; else if (s.was === 'ton') um = H.ton; else if (s.was === 'marke') um = H.kennung;
        else if (s.was.startsWith('w:')) { const k = H.ding(d, s.was.slice(2)); if (!k) continue; art = ['W', d.name.replace(/[\t\n]/g, ' '), k.n].join('\t'); um = k.um; }
        Z.push('S\t' + art); for (const k of s.keys) { const v = um(k.w), t = typeof v === 'string'; Z.push(['K', z(sek(k.t)), t ? 'sprung' : k.e || 'glatt', t ? v.replace(/[\t\n]/g, ' ') : v.map(z).join()].join('\t')); }
      }
    }
  }
  return Z.join('\n');
}
/** Beispiel zum Abspielen in C++ */
export const cppBeispiel = (kennung, marke) => `#include "LevelSequence.h"
#include "LevelSequencePlayer.h"
#include "LevelSequenceActor.h"

// zum Beispiel in BeginPlay oder wenn jemand eine Tür berührt
ULevelSequence* Film = LoadObject<ULevelSequence>(nullptr, TEXT("/Game/Cinematics/LS_${kennung}"));
ALevelSequenceActor* Akteur = nullptr;
ULevelSequencePlayer* Spieler = ULevelSequencePlayer::CreateLevelSequencePlayer(
    GetWorld(), Film, FMovieSceneSequencePlaybackSettings(), Akteur);
Spieler->Play();          // oder PlayReverse(), Pause(), Stop(), PlayLooping(3), SetPlayRate(2.0f)`;
