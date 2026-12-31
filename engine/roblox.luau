-- Roblox-Umgebung für Klammer: Instanzen, Datentypen, Dienste, einfache Physik. Läuft im echten Luau.
local js_frame, js_input, js_ms, js_write, js_ops, js_test, js_events, js_save, js_load, js_sleep, js_neu = ...
local PLUS -- Erweiterung fürs Studio (studio.luau), in den Übungen immer nil
local INP -- Eingaben dieses Bildes
local fmt, floor, abs, min, max, sqrt, clamp, huge = string.format, math.floor, math.abs, math.min, math.max, math.sqrt, math.clamp, math.huge
local rawtypeof, rawprint = typeof, print
local TYP = setmetatable({}, { __mode = "k" })
local function typeof(v) local t = type(v); if t == "table" then return TYP[getmetatable(v)] or "table" elseif t == "vector" then return "Vector3" end return rawtypeof(v) end
local function num(v) if v == floor(v) and abs(v) < 1e15 then return fmt("%d", v) end return (fmt("%.14g", v)) end
local function zahl(v, i, f) if type(v) ~= "number" then error(fmt("invalid argument #%d to '%s' (number expected, got %s)", i, f, typeof(v)), 3) end return v end
local function str(v)
	local t = typeof(v)
	if t == "number" then return tostring(v) elseif t == "string" then return v end
	return tostring(v)
end
local OUT = {}
local function schreibe(s, art) js_write(s .. "\n", art or 0) end
local function tabelle(v, tief, gesehen)
	if typeof(v) ~= "table" then return type(v) == "string" and '"' .. v .. '"' or str(v) end
	if gesehen[v] then return "*** cycle ***" end; gesehen[v] = true
	if next(v) == nil then return "{}" end
	local z, n = {}, #v; local ein = string.rep("   ", tief + 1)
	for i = 1, n do z[#z + 1] = ein .. "[" .. i .. "] = " .. tabelle(v[i], tief + 1, gesehen) end
	local ks = {}; for k in v do if not (type(k) == "number" and k >= 1 and k <= n and k % 1 == 0) then ks[#ks + 1] = k end end
	table.sort(ks, function(a, b) return tostring(a) < tostring(b) end)
	for _, k in ks do z[#z + 1] = ein .. '["' .. tostring(k) .. '"] = ' .. tabelle(v[k], tief + 1, gesehen) end
	gesehen[v] = nil
	return "{\n" .. table.concat(z, ",\n") .. "\n" .. string.rep("   ", tief) .. "}"
end
local function print(...) local t = table.pack(...); for i = 1, t.n do t[i] = typeof(t[i]) == "table" and getmetatable(t[i]) == nil and tabelle(t[i], 0, {}) or str(t[i]) end; schreibe(table.concat(t, " ")) end
local function warn(...) local t = table.pack(...); for i = 1, t.n do t[i] = str(t[i]) end; schreibe(table.concat(t, " "), 1) end

-- Datentypen ---------------------------------------------------------------
local Vector3, Vector2, CFrame, Color3, UDim, UDim2 = {}, {}, {}, {}, {}, {}
local function typ(name, mt) TYP[mt] = name; mt.__metatable = nil; return mt end
local V3 = typ("Vector3", {}); local V2 = typ("Vector2", {}); local CF = typ("CFrame", {}); local C3 = typ("Color3", {}); local UD = typ("UDim", {}); local U2 = typ("UDim2", {})
local function v3(x, y, z) return setmetatable({ X = x, Y = y, Z = z }, V3) end
local function will(v, t, i, f) if typeof(v) ~= t then error(fmt("invalid argument #%d%s (%s expected, got %s)", i, f and " to '" .. f .. "'" or "", t, typeof(v)), 3) end end
V3.__index = function(s, k)
	if k == "Magnitude" then return sqrt(s.X * s.X + s.Y * s.Y + s.Z * s.Z) elseif k == "Unit" then local m = s.Magnitude; return v3(s.X / m, s.Y / m, s.Z / m) end
	if V3[k] then return V3[k] end
	error(fmt("%s is not a valid member of Vector3", tostring(k)), 2)
end
V3.__newindex = function(_, k) error(fmt("%s cannot be assigned to", tostring(k)), 2) end
V3.__tostring = function(s) return num(s.X) .. ", " .. num(s.Y) .. ", " .. num(s.Z) end
V3.__add = function(a, b) will(a, "Vector3", 1); will(b, "Vector3", 2); return v3(a.X + b.X, a.Y + b.Y, a.Z + b.Z) end
V3.__sub = function(a, b) will(a, "Vector3", 1); will(b, "Vector3", 2); return v3(a.X - b.X, a.Y - b.Y, a.Z - b.Z) end
V3.__mul = function(a, b) if type(a) == "number" then return v3(a * b.X, a * b.Y, a * b.Z) elseif type(b) == "number" then return v3(a.X * b, a.Y * b, a.Z * b) end return v3(a.X * b.X, a.Y * b.Y, a.Z * b.Z) end
V3.__div = function(a, b) if type(b) == "number" then return v3(a.X / b, a.Y / b, a.Z / b) end return v3(a.X / b.X, a.Y / b.Y, a.Z / b.Z) end
V3.__unm = function(a) return v3(-a.X, -a.Y, -a.Z) end
V3.__eq = function(a, b) return a.X == b.X and a.Y == b.Y and a.Z == b.Z end
function V3.Dot(a, b) return a.X * b.X + a.Y * b.Y + a.Z * b.Z end
function V3.Cross(a, b) return v3(a.Y * b.Z - a.Z * b.Y, a.Z * b.X - a.X * b.Z, a.X * b.Y - a.Y * b.X) end
function V3.Lerp(a, b, t) return a + (b - a) * t end
Vector3.new = function(x, y, z) return v3(x and zahl(x, 1, "new") or 0, y and zahl(y, 2, "new") or 0, z and zahl(z, 3, "new") or 0) end
Vector3.zero, Vector3.one, Vector3.xAxis, Vector3.yAxis, Vector3.zAxis = v3(0, 0, 0), v3(1, 1, 1), v3(1, 0, 0), v3(0, 1, 0), v3(0, 0, 1)
local function v2(x, y) return setmetatable({ X = x, Y = y }, V2) end
V2.__index = function(s, k) if k == "Magnitude" then return sqrt(s.X * s.X + s.Y * s.Y) elseif k == "Unit" then local m = s.Magnitude; return v2(s.X / m, s.Y / m) end return V2[k] end
V2.__tostring = function(s) return num(s.X) .. ", " .. num(s.Y) end
V2.__add = function(a, b) return v2(a.X + b.X, a.Y + b.Y) end; V2.__sub = function(a, b) return v2(a.X - b.X, a.Y - b.Y) end
V2.__mul = function(a, b) if type(b) == "number" then return v2(a.X * b, a.Y * b) end return v2(a * b.X, a * b.Y) end; V2.__div = function(a, b) return v2(a.X / b, a.Y / b) end
V2.__eq = function(a, b) return a.X == b.X and a.Y == b.Y end
Vector2.new = function(x, y) return v2(x or 0, y or 0) end; Vector2.zero, Vector2.one = v2(0, 0), v2(1, 1)
-- CFrame: Position und 3x3-Drehung (Zeilen)
local function cf(x, y, z, a, b, c, d, e, f, g, h, i) return setmetatable({ x, y, z, a, b, c, d, e, f, g, h, i }, CF) end
CF.__index = function(s, k)
	if k == "Position" or k == "p" then return v3(s[1], s[2], s[3]) elseif k == "X" then return s[1] elseif k == "Y" then return s[2] elseif k == "Z" then return s[3]
	elseif k == "LookVector" then return v3(-s[6], -s[9], -s[12]) elseif k == "RightVector" then return v3(s[4], s[7], s[10]) elseif k == "UpVector" then return v3(s[5], s[8], s[11])
	elseif k == "Rotation" then return cf(0, 0, 0, s[4], s[5], s[6], s[7], s[8], s[9], s[10], s[11], s[12]) end
	return CF[k]
end
local function dreh(s, v) return v3(s[4] * v.X + s[5] * v.Y + s[6] * v.Z, s[7] * v.X + s[8] * v.Y + s[9] * v.Z, s[10] * v.X + s[11] * v.Y + s[12] * v.Z) end
local function rueck(s, v) return v3(s[4] * v.X + s[7] * v.Y + s[10] * v.Z, s[5] * v.X + s[8] * v.Y + s[11] * v.Z, s[6] * v.X + s[9] * v.Y + s[12] * v.Z) end
CF.__mul = function(a, b)
	if typeof(b) == "Vector3" then return dreh(a, b) + a.Position end
	will(b, "CFrame", 2); local p = dreh(a, v3(b[1], b[2], b[3])); local r = {}
	for i = 0, 2 do for j = 0, 2 do r[i * 3 + j + 1] = a[4 + i * 3] * b[4 + j] + a[5 + i * 3] * b[7 + j] + a[6 + i * 3] * b[10 + j] end end
	return cf(a[1] + p.X, a[2] + p.Y, a[3] + p.Z, table.unpack(r))
end
CF.__add = function(a, v) return cf(a[1] + v.X, a[2] + v.Y, a[3] + v.Z, a[4], a[5], a[6], a[7], a[8], a[9], a[10], a[11], a[12]) end
CF.__sub = function(a, v) return a + -v end
CF.__eq = function(a, b) for i = 1, 12 do if a[i] ~= b[i] then return false end end return true end
CF.__tostring = function(s) local t = {}; for i = 1, 12 do t[i] = num(s[i]) end return table.concat(t, ", ") end
function CF.Inverse(s) local p = rueck(s, v3(-s[1], -s[2], -s[3])); return cf(p.X, p.Y, p.Z, s[4], s[7], s[10], s[5], s[8], s[11], s[6], s[9], s[12]) end
function CF.PointToWorldSpace(s, v) return s * v end; function CF.PointToObjectSpace(s, v) return rueck(s, v - s.Position) end; function CF.VectorToWorldSpace(s, v) return dreh(s, v) end; function CF.VectorToObjectSpace(s, v) return rueck(s, v) end
function CF.ToWorldSpace(a, b) return a * b end; function CF.ToObjectSpace(a, b) return a:Inverse() * b end
function CF.ToEulerAnglesXYZ(s) return math.atan2(-s[9], s[12]), math.asin(clamp(s[6], -1, 1)), math.atan2(-s[5], s[4]) end; CF.ToOrientation = CF.ToEulerAnglesXYZ
local function achse(ax, w) local c, s, t = math.cos(w), math.sin(w), 1 - math.cos(w); local x, y, z = ax.X, ax.Y, ax.Z; return cf(0, 0, 0, t * x * x + c, t * x * y - s * z, t * x * z + s * y, t * x * y + s * z, t * y * y + c, t * y * z - s * x, t * x * z - s * y, t * y * z + s * x, t * z * z + c) end
local function schau(p, z, auf)
	local d = z - p; if d.Magnitude < 1e-6 then return cf(p.X, p.Y, p.Z, 1, 0, 0, 0, 1, 0, 0, 0, 1) end
	d = d.Unit; auf = auf or v3(0, 1, 0); local r = d:Cross(auf); if r.Magnitude < 1e-5 then r = v3(1, 0, 0) end; r = r.Unit; local u = r:Cross(d); return cf(p.X, p.Y, p.Z, r.X, u.X, -d.X, r.Y, u.Y, -d.Y, r.Z, u.Z, -d.Z)
end
CFrame.new = function(a, b, c, ...)
	if a == nil then return cf(0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1) end
	if typeof(a) == "Vector3" then if typeof(b) == "Vector3" then return schau(a, b) end return cf(a.X, a.Y, a.Z, 1, 0, 0, 0, 1, 0, 0, 0, 1) end
	zahl(a, 1, "new"); if select("#", ...) >= 9 then return cf(a, b, c, ...) end; if select("#", ...) == 4 then local x, y, z, w = ...; local n = math.sqrt(x * x + y * y + z * z + w * w); if n < 1e-9 then x, y, z, w = 0, 0, 0, 1 else x, y, z, w = x / n, y / n, z / n, w / n end; return cf(a, b, c, 1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w), 2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w), 2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)) end return cf(a, zahl(b, 2, "new"), zahl(c, 3, "new"), 1, 0, 0, 0, 1, 0, 0, 0, 1)
end
CFrame.identity = CFrame.new(); CFrame.lookAt = schau; CFrame.fromAxisAngle = function(a, w) return achse(a.Unit, w) end
CFrame.Angles = function(x, y, z) return achse(v3(1, 0, 0), x or 0) * achse(v3(0, 1, 0), y or 0) * achse(v3(0, 0, 1), z or 0) end; CFrame.fromEulerAnglesXYZ = CFrame.Angles
CFrame.fromOrientation = function(x, y, z) return achse(v3(0, 1, 0), y) * achse(v3(1, 0, 0), x) * achse(v3(0, 0, 1), z) end; CFrame.fromEulerAnglesYXZ = CFrame.fromOrientation
local function quat(s)
	local a, b, c, d, e, f, g, h, i = s[4], s[5], s[6], s[7], s[8], s[9], s[10], s[11], s[12]; local t = a + e + i
	if t > 0 then local k = 0.5 / sqrt(t + 1); return (h - f) * k, (c - g) * k, (d - b) * k, 0.25 / k
	elseif a > e and a > i then local k = 2 * sqrt(max(1e-9, 1 + a - e - i)); return 0.25 * k, (b + d) / k, (c + g) / k, (h - f) / k
	elseif e > i then local k = 2 * sqrt(max(1e-9, 1 + e - a - i)); return (b + d) / k, 0.25 * k, (f + h) / k, (c - g) / k end
	local k = 2 * sqrt(max(1e-9, 1 + i - a - e)); return (c + g) / k, (f + h) / k, 0.25 * k, (d - b) / k
