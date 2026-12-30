// Übungen zum Effekt-Editor, in Unreal heißt er Niagara. Code: Zeilen mit + stehen nur in der Lösung
import { teil, ding, neueId } from './welt2.js';
import { ausEffekt } from './effektarten.js';

const T = (name, p, g, farbe = '#a3a2a5', o = {}) => teil({ name, p, g, farbe, ...o });
const id = (P, n) => P.teile.find(t => t.name === n)?.id;
const cm = P => P.cm || 25;
/** eigener Effekt aus einem fertigen: [Name, Vorbild, was sich ändert] */
const mein = (P, name, von, um = () => { }) => { const M = ausEffekt(von, name, cm(P)); M.id = neueId('e'); um(M); P.effekte = [...(P.effekte || []).filter(e => e.name !== name), M]; return M; };
const leer = (P, name, o, S) => { const M = { id: neueId('e'), name, dauer: 2, schleife: true, ...o, schichten: S.map(([n, w]) => ({ name: n, an: true, w })) }; P.effekte = [...(P.effekte || []).filter(e => e.name !== name), M]; return M; };
const dran = (P, teilname, effekt, w = {}) => { P.dinge.push(ding('Effekt', id(P, teilname), { Effekt: effekt, ...w })); };
const S = P => (P.effekte || []).flatMap(e => e.schichten.filter(s => s.an !== false && s.fuer !== 'echt').map(s => ({ e, s, w: s.w })));
const eigen = P => new Set((P.effekte || []).map(e => e.name)), inwelt = P => P.dinge.filter(d => d.art === 'Effekt' && d.w.Enabled !== false && P.teile.some(t => t.id === d.an));
const ende = (k, i) => (Array.isArray(k) && Array.isArray(k[0]) ? k.at(i)[1] : k), helle = f => { const n = parseInt(String(f).slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }, fern = (a, b) => Math.hypot(...helle(a).map((v, i) => v - helle(b)[i]));
const ZAUN = () => [T('Fackelhalter', [0, 3, -12], [.8, 6, .8], '#3b2c20', { mat: 'Wood' }), T('Mauer links', [-9, 4, -18], [16, 8, 3], '#8d8f96', { mat: 'Cobblestone' }), T('Mauer rechts', [9, 4, -18], [16, 8, 3], '#8d8f96', { mat: 'Cobblestone' })];
const HAUS = () => [T('Haus', [0, 5, -26], [18, 10, 12], '#9a6b4b', { mat: 'Brick' }), T('Dach', [0, 10.5, -26], [20, 1, 14], '#4d5259', { mat: 'Slate' }), T('Schornstein', [5, 13, -26], [2.4, 6, 2.4], '#7a4636', { mat: 'Brick' })];
const PORTALE = () => [T('Portal links', [-5, 5, -16], [1.6, 10, 1.6], '#4a4d58', { mat: 'Basalt' }), T('Portal rechts', [5, 5, -16], [1.6, 10, 1.6], '#4a4d58', { mat: 'Basalt' }), T('Portal oben', [0, 10.6, -16], [11.6, 1.6, 1.6], '#4a4d58', { mat: 'Basalt' }), T('Portalboden', [0, .15, -16], [8.4, .3, 4], '#3a3d47', { mat: 'Basalt' })];
const BUMMTEILE = () => [T('Platte', [0, .3, -12], [10, .6, 10], '#ffb020', { mat: 'DiamondPlate' }), T('Fass', [0, 2, -28], [3, 4, 3], '#c23a24', { form: 'zylinder', mat: 'Metal' }), T('Kiste 1', [-7, 1.5, -30], [3, 3, 3], '#b07a45', { mat: 'WoodPlanks' }), T('Kiste 2', [7, 1.5, -30], [3, 3, 3], '#b07a45', { mat: 'WoodPlanks' })];
const FXWEG = { lua: 'Oben auf **Effekt-Editor** tippen', cpp: 'Oben auf **Niagara** tippen' };
const BUMM = P => mein(P, 'MeinBumm', 'Explosion');
const FUNKENTEIL = () => [T('Truhe', [0, 1.5, -12], [5, 3, 3], '#8a5a34', { mat: 'WoodPlanks' }), T('Deckel', [0, 3.3, -12], [5.2, .7, 3.2], '#6d4426', { mat: 'WoodPlanks' })];
const cppkopf = (n, inc = '') => `#pragma once
#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "NiagaraFunctionLibrary.h"
#include "NiagaraComponent.h"
#include "NiagaraSystem.h"
${inc}#include "${n}.generated.h"

UCLASS()
class A${n} : public AActor
{
    GENERATED_BODY()

public:
`;
/** läuft der Effekt irgendwo? Für den Prüfer in C++ */
const cppfx = (name, was = 'true') => `[&]{ TArray<AActor*> L; UGameplayStatics::GetAllActorsOfClass(GetWorld(), AActor::StaticClass(), L); for (AActor* A : L) { TArray<UNiagaraComponent*> K; A->GetComponents(K); for (UNiagaraComponent* C : K) if (C->System && C->System->kurz().Contains(TEXT("${name}")) && (${was})) return true; } return false; }()`;
export const EFFEKT = [
  { id: 'e-fackel', t: 'Die Fackel brennt', s: 'Fertigen Effekt in die Welt setzen', bilder: 90, foto: { nah: .4 }, o: { zeit: 20.5 }, teile: ZAUN, text: { lua: `Ein **Effekt** besteht aus vielen kleinen Teilchen. Fertige gibt es schon, du musst nicht bei null anfangen.

- ${FXWEG.lua}, dann **Fertige Effekte** und **Fackel**. Du bekommst eine eigene Kopie, die \`MeinTorch\` heißt.
- Zurück in der Welt wählst du den Fackelhalter aus.
- Im Effekt-Editor auf **In die Welt** tippen und **An „Fackelhalter“ festmachen** wählen.
- Rechts bei den Werten schiebst du ihn mit **Ort am Teil** nach oben.

**Aufgabe:** Am Teil \`Fackelhalter\` brennt dein eigener Effekt.`, cpp: `Ein **Niagara System** besteht aus vielen kleinen Teilchen. Fertige gibt es schon, du musst nicht bei null anfangen.

- ${FXWEG.cpp}, dann **Fertige Effekte** und **Fackel**. Du bekommst eine eigene Kopie, sie heißt \`NS_MeinTorch\`.
- Zurück im Viewport wählst du den Fackelhalter aus.
- Im Niagara Editor auf **In die Welt** tippen und **An „Fackelhalter“ festmachen** wählen.
- In den Details schiebst du es mit **Relative Location** nach oben.

**Aufgabe:** Am Actor \`Fackelhalter\` brennt dein eigenes System.` }, tipp: 'Wähle zuerst den Fackelhalter in der Welt aus. Erst dann fragt „In die Welt“, ob der Effekt daran festgemacht werden soll.', weg: 'Effekt-Editor öffnen, Fertige Effekte, Fackel. Dann den Fackelhalter auswählen und im Editor auf „In die Welt“ tippen.', mach(P) { mein(P, 'MeinTorch', 'Torch'); dran(P, 'Fackelhalter', 'MeinTorch', { Ort: [0, 3, 0] }); }, pruef: [['welt', 'Du hast einen eigenen Effekt', P => (P.effekte || []).length > 0], ['welt', 'Er hängt am Fackelhalter', P => inwelt(P).some(d => d.an === id(P, 'Fackelhalter') && eigen(P).has(d.w.Effekt))]] },

  { id: 'e-rauch', t: 'Rauch aus dem Schornstein', s: 'Kurven: wachsen und verblassen', bilder: 330, foto: { mitte: [2.5, 12, -24], weit: 44 }, teile: HAUS, text: { lua: `Rauch sieht erst echt aus, wenn er sich **über die Lebenszeit** ändert: Unten ist er klein und dicht, oben groß und durchsichtig.

Im Effekt-Editor gibt es dafür **Kurven**. Der Knopf neben der Zahl macht aus dem Wert eine Kurve. Links ist der Anfang des Lebens, rechts das Ende. Tippe in die Kurve, dann entsteht ein neuer Punkt.

- **Größe** (\`Size\`): Die Linie geht nach oben.
- **Durchsichtig** (\`Transparency\`): 0 heißt voll zu sehen, 1 heißt unsichtbar.

**Aufgabe:** Baue einen eigenen Effekt mit Rauch. Er wird mindestens doppelt so groß und ist am Ende unsichtbar. Setze ihn auf den \`Schornstein\`.`, cpp: `Rauch sieht erst echt aus, wenn er sich **über die Lebenszeit** ändert: Unten ist er klein und dicht, oben groß und durchsichtig.

Im Niagara Editor gibt es dafür **Curves**. Der Knopf neben der Zahl macht aus dem Wert eine Kurve. Links ist der Anfang des Lebens, rechts das Ende. Tippe in die Kurve, dann entsteht ein neuer Key.

- **Scale Sprite Size**: Die Linie geht nach oben.
- **Scale Alpha**: 0 heißt voll zu sehen, 1 heißt unsichtbar.

**Aufgabe:** Baue ein eigenes System mit Rauch. Er wird mindestens doppelt so groß und ist am Ende unsichtbar. Setze ihn auf den \`Schornstein\`.` }, tipp: 'Fang mit „Leerer Effekt“ an und stelle als Bild **Rauchwolke** ein. Nimm wenige, große Teilchen, zum Beispiel 4 pro Sekunde.', weg: 'Neuer Effekt mit dem Bild Rauchwolke. Größe von 2 auf 8, Durchsichtig von 0.3 auf 1. Dann am Schornstein festmachen.', mach(P) { const k = 25 / cm(P); leer(P, 'Schornsteinrauch', { dauer: 3 }, [['Rauch', { Texture: 'rauchwolke', Rate: 6, Lifetime: [4, 6], Speed: [3 * k, 4.5 * k], SpreadAngle: [6, 6], Size: [[0, 2 * k], [1, 8 * k]], Transparency: [[0, 1], [.1, .1], [.6, .45], [1, 1]], Color: '#8b8b90', LightInfluence: 1, LightEmission: 0, Rotation: [0, 360], RotSpeed: [-14, 14], Acceleration: [1.2 * k, 0, 0] }]]); dran(P, 'Schornstein', 'Schornsteinrauch', { Ort: [0, 3 * k, 0] }); }, pruef: [['welt', 'Die Größe wächst mindestens auf das Doppelte', P => S(P).some(({ w }) => ende(w.Size, -1) >= 1.95 * Math.max(.001, ende(w.Size, 0)))], ['welt', 'Dieselbe Schicht ist am Ende unsichtbar', P => S(P).some(({ w }) => ende(w.Size, -1) >= 1.95 * Math.max(.001, ende(w.Size, 0)) && Array.isArray(w.Transparency) && ende(w.Transparency, -1) >= .95)], ['welt', 'Der Effekt sitzt am Schornstein', P => inwelt(P).some(d => d.an === id(P, 'Schornstein') && eigen(P).has(d.w.Effekt))]] },

  { id: 'e-portal', t: 'Portal in zwei Farben', s: 'Farbverlauf und zwei Schichten', bilder: 200, foto: { nah: .42 }, o: { zeit: 21 }, teile: PORTALE, text: { lua: `Gute Effekte bestehen aus **mehreren Schichten**. Beim Portal zum Beispiel ein leuchtender Ring und dazu kleine Funken.

Die **Farbe** kann sich auch ändern. Tippe im Effekt-Editor neben der Farbe auf das Zeichen für den Verlauf. Danach gibst du dem Anfang und dem Ende verschiedene Farben.

**Aufgabe:** Baue einen eigenen Effekt mit mindestens zwei Schichten. Eine davon wechselt deutlich die Farbe. Setze ihn auf den \`Portalboden\`.`, cpp: `Gute Effekte bestehen aus **mehreren Emittern**. Beim Portal zum Beispiel ein leuchtender Ring und dazu kleine Funken.

Die **Farbe** kann sich auch ändern. Tippe im Niagara Editor neben der Farbe auf das Zeichen für den Verlauf. Danach gibst du dem Anfang und dem Ende verschiedene Farben.

**Aufgabe:** Baue ein eigenes System mit mindestens zwei Emittern. Einer davon wechselt deutlich die Farbe. Setze es auf den \`Portalboden\`.` }, tipp: 'Der fertige Effekt **Portal** ist ein guter Anfang. Er hat schon zwei Schichten.', weg: 'Fertige Effekte, Portal. Bei einer Schicht die Farbe auf Verlauf stellen und zwei Farben wählen. Dann den Portalboden auswählen und „In die Welt“ antippen.', mach(P) { mein(P, 'MeinPortal', 'Portal', M => { for (const s of M.schichten) if (s.fuer !== 'echt') s.w.Color = [[0, '#ffffff'], [.35, '#54e0ff'], [1, '#8a3bff']]; if (M.schichten.length < 2) M.schichten.push({ name: 'Funken', an: true, w: { Texture: 'funke', Rate: 30, Lifetime: [.6, 1.4], Speed: [2, 6], SpreadAngle: [180, 180], Size: [[0, .6], [1, 0]], Color: [[0, '#ffffff'], [1, '#8a3bff']], LightEmission: 1 } }); }); dran(P, 'Portalboden', 'MeinPortal'); }, pruef: [['welt', 'Dein Effekt hat mindestens zwei Schichten', P => (P.effekte || []).some(e => e.schichten.filter(s => s.an !== false).length >= 2)], ['welt', 'Eine Schicht wechselt deutlich die Farbe', P => S(P).some(({ w }) => Array.isArray(w.Color) && w.Color.some(a => w.Color.some(b => fern(a[1], b[1]) > 90)))], ['welt', 'Der Effekt sitzt am Portalboden', P => inwelt(P).some(d => d.an === id(P, 'Portalboden') && eigen(P).has(d.w.Effekt))]] },

  { id: 'e-stoss', t: 'Alles auf einmal', s: 'Stoß statt Dauerstrom', bilder: 60, o: { zeit: 19.6 }, foto: { bilder: 22, mitte: [0, 4, -26], weit: 30 }, teile: BUMMTEILE, text: { lua: `Ein Feuer brennt immer weiter, dafür ist die \`Rate\` da: so viele Teilchen **pro Sekunde**. Bei einem Treffer oder einer Explosion kommt aber alles **auf einmal**. Im Editor heißt das **Auf einen Schlag**.

Tippe links auf **Effekt**. Dort schaltest du **Läuft immer weiter** aus.

**Aufgabe:** Baue einen eigenen Effekt mit dem Namen \`Funkenstoss\`. Er läuft nur einmal, eine Schicht stößt mindestens 20 Teilchen auf einmal aus und hat die Rate 0.`, cpp: `Ein Feuer brennt immer weiter, dafür ist die **Spawn Rate** da: so viele Teilchen **pro Sekunde**. Bei einem Treffer oder einer Explosion kommt aber alles **auf einmal**. Das heißt **Spawn Burst Instantaneous**.

Tippe links auf **System**. Dort schaltest du **Infinite Loop** aus.

**Aufgabe:** Baue ein eigenes System mit dem Namen \`Funkenstoss\`. Es läuft nur einmal, ein Emitter stößt mindestens 20 Teilchen auf einmal aus und hat die Rate 0.` }, tipp: 'Umbenennen geht im Menü mit den drei Punkten. Die beiden Zahlen stehen im Abschnitt **Menge und Zeit**, im C++-Stil heißt er **Emitter Update**.', weg: 'Leerer Effekt, umbenennen in Funkenstoss, „Läuft immer weiter“ aus, „Auf einen Schlag“ auf 60, „Pro Sekunde“ auf 0. Dann am Fass festmachen.', mach(P) { const k = 25 / cm(P); leer(P, 'Funkenstoss', { dauer: 1, schleife: false }, [['Funken', { Texture: 'glut', Rate: 0, EmitCount: 60, Lifetime: [.5, 1.2], Speed: [12 * k, 26 * k], SpreadAngle: [70, 70], Size: [[0, 1.8 * k], [1, .3 * k]], Color: [[0, '#fff3c4'], [1, '#ff6a1a']], LightEmission: 1, Brightness: 4, LightInfluence: 0, Acceleration: [0, -30 * k, 0], Drag: 1 }]]).licht = { an: true, Color: '#ffa04a', Brightness: 5, Range: 30 * k, Dauer: .8 }; dran(P, 'Fass', 'Funkenstoss'); }, pruef: [['welt', 'Es gibt einen Effekt mit dem Namen `Funkenstoss`', P => eigen(P).has('Funkenstoss')], ['welt', 'Er läuft nur einmal', P => (P.effekte || []).some(e => e.name === 'Funkenstoss' && !e.schleife)], ['welt', 'Eine Schicht stößt mindestens 20 Teilchen auf einmal aus, mit Rate 0', P => S(P).some(({ e, w }) => e.name === 'Funkenstoss' && (w.EmitCount || 0) >= 20 && !w.Rate)]] },

  // Luau ---------------------------------------------------------------------------------------------------------------------
  { id: 'e-emit', l: 'lua', t: 'Goldregen aus der Truhe', s: 'ParticleEmitter mit Code', bilder: 100, foto: { bilder: 84, mitte: [0, 6, -9], weit: 26 }, teile: FUNKENTEIL, an: 'Truhe', name: 'Gold', text: `Im echten Roblox heißt das Ding, das Teilchen ausstößt, **ParticleEmitter**. Du kannst es auch ganz mit Code bauen.

\`\`\`lua
local e = Instance.new("ParticleEmitter")
e.Rate = 0
e.Size = NumberSequence.new(1, 0)
e.Color = ColorSequence.new(Color3.new(1, 0, 0), Color3.new(1, 1, 0))
e.Parent = teil
e:Emit(20)
\`\`\`

\`NumberSequence.new(1, 0)\` heißt: am Anfang 1 groß, am Ende 0. \`ColorSequence\` macht dasselbe mit Farben.

**Aufgabe:** Baue in der Truhe einen \`ParticleEmitter\` mit \`Rate = 0\`, der kleiner wird. Stoße dann mit \`Emit\` mindestens 40 Teilchen auf einmal aus.`, tipp: '`Emit` funktioniert erst, wenn der Emitter einen `Parent` hat. Setze den Parent also vorher.', code: `local truhe = script.Parent

+local gold = Instance.new("ParticleEmitter")
+gold.Name = "Gold"
+gold.Texture = "bild://muenze"
+gold.Rate = 0
+gold.Lifetime = NumberRange.new(1, 2)
+gold.Speed = NumberRange.new(14, 22)
+gold.SpreadAngle = Vector2.new(25, 25)
+gold.Acceleration = Vector3.new(0, -30, 0)
+gold.Size = NumberSequence.new(0.9, 0.2)
+gold.Color = ColorSequence.new(Color3.fromRGB(255, 220, 90), Color3.fromRGB(255, 160, 30))
+gold.LightEmission = 0.4
+gold.Parent = truhe
+
+task.wait(1)
+gold:Emit(60)`, pruef: [['lauf', 'In der Truhe steckt ein ParticleEmitter mit Rate 0', '(function() local e = workspace.Truhe:FindFirstChildWhichIsA("ParticleEmitter", true) return e ~= nil and e.Rate == 0 end)()'], ['lauf', 'Die Teilchen werden kleiner', '(function() local e = workspace.Truhe:FindFirstChildWhichIsA("ParticleEmitter", true) if not e then return false end local k = e.Size.Keypoints return k[#k].Value < k[1].Value end)()'], ['code', 'Du stößt mindestens 40 Teilchen mit Emit aus', c => [...c.matchAll(/:\s*Emit\s*\(\s*(\d+)?/g)].some(m => m[1] === undefined || +m[1] >= 40)]] },

  { id: 'e-spielen', l: 'lua', t: 'Bumm auf Knopfdruck', s: 'Eigenen Effekt mit Code abspielen', bilder: 100, foto: { bilder: 60, mitte: [0, 4, -22], weit: 40 }, tasten: [[87, 20, 70]], teile: BUMMTEILE, extra: BUMM, an: 'Platte', name: 'Platte', text: `Alle Effekte aus dem Editor stecken im Modul \`Effekte\`. Das Studio schreibt es für dich in den ReplicatedStorage. So spielst du einen ab:

\`\`\`lua
local Effekte = require(game:GetService("ReplicatedStorage"):WaitForChild("Effekte"))
Effekte.Zauber:Play(Vector3.new(0, 5, 0))
\`\`\`

Hinter dem Ort kannst du noch sagen, wie groß er sein soll: \`:Play(ort, { Skala = 2 })\`.

Der Effekt \`MeinBumm\` ist schon fertig. Schau ihn dir im Effekt-Editor an.

**Aufgabe:** Tritt jemand auf die gelbe Platte, dann explodiert das Fass mit \`MeinBumm\` und verschwindet. Das passiert nur einmal.`, tipp: 'Benutze `Once` statt `Connect`, dann läuft die Funktion nur beim ersten Mal. Den Ort bekommst du mit `fass.Position`.', code: `local platte = script.Parent
local fass = workspace.Fass
local Effekte = require(game:GetService("ReplicatedStorage"):WaitForChild("Effekte"))

+platte.Touched:Once(function()
+	Effekte.MeinBumm:Play(fass.Position)
+	fass:Destroy()
+end)`, pruef: [['lauf', 'Das Fass ist weg', 'workspace:FindFirstChild("Fass") == nil'], ['lauf', 'Dein Effekt ist genau einmal in der Welt', '(function() local n, L = 0, {} for _, e in workspace:GetDescendants() do if e:IsA("ParticleEmitter") then L[e.Name] = (L[e.Name] or 0) + 1 n = math.max(n, L[e.Name]) end end return n == 1 end)()'], ['code', 'Du spielst MeinBumm mit Play ab', /MeinBumm["'\]]*\s*:\s*Play\s*\(/]] },

  // C++ ----------------------------------------------------------------------------------------------------------------------
  { id: 'e-spielen-cpp', l: 'cpp', t: 'Bumm auf Knopfdruck', s: 'SpawnSystemAtLocation', bilder: 120, foto: { bilder: 62, mitte: [0, 4, -22], weit: 40 }, tasten: [[87, 20, 70]], teile: BUMMTEILE, extra: BUMM, an: { Platte: 'APlatte' }, name: 'Platte', text: `Deine Systeme aus dem Niagara Editor liegen unter \`/Game/FX\`. Vor dem Namen steht \`NS_\`. So spielst du eins ab:

\`\`\`cpp
UNiagaraSystem* Zauber = LoadObject<UNiagaraSystem>(
    nullptr, TEXT("/Game/FX/NS_Zauber"));
UNiagaraFunctionLibrary::SpawnSystemAtLocation(
    GetWorld(), Zauber, FVector(0.f, 0.f, 100.f));
\`\`\`

Das System \`NS_MeinBumm\` ist schon fertig. Schau es dir im Niagara Editor an.

**Aufgabe:** Tritt jemand auf die gelbe Platte, dann explodiert das Fass mit \`NS_MeinBumm\` und verschwindet.`, tipp: 'Den Ort bekommst du mit `Fass->GetActorLocation()`. Spiele den Effekt ab, bevor du das Fass zerstörst.', code: cppkopf('Platte', '#include "Kismet/GameplayStatics.h"\n') + `    virtual void NotifyHit(UPrimitiveComponent* MyComp, AActor* Other, UPrimitiveComponent* OtherComp, bool bSelfMoved, FVector HitLocation, FVector HitNormal, FVector NormalImpulse, const FHitResult& Hit) override
    {
        TArray<AActor*> Alle;
        UGameplayStatics::GetAllActorsOfClass(GetWorld(), AActor::StaticClass(), Alle);
        for (AActor* Fass : Alle)
        {
            if (Fass->GetActorNameOrLabel() != TEXT("Fass"))
            {
                continue;
            }
+            UNiagaraSystem* Bumm = LoadObject<UNiagaraSystem>(
+                nullptr, TEXT("/Game/FX/NS_MeinBumm"));
+            UNiagaraFunctionLibrary::SpawnSystemAtLocation(
+                GetWorld(), Bumm, Fass->GetActorLocation());
+            Fass->Destroy();
        }
    }
};`, pruef: [['lauf', 'Das Fass ist weg', 'Akteur(TEXT("Fass")) == nullptr'], ['lauf', 'NS_MeinBumm läuft', cppfx('MeinBumm')], ['code', 'Du benutzt SpawnSystemAtLocation', /SpawnSystemAtLocation\s*\(/]] },

  { id: 'e-werte-cpp', l: 'cpp', t: 'Blaues Feuer', s: 'User Parameter setzen', bilder: 100, foto: { mitte: [0, 4, -11], weit: 24 }, o: { zeit: 21 }, teile: () => [T('Schale', [0, 1, -13], [7, 2, 7], '#5d6068', { form: 'zylinder', mat: 'Basalt' })], extra: P => { mein(P, 'MeinFeuer', 'Fire'); }, an: { Schale: 'ASchale' }, name: 'Schale', text: `Ein Niagara System kann man von außen verstellen. Dafür gibt es **User Parameter**. Diese drei versteht jedes System im Studio:

- \`User.Color\` ist die Farbe, gesetzt mit \`SetVariableLinearColor\`
- \`User.SpawnRate\` ist die Menge, gesetzt mit \`SetVariableFloat\`
- \`User.Scale\` ist die Größe, auch mit \`SetVariableFloat\`

\`\`\`cpp
Feuer->SetVariableFloat(TEXT("User.Scale"), 0.5f);
\`\`\`

\`SpawnSystemAttached\` hängt das Feuer an die Schale und gibt es dir zurück.

**Aufgabe:** Mach das Feuer blau und 1.5-mal so groß.`, tipp: 'Eine Farbe schreibst du so: `FLinearColor(0.1f, 0.35f, 1.f)`. Der letzte Wert ist Blau.', code: cppkopf('Schale') + `    UPROPERTY()
    UNiagaraComponent* Feuer = nullptr;

    virtual void BeginPlay() override
    {
        Super::BeginPlay();
        UNiagaraSystem* System = LoadObject<UNiagaraSystem>(
            nullptr, TEXT("/Game/FX/NS_MeinFeuer"));
        Feuer = UNiagaraFunctionLibrary::SpawnSystemAttached(
            System, GetRootComponent(), NAME_None, FVector(0.f, 0.f, 30.f),
            FRotator::ZeroRotator, EAttachLocation::KeepRelativeOffset, false);
+        Feuer->SetVariableLinearColor(TEXT("User.Color"), FLinearColor(0.1f, 0.35f, 1.f));
+        Feuer->SetVariableFloat(TEXT("User.Scale"), 1.5f);
    }
};`, pruef: [['lauf', 'Das Feuer ist blau', cppfx('MeinFeuer', 'C->KlC.count("color") && C->KlC["color"].B > 0.6f && C->KlC["color"].R < 0.5f')], ['lauf', 'Es ist 1.5-mal so groß', cppfx('MeinFeuer', 'FMath::Abs((C->KlZ.count("scale") ? C->KlZ["scale"] : 1.f) * (float)C->GetRelativeScale3D().X - 1.5f) < 0.02f')]] },
];
