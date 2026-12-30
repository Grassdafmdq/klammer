// Übungen zur Zeitleiste, in Unreal heißt sie Sequencer. Code: Zeilen mit + stehen nur in der Lösung
import { teil, ding, neueId } from './welt2.js';

const T = (name, p, g, farbe = '#a3a2a5', o = {}) => teil({ name, p, g, farbe, ...o });
const id = (P, n) => P.teile.find(t => t.name === n)?.id;
/** Film bauen: spuren = [[Teilname oder @..., was, [[Sekunde, Wert, Übergang], ...]], ...] */
export const film = (P, name, dauer, spuren, o = {}) => ({ id: neueId('f'), name, dauer: Math.round(dauer * 30), schleife: false, auto: false, ...o, spuren: spuren.map(([z, was, K]) => ({ id: neueId('t'), ziel: z[0] === '@' ? z : z.startsWith('Ding:') ? P.dinge.find(d => d.name === z.slice(5))?.id : id(P, z), was, keys: K.map(([s, w, e]) => ({ t: Math.round(s * 30), w, ...(e ? { e } : {}) })) })) });
const spur = (P, n, was) => (P.filme || []).flatMap(f => f.spuren.filter(s => (n[0] === '@' ? s.ziel === n : s.ziel === id(P, n)) && s.was === was).map(s => ({ f, s, K: s.keys })));
const weit = K => { const L = K.map(k => k.w); return Math.max(0, ...L.flatMap(a => L.map(b => Math.hypot(...a.slice(0, 3).map((v, i) => v - b[i]))))); }, dauer = K => (K.length ? (K.at(-1).t - K[0].t) / 30 : 0);
const FELS = (n, x, z, h, b = 7) => T(n, [x, h / 2, z], [b, h, b], '#8b8d92', { mat: 'Rock' });
const TOR = () => [T('Wand links', [-10, 7, -18], [12, 14, 3], '#8d8f96', { mat: 'Cobblestone' }), T('Wand rechts', [10, 7, -18], [12, 14, 3], '#8d8f96', { mat: 'Cobblestone' }), T('Sturz', [0, 13, -18], [8, 2, 3], '#6f7177', { mat: 'Cobblestone' }), T('Tor', [0, 6, -18], [8, 12, 1], '#7a4a2a', { mat: 'WoodPlanks' })];
const SCHLUCHT = () => [T('Ufer', [0, 1, -8], [16, 2, 12], '#5f7f45', { mat: 'Grass' }), T('Insel', [0, 1, -38], [16, 2, 12], '#5f7f45', { mat: 'Grass' }), T('Lava', [0, .1, -23], [60, .4, 18], '#ff6a1a', { mat: 'CrackedLava' }), T('Bruecke', [22, 1, -23], [8, 1, 18], '#a9754a', { mat: 'WoodPlanks' })];
const BRUECKE = P => { P.filme = [film(P, 'Bruecke', 2, [['Bruecke', 'p', [[0, [22, 1, -23], 'sanft'], [2, [0, 1.5, -23]]]]])]; };
const VULKAN = P => { const w = P.teile.find(t => t.name === 'Fels').p; P.filme = [film(P, 'Felssturz', 2, [['Fels', 'p', [[0, w, 'rein'], [1.2, [w[0], 4, w[2]]]]], ['Fels', 'r', [[0, [0, 0, 0], 'linear'], [1.2, [120, 40, 60]]]], ['@marke', 'marke', [[1.2, 'Aufprall']]]])]; };
const vulkanteile = () => [T('Fels', [0, 40, -24], [8, 8, 8], '#6f6a66', { form: 'kugel', mat: 'Basalt' }), T('Platte', [0, .3, -24], [18, .6, 18], '#b9bcc2', { mat: 'Concrete' }), FELS('Saeule 1', -14, -28, 12), FELS('Saeule 2', 14, -28, 16)];
const WEGE = { lua: 'Unten auf **Zeitleiste** tippen', cpp: 'Unten auf **Sequencer** tippen' };
export const FILM = [
  { id: 'f-tor', t: 'Das Tor geht auf', s: 'Dein erster Film mit zwei Schlüsselbildern', bilder: 100, teile: TOR, text: { lua: `Ein **Schlüsselbild** merkt sich: Zu dieser Zeit steht das Teil genau hier. Alles dazwischen rechnet das Studio aus.

- ${WEGE.lua} und das Tor in der Welt auswählen.
- Die rote Linie auf 2 Sekunden ziehen.
- Das Tor am grünen Pfeil nach oben schieben. Fertig sind zwei Schlüsselbilder.
- Mit der **Leertaste** abspielen.

**Aufgabe:** Bewege das Teil \`Tor\` in 1 bis 4 Sekunden mindestens 8 Studs weit.`, cpp: `Ein **Key** merkt sich: Zu dieser Zeit steht der Actor genau hier. Alles dazwischen rechnet der Sequencer aus.

- ${WEGE.cpp} und das Tor in der Welt auswählen.
- Die rote Linie auf Bild 60 ziehen. 30 Bilder sind eine Sekunde.
- Das Tor am blauen Pfeil nach oben schieben. Fertig sind zwei Keys.
- Mit der **Leertaste** abspielen.

**Aufgabe:** Bewege den Actor \`Tor\` in 1 bis 4 Sekunden mindestens 200 cm weit.` }, tipp: 'Der rote Knopf in der Zeitleiste muss an sein. Dann wird jede Änderung zum Schlüsselbild.', weg: 'Zeitleiste öffnen, Tor auswählen, rote Linie nach rechts, Tor hochziehen.', mach(P) { P.filme = [film(P, 'Tor', 2, [['Tor', 'p', [[0, [0, 6, -18], 'sanft'], [2, [0, 17, -18]]]]], { auto: true })]; }, pruef: [['welt', 'Das Tor hat mindestens zwei Schlüsselbilder für den Ort', P => spur(P, 'Tor', 'p').some(x => x.K.length >= 2)], ['welt', 'Es bewegt sich weit genug', P => spur(P, 'Tor', 'p').some(x => weit(x.K) >= 7.9)], ['welt', 'Das dauert 1 bis 4 Sekunden', P => spur(P, 'Tor', 'p').some(x => dauer(x.K) >= .95 && dauer(x.K) <= 4.05)]] },
  { id: 'f-aufzug', t: 'Aufzug ohne Pause', s: 'Schleife und Autostart', bilder: 170, teile: () => [T('Plattform', [0, 1, -16], [10, 1, 10], '#ffd43b', { mat: 'DiamondPlate' }), T('Haus', [0, 10, -28], [18, 20, 12], '#9a6b4b', { mat: 'Brick' }), T('Dach', [0, 20.5, -28], [20, 1, 14], '#4d5259', { mat: 'Slate' })], text: { lua: `Ein Film kann von allein starten und immer wieder von vorn laufen. Im Menü mit den drei Punkten stellst du **Startet von allein** ein. Der Knopf mit den zwei Pfeilen ist die **Schleife**.

Damit nichts ruckelt, muss das letzte Schlüsselbild genauso aussehen wie das erste.

**Aufgabe:** Die \`Plattform\` fährt mindestens 15 Studs hoch und wieder zurück, als Schleife und von allein.`, cpp: `Eine Level Sequence kann von allein starten und immer wieder von vorn laufen. Im Menü mit den drei Punkten stellst du **Auto Play** ein. Der Knopf mit den zwei Pfeilen ist **Loop**.

Damit nichts ruckelt, muss der letzte Key genauso aussehen wie der erste.

**Aufgabe:** Die \`Plattform\` fährt mindestens 375 cm hoch und wieder zurück, als Schleife und von allein.` }, tipp: 'Es gibt eine fertige Bewegung „Aufzug“. Danach musst du nur noch die Höhe prüfen und den Autostart einschalten.', weg: 'Drei Schlüsselbilder: unten, oben, unten. Dann Schleife und Autostart an.', mach(P) { P.filme = [film(P, 'Aufzug', 6, [['Plattform', 'p', [[0, [0, 1, -16], 'sanft'], [2.5, [0, 20, -16], 'sprung'], [3.5, [0, 20, -16], 'sanft'], [6, [0, 1, -16]]]]], { schleife: true, auto: true })]; }, pruef: [['welt', 'Die Plattform fährt weit genug hoch', P => spur(P, 'Plattform', 'p').some(x => { const Y = x.K.map(k => k.w[1]); return Math.max(...Y) - Math.min(...Y) >= 14.9; })], ['welt', 'Anfang und Ende sind gleich', P => spur(P, 'Plattform', 'p').some(x => x.K.length > 2 && weit([x.K[0], x.K.at(-1)]) < .1)], ['welt', 'Der Film läuft als Schleife', P => spur(P, 'Plattform', 'p').some(x => x.f.schleife)], ['welt', 'Er startet von allein', P => spur(P, 'Plattform', 'p').some(x => x.f.auto)]] },
  { id: 'f-kamera', t: 'Kamerafahrt', s: 'Zeig deine Welt wie im Kino', bilder: 150, teile: () => [FELS('Fels 1', -12, -30, 14, 9), FELS('Fels 2', 10, -36, 22, 11), FELS('Fels 3', 2, -22, 7, 6), T('Turm', [-2, 13, -44], [8, 26, 8], '#b8a88a', { mat: 'Sandstone' }), T('Spitze', [-2, 29.5, -44], [10, 7, 10], '#9b3b32', { form: 'kegel', mat: 'ClayRoofTiles' })], text: { lua: `Mit der Spur **Kamera** fliegt der Blick durch deine Welt. Stelle dich mit der rechten Maustaste und W, A, S, D dorthin, wo die Kamera sein soll. Dann drücke **Kamera festhalten**.

**Aufgabe:** Baue eine Fahrt mit mindestens 3 Kamerabildern. Sie dauert 4 bis 12 Sekunden und startet von allein.`, cpp: `Mit dem Track **Camera Cuts** fliegt der Blick durch deine Welt. Stelle dich mit der rechten Maustaste und W, A, S, D dorthin, wo die Kamera sein soll. Dann drücke **Kamera festhalten**.

**Aufgabe:** Baue eine Fahrt mit mindestens 3 Kamera-Keys. Sie dauert 4 bis 12 Sekunden und startet von allein (Auto Play).` }, tipp: 'Am Handy bewegst du den Blick mit zwei Fingern. Zwischen zwei Bildern immer erst die rote Linie weiterschieben.', weg: 'Blick einstellen, Kamera festhalten, rote Linie weiter, nächster Blick. Das dreimal.', mach(P) { P.filme = [film(P, 'Kamerafahrt', 6, [['@kamera', 'kamera', [[0, [34, 26, 6, -20, 48, 0, 60]], [3, [4, 14, 4, -4, 6, 0, 55]], [6, [-26, 18, -14, -6, -40, 0, 60]]]]], { auto: true })]; }, pruef: [['welt', 'Mindestens 3 Kamerabilder', P => spur(P, '@kamera', 'kamera').some(x => x.K.length >= 3)], ['welt', 'Die Fahrt dauert 4 bis 12 Sekunden', P => spur(P, '@kamera', 'kamera').some(x => dauer(x.K) >= 3.9 && dauer(x.K) <= 12.1)], ['welt', 'Sie startet von allein', P => spur(P, '@kamera', 'kamera').some(x => x.f.auto)]] },
  { id: 'f-vorspann', t: 'Vorspann mit Titel', s: 'Schwarze Blende und Untertitel', bilder: 165, teile: () => [FELS('Fels 1', -12, -30, 14, 9), FELS('Fels 2', 10, -36, 22, 11)], text: { lua: `Fast jedes große Spiel beginnt so: Der Bildschirm ist schwarz, ein Titel erscheint, dann wird es hell.

- Spur **Blende**: 1 ist ganz schwarz, 0 ist durchsichtig.
- Spur **Untertitel**: zeigt Text, bis das nächste Schlüsselbild kommt. Ein leerer Text blendet ihn aus.

**Aufgabe:** Das Bild startet ganz schwarz und ist am Ende ganz hell. Dazu steht der Name deines Spiels da und verschwindet wieder.`, cpp: `Fast jedes große Spiel beginnt so: Der Bildschirm ist schwarz, ein Titel erscheint, dann wird es hell.

- Track **Fade**: 1 ist ganz schwarz, 0 ist durchsichtig.
- Track **Subtitle**: zeigt Text, bis der nächste Key kommt. Ein leerer Text blendet ihn aus.

**Aufgabe:** Das Bild startet ganz schwarz und ist am Ende ganz hell. Dazu steht der Name deines Spiels da und verschwindet wieder.` }, tipp: 'Die fertige Bewegung „Vorspann“ macht genau das. Du musst nur den Text ändern.', weg: 'Spur Blende von 1 auf 0, Spur Untertitel mit deinem Titel und danach einem leeren Text.', mach(P) { P.filme = [film(P, 'Vorspann', 4, [['@bild', 'blende', [[0, 1, 'sprung'], [2, 1, 'sanft'], [3.5, 0]]], ['@bild', 'text', [[.3, 'Insel der Riesen'], [3, '']]]], { auto: true })]; }, pruef: [['welt', 'Es beginnt ganz schwarz', P => spur(P, '@bild', 'blende').some(x => x.K[0]?.w >= .99)], ['welt', 'Am Ende ist es hell', P => spur(P, '@bild', 'blende').some(x => x.K.length > 1 && x.K.at(-1).w <= .01)], ['welt', 'Ein Titel erscheint', P => spur(P, '@bild', 'text').some(x => x.K.some(k => String(k.w).trim().length > 1))], ['welt', 'Er verschwindet wieder', P => spur(P, '@bild', 'text').some(x => x.K.length > 1 && !String(x.K.at(-1).w).trim())]] },
  { id: 'f-sonne', t: 'Sonnenuntergang', s: 'Uhrzeit und Licht im Film', bilder: 430, teile: () => [T('Pfahl', [0, 6, -18], [1, 12, 1], '#4d3a28', { mat: 'Wood' }), T('Laterne', [0, 13, -18], [3, 3, 3], '#ffe1a0', { form: 'kugel', mat: 'Neon' }), T('Bank', [9, 1.5, -18], [8, 1, 3], '#a9754a', { mat: 'WoodPlanks' })], dinge: i => [ding('PointLight', i('Laterne'), { Brightness: 0, Range: 60, Color: '#ffcf8a' }, 'Licht')], text: { lua: `Nicht nur Teile können sich ändern. Die Spur **Uhrzeit** dreht die Sonne, und jedes Licht hat Spuren wie **Brightness**.

**Aufgabe:** Die Uhrzeit geht von Tag (vor 17 Uhr) bis Nacht (nach 20 Uhr). Das Licht der Laterne geht dabei an: Brightness von 0 auf mindestens 3.`, cpp: `Nicht nur Actors können sich ändern. Der Track **Time of Day** dreht die Sonne, und jedes Licht hat Tracks wie **Intensity**.

**Aufgabe:** Die Uhrzeit geht von Tag (vor 17 Uhr) bis Nacht (nach 20 Uhr). Das Licht der Laterne geht dabei an: Intensity von 0 auf mindestens 9900.` }, tipp: 'Wähle rechts in der Liste das Licht unter der Laterne aus. Dann findest du seine Spuren beim Plus.', weg: 'Spur Uhrzeit mit zwei Schlüsselbildern. Licht auswählen, Spur für die Helligkeit dazu.', mach(P) { P.filme = [film(P, 'Abend', 8, [['@licht', 'zeit', [[0, 16.5, 'linear'], [8, 21]]], ['Ding:Licht', 'w:Brightness', [[0, 0, 'sprung'], [5, 0, 'sanft'], [6.5, 6]]]], { auto: true })]; }, pruef: [['welt', 'Es beginnt am Tag und endet in der Nacht', P => spur(P, '@licht', 'zeit').some(x => x.K[0]?.w > 6 && x.K[0].w < 17 && x.K.at(-1).w > 20)], ['welt', 'Das Licht geht an', P => (P.filme || []).some(f => f.spuren.some(s => s.was === 'w:Brightness' && s.keys.length > 1 && s.keys[0].w < .05 && s.keys.at(-1).w >= 2.99))]] },
  // Mit Code ---------------------------------------------------------------------------------------------------------
  { id: 'f-play-lua', l: 'lua', t: 'Film mit Code starten', s: 'Play und Ended', bilder: 260, teile: SCHLUCHT, extra: BRUECKE, name: 'Bruecke', text: `Alle Filme stecken im Modul **Filme** in ReplicatedStorage. Damit startest du sie, wann du willst.

\`\`\`lua
local Filme = require(game:GetService("ReplicatedStorage"):WaitForChild("Filme"))
Filme.Aufzug:Play()
Filme.Aufzug.Ended:Wait()   -- wartet, bis er vorbei ist
\`\`\`

**Aufgabe:** Warte 1 Sekunde und spiele dann den Film \`Bruecke\` ab. Wenn er vorbei ist, schreibe genau \`Bruecke steht\` in die Ausgabe.`, tipp: 'Erst `task.wait(1)`, dann `Play()`, dann `Ended:Wait()` und zum Schluss `print`.', code: `local ReplicatedStorage = game:GetService("ReplicatedStorage")
local Filme = require(ReplicatedStorage:WaitForChild("Filme"))

+task.wait(1)
+Filme.Bruecke:Play()
+Filme.Bruecke.Ended:Wait()
+print("Bruecke steht")`, pruef: [['lauf', 'Die Brücke liegt über der Lava', 'math.abs(workspace.Bruecke.Position.X) < 0.05'], ['aus', 'Am Ende steht „Bruecke steht“ in der Ausgabe', /^Bruecke steht$/m], ['code', 'Du wartest mit Ended auf den Film', /\.Ended\s*:\s*(Wait|Once|Connect)/]] },
  { id: 'f-marke-lua', l: 'lua', t: 'Im richtigen Moment', s: 'Marken im Film', bilder: 200, teile: vulkanteile, extra: VULKAN, name: 'Aufprall', text: `Eine **Marke** ist ein Name an einer Stelle im Film. Dein Code hört auf sie und macht genau dann etwas.

\`\`\`lua
film:GetMarkerReachedSignal("Start"):Connect(function()
	print("Jetzt!")
end)
\`\`\`

Im Film \`Felssturz\` gibt es bei 1,2 Sekunden die Marke \`Aufprall\`. Verbinde sie, **bevor** du Play aufrufst.

**Aufgabe:** Beim Aufprall wird die \`Platte\` rot, also \`Color3.fromRGB(255, 0, 0)\`, und es gibt eine Explosion an der Stelle des Felsens.`, tipp: 'Eine Explosion: `local e = Instance.new("Explosion")`, dann `e.Position = ...` und `e.Parent = workspace`.', code: `local ReplicatedStorage = game:GetService("ReplicatedStorage")
local Filme = require(ReplicatedStorage:WaitForChild("Filme"))
local film = Filme.Felssturz

+film:GetMarkerReachedSignal("Aufprall"):Connect(function()
+	workspace.Platte.Color = Color3.fromRGB(255, 0, 0)
+	local knall = Instance.new("Explosion")
+	knall.Position = workspace.Fels.Position
+	knall.BlastPressure = 0
+	knall.DestroyJointRadiusPercent = 0
+	knall.Parent = workspace
+end)

film:Play()`, pruef: [['lauf', 'Die Platte ist rot', 'workspace.Platte.Color == Color3.fromRGB(255, 0, 0)'], ['code', 'Du hörst auf die Marke', /GetMarkerReachedSignal\s*\(\s*["']Aufprall["']\s*\)/], ['code', 'Es gibt eine Explosion', /["']Explosion["']/]] },
  { id: 'f-play-cpp', l: 'cpp', t: 'Level Sequence abspielen', s: 'Play und OnFinished', bilder: 260, teile: () => [...SCHLUCHT(), T('Schalter', [9, 2, -6], [1, 2, 1], '#e2332a', { mat: 'Metal' })], extra: BRUECKE, an: { Schalter: 'ASchalter' }, name: 'Schalter', text: `Ein Film aus dem Sequencer ist ein Asset vom Typ \`ULevelSequence\`. Zum Abspielen brauchst du einen **Player**:

\`\`\`cpp
ULevelSequence* Film = LoadObject<ULevelSequence>(nullptr, TEXT("/Game/Cinematics/LS_Aufzug"));
ALevelSequenceActor* Akteur = nullptr;
Spieler = ULevelSequencePlayer::CreateLevelSequencePlayer(
    GetWorld(), Film, FMovieSceneSequencePlaybackSettings(), Akteur);
Spieler->Play();
\`\`\`

\`OnFinished\` meldet sich, wenn der Film vorbei ist.

**Aufgabe:** Spiele \`LS_Bruecke\` beim Start ab. Wenn sie fertig ist, ruft der Player die Funktion \`Fertig\` auf.`, tipp: 'Verbinden geht mit `Spieler->OnFinished.AddDynamic(this, &ASchalter::Fertig);`, am besten vor `Play()`.', code: `#pragma once
#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "LevelSequence.h"
#include "LevelSequencePlayer.h"
#include "LevelSequenceActor.h"
#include "Schalter.generated.h"

UCLASS()
class ASchalter : public AActor
{
    GENERATED_BODY()

public:
    UPROPERTY()
    ULevelSequencePlayer* Spieler = nullptr;

    virtual void BeginPlay() override
    {
        Super::BeginPlay();
+        ULevelSequence* Film = LoadObject<ULevelSequence>(nullptr, TEXT("/Game/Cinematics/LS_Bruecke"));
+        ALevelSequenceActor* Akteur = nullptr;
+        Spieler = ULevelSequencePlayer::CreateLevelSequencePlayer(
+            GetWorld(), Film, FMovieSceneSequencePlaybackSettings(), Akteur);
+        Spieler->OnFinished.AddDynamic(this, &ASchalter::Fertig);
+        Spieler->Play();
    }

    UFUNCTION()
    void Fertig()
    {
        UE_LOG(LogTemp, Display, TEXT("Bruecke steht"));
    }
};`, pruef: [['lauf', 'Die Brücke liegt über der Lava', 'FMath::Abs(Akteur(TEXT("Bruecke"))->GetActorLocation().Y) < 2'], ['aus', 'Fertig wurde aufgerufen', /Bruecke steht/], ['code', 'Du hörst auf OnFinished', /OnFinished\s*\.\s*AddDynamic/]] },
  { id: 'f-marke-cpp', l: 'cpp', t: 'Im richtigen Moment', s: 'Event Track und UFUNCTION', bilder: 200, teile: vulkanteile, extra: VULKAN, an: { Platte: 'APlatte' }, name: 'Platte', text: `Auf dem **Event Track** sitzen Marken. Kommt der Film an einer vorbei, ruft das Studio in jedem Actor die \`UFUNCTION\` auf, die genauso heißt.

\`\`\`cpp
UFUNCTION()
void Start()
{
    UE_LOG(LogTemp, Display, TEXT("Jetzt!"));
}
\`\`\`

Der Film \`LS_Felssturz\` hat bei 1,2 Sekunden die Marke \`Aufprall\`.

**Aufgabe:** Schreibe die Funktion \`Aufprall\`. Sie färbt die Platte rot und gibt \`Bumm\` aus.`, tipp: '`Aufprall` hat keine Parameter und braucht `UFUNCTION()` in der Zeile darüber. Rot ist `FLinearColor::Red`.', code: `#pragma once
#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "Components/StaticMeshComponent.h"
#include "Materials/MaterialInstanceDynamic.h"
#include "LevelSequence.h"
#include "LevelSequencePlayer.h"
#include "LevelSequenceActor.h"
#include "Platte.generated.h"

UCLASS()
class APlatte : public AActor
{
    GENERATED_BODY()

public:
    UPROPERTY()
    ULevelSequencePlayer* Spieler = nullptr;

    virtual void BeginPlay() override
    {
        Super::BeginPlay();
        ULevelSequence* Film = LoadObject<ULevelSequence>(nullptr, TEXT("/Game/Cinematics/LS_Felssturz"));
        ALevelSequenceActor* Akteur = nullptr;
        Spieler = ULevelSequencePlayer::CreateLevelSequencePlayer(
            GetWorld(), Film, FMovieSceneSequencePlaybackSettings(), Akteur);
        Spieler->Play();
    }

+    UFUNCTION()
+    void Aufprall()
+    {
+        UStaticMeshComponent* Mesh = FindComponentByClass<UStaticMeshComponent>();
+        UMaterialInstanceDynamic* Material = Mesh->CreateAndSetMaterialInstanceDynamic(0);
+        Material->SetVectorParameterValue(TEXT("Color"), FLinearColor::Red);
+        UE_LOG(LogTemp, Display, TEXT("Bumm"));
+    }
};`, pruef: [['aus', 'Die Marke hat deine Funktion aufgerufen', /Bumm/], ['lauf', 'Die Platte ist rot', '(Akteur(TEXT("Platte"))->GetStaticMeshComponent()->GetMaterial(0)->Farbe.R > 0.9f && Akteur(TEXT("Platte"))->GetStaticMeshComponent()->GetMaterial(0)->Farbe.G < 0.1f)'], ['code', 'Aufprall ist eine UFUNCTION', /UFUNCTION\s*\([^)]*\)\s*void\s+Aufprall\s*\(/]] },
];

