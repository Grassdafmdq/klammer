// Übungen für das Studio im Unreal-Stil. Code: Zeilen mit + am Anfang stehen nur in der Lösung, Zeilen mit - nur am Start.
import { teil, ding } from './welt2.js';
const T = (name, p, g, farbe = '#a3a2a5', o = {}) => teil({ name, p, g, farbe, ...o });
const A = (name, body, basis = 'AActor', inc = '') => `#include "CoreMinimal.h"
#include "${{ AActor: 'GameFramework/Actor.h', ACharacter: 'GameFramework/Character.h', AGameModeBase: 'GameFramework/GameModeBase.h', AHUD: 'GameFramework/HUD.h', APawn: 'GameFramework/Pawn.h' }[basis] || 'GameFramework/Actor.h'}"
${inc ? inc.trim() + '\n' : ''}
UCLASS()
class A${name} : public ${basis}
{
    GENERATED_BODY()

public:
${body.replace(/^\n/, '').trimEnd()}
};`;
const TICK = n => `    A${n}()
    {
        PrimaryActorTick.bCanEverTick = true;
    }
`, KIS = '#include "Kismet/GameplayStatics.h"\n', FIG = '#include "GameFramework/Character.h"\n' + KIS;
const block = (n, k, f = '#2352e8', o = {}) => ({ teile: () => [T(n, [0, 3, -14], [6, 6, 6], f, o)], an: { [n]: 'A' + k } });
export const CPP = [
  // Erste Schritte ---------------------------------------------------------------------------------------------------
  { id: 'c-hallo', bild: false, st: 1, t: 'Hallo Welt', s: 'UE_LOG und BeginPlay', ...block('Block', 'Hallo'), name: 'Hallo', text: `In Unreal gehört Code zu einer **Klasse**. Die Klasse \`AHallo\` steckt schon im Block. \`BeginPlay\` läuft einmal, wenn das Spiel startet.

\`UE_LOG\` schreibt in das **Output Log** unten.

\`\`\`cpp
UE_LOG(LogTemp, Display, TEXT("Guten Morgen"));
\`\`\`

**Aufgabe:** Gib genau \`Hallo Welt\` aus.`, tipp: 'Am Ende jedes Befehls steht ein Semikolon.', code: A('Hallo', `
    virtual void BeginPlay() override
    {
        Super::BeginPlay();
+        UE_LOG(LogTemp, Display, TEXT("Hallo Welt"));
    }`), pruef: [['aus', 'Im Output Log steht „Hallo Welt“', /Hallo Welt/]] },

  { id: 'c-variable', bild: false, st: 1, t: 'Rechnen mit Typen', s: 'int32, float und %d', ...block('Block', 'Rechner'), name: 'Rechner', text: `In C++ hat jeder Wert einen **Typ**: \`int32\` ist eine ganze Zahl, \`float\` eine Kommazahl, \`bool\` ist wahr oder falsch.

Im Text stehen Platzhalter: \`%d\` für ganze Zahlen, \`%f\` für Kommazahlen. \`%.1f\` zeigt eine Stelle nach dem Komma.

\`\`\`cpp
int32 Leben = 3;
UE_LOG(LogTemp, Display, TEXT("Leben: %d"), Leben);
\`\`\`

**Aufgabe:** Lege \`Muenzen\` mit 7 und \`Wert\` mit 2.5f an. Gib aus: \`7 Münzen sind 17.5 wert\`.`, tipp: 'Zwei Platzhalter brauchen zwei Werte, in derselben Reihenfolge.', code: A('Rechner', `
    virtual void BeginPlay() override
    {
        Super::BeginPlay();
+        int32 Muenzen = 7;
+        float Wert = 2.5f;
+        UE_LOG(LogTemp, Display, TEXT("%d Münzen sind %.1f wert"), Muenzen, Muenzen * Wert);
    }`), pruef: [['aus', 'Der Satz stimmt', /7 Münzen sind 17\.5 wert/], ['code', 'Du benutzt int32 und float', c => /\bint32\s+\w+/.test(c) && /\bfloat\s+\w+/.test(c)], ['code', 'Du rechnest mit den Variablen', /\w+\s*\*\s*\w+/]] },

  { id: 'c-ort', st: 1, t: 'Einen Actor versetzen', s: 'SetActorLocation und FVector', ...block('Block', 'Springer'), name: 'Springer', text: `Ein \`FVector\` hat drei Zahlen: **X** ist vorn, **Y** ist rechts, **Z** ist oben. Unreal rechnet in Zentimetern.

\`\`\`cpp
SetActorLocation(FVector(100.f, 0.f, 50.f));
\`\`\`

**Aufgabe:** Setze den Block beim Start 300 cm höher, als er steht, und mach ihn doppelt so breit in Y (\`SetActorScale3D\`).`, tipp: '`GetActorLocation() + FVector(0.f, 0.f, 300.f)`. Die Größe multiplizierst du mit der jetzigen: `GetActorScale3D() * FVector(1.f, 2.f, 1.f)`.', code: A('Springer', `
    virtual void BeginPlay() override
    {
        Super::BeginPlay();
+        SetActorLocation(GetActorLocation() + FVector(0.f, 0.f, 300.f));
+        SetActorScale3D(GetActorScale3D() * FVector(1.f, 2.f, 1.f));
    }`), pruef: [['lauf', 'Er ist 300 cm höher', 'FMath::IsNearlyEqual(Akteur(TEXT("Block"))->GetActorLocation().Z, 375.0, 5.0)'], ['lauf', 'Er ist doppelt so breit', 'FMath::IsNearlyEqual(Akteur(TEXT("Block"))->GetActorScale3D().Y, Akteur(TEXT("Block"))->GetActorScale3D().X * 2.0, 0.1)']] },

  { id: 'c-drehen', st: 1, t: 'Dauerhaft drehen', s: 'Tick und DeltaTime', ...block('Rotor', 'Dreher', '#e2332a'), name: 'Dreher', bilder: 130, text: `\`Tick\` läuft in jedem Bild. \`DeltaTime\` ist die Zeit seit dem letzten Bild. Malnehmen mit \`DeltaTime\` macht aus „pro Bild“ ein „pro Sekunde“.

Ein \`FRotator\` hat drei Winkel: Pitch (nicken), **Yaw** (drehen), Roll (kippen).

**Aufgabe:** Der Rotor dreht sich mit 90 Grad pro Sekunde um die Hochachse.`, tipp: '`AddActorLocalRotation(FRotator(0.f, 90.f * DeltaTime, 0.f));`', code: A('Dreher', TICK('Dreher') + `
    virtual void Tick(float DeltaTime) override
    {
        Super::Tick(DeltaTime);
+        AddActorLocalRotation(FRotator(0.f, 90.f * DeltaTime, 0.f));
    }`), pruef: [['lauf', 'Der Rotor hat sich weit gedreht', 'FMath::Abs(FRotator::NormalizeAxis(Akteur(TEXT("Rotor"))->GetActorRotation().Yaw)) > 45.0'], ['code', 'Du rechnest mit DeltaTime', /\*\s*DeltaTime|DeltaTime\s*\*/]] },

  { id: 'c-property', st: 1, t: 'Werte im Editor einstellen', s: 'UPROPERTY', ...block('Lift', 'Lift', '#ffd43b'), name: 'Lift', bilder: 100, text: `Mit \`UPROPERTY(EditAnywhere)\` erscheint eine Variable rechts unter **Details**. So stellst du sie ein, ohne den Code zu ändern.

\`\`\`cpp
UPROPERTY(EditAnywhere)
float Tempo = 100.f;
\`\`\`

**Aufgabe:** Gib der Klasse einen einstellbaren Wert \`Tempo\` mit 150. In \`Tick\` steigt der Lift mit diesem Tempo nach oben.`, tipp: '`AddActorWorldOffset(FVector(0.f, 0.f, Tempo * DeltaTime));`', code: A('Lift', TICK('Lift') + `
+    UPROPERTY(EditAnywhere, Category = "Lift")
+    float Tempo = 150.f;
+
    virtual void Tick(float DeltaTime) override
    {
        Super::Tick(DeltaTime);
+        AddActorWorldOffset(FVector(0.f, 0.f, Tempo * DeltaTime));
    }`), pruef: [['lauf', 'Der Lift ist gestiegen', 'Akteur(TEXT("Lift"))->GetActorLocation().Z > 220.0'], ['code', 'Tempo ist im Editor einstellbar', /UPROPERTY\s*\([^)]*EditAnywhere[\s\S]{0,60}float\s+Tempo/]] },

  { id: 'c-wenn', st: 1, t: 'Hin und wieder zurück', s: 'if ändert die Richtung', ...block('Plattform', 'Pendler', '#43a047', { mat: 'Metal' }), name: 'Pendler', bilder: 330, text: `Mit \`if\` reagierst du auf eine Bedingung. Eine Variable in der Klasse merkt sich ihren Wert zwischen den Bildern.

**Aufgabe:** Die Plattform fährt mit 200 cm pro Sekunde nach rechts (Y). Ist sie weiter als 300, dreht die Richtung um. Ist sie weiter links als -300, dreht sie wieder um.`, tipp: 'Setze `Richtung = -1.f;` wenn `Y > 300.f`, und `Richtung = 1.f;` wenn `Y < -300.f`.', code: A('Pendler', TICK('Pendler') + `
    float Richtung = 1.f;

    virtual void Tick(float DeltaTime) override
    {
        Super::Tick(DeltaTime);
        AddActorWorldOffset(FVector(0.f, 200.f * Richtung * DeltaTime, 0.f));
+        const float Y = GetActorLocation().Y;
+        if (Y > 300.f)
+        {
+            Richtung = -1.f;
+        }
+        else if (Y < -300.f)
+        {
+            Richtung = 1.f;
+        }
    }`), pruef: [['lauf', 'Sie bleibt zwischen -300 und 300', 'FMath::Abs(Akteur(TEXT("Plattform"))->GetActorLocation().Y) < 320.0'], ['code', 'Du benutzt if', /\bif\s*\(/]] },

  { id: 'c-treppe', st: 1, t: 'Treppe erschaffen', s: 'for und SpawnActor', teile: () => [T('Bauer', [8, 1, -8], [1, 1, 1], '#f57c1f')], an: { Bauer: 'ABauer' }, name: 'Bauer', text: `\`SpawnActor\` erschafft einen neuen Actor im laufenden Spiel. Mit einer **for-Schleife** machst du das viele Male.

\`\`\`cpp
for (int32 i = 0; i < 3; i++)
{
    // läuft mit i = 0, 1, 2
}
\`\`\`

**Aufgabe:** Die Funktion \`Stufe\` stellt eine Stufe an einen Ort. Rufe sie 10 Mal auf. Jede Stufe liegt 25 cm höher und 50 cm weiter vorn (X) als die davor. Die erste liegt bei X = 250, Z = 12.`, tipp: '`Stufe(FVector(250.f + i * 50.f, 0.f, 12.f + i * 25.f));`', code: A('Bauer', `
    void Stufe(FVector Ort)
    {
        AStaticMeshActor* S = GetWorld()->SpawnActor<AStaticMeshActor>(AStaticMeshActor::StaticClass(), Ort, FRotator::ZeroRotator);
        S->Tags.Add(TEXT("Stufe"));
        S->GetStaticMeshComponent()->SetStaticMesh(LoadObject<UStaticMesh>(nullptr, TEXT("/Engine/BasicShapes/Cube")));
        S->SetActorScale3D(FVector(0.5f, 2.f, 0.25f));
    }

    virtual void BeginPlay() override
    {
        Super::BeginPlay();
+        for (int32 i = 0; i < 10; i++)
+        {
+            Stufe(FVector(250.f + i * 50.f, 0.f, 12.f + i * 25.f));
+        }
    }`, 'AActor', '#include "Engine/StaticMeshActor.h"'), pruef: [['lauf', 'Es gibt 10 Stufen', '[&]{ TArray<AActor*> S; UGameplayStatics::GetAllActorsWithTag(GetWorld(), TEXT("Stufe"), S); return S.Num() == 10; }()'], ['lauf', 'Die letzte ist bei X = 700 und Z = 237', '[&]{ TArray<AActor*> S; UGameplayStatics::GetAllActorsWithTag(GetWorld(), TEXT("Stufe"), S); for (AActor* X : S) if (FVector::Dist(X->GetActorLocation(), FVector(700.0, 0.0, 237.0)) < 5.0) return true; return false; }()'], ['code', 'Du benutzt eine Schleife', /\b(for|while)\s*\(/]] },

  { id: 'c-ampel', st: 1, t: 'Ampel mit Timer', s: 'SetTimer und switch', ...block('Ampel', 'Ampel', '#444444', { mat: 'Neon' }), name: 'Ampel', bilder: 160, text: `Ein **Timer** ruft eine Funktion immer wieder auf, ohne dass du in \`Tick\` mitzählen musst.

\`\`\`cpp
GetWorldTimerManager().SetTimer(Uhr, this, &AAmpel::Weiter, 1.f, true);
\`\`\`

Mit \`switch\` wählst du zwischen vielen Fällen.

**Aufgabe:** Starte in \`BeginPlay\` einen Timer, der \`Weiter\` jede Sekunde aufruft. Ergänze außerdem den Fall 1: gelb, also \`FLinearColor(1.f, 0.6f, 0.f)\`.`, tipp: 'Das letzte `true` heißt „immer wieder“. Jeder Fall endet mit `break;`.', code: A('Ampel', `
    FTimerHandle Uhr;
    int32 Phase = 0;
    UMaterialInstanceDynamic* Farbe = nullptr;

    virtual void BeginPlay() override
    {
        Super::BeginPlay();
        Farbe = FindComponentByClass<UStaticMeshComponent>()->CreateAndSetMaterialInstanceDynamic(0);
        Zeige();
+        GetWorldTimerManager().SetTimer(Uhr, this, &AAmpel::Weiter, 1.f, true);
    }

    void Weiter()
    {
        Phase = (Phase + 1) % 3;
        Zeige();
    }

    void Zeige()
    {
        switch (Phase)
        {
        case 0:
            Farbe->SetVectorParameterValue(TEXT("Color"), FLinearColor(1.f, 0.f, 0.f));
            break;
+        case 1:
+            Farbe->SetVectorParameterValue(TEXT("Color"), FLinearColor(1.f, 0.6f, 0.f));
+            break;
        case 2:
            Farbe->SetVectorParameterValue(TEXT("Color"), FLinearColor(0.f, 1.f, 0.f));
            break;
        }
        UE_LOG(LogTemp, Display, TEXT("Phase %d"), Phase);
    }`), pruef: [['aus', 'Nach zwei Sekunden ist Phase 2 dran', /Phase 2/], ['code', 'Du startest einen Timer', /SetTimer\s*\(/], ['code', 'Es gibt den Fall 1', /case\s+1\s*:/]] },

  // Spielregeln ------------------------------------------------------------------------------------------------------
  { id: 'c-tor', st: 2, t: 'Tor öffnet sich', s: 'Overlap: jemand tritt hinein', tasten: [[87, 20, 90]], teile: () => [T('Zone', [0, 3, -10], [8, 6, 6], '#ffd43b', { fest: false, durch: .7, mat: 'SmoothPlastic' }), T('Tor', [0, 5, -22], [10, 10, 1], '#8a5a34', { mat: 'WoodPlanks' }), T('Wand', [-11, 5, -22], [12, 10, 1.5], '#8d9096', { mat: 'Brick' }), T('Wand2', [11, 5, -22], [12, 10, 1.5], '#8d9096', { mat: 'Brick' })], an: { Zone: 'AZone' }, name: 'Zone', text: `Ist die Kollision auf **Overlap** gestellt, kann man in einen Actor hineinlaufen. Dann ruft Unreal \`NotifyActorBeginOverlap\` auf und gibt dir, wer es war.

**Aufgabe:** Betritt jemand die gelbe Zone, wandert das Tor 230 cm nach oben. \`Tor\` ist schon gefunden.`, tipp: '`Tor->AddActorWorldOffset(FVector(0.f, 0.f, 230.f));`. Damit es nur einmal passiert, prüfe `bOffen`.', code: A('Zone', `
    AActor* Tor = nullptr;
    bool bOffen = false;

    virtual void BeginPlay() override
    {
        Super::BeginPlay();
        TArray<AActor*> Alle;
        UGameplayStatics::GetAllActorsOfClass(GetWorld(), AActor::StaticClass(), Alle);
        for (AActor* A : Alle)
        {
            if (A->GetActorNameOrLabel() == TEXT("Tor"))
            {
                Tor = A;
            }
        }
    }

    virtual void NotifyActorBeginOverlap(AActor* Other) override
    {
        Super::NotifyActorBeginOverlap(Other);
+        if (Tor && !bOffen)
+        {
+            bOffen = true;
+            Tor->AddActorWorldOffset(FVector(0.f, 0.f, 230.f));
+        }
    }`, 'AActor', KIS), pruef: [['lauf', 'Das Tor ist oben', 'Akteur(TEXT("Tor"))->GetActorLocation().Z > 300.0'], ['lauf', 'Es ist nur einmal gestiegen', 'Akteur(TEXT("Tor"))->GetActorLocation().Z < 420.0']] },

  { id: 'c-muenze', st: 2, t: 'Münzen und Punkte', s: 'GameMode zählt mit', tasten: [[87, 20, 110]], teile: () => [0, 1, 2].map(i => T('Muenze', [0, 3, -9 - i * 6], [3, 3, .4], '#ffd43b', { mat: 'Metal', fest: false, klasse: 'AMuenze' })), regeln: { modus: 'ARegeln' }, name: 'Muenze', mehr: [['Regeln', A('Regeln', `
    int32 Punkte = 0;`, 'AGameModeBase')]], text: `Der **GameMode** kennt die Spielregeln und zählt die Punkte. Von überall kommst du mit \`GetAuthGameMode\` an ihn heran:

\`\`\`cpp
if (ARegeln* R = GetWorld()->GetAuthGameMode<ARegeln>())
{
    R->Punkte++;
}
\`\`\`

**Aufgabe:** Berührt die Figur eine Münze, gibt es 1 Punkt, im Log steht \`Punkte: \` mit der Zahl, und die Münze verschwindet mit \`Destroy()\`.`, tipp: 'Schau zuerst in die Klasse „Regeln“. Dort steht schon die Variable `Punkte`.', code: A('Muenze', `
    virtual void NotifyActorBeginOverlap(AActor* Other) override
    {
        Super::NotifyActorBeginOverlap(Other);
        if (!Cast<ACharacter>(Other))
        {
            return; // nur Figuren sammeln ein
        }
+        if (ARegeln* R = GetWorld()->GetAuthGameMode<ARegeln>())
+        {
+            R->Punkte++;
+            UE_LOG(LogTemp, Display, TEXT("Punkte: %d"), R->Punkte);
+        }
+        Destroy();
    }`, 'AActor', '#include "GameFramework/Character.h"\n#include "Regeln.h"'), pruef: [['aus', 'Am Ende steht „Punkte: 3“ im Log', /Punkte: 3/], ['lauf', 'Alle Münzen sind weg', 'Akteur(TEXT("Muenze")) == nullptr']] },

  { id: 'c-lava', st: 2, t: 'Lava macht Schaden', s: 'NotifyHit und ApplyDamage', tasten: [[87, 20, 70]], teile: () => [T('Lava', [0, .5, -14], [14, 1, 12], '#ff5a1f', { mat: 'CrackedLava' })], an: { Lava: 'ALava' }, name: 'Lava', text: `\`NotifyHit\` läuft bei einem festen Zusammenstoß. Schaden gibst du in Unreal immer mit \`ApplyDamage\` weiter. Der Getroffene entscheidet selbst, was er damit macht.

\`\`\`cpp
UGameplayStatics::ApplyDamage(Ziel, 10.f, nullptr, this, UDamageType::StaticClass());
\`\`\`

**Aufgabe:** Trifft eine Figur die Lava, schreibt der Code \`Heiß\` ins Log, macht 20 Schaden und schleudert sie mit \`LaunchCharacter\` 900 cm pro Sekunde nach oben.`, tipp: '`Figur->LaunchCharacter(FVector(0.f, 0.f, 900.f), false, true);`', code: A('Lava', `
    virtual void NotifyHit(UPrimitiveComponent* MyComp, AActor* Other, UPrimitiveComponent* OtherComp, bool bSelfMoved, FVector HitLocation, FVector HitNormal, FVector NormalImpulse, const FHitResult& Hit) override
    {
        if (ACharacter* Figur = Cast<ACharacter>(Other))
        {
+            UE_LOG(LogTemp, Display, TEXT("Heiß"));
+            UGameplayStatics::ApplyDamage(Figur, 20.f, nullptr, this, UDamageType::StaticClass());
+            Figur->LaunchCharacter(FVector(0.f, 0.f, 900.f), false, true);
        }
    }`, 'AActor', FIG), pruef: [['aus', '„Heiß“ steht im Log', /Heiß/], ['code', 'Du machst Schaden', /ApplyDamage\s*\(/], ['code', 'Die Figur fliegt hoch', /LaunchCharacter\s*\(/]] },

  { id: 'c-schaden', st: 2, t: 'Zielscheibe mit Leben', s: 'TakeDamage überschreiben', teile: () => [T('Scheibe', [0, 5, -18], [6, 6, 1], '#e2332a', { mat: 'SmoothPlastic' }), T('Quelle', [6, 1, -12], [1, 1, 1], '#30343a', { klasse: 'AQuelle' })], an: { Scheibe: 'AScheibe' }, name: 'Scheibe', bilder: 150, mehr: [['Quelle', A('Quelle', `
    // macht jede halbe Sekunde 40 Schaden an der Scheibe
    FTimerHandle Uhr;

    virtual void BeginPlay() override
    {
        Super::BeginPlay();
        GetWorldTimerManager().SetTimer(Uhr, FTimerDelegate::CreateLambda([this]()
        {
            TArray<AActor*> Ziele;
            UGameplayStatics::GetAllActorsWithTag(GetWorld(), TEXT("Ziel"), Ziele);
            for (AActor* Z : Ziele)
            {
                UGameplayStatics::ApplyDamage(Z, 40.f, nullptr, this, UDamageType::StaticClass());
            }
        }), 0.5f, true);
    }`, 'AActor', KIS)]], text: `Jeder Actor kann \`TakeDamage\` überschreiben. Dort ziehst du den Schaden vom eigenen Leben ab.

**Aufgabe:** Die Scheibe hat 100 Leben. Bei jedem Treffer steht \`Leben: \` und der Rest im Log. Hat sie 0 oder weniger, wird sie zerstört. „Quelle“ macht jede halbe Sekunde 40 Schaden.`, tipp: 'Nach dem ersten Treffer sind es 60, dann 20, dann ist Schluss.', code: A('Scheibe', `
    float Leben = 100.f;

    virtual void BeginPlay() override
    {
        Super::BeginPlay();
        Tags.Add(TEXT("Ziel"));
    }

    virtual float TakeDamage(float Damage, const FDamageEvent& DamageEvent, AController* EventInstigator, AActor* DamageCauser) override
    {
+        Leben -= Damage;
+        UE_LOG(LogTemp, Display, TEXT("Leben: %.0f"), Leben);
+        if (Leben <= 0.f)
+        {
+            Destroy();
+        }
        return Damage;
    }`), pruef: [['aus', 'Nach dem ersten Treffer sind es 60', /Leben: 60/], ['aus', 'Nach dem zweiten 20', /Leben: 20/], ['lauf', 'Die Scheibe ist zerstört', 'Akteur(TEXT("Scheibe")) == nullptr']] },

  { id: 'c-taste', st: 2, t: 'Taste schaltet das Licht', s: 'Eingaben abfragen', tasten: [[70, 50, 56]], o: { zeit: 21.5 }, teile: () => [T('Lampe', [0, 8, -14], [3, 3, 3], '#ffdf9a', { form: 'kugel', mat: 'Neon' }), T('Mast', [0, 3.2, -14], [.8, 6.5, .8], '#30343a', { mat: 'Metal' })], an: { Lampe: 'ALampe' }, name: 'Lampe', text: `Tasten kannst du in \`Tick\` direkt beim PlayerController abfragen. \`WasInputKeyJustPressed\` ist nur in dem einen Bild wahr, in dem die Taste gedrückt wurde.

**Aufgabe:** Die Taste F schaltet das Licht ein und wieder aus. Am Anfang ist es aus. \`Licht->ToggleVisibility()\` wechselt zwischen beidem.`, tipp: '`if (PC->WasInputKeyJustPressed(EKeys::F))`', code: A('Lampe', `    ALampe()
    {
        PrimaryActorTick.bCanEverTick = true;
        Licht = CreateDefaultSubobject<UPointLightComponent>(TEXT("Licht"));
        Licht->SetupAttachment(RootComponent);
        Licht->SetAttenuationRadius(1000.f);
        Licht->SetVisibility(false);
    }

    UPROPERTY(VisibleAnywhere)
    UPointLightComponent* Licht;

    virtual void Tick(float DeltaTime) override
    {
        Super::Tick(DeltaTime);
        APlayerController* PC = UGameplayStatics::GetPlayerController(GetWorld(), 0);
+        if (PC->WasInputKeyJustPressed(EKeys::F))
+        {
+            Licht->ToggleVisibility();
+        }
    }`, 'AActor', KIS), pruef: [['lauf', 'Nach dem Drücken von F ist das Licht an', 'Akteur(TEXT("Lampe"))->FindComponentByClass<UPointLightComponent>()->IsVisible()'], ['code', 'Du fragst die Taste ab', /EKeys::F\b/]] },

  { id: 'c-tarray', st: 2, t: 'Zufällige Farben', s: 'TArray und RandRange', teile: () => Array.from({ length: 6 }, (_, i) => T('Wuerfel', [-12 + i * 5, 2, -14], [4, 4, 4], '#a3a2a5', { klasse: 'AWuerfel' })), name: 'Wuerfel', text: `Ein \`TArray\` ist eine Liste. Der erste Platz ist **0**, der letzte \`Num() - 1\`. Greifst du daneben, stürzt das Spiel ab.

\`\`\`cpp
TArray<int32> Zahlen = { 4, 8, 15 };
int32 Letzte = Zahlen[Zahlen.Num() - 1];
\`\`\`

**Aufgabe:** Jeder Würfel sucht sich beim Start eine zufällige Farbe aus der Liste \`Farben\` aus, färbt sich damit und schreibt \`Farbe \` und die Nummer ins Log.`, tipp: '`FMath::RandRange(0, Farben.Num() - 1)`', code: A('Wuerfel', `
    TArray<FLinearColor> Farben = { FLinearColor::Red, FLinearColor::Yellow, FLinearColor::Blue, FLinearColor::Green };

    virtual void BeginPlay() override
    {
        Super::BeginPlay();
        UMaterialInstanceDynamic* M = FindComponentByClass<UStaticMeshComponent>()->CreateAndSetMaterialInstanceDynamic(0);
+        const int32 Nummer = FMath::RandRange(0, Farben.Num() - 1);
+        M->SetVectorParameterValue(TEXT("Color"), Farben[Nummer]);
+        UE_LOG(LogTemp, Display, TEXT("Farbe %d"), Nummer);
    }`), pruef: [['aus', 'Alle 6 Würfel melden sich', /(Farbe [0-3][\s\S]*){6}/], ['code', 'Du benutzt Zufall', /RandRange|FRand|RandHelper/], ['code', 'Du setzt die Farbe', /SetVectorParameterValue/]] },

  // Bewegung und Physik ----------------------------------------------------------------------------------------------
  { id: 'c-schweben', st: 3, t: 'Sanft schweben', s: 'Sinus als Welle', ...block('Kristall', 'Schweber', '#8e5bd0', { mat: 'Glass' }), name: 'Schweber', bilder: 100, text: `\`FMath::Sin\` läuft wie eine Welle zwischen -1 und 1. Mit der Zeit als Eingabe entsteht ein weiches Auf und Ab.

**Aufgabe:** Der Kristall schwebt um seinen Startpunkt, höchstens 50 cm nach oben und unten.`, tipp: '`Start + FVector(0.f, 0.f, FMath::Sin(Zeit * 2.f) * 50.f)`', code: A('Schweber', TICK('Schweber') + `
    FVector Start;

    virtual void BeginPlay() override
    {
        Super::BeginPlay();
        Start = GetActorLocation() + FVector(0.f, 0.f, 60.f);
    }

    virtual void Tick(float DeltaTime) override
    {
        Super::Tick(DeltaTime);
        const float Zeit = GetWorld()->GetTimeSeconds();
+        SetActorLocation(Start + FVector(0.f, 0.f, FMath::Sin(Zeit * 2.f) * 50.f));
    }`), pruef: [['lauf', 'Der Kristall ist nicht mehr am Boden', 'Akteur(TEXT("Kristall"))->GetActorLocation().Z > 80.0'], ['lauf', 'Er bleibt in der Nähe', 'FMath::Abs(Akteur(TEXT("Kristall"))->GetActorLocation().Z - 135.0) < 55.0'], ['code', 'Du benutzt Sinus oder Kosinus', /FMath::(Sin|Cos)/]] },

  { id: 'c-impuls', st: 3, t: 'Kugel abschießen', s: 'SetSimulatePhysics und AddImpulse', teile: () => [T('Kugel', [0, 2, -10], [3, 3, 3], '#30343a', { form: 'kugel', mat: 'Metal' }), T('Ziel', [0, 6, -70], [16, 12, 1], '#e2332a')], an: { Kugel: 'AKugel' }, name: 'Kugel', bilder: 120, text: `Damit die Physik für ein Teil gilt, schaltest du sie am **Mesh** ein. Danach wirkt ein Stoß:

\`\`\`cpp
Mesh->AddImpulse(FVector(500.f, 0.f, 0.f), NAME_None, true);
\`\`\`

Das letzte \`true\` heißt: Die Zahl ist direkt das Tempo in cm pro Sekunde, egal wie schwer das Teil ist.

**Aufgabe:** Schalte die Physik ein und schieße die Kugel nach vorn (X) und nach oben. Sie soll weiter als X = 1000 fliegen.`, tipp: 'Zum Beispiel `FVector(2200.f, 0.f, 900.f)`.', code: A('Kugel', `
    virtual void BeginPlay() override
    {
        Super::BeginPlay();
        UStaticMeshComponent* Mesh = FindComponentByClass<UStaticMeshComponent>();
+        Mesh->SetSimulatePhysics(true);
+        Mesh->AddImpulse(FVector(2200.f, 0.f, 900.f), NAME_None, true);
    }`), pruef: [['lauf', 'Die Kugel ist weit geflogen', 'Akteur(TEXT("Kugel"))->GetActorLocation().X > 1000.0'], ['code', 'Die Physik ist an', /SetSimulatePhysics\s*\(\s*true/]] },

  { id: 'c-sprungfeld', st: 3, t: 'Sprungfeld', s: 'Cast und LaunchCharacter', tasten: [[87, 20, 48]], bilder: 85, teile: () => [T('Feld', [0, 1, -10], [9, 2, 9], '#8e5bd0', { fest: false, durch: .4, mat: 'Neon' })], an: { Feld: 'AFeld' }, name: 'Feld', text: `\`Cast\` fragt: Gehört dieses Ding zu dieser Klasse? Wenn ja, bekommst du einen passenden Zeiger, sonst \`nullptr\`.

\`\`\`cpp
if (ACharacter* Figur = Cast<ACharacter>(Other))
{
    // hier ist es sicher eine Figur
}
\`\`\`

**Aufgabe:** Schleudere jede Figur, die das Feld betritt, mit 1500 cm pro Sekunde nach oben.`, tipp: '`Figur->LaunchCharacter(FVector(0.f, 0.f, 1500.f), false, true);`', code: A('Feld', `
    virtual void NotifyActorBeginOverlap(AActor* Other) override
    {
        Super::NotifyActorBeginOverlap(Other);
+        if (ACharacter* Figur = Cast<ACharacter>(Other))
+        {
+            Figur->LaunchCharacter(FVector(0.f, 0.f, 1500.f), false, true);
+        }
    }`, 'AActor', '#include "GameFramework/Character.h"'), pruef: [['lauf', 'Die Figur ist hoch in der Luft', 'Held()->GetActorLocation().Z > 350.0'], ['code', 'Du benutzt Cast', /\bCast\s*<\s*ACharacter/]] },

  { id: 'c-bombe', st: 3, t: 'Bombe', s: 'Kugel suchen, Druckwelle, Effekt', bilder: 150, teile: () => { const r = [T('Bombe', [0, 1.5, -18], [2.4, 2.4, 2.4], '#161616', { form: 'kugel', mat: 'Metal' })]; for (let y = 0; y < 4; y++) for (let x = -1; x < 2; x++) r.push(T('Kiste', [x * 3.1, 1.5 + y * 3.01, -23], [3, 3, 3], '#b07a45', { anker: false, mat: 'WoodPlanks', tags: 'Kiste' })); return r; }, an: { Bombe: 'ABombe' }, name: 'Bombe', text: `Eine Explosion besteht aus drei Dingen: **wen trifft sie**, **wie fest** und **wie sieht es aus**.

**Aufgabe:** Eine Sekunde nach dem Start läuft \`Knall\`. Gib jeder Kiste im Umkreis von 400 cm einen Stoß mit \`AddRadialImpulse\` (Radius 400, Stärke 1500). Der Effekt ist schon da. Danach verschwindet die Bombe.`, tipp: '`Mesh->AddRadialImpulse(GetActorLocation(), 400.f, 1500.f, ERadialImpulseFalloff::RIF_Linear, true);`', code: A('Bombe', `
    FTimerHandle Uhr;

    virtual void BeginPlay() override
    {
        Super::BeginPlay();
        GetWorldTimerManager().SetTimer(Uhr, this, &ABombe::Knall, 1.f, false);
    }

    void Knall()
    {
        UNiagaraFunctionLibrary::SpawnSystemAtLocation(GetWorld(), LoadObject<UNiagaraSystem>(nullptr, TEXT("/Game/FX/NS_Explosion")), GetActorLocation());

        TArray<AActor*> Kisten;
        UGameplayStatics::GetAllActorsWithTag(GetWorld(), TEXT("Kiste"), Kisten);
        for (AActor* K : Kisten)
        {
+            UStaticMeshComponent* Mesh = K->FindComponentByClass<UStaticMeshComponent>();
+            Mesh->AddRadialImpulse(GetActorLocation(), 400.f, 1500.f, ERadialImpulseFalloff::RIF_Linear, true);
        }
+        Destroy();
    }`, 'AActor', KIS + '#include "NiagaraFunctionLibrary.h"'), pruef: [['lauf', 'Die Bombe ist weg', 'Akteur(TEXT("Bombe")) == nullptr'], ['lauf', 'Der Turm ist auseinandergeflogen', '[&]{ TArray<AActor*> K; UGameplayStatics::GetAllActorsWithTag(GetWorld(), TEXT("Kiste"), K); int32 N = 0; for (AActor* X : K) if (FVector::Dist2D(X->GetActorLocation(), FVector(575.0, 0.0, 0.0)) > 160.0) N++; return N >= 4; }()']] },

  { id: 'c-strahl', st: 3, t: 'Abstand messen', s: 'LineTrace', teile: () => [T('Laser', [0, 4, -8], [1.5, 1.5, 3], '#30343a', { mat: 'Metal' }), T('Mauer', [0, 6, -34], [20, 12, 2], '#b0482f', { mat: 'Brick' })], an: { Laser: 'ALaser' }, name: 'Laser', text: `Ein **Line Trace** schießt einen unsichtbaren Strahl von A nach B. Das Ergebnis steht in einem \`FHitResult\`.

Damit der Laser sich nicht selbst trifft, sagst du ihm, wen er übersehen soll: \`Regeln.AddIgnoredActor(this)\`.

**Aufgabe:** Schieße 2000 cm nach vorn. Schreibe \`Treffer: \`, den Namen und den Abstand ins Log.`, tipp: 'Der Name ist `*Treffer.GetActor()->GetActorNameOrLabel()`, der Abstand `Treffer.Distance`.', code: A('Laser', `
    virtual void BeginPlay() override
    {
        Super::BeginPlay();
        FHitResult Treffer;
        const FVector Von = GetActorLocation();
        const FVector Nach = Von + GetActorForwardVector() * 2000.f;
        FCollisionQueryParams Regeln;
        Regeln.AddIgnoredActor(this);
+        if (GetWorld()->LineTraceSingleByChannel(Treffer, Von, Nach, ECC_Visibility, Regeln))
+        {
+            UE_LOG(LogTemp, Display, TEXT("Treffer: %s, %.0f cm"), *Treffer.GetActor()->GetActorNameOrLabel(), Treffer.Distance);
+            DrawDebugLine(GetWorld(), Von, Treffer.Location, FColor::Red, false, 10.f, 0, 5.f);
+        }
    }`, 'AActor', '#include "DrawDebugHelpers.h"'), pruef: [['aus', 'Der Laser trifft die Mauer', /Treffer: .*Mauer/], ['aus', 'Der Abstand stimmt (625 cm)', /62[45]/]] },

  { id: 'c-tuer', st: 3, t: 'Tür fährt weich auf', s: 'VInterpTo', tasten: [[87, 20, 55]], bilder: 200, teile: () => [T('Tuer', [0, 5, -20], [8, 10, 1], '#8d9096', { mat: 'DiamondPlate' }), T('Links', [-9, 6, -20], [10, 12, 2], '#5b5f66', { mat: 'Concrete' }), T('Rechts', [9, 6, -20], [10, 12, 2], '#5b5f66', { mat: 'Concrete' })], an: { Tuer: 'ATuer' }, name: 'Tuer', text: `\`FMath::VInterpTo\` geht in jedem Bild ein Stück auf ein Ziel zu: erst schnell, dann immer langsamer. Das sieht weicher aus als ein Sprung.

\`\`\`cpp
Neu = FMath::VInterpTo(Jetzt, Ziel, DeltaTime, 3.f);
\`\`\`

**Aufgabe:** Ist die Figur näher als 350 cm, fährt die Tür zu \`Offen\`. Sonst fährt sie zurück zu \`Zu\`.`, tipp: 'Wähle erst das Ziel mit `Nah ? Offen : Zu`, dann setze den Ort.', code: A('Tuer', TICK('Tuer') + `
    FVector Zu, Offen;

    virtual void BeginPlay() override
    {
        Super::BeginPlay();
        Zu = GetActorLocation();
        Offen = Zu + FVector(0.f, 0.f, 240.f);
    }

    virtual void Tick(float DeltaTime) override
    {
        Super::Tick(DeltaTime);
        AActor* Figur = UGameplayStatics::GetPlayerCharacter(GetWorld(), 0);
+        const bool bNah = Figur && FVector::Dist2D(Figur->GetActorLocation(), Zu) < 350.f;
+        const FVector Ziel = bNah ? Offen : Zu;
+        SetActorLocation(FMath::VInterpTo(GetActorLocation(), Ziel, DeltaTime, 3.f));
    }`, 'AActor', FIG), pruef: [['lauf', 'Die Tür ist offen, wenn du davor stehst', 'Akteur(TEXT("Tuer"))->GetActorLocation().Z > 280.0'], ['code', 'Du bewegst sie weich', /InterpTo|Lerp/]] },

  { id: 'c-motor', st: 3, t: 'Windrad mit Motor', s: 'Physics Constraint', bilder: 170, teile: () => [T('Mast', [0, 8, -16], [2, 16, 2], '#d8dde4', { mat: 'Metal' }), T('Fluegel', [0, 15, -14.4], [18, 1.6, .5], '#f2f2f2', { anker: false, mat: 'SmoothPlastic' })], dinge: P => [ding('HingeConstraint', P('Mast'), { B: P('Fluegel'), ort: [0, 7, 1.4], achse: 'Z' })], an: { Mast: 'AMast' }, name: 'Mast', text: `Zwischen Mast und Flügel sitzt schon ein **Physics Constraint**, das nur eine Drehung erlaubt. Es kann auch antreiben. Das Tempo gibst du in Umdrehungen pro Sekunde an.

**Aufgabe:** Finde das Gelenk am Mast und schalte den Motor ein: \`SetAngularVelocityDriveTwistAndSwing(true, true)\`, Tempo 0.5 um alle drei Achsen und viel Kraft mit \`SetAngularDriveParams(0.f, 100000000.f, 0.f)\`.`, tipp: 'Das Tempo setzt du mit `SetAngularVelocityTarget(FVector(0.5f, 0.5f, 0.5f))`.', code: A('Mast', `
    virtual void BeginPlay() override
    {
        Super::BeginPlay();
        UPhysicsConstraintComponent* Gelenk = FindComponentByClass<UPhysicsConstraintComponent>();
+        if (Gelenk)
+        {
+            Gelenk->SetAngularVelocityDriveTwistAndSwing(true, true);
+            Gelenk->SetAngularVelocityTarget(FVector(0.5f, 0.5f, 0.5f));
+            Gelenk->SetAngularDriveParams(0.f, 100000000.f, 0.f);
+        }
    }`, 'AActor', '#include "PhysicsEngine/PhysicsConstraintComponent.h"'), pruef: [['lauf', 'Der Flügel dreht sich', 'Akteur(TEXT("Fluegel"))->FindComponentByClass<UStaticMeshComponent>()->GetPhysicsAngularVelocityInDegrees().Size() > 60.0'], ['lauf', 'Er hängt noch am Mast', 'FVector::Dist(Akteur(TEXT("Fluegel"))->GetActorLocation(), FVector(360.0, 0.0, 375.0)) < 30.0']] },

  // Anzeigen und Daten -----------------------------------------------------------------------------------------------
  { id: 'c-hud', st: 4, t: 'Punkte auf dem Bildschirm', s: 'AHUD und DrawText', regeln: { hud: 'AAnzeige' }, name: 'Anzeige', teile: () => [T('Block', [0, 3, -14], [6, 6, 6], '#2352e8')], text: `Ein **HUD** zeichnet in jedem Bild auf den Bildschirm. Es ist schon in den World Settings eingetragen.

\`\`\`cpp
DrawText(TEXT("Hallo"), FLinearColor::White, 40.f, 40.f, nullptr, 2.f);
DrawRect(FLinearColor::Red, 40.f, 80.f, 200.f, 20.f);
\`\`\`

**Aufgabe:** Zeige links oben \`Zeit: \` und die Sekunden seit dem Start (ohne Komma). Zeichne darunter einen Balken, der mit jeder Sekunde 20 breiter wird.`, tipp: '`FString::Printf(TEXT("Zeit: %.0f"), Zeit)` baut den Text.', code: A('Anzeige', `
    virtual void DrawHUD() override
    {
        Super::DrawHUD();
        const float Zeit = GetWorld()->GetTimeSeconds();
+        DrawText(FString::Printf(TEXT("Zeit: %.0f"), Zeit), FLinearColor::White, 40.f, 40.f, nullptr, 2.f);
+        DrawRect(FLinearColor::Green, 40.f, 90.f, Zeit * 20.f, 16.f);
    }`, 'AHUD'), pruef: [['code', 'Du schreibst „Zeit: “', /DrawText\s*\(\s*[\s\S]*Zeit: /], ['code', 'Es gibt einen Balken', /DrawRect\s*\(/], ['code', 'Der Balken wächst mit der Zeit', /DrawRect[^;]*Zeit/]] },

  { id: 'c-tmap', bild: false, st: 4, t: 'Laden mit Preisen', s: 'TMap', ...block('Laden', 'Laden', '#f57c1f'), name: 'Laden', text: `Eine \`TMap\` ist ein Wörterbuch: Zu jedem **Schlüssel** gehört ein **Wert**. \`Find\` gibt einen Zeiger auf den Wert oder \`nullptr\`, wenn es den Schlüssel nicht gibt.

\`\`\`cpp
if (int32* Preis = Preise.Find(TEXT("Apfel")))
{
    // *Preis ist die Zahl
}
\`\`\`

**Aufgabe:** Schreibe \`Kaufe\` fertig. Gibt es die Ware und reicht das Geld, zieh den Preis ab und schreibe \`Gekauft: Schwert, Rest 20\`. Sonst schreibe \`Geht nicht: \` und die Ware.`, tipp: 'Zwei Bedingungen auf einmal: `if (Preis && *Preis <= Geld)`.', code: A('Laden', `
    TMap<FString, int32> Preise;
    int32 Geld = 100;

    virtual void BeginPlay() override
    {
        Super::BeginPlay();
        Preise.Add(TEXT("Schwert"), 80);
        Preise.Add(TEXT("Schild"), 60);
        Kaufe(TEXT("Schwert"));
        Kaufe(TEXT("Schild"));
        Kaufe(TEXT("Drache"));
    }

    void Kaufe(const FString& Ware)
    {
+        int32* Preis = Preise.Find(Ware);
+        if (Preis && *Preis <= Geld)
+        {
+            Geld -= *Preis;
+            UE_LOG(LogTemp, Display, TEXT("Gekauft: %s, Rest %d"), *Ware, Geld);
+        }
+        else
+        {
+            UE_LOG(LogTemp, Display, TEXT("Geht nicht: %s"), *Ware);
+        }
    }`), pruef: [['aus', 'Das Schwert ist gekauft', /Gekauft: Schwert, Rest 20/], ['aus', 'Für den Schild reicht es nicht', /Geht nicht: Schild/], ['aus', 'Einen Drachen gibt es nicht', /Geht nicht: Drache/]] },

  { id: 'c-speichern', bild: false, st: 4, t: 'Spielstand speichern', s: 'USaveGame', ...block('Speicher', 'Speicher', '#43a047'), name: 'Speicher', text: `Ein Spielstand ist eine eigene Klasse, die von \`USaveGame\` kommt. Unreal schreibt sie unter einem Namen, dem **Slot**, auf die Platte.

- \`UGameplayStatics::DoesSaveGameExist(Slot, 0)\`
- \`UGameplayStatics::LoadGameFromSlot(Slot, 0)\`
- \`UGameplayStatics::SaveGameToSlot(Stand, Slot, 0)\`

**Aufgabe:** Lade den Stand, falls es ihn gibt. Zähle \`Starts\` um 1 hoch, schreibe \`Start Nummer \` und die Zahl ins Log und speichere.`, tipp: 'Beim Laden brauchst du einen Cast: `Cast<UMeinStand>(UGameplayStatics::LoadGameFromSlot(Slot, 0))`.', code: `#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "GameFramework/SaveGame.h"
#include "Kismet/GameplayStatics.h"

UCLASS()
class UMeinStand : public USaveGame
{
    GENERATED_BODY()

public:
    UPROPERTY()
    int32 Starts = 0;
};

UCLASS()
class ASpeicher : public AActor
{
    GENERATED_BODY()

public:
    virtual void BeginPlay() override
    {
        Super::BeginPlay();
        const FString Slot = TEXT("Stand1");
        UMeinStand* Stand = Cast<UMeinStand>(UGameplayStatics::CreateSaveGameObject(UMeinStand::StaticClass()));
+        if (UGameplayStatics::DoesSaveGameExist(Slot, 0))
+        {
+            Stand = Cast<UMeinStand>(UGameplayStatics::LoadGameFromSlot(Slot, 0));
+        }
+        Stand->Starts++;
+        UE_LOG(LogTemp, Display, TEXT("Start Nummer %d"), Stand->Starts);
+        UGameplayStatics::SaveGameToSlot(Stand, Slot, 0);
    }
};`, pruef: [['aus', '„Start Nummer 1“ steht im Log', /Start Nummer 1/], ['lauf', 'Der Spielstand ist gespeichert', 'UGameplayStatics::DoesSaveGameExist(TEXT("Stand1"), 0)'], ['code', 'Du lädst einen alten Stand', /LoadGameFromSlot/]] },

  // Profi ------------------------------------------------------------------------------------------------------------
  { id: 'c-held', st: 5, t: 'Eigene Spielfigur', s: 'Doppelsprung und Rennen', regeln: { pawn: 'AHeld' }, name: 'Held', tasten: [[32, 40, 44], [32, 62, 66]], bilder: 84, text: `Deine Figur ist auch eine Klasse: \`ACharacter\`. Im Konstruktor stellst du ein, wie sie läuft und springt. In den World Settings steht sie schon als Default Pawn.

- \`GetCharacterMovement()->MaxWalkSpeed\` ist das Tempo
- \`GetCharacterMovement()->JumpZVelocity\` ist die Sprungkraft
- \`JumpMaxCount\` sagt, wie oft man springen darf, ohne zu landen

**Aufgabe:** Tempo 900, Sprungkraft 700 und Doppelsprung.`, tipp: 'Doppelsprung heißt `JumpMaxCount = 2;`.', code: A('Held', `    AHeld()
    {
+        GetCharacterMovement()->MaxWalkSpeed = 900.f;
+        GetCharacterMovement()->JumpZVelocity = 700.f;
+        JumpMaxCount = 2;
    }`, 'ACharacter', '#include "GameFramework/CharacterMovementComponent.h"'), pruef: [['lauf', 'Das Tempo ist 900', 'FMath::IsNearlyEqual(Held()->GetCharacterMovement()->MaxWalkSpeed, 900.f, 1.f)'], ['lauf', 'Zwei Sprünge sind erlaubt', 'Held()->JumpMaxCount == 2'], ['lauf', 'Nach dem Doppelsprung ist die Figur hoch in der Luft', 'Held()->GetActorLocation().Z > 330.0']] },

  { id: 'c-bauteil', st: 5, t: 'Bauteil zum Wiederverwenden', s: 'UActorComponent', teile: () => [T('Kiste', [-6, 3, -16], [5, 5, 5], '#b07a45', { mat: 'WoodPlanks', klasse: 'AKiste' }), T('Fass', [6, 3, -16], [4, 6, 4], '#7a2a2a', { form: 'zylinder', mat: 'Metal', klasse: 'AFass' })], name: 'Leben', mehr: [['Kiste', A('Kiste', `    AKiste()
    {
        Leben = CreateDefaultSubobject<ULebenComponent>(TEXT("Leben"));
    }

    UPROPERTY(VisibleAnywhere)
    ULebenComponent* Leben;

    virtual void BeginPlay() override
    {
        Super::BeginPlay();
        Leben->Schaden(30.f);
    }`, 'AActor', '#include "Leben.h"')], ['Fass', A('Fass', `    AFass()
    {
        Leben = CreateDefaultSubobject<ULebenComponent>(TEXT("Leben"));
    }

    UPROPERTY(VisibleAnywhere)
    ULebenComponent* Leben;

    virtual void BeginPlay() override
    {
        Super::BeginPlay();
        Leben->Schaden(150.f);
    }`, 'AActor', '#include "Leben.h"')]], text: `Kiste und Fass sollen beide Leben haben. Statt den Code zweimal zu schreiben, baust du ein **Bauteil** (Component), das an jeden Actor passt. \`GetOwner()\` ist der Actor, an dem es hängt.

**Aufgabe:** Mach \`Schaden\` fertig: abziehen, nie unter 0, den Rest mit \`Rest: \` ins Log schreiben. Bei 0 wird der Besitzer zerstört. Das Fass bekommt 150 Schaden, die Kiste nur 30.`, tipp: '`Wert = FMath::Max(0.f, Wert - Menge);` und `GetOwner()->Destroy();`', code: `#include "CoreMinimal.h"
#include "Components/ActorComponent.h"

UCLASS()
class ULebenComponent : public UActorComponent
{
    GENERATED_BODY()

public:
    UPROPERTY(EditAnywhere)
    float Wert = 100.f;

    void Schaden(float Menge)
    {
+        Wert = FMath::Max(0.f, Wert - Menge);
+        UE_LOG(LogTemp, Display, TEXT("Rest: %.0f"), Wert);
+        if (Wert <= 0.f)
+        {
+            GetOwner()->Destroy();
+        }
    }
};`, pruef: [['aus', 'Die Kiste hat noch 70', /Rest: 70/], ['aus', 'Das Fass hat 0, nicht weniger', /Rest: 0/], ['lauf', 'Das Fass ist weg, die Kiste steht noch', 'Akteur(TEXT("Fass")) == nullptr && Akteur(TEXT("Kiste")) != nullptr']] },

  { id: 'c-delegat', st: 5, t: 'Eigenes Ereignis', s: 'Delegates', teile: () => [T('Knopf', [0, 1, -10], [5, 2, 5], '#e2332a', { klasse: 'AKnopf', fest: false, durch: .3 }), T('LampeA', [-7, 6, -18], [3, 3, 3], '#6b6f76', { form: 'kugel', klasse: 'ALampe' }), T('LampeB', [7, 6, -18], [3, 3, 3], '#6b6f76', { form: 'kugel', klasse: 'ALampe' })], tasten: [[87, 20, 60]], name: 'Lampe', mehr: [['Knopf', `#include "CoreMinimal.h"
#include "GameFramework/Actor.h"

DECLARE_DYNAMIC_MULTICAST_DELEGATE_OneParam(FKnopfGedrueckt, int32, Mal);

UCLASS()
class AKnopf : public AActor
{
    GENERATED_BODY()

public:
    UPROPERTY(BlueprintAssignable)
    FKnopfGedrueckt BeimDruecken;

    int32 Mal = 0;

    virtual void NotifyActorBeginOverlap(AActor* Other) override
    {
        Super::NotifyActorBeginOverlap(Other);
        Mal++;
        BeimDruecken.Broadcast(Mal);
    }
};`]], text: `Der Knopf soll nicht wissen müssen, wie viele Lampen es gibt. Er ruft nur: „Ich wurde gedrückt!“ Das ist ein **Delegate**. Wer sich dafür interessiert, meldet sich mit \`AddDynamic\` an.

\`\`\`cpp
Knopf->BeimDruecken.AddDynamic(this, &ALampe::Reagiere);
\`\`\`

**Aufgabe:** Jede Lampe meldet sich in \`BeginPlay\` beim Knopf an. In \`Reagiere\` wird sie gelb und schreibt \`Licht an\` ins Log.`, tipp: 'Funktionen für `AddDynamic` brauchen `UFUNCTION()` davor. Das steht schon da.', code: A('Lampe', `
    virtual void BeginPlay() override
    {
        Super::BeginPlay();
        AKnopf* Knopf = Cast<AKnopf>(UGameplayStatics::GetActorOfClass(GetWorld(), AKnopf::StaticClass()));
+        if (Knopf)
+        {
+            Knopf->BeimDruecken.AddDynamic(this, &ALampe::Reagiere);
+        }
    }

    UFUNCTION()
    void Reagiere(int32 Mal)
    {
+        UMaterialInstanceDynamic* M = FindComponentByClass<UStaticMeshComponent>()->CreateAndSetMaterialInstanceDynamic(0);
+        M->SetVectorParameterValue(TEXT("Color"), FLinearColor(1.f, 0.8f, 0.2f));
+        M->SetScalarParameterValue(TEXT("Emissive"), 4.f);
+        UE_LOG(LogTemp, Display, TEXT("Licht an"));
    }`, 'AActor', KIS + '#include "Knopf.h"'), pruef: [['aus', 'Beide Lampen reagieren', /(Licht an[\s\S]*){2}/], ['code', 'Du meldest dich mit AddDynamic an', /AddDynamic\s*\(/]] },

  { id: 'c-jaeger', st: 5, t: 'Gegner mit Zuständen', s: 'enum class und einfache KI', teile: () => [T('Jaeger', [0, 3, -40], [4, 5, 2], '#7a2a2a', { form: 'figur', anker: false })], an: { Jaeger: 'AJaeger' }, name: 'Jaeger', bilder: 260, text: `Gute Gegner haben **Zustände**: warten, jagen, angreifen. Mit \`enum class\` gibst du ihnen Namen.

**Aufgabe:** Ergänze die Zustände:
- Abstand unter 1200 cm: \`Jagen\`. Der Jäger läuft mit \`AddMovementInput\` auf dich zu.
- Abstand unter 150 cm: \`Angriff\`. Er bleibt stehen.
- Sonst: \`Warten\`.

Bei jedem Wechsel schreibt \`Wechsle\` den Zustand schon ins Log.`, tipp: 'Prüfe zuerst den kleinsten Abstand. Die Richtung ist `(Ziel - Ich).GetSafeNormal2D()`.', code: `#include "CoreMinimal.h"
#include "GameFramework/Character.h"
#include "Kismet/GameplayStatics.h"

UENUM()
enum class EZustand : uint8
{
    Warten,
    Jagen,
    Angriff
};

UCLASS()
class AJaeger : public ACharacter
{
    GENERATED_BODY()

public:
    AJaeger()
    {
        PrimaryActorTick.bCanEverTick = true;
    }

    EZustand Zustand = EZustand::Warten;

    void Wechsle(EZustand Neu)
    {
        if (Neu != Zustand)
        {
            Zustand = Neu;
            UE_LOG(LogTemp, Display, TEXT("Zustand %d"), static_cast<int32>(Neu));
        }
    }

    virtual void Tick(float DeltaTime) override
    {
        Super::Tick(DeltaTime);
        AActor* Beute = UGameplayStatics::GetPlayerCharacter(GetWorld(), 0);
        if (!Beute)
        {
            return;
        }
        const float Abstand = GetDistanceTo(Beute);
+        if (Abstand < 150.f)
+        {
+            Wechsle(EZustand::Angriff);
+        }
+        else if (Abstand < 1200.f)
+        {
+            Wechsle(EZustand::Jagen);
+            AddMovementInput((Beute->GetActorLocation() - GetActorLocation()).GetSafeNormal2D());
+        }
+        else
+        {
+            Wechsle(EZustand::Warten);
+        }
    }
};`, pruef: [['aus', 'Er fängt an zu jagen', /Zustand 1/], ['aus', 'Er kommt an und greift an', /Zustand 2/], ['lauf', 'Er steht vor dir', 'FVector::Dist2D(Akteur(TEXT("Jaeger"))->GetActorLocation(), Held()->GetActorLocation()) < 200.0']] },

  { id: 'c-geschoss', st: 5, t: 'Kanone', s: 'Projektile erschaffen', teile: () => [T('Kanone', [0, 5, -8], [2, 2, 5], '#30343a', { mat: 'Metal' }), T('Mauer', [0, 6, -50], [20, 12, 2], '#b0482f', { mat: 'Brick' })], an: { Kanone: 'AKanone' }, name: 'Kanone', bilder: 200, mehr: [['Geschoss', A('Geschoss', `    AGeschoss()
    {
        Mesh = CreateDefaultSubobject<UStaticMeshComponent>(TEXT("Mesh"));
        RootComponent = Mesh;
        static ConstructorHelpers::FObjectFinder<UStaticMesh> Kugel(TEXT("/Engine/BasicShapes/Sphere"));
        Mesh->SetStaticMesh(Kugel.Object);
        Mesh->SetWorldScale3D(FVector(0.4f));
        Flug = CreateDefaultSubobject<UProjectileMovementComponent>(TEXT("Flug"));
        Flug->InitialSpeed = 2000.f;
        Flug->MaxSpeed = 2000.f;
        Flug->ProjectileGravityScale = 0.f;
        InitialLifeSpan = 3.f;
    }

    UPROPERTY(VisibleAnywhere) UStaticMeshComponent* Mesh;
    UPROPERTY(VisibleAnywhere) UProjectileMovementComponent* Flug;

    virtual void NotifyHit(UPrimitiveComponent* MyComp, AActor* Other, UPrimitiveComponent* OtherComp, bool bSelfMoved, FVector HitLocation, FVector HitNormal, FVector NormalImpulse, const FHitResult& Hit) override
    {
        UE_LOG(LogTemp, Display, TEXT("Einschlag bei %s"), *Other->GetActorNameOrLabel());
        Destroy();
    }`, 'AActor', '#include "GameFramework/ProjectileMovementComponent.h"\n#include "UObject/ConstructorHelpers.h"')]], text: `Die Klasse \`AGeschoss\` fliegt von allein geradeaus und meldet den Einschlag. Du musst sie nur erschaffen.

\`\`\`cpp
GetWorld()->SpawnActor<AGeschoss>(AGeschoss::StaticClass(), Ort, Drehung);
\`\`\`

**Aufgabe:** Die Kanone schießt jede Sekunde ein Geschoss. Es startet 120 cm **vor** der Kanone und fliegt in ihre Richtung.`, tipp: 'Vor der Kanone heißt `GetActorLocation() + GetActorForwardVector() * 120.f`. Dazu ein Timer mit `true` am Ende.', code: A('Kanone', `
    FTimerHandle Uhr;

    virtual void BeginPlay() override
    {
        Super::BeginPlay();
+        GetWorldTimerManager().SetTimer(Uhr, this, &AKanone::Feuer, 1.f, true);
    }

    void Feuer()
    {
+        const FVector Ort = GetActorLocation() + GetActorForwardVector() * 120.f;
+        GetWorld()->SpawnActor<AGeschoss>(AGeschoss::StaticClass(), Ort, GetActorRotation());
    }`, 'AActor', '#include "Geschoss.h"'), pruef: [['aus', 'Mindestens zwei Einschläge in der Mauer', /(Einschlag bei Mauer[\s\S]*){2}/]] },

  { id: 'c-wald', st: 5, t: 'Wald aus 500 Bäumen', s: 'Instanzen sparen Rechenzeit', teile: () => [T('Wald', [0, 1, -60], [1, 1, 1], '#3f7a34', { klasse: 'AWald' })], name: 'Wald', boden: 'gras', text: `500 einzelne Actors wären langsam. Ein \`UInstancedStaticMeshComponent\` zeichnet dieselbe Form viele Male in einem Rutsch. Jede Kopie hat nur Ort, Drehung und Größe, zusammen ein \`FTransform\`.

**Aufgabe:** Füge 500 Bäume an zufälligen Orten hinzu: X und Y zwischen -1200 und 1200, Z ist 100. Die Orte gelten vom Actor aus.`, tipp: '`Baeume->AddInstance(FTransform(FVector(FMath::FRandRange(-1200.f, 1200.f), ..., 100.f)));`', code: A('Wald', `    AWald()
    {
        Baeume = CreateDefaultSubobject<UInstancedStaticMeshComponent>(TEXT("Baeume"));
        Baeume->SetupAttachment(RootComponent);
        static ConstructorHelpers::FObjectFinder<UStaticMesh> Netz(TEXT("/Engine/BasicShapes/Cone"));
        Baeume->SetStaticMesh(Netz.Object);
    }

    UPROPERTY(VisibleAnywhere)
    UInstancedStaticMeshComponent* Baeume;

    virtual void BeginPlay() override
    {
        Super::BeginPlay();
        Baeume->SetWorldScale3D(FVector(1.f));
+        for (int32 i = 0; i < 500; i++)
+        {
+            const FVector Ort(FMath::FRandRange(-1200.f, 1200.f), FMath::FRandRange(-1200.f, 1200.f), 100.f);
+            Baeume->AddInstance(FTransform(FRotator::ZeroRotator, Ort, FVector(1.f, 1.f, 2.5f)));
+        }
+        UMaterialInstanceDynamic* M = Baeume->CreateAndSetMaterialInstanceDynamic(0);
+        M->SetVectorParameterValue(TEXT("Color"), FLinearColor(0.1f, 0.35f, 0.08f));
    }`, 'AActor', '#include "Components/InstancedStaticMeshComponent.h"\n#include "UObject/ConstructorHelpers.h"'), pruef: [['lauf', 'Es gibt 500 Bäume', 'Akteur(TEXT("Wald"))->FindComponentByClass<UInstancedStaticMeshComponent>()->GetInstanceCount() == 500'], ['code', 'Du benutzt Zufall', /RandRange|FRand/]] },
];
