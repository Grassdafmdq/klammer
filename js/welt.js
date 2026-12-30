// Studio: Weltmodell und seine Übersetzung nach Luau und C++, dazu Vorlagen und fertige Verhalten.
import { Matrix4, Euler, MathUtils } from '../vendor/three.js?v=2';
/** Name, Anzeige, Nummer der Oberfläche */
export const STOFFE = [['Plastic', 'Plastik', 1], ['SmoothPlastic', 'Glattes Plastik', 2], ['Wood', 'Holz', 23], ['Brick', 'Ziegel', 22], ['Slate', 'Fels', 24], ['Concrete', 'Beton', 33], ['Marble', 'Marmor', 32], ['Metal', 'Metall', 27], ['Grass', 'Gras', 21], ['Sand', 'Sand', 25], ['Snow', 'Schnee', 31], ['Glass', 'Glas', 28], ['Neon', 'Neon', 29], ['CrackedLava', 'Lava', 30]];
export const FORMEN = { block: ['Block', 0, 'Cube'], kugel: ['Kugel', 1, 'Sphere'], zylinder: ['Zylinder', 2, 'Cylinder'], rampe: ['Rampe', 6, 'Ramp'], start: ['Startpunkt', 0, 'PlayerStart'] };
let nr = 0; export const neueId = v => v + Date.now().toString(36) + (nr++).toString(36);
export const teil = (o = {}) => ({ id: neueId('o'), name: 'Teil', form: 'block', p: [0, 2, 0], g: [4, 4, 4], r: [0, 0, 0], farbe: '#a3a2a5', mat: 'Plastic', fest: true, anker: true, durch: 0, licht: 0, tags: '', vorlage: false, klasse: '', ...o });
const boden = (o = {}) => teil({ name: 'Baseplate', p: [0, -1, 0], g: [160, 2, 160], farbe: '#5b9a4c', mat: 'Grass', ...o }), start = (p = [0, .5, 0]) => teil({ name: 'Start', form: 'start', p, g: [8, 1, 8], farbe: '#d8d8d8' });
const lq = s => '"' + String(s).replace(/[\\"]/g, '\\$&').replace(/[\n\r]/g, ' ') + '"', z = n => String(+(+n || 0).toFixed(4)), taglist = o => (o.tags || '').split(',').map(t => t.trim()).filter(Boolean);
export const drehung = r => new Matrix4().makeRotationFromEuler(new Euler(...r.map(MathUtils.degToRad), 'YXZ'));

// Luau --------------------------------------------------------------------------------
export function luau(P) {
  const L = ['local T, W, RS = {}, workspace, game:GetService("ReplicatedStorage"); __teile = T; local function M(id, art, name, form, px, py, pz, rx, ry, rz, sx, sy, sz, farbe, stoff, fest, anker, durch, licht, vorlage, tags) local p = Instance.new(art); p.Name = name; if form then p.Shape = Enum.PartType[form] end; p.Size = Vector3.new(sx, sy, sz); local c = CFrame.new(px, py, pz) * CFrame.fromOrientation(math.rad(rx), math.rad(ry), math.rad(rz)); if form == "Cylinder" then c *= CFrame.Angles(0, 0, math.rad(90)) end; p.CFrame = c; p.Color = Color3.fromHex(farbe); p.Material = Enum.Material[stoff]; p.CanCollide = fest; p.Anchored = anker; p.Transparency = durch; if licht > 0 then local l = Instance.new("PointLight"); l.Range = licht; l.Brightness = 2; l.Color = p.Color; l.Parent = p end; for _, t in tags do p:AddTag(t) end; T[id] = p; p.Parent = vorlage and RS or W end'];
  for (const o of P.teile) { let g = o.g.map(z); if (o.form === 'zylinder') { const d = z(Math.min(o.g[0], o.g[2])); g = [g[1], d, d]; } if (o.form === 'kugel') g = Array(3).fill(z(Math.min(...o.g))); L.push(`M(${lq(o.id)}, "${{ rampe: 'WedgePart', start: 'SpawnLocation' }[o.form] || 'Part'}", ${lq(o.name)}, ${{ kugel: '"Ball"', zylinder: '"Cylinder"' }[o.form] || 'nil'}, ${[...o.p, ...o.r].map(z)}, ${g}, "${o.farbe}", "${o.mat}", ${!!o.fest}, ${!!o.anker}, ${z(o.durch)}, ${z(o.licht)}, ${!!o.vorlage}, {${taglist(o).map(lq)}})`); }
  L.push(`game:GetService("Lighting").ClockTime = ${z(P.zeit)}; W.Gravity = ${z(P.schwere)}`);
  const da = new Set(P.teile.map(o => o.id)); return { lang: 'lua', src: '-- Studio', welt: { welt: true, boden: false, figur: true }, skripte: [{ art: 'welt', name: 'Welt', code: L.join('\n') }, ...P.lua.map(s => ({ art: s.art, name: s.name, wo: da.has(s.an) ? s.an : '', code: s.code }))] };
}

// C++ ---------------------------------------------------------------------------------
const nackt = c => c.replace(/\/\*[\s\S]*?\*\/|\/\/.*$|"(?:\\.|[^"\\\n])*"/gm, m => m.replace(/[^\n]/g, ' ')), KL = /\bclass\s+(?:\w+_API\s+)?(\w+)\s*(?:final\s*)?:\s*(?:public\s+)?(\w+)\s*\{/g;
/** alle Klassen aus dem C++-Code: {n, von, skript, zeile, ok} */
export function klassen(P) { const r = []; for (const s of P.cpp) { const c = nackt(s.code); for (const m of c.matchAll(KL)) r.push({ n: m[1], von: m[2], skript: s, zeile: c.slice(0, m.index).split('\n').length, ok: /^\s*GENERATED_(?:UCLASS_)?BODY\s*\(\s*\)/.test(c.slice(m.index + m[0].length)) }); } const w = n => { const v = r.find(k => k.n === n); return v ? w(v.von) : n; }; for (const k of r) k.wurzel = w(k.von); return r; }
const EIGEN = { AHUD: 1, AGameModeBase: 1, AGameMode: 1, ACharacter: 1 };
export const allein = k => k.wurzel in EIGEN; // läuft ohne Teil
export function cpp(P) {
  const K = klassen(P), kn = new Set(K.map(k => k.n)); for (const k of K) if (!k.ok && (k.wurzel in EIGEN || k.wurzel === 'AActor' || k.wurzel === 'APawn')) return { fehler: { skript: k.skript, zeile: k.zeile, text: `In der Klasse ${k.n} fehlt GENERATED_BODY(). Es gehört als Erstes in die geschweifte Klammer.` } };
  // Klassen, von denen andere erben, müssen zuerst kommen
  const S = [...P.cpp], tief = s => { let t = 0; for (const k of K.filter(q => q.skript === s)) { let v = K.find(q => q.n === k.von), n = 0; while (v && n < 20) { if (v.skript !== s) t = Math.max(t, ++n); else n++; v = K.find(q => q.n === v.von); } } return t; }; const T = new Map(S.map(s => [s, tief(s)])); S.sort((a, b) => T.get(a) - T.get(b));
  let src = '#include "unreal.h"\n'; for (const s of S) { let c = s.code.replace(/^([ \t]*)#[ \t]*include[ \t]*"/gm, '$1//"'); c = c.replace(/(\bclass\s+(?:\w+_API\s+)?(\w+)\s*(?:final\s*)?:\s*(?:public\s+)?(\w+)\s*\{(?:\s|\/\/.*)*?)GENERATED_(?:UCLASS_)?BODY\s*\(\s*\)/g, '$1KL_KLASSE($2, $3)'); src += `#line 1 "skript${P.cpp.indexOf(s)}.cpp"\n${c}\n`; }
  const zeilen = P.teile.map(o => { const m = drehung(o.r).elements, u = (a, b, c) => [-c, a, b].map(z), F = u(-m[8], -m[9], -m[10]), R = u(m[0], m[1], m[2]), U = u(m[4], m[5], m[6]), c = parseInt(o.farbe.slice(1), 16), f = ((c & 255) << 16 | c & 0xff00 | c >> 16) >>> 0; const start = o.form === 'start', k = kn.has(o.klasse) ? o.klasse : 'AStaticMeshActor'; return `{${lq(o.name)}, ${FORMEN[o.form][1]}, {${u(...o.p).map(v => z(v * 100))}}, {${[o.g[2], o.g[0], o.g[1]].map(v => z(v * 100))}}, {${[...F, ...R, ...U]}}, 0xff${f.toString(16).padStart(6, '0')}u, ${STOFFE.find(q => q[0] === o.mat)?.[2] || 1}, ${z(1 - o.durch)}, ${z(o.licht)}, ${!o.anker && !start}, ${!!o.fest}, ${!!o.vorlage}, ${start}, ${lq(taglist(o).join('\t'))}, &${k}::StaticClass}`; });
  const extra = K.filter(k => allein(k) && !P.teile.some(o => o.klasse === k.n) && !K.some(q => q.von === k.n)), held = extra.find(k => k.wurzel === 'ACharacter');
  src += `#line 1 "welt.cpp"\nstruct KlZeile { const char* n; int form; double p[3], g[3], a[9]; uint32_t f; int mat; float deck, licht; bool physik, fest, vorlage, start; const char* tags; UClass* (*k)(); };\nstatic const KlZeile KlTeile[] = {\n${zeilen.join(',\n')}${zeilen.length ? ',\n' : ''}{nullptr}};\nint main() {\n\tauto& W = GKlWelt; W.Schwere = ${z(P.schwere * 100)}; W.Nr = 0; bool hat = false;\n\tfor (const KlZeile* t = KlTeile; t->n; t++) { FKlBau b; b.Hat = true; b.L = {t->n, t->form, {t->g[0], t->g[1], t->g[2]}, t->f, t->mat, t->deck, t->licht, t->physik, t->fest, {}}; for (const char* c = t->tags; *c;) { const char* e = strchr(c, '\\t'); if (!e) e = c + strlen(c); b.L.Tags.push_back(std::string(c, e)); c = *e ? e + 1 : e; } b.Ort = {t->p[0], t->p[1], t->p[2]}; const double* a = t->a; b.Dreh = KlDreh({a[0], a[1], a[2]}, {a[3], a[4], a[5]}, {a[6], a[7], a[8]}); UClass* k = t->k(); bool da = k == AStaticMeshActor::StaticClass(); for (auto& l : W.Looks) if (l.first == k) da = true; if (!da) W.Looks.push_back({k, b.L}); if (t->start && !hat) { hat = true; W.Start = b.Ort + FVector(0, 0, t->g[2] / 2 + 300); } if (!t->vorlage) W.baue(k, b); }\n${extra.filter(k => k !== held && k.wurzel !== 'ACharacter').map(k => `\t{ FKlBau b; b.Hat = true; b.L.Fest = false; b.L.Name = "${k.n.slice(1)}"; b.L.Deck = 0; W.baue(${k.n}::StaticClass(), b); }\n`).join('')}${held ? `\tW.SpielerK = ${held.n}::StaticClass();\n` : ''}\tKl::lauf(${z(P.zeit)});\n}\n`;
  return { lang: 'cpp', src };
}
/** Fehler von Clang den Skripten zuordnen */
export function cppfehler(P, log) { const r = []; for (const q of log.split('\n')) { const m = /^\/?(skript(\d+)|welt|main|klammer\/unreal|.*unreal)\.(?:cpp|h):(\d+):(?:\d+): (?:fatal )?(error|warning): (.*)$/.exec(q); if (m) r.push({ skript: m[2] === undefined ? null : P.cpp[+m[2]], zeile: m[2] === undefined ? 0 : +m[3], art: m[4], text: m[5] }); else if (/undefined symbol/.test(q)) r.push({ skript: null, zeile: 0, art: 'error', text: q.replace(/^wasm-ld: error: .*?: /, '') }); } return r; }
export const programm = P => (P.lang === 'cpp' ? cpp(P) : luau(P));

// Datei für das echte Roblox Studio ------------------------------------------------------
export function rbxmx(P) {
  const x = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])), cd = s => '<![CDATA[' + s.replace(/]]>/g, ']]]]><![CDATA[>') + ']]>', MT = { Plastic: 256, SmoothPlastic: 272, Neon: 288, Wood: 512, Marble: 784, Slate: 800, Concrete: 816, Brick: 848, Metal: 1088, Grass: 1280, Sand: 1296, Snow: 1328, CrackedLava: 804, Glass: 1568 }; let n = 0;
  const skript = s => `<Item class="${s.art === 'modul' ? 'ModuleScript' : 'Script'}" referent="RBX${n++}"><Properties><string name="Name">${x(s.name)}</string><ProtectedString name="Source">${cd(s.code)}</ProtectedString></Properties></Item>`;
  const eins = o => { const m = drehung(o.r); let g = o.g; if (o.form === 'zylinder') { const d = Math.min(g[0], g[2]); g = [g[1], d, d]; m.multiply(new Matrix4().makeRotationZ(Math.PI / 2)); } const e = m.elements, c = parseInt(o.farbe.slice(1), 16); return `<Item class="${{ rampe: 'WedgePart', start: 'SpawnLocation' }[o.form] || 'Part'}" referent="RBX${n++}"><Properties><string name="Name">${x(o.name)}</string><bool name="Anchored">${!!o.anker}</bool><bool name="CanCollide">${!!o.fest}</bool><CoordinateFrame name="CFrame"><X>${z(o.p[0])}</X><Y>${z(o.p[1])}</Y><Z>${z(o.p[2])}</Z>${[0, 4, 8, 1, 5, 9, 2, 6, 10].map((k, i) => `<R${Math.floor(i / 3)}${i % 3}>${z(e[k])}</R${Math.floor(i / 3)}${i % 3}>`).join('')}</CoordinateFrame><Color3uint8 name="Color3uint8">${(0xff000000 | c) >>> 0}</Color3uint8><token name="Material">${MT[o.mat] || 256}</token><Vector3 name="size"><X>${z(g[0])}</X><Y>${z(g[1])}</Y><Z>${z(g[2])}</Z></Vector3><float name="Transparency">${z(o.durch)}</float>${o.form === 'kugel' || o.form === 'zylinder' ? `<token name="shape">${o.form === 'kugel' ? 0 : 2}</token>` : ''}${taglist(o).length ? `<BinaryString name="Tags">${btoa(unescape(encodeURIComponent(taglist(o).join('\0'))))}</BinaryString>` : ''}</Properties>${o.licht > 0 ? `<Item class="PointLight" referent="RBX${n++}"><Properties><string name="Name">PointLight</string><float name="Range">${z(o.licht)}</float><float name="Brightness">2</float></Properties></Item>` : ''}${P.lua.filter(s => s.an === o.id).map(skript).join('')}</Item>`; };
  const ord = (name, t) => `<Item class="Folder" referent="RBX${n++}"><Properties><string name="Name">${name}</string></Properties>${t}</Item>`, da = new Set(P.teile.map(o => o.id)), frei = P.lua.filter(s => !da.has(s.an)); const V = P.teile.filter(o => o.vorlage), O = P.teile.filter(o => !o.vorlage);
  return `<roblox version="4">${`<Item class="Model" referent="RBX${n++}"><Properties><string name="Name">${x(P.name)}</string></Properties>${O.map(eins).join('')}</Item>`}${V.length || frei.some(s => s.art === 'modul') ? ord('Nach ReplicatedStorage ziehen', V.map(eins).join('') + frei.filter(s => s.art === 'modul').map(skript).join('')) : ''}${frei.some(s => s.art !== 'modul') ? ord('Nach ServerScriptService ziehen', frei.filter(s => s.art !== 'modul').map(skript).join('')) : ''}</roblox>`;
}

