-- Befehlsleiste des Studios: führt einen Befehl in der Bauwelt aus und meldet, was sich dadurch geändert hat.
local K, WAS = ...; WAS = K.jdec(WAS)
local D, METH, ENV, wert, typeof, neuInst, NIL, workspace, game = K.D, K.METH, K.ENV, K.wert, K.typeof, K.neuInst, K.NIL, K.workspace, K.game
local T = ENV.__teile; local id = {}; for k, o in T do if not string.find(k, "/", 1, true) then id[o] = k end end
local function r4(v) return math.round(v * 1e4) / 1e4 + 0 end
local function packe(v)
	local t = typeof(v); if v == NIL or v == nil then return nil elseif t == "number" then return v == v and math.abs(v) < 1e15 and r4(v) or 0 elseif t == "boolean" or t == "string" then return v elseif t == "Color3" then return "#" .. v:ToHex() elseif t == "BrickColor" then return "#" .. v.Color:ToHex() elseif t == "Vector3" then return { r4(v.X), r4(v.Y), r4(v.Z) } elseif t == "Vector2" then return { r4(v.X), r4(v.Y) } elseif t == "EnumItem" then return v.Name elseif t == "NumberRange" then return { v.Min, v.Max }
	elseif t == "ColorSequence" then local r = {}; for _, p in v.Keypoints do r[#r + 1] = { r4(p.Time), "#" .. p.Value:ToHex() } end return r elseif t == "NumberSequence" then local r = {}; for _, p in v.Keypoints do r[#r + 1] = { r4(p.Time), r4(p.Value) } end return r end return nil
end
local function lage(c) local x, y, z, w = K.quat(c); return { r4(c.X), r4(c.Y), r4(c.Z), math.round(x * 1e6) / 1e6, math.round(y * 1e6) / 1e6, math.round(z * 1e6) / 1e6, math.round(w * 1e6) / 1e6 } end
local function extra(o, r) local d = D[o]; local t = {}; for k in d.tags or {} do t[#t + 1] = k end; table.sort(t); r.tags = #t > 0 and table.concat(t, ", ") or ""; local a = {}; for k, v in d.A or {} do a[k] = packe(v) end; r.attr = next(a) ~= nil and a or nil end
-- Was an einem Teil wichtig ist
local function teil(o) local d = D[o]; local r = { k = d.K, n = o.Name, cf = lage(o.CFrame), s = packe(o.Size), f = "#" .. o.Color:ToHex(), m = o.Material.Name, mv = wert(d, "MaterialVariant") or "", t = r4(o.Transparency), g = r4(o.Reflectance), a = o.Anchored, c = o.CanCollide, b = o.CanTouch, l = o.Massless, sch = o.CastShadow, sh = d.K == "Part" and o.Shape.Name or nil, mesh = d.K == "MeshPart" and o.MeshId or nil }; local p = wert(d, "CustomPhysicalProperties"); if p and p ~= NIL then r.ph = { r4(p.Density), r4(p.Friction), r4(p.Elasticity) } end; extra(o, r); return r end
local function ding(o, F)
	local d = D[o]; local r = { k = d.K, n = o.Name, w = {} }; for _, f in F do r.w[f] = packe(wert(d, f)) end
	if d.K == "SurfaceGui" or d.K == "BillboardGui" then local t = METH.FindFirstChildOfClass(o, "TextLabel"); if t then for _, f in { "Text", "TextColor3", "BackgroundColor3", "BackgroundTransparency" } do r.w[f] = packe(wert(D[t], f)) end end elseif d.K == "WeldConstraint" then r.A = id[o.Part0] or nil; r.B = id[o.Part1] or nil end return r
end
local function gui(o) local r = ding(o, { "Text", "TextColor3", "TextSize", "BackgroundColor3", "BackgroundTransparency", "Visible", "Image" }); local a, b = o.Position, o.Size; r.u = { r4(a.X.Scale + a.X.Offset / 960), r4(a.Y.Scale + a.Y.Offset / 540), r4(b.X.Scale + b.X.Offset / 960), r4(b.Y.Scale + b.Y.Offset / 540) }; return r end
local ORTE = { workspace, METH.GetService(game, "ReplicatedStorage"), METH.GetService(game, "ServerStorage"), METH.GetService(game, "Lighting"), METH.GetService(game, "StarterPack"), METH.GetService(game, "ServerScriptService"), METH.GetService(game, "StarterGui") }
local function wo(o) local e = o.Parent; if e == nil or e == workspace or e == workspace.Terrain then return "" elseif id[e] then return id[e] elseif e == ORTE[2] or e == ORTE[3] then return "@RS" elseif e == ORTE[4] then return "@licht" elseif e == ORTE[5] then return "@Pack" end return nil end
local nr = 0
local function alles(neu)
	local r = {}; local drin = {}
	local function geh(e, zu) for _, o in METH.GetChildren(e) do
		local d = D[o]; local k = d.K; local i = id[o]; if o == workspace.Terrain then geh(o) continue end
		if not i then if not neu then id[o] = false; geh(o, true) continue elseif i == false or zu then geh(o, i == false or zu) continue end end
		local fertig = i and WAS.ganz[i]; local z
		if fertig then local p = METH.GetPivot(o); z = { k = "Ganz", n = o.Name, cf = lage(p) }; extra(o, z) elseif METH.IsA(o, "BasePart") then z = teil(o) elseif k == "Model" or k == "Folder" or k == "Tool" or k == "Configuration" then z = { k = k == "Configuration" and "Folder" or k, n = o.Name }; if k == "Model" and o.PrimaryPart then z.pp = o.PrimaryPart end; extra(o, z) elseif WAS.dinge[k] then z = ding(o, WAS.dinge[k]) elseif METH.IsA(o, "GuiObject") and not METH.FindFirstAncestorWhichIsA(o, "BasePart") then z = gui(o) end
		if z then if not i then nr += 1; i = "neu" .. nr; id[o] = i; z.neu = true end; z.p = wo(o) or ""; r[i] = z; drin[#drin + 1] = i end
		geh(o, fertig ~= nil)
	end end
	for _, e in ORTE do geh(e) end; for _, z in r do if z.pp then z.pp = id[z.pp] or "" end end
	local L = METH.GetService(game, "Lighting"); r["@licht"] = ding(L, WAS.licht); r["@W"] = { k = "Workspace", n = "", p = "", w = { Gravity = workspace.Gravity, FallenPartsDestroyHeight = workspace.FallenPartsDestroyHeight, GlobalWind = packe(workspace.GlobalWind) } }; r["@erde"] = ding(workspace.Terrain, { "WaterColor", "WaterTransparency", "WaterWaveSize", "WaterWaveSpeed", "WaterReflectance", "PlantDryness" }); return r, drin
end
-- Dienste, die es nur im Studio gibt
local wahl = {}; for _, i in WAS.wahl do if T[i] then wahl[#wahl + 1] = T[i] end end
for _, n in { "Selection", "ChangeHistoryService" } do K.klasse(n, "Instance"); local s = neuInst(n); D[s].P.Name = n; K.setzeEltern(s, game) end
function METH.Get(o) if D[o].K ~= "Selection" then error("Get is not a valid member of " .. D[o].K, 2) end local r = {}; for _, x in wahl do if not D[x].tot then r[#r + 1] = x end end return r end
function METH.Set(o, t) if type(t) ~= "table" then error("Selection:Set braucht eine Liste, zum Beispiel {workspace.Part}", 2) end; wahl = table.clone(t) end; function METH.Add(o, t) for _, x in t do wahl[#wahl + 1] = x end end; function METH.SetWaypoint() end; function METH.TryBeginRecording() return "1" end; function METH.FinishRecording() end
local still = K.PLUS; still.schritt = function() end; K.an(still)
local vor
return function(f)
	setfenv(f, ENV); return function() vor = alles(false); f(); pcall(still.strahl, K.v3(0, 9000, 0), K.v3(0, 1, 0)); K.js_ops("\1fertig") end
end, function()
	local nach, reihe = alles(true); local neu, anders, weg = {}, {}, {}
	for _, i in reihe do local z = nach[i]; if z.neu then z.id = i; neu[#neu + 1] = z end end
	for i, a in vor or {} do local b = nach[i]; if not b then weg[#weg + 1] = i else local d = {}; for k, v in b do local x, y = v, a[k]; if type(x) == "table" then x, y = K.jenc(x), type(y) == "table" and K.jenc(y) or y end; if x ~= y then d[k] = v end end; for k in a do if b[k] == nil then d[k] = false end end; if d.w then for k, v in d.w do local x, y = v, a.w[k]; if type(x) == "table" then x, y = K.jenc(x), type(y) == "table" and K.jenc(y) or y end; if x == y then d.w[k] = nil end end end; if next(d) ~= nil then if b.k == "Ganz" and d.cf then d.alt = a.cf end; d.id = i; anders[#anders + 1] = d end end end
	local w = {}; for _, o in wahl do if id[o] then w[#w + 1] = id[o] end end; return K.jenc({ neu = neu, anders = anders, weg = weg, wahl = w })
end
