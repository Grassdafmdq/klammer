// Übungen zu mehreren Leveln und zum Bildschirm in C++ (Widget Blueprint). Code: Zeilen mit + stehen nur in der Lösung
import { teil, ding, guiteil } from './welt2.js'; import * as Level from './level.js';
const T = (name, p, g, farbe = '#a3a2a5', o = {}) => teil({ name, p, g, farbe, ...o });
const keller = P => { P.zeit = 0; P.licht = { ...P.licht, OutdoorAmbient: '#2a2c33' }; Object.assign(P.teile[0], { mat: 'Cobblestone', farbe: '#55585f', g: [60, 1, 60] }); const F = T('Fackel', [0, 7, -18], [1, 3, 1], '#7a4a2a', { mat: 'Wood' }); P.teile.push(T('Wand', [0, 7, -20], [40, 14, 2], '#6f7177', { mat: 'Cobblestone' }), T('Wand links', [-20, 7, -5], [2, 14, 32], '#6f7177', { mat: 'Cobblestone' }), T('Wand rechts', [20, 7, -5], [2, 14, 32], '#6f7177', { mat: 'Cobblestone' }), F, T('Truhe', [0, 1.6, -13], [5, 3, 3], '#a9754a', { mat: 'WoodPlanks' })); P.dinge.push(ding('Fire', F.id, { Size: 4, Heat: 8 }), ding('PointLight', F.id, { Color: '#ff9a4a', Brightness: 4, Range: 40 })); };
/** legt ein zweites Level an, richtet es ein und öffnet wieder das erste */
const zwei = (a, b, f) => P => { Level.dazu(P); Level.nenne(P, '', b); f(P); Level.wechsle(P, P.level[0].id); Level.nenne(P, '', a); };
const TOR = () => [T('Tor', [0, 5, -16], [8, 10, 1], '#8b5cf6', { mat: 'Neon', fest: false, anker: true, durch: .35 }), T('Saeule links', [-5, 6, -16], [2, 12, 2], '#8d8f96', { mat: 'Cobblestone' }), T('Saeule rechts', [5, 6, -16], [2, 12, 2], '#8d8f96', { mat: 'Cobblestone' }), T('Sturz', [0, 13, -16], [12, 2, 2], '#8d8f96', { mat: 'Cobblestone' })];
const HUD = f => `[&]() -> bool { TArray<UUserWidget*> L; UWidgetBlueprintLibrary::GetAllWidgetsOfClass(this, L, UUserWidget::StaticClass(), false); for (UUserWidget* W : L) { ${f} } return false; }()`;
export const LEVELUE = [
  { id: 'v-zwei', t: 'Ein zweites Level', s: 'Ein Keller zu deiner Welt', o: { zeit: 15 }, teile: () => [T('Haus', [0, 5, -20], [14, 10, 12], '#b98d6a', { mat: 'Brick' }), T('Dach', [0, 11, -20], [16, 2, 14], '#7a3b30', { mat: 'WoodPlanks' })], text: { lua: `Ein Spiel kann aus mehreren **Leveln** bestehen: Menü, Stadt, Keller. In Roblox heißen sie **Places**. Jedes hat eine eigene Welt, eigenes Licht und eigene Skripte.

**Aufgabe:** Lege ein zweites Level an und nenne es \`Keller\`. Stelle dort irgendetwas hinein.

- Am PC: oben links in der Welt auf **Level 1** tippen, dann **Leeres Level**.
- Am Handy: oben rechts auf die drei Punkte, dann **Level**.
- Im selben Menü steht **Umbenennen**.`, cpp: `Ein Spiel kann aus mehreren **Leveln** bestehen: Menü, Stadt, Keller. Jedes hat eine eigene Welt und eigenes Licht. Die C++ Klassen teilen sich alle.

**Aufgabe:** Lege ein zweites Level an und nenne es \`Keller\`. Stelle dort irgendetwas hinein.

- Am PC: oben links in der Welt auf **Level 1** tippen, dann **Leeres Level**.
- Am Handy: oben rechts auf die drei Punkte, dann **Level**.
- Im selben Menü steht **Umbenennen**.` }, tipp: 'Wenn du das falsche Level offen hast: Im Level-Menü tippst du einfach auf das andere.', foto: 1, mach: P => { Level.dazu(P); Level.nenne(P, '', 'Keller'); keller(P); }, pruef: [['welt', 'Es gibt zwei Level', P => P.level?.length > 1], ['welt', 'Eins heißt Keller', P => Level.liste(P).some(l => /keller/i.test(l.name))], ['welt', 'Im Keller steht etwas', P => Level.alle(P).some(x => /keller/i.test(x.l.name) && x.P.teile.length > 2)]] },

  { id: 'v-teleport', l: 'lua', t: 'Durchs Tor ins nächste Level', s: 'TeleportService und PlaceId', bilder: 150, tasten: [[87, 20, 130]], teile: TOR, extra: zwei('Wald', 'Keller', P => { keller(P); P.lua = [{ id: 'sankunft', an: '@SSS', art: 'script', name: 'Ankunft', code: `local Players = game:GetService("Players")

Players.PlayerAdded:Connect(function(spieler)
	local daten = spieler:GetJoinData().TeleportData
	if daten then
		print("Willkommen im Keller. Münzen:", daten.muenzen)
	end
end)
` }]; }), an: 'Tor', name: 'Tor', text: `Jedes Level hat eine Nummer, die **PlaceId**. Das erste hat die 1, das zweite die 2.

\`\`\`lua
TeleportService:Teleport(5, spieler, { punkte = 10 })
\`\`\`

Das bringt den Spieler in Level 5. Die Tabelle am Ende reist mit. Dort liest du sie mit \`spieler:GetJoinData().TeleportData\`.

**Aufgabe:** Wer das Tor berührt, kommt in Level 2. Gib ihm eine Tabelle mit, in der \`muenzen\` 5 ist. Probier es mit **Play** aus: Im Keller begrüßt dich ein Skript, das schon fertig ist.`, tipp: 'Drei Dinge gehören in die Klammer: die Nummer 2, dann `spieler`, dann `{ muenzen = 5 }`.', code: `local Players = game:GetService("Players")
local TeleportService = game:GetService("TeleportService")
local tor = script.Parent

tor.Touched:Connect(function(anderes)
	local spieler = Players:GetPlayerFromCharacter(anderes.Parent)
	if spieler then
-		-- hier kommt der Wechsel hin
+		TeleportService:Teleport(2, spieler, { muenzen = 5 })
	end
end)`, pruef: [['aus', 'Das Tor führt in Level 2', /@@lvl=2\|/, 'Beim Durchgehen wurde noch kein Level geladen.'], ['aus', 'Die 5 Münzen reisen mit', /@@lvl=2\|.*"muenzen":\s*5\b/, 'Die Tabelle braucht `muenzen = 5`.']] },

  { id: 'v-openlevel', l: 'cpp', t: 'Durchs Tor ins nächste Level', s: 'OpenLevel und GameInstance', bilder: 150, tasten: [[87, 20, 130]], teile: TOR, extra: zwei('Wald', 'Keller', keller), an: { Tor: 'ATor' }, name: 'Tor', mehr: [['Spielstand', `#include "CoreMinimal.h"
#include "Engine/GameInstance.h"

// Lebt das ganze Spiel lang, auch wenn das Level wechselt
UCLASS()
class USpielstand : public UGameInstance
{
    GENERATED_BODY()

public:
    UPROPERTY()
    int32 Muenzen = 0;
};`]], text: `Beim Levelwechsel verschwindet alles aus der Welt, auch deine Variablen. Was bleiben soll, gehört in die **GameInstance**. Die Klasse \`USpielstand\` ist schon fertig.

\`\`\`cpp
UGameplayStatics::OpenLevel(this, TEXT("Dach"));
\`\`\`

Das öffnet das Level mit dem Namen Dach.

**Aufgabe:** Wer durch das Tor geht, bekommt 5 Münzen in den Spielstand und landet im Level \`Keller\`.`, tipp: 'Zuerst `Stand->Muenzen = 5;`, danach `OpenLevel`. Der Name muss genau so heißen wie das Level.', code: `#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "Kismet/GameplayStatics.h"
#include "Spielstand.h"

UCLASS()
class ATor : public AActor
{
    GENERATED_BODY()

public:
    virtual void NotifyActorBeginOverlap(AActor* Anderer) override
    {
        Super::NotifyActorBeginOverlap(Anderer);
        USpielstand* Stand = GetGameInstance<USpielstand>();
        if (Stand && Anderer == UGameplayStatics::GetPlayerPawn(this, 0))
        {
-            // hier kommen die Münzen und der Wechsel hin
+            Stand->Muenzen = 5;
+            UGameplayStatics::OpenLevel(this, TEXT("Keller"));
        }
    }
};`, pruef: [['aus', 'Das Tor führt in den Keller', /@@lvl=Keller\|/, 'Beim Durchgehen wurde noch kein Level geladen.'], ['aus', 'Die 5 Münzen bleiben im Spielstand', /@@lvl=Keller\|[^\n]*Muenzen\x1f5(?!\d)/, 'Setze Muenzen vor dem Wechsel auf 5.']] },

  { id: 'v-widget', l: 'cpp', t: 'Punkte und Lebensbalken', s: 'BindWidget und der Designer', bilder: 200, teile: () => [T('Block', [0, 3, -14], [6, 6, 6], '#2352e8')], gui: () => [guiteil('TextBlock', { art: 'TextLabel', name: 'Punkte', x: .03, y: .04, w: .4, h: .1, Text: 'Punkte: 0', gr: 32, durch: 1, seite: 'links' }), guiteil('ProgressBar', { name: 'Leben', x: .03, y: .16, w: .3, h: .04, wert: 1 })], extra: P => { P.umg = { start: true, eltern: 'UAnzeige' }; }, name: 'Anzeige', text: `Den Bildschirm baust du im Designer: Der Reiter **WBP_HUD** zeigt einen Text namens \`Punkte\` und einen Balken namens \`Leben\`. Dein Code bekommt sie über **BindWidget**: gleicher Name, passender Typ, und Unreal verbindet beides.

\`\`\`cpp
UPROPERTY(meta = (BindWidget))
UTextBlock* Titel;

Titel->SetText(FText::FromString(TEXT("Hallo")));
\`\`\`

**Aufgabe:** Setze in \`NativeConstruct\` den Text auf \`Punkte: 10\` und den Balken auf ein Viertel (\`0.25f\`).`, tipp: 'Der Balken hat die Funktion `SetPercent`. 1 ist voll, 0 ist leer.', code: `#include "CoreMinimal.h"
#include "Blueprint/UserWidget.h"
#include "Components/TextBlock.h"
#include "Components/ProgressBar.h"

UCLASS()
class UAnzeige : public UUserWidget
{
    GENERATED_BODY()

public:
    UPROPERTY(meta = (BindWidget))
    UTextBlock* Punkte;

+    UPROPERTY(meta = (BindWidget))
+    UProgressBar* Leben;
+
    virtual void NativeConstruct() override
    {
        Super::NativeConstruct();
+        Punkte->SetText(FText::FromString(TEXT("Punkte: 10")));
+        Leben->SetPercent(0.25f);
    }
};`, pruef: [['lauf', 'Der Text heißt „Punkte: 10“', HUD('if (auto X = Cast<UTextBlock>(W->GetWidgetFromName(TEXT("Punkte")))) return X->GetText().ToString() == TEXT("Punkte: 10");')], ['lauf', 'Der Balken steht auf einem Viertel', HUD('if (auto X = Cast<UProgressBar>(W->GetWidgetFromName(TEXT("Leben")))) return FMath::Abs(X->GetPercent() - 0.25f) < 0.01f;')], ['code', 'Du benutzt BindWidget für den Balken', /BindWidget\s*\)?\s*\)\s*(?:TObjectPtr\s*<\s*)?UProgressBar/]] },

  { id: 'v-menue', l: 'cpp', t: 'Hauptmenü mit Startknopf', s: 'OnClicked und OpenLevel', bilder: 150, klicks: [[480, 290, 70, 1, 0, '=Start']], o: { zeit: 18.2 }, teile: () => [T('Berg', [-10, 8, -46], [30, 26, 24], '#5a6270', { form: 'ecke', mat: 'Rock' }), T('Berg 2', [22, 6, -52], [34, 20, 24], '#4c5462', { form: 'ecke', mat: 'Rock' })], gui: () => [guiteil('TextLabel', { name: 'Titel', x: .2, y: .18, w: .6, h: .16, Text: 'Mein Abenteuer', gr: 52, durch: 1 }), guiteil('TextButton', { name: 'Start', x: .38, y: .47, w: .24, h: .13, Text: 'Start', gr: 28 })], extra: zwei('Menue', 'Keller', P => { keller(P); P.gui = []; }), name: 'Menue', regeln: { umg: { start: true, eltern: 'UMenue' }, ohnefigur: true }, text: `Ein Menü ist einfach ein eigenes Level mit Knöpfen. \`OnClicked\` ruft eine Funktion auf, wenn man den Knopf drückt. Die Funktion braucht **UFUNCTION()** davor.

\`\`\`cpp
Weiter->OnClicked.AddDynamic(this, &UMenue::WeiterGeklickt);
\`\`\`

**Aufgabe:** Ein Klick auf \`Start\` öffnet das Level \`Keller\`.`, tipp: 'In `NativeConstruct` verbindest du den Knopf. In `StartGeklickt` steht dann `UGameplayStatics::OpenLevel(this, TEXT("Keller"));`', code: `#include "CoreMinimal.h"
#include "Blueprint/UserWidget.h"
#include "Components/Button.h"
#include "Kismet/GameplayStatics.h"

UCLASS()
class UMenue : public UUserWidget
{
    GENERATED_BODY()

public:
    UPROPERTY(meta = (BindWidget))
    UButton* Start;

    virtual void NativeConstruct() override
    {
        Super::NativeConstruct();
+        Start->OnClicked.AddDynamic(this, &UMenue::StartGeklickt);
    }

    UFUNCTION()
    void StartGeklickt()
    {
+        UGameplayStatics::OpenLevel(this, TEXT("Keller"));
    }
};`, pruef: [['code', 'Der Knopf ist verbunden', /Start\s*->\s*OnClicked\s*\.\s*Add(?:Unique)?Dynamic/], ['aus', 'Ein Klick öffnet den Keller', /@@lvl=Keller\|/, 'Nach dem Klick wurde noch kein Level geladen.']] },
];