// Fertige Verhalten: dasselbe in beiden Sprachen ---------------------------------------------
const akt = (name, innen, drum = '') => `#include "CoreMinimal.h"\n#include "GameFramework/Actor.h"\n\nUCLASS()\nclass ${name} : public AActor\n{\n    GENERATED_BODY()\n\npublic:\n${innen.trim().split('\n').map(q => q && '    ' + q).join('\n')}\n};\n${drum}`;
const HIT = 'virtual void NotifyHit(UPrimitiveComponent* MyComp, AActor* Other, UPrimitiveComponent* OtherComp, bool bSelfMoved, FVector HitLocation, FVector HitNormal, FVector NormalImpulse, const FHitResult& Hit) override';
export const VERHALTEN = [
  { n: 'Drehen', s: 'Dreht sich um sich selbst', k: 'ADreher', lua: `-- Dreht dieses Teil jede Sekunde um 90 Grad
local RunService = game:GetService("RunService")
local teil = script.Parent
local TEMPO = 90

RunService.Heartbeat:Connect(function(dt)
    local drehung = CFrame.Angles(0, math.rad(TEMPO) * dt, 0)
    teil.CFrame = CFrame.new(teil.Position) * drehung * teil.CFrame.Rotation
end)
`, cpp: `
// Grad pro Sekunde
float Tempo = 90.f;

virtual void Tick(float DeltaTime) override
{
    Super::Tick(DeltaTime);
    AddActorWorldRotation(FRotator(0, Tempo * DeltaTime, 0));
}` },
  { n: 'Schweben', s: 'Bewegt sich sanft auf und ab', k: 'ASchweber', lua: `-- Schwebt um 2 Studs auf und ab
local RunService = game:GetService("RunService")
local teil = script.Parent
local start = teil.CFrame
local HOEHE = 2

RunService.Heartbeat:Connect(function()
    local y = math.sin(time() * 2) * HOEHE
    teil.CFrame = start + Vector3.new(0, y, 0)
end)
`, cpp: `
// 200 Einheiten sind 2 Meter
float Hoehe = 200.f;
FVector Start;

virtual void BeginPlay() override
{
    Super::BeginPlay();
    Start = GetActorLocation();
}

virtual void Tick(float DeltaTime) override
{
    Super::Tick(DeltaTime);
    float Z = FMath::Sin(GetWorld()->GetTimeSeconds() * 2) * Hoehe;
    SetActorLocation(Start + FVector(0, 0, Z));
}` },
  { n: 'Hin und her', s: 'Eine Plattform, die einen mitnimmt', k: 'APlattform', lua: `-- Fährt 12 Studs nach vorn und wieder zurück
local TweenService = game:GetService("TweenService")
local teil = script.Parent
local WEG = Vector3.new(0, 0, -12)

local info = TweenInfo.new(3, Enum.EasingStyle.Sine, Enum.EasingDirection.InOut, -1, true)
TweenService:Create(teil, info, {Position = teil.Position + WEG}):Play()
`, cpp: `
FVector Start;
// 1200 Einheiten nach vorn (X)
FVector Weg = FVector(1200, 0, 0);

virtual void BeginPlay() override
{
    Super::BeginPlay();
    Start = GetActorLocation();
}

virtual void Tick(float DeltaTime) override
{
    Super::Tick(DeltaTime);
    // Anteil wandert weich zwischen 0 und 1
    float Anteil = (1 - FMath::Cos(GetWorld()->GetTimeSeconds())) / 2;
    SetActorLocation(FMath::Lerp(Start, Start + Weg, Anteil));
}` },
  { n: 'Lava', s: 'Wer es berührt, verliert alle Leben', k: 'ALava', weich: true, lua: `-- Wer dieses Teil berührt, muss neu starten
local teil = script.Parent

teil.Touched:Connect(function(anderes)
    local humanoid = anderes.Parent:FindFirstChildOfClass("Humanoid")
    if humanoid then
        humanoid.Health = 0
    end
end)
`, cpp: `
// Läuft, sobald etwas in dieses Teil hineinkommt
virtual void NotifyActorBeginOverlap(AActor* Other) override
{
    Super::NotifyActorBeginOverlap(Other);
    if (Cast<ACharacter>(Other))
    {
        UGameplayStatics::ApplyDamage(Other, 100.f, nullptr, this, nullptr);
    }
}` },
  { n: 'Einsammeln', s: 'Verschwindet und gibt einen Punkt', k: 'ASammelstueck', weich: true, lua: `-- Gibt beim Berühren einen Punkt und verschwindet
local Players = game:GetService("Players")
local teil = script.Parent

teil.Touched:Connect(function(anderes)
    local spieler = Players:GetPlayerFromCharacter(anderes.Parent)
    if not spieler then
        return
    end
    local punkte = (spieler:GetAttribute("Punkte") or 0) + 1
    spieler:SetAttribute("Punkte", punkte)
    print("Punkte:", punkte)
    teil:Destroy()
end)
`, cpp: `
// Gehört allen Sammelstücken gemeinsam
static inline int32 Punkte = 0;

virtual void NotifyActorBeginOverlap(AActor* Other) override
{
    Super::NotifyActorBeginOverlap(Other);
    if (!Cast<ACharacter>(Other))
    {
        return;
    }
    Punkte++;
    GEngine->AddOnScreenDebugMessage(1, 3.f, FColor::Yellow, FString::Printf(TEXT("Punkte: %d"), Punkte));
    Destroy();
}` },
  { n: 'Sprungfeld', s: 'Schleudert die Figur hoch', k: 'ASprungfeld', lua: `-- Schleudert die Figur nach oben
local teil = script.Parent
local KRAFT = 90

teil.Touched:Connect(function(anderes)
    local wurzel = anderes.Parent:FindFirstChild("HumanoidRootPart")
    if wurzel then
        wurzel.AssemblyLinearVelocity = Vector3.new(0, KRAFT, 0)
    end
end)
`, cpp: `
float Kraft = 9000.f;

// Läuft, wenn etwas gegen dieses feste Teil stößt
${HIT}
{
    if (ACharacter* Figur = Cast<ACharacter>(Other))
    {
        Figur->LaunchCharacter(FVector(0, 0, Kraft), false, true);
    }
}` },
  { n: 'Tür', s: 'Geht auf, wenn man näher kommt', k: 'ATuer', lua: `-- Schiebt sich nach oben, solange jemand in der Nähe ist
local Players = game:GetService("Players")
local RunService = game:GetService("RunService")
local teil = script.Parent
local zu = teil.Position
local auf = zu + Vector3.new(0, teil.Size.Y, 0)
local NAH = 12

RunService.Heartbeat:Connect(function(dt)
    local ziel = zu
    for _, spieler in Players:GetPlayers() do
        local wurzel = spieler.Character and spieler.Character:FindFirstChild("HumanoidRootPart")
        if wurzel and (wurzel.Position - zu).Magnitude < NAH then
            ziel = auf
        end
    end
    teil.Position = teil.Position:Lerp(ziel, math.min(1, dt * 5))
end)
`, cpp: `
FVector Zu;
float Nah = 1200.f;

virtual void BeginPlay() override
{
    Super::BeginPlay();
    Zu = GetActorLocation();
}

virtual void Tick(float DeltaTime) override
{
    Super::Tick(DeltaTime);
    ACharacter* Spieler = UGameplayStatics::GetPlayerCharacter(GetWorld(), 0);
    FVector Ziel = Zu;
    if (Spieler && FVector::Dist(Spieler->GetActorLocation(), Zu) < Nah)
    {
        Ziel = Zu + FVector(0, 0, 800);
    }
    SetActorLocation(FMath::VInterpTo(GetActorLocation(), Ziel, DeltaTime, 5.f));
}` },
  { n: 'Verfolger', s: 'Läuft der Figur hinterher und tut weh', k: 'AVerfolger', weich: true, lua: `-- Läuft der Figur hinterher, wenn sie nah genug ist
local Players = game:GetService("Players")
local RunService = game:GetService("RunService")
local teil = script.Parent
local TEMPO = 10
local SICHT = 45

RunService.Heartbeat:Connect(function(dt)
    local spieler = Players:GetPlayers()[1]
    local wurzel = spieler and spieler.Character and spieler.Character:FindFirstChild("HumanoidRootPart")
    if not wurzel then
        return
    end
    local weg = wurzel.Position - teil.Position
    weg = Vector3.new(weg.X, 0, weg.Z)
    if weg.Magnitude > 1 and weg.Magnitude < SICHT then
        teil.CFrame = CFrame.lookAt(teil.Position, teil.Position + weg) + weg.Unit * TEMPO * dt
    end
end)

teil.Touched:Connect(function(anderes)
    local humanoid = anderes.Parent:FindFirstChildOfClass("Humanoid")
    if humanoid then
        humanoid:TakeDamage(35)
    end
end)
`, cpp: `
float Tempo = 1000.f;
float Sicht = 4500.f;

virtual void Tick(float DeltaTime) override
{
    Super::Tick(DeltaTime);
    ACharacter* Spieler = UGameplayStatics::GetPlayerCharacter(GetWorld(), 0);
    if (!Spieler)
    {
        return;
    }
    FVector Weg = Spieler->GetActorLocation() - GetActorLocation();
    Weg.Z = 0;
    if (Weg.Size() > 100 && Weg.Size() < Sicht)
    {
        SetActorRotation(Weg.Rotation());
        AddActorWorldOffset(Weg.GetSafeNormal() * Tempo * DeltaTime);
    }
}

virtual void NotifyActorBeginOverlap(AActor* Other) override
{
    Super::NotifyActorBeginOverlap(Other);
    UGameplayStatics::ApplyDamage(Other, 35.f, nullptr, this, nullptr);
}` },
  { n: 'Farbe wechseln', s: 'Jede Sekunde eine andere Farbe', k: 'AFarbwechsler', lua: `-- Wechselt jede Sekunde die Farbe
local teil = script.Parent

while true do
    teil.Color = Color3.fromHSV(math.random(), 0.8, 1)
    task.wait(1)
end
`, cpp: `
FTimerHandle Uhr;

virtual void BeginPlay() override
{
    Super::BeginPlay();
    // Jede Sekunde Wechsle aufrufen, immer wieder
    GetWorldTimerManager().SetTimer(Uhr, this, &AFarbwechsler::Wechsle, 1.f, true);
}

void Wechsle()
{
    // SetActorColor gibt es nur hier. In Unreal ändert man das Material.
    SetActorColor(FLinearColor::MakeRandomColor());
}` },
  { n: 'Anklicken', s: 'Reagiert auf Klick oder Tippen', k: 'AKlickteil', lua: `-- Wird bei jedem Klick ein bisschen größer
local teil = script.Parent
local klick = Instance.new("ClickDetector")
klick.Parent = teil

klick.MouseClick:Connect(function(spieler)
    print(spieler.Name .. " hat geklickt")
    teil.Size *= 1.2
end)
`, cpp: `
virtual void NotifyActorOnClicked(FKey Taste) override
{
    UE_LOG(LogTemp, Display, TEXT("%s wurde angeklickt"), *GetName());
    SetActorScale3D(GetActorScale3D() * 1.2);
}` },
  { n: 'Wackelsteg', s: 'Verschwindet kurz, nachdem man darauf tritt', k: 'AWackelsteg', lua: `-- Verschwindet nach dem Betreten und kommt nach 3 Sekunden wieder
local teil = script.Parent
local belegt = false

teil.Touched:Connect(function(anderes)
    if belegt or not anderes.Parent:FindFirstChildOfClass("Humanoid") then
        return
    end
    belegt = true
    teil.Transparency = 0.5
    task.wait(0.6)
    teil.Transparency = 1
    teil.CanCollide = false
    task.wait(3)
    teil.Transparency = 0
    teil.CanCollide = true
    belegt = false
end)
`, cpp: `
FTimerHandle Uhr;
bool bBelegt = false;

${HIT}
{
    if (!bBelegt && Cast<ACharacter>(Other))
    {
        bBelegt = true;
        GetWorldTimerManager().SetTimer(Uhr, this, &AWackelsteg::Weg, 0.6f, false);
    }
}

void Weg()
{
    SetActorHiddenInGame(true);
    SetActorEnableCollision(false);
    GetWorldTimerManager().SetTimer(Uhr, this, &AWackelsteg::Zurueck, 3.f, false);
}

void Zurueck()
{
    SetActorHiddenInGame(false);
    SetActorEnableCollision(true);
    bBelegt = false;
}` },
].map(v => ({ ...v, cpp: akt(v.k, v.cpp) }));
export const leerSkript = { lua: an => an ? 'local teil = script.Parent\n\nprint("Hallo von", teil.Name)\n' : 'print("Hallo Studio")\n', modul: () => 'local Modul = {}\n\nfunction Modul.gruss(name)\n    return "Hallo " .. name\nend\n\nreturn Modul\n', cpp: n => akt(n, `
// Läuft einmal beim Start
virtual void BeginPlay() override
{
    Super::BeginPlay();
    UE_LOG(LogTemp, Display, TEXT("Hallo von %s"), *GetName());
}

// Läuft bei jedem Bild
virtual void Tick(float DeltaTime) override
{
    Super::Tick(DeltaTime);
}`) };