end
local function ausquat(x, y, z, w, p) return cf(p.X, p.Y, p.Z, 1 - 2 * (y * y + z * z), 2 * (x * y - z * w), 2 * (x * z + y * w), 2 * (x * y + z * w), 1 - 2 * (x * x + z * z), 2 * (y * z - x * w), 2 * (x * z - y * w), 2 * (y * z + x * w), 1 - 2 * (x * x + y * y)) end
function CF.Lerp(a, b, t)
	local x, y, z, w = quat(a); local X, Y, Z, W = quat(b); local d = x * X + y * Y + z * Z + w * W; if d < 0 then X, Y, Z, W = -X, -Y, -Z, -W end
	x, y, z, w = x + (X - x) * t, y + (Y - y) * t, z + (Z - z) * t, w + (W - w) * t; local l = sqrt(x * x + y * y + z * z + w * w); return ausquat(x / l, y / l, z / l, w / l, a.Position:Lerp(b.Position, t))
end
local function c3(r, g, b) return setmetatable({ R = r, G = g, B = b }, C3) end
C3.__index = C3; C3.__eq = function(a, b) return abs(a.R - b.R) < 1e-4 and abs(a.G - b.G) < 1e-4 and abs(a.B - b.B) < 1e-4 end; C3.__tostring = function(s) return num(s.R) .. ", " .. num(s.G) .. ", " .. num(s.B) end
local function byte(v) return clamp(floor(v * 255 + 0.5), 0, 255) end
function C3.ToHex(s) return fmt("%02x%02x%02x", byte(s.R), byte(s.G), byte(s.B)) end; function C3.Lerp(a, b, t) return c3(a.R + (b.R - a.R) * t, a.G + (b.G - a.G) * t, a.B + (b.B - a.B) * t) end
Color3.new = function(r, g, b) return c3(r or 0, g or 0, b or 0) end; Color3.fromRGB = function(r, g, b) return c3((r or 0) / 255, (g or 0) / 255, (b or 0) / 255) end
Color3.fromHSV = function(h, s, v) local i = floor(h * 6) % 6; local f = h * 6 - floor(h * 6); local p, q, t = v * (1 - s), v * (1 - f * s), v * (1 - (1 - f) * s); local r = ({ { v, t, p }, { q, v, p }, { p, v, t }, { p, q, v }, { t, p, v }, { v, p, q } })[i + 1]; return c3(r[1], r[2], r[3]) end
Color3.fromHex = function(h) h = h:gsub("#", ""); return Color3.fromRGB(tonumber(h:sub(1, 2), 16), tonumber(h:sub(3, 4), 16), tonumber(h:sub(5, 6), 16)) end
local BC = typ("BrickColor", {}); BC.__index = BC; BC.__tostring = function(s) return s.Name end; BC.__eq = function(a, b) return a.Name == b.Name end
local BRICK = { ["Bright red"] = { 196, 40, 28 }, ["Bright blue"] = { 13, 105, 172 }, ["Bright yellow"] = { 245, 205, 48 }, ["Bright green"] = { 75, 151, 75 }, ["Bright orange"] = { 218, 133, 65 }, ["Really red"] = { 255, 0, 0 }, ["Really blue"] = { 0, 0, 255 }, ["Really black"] = { 17, 17, 17 }, ["Lime green"] = { 0, 255, 0 }, ["New Yeller"] = { 255, 255, 0 }, ["Hot pink"] = { 255, 0, 191 }, ["Medium stone grey"] = { 163, 162, 165 }, ["Dark stone grey"] = { 99, 95, 98 }, White = { 242, 243, 243 }, Black = { 27, 42, 53 }, ["Institutional white"] = { 248, 248, 248 }, ["Toothpaste"] = { 0, 255, 255 }, ["Magenta"] = { 170, 0, 170 }, ["Gold"] = { 239, 184, 56 }, ["Cyan"] = { 4, 175, 236 } }
local BrickColor = {}; BrickColor.new = function(n) local c = BRICK[n]; if not c then n = "Medium stone grey"; c = BRICK[n] end return setmetatable({ Name = n, Color = Color3.fromRGB(c[1], c[2], c[3]) }, BC) end
BrickColor.random = function() local n = {}; for k in BRICK do n[#n + 1] = k end; table.sort(n); return BrickColor.new(n[math.random(#n)]) end
for _, n in { "Red", "Blue", "Yellow", "Green" } do BrickColor[n] = function() return BrickColor.new("Bright " .. n:lower()) end end
UD.__index = UD; UD.__tostring = function(s) return num(s.Scale) .. ", " .. num(s.Offset) end; UDim.new = function(a, b) return setmetatable({ Scale = a or 0, Offset = b or 0 }, UD) end
UD.__eq = function(a, b) return a.Scale == b.Scale and a.Offset == b.Offset end; UD.__add = function(a, b) return UDim.new(a.Scale + b.Scale, a.Offset + b.Offset) end; U2.__eq = function(a, b) return a.X == b.X and a.Y == b.Y end
U2.__index = function(s, k) if k == "Width" then return s.X elseif k == "Height" then return s.Y end return U2[k] end; U2.__tostring = function(s) return "{" .. tostring(s.X) .. "}, {" .. tostring(s.Y) .. "}" end; U2.__eq = function(a, b) return a.X.Scale == b.X.Scale and a.X.Offset == b.X.Offset and a.Y.Scale == b.Y.Scale and a.Y.Offset == b.Y.Offset end
UDim2.new = function(a, b, c, d) if typeof(a) == "UDim" then return setmetatable({ X = a, Y = b }, U2) end return setmetatable({ X = UDim.new(a, b), Y = UDim.new(c, d) }, U2) end
UDim2.fromScale = function(a, b) return UDim2.new(a, 0, b, 0) end; UDim2.fromOffset = function(a, b) return UDim2.new(0, a, 0, b) end
function U2.Lerp(a, b, t) local function l(x, y) return x + (y - x) * t end return UDim2.new(l(a.X.Scale, b.X.Scale), l(a.X.Offset, b.X.Offset), l(a.Y.Scale, b.Y.Scale), l(a.Y.Offset, b.Y.Offset)) end
U2.__add = function(a, b) return UDim2.new(a.X.Scale + b.X.Scale, a.X.Offset + b.X.Offset, a.Y.Scale + b.Y.Scale, a.Y.Offset + b.Y.Offset) end
local EI = typ("EnumItem", {}); EI.__tostring = function(s) return "Enum." .. s.EnumType .. "." .. s.Name end; EI.__index = EI; EI.__eq = function(a, b) return a.Name == b.Name and a.EnumType == b.EnumType end
local Enum = setmetatable({}, { __index = function(t, k) local e = setmetatable({}, { __index = function(q, n)
	if k == "Material" and not ("Plastic SmoothPlastic Neon Wood WoodPlanks Marble Slate Concrete Granite Brick Pebble Cobblestone Rock Sandstone Basalt CrackedLava Limestone Pavement CorrodedMetal DiamondPlate Foil Metal Grass LeafyGrass Sand Fabric Snow Mud Ground Asphalt Salt Ice Glacier Glass ForceField Air Water"):find("%f[%w]" .. n .. "%f[%W]") then error(n .. " is not a valid member of \"Enum.Material\"", 2) end
	local i = setmetatable({ Name = n, EnumType = k, Value = 0 }, EI); rawset(q, n, i); return i end }); rawset(t, k, e); return e end })
local TI = typ("TweenInfo", {}); TI.__index = TI; local TweenInfo = { new = function(t, s, d, r, u, v) return setmetatable({ Time = t or 1, EasingStyle = s or Enum.EasingStyle.Quad, EasingDirection = d or Enum.EasingDirection.Out, RepeatCount = r or 0, Reverses = u or false, DelayTime = v or 0 }, TI) end }
local NS = typ("NumberRange", {}); NS.__index = NS; local NumberRange = { new = function(a, b) return setmetatable({ Min = a, Max = b or a }, NS) end }
local CS = typ("ColorSequence", {}); CS.__index = CS; local ColorSequence = { new = function(a, b) return setmetatable({ a = a, b = typeof(b) == "Color3" and b or a }, CS) end }
local NSQ = typ("NumberSequence", {}); NSQ.__index = NSQ; local NumberSequence = { new = function(a, b) return setmetatable({ a = a, b = b or a }, NSQ) end }
local RD = typ("Random", {}); RD.__index = RD; local Random = { new = function(s) return setmetatable({ s = (s or (js_test and 7 or floor(js_ms() * 1000))) % 4294967296 }, RD) end }
local function rnd(r) r.s = (r.s * 1664525 + 1013904223) % 4294967296; return r.s / 4294967296 end
function RD.NextNumber(r, a, b) return (a or 0) + rnd(r) * ((b or 1) - (a or 0)) end; function RD.NextInteger(r, a, b) return a + floor(rnd(r) * (b - a + 1)) end
local RP = typ("RaycastParams", {}); RP.__index = RP; local RaycastParams = { new = function() return setmetatable({ FilterDescendantsInstances = {}, FilterType = Enum.RaycastFilterType.Exclude }, RP) end }
local DateTime = { now = function() return { UnixTimestamp = floor(1.8e9 + js_ms() / 1000) } end }

local D = setmetatable({}, { __mode = "k" })
-- Ablaufplaner --------------------------------------------------------------
local jetzt, plan, reihe, fehlerfang, laeuft = 0, {}, 0, nil, true
local task = {}
local function weiter(co, ...)
	if coroutine.status(co) == "dead" then return end; if PLUS then local k = PLUS.ZU[co]; if k and D[k].tot then return end end
	local ok, e = coroutine.resume(co, ...)
	if not ok then local spur = debug.traceback(co); fehlerfang(e, spur) end
end
local function neu(f, ...) if type(f) == "thread" then return f end; if type(f) ~= "function" then error("missing argument #1 (function or thread expected)", 3) end; local co = coroutine.create(f); if PLUS then PLUS.ZU[co] = PLUS.ZU[coroutine.running()] end return co end
local function planen(co, t, ...) reihe += 1; plan[#plan + 1] = { co = co, t = t, n = reihe, a = table.pack(...) } end
task.wait = function(t) t = max(t or 0, 0); local co = coroutine.running(); if t ~= t then t = 0 end; local st = jetzt; planen(co, jetzt + max(t, 1 / 120)); coroutine.yield(); return jetzt - st end
task.spawn = function(f, ...) local co = neu(f); weiter(co, ...); return co end
task.defer = function(f, ...) local co = neu(f); planen(co, jetzt, ...); return co end
task.delay = function(t, f, ...) local co = neu(f); planen(co, jetzt + max(t or 0, 0), ...); return co end
task.cancel = function(co) for i = #plan, 1, -1 do if plan[i].co == co then table.remove(plan, i) end end; pcall(coroutine.close, co) end
local function faellig()
	local r = {}; for i = #plan, 1, -1 do if plan[i].t <= jetzt + 1e-9 then r[#r + 1] = table.remove(plan, i) end end
	table.sort(r, function(a, b) return a.t < b.t or (a.t == b.t and a.n < b.n) end); for _, p in r do weiter(p.co, table.unpack(p.a, 1, p.a.n)) end
end
local SG, CN = typ("RBXScriptSignal", {}), typ("RBXScriptConnection", {}); SG.__index = SG; CN.__index = CN; SG.__tostring = function() return "Signal" end
local function signal() return setmetatable({ l = {}, w = {} }, SG) end
function SG.Connect(s, f) if s == nil or getmetatable(s) ~= SG then error("Expected ':' not '.' calling member function Connect", 2) end; if type(f) ~= "function" then error("Attempt to connect failed: Passed value is not a function", 2) end; local c = setmetatable({ s = s, f = f, Connected = true }, CN); if PLUS then c.k = PLUS.ZU[coroutine.running()] end; s.l[#s.l + 1] = c; return c end
function SG.Once(s, f) local c; c = SG.Connect(s, function(...) c:Disconnect(); f(...) end); return c end
function SG.Wait(s) s.w[#s.w + 1] = coroutine.running(); return coroutine.yield() end
function CN.Disconnect(c) c.Connected = false; local i = table.find(c.s.l, c); if i then table.remove(c.s.l, i) end end
local function feuer(s, ...)
	if not s then return end; local w = s.w; if #w > 0 then s.w = {}; for _, co in w do weiter(co, ...) end end
	if #s.l > 0 then for _, c in table.clone(s.l) do if c.Connected and not (c.k and D[c.k].tot) then local co = coroutine.create(c.f); if c.k then PLUS.ZU[co] = c.k end; weiter(co, ...) end end end
end

-- Instanzen -----------------------------------------------------------------
local INST = typ("Instance", {}); local METH, KLASSEN = {}, {}; local nid = 0
local schmutzig, weg, teile, guineu, guiweg = {}, {}, {}, {}, {}; local DATAMODEL, workspace
local function klasse(n, eltern, props, evs) local k = { Name = n, P = {}, E = {}, eltern = eltern, ist = {} }; if eltern then local e = KLASSEN[eltern]; for a, b in e.P do k.P[a] = b end; for a, b in e.E do k.E[a] = b end; for a in e.ist do k.ist[a] = true end end; k.ist[n] = true; for a, b in props or {} do k.P[a] = b end; for _, b in evs or {} do k.E[b] = true end; KLASSEN[n] = k end
local NIL = {}; local v0, weiss = v3(0, 0, 0), c3(1, 1, 1); local grau = Color3.fromRGB(163, 162, 165)
klasse("Instance", nil, { Name = "Instance", Archivable = true }, { "Changed", "ChildAdded", "ChildRemoved", "DescendantAdded", "DescendantRemoving", "Destroying", "AncestryChanged" })
for _, n in { "Folder", "Script", "LocalScript", "ModuleScript", "ServerScriptService", "ServerStorage", "ReplicatedStorage", "ReplicatedFirst", "StarterGui", "StarterPack", "StarterPlayer", "StarterPlayerScripts", "StarterCharacterScripts", "SoundService", "Chat", "Teams", "PlayerGui", "Backpack", "PlayerScripts", "DataModel", "Weld", "WeldConstraint", "Debris", "TweenService", "HttpService", "CollectionService", "DataStoreService", "MarketplaceService", "TextChatService", "GuiService", "PhysicsService", "PathfindingService", "Animator", "BadgeService", "TeleportService" } do klasse(n, "Instance") end
klasse("Model", "Instance", { PrimaryPart = NIL }); klasse("Workspace", "Model", { Gravity = 196.2, CurrentCamera = NIL, FallenPartsDestroyHeight = -500 })
klasse("BasePart", "Instance", { Position = v0, Size = v3(4, 1, 2), CFrame = CFrame.new(), Color = grau, BrickColor = BrickColor.new("Medium stone grey"), Anchored = false, CanCollide = true, CanTouch = true, CanQuery = true, Transparency = 0, Reflectance = 0, Material = Enum.Material.Plastic, Orientation = v0, Rotation = v0, Velocity = v0, AssemblyLinearVelocity = v0, AssemblyAngularVelocity = v0, CastShadow = true, Massless = false, Locked = false, TopSurface = Enum.SurfaceType.Smooth, BottomSurface = Enum.SurfaceType.Smooth, CollisionGroup = "Default" }, { "Touched", "TouchEnded" })
klasse("Part", "BasePart", { Shape = Enum.PartType.Block }); klasse("WedgePart", "BasePart"); klasse("TrussPart", "BasePart"); klasse("MeshPart", "BasePart"); klasse("SpawnLocation", "Part", { Size = v3(12, 1, 12), Anchored = true, Enabled = true, Neutral = true, Duration = 0 }); klasse("Seat", "Part")
klasse("Humanoid", "Instance", { Health = 100, MaxHealth = 100, WalkSpeed = 16, JumpPower = 50, JumpHeight = 7.2, UseJumpPower = true, MoveDirection = v0, Jump = false, DisplayName = "", AutoRotate = true, HipHeight = 0 }, { "Died", "HealthChanged", "Jumping", "Running", "MoveToFinished", "Touched" })
klasse("Player", "Instance", { Character = NIL, UserId = 1, DisplayName = "Spieler", Team = NIL, AccountAge = 365, RespawnTime = 3 }, { "CharacterAdded", "CharacterRemoving", "Chatted" })
klasse("Players", "Instance", { LocalPlayer = NIL, MaxPlayers = 10, RespawnTime = 3, CharacterAutoLoads = true }, { "PlayerAdded", "PlayerRemoving" })
klasse("Lighting", "Instance", { ClockTime = 14, TimeOfDay = "14:00:00", Brightness = 2, Ambient = c3(0.5, 0.5, 0.5), OutdoorAmbient = c3(0.5, 0.5, 0.5), FogEnd = 100000, FogStart = 0, FogColor = c3(0.75, 0.75, 0.75), GlobalShadows = true, ExposureCompensation = 0, GeographicLatitude = 0 })
klasse("RunService", "Instance", {}, { "Heartbeat", "RenderStepped", "Stepped", "PreRender", "PreSimulation", "PostSimulation" }); klasse("UserInputService", "Instance", { KeyboardEnabled = true, TouchEnabled = false, MouseEnabled = true, GamepadEnabled = false, MouseBehavior = Enum.MouseBehavior.Default }, { "InputBegan", "InputEnded", "InputChanged", "JumpRequest" }); klasse("ContextActionService", "Instance")
klasse("Camera", "Instance", { CFrame = CFrame.new(0, 12, 24), FieldOfView = 70, CameraType = Enum.CameraType.Custom, CameraSubject = NIL, Focus = CFrame.new(), ViewportSize = v2(960, 540) })
klasse("ValueBase", "Instance"); for n, v in { IntValue = 0, NumberValue = 0, StringValue = "", BoolValue = false, ObjectValue = NIL, Vector3Value = v0, Color3Value = weiss, CFrameValue = CFrame.new() } do klasse(n, "ValueBase", { Value = v }) end
klasse("RemoteEvent", "Instance", {}, { "OnServerEvent", "OnClientEvent" }); klasse("BindableEvent", "Instance", {}, { "Event" }); klasse("RemoteFunction", "Instance", { OnServerInvoke = NIL, OnClientInvoke = NIL }); klasse("BindableFunction", "Instance", { OnInvoke = NIL })
klasse("ClickDetector", "Instance", { MaxActivationDistance = 32 }, { "MouseClick", "MouseHoverEnter", "MouseHoverLeave" }); klasse("ProximityPrompt", "Instance", { ActionText = "Interact", ObjectText = "", HoldDuration = 0, MaxActivationDistance = 10, Enabled = true, KeyboardKeyCode = Enum.KeyCode.E, RequiresLineOfSight = true }, { "Triggered", "PromptShown", "PromptHidden" })
klasse("Light", "Instance", { Brightness = 1, Color = weiss, Enabled = true, Shadows = false }); klasse("PointLight", "Light", { Range = 8 }); klasse("SpotLight", "Light", { Range = 16, Angle = 90 }); klasse("SurfaceLight", "Light", { Range = 16 })
klasse("ParticleEmitter", "Instance", { Rate = 20, Enabled = true, Color = ColorSequence.new(weiss), Lifetime = NumberRange.new(5, 10), Speed = NumberRange.new(5), Size = NumberSequence.new(1), Texture = "", LightEmission = 0, SpreadAngle = v2(0, 0), Transparency = NumberSequence.new(0) }); klasse("Fire", "Instance", { Size = 5, Heat = 9, Color = c3(0.93, 0.54, 0.28), Enabled = true }); klasse("Smoke", "Instance", { Size = 1, Enabled = true }); klasse("Sparkles", "Instance", { Enabled = true })
klasse("Sound", "Instance", { SoundId = "", Volume = 0.5, Looped = false, Playing = false, PlaybackSpeed = 1, TimeLength = 0 }, { "Ended" }); klasse("Attachment", "Instance", { Position = v0, CFrame = CFrame.new() }); klasse("Decal", "Instance", { Texture = "", Color3 = weiss, Face = Enum.NormalId.Front, Transparency = 0 }); klasse("SpecialMesh", "Instance", { MeshType = Enum.MeshType.Head, Scale = v3(1, 1, 1) }); klasse("Tool", "Model", { RequiresHandle = true, ToolTip = "", Enabled = true }, { "Activated", "Equipped", "Unequipped" }); klasse("Accessory", "Instance"); klasse("Team", "Instance", { TeamColor = BrickColor.new("White") }); klasse("Sky", "Instance"); klasse("Atmosphere", "Instance", { Density = 0.3, Color = weiss, Haze = 0 }); klasse("BloomEffect", "Instance", { Intensity = 1, Size = 24, Threshold = 2, Enabled = true }); klasse("Animation", "Instance", { AnimationId = "" }); klasse("ForceField", "Instance", { Visible = true }); klasse("BodyVelocity", "Instance", { Velocity = v0, MaxForce = v0 }); klasse("Trail", "Instance"); klasse("Beam", "Instance"); klasse("Terrain", "Instance"); klasse("Tween", "Instance", {}, { "Completed" }); klasse("Highlight", "Instance", { FillColor = Color3.new(1, 0, 0), OutlineColor = weiss, FillTransparency = 0.5, Adornee = NIL, Enabled = true }); klasse("PlayerModule", "Instance"); klasse("SelectionBox", "Instance", { Adornee = NIL })
klasse("GuiBase", "Instance"); klasse("ScreenGui", "GuiBase", { Enabled = true, ResetOnSpawn = true, IgnoreGuiInset = false, DisplayOrder = 0, ZIndexBehavior = Enum.ZIndexBehavior.Sibling }); klasse("BillboardGui", "GuiBase", { Enabled = true, Size = UDim2.new(0, 200, 0, 50), StudsOffset = v0, Adornee = NIL, AlwaysOnTop = false, MaxDistance = 0 }); klasse("SurfaceGui", "GuiBase", { Enabled = true, Face = Enum.NormalId.Front })
klasse("GuiObject", "GuiBase", { Position = UDim2.new(), Size = UDim2.new(0, 100, 0, 100), AnchorPoint = v2(0, 0), BackgroundColor3 = grau, BackgroundTransparency = 0, BorderSizePixel = 1, BorderColor3 = Color3.fromRGB(27, 42, 53), Visible = true, ZIndex = 1, LayoutOrder = 0, Rotation = 0, ClipsDescendants = false, Active = false, AutomaticSize = Enum.AutomaticSize.None, AbsoluteSize = v2(100, 100), AbsolutePosition = v2(0, 0) }, { "MouseEnter", "MouseLeave", "InputBegan", "InputEnded" })
klasse("Frame", "GuiObject"); klasse("ScrollingFrame", "GuiObject", { CanvasSize = UDim2.new(0, 0, 2, 0), ScrollBarThickness = 12, AutomaticCanvasSize = Enum.AutomaticSize.None }); klasse("CanvasGroup", "GuiObject", { GroupTransparency = 0 })
klasse("GuiText", "GuiObject", { Text = "Label", TextColor3 = c3(0.1, 0.1, 0.1), TextSize = 14, TextScaled = false, Font = Enum.Font.SourceSans, TextWrapped = false, TextXAlignment = Enum.TextXAlignment.Center, TextYAlignment = Enum.TextYAlignment.Center, TextTransparency = 0, TextStrokeTransparency = 1, TextStrokeColor3 = c3(0, 0, 0), RichText = false, FontFace = NIL })
klasse("TextLabel", "GuiText"); klasse("TextButton", "GuiText", { Text = "Button", AutoButtonColor = true, Modal = false }, { "MouseButton1Click", "MouseButton1Down", "MouseButton1Up", "Activated", "MouseButton2Click" }); klasse("TextBox", "GuiText", { Text = "TextBox", PlaceholderText = "", ClearTextOnFocus = true }, { "FocusLost", "Focused" }); klasse("ImageLabel", "GuiObject", { Image = "", ImageColor3 = weiss, ImageTransparency = 0 }); klasse("ImageButton", "ImageLabel", {}, { "MouseButton1Click", "Activated" })
klasse("UICorner", "Instance", { CornerRadius = UDim.new(0, 8) }); klasse("UIStroke", "Instance", { Color = c3(0, 0, 0), Thickness = 1, Transparency = 0, ApplyStrokeMode = Enum.ApplyStrokeMode.Contextual }); klasse("UIPadding", "Instance", { PaddingLeft = UDim.new(), PaddingRight = UDim.new(), PaddingTop = UDim.new(), PaddingBottom = UDim.new() }); klasse("UIListLayout", "Instance", { Padding = UDim.new(), FillDirection = Enum.FillDirection.Vertical, HorizontalAlignment = Enum.HorizontalAlignment.Left, VerticalAlignment = Enum.VerticalAlignment.Top, SortOrder = Enum.SortOrder.Name }); klasse("UIGridLayout", "Instance", { CellSize = UDim2.new(0, 100, 0, 100), CellPadding = UDim2.new(0, 5, 0, 5), SortOrder = Enum.SortOrder.Name, HorizontalAlignment = Enum.HorizontalAlignment.Left }); klasse("UIGradient", "Instance", { Color = ColorSequence.new(weiss), Rotation = 0 }); klasse("UIScale", "Instance", { Scale = 1 }); klasse("UIAspectRatioConstraint", "Instance", { AspectRatio = 1 }); klasse("UITextSizeConstraint", "Instance", { MaxTextSize = 100, MinTextSize = 1 })
local function pfad(o) local d = D[o]; local t = {}; while o and D[o] and D[o].K ~= "DataModel" do table.insert(t, 1, D[o].P.Name or D[o].K); o = D[o].Parent end return table.concat(t, ".") end
local function unter(o, a) local p = D[o] and D[o].Parent; while p do if p == a then return true end; p = D[p].Parent end return false end
local function istGui(d) return KLASSEN[d.K].ist.GuiBase or d.K:sub(1, 2) == "UI" end
local function anmelden(o, da)
	local d = D[o]; if PLUS then PLUS.anmelden(o, d, da) end
	if KLASSEN[d.K].ist.BasePart then if da and not teile[o] then teile[o] = d; schmutzig[o] = d elseif not da and teile[o] then teile[o] = nil; weg[#weg + 1] = d.id; schmutzig[o] = nil end end
	if istGui(d) then guineu.x = true end
	if (d.K == "PointLight" or d.K == "ParticleEmitter" or d.K == "Fire" or d.K == "SpotLight" or d.K == "Smoke" or d.K == "Sparkles") and d.Parent and D[d.Parent] and teile[d.Parent] then schmutzig[d.Parent] = D[d.Parent] end
	for _, c in d.C do anmelden(c, da) end
end
local function setzeEltern(o, p)
	local d = D[o]; if d.tot and p then error(fmt("The Parent property of %s is locked, current parent: NULL, new parent %s", d.P.Name, D[p].P.Name), 3) end
	if d.Parent == p then return end; if p and (p == o or unter(p, o)) then error("Attempt to set parent of " .. pfad(o) .. " to " .. pfad(p) .. " would result in circular reference", 3) end
	local alt = d.Parent; if alt then local c = D[alt].C; local i = table.find(c, o); if i then table.remove(c, i) end; d.Parent = nil; if D[alt].S.ChildRemoved then feuer(D[alt].S.ChildRemoved, o) end end
	d.Parent = p; if p then local c = D[p].C; c[#c + 1] = o end; anmelden(o, p ~= nil and (p == workspace or unter(p, workspace)))
	if p then feuer(D[p].S.ChildAdded, o); local q = p; while q do feuer(D[q].S.DescendantAdded, o); q = D[q].Parent end end
	if d.S["Parent!"] then feuer(d.S["Parent!"]) end; feuer(d.S.AncestryChanged, o, p)
end
local function neuInst(k) nid += 1; local o = setmetatable({}, INST); D[o] = { K = k, P = { Name = k }, C = {}, S = {}, A = {}, id = nid, o = o }; return o end
local AUTO = { Velocity = "AssemblyLinearVelocity" }
local function orient(c) local x, y, z = math.asin(clamp(-c[9], -1, 1)), math.atan2(c[6], c[12]), math.atan2(c[7], c[8]); local function g(v) v = math.deg(v); return floor(v * 1000 + 0.5) / 1000 end return v3(g(x), g(y), g(z)) end
local function hole(o, d, k)
	if d.roh then PLUS.auspacken(d) end
	local v = d.P[k]; if v ~= nil then if v == NIL then return nil end return v end
	local K = KLASSEN[d.K]; if K.ist.BasePart then if k == "Position" then return hole(o, d, "CFrame").Position elseif k == "Orientation" or k == "Rotation" then return orient(hole(o, d, "CFrame")) elseif k == "BrickColor" then return BrickColor.new("Medium stone grey") end end
	v = K.P[k]; if v == NIL then return nil end return v
end
INST.__index = function(o, k)
	local d = D[o]; if PLUS then local f = PLUS.lies[k]; if f then local v, ja = f(o, d); if ja then return v end end end; if k == "Parent" then return d.Parent elseif k == "ClassName" then return d.K end
	if AUTO[k] and KLASSEN[d.K].ist.BasePart then k = AUTO[k] end
	local K = KLASSEN[d.K]; if d.P[k] ~= nil or K.P[k] ~= nil then return hole(o, d, k) end
	if K.E[k] then local s = d.S[k]; if not s then s = signal(); d.S[k] = s end return s end
	local m = METH[k]; if m then return m end
	for _, c in d.C do if D[c].P.Name == k then return c end end
	error(fmt('%s is not a valid member of %s "%s"', tostring(k), d.K, pfad(o)), 2)
end
local GEL = { WalkSpeed = 1, Health = 1 }
local function setze(o, k, v)
	local d = D[o]; local K = KLASSEN[d.K]; local ist = K.ist.BasePart; if ist and AUTO[k] then k = AUTO[k] end
	if ist then
		if k == "Position" then will(v, "Vector3", 3); local c = hole(o, d, "CFrame"); d.P.CFrame = cf(v.X, v.Y, v.Z, c[4], c[5], c[6], c[7], c[8], c[9], c[10], c[11], c[12]); d.ruht = nil
		elseif k == "Orientation" or k == "Rotation" then local p = hole(o, d, "CFrame"); d.P.CFrame = CFrame.fromOrientation(math.rad(v.X), math.rad(v.Y), math.rad(v.Z)) + p.Position
		elseif k == "BrickColor" then d.P.BrickColor = v; d.P.Color = v.Color else if k == "Color" then d.P.BrickColor = nil end; d.P[k] = v == nil and NIL or v; if k == "CFrame" then d.ruht = nil end end
		if teile[o] then if PLUS then PLUS.teilneu(o, d, k) else schmutzig[o] = d end end; if k == "CFrame" and d.char then d.char.teleport = true end
	else
		if d.K == "Humanoid" then if k == "Health" then v = clamp(v, 0, hole(o, d, "MaxHealth")); local alt = hole(o, d, "Health"); d.P.Health = v; if alt ~= v then feuer(d.S.HealthChanged, v); if v <= 0 then d.tot0 = true end end end end
		d.P[k] = v == nil and NIL or v; if istGui(d) then guineu.x = true end
		if PLUS then PLUS.wertneu(o, d, k) elseif (d.K == "PointLight" or d.K == "ParticleEmitter" or d.K == "Fire") and d.Parent and teile[d.Parent] then schmutzig[d.Parent] = D[d.Parent] end
	end
	if d.S.Changed then feuer(d.S.Changed, (K.ist.ValueBase and k == "Value") and v or k) end; local s = d.S[k .. "!"]; if s then feuer(s) end; if k == "Position" or k == "CFrame" then local t = d.S[(k == "Position" and "CFrame" or "Position") .. "!"]; if t then feuer(t) end end
end
INST.__newindex = function(o, k, v)
	local d = D[o]; if PLUS then local f = PLUS.setz[k]; if f and f(o, d, v) then return end end; if k == "Parent" then if v ~= nil and typeof(v) ~= "Instance" then error(fmt("invalid argument #3 (Instance expected, got %s)", typeof(v)), 2) end setzeEltern(o, v); return end
	local K = KLASSEN[d.K]; local def = K.P[k]; if def == nil then if K.E[k] or METH[k] then error(fmt("%s is not a valid member of %s \"%s\"", tostring(k), d.K, pfad(o)), 2) end error(fmt('%s is not a valid member of %s "%s"', tostring(k), d.K, pfad(o)), 2) end
	if k == "ClassName" or k == "UserId" or k == "AbsoluteSize" then error("Unable to assign property " .. k .. ". Property is read only", 2) end
	if def ~= NIL then local w, g = typeof(def), typeof(v); if w ~= g then if w == "string" and g == "number" then v = tostring(v) elseif w == "EnumItem" and g == "string" then v = Enum[def.EnumType][v] elseif w == "number" and g == "string" and tonumber(v) then v = tonumber(v) else error(fmt("Unable to assign property %s. %s expected, got %s", k, w == "EnumItem" and "EnumItem" or w, g), 2) end end end
	if (k == "Value" and d.K == "IntValue") then v = v >= 0 and floor(v) or math.ceil(v) end
	if d.P[k] == v and v ~= nil and k ~= "CFrame" then return end; setze(o, k, v)
end
INST.__tostring = function(o) return D[o].P.Name end; INST.__eq = function(a, b) return rawequal(a, b) end
function METH.FindFirstChild(o, n, tief) for _, c in D[o].C do if D[c].P.Name == n then return c end end; if tief then for _, c in D[o].C do local r = METH.FindFirstChild(c, n, true); if r then return r end end end return nil end
function METH.WaitForChild(o, n, t) local e = jetzt + (t or 8); while true do local c = METH.FindFirstChild(o, n); if c then return c end; if jetzt > e then if not t then warn(fmt("Infinite yield possible on '%s:WaitForChild(\"%s\")'", pfad(o), n)) end return nil end; task.wait() end end
function METH.GetChildren(o) return table.clone(D[o].C) end
function METH.GetDescendants(o) local r = {}; local function g(x) for _, c in D[x].C do r[#r + 1] = c; g(c) end end; g(o); return r end
function METH.FindFirstChildOfClass(o, k) for _, c in D[o].C do if D[c].K == k then return c end end return nil end
function METH.FindFirstChildWhichIsA(o, k) for _, c in D[o].C do if KLASSEN[D[c].K].ist[k] then return c end end return nil end
function METH.FindFirstAncestor(o, n) local p = D[o].Parent; while p do if D[p].P.Name == n then return p end; p = D[p].Parent end return nil end
function METH.FindFirstAncestorOfClass(o, n) local p = D[o].Parent; while p do if D[p].K == n then return p end; p = D[p].Parent end return nil end; function METH.FindFirstAncestorWhichIsA(o, n) local p = D[o].Parent; while p do if KLASSEN[D[p].K].ist[n] then return p end; p = D[p].Parent end return nil end
function METH.IsA(o, k) return KLASSEN[D[o].K].ist[k] == true end; function METH.IsDescendantOf(o, a) return unter(o, a) end; function METH.IsAncestorOf(o, a) return unter(a, o) end; function METH.GetFullName(o) return pfad(o) end
function METH.Destroy(o) if o == nil then error("missing argument #1", 2) end; local d = D[o]; feuer(d.S.Destroying); for _, c in table.clone(d.C) do METH.Destroy(c) end; if d.Parent then setzeEltern(o, nil) end; d.tot = true; for _, s in d.S do s.l = {} end end; METH.Remove = METH.Destroy
function METH.ClearAllChildren(o) for _, c in table.clone(D[o].C) do METH.Destroy(c) end end
function METH.Clone(o) local d = D[o]; local n = neuInst(d.K); local e = D[n]; for k, v in d.P do e.P[k] = v end; for k, v in d.A do e.A[k] = v end; e.tags = d.tags and table.clone(d.tags); for _, c in d.C do local x = METH.Clone(c); setzeEltern(x, n); if d.P.PrimaryPart == c then e.P.PrimaryPart = x end end return n end
function METH.GetAttribute(o, k) return D[o].A[k] end; function METH.GetAttributes(o) return table.clone(D[o].A) end; function METH.SetAttribute(o, k, v) D[o].A[k] = v; feuer(D[o].S["A!" .. k]) end; function METH.GetAttributeChangedSignal(o, k) local s = D[o].S["A!" .. k] or signal(); D[o].S["A!" .. k] = s; return s end
function METH.GetPropertyChangedSignal(o, k) local s = D[o].S[k .. "!"] or signal(); D[o].S[k .. "!"] = s; return s end
function METH.AddTag(o, t) local d = D[o]; d.tags = d.tags or {}; d.tags[t] = true end; function METH.HasTag(o, t) local d = D[o]; return d.tags ~= nil and d.tags[t] == true end; function METH.RemoveTag(o, t) if D[o].tags then D[o].tags[t] = nil end end
function METH.GetPivot(o) if METH.IsA(o, "BasePart") then return o.CFrame end; local p = o.PrimaryPart or METH.FindFirstChildWhichIsA(o, "BasePart"); return p and p.CFrame or CFrame.new() end
do -- sauber() stellt die Achsen wieder genau senkrecht. Ohne das verdoppeln sich Rundungsfehler bei jedem PivotTo.
	local function sauber(c) local x, y = v3(c[4], c[7], c[10]).Unit, v3(c[5], c[8], c[11]); local z = x:Cross(y).Unit; y = z:Cross(x); return CFrame.new(c[1], c[2], c[3], x.X, y.X, z.X, x.Y, y.Y, z.Y, x.Z, y.Z, z.Z) end
	function METH.PivotTo(o, c) if METH.IsA(o, "BasePart") then o.CFrame = c return end; c = sauber(c); local a = sauber(METH.GetPivot(o)):Inverse(); for _, p in METH.GetDescendants(o) do if KLASSEN[D[p].K].ist.BasePart then setze(p, "CFrame", c * (a * p.CFrame)) end end end; METH.SetPrimaryPartCFrame = METH.PivotTo
end
function METH.MoveTo(o, p, q) if D[o].K == "Humanoid" then D[o].ziel = p; D[o].zielt = jetzt + 8 return end; METH.PivotTo(o, CFrame.new(p)) end
function METH.GetExtentsSize(o) return v3(4, 5, 2) end; function METH.ApplyImpulse(o, v) setze(o, "AssemblyLinearVelocity", o.AssemblyLinearVelocity + v / 10) end; function METH.GetMass(o) local s = o.Size; return s.X * s.Y * s.Z * 0.7 end; function METH.SetNetworkOwner() end
function METH.GetTouchingParts(o) local r = {}; for p in teile do if p ~= o and D[o].beruehrt and D[o].beruehrt[p] then r[#r + 1] = p end end return r end
function METH.TakeDamage(o, n) if D[o].Parent and METH.FindFirstChildOfClass(D[o].Parent, "ForceField") then return end; o.Health -= n end; function METH.ChangeState() end; function METH.GetState() return Enum.HumanoidStateType.Running end; function METH.LoadAnimation() return { Play = function() end, Stop = function() end } end; function METH.Move(o, v) D[o].P.MoveDirection = v end; function METH.EquipTool() end
function METH.Play(o) if D[o].tween then D[o].tween() else D[o].P.Playing = true; js_ops("S\t" .. 330 * (o.PlaybackSpeed or 1) .. "\t0.15") end end; function METH.Stop() end; METH.Pause = METH.Stop; function METH.Cancel(o) D[o].aus = true end
function METH.Emit() end; function METH.CaptureFocus() end; function METH.TweenPosition(o, z, _, _, t) game:GetService("TweenService"):Create(o, TweenInfo.new(t or 1), { Position = z }):Play() end
local LP
function METH.FireServer(o, ...) feuer(o.OnServerEvent, LP, ...) end; function METH.FireClient(o, p, ...) feuer(o.OnClientEvent, ...) end; function METH.FireAllClients(o, ...) feuer(o.OnClientEvent, ...) end; function METH.Fire(o, ...) feuer(o.Event, ...) end
function METH.InvokeServer(o, ...) local f = hole(o, D[o], "OnServerInvoke"); return f and f(LP, ...) end; function METH.Invoke(o, ...) local f = hole(o, D[o], "OnInvoke"); return f and f(...) end
local Instance = { new = function(k, p) if type(k) ~= "string" or not KLASSEN[k] or k == "BasePart" or k == "Instance" or k == "GuiObject" then error(fmt('Unable to create an Instance of type "%s"', tostring(k)), 2) end; local o = neuInst(k); if p then setzeEltern(o, p) end return o end }

-- Dienste --------------------------------------------------------------------
local game = neuInst("DataModel"); DATAMODEL = game; D[game].P.Name = "Game"
local function dienst(k, n) local o = neuInst(k); D[o].P.Name = n or k; D[o].Parent = game; table.insert(D[game].C, o); return o end
workspace = dienst("Workspace"); local kamera = neuInst("Camera"); D[kamera].Parent = workspace; table.insert(D[workspace].C, kamera); D[workspace].P.CurrentCamera = kamera
local Players, Lighting, RunService, UIS, RS = dienst("Players"), dienst("Lighting"), dienst("RunService"), dienst("UserInputService"), dienst("ReplicatedStorage")
for _, n in { "ServerStorage", "ServerScriptService", "ReplicatedFirst", "StarterGui", "StarterPack", "StarterPlayer", "SoundService", "Teams", "TweenService", "Debris", "HttpService", "CollectionService", "DataStoreService", "MarketplaceService", "ContextActionService", "TextChatService", "GuiService", "PathfindingService", "PhysicsService", "BadgeService", "TeleportService" } do dienst(n) end
function METH.GetService(o, n) for _, c in D[game].C do if D[c].K == n then return c end end; error(fmt("'%s' is not a valid Service name", tostring(n)), 2) end
function METH.BindToClose() end; function METH.IsLoaded() return true end
LP = neuInst("Player"); D[LP].P.Name = "Spieler"; D[LP].Parent = Players; table.insert(D[Players].C, LP); D[Players].P.LocalPlayer = LP; for _, n in { "PlayerGui", "Backpack", "PlayerScripts" } do setzeEltern(neuInst(n), LP) end
function METH.GetPlayers() return { LP } end; function METH.GetPlayerFromCharacter(_, c) if c and c == LP.Character then return LP end return nil end; function METH.GetPlayerByUserId(_, i) return i == 1 and LP or nil end; function METH.Kick(o, m) warn("Kick: " .. tostring(m)) end; function METH.GetMouse() return setmetatable({}, { __index = function(_, k) if k == "X" then return INP.mx elseif k == "Y" then return INP.my elseif k == "Button1Down" then D[UIS].S.m1 = D[UIS].S.m1 or signal(); return D[UIS].S.m1 end return nil end }) end
function METH.IsStudio() return true end; function METH.IsClient() return true end; function METH.IsServer() return true end; function METH.BindToRenderStep(o, n, _, f) D[o].bind = D[o].bind or {}; D[o].bind[n] = f end; function METH.UnbindFromRenderStep(o, n) if D[o].bind then D[o].bind[n] = nil end end
local TASTE = { Space = 32, Return = 257, Escape = 256, Tab = 258, Backspace = 259, Right = 262, Left = 263, Down = 264, Up = 265, LeftShift = 340, LeftControl = 341, LeftAlt = 342, Zero = 48, One = 49, Two = 50, Three = 51, Four = 52, Five = 53, Six = 54, Seven = 55, Eight = 56, Nine = 57 }; for i = 65, 90 do TASTE[string.char(i)] = i end; local TNAME = {}; for n, c in TASTE do TNAME[c] = n end
function METH.IsKeyDown(_, k) return INP.down[TASTE[k.Name] or -1] == true end; function METH.IsMouseButtonPressed(_, b) return INP.mb end; function METH.GetMouseLocation() return v2(INP.mx, INP.my) end; function METH.GetFocusedTextBox() return nil end; function METH.GetMouseDelta() return v2(INP.lx, INP.ly) end
function METH.AddItem(_, o, t) task.delay(t or 10, function() if not D[o].tot then METH.Destroy(o) end end) end
function METH.GetTagged(_, t) local r = {}; for _, o in METH.GetDescendants(game) do if METH.HasTag(o, t) then r[#r + 1] = o end end return r end
do local at, ht, rt = METH.AddTag, METH.HasTag, METH.RemoveTag; METH.AddTag = function(o, a, b) if b then at(a, b); local s = D[o].S["T!" .. b]; feuer(s, a) else at(o, a) end end; METH.HasTag = function(o, a, b) if b then return ht(a, b) end return ht(o, a) end; METH.RemoveTag = function(o, a, b) if b then rt(a, b) else rt(o, a) end end; METH.GetInstanceAddedSignal = function(o, t) local s = D[o].S["T!" .. t] or signal(); D[o].S["T!" .. t] = s; return s end end
function METH.BindAction(o, n, f, _, ...) D[o].bind = D[o].bind or {}; local ks = {}; for _, k in { ... } do ks[TASTE[k.Name] or -1] = k end; D[o].bind[n] = { f = f, k = ks } end; function METH.UnbindAction(o, n) if D[o].bind then D[o].bind[n] = nil end end
-- JSON
local function jenc(v) local t = typeof(v); if t == "string" then return '"' .. v:gsub('[%c"\\]', function(c) return ({ ['"'] = '\\"', ["\\"] = "\\\\", ["\n"] = "\\n", ["\t"] = "\\t", ["\r"] = "\\r" })[c] or fmt("\\u%04x", c:byte()) end) .. '"' elseif t == "number" then return num(v) elseif t == "boolean" then return tostring(v) elseif t == "table" then if #v > 0 or next(v) == nil then local r = {}; for i, x in ipairs(v) do r[i] = jenc(x) end return "[" .. table.concat(r, ",") .. "]" end; local ks, r = {}, {}; for k in v do ks[#ks + 1] = tostring(k) end; table.sort(ks); for i, k in ks do r[i] = jenc(k) .. ":" .. jenc(v[k] == nil and v[tonumber(k)] or v[k]) end return "{" .. table.concat(r, ",") .. "}" end return "null" end
local function jdec(s) local i = 1; local function ws() i = s:find("%S", i) or #s + 1 end; local wert; function wert() ws(); local c = s:sub(i, i); if c == "{" then local r = {}; i += 1; ws(); if s:sub(i, i) == "}" then i += 1 return r end; while true do ws(); local k = wert(); ws(); i += 1; r[k] = wert(); ws(); local e = s:sub(i, i); i += 1; if e ~= "," then return r end end elseif c == "[" then local r = {}; i += 1; ws(); if s:sub(i, i) == "]" then i += 1 return r end; while true do r[#r + 1] = wert(); ws(); local e = s:sub(i, i); i += 1; if e ~= "," then return r end end elseif c == '"' then local b = {}; i += 1; while true do local a = s:sub(i, i); if a == '"' then i += 1 break elseif a == "" then error("Can't parse JSON", 3) elseif a == "\\" then local n = s:sub(i + 1, i + 1); b[#b + 1] = ({ n = "\n", t = "\t", r = "\r" })[n] or n; i += 2 else b[#b + 1] = a; i += 1 end end return table.concat(b) else local w = s:match("^[%w%.%-%+]+", i); if not w then error("Can't parse JSON", 3) end; i += #w; if w == "true" then return true elseif w == "false" then return false elseif w == "null" then return nil end return tonumber(w) end end return wert() end
function METH.JSONEncode(_, v) return jenc(v) end; function METH.JSONDecode(_, s) return jdec(s) end; function METH.GenerateGUID() return fmt("{%08X-%04X-4%03X-%04X-%012X}", math.random(0, 2 ^ 31), math.random(0, 65535), math.random(0, 4095), math.random(32768, 49151), math.random(0, 2 ^ 31)) end
local DS = {}; DS.__index = DS; local SPEICHER = {}
function METH.GetDataStore(_, n) local d = SPEICHER[n]; if not d then local ok, r = pcall(function() return jdec(js_load(n)) end); d = ok and type(r) == "table" and r or {}; SPEICHER[n] = d end return setmetatable({ n = n, d = d }, DS) end; METH.GetOrderedDataStore = METH.GetDataStore
function DS.GetAsync(s, k) return s.d[tostring(k)] end; function DS.SetAsync(s, k, v) s.d[tostring(k)] = v; js_save(s.n, jenc(s.d)) end; function DS.UpdateAsync(s, k, f) local v = f(s.d[tostring(k)]); if v ~= nil then DS.SetAsync(s, k, v) end return v end; function DS.IncrementAsync(s, k, n) return DS.UpdateAsync(s, k, function(a) return (a or 0) + (n or 1) end) end; function DS.RemoveAsync(s, k) local a = s.d[tostring(k)]; s.d[tostring(k)] = nil; js_save(s.n, jenc(s.d)); return a end
-- Tweens
local E = { Linear = function(t) return t end, Quad = function(t) return t * t end, Cubic = function(t) return t ^ 3 end, Quart = function(t) return t ^ 4 end, Quint = function(t) return t ^ 5 end, Sine = function(t) return 1 - math.cos(t * math.pi / 2) end, Exponential = function(t) return t == 0 and 0 or 2 ^ (10 * t - 10) end, Circular = function(t) return 1 - sqrt(1 - t * t) end, Back = function(t) return t * t * (2.70158 * t - 1.70158) end, Elastic = function(t) return t == 0 and 0 or t == 1 and 1 or -(2 ^ (10 * t - 10)) * math.sin((t * 10 - 10.75) * 2.0944) end, Bounce = function(t) t = 1 - t; local r; if t < 0.3636 then r = 7.5625 * t * t elseif t < 0.7273 then t -= 0.5455; r = 7.5625 * t * t + 0.75 elseif t < 0.9091 then t -= 0.8182; r = 7.5625 * t * t + 0.9375 else t -= 0.9545; r = 7.5625 * t * t + 0.984375 end return 1 - r end }
local function weich(i, t) local f = E[i.EasingStyle.Name] or E.Quad; local d = i.EasingDirection.Name; if d == "In" then return f(t) elseif d == "InOut" then return t < 0.5 and f(t * 2) / 2 or 1 - f(2 - t * 2) / 2 end return 1 - f(1 - t) end
function METH.GetValue(_, a, stil, richtung) return weich({ EasingStyle = stil, EasingDirection = richtung }, clamp(a, 0, 1)) end
local tweens = {}
local function mische(a, b, t) local k = typeof(a); if k == "number" then return a + (b - a) * t elseif k == "boolean" then return t >= 1 and b or a end return a:Lerp(b, t) end
function METH.Create(_, o, info, ziel)
	will(o, "Instance", 1, "Create"); will(info, "TweenInfo", 2, "Create"); local tw = neuInst("Tween"); local d = D[tw]; for k, v in ziel do local a = o[k]; if typeof(a) ~= typeof(v) then error(fmt("TweenService:Create property named '%s' cannot be tweened due to type mismatch (property is a '%s', but given type is '%s')", k, typeof(a), typeof(v)), 2) end end
	d.tween = function() local start = {}; for k in ziel do start[k] = o[k] end; d.aus = false; tweens[#tweens + 1] = { t = -info.DelayTime, i = info, o = o, s = start, z = ziel, d = d, rest = info.RepeatCount } end; return tw
end
local function tweenen(dt)
	for i = #tweens, 1, -1 do local w = tweens[i]; w.t += dt; local T = max(w.i.Time, 1e-6)
		if w.d.aus or D[w.o].tot then table.remove(tweens, i) elseif w.t >= 0 then
			local u, fertig = min(w.t / T, 1), false; local x = weich(w.i, u); if w.zurueck then x = weich(w.i, 1 - u) end
			for k, v in w.z do setze(w.o, k, mische(w.s[k], v, x)) end
			if u >= 1 then if w.i.Reverses and not w.zurueck then w.zurueck = true; w.t = 0 elseif w.rest ~= 0 then w.rest -= 1; w.zurueck = false; w.t = 0 else fertig = true end end
			if fertig then local j = table.find(tweens, w); if j then table.remove(tweens, j) end; feuer(w.d.S.Completed, Enum.PlaybackState.Completed) end end end
end

-- Physik ----------------------------------------------------------------------
local function halb(d) local s = d.P.Size or KLASSEN[d.K].P.Size; return s.X / 2, s.Y / 2, s.Z / 2 end
local function kasten(d) local c = d.P.CFrame or KLASSEN[d.K].P.CFrame; local a, b, e = halb(d); return c, abs(c[4]) * a + abs(c[5]) * b + abs(c[6]) * e, abs(c[7]) * a + abs(c[8]) * b + abs(c[9]) * e, abs(c[10]) * a + abs(c[11]) * b + abs(c[12]) * e end
local function wert(d, k) if d.roh then PLUS.auspacken(d) end local v = d.P[k]; if v == nil then return KLASSEN[d.K].P[k] end return v end
local function strahl(o, r, params)
	local L = r.Magnitude; if L == 0 then return nil end; local b, bp, bn = L, nil, nil; local ein = params and params.FilterType.Name == "Include"
	for p, d in teile do
		if wert(d, "CanQuery") then local drin = false; if params then for _, f in params.FilterDescendantsInstances do if f == p or unter(p, f) then drin = true break end end end
			if drin == (ein or false) then
				local c = wert(d, "CFrame"); local q, v = c:PointToObjectSpace(o), rueck(c, r / L); local hx, hy, hz = halb(d); local t0, t1, ax, sg = 0, b, 0, 1; local ok = true
				for i, a in { "X", "Y", "Z" } do local h = i == 1 and hx or i == 2 and hy or hz; local vi, qi = v[a], q[a]; if abs(vi) < 1e-9 then if abs(qi) > h then ok = false break end else local x, y = (-h - qi) / vi, (h - qi) / vi; local s = -1; if x > y then x, y = y, x; s = 1 end; if x > t0 then t0, ax, sg = x, i, s end; if y < t1 then t1 = y end; if t0 > t1 then ok = false break end end end
				if ok and ax > 0 and t0 < b then b, bp = t0, p; bn = dreh(c, v3(ax == 1 and sg or 0, ax == 2 and sg or 0, ax == 3 and sg or 0)) end
			end end end
	if bp then return { Instance = bp, Position = o + r / L * b, Normal = bn, Distance = b, Material = bp.Material } end return nil
end
function METH.Raycast(_, o, r, p) will(o, "Vector3", 1, "Raycast"); will(r, "Vector3", 2, "Raycast"); return strahl(o, r, p) end
function METH.GetPartBoundsInRadius(_, p, r) local t = {}; for o, d in teile do if (wert(d, "CFrame").Position - p).Magnitude <= r then t[#t + 1] = o end end return t end
local figur, tot, neustart = nil, false, 0; local KR, KH = 1, 2.5
local FARBE = { Head = Color3.fromRGB(253, 234, 141), Torso = Color3.fromRGB(13, 105, 172), Arm = Color3.fromRGB(253, 234, 141), Leg = Color3.fromRGB(75, 151, 75) }
local GLIED = { { "Head", v3(1.2, 1.2, 1.2), v3(0, 1.6, 0), "Head" }, { "Torso", v3(2, 2, 1), v3(0, 0, 0), "Torso" }, { "Left Arm", v3(1, 2, 1), v3(-1.5, 0, 0), "Arm" }, { "Right Arm", v3(1, 2, 1), v3(1.5, 0, 0), "Arm" }, { "Left Leg", v3(1, 2, 1), v3(-0.5, -2, 0), "Leg" }, { "Right Leg", v3(1, 2, 1), v3(0.5, -2, 0), "Leg" } }
local function spawnort() for p, d in teile do if d.K == "SpawnLocation" then return p.Position + v3(0, p.Size.Y / 2 + 3, 0) end end return v3(0, 4, 0) end
local function figurBauen()
	if figur then local alt = figur.m; feuer(LP.CharacterRemoving, alt); METH.Destroy(alt) end
	local m = neuInst("Model"); D[m].P.Name = LP.Name; local ort = spawnort(); local teil = {}
	local h = neuInst("Part"); D[h].P = { Name = "HumanoidRootPart", Size = v3(2, 2, 1), Transparency = 1, CanCollide = false, CFrame = CFrame.new(ort) }; setzeEltern(h, m)
	for _, g in GLIED do local p = neuInst("Part"); D[p].P = { Name = g[1], Size = g[2], Color = FARBE[g[4]], CanCollide = false, CFrame = CFrame.new(ort + g[3]) }; setzeEltern(p, m); teil[g[1]] = p end
	local hu = neuInst("Humanoid"); setzeEltern(hu, m); D[m].P.PrimaryPart = h; figur = { m = m, h = h, hu = hu, t = teil, v = v3(0, 0, 0), b = 0, w = 0, d = D[h], beruehrt = {} }; for _, p in METH.GetChildren(m) do D[p].char = figur end
	D[LP].P.Character = m; tot = false; setzeEltern(m, workspace); feuer(D[LP].S.CharacterAdded, m)
	for _, g in METH.GetChildren(METH.GetService(game, "StarterGui")) do local pg = METH.FindFirstChild(LP, "PlayerGui"); if not METH.FindFirstChild(pg, g.Name) then setzeEltern(METH.Clone(g), pg) end end
end
function METH.LoadCharacter() figurBauen() end
local gierung, neigung, abstand = 0, 0.35, 13
local function stoss(px, py, pz, r) -- Kugel gegen alle festen Teile
	local bn, traf = 0, nil
	for o, d in teile do if not d.char and wert(d, "CanCollide") then
		local c, ex, ey, ez = kasten(d); if abs(px - c[1]) < ex + r and abs(py - c[2]) < ey + r and abs(pz - c[3]) < ez + r then
			local hx, hy, hz = halb(d); local q = rueck(c, v3(px - c[1], py - c[2], pz - c[3])); local dx, dy, dz, l
			if (d.P.Shape or Enum.PartType.Block).Name == "Ball" then l = q.Magnitude; local R = min(hx, hy, hz); if l < R + r and l > 1e-6 then dx, dy, dz = q.X / l, q.Y / l, q.Z / l; l = R + r - l else l = 0 end
			elseif d.K == "WedgePart" and q.Y * hz - q.Z * hy > -hy * hz * 0.98 and abs(q.X) < hx and abs(q.Z) < hz + r then local n = sqrt(hy * hy + hz * hz); local ab = (q.Y * hz - q.Z * hy) / n; if ab < r then dx, dy, dz, l = 0, hz / n, -hy / n, r - ab else l = 0 end
			else local cx, cy, cz = clamp(q.X, -hx, hx), clamp(q.Y, -hy, hy), clamp(q.Z, -hz, hz); dx, dy, dz = q.X - cx, q.Y - cy, q.Z - cz; l = sqrt(dx * dx + dy * dy + dz * dz)
				if l > 1e-6 then if l < r then dx, dy, dz = dx / l, dy / l, dz / l; l = r - l else l = 0 end
				else local ax, ay, az = hx - abs(q.X), hy - abs(q.Y), hz - abs(q.Z); if ay <= ax and ay <= az then dx, dy, dz, l = 0, q.Y >= 0 and 1 or -1, 0, ay + r elseif ax <= az then dx, dy, dz, l = q.X >= 0 and 1 or -1, 0, 0, ax + r else dx, dy, dz, l = 0, 0, q.Z >= 0 and 1 or -1, az + r end end end
			if l > 0 then local n = dreh(c, v3(dx, dy, dz)); px += n.X * l; py += n.Y * l; pz += n.Z * l; if n.Y > bn then bn = n.Y; traf = o end; if n.Y < -0.5 then bn = min(bn, -1) end end
		end end end
	return px, py, pz, bn, traf
end
local function beruehren(p, d, set, wen)
	local c, ex, ey, ez = kasten(d); local neu = {}
	for o, e in teile do if o ~= p and not (e.char and d.char) and wert(e, "CanTouch") and (d.char or e.char or not (wert(d, "Anchored") and wert(e, "Anchored"))) then local q, fx, fy, fz = kasten(e); if abs(c[1] - q[1]) < ex + fx + 0.12 and abs(c[2] - q[2]) < ey + fy + 0.12 and abs(c[3] - q[3]) < ez + fz + 0.12 then
		local drin = true; if d.char then local a, b, g = halb(e); local l = rueck(q, v3(c[1] - q[1], c[2] - q[2], c[3] - q[3])); drin = abs(l.X) < a + 1.1 and abs(l.Y) < b + ey + 0.2 and abs(l.Z) < g + 1.1 end
		if drin then neu[o] = true end end end end
	for o in neu do if not set[o] then set[o] = true; if not D[o].tot and not d.tot then feuer(d.S.Touched, o); if D[o] and D[o].S.Touched then feuer(D[o].S.Touched, wen or p) end end end end
	for o in set do if not neu[o] then set[o] = nil; if D[o] then feuer(d.S.TouchEnded, o); feuer(D[o].S.TouchEnded, wen or p) end end end
end
local function schritt(dt)
	local g = workspace.Gravity
	for p, d in teile do if not d.char and not wert(d, "Anchored") and not d.ruht then
		local v = wert(d, "AssemblyLinearVelocity"); v = v3(v.X, v.Y - g * dt, v.Z); local c = wert(d, "CFrame"); local _, ex, ey, ez = kasten(d); local x, y, z = c[1] + v.X * dt, c[2] + v.Y * dt, c[3] + v.Z * dt; local boden
		if wert(d, "CanCollide") then for o, e in teile do if o ~= p and not e.char and wert(e, "CanCollide") then local q, fx, fy, fz = kasten(e); local ax, ay, az = ex + fx - abs(x - q[1]), ey + fy - abs(y - q[2]), ez + fz - abs(z - q[3])
			if ax > 0 and ay > 0 and az > 0 then
				if ay <= ax + 0.3 and ay <= az + 0.3 then
					if y > q[2] then local oben = q[2] + fy + ey; if abs(q[5]) + abs(q[11]) > 0.02 and abs(q[8]) > 0.3 then local n = v3(q[5] / q[8] * 1, 1, q[11] / q[8]); oben = q[2] + (fy > 0 and select(2, halb(e)) / abs(q[8]) or 0) - (x - q[1]) * n.X - (z - q[3]) * n.Z + ey * 0.98; if y < oben then y = oben; v = v3(v.X + n.X * g * dt * 0.7, 0, v.Z + n.Z * g * dt * 0.7) end else y = oben; boden = o; local w = wert(e, "Anchored") and wert(e, "AssemblyLinearVelocity") or v0; v = v3(w.X + (v.X - w.X) * 0.94, v.Y < -12 and -v.Y * 0.25 or 0, w.Z + (v.Z - w.Z) * 0.94); if (d.P.Shape or Enum.PartType.Block).Name == "Ball" then v = v3(v.X / 0.945, v.Y, v.Z / 0.945) end end
					else y = q[2] - fy - ey; v = v3(v.X, min(v.Y, 0), v.Z) end
				elseif ax <= az then x += x > q[1] and ax or -ax; v = v3(-v.X * 0.2, v.Y, v.Z) else z += z > q[3] and az or -az; v = v3(v.X, v.Y, -v.Z * 0.2) end end end end end
		d.P.AssemblyLinearVelocity = v; if boden and v.Magnitude < 0.05 and wert(D[boden] or d, "Anchored") and wert(D[boden] or d, "AssemblyLinearVelocity").Magnitude < 0.05 then d.ruht = true end
		d.P.CFrame = cf(x, y, z, c[4], c[5], c[6], c[7], c[8], c[9], c[10], c[11], c[12]); schmutzig[p] = d; if y < workspace.FallenPartsDestroyHeight then METH.Destroy(p) end
	end end
	if figur and not tot then
		local f = figur; local hu, d = D[f.hu], f.d; local c = d.P.CFrame; if f.teleport then f.teleport = false; f.v = v3(0, 0, 0) end
		if f.m.Parent == nil then tot = true; neustart = jetzt + 3; return end
		local dx, dz = 0, 0; if INP.down[87] or INP.down[265] then dz -= 1 end; if INP.down[83] or INP.down[264] then dz += 1 end; if INP.down[65] or INP.down[263] then dx -= 1 end; if INP.down[68] or INP.down[262] then dx += 1 end
		local sy, cy = math.sin(gierung), math.cos(gierung); local mx, mz = dx * cy + dz * sy, -dx * sy + dz * cy; local l = sqrt(mx * mx + mz * mz); if l > 0 then mx /= l; mz /= l; hu.ziel = nil end
		if hu.ziel then local q = hu.ziel - c.Position; q = v3(q.X, 0, q.Z); if q.Magnitude < 1 or jetzt > hu.zielt then hu.ziel = nil; feuer(hu.S.MoveToFinished, q.Magnitude < 1) else mx, mz, l = q.Unit.X, q.Unit.Z, 1 end end
		hu.P.MoveDirection = v3(mx, 0, mz); local ws = wert(hu, "WalkSpeed"); if d.S.anker or wert(d, "Anchored") then ws = 0 end; local e = f.boden and 12 or 6; local ev = d.P.AssemblyLinearVelocity; if ev then f.v = ev; d.P.AssemblyLinearVelocity = nil end
		local vx, vz = f.v.X + (mx * ws - f.v.X) * min(1, e * dt), f.v.Z + (mz * ws - f.v.Z) * min(1, e * dt); local vy = f.v.Y - g * dt
		if (INP.down[32] or wert(hu, "Jump")) and f.boden then vy = wert(hu, "UseJumpPower") and hu.P.JumpHeight == nil and wert(hu, "JumpPower") or sqrt(2 * g * wert(hu, "JumpHeight")); f.boden = nil; hu.P.Jump = nil; feuer(hu.S.Jumping, true) end; if wert(d, "Anchored") then vy = 0 end
		if f.boden and D[f.boden] and not D[f.boden].tot then local b = D[f.boden]; local q = wert(b, "CFrame").Position; if wert(b, "Anchored") then local bv = wert(b, "AssemblyLinearVelocity"); if bv.Magnitude > 0.05 then c = c + bv * dt end end; if f.bp and f.bo == f.boden then c = c + (q - f.bp) end; f.bp, f.bo = q, f.boden else f.bp = nil end
		local x, y, z = c[1] + vx * dt, c[2] + vy * dt, c[3] + vz * dt; local alt = y; local n1, n2, b1, b2; x, y, z, n1, b1 = stoss(x, y - 2, z, KR); y += 2; x, y, z, n2, b2 = stoss(x, y + 0.6, z, KR); y -= 0.6
		if f.boden and l > 0 and vy <= 0 and ws > 0 and (x - c[1]) * mx + (z - c[3]) * mz < ws * dt * 0.6 then -- kleine Stufen (bis 1.3 Studs) hinaufsteigen
			local sx, sz = c[1] + mx * ws * dt, c[3] + mz * ws * dt; local tx, ty, tz = sx + mx * 0.25, c[2] + 1.3, sz + mz * 0.25; local ax, _, az = stoss(tx, ty - 2, tz, KR); local qx, _, qz = stoss(tx, ty + 0.6, tz, KR)
			if abs(ax - tx) + abs(az - tz) + abs(qx - tx) + abs(qz - tz) < 0.04 then x, y, z = stoss(sx, c[2] + 0.35 - 2, sz, KR); y += 2; vx, vz = mx * ws, mz * ws; n1 = 1; b1 = f.boden end
		end
		if n1 > 0.5 then if vy < 0 then vy = 0 end; f.boden = b1; f.luft = 0 else f.luft = (f.luft or 0) + dt; if f.luft > 0.08 then f.boden = nil end end; if (n2 < 0 or n1 < 0) and vy > 0 then vy = 0 end
		f.v = v3(vx, vy, vz); if l > 0 and wert(hu, "AutoRotate") then local ziel = math.atan2(-mx, -mz); local a = (ziel - f.w + math.pi) % (2 * math.pi) - math.pi; f.w += a * min(1, 14 * dt) end
		local r = achse(v3(0, 1, 0), f.w); d.P.CFrame = r + v3(x, y, z); f.b += sqrt(vx * vx + vz * vz) * dt * 0.75; local s = f.boden and math.sin(f.b) * min(1, sqrt(vx * vx + vz * vz) / 8) * 0.8 or 0; local arm = f.boden and s or 2.6
		for _, t in GLIED do local p = f.t[t[1]]; if p and D[p] and not D[p].tot then local n = t[1]; local q = d.P.CFrame * CFrame.new(t[3]); if n:find("Arm") then local w = f.boden and (n == "Left Arm" and s or -s) or 2.8; q = d.P.CFrame * CFrame.new(t[3] + v3(0, 0.8, 0)) * CFrame.Angles(w, 0, 0) * CFrame.new(0, -0.8, 0) elseif n:find("Leg") then q = d.P.CFrame * CFrame.new(t[3] + v3(0, 1, 0)) * CFrame.Angles(n == "Left Leg" and -s or s, 0, 0) * CFrame.new(0, -1, 0) end; D[p].P.CFrame = q; schmutzig[p] = D[p] end end; schmutzig[f.h] = d
		beruehren(f.h, { P = { CFrame = CFrame.new(x, y - 0.5, z), Size = v3(2, 5, 2) }, K = "Part", S = D[f.h].S, char = f }, f.beruehrt, f.t["Left Leg"])
		if y < workspace.FallenPartsDestroyHeight / 5 then D[f.hu].P.Health = 0; hu.tot0 = true end
		if hu.tot0 then hu.tot0 = nil; tot = true; neustart = jetzt + Players.RespawnTime; feuer(hu.S.Died); for _, p in f.t do if D[p] and not D[p].tot then D[p].char = nil; D[p].P.CanCollide = true; D[p].P.AssemblyLinearVelocity = v3(math.random(-12, 12), math.random(10, 25), math.random(-12, 12)) end end end
	elseif tot and jetzt >= neustart and figur then figurBauen() end
	for p, d in teile do if not d.char and (d.S.Touched or d.S.TouchEnded) and (not wert(d, "Anchored") or d.nah) or (not d.char and not wert(d, "Anchored") and not d.ruht) then d.beruehrt = d.beruehrt or {}; beruehren(p, d, d.beruehrt) end end
end

-- Bild ausgeben ------------------------------------------------------------------
local FORM = { Block = 0, Ball = 1, Cylinder = 2 }; local MAT = { Plastic = 1, SmoothPlastic = 2, Neon = 29, Wood = 23, WoodPlanks = 23, Marble = 32, Slate = 24, Concrete = 33, Granite = 24, Brick = 22, Pebble = 24, Cobblestone = 24, Rock = 24, Basalt = 24, Limestone = 33, Pavement = 33, Asphalt = 33, CrackedLava = 30, CorrodedMetal = 27, DiamondPlate = 27, Foil = 27, Metal = 27, Grass = 21, LeafyGrass = 21, Ground = 25, Mud = 25, Sand = 25, Sandstone = 25, Snow = 31, Fabric = 33, Ice = 28, Glacier = 28, Glass = 28, ForceField = 28, Water = 26 }
local function hex(c) return "#" .. c:ToHex() end
local function teilzeile(p, d)
	local c = wert(d, "CFrame"); local s = wert(d, "Size"); local form = d.K == "WedgePart" and 6 or FORM[(d.P.Shape or Enum.PartType.Block).Name] or 0; if form == 2 then c = c * CFrame.Angles(0, 0, math.pi / 2); local m = min(s.Y, s.Z); s = v3(m, s.X, m) end local x, y, z, w = quat(c); if form == 1 then local m = min(s.X, s.Y, s.Z); s = v3(m, m, m) end
	local licht = ""; for _, k in d.C do local e = D[k]; if e.K == "PointLight" or e.K == "SpotLight" then if wert(e, "Enabled") then licht = "L," .. hex(wert(e, "Color")) .. "," .. num(wert(e, "Range")) .. "," .. num(wert(e, "Brightness")) end elseif e.K == "Fire" or e.K == "ParticleEmitter" or e.K == "Sparkles" or e.K == "Smoke" then if wert(e, "Enabled") then licht = "F," .. (e.K == "ParticleEmitter" and hex(wert(e, "Color").a) or e.K == "Fire" and hex(wert(e, "Color")) or "#dddddd") .. "," .. (e.K == "ParticleEmitter" and num(wert(e, "Rate")) or "30") .. ",1" end end end
	if d.P.Name == "Head" and d.char then licht = "G" end
	return fmt("o\t%d\t%d\t%.3f\t%.3f\t%.3f\t%.4f\t%.4f\t%.4f\t%.4f\t%.3f\t%.3f\t%.3f\t%s\t%.3g\t%d\t%s\t%s", d.id, form, c[1], c[2], c[3], x, y, z, w, s.X, s.Y, s.Z, hex(wert(d, "Color")), 1 - wert(d, "Transparency"), MAT[wert(d, "Material").Name] or 1, licht, d.P.Name or d.K)
end
local GP = { "Text", "TextSize", "TextScaled", "TextWrapped", "PlaceholderText", "BackgroundTransparency", "BorderSizePixel", "Visible", "ZIndex", "LayoutOrder", "Rotation", "TextTransparency", "TextStrokeTransparency", "ClipsDescendants", "ScrollBarThickness", "RichText", "MaxVisibleGraphemes", "LineHeight" }
local function ud(u) return { u.X.Scale, u.X.Offset, u.Y.Scale, u.Y.Offset } end
local function guibaum(o)
	local d = D[o]; local r = { id = d.id, k = d.K, n = d.P.Name, c = {} }; local K = KLASSEN[d.K]
	if K.ist.GuiObject then r.p, r.s, r.a = ud(wert(d, "Position")), ud(wert(d, "Size")), { d.P.AnchorPoint and d.P.AnchorPoint.X or 0, d.P.AnchorPoint and d.P.AnchorPoint.Y or 0 }; r.bg = hex(wert(d, "BackgroundColor3")); r.bc = hex(wert(d, "BorderColor3")); for _, k in GP do if K.P[k] ~= nil then r[k] = wert(d, k) end end
		if K.P.Text then r.tc = hex(wert(d, "TextColor3")); r.font = PLUS and PLUS.fontname and PLUS.fontname(d) or wert(d, "Font").Name; r.xa = wert(d, "TextXAlignment").Name; r.ya = wert(d, "TextYAlignment").Name; r.sc = hex(wert(d, "TextStrokeColor3")) end; r.auto = wert(d, "AutomaticSize").Name; if PLUS and K.P.Image ~= nil then r.Image = wert(d, "Image"); r.ImageTransparency = wert(d, "ImageTransparency") or 0 end end
	if K.ist.ScreenGui or d.K == "BillboardGui" then r.Visible = wert(d, "Enabled"); if d.K == "BillboardGui" then r.s = ud(wert(d, "Size")); local a = d.P.Adornee or d.Parent; if a and a ~= NIL and D[a] then if D[a].K == "Model" then a = METH.FindFirstChildWhichIsA(a, "BasePart") end; r.an = a and D[a].id or 0 end; local so = wert(d, "StudsOffset"); r.o = { so.X, so.Y, so.Z } end end
	for _, c in d.C do local e = D[c]; if e.K == "UICorner" then local u = wert(e, "CornerRadius"); r.rad = { u.Scale, u.Offset } elseif e.K == "UIStroke" then r.st = { hex(wert(e, "Color")), wert(e, "Thickness") } elseif e.K == "UIPadding" then r.pad = { ud({ X = wert(e, "PaddingLeft"), Y = wert(e, "PaddingTop") }), ud({ X = wert(e, "PaddingRight"), Y = wert(e, "PaddingBottom") }) } elseif e.K == "UIListLayout" then r.lay = { wert(e, "FillDirection").Name, wert(e, "Padding").Offset, wert(e, "HorizontalAlignment").Name, wert(e, "VerticalAlignment").Name, wert(e, "SortOrder").Name } elseif e.K == "UIGridLayout" then r.grid = { ud(wert(e, "CellSize")), ud(wert(e, "CellPadding")), wert(e, "SortOrder").Name, wert(e, "HorizontalAlignment").Name } elseif e.K == "UIGradient" then local g = wert(e, "Color"); r.gr = { hex(g.a), hex(g.b), wert(e, "Rotation") } elseif KLASSEN[e.K].ist.GuiObject then r.c[#r.c + 1] = guibaum(c) end end
	return r
end
local lichtalt, leaderalt, guialt, promptalt = "", "", "", nil
local function bild()
	local z = {}; for p, d in schmutzig do z[#z + 1] = teilzeile(p, d) end; schmutzig = {}; for _, i in weg do z[#z + 1] = "x\t" .. i end; weg = {}
	local L = D[Lighting]; local l = fmt("l\t%.3f\t%s\t%s\t%s\t%s", wert(L, "ClockTime"), num(wert(L, "Brightness")), num(wert(L, "FogEnd")), hex(wert(L, "FogColor")), hex(wert(L, "Ambient"))); if l ~= lichtalt then lichtalt = l; z[#z + 1] = l end
	local c = kamera.CFrame; local frei = kamera.CameraType.Name == "Scriptable"
	if figur and not frei then local h = figur.d.P.CFrame; if h then local m = h.Position + v3(0, 1.5, 0); local sy, cy, sn, cn = math.sin(gierung), math.cos(gierung), math.sin(neigung), math.cos(neigung); local v = v3(sy * cn, sn, cy * cn); local a = abstand; c = schau(m + v * a, m); D[kamera].P.CFrame = c end end
	z[#z + 1] = fmt("k\t%.3f\t%.3f\t%.3f\t%.3f\t%.3f\t%.3f\t%s", c[1], c[2], c[3], c[1] - c[6] * 10, c[2] - c[9] * 10, c[3] - c[12] * 10, num(kamera.FieldOfView))
	if guineu.x then guineu.x = nil; local g = {}; for _, w in { METH.FindFirstChild(LP, "PlayerGui"), METH.GetService(game, "StarterGui") } do for _, s in D[w].C do if D[s].K == "ScreenGui" and (D[w].K == "PlayerGui" or not figur or not METH.FindFirstChild(METH.FindFirstChild(LP, "PlayerGui"), s.Name)) then g[#g + 1] = guibaum(s) end end end; for _, o in METH.GetDescendants(workspace) do if D[o].K == "BillboardGui" then g[#g + 1] = guibaum(o) end end; local s = jenc(g); if s ~= guialt then guialt = s; z[#z + 1] = "g\t" .. s end end
	local ls = METH.FindFirstChild(LP, "leaderstats"); local s = ""; if ls then for _, v in D[ls].C do s ..= "\t" .. v.Name .. "\t" .. tostring(v.Value) end end; if s ~= leaderalt then leaderalt = s; z[#z + 1] = "b\t" .. LP.Name .. s end
	if figur then local h = D[figur.hu]; z[#z + 1] = fmt("h\t%d\t%d", math.ceil(wert(h, "Health")), wert(h, "MaxHealth")) end
	local pr; if figur and not tot then local q = figur.d.P.CFrame.Position; for p, d in teile do for _, k in d.C do if D[k].K == "ProximityPrompt" and wert(D[k], "Enabled") and (wert(d, "CFrame").Position - q).Magnitude <= wert(D[k], "MaxActivationDistance") then pr = k end end end end; if pr ~= promptalt then promptalt = pr; z[#z + 1] = pr and "p\t" .. pr.KeyboardKeyCode.Name .. "\t" .. pr.ActionText .. "\t" .. pr.ObjectText or "p" end; if pr and INP.edge[TASTE[pr.KeyboardKeyCode.Name]] then feuer(D[pr].S.Triggered, LP) end
	return table.concat(z, "\n")
end
local function objekt(id) local function s(o) if D[o].id == id then return o end; for _, c in D[o].C do local r = s(c); if r then return r end end return nil end return s(game) end
local IO = typ("InputObject", {}); IO.__index = IO; local eingabenPlus
local function eingaben()
	local s = js_input(); local t = string.split(s, "|"); INP = { mx = tonumber(t[1]), my = tonumber(t[2]), mb = t[3] == "1", lx = tonumber(t[4]), ly = tonumber(t[5]), wheel = tonumber(t[6]), klick = tonumber(t[7]), klick2 = tonumber(t[11]), edge = {}, up = {}, down = {} }
	for _, k in string.split(t[8], ",") do if k ~= "" then INP.down[tonumber(k)] = true end end; for _, k in string.split(t[9], ",") do if k ~= "" then INP.edge[tonumber(k)] = true end end; for _, k in string.split(t[10], ",") do if k ~= "" then INP.up[tonumber(k)] = true end end
	if kamera.CameraType.Name ~= "Scriptable" and (INP.mb or INP.wheel ~= 0) then gierung -= INP.lx * 0.006; neigung = clamp(neigung + INP.ly * 0.005, -0.2, 1.45); abstand = clamp(abstand + INP.wheel * 0.01, 4, 60) end
	local function ereignis(sig, c) feuer(D[UIS].S[sig], setmetatable({ KeyCode = Enum.KeyCode[TNAME[c]], UserInputType = Enum.UserInputType.Keyboard, UserInputState = Enum.UserInputState[sig == "InputBegan" and "Begin" or "End"] }, IO), false); local b = D[METH.GetService(game, "ContextActionService")].bind; if b then for n, a in b do if a.k[c] then weiter(coroutine.create(a.f), n, Enum.UserInputState[sig == "InputBegan" and "Begin" or "End"], { KeyCode = a.k[c] }) end end end end
	for c in INP.edge do if TNAME[c] then ereignis("InputBegan", c); if c == 32 then feuer(D[UIS].S.JumpRequest) end end end; for c in INP.up do if TNAME[c] then ereignis("InputEnded", c) end end
	if INP.klick > 0 then feuer(D[UIS].S.InputBegan, setmetatable({ KeyCode = Enum.KeyCode.Unknown, UserInputType = Enum.UserInputType.MouseButton1, Position = v3(INP.mx, INP.my, 0) }, IO), false); feuer(D[UIS].S.m1) end
	local e = js_events(); if e ~= "" then for _, q in string.split(e, "\n") do local a = string.split(q, "\t"); if a[1] == "9" then local g = js_neu(); if g and PLUS then setfenv(g, PLUS.ENV); weiter(coroutine.create(g)) end continue end; if a[2] == "0" and a[3] and a[3]:sub(1, 1) == "=" then local w = METH.FindFirstChild(a[1] == "2" and workspace or LP.PlayerGui, a[3]:sub(2), true); if not w then continue end; a[2] = tostring(D[w].id); a[3] = "" end; if PLUS and PLUS.ereignis(a[1], tonumber(a[2]), a[3]) then continue end; if a[1] == "6" then local z = METH.FindFirstChild(workspace, a[3], true); if z and figur then local p, g = z, 4; if METH.IsA(z, "BasePart") then p, g = z.Position, z.Size.Y / 2 else p = z:GetPivot().Position end; figur.d.P.CFrame = figur.d.P.CFrame - figur.d.P.CFrame.Position + p + v3(0, g + 2.9, 0); figur.v = v3(0, 0, 0) end end; local o = objekt(tonumber(a[2])); if o then local d = D[o]
		if a[1] == "1" then feuer(d.S.MouseButton1Down); feuer(d.S.MouseButton1Up); feuer(d.S.MouseButton1Click); feuer(d.S.Activated) elseif a[1] == "2" then local cd = METH.FindFirstChildOfClass(o, "ClickDetector") or (d.Parent and METH.FindFirstChildOfClass(d.Parent, "ClickDetector")); if cd then feuer(D[cd].S.MouseClick, LP) end elseif a[1] == "3" then setze(o, "Text", a[3] or ""); feuer(d.S.FocusLost, true) elseif a[1] == "4" then feuer(d.S.MouseEnter) elseif a[1] == "5" then feuer(d.S.MouseLeave) end end end end
end
eingaben()

-- Umgebung und Start -----------------------------------------------------------
local mathE = table.clone(math); if js_test then math.randomseed(7) end
local ENV = { print = print, warn = warn, typeof = typeof, game = game, Game = game, workspace = workspace, Workspace = workspace, Instance = Instance, Vector3 = Vector3, Vector2 = Vector2, CFrame = CFrame, Color3 = Color3, BrickColor = BrickColor, UDim = UDim, UDim2 = UDim2, Enum = Enum, TweenInfo = TweenInfo, NumberRange = NumberRange, ColorSequence = ColorSequence, NumberSequence = NumberSequence, Random = Random, RaycastParams = RaycastParams, DateTime = DateTime, task = task, wait = function(t) return task.wait(t or 0.03) end, spawn = task.defer, delay = task.delay, tick = function() return 1.8e9 + js_ms() / 1000 end, time = function() return jetzt end, elapsedTime = function() return jetzt end, shared = {}, _G = {}, os = { clock = function() return js_ms() / 1000 end, time = function(t) if t then return os.time(t) end return js_test and 1800000000 or os.time() end, date = os.date, difftime = os.difftime } }
local skript = neuInst("Script"); setzeEltern(skript, METH.GetService(game, "ServerScriptService")); ENV.script = skript
local HIER = getfenv(1); for _, k in { "math", "string", "table", "coroutine", "bit32", "utf8", "os", "buffer", "debug", "vector", "assert", "error", "ipairs", "pairs", "next", "pcall", "xpcall", "rawequal", "rawget", "rawlen", "rawset", "select", "setmetatable", "getmetatable", "tonumber", "tostring", "type", "unpack", "newproxy", "gcinfo", "_VERSION" } do if ENV[k] == nil then ENV[k] = HIER[k] end end
local studio = {}
local function haupt(f, welt, asserts, dauer)
	local err = nil; fehlerfang = function(e, spur) if type(e) ~= "string" then e = tostring(e) end; if not err then err = { e, spur or "" } end; if welt.mehr then schreibe(e, 2); err = nil end end
	setfenv(f, ENV); local figurwill, brauchtWelt = welt.figur, welt.welt
	if brauchtWelt then
		if welt.boden then local b = neuInst("Part"); D[b].P = { Name = "Baseplate", Size = v3(512, 16, 512), CFrame = CFrame.new(0, -8, 0), Anchored = true, Color = Color3.fromRGB(91, 154, 76), Material = Enum.Material.Grass }; setzeEltern(b, workspace); local s = neuInst("SpawnLocation"); D[s].P = { Name = "SpawnLocation", Size = v3(12, 1, 12), CFrame = CFrame.new(0, 0.5, 0), Anchored = true, Color = Color3.fromRGB(163, 162, 165) }; setzeEltern(s, workspace) end
	end
	if figurwill then task.defer(function() feuer(D[Players].S.PlayerAdded, LP); figurBauen() end) end
	weiter(coroutine.create(function() f() end)); for _, s in studio do weiter(coroutine.create(function() if not D[s.k].tot then s.f() end end)) end; if PLUS then PLUS.start() end; local ops = ""
	local ACC = 0
	local function offen() if err then return false end; if brauchtWelt then return true end return #plan > 0 end
	while offen() do
		faellig(); if err then break end
		if brauchtWelt then local s = bild(); local dt = js_frame(s); if dt == 0 then break end; jetzt += dt; eingaben(); if eingabenPlus then eingabenPlus(dt) end
			feuer(D[RunService].S.RenderStepped, dt); feuer(D[RunService].S.PreRender, dt); if D[RunService].bind then for _, g in D[RunService].bind do weiter(coroutine.create(g), dt) end end
			feuer(D[RunService].S.Stepped, jetzt, dt); feuer(D[RunService].S.PreSimulation, dt); ACC = min(ACC + dt, 0.1); while ACC >= 1 / 61 do tweenen(1 / 60); schritt(1 / 60); ACC -= 1 / 60 end; feuer(D[RunService].S.Heartbeat, dt); feuer(D[RunService].S.PostSimulation, dt)
		else local n = huge; for _, p in plan do n = min(n, p.t) end; if n > dauer then break end; if n > jetzt then js_sleep((n - jetzt) * 1000); jetzt = n end; tweenen(1 / 60) end
	end
	if err then return err[1], err[2] end; return nil
end
local function suche(p) local o = game; for _, n in string.split(p, ".") do if n == "workspace" or n == "Workspace" then o = workspace elseif n == "PlayerGui" then o = METH.FindFirstChild(LP, "PlayerGui") else o = o and (METH.FindFirstChild(o, n) or METH.FindFirstChild(o, n, true)) end end return o end
ENV.__suche = suche
-- Studio: mehrere Skripte, jedes mit eigenem script, dazu Module für require
local function dazu(f, art, name, wo)
	if art == "welt" then setfenv(f, ENV); f(); return end
	local k = neuInst(art == "modul" and "ModuleScript" or "Script"); D[k].P.Name = name; setzeEltern(k, wo ~= "" and ENV.__teile[wo] or METH.GetService(game, art == "modul" and "ReplicatedStorage" or "ServerScriptService"))
	setfenv(f, setmetatable({ script = k }, { __index = ENV })); if art == "modul" then D[k].modul = f else studio[#studio + 1] = { f = f, k = k } end
end
ENV.require = function(m)
	local d = typeof(m) == "Instance" and D[m]; if not d or d.K ~= "ModuleScript" then error("Attempted to call require with invalid argument(s).", 2) end; if not d.modul then error("Module code did not return exactly one value", 2) end
	if d.fertig == nil then local r = table.pack(d.modul()); if r.n ~= 1 or r[1] == nil then error("Module code did not return exactly one value", 2) end; d.fertig = r[1] end return d.fertig
end
-- Zugang für studio.luau
local KERN = { js_ops = js_ops, js_ms = js_ms, js_test = js_test, js_frame = js_frame, D = D, METH = METH, KLASSEN = KLASSEN, klasse = klasse, neuInst = neuInst, setzeEltern = setzeEltern, setze = setze, hole = hole, wert = wert, feuer = feuer, signal = signal, unter = unter, pfad = pfad, typ = typ, TYP = TYP, typeof = typeof, num = num, NIL = NIL, v3 = v3, v2 = v2, cf = cf, c3 = c3, V3 = V3, CF = CF, C3 = C3, quat = quat, ausquat = ausquat, achse = achse, schau = schau, dreh = dreh, rueck = rueck, orient = orient, hex = hex, ENV = ENV, Vector3 = Vector3, Vector2 = Vector2, CFrame = CFrame, Color3 = Color3, BrickColor = BrickColor, UDim2 = UDim2, UDim = UDim, Enum = Enum, Random = Random, RD = RD, task = task, weiter = weiter, warn = warn, schreibe = schreibe, game = game, workspace = workspace, Players = Players, Lighting = Lighting, LP = LP, kamera = kamera, UIS = UIS, RS = RS, RunService = RunService, teile = teile, jenc = jenc, jdec = jdec, dienst = dienst, guibaum = guibaum, guineu = guineu, spawnort = spawnort, TASTE = TASTE, TNAME = TNAME, IO = IO, NumberRange = NumberRange, ColorSequence = ColorSequence, NumberSequence = NumberSequence, CS = CS, NSQ = NSQ, weich = weich, objekt = objekt }
function KERN.jetzt() return jetzt end; function KERN.INP() return INP end; function KERN.weg() local w = weg; weg = {}; return w end; function KERN.schmutzig() return schmutzig end; function KERN.sauber() schmutzig = {} end; function KERN.figur(f) if f ~= nil then figur = f or nil end return figur end; function KERN.kamerawerte() return gierung, neigung, abstand end; function KERN.kameraset(a, b, c) gierung, neigung, abstand = a, b, c end
function KERN.an(p) PLUS = p; schritt = p.schritt; bild = p.bild; strahl = p.strahl; figurBauen = p.figurBauen; eingabenPlus = p.eingaben end
return haupt, ENV, dazu, KERN