// Vorlagen: jedes Spiel gibt es in Luau und in C++ -----------------------------------------------
const V = n => VERHALTEN.find(v => v.n === n), lua = (name, code, an = '', art = 'script') => ({ id: neueId('s'), name, art, an, code }), cp = (name, code) => ({ id: neueId('s'), name, code });
const neu = (name, teile, o) => ({ id: neueId('p'), name, t: Date.now(), lang: 'lua', zeit: 14, schwere: 196.2, lua: [], cpp: [], ...o, teile });
export const VORLAGEN = [
  { name: 'Leere Welt', satz: 'Nur Boden und Startpunkt', bau: () => neu('Leere Welt', [boden(), start()]) },
  { name: 'Münzjagd', satz: 'Sammle alle Münzen ein', bau: () => {
    const t = [boden(), start()]; const orte = [[10, 0], [18, -8], [18, -20], [6, -26], [-8, -24], [-18, -14], [-20, 0], [-10, 10]]; orte.forEach(([x, z], i) => t.push(teil({ name: 'Muenze' + (i + 1), form: 'zylinder', p: [x, 3, z], g: [3, .5, 3], r: [90, 0, 0], farbe: '#ffc825', mat: 'SmoothPlastic', fest: false, tags: 'Muenze', klasse: 'AMuenze' })));
    t.push(teil({ name: 'Podest', p: [6, 1.5, -26], g: [8, 3, 8], farbe: '#b58a5a', mat: 'Wood' }), teil({ name: 'Rampe', form: 'rampe', p: [6, 1.5, -18], g: [6, 3, 8], r: [0, 180, 0], farbe: '#9c7347', mat: 'Wood' }), teil({ name: 'Mauer', p: [-14, 2, -18], g: [2, 4, 10], farbe: '#b0573d', mat: 'Brick' })); t.find(o => o.name === 'Muenze4').p[1] = 6;
    return neu('Münzjagd', t, { lua: [lua('Punktestand', `-- Legt für jeden Spieler die Anzeige oben rechts an
local Players = game:GetService("Players")

Players.PlayerAdded:Connect(function(spieler)
    local stand = Instance.new("Folder")
    stand.Name = "leaderstats"
    stand.Parent = spieler

    local muenzen = Instance.new("IntValue")
    muenzen.Name = "Muenzen"
    muenzen.Parent = stand
end)
`), lua('Muenzen', `-- Ein Skript für alle Teile mit dem Tag "Muenze"
local CollectionService = game:GetService("CollectionService")
local Players = game:GetService("Players")
local RunService = game:GetService("RunService")

local offen = #CollectionService:GetTagged("Muenze")

local function einrichten(muenze)
    muenze.Touched:Connect(function(anderes)
        local spieler = Players:GetPlayerFromCharacter(anderes.Parent)
        if not spieler or not muenze.Parent then
            return
        end
        muenze:Destroy()
        spieler.leaderstats.Muenzen.Value += 1
        offen -= 1
        if offen == 0 then
            print("Alle Münzen gefunden!")
        end
    end)
end

for _, muenze in CollectionService:GetTagged("Muenze") do
    einrichten(muenze)
end

RunService.Heartbeat:Connect(function(dt)
    for _, muenze in CollectionService:GetTagged("Muenze") do
        muenze.CFrame = CFrame.new(muenze.Position) * CFrame.Angles(0, dt * 2, 0) * muenze.CFrame.Rotation
    end
end)
`)], cpp: [cp('Muenze', akt('AMuenze', `
// Gehören allen Münzen gemeinsam
static inline int32 Gesammelt = 0;
static inline int32 Alle = 0;

virtual void BeginPlay() override
{
    Super::BeginPlay();
    Alle++;
}

virtual void Tick(float DeltaTime) override
{
    Super::Tick(DeltaTime);
    AddActorWorldRotation(FRotator(0, 115 * DeltaTime, 0));
}

virtual void NotifyActorBeginOverlap(AActor* Other) override
{
    Super::NotifyActorBeginOverlap(Other);
    if (!Cast<ACharacter>(Other))
    {
        return;
    }
    Gesammelt++;
    if (Gesammelt == Alle)
    {
        UE_LOG(LogTemp, Display, TEXT("Alle Münzen gefunden!"));
    }
    Destroy();
}`)), cp('Anzeige', `#include "CoreMinimal.h"
#include "GameFramework/HUD.h"

// Eine Klasse, die von AHUD erbt, zeichnet auf den Bildschirm
UCLASS()
class AAnzeige : public AHUD
{
    GENERATED_BODY()

public:
    virtual void DrawHUD() override
    {
        Super::DrawHUD();
        FString Text = FString::Printf(TEXT("Münzen: %d / %d"), AMuenze::Gesammelt, AMuenze::Alle);
        DrawText(Text, FLinearColor::White, 760, 20, nullptr, 1.2f);
    }
};
`)] }); } },
  { name: 'Hindernislauf', satz: 'Springen, fahren, nicht in die Lava', bau: () => {
    const L = teil({ name: 'Lava', p: [0, -3, -42], g: [40, 2, 90], farbe: '#ff5a1f', mat: 'CrackedLava', fest: false, tags: 'Lava', klasse: 'ALava' }), pl = teil({ name: 'Plattform', p: [0, 1, -32], g: [7, 1, 7], farbe: '#2352e8', mat: 'SmoothPlastic', klasse: 'APlattform' }), zi = teil({ name: 'Ziel', p: [0, 1.2, -78], g: [12, 1, 10], farbe: '#33d17a', mat: 'Neon', klasse: 'AZiel' }), w = [[-3, -58, '#e2332a'], [3, -65, '#ffd43b']].map(([x, z, f], i) => teil({ name: 'Steg' + (i + 1), p: [x, 1, z], g: [5, 1, 5], farbe: f, mat: 'SmoothPlastic', klasse: 'AWackelsteg' }));
    return neu('Hindernislauf', [teil({ name: 'Insel', p: [0, -1, 8], g: [24, 2, 22], farbe: '#6b7a4a', mat: 'Grass' }), start([0, .5, 12]), L, ...[[0, -8], [5, -15], [-1, -22]].map(([x, z], i) => teil({ name: 'Stufe' + (i + 1), p: [x, .5 + i * .5, z], g: [5, 1, 5], farbe: '#d9c7a0', mat: 'Marble' })), pl, ...w, zi, teil({ name: 'Laterne', form: 'kugel', p: [0, 9, -78], g: [2, 2, 2], farbe: '#fff2b0', mat: 'Neon', licht: 40 })], { zeit: 17.2, lua: [lua('LavaSkript', V('Lava').lua, L.id), lua('Fahren', V('Hin und her').lua, pl.id), ...w.map(o => lua('Wackeln', V('Wackelsteg').lua, o.id)), lua('ZielSkript', `-- Misst die Zeit bis zum Ziel
local Players = game:GetService("Players")
local teil = script.Parent
local start = os.clock()
local fertig = false

teil.Touched:Connect(function(anderes)
    local spieler = Players:GetPlayerFromCharacter(anderes.Parent)
    if spieler and not fertig then
        fertig = true
        print(string.format("Im Ziel nach %.1f Sekunden", os.clock() - start))
    end
end)
`, zi.id)], cpp: [cp('Lava', V('Lava').cpp), cp('Plattform', V('Hin und her').cpp), cp('Wackelsteg', V('Wackelsteg').cpp), cp('Ziel', akt('AZiel', `
bool bFertig = false;

${HIT}
{
    if (!bFertig && Cast<ACharacter>(Other))
    {
        bFertig = true;
        FString Text = FString::Printf(TEXT("Im Ziel nach %.1f Sekunden"), GetWorld()->GetTimeSeconds());
        GEngine->AddOnScreenDebugMessage(-1, 10.f, FColor::Green, Text);
        UE_LOG(LogTemp, Display, TEXT("%s"), *Text);
    }
}`))] }); } },
  { name: 'Nachtwache', satz: 'Finde den Schlüssel, bevor sie dich kriegen', bau: () => {
    const wand = (x, z, sx, sz) => teil({ name: 'Mauer', p: [x, 4, z], g: [sx, 8, sz], farbe: '#7d7f8a', mat: 'Slate' }), tor = teil({ name: 'Tor', p: [0, 4, -40], g: [10, 8, 1.5], farbe: '#6b4a2b', mat: 'Wood', klasse: 'ATor' }), sch = teil({ name: 'Schluessel', p: [24, 2.5, -30], g: [1, 3, 1], farbe: '#ffd43b', mat: 'Neon', fest: false, licht: 14, klasse: 'ASchluessel' }), v = [[-18, -26], [14, -20]].map(([x, z], i) => teil({ name: 'Waechter' + (i + 1), p: [x, 2.5, z], g: [3, 5, 3], farbe: '#d6293b', mat: 'SmoothPlastic', fest: false, licht: 16, klasse: 'AVerfolger' })), sieg = teil({ name: 'Ausgang', p: [0, .3, -48], g: [10, .6, 8], farbe: '#33d17a', mat: 'Neon', licht: 24, klasse: 'AAusgang' });
    return neu('Nachtwache', [boden({ farbe: '#4c5a44' }), start([0, .5, 4]), wand(-20, -40, 30, 2), wand(20, -40, 30, 2), wand(-35, -8, 2, 66), wand(35, -8, 2, 66), wand(0, 24, 70, 2), teil({ name: 'Versteck', p: [-12, 3, -8], g: [8, 6, 2], farbe: '#7d7f8a', mat: 'Slate' }), teil({ name: 'Kiste', p: [18, 1.5, -6], g: [3, 3, 3], farbe: '#9c7347', mat: 'Wood', anker: false }), teil({ name: 'Lampe', form: 'kugel', p: [0, 7, 0], g: [1.5, 1.5, 1.5], farbe: '#ffe2a0', mat: 'Neon', licht: 30 }), tor, sch, ...v, sieg], { zeit: 22, lua: [...v.map(o => lua('Verfolgen', V('Verfolger').lua, o.id)), lua('SchluesselSkript', `-- Wer den Schlüssel nimmt, bekommt ein Attribut
local Players = game:GetService("Players")
local teil = script.Parent

teil.Touched:Connect(function(anderes)
    local spieler = Players:GetPlayerFromCharacter(anderes.Parent)
    if spieler then
        spieler:SetAttribute("Schluessel", true)
        print("Du hast den Schlüssel. Lauf zum Tor!")
        teil:Destroy()
    end
end)
`, sch.id), lua('TorSkript', `-- Öffnet sich nur mit Schlüssel
local Players = game:GetService("Players")
local TweenService = game:GetService("TweenService")
local tor = script.Parent
local offen = false

tor.Touched:Connect(function(anderes)
    local spieler = Players:GetPlayerFromCharacter(anderes.Parent)
    if not spieler or offen then
        return
    end
    if spieler:GetAttribute("Schluessel") then
        offen = true
        local ziel = {Position = tor.Position + Vector3.new(0, 8, 0)}
        TweenService:Create(tor, TweenInfo.new(1.5), ziel):Play()
    else
        print("Verschlossen. Du brauchst den Schlüssel.")
    end
end)
`, tor.id), lua('AusgangSkript', `script.Parent.Touched:Connect(function(anderes)
    if anderes.Parent:FindFirstChildOfClass("Humanoid") then
        print("Entkommen!")
    end
end)
`, sieg.id)], cpp: [cp('Verfolger', V('Verfolger').cpp), cp('Schluessel', akt('ASchluessel', `
static inline bool bGefunden = false;

virtual void NotifyActorBeginOverlap(AActor* Other) override
{
    Super::NotifyActorBeginOverlap(Other);
    if (Cast<ACharacter>(Other))
    {
        bGefunden = true;
        GEngine->AddOnScreenDebugMessage(-1, 4.f, FColor::Yellow, TEXT("Du hast den Schlüssel. Lauf zum Tor!"));
        Destroy();
    }
}`)), cp('Tor', akt('ATor', `
FVector Ziel;

virtual void BeginPlay() override
{
    Super::BeginPlay();
    Ziel = GetActorLocation();
}

virtual void Tick(float DeltaTime) override
{
    Super::Tick(DeltaTime);
    SetActorLocation(FMath::VInterpTo(GetActorLocation(), Ziel, DeltaTime, 3.f));
}

${HIT}
{
    if (!Cast<ACharacter>(Other))
    {
        return;
    }
    if (ASchluessel::bGefunden)
    {
        Ziel = FVector(Ziel.X, Ziel.Y, 1200);
    }
    else
    {
        GEngine->AddOnScreenDebugMessage(2, 3.f, FColor::Red, TEXT("Verschlossen. Du brauchst den Schlüssel."));
    }
}`)), cp('Ausgang', akt('AAusgang', `
${HIT}
{
    if (Cast<ACharacter>(Other))
    {
        GEngine->AddOnScreenDebugMessage(3, 10.f, FColor::Green, TEXT("Entkommen!"));
        UE_LOG(LogTemp, Display, TEXT("Entkommen!"));
    }
}`))] }); } },
  { name: 'Kugelregen', satz: 'Weich aus, so lange du kannst', bau: () => {
    const k = teil({ name: 'Kugel', form: 'kugel', p: [0, 3, 0], g: [5, 5, 5], farbe: '#e2332a', mat: 'SmoothPlastic', anker: false, vorlage: true, klasse: 'AKugel' }), rand = (x, z, sx, sz) => teil({ name: 'Rand', p: [x, 1, z], g: [sx, 2, sz], farbe: '#22242a', mat: 'Metal' });
    return neu('Kugelregen', [teil({ name: 'Arena', p: [0, -1, 0], g: [50, 2, 50], farbe: '#d9d4c5', mat: 'Concrete' }), start([0, .5, 0]), rand(0, -24.5, 50, 1), rand(0, 24.5, 50, 1), rand(-24.5, 0, 1, 50), rand(24.5, 0, 1, 50), k], { zeit: 9, lua: [lua('Regen', `-- Lässt Kopien der Vorlage vom Himmel fallen, immer schneller
local ReplicatedStorage = game:GetService("ReplicatedStorage")
local Debris = game:GetService("Debris")
local vorlage = ReplicatedStorage:WaitForChild("Kugel")
local pause = 1

while true do
    local kugel = vorlage:Clone()
    kugel.Position = Vector3.new(math.random(-20, 20), 45, math.random(-20, 20))
    kugel.Color = Color3.fromHSV(math.random(), 0.8, 0.95)
    kugel.Touched:Connect(function(anderes)
        local humanoid = anderes.Parent:FindFirstChildOfClass("Humanoid")
        if humanoid then
            humanoid:TakeDamage(40)
            kugel:Destroy()
        end
    end)
    kugel.Parent = workspace
    Debris:AddItem(kugel, 6)
    task.wait(pause)
    pause = math.max(0.25, pause * 0.98)
end
`), lua('Uhr', `-- Zählt, wie lange du überlebst
local Players = game:GetService("Players")

Players.PlayerAdded:Connect(function(spieler)
    local stand = Instance.new("Folder")
    stand.Name = "leaderstats"
    stand.Parent = spieler
    local zeit = Instance.new("IntValue")
    zeit.Name = "Zeit"
    zeit.Parent = stand

    spieler.CharacterAdded:Connect(function(figur)
        zeit.Value = 0
        local humanoid = figur:WaitForChild("Humanoid")
        while humanoid.Health > 0 do
            task.wait(1)
            zeit.Value += 1
        end
        print("Überlebt:", zeit.Value, "Sekunden")
    end)
end)
`)], cpp: [cp('Kugel', akt('AKugel', `
virtual void BeginPlay() override
{
    Super::BeginPlay();
    SetActorColor(FLinearColor::MakeRandomColor());
    SetLifeSpan(6.f);
}

${HIT}
{
    if (Cast<ACharacter>(Other))
    {
        UGameplayStatics::ApplyDamage(Other, 40.f, nullptr, this, nullptr);
        Destroy();
    }
}`)), cp('Spielregeln', `#include "CoreMinimal.h"
#include "GameFramework/GameModeBase.h"

// AGameModeBase gibt es im Spiel genau einmal
UCLASS()
class ASpielregeln : public AGameModeBase
{
    GENERATED_BODY()

public:
    FTimerHandle Uhr;
    float Pause = 1.f;

    virtual void BeginPlay() override
    {
        Super::BeginPlay();
        Naechste();
    }

    void Naechste()
    {
        FVector Ort(FMath::RandRange(-2000, 2000), FMath::RandRange(-2000, 2000), 4500);
        GetWorld()->SpawnActor<AKugel>(Ort, FRotator::ZeroRotator);
        Pause = FMath::Max(0.25f, Pause * 0.98f);
        GetWorldTimerManager().SetTimer(Uhr, this, &ASpielregeln::Naechste, Pause, false);
    }

    virtual void Tick(float DeltaTime) override
    {
        Super::Tick(DeltaTime);
        FString Text = FString::Printf(TEXT("Zeit: %.0f"), GetWorld()->GetTimeSeconds());
        GEngine->AddOnScreenDebugMessage(1, 1.f, FColor::White, Text);
    }
};
`)] }); } },
];
