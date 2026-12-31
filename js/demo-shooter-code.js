// C++-Klassen der Vorlage „Sperrzone“. Geschrieben wie in Unreal: Actor, Character, GameMode und HUD.
import { neueId } from './welt2.js';

const C = (name, code) => ({ id: neueId('c'), name, code });

/** Mitte eines Modells als FVector: vorn, rechts, oben in cm */
const mitte = c => 'FVector(' + [-c[2], c[0], c[1]].map(v => (Math.round(v * 250) / 10 || 0).toFixed(1) + 'f').join(', ') + ')';
const NAMEN = ['Gewehr', 'Visier', 'Visierglas', 'Magazin', 'HandRechts', 'HandLinks', 'WaechterKopf', 'WaechterRumpf', 'WaechterBecken', 'WaechterOberschenkel', 'WaechterUnterschenkel', 'WaechterFuss', 'WaechterOberarm', 'WaechterUnterarm'];

const BAUPLAN = W => String.raw`#pragma once

#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "Components/StaticMeshComponent.h"

/**
 * Ein Modell dreht sich um seine eigene Mitte. Hier steht, wie weit diese Mitte
 * vom Gelenk entfernt ist: nach vorn, nach rechts und nach oben, in Zentimetern.
 */
namespace Bauplan
{
${NAMEN.map(n => `    const FVector ${n} = ${mitte(W.fertig['SM_' + n].c)};`).join('\n')}

    /** Hängt ein Modell als Bauteil an. Es stößt nirgends an, man sieht es nur. */
    inline UStaticMeshComponent* Anbauen(AActor* Wer, const TCHAR* Teil, const TCHAR* Modell, const FVector& Mitte, USceneComponent* An)
    {
        UStaticMeshComponent* Neu = Wer->CreateDefaultSubobject<UStaticMeshComponent>(Teil);
        Neu->SetupAttachment(An);
        Neu->SetStaticMesh(LoadObject<UStaticMesh>(nullptr, *FString::Printf(TEXT("/Game/Models/SM_%s"), Modell)));
        Neu->SetRelativeLocation(Mitte);
        Neu->SetCollisionEnabled(ECollisionEnabled::NoCollision);
        return Neu;
    }
}
`;

const LEUCHTSPUR = String.raw`#pragma once

#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "Components/StaticMeshComponent.h"
#include "Leuchtspur.generated.h"

/** Der helle Strich hinter einer Kugel. Fliegt vom Lauf bis zum Einschlag und verschwindet dort. */
UCLASS()
class ALeuchtspur : public AActor
{
    GENERATED_BODY()

public:
    UPROPERTY() UStaticMeshComponent* Strich;

    ALeuchtspur()
    {
        PrimaryActorTick.bCanEverTick = true;
        Strich = CreateDefaultSubobject<UStaticMeshComponent>(TEXT("Strich"));
        RootComponent = Strich;
        Strich->SetStaticMesh(LoadObject<UStaticMesh>(nullptr, TEXT("/Engine/BasicShapes/Cylinder")));
        Strich->SetCollisionEnabled(ECollisionEnabled::NoCollision);
        Strich->SetCastShadow(false);
    }

    void Fliege(const FVector& Start, const FVector& Ende)
    {
        Von = Start;
        Weg = FVector::Dist(Start, Ende);
        Richtung = (Ende - Start).GetSafeNormal();
        SetActorRotation(FRotationMatrix::MakeFromZ(Richtung).Rotator());
        if (UMaterialInstanceDynamic* M = Strich->CreateDynamicMaterialInstance(0, LoadObject<UMaterialInterface>(nullptr, TEXT("/Game/Materials/M_Emissive"))))
        {
            M->SetVectorParameterValue(TEXT("Color"), FLinearColor(1.f, 0.72f, 0.38f));
            M->SetScalarParameterValue(TEXT("Emissive"), 4.f);
        }
        Zeige(0.f);
    }

    virtual void Tick(float DeltaTime) override
    {
        Super::Tick(DeltaTime);
        Strecke += Tempo * DeltaTime;
        if (Strecke > Weg + Laenge) Destroy();
        else Zeige(Strecke);
    }

private:
    FVector Von, Richtung;
    float Weg = 0.f, Strecke = 0.f;
    const float Tempo = 26000.f, Laenge = 420.f;

    void Zeige(float S)
    {
        const float A = FMath::Clamp(S - Laenge, 0.f, Weg), B = FMath::Clamp(S, 0.f, Weg);
        SetActorLocation(Von + Richtung * (A + B) * 0.5f);
        SetActorScale3D(FVector(0.014f, 0.014f, FMath::Max(1.f, B - A) / 100.f));
    }
};
`;

const GEWEHR = String.raw`#pragma once

#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "GameFramework/Pawn.h"
#include "Components/SpotLightComponent.h"
#include "Components/DecalComponent.h"
#include "Kismet/GameplayStatics.h"
#include "NiagaraFunctionLibrary.h"
#include "Bauplan.h"
#include "Leuchtspur.h"
#include "Gewehr.generated.h"

/** Ein Sturmgewehr. Der Spieler und die Wächter benutzen dieselbe Klasse. */
UCLASS()
class AGewehr : public AActor
{
    GENERATED_BODY()

public:
    UPROPERTY(EditAnywhere, Category = "Waffe") float Schaden = 27.f;
    UPROPERTY(EditAnywhere, Category = "Waffe") float Stosskraft = 2600.f;
    /** So viele Einschusslöcher bleiben gleichzeitig sichtbar */
    UPROPERTY(EditAnywhere, Category = "Waffe") int32 MaxLoecher = 4;

    UPROPERTY() UStaticMeshComponent* Koerper;
    UPROPERTY() UStaticMeshComponent* Magazin;
    UPROPERTY() UStaticMeshComponent* Visier;
    UPROPERTY() UStaticMeshComponent* Glas;
    UPROPERTY() USceneComponent* Muendung;
    UPROPERTY() USceneComponent* Auswurf;
    UPROPERTY() USpotLightComponent* Lampe;

    AGewehr()
    {
        RootComponent = CreateDefaultSubobject<USceneComponent>(TEXT("Wurzel"));
        Koerper = Bauplan::Anbauen(this, TEXT("Koerper"), TEXT("Gewehr"), Bauplan::Gewehr, RootComponent);
        Visier = Bauplan::Anbauen(this, TEXT("Visier"), TEXT("Visier"), Bauplan::Visier, RootComponent);
        Glas = Bauplan::Anbauen(this, TEXT("Glas"), TEXT("Visierglas"), Bauplan::Visierglas, RootComponent);
        Magazin = Bauplan::Anbauen(this, TEXT("Magazin"), TEXT("Magazin"), MagazinOrt(), RootComponent);

        Muendung = CreateDefaultSubobject<USceneComponent>(TEXT("Muendung"));
        Muendung->SetupAttachment(RootComponent);
        Muendung->SetRelativeLocation(FVector(66.f, 0.f, 2.1f));
        Auswurf = CreateDefaultSubobject<USceneComponent>(TEXT("Auswurf"));
        Auswurf->SetupAttachment(RootComponent);
        Auswurf->SetRelativeLocation(FVector(4.f, 3.f, 3.f));

        Lampe = CreateDefaultSubobject<USpotLightComponent>(TEXT("Lampe"));
        Lampe->SetupAttachment(RootComponent);
        Lampe->SetRelativeLocation(FVector(46.f, 5.f, 2.1f));
        Lampe->SetIntensity(26000.f);
        Lampe->SetLightColor(FLinearColor(0.93f, 0.96f, 1.f));
        Lampe->AttenuationRadius = 3200.f;
        Lampe->SetInnerConeAngle(6.f);
        Lampe->SetOuterConeAngle(21.f);
        Lampe->SetVisibility(false);
    }

    static FVector MagazinOrt() { return FVector(7.2f, 0.f, -5.4f) + Bauplan::Magazin; }

    /** Ein Schuss: prüft mit einem Strahl, was getroffen wird, und zeigt Feuer, Leuchtspur und Einschlag. */
    FHitResult Schiesse(const FVector& Von, const FVector& Richtung, APawn* Schuetze, float Laut, float Tonhoehe, float Feuergroesse = 1.f)
    {
        const FVector Ende = Von + Richtung * 14000.f;
        FCollisionQueryParams Regeln;
        Regeln.AddIgnoredActor(this);
        Regeln.AddIgnoredActor(Schuetze);

        FHitResult Treffer;
        const bool bTreffer = GetWorld()->LineTraceSingleByChannel(Treffer, Von, Ende, ECC_Pawn, Regeln);

        const FVector Lauf = Muendung->GetComponentLocation();
        UNiagaraComponent* Feuer = UNiagaraFunctionLibrary::SpawnSystemAttached(LoadObject<UNiagaraSystem>(nullptr, TEXT("/Game/FX/NS_MuzzleFlash")), Muendung, NAME_None, FVector::ZeroVector, FRotator::ZeroRotator, EAttachLocation::SnapToTarget, true);
        if (Feuer) Feuer->SetVariableFloat(TEXT("User.Scale"), Feuergroesse);
        UGameplayStatics::PlaySoundAtLocation(this, LoadObject<USoundBase>(nullptr, TEXT("/Game/Sounds/S_Rifle")), Lauf, Laut, Tonhoehe * FMath::FRandRange(0.97f, 1.03f));
        if (ALeuchtspur* Spur = GetWorld()->SpawnActor<ALeuchtspur>(Lauf, FRotator::ZeroRotator)) Spur->Fliege(Lauf, bTreffer ? Treffer.ImpactPoint : Ende);

        if (bTreffer) Einschlag(Treffer, Richtung, Schuetze);
        return Treffer;
    }

    /** Die leere Hülse fliegt rechts heraus */
    void WirfHuelse()
    {
        UNiagaraFunctionLibrary::SpawnSystemAtLocation(this, LoadObject<UNiagaraSystem>(nullptr, TEXT("/Game/FX/NS_ShellEject")), Auswurf->GetComponentLocation(), Auswurf->GetComponentRotation(), FVector(0.55f));
    }

    virtual void EndPlay(const EEndPlayReason::Type Grund) override
    {
        Loecher.Empty();
        Super::EndPlay(Grund);
    }

private:
    UPROPERTY() TArray<UDecalComponent*> Loecher;

    void Einschlag(const FHitResult& Treffer, const FVector& Richtung, APawn* Schuetze)
    {
        AActor* Ding = Treffer.GetActor();
        UPrimitiveComponent* Teil = Treffer.GetComponent();
        const bool bLebt = Ding && Ding->IsA(APawn::StaticClass());
        const bool bMetall = Ding && Ding->ActorHasTag(TEXT("Metall"));
        const bool bHolz = Ding && Ding->ActorHasTag(TEXT("Holz"));
        const bool bLose = Teil && Teil->IsSimulatingPhysics();

        // Der Effekt sprüht von der Wand weg, also zeigt sein Oben in Richtung der Normalen
        const TCHAR* Effekt = bMetall || bLebt ? TEXT("/Game/FX/NS_MetalImpact") : bHolz ? TEXT("/Game/FX/NS_WoodImpact") : TEXT("/Game/FX/NS_Impact");
        UNiagaraFunctionLibrary::SpawnSystemAtLocation(this, LoadObject<UNiagaraSystem>(nullptr, Effekt), Treffer.ImpactPoint, FRotationMatrix::MakeFromZ(Treffer.ImpactNormal).Rotator());
        const TCHAR* Ton = bMetall || bLebt ? (FMath::RandBool() ? TEXT("/Game/Sounds/S_Ricochet") : TEXT("/Game/Sounds/S_Metal")) : TEXT("/Game/Sounds/S_Impact");
        UGameplayStatics::PlaySoundAtLocation(this, LoadObject<USoundBase>(nullptr, Ton), Treffer.ImpactPoint, 0.5f, FMath::FRandRange(0.9f, 1.15f));

        // Ein Loch bleibt nur auf Dingen, die sich nicht bewegen
        if (Ding && !bLebt && !bLose && !Ding->ActorHasTag(TEXT("Beweglich")))
        {
            const TCHAR* Bild = bMetall ? TEXT("/Game/Materials/M_BulletHoleMetal") : TEXT("/Game/Materials/M_BulletHole");
            const float Groesse = bMetall ? 4.5f : 6.5f;
            Loecher.Add(UGameplayStatics::SpawnDecalAtLocation(this, LoadObject<UMaterialInterface>(nullptr, Bild), FVector(4.f, Groesse, Groesse), Treffer.ImpactPoint, (-Treffer.ImpactNormal).Rotation()));
            if (Loecher.Num() > MaxLoecher)
            {
                Loecher[0]->DestroyComponent();
                Loecher.RemoveAt(0);
            }
        }

        if (bLose) Teil->AddImpulseAtLocation(Richtung * Stosskraft, Treffer.ImpactPoint);
        if (Ding) UGameplayStatics::ApplyPointDamage(Ding, Schaden, Richtung, Treffer, Schuetze ? Schuetze->GetController() : nullptr, this, nullptr);
    }
};
`;

const EXPLOSION = String.raw`#pragma once

#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "EngineUtils.h"
#include "Kismet/GameplayStatics.h"
#include "NiagaraFunctionLibrary.h"

/** Feuerball, Knall, Druckwelle, Brandfleck und Schaden an einem Ort. Granaten und rote Fässer benutzen sie. */
inline void Explosion(AActor* Wer, const FVector& Ort, float Schaden, float Radius, AController* Schuld)
{
    UWorld* Welt = Wer->GetWorld();
    UNiagaraFunctionLibrary::SpawnSystemAtLocation(Wer, LoadObject<UNiagaraSystem>(nullptr, TEXT("/Game/FX/NS_Explosion")), Ort, FRotator::ZeroRotator, FVector(Radius / 620.f));
    UGameplayStatics::PlaySoundAtLocation(Wer, LoadObject<USoundBase>(nullptr, TEXT("/Game/Sounds/S_Explosion")), Ort, 1.f, FMath::FRandRange(0.88f, 1.06f));
    UGameplayStatics::PlayWorldCameraShake(Wer, UCameraShakeBase::StaticClass(), Ort, Radius, Radius * 4.f);

    // Brandfleck auf dem Boden darunter
    FHitResult Boden;
    FCollisionQueryParams Regeln;
    Regeln.AddIgnoredActor(Wer);
    if (Welt->LineTraceSingleByChannel(Boden, Ort + FVector(0.f, 0.f, 40.f), Ort - FVector(0.f, 0.f, 160.f), ECC_WorldStatic, Regeln))
        UGameplayStatics::SpawnDecalAtLocation(Wer, LoadObject<UMaterialInterface>(nullptr, TEXT("/Game/Materials/M_Scorch")), FVector(8.f, 130.f, 130.f), Boden.ImpactPoint, FRotator(-90.f, FMath::FRandRange(0.f, 360.f), 0.f), 30.f);

    // Druckwelle: Alles, was lose herumliegt, fliegt weg
    TArray<FOverlapResult> Nah;
    Welt->OverlapMultiByObjectType(Nah, Ort, FQuat::Identity, FCollisionObjectQueryParams(ECC_PhysicsBody), FCollisionShape::MakeSphere(Radius));
    for (const FOverlapResult& Fund : Nah)
        if (UPrimitiveComponent* Teil = Fund.GetComponent())
            if (Teil->IsSimulatingPhysics() && Fund.GetActor() != Wer)
                Teil->AddRadialImpulse(Ort - FVector(0.f, 0.f, 60.f), Radius, 900.f, ERadialImpulseFalloff::RIF_Linear, true);

    TArray<AActor*> Ohne;
    Ohne.Add(Wer);
    UGameplayStatics::ApplyRadialDamage(Wer, Schaden, Ort, Radius, nullptr, Ohne, Wer, Schuld);
}
`;

const GRANATE = String.raw`#pragma once

#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "Components/StaticMeshComponent.h"
#include "TimerManager.h"
#include "Explosion.h"
#include "Granate.generated.h"

/** Fliegt, rollt und explodiert nach ein paar Sekunden */
UCLASS()
class AGranate : public AActor
{
    GENERATED_BODY()

public:
    UPROPERTY(EditAnywhere, Category = "Granate") float Zuender = 2.4f;
    UPROPERTY(EditAnywhere, Category = "Granate") float Schaden = 190.f;
    UPROPERTY(EditAnywhere, Category = "Granate") float Radius = 640.f;
    UPROPERTY() UStaticMeshComponent* Koerper;

    AGranate()
    {
        Koerper = CreateDefaultSubobject<UStaticMeshComponent>(TEXT("Koerper"));
        RootComponent = Koerper;
        Koerper->SetStaticMesh(LoadObject<UStaticMesh>(nullptr, TEXT("/Engine/BasicShapes/Sphere")));
        Koerper->SetMaterial(0, LoadObject<UMaterialInterface>(nullptr, TEXT("/Game/Materials/M_Metal")));
        Koerper->SetRelativeScale3D(FVector(0.09f));
        Koerper->SetSimulatePhysics(true);
    }

    void Wirf(const FVector& Schwung, AController* Von)
    {
        Werfer = Von;
        Koerper->SetPhysicsLinearVelocity(Schwung);
        FTimerHandle Uhr;
        GetWorldTimerManager().SetTimer(Uhr, this, &AGranate::Zuenden, Zuender, false);
    }

private:
    UPROPERTY() AController* Werfer = nullptr;

    void Zuenden()
    {
        Explosion(this, GetActorLocation() + FVector(0.f, 0.f, 20.f), Schaden, Radius, Werfer);
        Destroy();
    }
};
`;

const FASS = String.raw`#pragma once

#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "TimerManager.h"
#include "Explosion.h"
#include "Explosivfass.generated.h"

/** Rotes Fass: Nach zwei Treffern brennt es kurz und fliegt dann in die Luft */
UCLASS()
class AExplosivfass : public AActor
{
    GENERATED_BODY()

public:
    UPROPERTY(EditAnywhere, Category = "Fass") float Haltbar = 40.f;
    UPROPERTY(EditAnywhere, Category = "Fass") float Schaden = 170.f;
    UPROPERTY(EditAnywhere, Category = "Fass") float Radius = 700.f;

    virtual float TakeDamage(float Menge, FDamageEvent const& Ereignis, AController* Von, AActor* Ursache) override
    {
        Haltbar -= Menge;
        if (Haltbar <= 0.f && !bBrennt)
        {
            bBrennt = true;
            Schuld = Von;
            UNiagaraFunctionLibrary::SpawnSystemAtLocation(this, LoadObject<UNiagaraSystem>(nullptr, TEXT("/Game/FX/NS_Sparks")), GetActorLocation() + FVector(0.f, 0.f, 48.f));
            // Kurz warten: So zünden mehrere Fässer nacheinander wie eine Kette
            GetWorldTimerManager().SetTimer(Uhr, this, &AExplosivfass::Knall, FMath::FRandRange(0.12f, 0.45f), false);
        }
        return Menge;
    }

private:
    bool bBrennt = false;
    UPROPERTY() AController* Schuld = nullptr;
    FTimerHandle Uhr;

    void Knall()
    {
        const FVector Ort = GetActorLocation();
        SetActorEnableCollision(false);
        SetActorHiddenInGame(true);
        Explosion(this, Ort, Schaden, Radius, Schuld);
        UNiagaraFunctionLibrary::SpawnSystemAtLocation(this, LoadObject<UNiagaraSystem>(nullptr, TEXT("/Game/FX/NS_Smoke")), Ort - FVector(0.f, 0.f, 40.f));
        Destroy();
    }
};
`;

const KLEINES = String.raw`#pragma once

#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "Components/SpotLightComponent.h"
#include "Components/PointLightComponent.h"
#include "Components/AudioComponent.h"
#include "Kismet/GameplayStatics.h"
#include "NiagaraFunctionLibrary.h"
#include "Umgebung.generated.h"

/** Eine Lampe mit Wackelkontakt. Die Klasse sitzt auf einem Teil, an dem ein Scheinwerfer hängt. */
UCLASS()
class AFlackerlicht : public AActor
{
    GENERATED_BODY()

public:
    /** So viele Sekunden bleibt sie ungefähr ruhig */
    UPROPERTY(EditAnywhere, Category = "Licht") float Ruhe = 3.f;

    AFlackerlicht() { PrimaryActorTick.bCanEverTick = true; }

    virtual void BeginPlay() override
    {
        Super::BeginPlay();
        Licht = FindComponentByClass<USpotLightComponent>();
        if (Licht) Voll = Licht->Intensity;
        Pause = FMath::FRandRange(0.3f, Ruhe);
    }

    virtual void Tick(float DeltaTime) override
    {
        Super::Tick(DeltaTime);
        if (!Licht) return;
        Pause -= DeltaTime;
        if (Pause > 0.f) return;
        // Ein paar kurze Aussetzer, dann wieder Ruhe
        if (Zuckt <= 0) Zuckt = FMath::RandRange(4, 11);
        Zuckt--;
        Licht->SetIntensity(Zuckt == 0 ? Voll : Voll * (Zuckt % 2 ? FMath::FRandRange(0.f, 0.3f) : FMath::FRandRange(0.6f, 1.1f)));
        Pause = Zuckt == 0 ? FMath::FRandRange(Ruhe * 0.4f, Ruhe * 1.6f) : FMath::FRandRange(0.02f, 0.11f);
    }

private:
    UPROPERTY() USpotLightComponent* Licht = nullptr;
    float Voll = 0.f, Pause = 1.f;
    int32 Zuckt = 0;
};

/** Eine Hälfte vom Schiebetor im Norden */
UCLASS()
class ATorfluegel : public AActor
{
    GENERATED_BODY()

public:
    /** 1 fährt nach links, -1 nach rechts */
    UPROPERTY(EditAnywhere, Category = "Tor") float Richtung = 1.f;
    UPROPERTY(EditAnywhere, Category = "Tor") float Weit = 380.f;

    ATorfluegel() { PrimaryActorTick.bCanEverTick = true; }

    void Oeffne()
    {
        if (bAuf) return;
        bAuf = true;
        Zu = GetActorLocation();
        UGameplayStatics::PlaySoundAtLocation(this, LoadObject<USoundBase>(nullptr, TEXT("/Game/Sounds/S_Chain")), Zu, 1.f, 0.8f);
        UGameplayStatics::PlaySoundAtLocation(this, LoadObject<USoundBase>(nullptr, TEXT("/Game/Sounds/S_Servo")), Zu, 1.f, 0.6f);
    }

    virtual void Tick(float DeltaTime) override
    {
        Super::Tick(DeltaTime);
        if (!bAuf || Anteil >= 1.f) return;
        Anteil = FMath::Min(1.f, Anteil + DeltaTime / 3.5f);
        SetActorLocation(Zu - FVector(0.f, Richtung * Weit * FMath::SmoothStep(0.f, 1.f, Anteil), 0.f));
    }

private:
    bool bAuf = false;
    float Anteil = 0.f;
    FVector Zu;
};

/** Steht im Lager herum und stört den Funk, bis jemand ihn abschaltet */
UCLASS()
class AStoersender : public AActor
{
    GENERATED_BODY()

public:
    UPROPERTY() UPointLightComponent* Licht;
    bool bAn = true;

    AStoersender()
    {
        RootComponent = CreateDefaultSubobject<USceneComponent>(TEXT("Wurzel"));
        Licht = CreateDefaultSubobject<UPointLightComponent>(TEXT("Licht"));
        Licht->SetupAttachment(RootComponent);
        Licht->SetIntensity(5200.f);
        Licht->SetLightColor(FLinearColor(1.f, 0.32f, 0.12f));
        Licht->AttenuationRadius = 700.f;
        Licht->SetCastShadows(false);
    }

    virtual void BeginPlay() override
    {
        Super::BeginPlay();
        Licht->SetWorldLocation(GetActorLocation() + GetActorForwardVector() * 95.f + FVector(0.f, 0.f, 10.f));
        Summen = UGameplayStatics::SpawnSoundAtLocation(this, LoadObject<USoundBase>(nullptr, TEXT("/Game/Sounds/S_Hum")), GetActorLocation(), FRotator::ZeroRotator, 0.7f, 1.2f);
    }

    void Abschalten()
    {
        if (!bAn) return;
        bAn = false;
        Licht->SetIntensity(1500.f);
        Licht->SetLightColor(FLinearColor(0.2f, 1.f, 0.45f));
        if (Summen) Summen->Stop();
        if (UStaticMeshComponent* Koerper = FindComponentByClass<UStaticMeshComponent>()) Koerper->SetStaticMesh(LoadObject<UStaticMesh>(nullptr, TEXT("/Game/Models/SM_StoersenderAus")));
        UGameplayStatics::PlaySoundAtLocation(this, LoadObject<USoundBase>(nullptr, TEXT("/Game/Sounds/S_Charge")), GetActorLocation(), 0.9f, 0.6f);
        UNiagaraFunctionLibrary::SpawnSystemAtLocation(this, LoadObject<UNiagaraSystem>(nullptr, TEXT("/Game/FX/NS_Sparks")), GetActorLocation() + FVector(0.f, 0.f, 90.f));
    }

private:
    UPROPERTY() UAudioComponent* Summen = nullptr;
};
`;

const SOLDAT = String.raw`#pragma once

#include "CoreMinimal.h"
#include "GameFramework/Character.h"
#include "GameFramework/CharacterMovementComponent.h"
#include "GameFramework/PlayerController.h"
#include "Camera/CameraComponent.h"
#include "Components/InputComponent.h"
#include "Components/PointLightComponent.h"
#include "Engine/DamageEvents.h"
#include "EngineUtils.h"
#include "Gewehr.h"
#include "Granate.h"
#include "Umgebung.h"
#include "Soldat.generated.h"

// Signale: Der GameMode hört zu und erfährt so, was passiert ist
DECLARE_MULTICAST_DELEGATE(FSignal)
DECLARE_MULTICAST_DELEGATE_OneParam(FSenderSignal, AStoersender*)

/** Ein Treffer am Spieler, damit das HUD zeigen kann, woher er kam */
USTRUCT()
struct FTrefferSpur
{
    GENERATED_BODY()
    FVector Von;
    float Zeit = -10.f;
};

/** Der Spieler: Ich-Perspektive mit Gewehr, Zielen, Nachladen, Rennen, Ducken, Lampe und Granaten */
UCLASS()
class ASoldat : public ACharacter
{
    GENERATED_BODY()

public:
    UPROPERTY(EditAnywhere, Category = "Bewegung") float Gehen = 390.f;
    UPROPERTY(EditAnywhere, Category = "Bewegung") float Rennen = 660.f;
    UPROPERTY(EditAnywhere, Category = "Bewegung") float BeimZielen = 235.f;
    UPROPERTY(EditAnywhere, Category = "Kampf") float MaxLeben = 100.f;
    UPROPERTY(EditAnywhere, Category = "Kampf") int32 MagazinGroesse = 30;
    UPROPERTY(EditAnywhere, Category = "Kampf") float SchuesseProMinute = 660.f;
    UPROPERTY(EditAnywhere, Category = "Kampf") float NachladenDauer = 2.1f;
    UPROPERTY(EditAnywhere, Category = "Kampf") int32 Granaten = 3;
    UPROPERTY(EditAnywhere, Category = "Blick") float SichtfeldHuefte = 94.f;
    UPROPERTY(EditAnywhere, Category = "Blick") float SichtfeldZielen = 58.f;

    UPROPERTY() UCameraComponent* Kamera;
    UPROPERTY() UPointLightComponent* Fuelllicht;
    UPROPERTY() UStaticMeshComponent* HandRechts;
    UPROPERTY() UStaticMeshComponent* HandLinks;
    UPROPERTY() AGewehr* Waffe = nullptr;

    // Das liest das HUD
    float Leben = 100.f;
    int32 Patronen = 30, Reserve = 120;
    float Zielt = 0.f, Streuung = 0.f, Nachlade = -1.f;
    float TrefferZeit = -10.f, KopfZeit = -10.f, AbschussZeit = -10.f, WundZeit = -10.f;
    int32 Schuesse = 0, Treffer = 0;
    TArray<FTrefferSpur> Wunden;
    FString Hinweis;
    bool bTot = false;

    ASoldat()
    {
        PrimaryActorTick.bCanEverTick = true;
        GetMesh()->SetVisibility(false);

        Kamera = CreateDefaultSubobject<UCameraComponent>(TEXT("Kamera"));
        Kamera->SetupAttachment(GetCapsuleComponent());
        Kamera->SetRelativeLocation(FVector(0.f, 0.f, 68.f));
        Kamera->bUsePawnControlRotation = true;

        // Schwaches Licht nur für Waffe und Hände, damit sie im Schatten nicht schwarz werden
        Fuelllicht = CreateDefaultSubobject<UPointLightComponent>(TEXT("Fuelllicht"));
        Fuelllicht->SetupAttachment(Kamera);
        Fuelllicht->SetRelativeLocation(FVector(4.f, -22.f, 16.f));
        Fuelllicht->SetIntensity(210.f);
        Fuelllicht->SetLightColor(FLinearColor(0.78f, 0.84f, 1.f));
        Fuelllicht->AttenuationRadius = 150.f;
        Fuelllicht->SetCastShadows(false);

        HandRechts = Bauplan::Anbauen(this, TEXT("HandRechts"), TEXT("HandRechts"), Bauplan::HandRechts, Kamera);
        HandLinks = Bauplan::Anbauen(this, TEXT("HandLinks"), TEXT("HandLinks"), Bauplan::HandLinks, Kamera);
        HandRechts->SetCastShadow(false);
        HandLinks->SetCastShadow(false);

        GetCharacterMovement()->MaxWalkSpeed = Gehen;
        GetCharacterMovement()->JumpZVelocity = 430.f;
        GetCharacterMovement()->NavAgentProps.bCanCrouch = true;
        GetCharacterMovement()->MaxWalkSpeedCrouched = 190.f;
    }

    virtual void BeginPlay() override
    {
        Super::BeginPlay();
        Leben = MaxLeben;
        Patronen = MagazinGroesse;
        Waffe = GetWorld()->SpawnActor<AGewehr>(GetActorLocation(), GetActorRotation());
        Waffe->MaxLoecher = 26;
        Waffe->AttachToComponent(Kamera, FAttachmentTransformRules::SnapToTargetNotIncludingScale);
        for (UStaticMeshComponent* Teil : { Waffe->Koerper, Waffe->Visier, Waffe->Glas, Waffe->Magazin }) Teil->SetCastShadow(false);
        HaltWaffe(0.f);
    }

    virtual void SetupPlayerInputComponent(UInputComponent* Eingabe) override
    {
        Super::SetupPlayerInputComponent(Eingabe);
        Eingabe->BindAxis("MoveForward", this, &ASoldat::Vor);
        Eingabe->BindAxis("MoveRight", this, &ASoldat::Seite);
        Eingabe->BindAxis("Turn", this, &ASoldat::Drehe);
        Eingabe->BindAxis("LookUp", this, &ASoldat::Schaue);
        Eingabe->BindAction("Jump", IE_Pressed, this, &ACharacter::Jump);
        Eingabe->BindAction("Jump", IE_Released, this, &ACharacter::StopJumping);
        Eingabe->BindKey(EKeys::LeftMouseButton, IE_Pressed, this, &ASoldat::FeuerAn); // Feuer
        Eingabe->BindKey(EKeys::LeftMouseButton, IE_Released, this, &ASoldat::FeuerAus);
        Eingabe->BindKey(EKeys::RightMouseButton, IE_Pressed, this, &ASoldat::ZielAn); // Zielen
        Eingabe->BindKey(EKeys::RightMouseButton, IE_Released, this, &ASoldat::ZielAus);
        Eingabe->BindKey(EKeys::R, IE_Pressed, this, &ASoldat::LadeNach); // Nachladen
        Eingabe->BindKey(EKeys::G, IE_Pressed, this, &ASoldat::WirfGranate); // Granate
        Eingabe->BindKey(EKeys::F, IE_Pressed, this, &ASoldat::LampeUmschalten); // Lampe
        Eingabe->BindKey(EKeys::E, IE_Pressed, this, &ASoldat::Benutze); // Benutzen
        Eingabe->BindKey(EKeys::C, IE_Pressed, this, &ASoldat::Ducken); // Ducken
        Eingabe->BindKey(EKeys::LeftShift, IE_Pressed, this, &ASoldat::RennAn); // Rennen
        Eingabe->BindKey(EKeys::LeftShift, IE_Released, this, &ASoldat::RennAus);
    }

    virtual void Tick(float DeltaTime) override
    {
        Super::Tick(DeltaTime);
        const float Jetzt = GetWorld()->GetTimeSeconds();
        if (bTot)
        {
            // Umfallen: Die Kamera sinkt und kippt zur Seite
            Fall = FMath::Min(1.f, Fall + DeltaTime * 1.6f);
            const float S = FMath::SmoothStep(0.f, 1.f, Fall);
            Kamera->SetRelativeLocation(FVector(0.f, 0.f, 68.f - 128.f * S));
            Controller->SetControlRotation(FRotator(FMath::Lerp(TodBlick.Pitch, 8.0, S), TodBlick.Yaw, 62.f * S));
            return;
        }

        const FVector V = GetVelocity();
        const float Tempo = V.Size2D();
        const bool bVorwaerts = FVector::DotProduct(V, GetActorForwardVector()) > 150.f;
        bRennt = bWillRennen && bVorwaerts && !bWillZielen && !bFeuert && Nachlade < 0.f && !bIsCrouched;
        GetCharacterMovement()->MaxWalkSpeed = bRennt ? Rennen : bWillZielen ? BeimZielen : Gehen;

        Zielt = FMath::FInterpTo(Zielt, bWillZielen && Nachlade < 0.f ? 1.f : 0.f, DeltaTime, 13.f);
        Rennt = FMath::FInterpTo(Rennt, bRennt ? 1.f : 0.f, DeltaTime, 9.f);
        Kamera->SetFieldOfView(FMath::Lerp(SichtfeldHuefte + Rennt * 4.f, SichtfeldZielen, FMath::SmoothStep(0.f, 1.f, Zielt)));

        // Streuung: beim Laufen, Springen und bei Dauerfeuer größer, beim Zielen fast null
        Hitze = FMath::Max(0.f, Hitze - DeltaTime * 3.2f);
        const float Ruhig = 0.9f + Tempo / 260.f + (GetCharacterMovement()->IsFalling() ? 3.f : 0.f) + Hitze * 0.55f - (bIsCrouched ? 0.35f : 0.f);
        Streuung = FMath::Lerp(Ruhig, 0.08f + Hitze * 0.05f, Zielt);

        if (bFeuert && !bRennt && Jetzt >= NaechsterSchuss) Schuss(Jetzt);
        if (Nachlade >= 0.f) Nachladen(DeltaTime);

        // Nach fünf Sekunden ohne Treffer erholt man sich, aber nur bis zur Hälfte
        if (Jetzt - WundZeit > 5.f && Leben < MaxLeben * 0.5f) Leben = FMath::Min(MaxLeben * 0.5f, Leben + 9.f * DeltaTime);

        SchrittTon(DeltaTime, Tempo);
        SucheInDerNaehe();
        HaltWaffe(DeltaTime);
        // Rückstoß geht langsam von allein zurück
        const float Zurueck = FMath::Min(Hochgezogen, DeltaTime * 7.f);
        Hochgezogen -= Zurueck;
        AddControllerPitchInput(Zurueck * 0.55f);
    }

    virtual void Landed(const FHitResult& Boden) override
    {
        Super::Landed(Boden);
        Aufprall = 1.f;
        UGameplayStatics::PlaySoundAtLocation(this, LoadObject<USoundBase>(nullptr, TEXT("/Game/Sounds/S_Land")), GetActorLocation(), 0.5f);
    }

    virtual float TakeDamage(float Menge, FDamageEvent const& Ereignis, AController* Von, AActor* Ursache) override
    {
        if (bTot) return 0.f;
        Leben -= Menge;
        WundZeit = GetWorld()->GetTimeSeconds();
        FTrefferSpur Spur;
        Spur.Von = Von && Von->GetPawn() ? Von->GetPawn()->GetActorLocation() : Ursache ? Ursache->GetActorLocation() : GetActorLocation();
        Spur.Zeit = WundZeit;
        Wunden.Add(Spur);
        if (Wunden.Num() > 4) Wunden.RemoveAt(0);
        Schwank += FRotator(FMath::FRandRange(-1.6f, 0.6f), FMath::FRandRange(-1.2f, 1.2f), FMath::FRandRange(-2.f, 2.f));
        UGameplayStatics::PlaySound2D(this, LoadObject<USoundBase>(nullptr, TEXT("/Game/Sounds/S_Hit")), 0.6f, FMath::FRandRange(0.7f, 0.85f));
        if (Leben <= 0.f)
        {
            Leben = 0.f;
            bTot = true;
            bFeuert = false;
            TodBlick = GetControlRotation();
            DisableInput(Cast<APlayerController>(GetController()));
            for (UStaticMeshComponent* Teil : { HandRechts, HandLinks }) Teil->SetVisibility(false);
            Waffe->DetachFromActor(FDetachmentTransformRules::KeepWorldTransform);
            Waffe->SetActorLocation(GetActorLocation() - FVector(0.f, 0.f, 78.f) + GetActorForwardVector() * 60.f);
            Waffe->SetActorRotation(FRotator(0.f, GetActorRotation().Yaw + 40.f, 90.f));
            BeimTod.Broadcast();
        }
        return Menge;
    }

    /** Aus einer Kiste. Gibt false zurück, wenn man gerade nichts davon braucht. */
    bool Nimm(int32 Art)
    {
        if (bTot) return false;
        if (Art == 0)
        {
            if (Reserve >= 210) return false;
            Reserve = FMath::Min(210, Reserve + 90);
            Granaten = FMath::Min(4, Granaten + 1);
            UGameplayStatics::PlaySound2D(this, LoadObject<USoundBase>(nullptr, TEXT("/Game/Sounds/S_Reload")), 0.6f, 1.3f);
        }
        else
        {
            if (Leben >= MaxLeben) return false;
            Leben = FMath::Min(MaxLeben, Leben + 60.f);
            UGameplayStatics::PlaySound2D(this, LoadObject<USoundBase>(nullptr, TEXT("/Game/Sounds/S_Heal")), 0.6f);
        }
        return true;
    }

    /** Ein Wächter meldet: Du hast mich getroffen */
    void Melde(bool bKopf, bool bZerstoert)
    {
        const float Jetzt = GetWorld()->GetTimeSeconds();
        TrefferZeit = Jetzt;
        if (bKopf) KopfZeit = Jetzt;
        if (bZerstoert) AbschussZeit = Jetzt;
        UGameplayStatics::PlaySound2D(this, LoadObject<USoundBase>(nullptr, TEXT("/Game/Sounds/S_Click")), bZerstoert ? 0.8f : 0.45f, bKopf ? 1.7f : 1.25f);
    }

    FSignal BeimTod, BeimSchuss;
    FSenderSignal BeimAbschalten;

private:
    bool bFeuert = false, bWillZielen = false, bWillRennen = false, bRennt = false, bGetauscht = false, bLinks = false;
    float NaechsterSchuss = 0.f, Hitze = 0.f, Rueckstoss = 0.f, Rennt = 0.f, Gang = 0.f, Weg = 0.f, Wand = 0.f, Aufprall = 0.f, Fall = 0.f, Hochgezogen = 0.f;
    FRotator Traege, Schwank, TodBlick;
    UPROPERTY() AStoersender* Nah = nullptr;

    void Vor(float Wert) { if (Wert != 0.f) AddMovementInput(FRotator(0.f, GetControlRotation().Yaw, 0.f).Vector(), Wert); }
    void Seite(float Wert) { if (Wert != 0.f) AddMovementInput(FRotationMatrix(FRotator(0.f, GetControlRotation().Yaw, 0.f)).GetUnitAxis(EAxis::Y), Wert); }
    // Beim Zielen dreht man langsamer. Die Waffe hängt der Maus ein kleines Stück hinterher.
    void Drehe(float Wert) { const float X = Wert * FMath::Lerp(1.f, 0.5f, Zielt); AddControllerYawInput(X); Traege.Yaw = FMath::Clamp(Traege.Yaw - X * 0.35f, -5.0, 5.0); }
    void Schaue(float Wert) { const float X = Wert * FMath::Lerp(1.f, 0.5f, Zielt); AddControllerPitchInput(X); Traege.Pitch = FMath::Clamp(Traege.Pitch + X * 0.35f, -4.0, 4.0); }
    void FeuerAn() { bFeuert = true; if (Patronen == 0 && Nachlade < 0.f) { Klick(); LadeNach(); } }
    void FeuerAus() { bFeuert = false; }
    void ZielAn() { bWillZielen = true; }
    void ZielAus() { bWillZielen = false; }
    void RennAn() { bWillRennen = true; if (bIsCrouched) UnCrouch(); }
    void RennAus() { bWillRennen = false; }
    void Ducken() { if (bIsCrouched) UnCrouch(); else Crouch(); }
    void Klick() { UGameplayStatics::PlaySound2D(this, LoadObject<USoundBase>(nullptr, TEXT("/Game/Sounds/S_DryFire")), 0.7f); }
    void LampeUmschalten() { Waffe->Lampe->SetVisibility(!Waffe->Lampe->IsVisible()); UGameplayStatics::PlaySound2D(this, LoadObject<USoundBase>(nullptr, TEXT("/Game/Sounds/S_Click")), 0.6f); }
    void Benutze() { if (Nah) { AStoersender* S = Nah; Nah = nullptr; S->Abschalten(); BeimAbschalten.Broadcast(S); } }

    void Schuss(float Jetzt)
    {
        if (Nachlade >= 0.f) return;
        if (Patronen <= 0) { LadeNach(); return; }
        Patronen--;
        Schuesse++;
        NaechsterSchuss = Jetzt + 60.f / SchuesseProMinute;

        const FVector Blick = FMath::VRandCone(GetControlRotation().Vector(), FMath::DegreesToRadians(Streuung));
        const FVector Auge = Kamera->GetComponentLocation();
        // Beim Zielen ist das Mündungsfeuer kleiner, sonst sieht man das Ziel nicht mehr
        const FHitResult Fund = Waffe->Schiesse(Auge, Blick, this, 0.9f, 1.f, FMath::Lerp(0.85f, 0.42f, Zielt));
        if (Fund.GetActor() && Fund.GetActor()->IsA(APawn::StaticClass())) Treffer++;
        Waffe->WirfHuelse();

        // Rückstoß: Der Blick springt hoch, die Waffe schlägt nach hinten
        const float Kraft = FMath::Lerp(1.f, 0.72f, Zielt) * (bIsCrouched ? 0.75f : 1.f);
        const float Hoch = FMath::FRandRange(0.28f, 0.42f) * Kraft;
        AddControllerPitchInput(-Hoch);
        AddControllerYawInput(FMath::FRandRange(-0.2f, 0.16f) * Kraft);
        Hochgezogen = FMath::Min(3.f, Hochgezogen + Hoch);
        Hitze = FMath::Min(6.f, Hitze + 1.f);
        Rueckstoss = FMath::Min(1.6f, Rueckstoss + 1.f);
        BeimSchuss.Broadcast();
        if (Patronen == 0) UGameplayStatics::PlaySound2D(this, LoadObject<USoundBase>(nullptr, TEXT("/Game/Sounds/S_DryFire")), 0.35f, 1.4f);
    }

    void LadeNach()
    {
        if (Nachlade >= 0.f || Patronen >= MagazinGroesse || Reserve <= 0) return;
        Nachlade = 0.f;
        bGetauscht = false;
        UGameplayStatics::PlaySound2D(this, LoadObject<USoundBase>(nullptr, TEXT("/Game/Sounds/S_Reload")), 0.8f);
    }

    void Nachladen(float DeltaTime)
    {
        Nachlade += DeltaTime / NachladenDauer;
        if (Nachlade > 0.7f && !bGetauscht)
        {
            bGetauscht = true;
            const int32 Neu = FMath::Min(MagazinGroesse - Patronen, Reserve);
            Patronen += Neu;
            Reserve -= Neu;
        }
        if (Nachlade >= 1.f) Nachlade = -1.f;
    }

    void WirfGranate()
    {
        if (Granaten <= 0 || Nachlade >= 0.f) return;
        Granaten--;
        const FRotator Blick = GetControlRotation();
        const FVector Ort = Kamera->GetComponentLocation() + Blick.Vector() * 55.f;
        if (AGranate* G = GetWorld()->SpawnActor<AGranate>(Ort, Blick)) G->Wirf(FRotator(Blick.Pitch + 9.f, Blick.Yaw, 0.f).Vector() * 1750.f + GetVelocity() * 0.5f, GetController());
        Rueckstoss = 1.2f;
        UGameplayStatics::PlaySound2D(this, LoadObject<USoundBase>(nullptr, TEXT("/Game/Sounds/S_Whoosh")), 0.7f);
    }

    /** Steht ein Störsender vor mir? Dann zeigt das HUD die Taste E. */
    void SucheInDerNaehe()
    {
        Nah = nullptr;
        Hinweis = TEXT("");
        for (TActorIterator<AStoersender> It(GetWorld()); It; ++It)
        {
            if (!It->bAn || FVector::Dist2D(It->GetActorLocation(), GetActorLocation()) > 230.f) continue;
            Nah = *It;
            Hinweis = TEXT("[E] Störsender abschalten");
        }
    }

    void SchrittTon(float DeltaTime, float Tempo)
    {
        const bool bLaeuft = Tempo > 60.f && !GetCharacterMovement()->IsFalling();
        Gang = FMath::FInterpTo(Gang, bLaeuft ? FMath::Clamp(Tempo / Gehen, 0.4f, 1.7f) : 0.f, DeltaTime, 8.f);
        if (!bLaeuft) return;
        const float Davor = Weg;
        Weg += Tempo * DeltaTime / (bRennt ? 175.f : 140.f);
        if (FMath::FloorToInt(Weg) != FMath::FloorToInt(Davor)) UGameplayStatics::PlaySoundAtLocation(this, LoadObject<USoundBase>(nullptr, TEXT("/Game/Sounds/S_Step")), GetActorLocation() - FVector(0.f, 0.f, 80.f), bIsCrouched ? 0.12f : bRennt ? 0.55f : 0.32f, FMath::FRandRange(0.85f, 1.1f));
    }

    /** Hier entsteht die ganze Bewegung der Waffe: Hüfte, Zielen, Rennen, Nachladen, Rückstoß und Wackeln */
    void HaltWaffe(float DeltaTime)
    {
        if (!Waffe) return;
        const float Z = FMath::SmoothStep(0.f, 1.f, Zielt), Zeit = GetWorld()->GetTimeSeconds();

        // Vor einer Wand die Waffe anziehen, sonst steckt der Lauf darin
        FHitResult Vorn;
        FCollisionQueryParams Regeln;
        Regeln.AddIgnoredActor(this);
        const FVector Auge = Kamera->GetComponentLocation();
        const bool bWand = GetWorld()->LineTraceSingleByChannel(Vorn, Auge, Auge + GetControlRotation().Vector() * 95.f, ECC_Pawn, Regeln);
        Wand = FMath::FInterpTo(Wand, bWand ? 1.f - FMath::Clamp((Vorn.Distance - 25.f) / 70.f, 0.f, 1.f) : 0.f, DeltaTime, 11.f);

        Rueckstoss = FMath::FInterpTo(Rueckstoss, 0.f, DeltaTime, 15.f);
        Aufprall = FMath::FInterpTo(Aufprall, 0.f, DeltaTime, 7.f);
        Traege = FMath::RInterpTo(Traege, FRotator::ZeroRotator, DeltaTime, 9.f);
        Schwank = FMath::RInterpTo(Schwank, FRotator::ZeroRotator, DeltaTime, 8.f);

        // Grundhaltung
        FVector Ort = FMath::Lerp(FVector(37.5f, 9.f, -14.f), FVector(25.f, 0.f, -10.4f), Z);
        FRotator Dreh = FMath::Lerp(FRotator(0.6f, -1.1f, -1.5f), FRotator::ZeroRotator, Z);

        // Atmen und Schritte
        const float Ruhig = FMath::Lerp(1.f, 0.12f, Z), W = Weg * PI;
        Ort += FVector(0.f, FMath::Sin(W) * 1.1f * Gang, -FMath::Abs(FMath::Cos(W)) * 1.2f * Gang + FMath::Sin(Zeit * 1.7f) * 0.28f) * Ruhig;
        Dreh += FRotator(FMath::Sin(Zeit * 1.3f) * 0.35f, FMath::Sin(W) * 0.7f * Gang, FMath::Sin(W) * 1.4f * Gang) * Ruhig;
        Dreh += FRotator(Traege.Pitch, Traege.Yaw, Traege.Yaw * 0.9f) * FMath::Lerp(1.f, 0.35f, Z) + Schwank;
        Ort.Z -= Aufprall * 3.2f;

        // Rennen: Lauf zur Seite, Waffe tiefer
        Ort += FVector(-7.f, -3.f, -5.f) * Rennt;
        Dreh += FRotator(-11.f, -38.f, 13.f) * Rennt;
        Ort += FVector(-17.f, 2.f, -5.f) * Wand;
        Dreh += FRotator(33.f, -13.f, 0.f) * Wand;

        // Rückstoß
        Ort.X -= Rueckstoss * FMath::Lerp(3.2f, 1.7f, Z);
        Dreh.Pitch += Rueckstoss * FMath::Lerp(1.7f, 0.35f, Z);

        // Nachladen: kippen, altes Magazin raus, neues rein
        FVector Hand, Mag;
        if (Nachlade >= 0.f)
        {
            const float N = Nachlade, Kipp = FMath::SmoothStep(0.f, 0.16f, N) * (1.f - FMath::SmoothStep(0.82f, 1.f, N));
            Ort += FVector(-4.f, -3.5f, 2.5f) * Kipp;
            Dreh += FRotator(9.f, 7.f, 24.f) * Kipp;
            const float Greif = FMath::SmoothStep(0.05f, 0.17f, N) * (1.f - FMath::SmoothStep(0.76f, 0.92f, N));
            const float Tief = FMath::SmoothStep(0.19f, 0.36f, N) * (1.f - FMath::SmoothStep(0.5f, 0.68f, N));
            Hand = FVector(-19.5f, 1.f, -12.5f) * Greif + FVector(-6.f, -9.f, -34.f) * Tief;
            Mag = FVector(-6.f, -9.f, -34.f) * Tief;
            if (N > 0.66f && N < 0.74f) Ort.Z += 0.9f * FMath::Sin((N - 0.66f) / 0.08f * PI);
        }

        const FQuat Q = Dreh.Quaternion();
        Waffe->SetActorRelativeLocation(Ort);
        Waffe->SetActorRelativeRotation(Dreh);
        Waffe->Magazin->SetRelativeLocation(AGewehr::MagazinOrt() + Mag);
        HandRechts->SetRelativeLocationAndRotation(Ort + Q.RotateVector(Bauplan::HandRechts), Q);
        HandLinks->SetRelativeLocationAndRotation(Ort + Q.RotateVector(Bauplan::HandLinks + Hand), Q);

        // Der Kopf geht beim Laufen ein wenig mit
        Kamera->SetRelativeLocation(FVector(0.f, FMath::Sin(W) * 0.7f * Gang * Ruhig, 68.f - FMath::Abs(FMath::Cos(W)) * 2.1f * Gang * Ruhig - Aufprall * 7.f));
    }
};
`;

const VORRAT = String.raw`#pragma once

#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "Soldat.h"
#include "Vorrat.generated.h"

/** Kiste zum Mitnehmen: einfach darüberlaufen */
UCLASS()
class AVorrat : public AActor
{
    GENERATED_BODY()

public:
    /** 0 Munition, 1 Verband */
    UPROPERTY(EditAnywhere, Category = "Vorrat", meta = (ClampMin = "0", ClampMax = "1")) int32 Art = 0;

    AVorrat()
    {
        PrimaryActorTick.bCanEverTick = true;
        PrimaryActorTick.TickInterval = 0.15f;
    }

    virtual void Tick(float DeltaTime) override
    {
        Super::Tick(DeltaTime);
        ASoldat* Spieler = Cast<ASoldat>(UGameplayStatics::GetPlayerPawn(this, 0));
        if (Spieler && FVector::Dist2D(Spieler->GetActorLocation(), GetActorLocation()) < 135.f && Spieler->Nimm(Art)) Destroy();
    }
};
`;

const WAECHTER = String.raw`#pragma once

#include "CoreMinimal.h"
#include "GameFramework/Character.h"
#include "GameFramework/CharacterMovementComponent.h"
#include "AIController.h"
#include "NavigationSystem.h"
#include "Engine/DamageEvents.h"
#include "Gewehr.h"
#include "Soldat.h"
#include "Waechter.generated.h"

UENUM()
enum class EWache : uint8 { Streife, Suche, Kampf };

/** Oberes und unteres Stück eines Arms oder Beins */
USTRUCT()
struct FGliedmass
{
    GENERATED_BODY()
    UPROPERTY() UStaticMeshComponent* Oben = nullptr;
    UPROPERTY() UStaticMeshComponent* Unten = nullptr;
    UPROPERTY() UStaticMeshComponent* Fuss = nullptr;
};

/** Ein Kampfroboter. Er geht Streife, hört Schüsse, sucht und schießt zurück. Seine Glieder bewegt der Code selbst. */
UCLASS()
class AWaechter : public ACharacter
{
    GENERATED_BODY()

public:
    UPROPERTY(EditAnywhere, Category = "Wächter") float Leben = 100.f;
    UPROPERTY(EditAnywhere, Category = "Wächter") float Sichtweite = 4200.f;
    UPROPERTY(EditAnywhere, Category = "Wächter") float Blickwinkel = 62.f;
    UPROPERTY(EditAnywhere, Category = "Wächter") float Schaden = 4.f;
    UPROPERTY(EditAnywhere, Category = "Wächter") float Streuung = 2.8f;
    /** So weit läuft er bei der Streife von seinem Platz weg */
    UPROPERTY(EditAnywhere, Category = "Wächter") float Revier = 700.f;

    EWache Zustand = EWache::Streife;
    FSignal BeimZerfall;

    AWaechter()
    {
        PrimaryActorTick.bCanEverTick = true;
        AutoPossessAI = EAutoPossessAI::PlacedInWorldOrSpawned;
        AIControllerClass = AAIController::StaticClass();
        GetMesh()->SetVisibility(false);
        GetCharacterMovement()->bOrientRotationToMovement = false;

        USceneComponent* An = GetCapsuleComponent();
        Becken = Bauplan::Anbauen(this, TEXT("Becken"), TEXT("WaechterBecken"), Bauplan::WaechterBecken, An);
        Rumpf = Bauplan::Anbauen(this, TEXT("Rumpf"), TEXT("WaechterRumpf"), Bauplan::WaechterRumpf, An);
        Kopf = Bauplan::Anbauen(this, TEXT("Kopf"), TEXT("WaechterKopf"), Bauplan::WaechterKopf, An);
        for (int32 i = 0; i < 2; i++)
        {
            const TCHAR* S = i ? TEXT("R") : TEXT("L");
            Arm[i].Oben = Bauplan::Anbauen(this, *FString::Printf(TEXT("Oberarm%s"), S), TEXT("WaechterOberarm"), Bauplan::WaechterOberarm, An);
            Arm[i].Unten = Bauplan::Anbauen(this, *FString::Printf(TEXT("Unterarm%s"), S), TEXT("WaechterUnterarm"), Bauplan::WaechterUnterarm, An);
            Bein[i].Oben = Bauplan::Anbauen(this, *FString::Printf(TEXT("Oberschenkel%s"), S), TEXT("WaechterOberschenkel"), Bauplan::WaechterOberschenkel, An);
            Bein[i].Unten = Bauplan::Anbauen(this, *FString::Printf(TEXT("Unterschenkel%s"), S), TEXT("WaechterUnterschenkel"), Bauplan::WaechterUnterschenkel, An);
            Bein[i].Fuss = Bauplan::Anbauen(this, *FString::Printf(TEXT("Fuss%s"), S), TEXT("WaechterFuss"), Bauplan::WaechterFuss, An);
        }
    }

    virtual void BeginPlay() override
    {
        Super::BeginPlay();
        Heimat = Zuletzt = GetActorLocation();
        Gier = GetActorRotation().Yaw;
        Zielblick = FRotator(0.f, Gier, 0.f);
        Phase = FMath::FRand();
        Zufall = FMath::FRandRange(0.f, 100.f);
        Waffe = GetWorld()->SpawnActor<AGewehr>(GetActorLocation(), GetActorRotation());
        Waffe->Schaden = Schaden;
        Waffe->MaxLoecher = 2;
        GetWorldTimerManager().SetTimer(Denkuhr, this, &AWaechter::Denke, 0.16f, true, FMath::FRandRange(0.1f, 0.4f));
        Haltung(0.f);
    }

    virtual void Tick(float DeltaTime) override
    {
        Super::Tick(DeltaTime);
        if (bKaputt) return;
        Drehen(DeltaTime);
        if (Zustand == EWache::Kampf) Feuern();
        Haltung(DeltaTime);
    }

    /** Etwas gehört oder von einem anderen Wächter gerufen: dort nachsehen */
    void Alarm(const FVector& Ort)
    {
        if (bKaputt || Zustand == EWache::Kampf) return;
        Zuletzt = Ort;
        Zustand = EWache::Suche;
        Wartet = 0.f;
        Geduld = 14.f;
        GeheZu(Ort + FMath::VRand() * FVector(260.f, 260.f, 0.f), 260.f);
    }

    virtual float TakeDamage(float Menge, FDamageEvent const& Ereignis, AController* Von, AActor* Ursache) override
    {
        if (bKaputt) return 0.f;
        FVector Stoss = FVector(0.f, 0.f, 0.3f);
        bool bKopf = false;
        if (Ereignis.IsOfType(FPointDamageEvent::ClassID))
        {
            const FPointDamageEvent& Punkt = static_cast<const FPointDamageEvent&>(Ereignis);
            Stoss = Punkt.ShotDirection;
            // Wie nah geht die Kugel am Kopf vorbei?
            const FVector A = Punkt.HitInfo.ImpactPoint;
            bKopf = FMath::PointDistToSegment(Kopf->GetComponentLocation(), A, A + Stoss * 90.f) < 15.f;
            if (bKopf) Menge *= 4.f;
        }
        else if (Ursache) Stoss = (GetActorLocation() - Ursache->GetActorLocation()).GetSafeNormal() + FVector(0.f, 0.f, 0.5f);

        Leben -= Menge;
        Zucken += FRotator(FMath::FRandRange(3.f, 9.f), FMath::FRandRange(-9.f, 9.f), FMath::FRandRange(-6.f, 6.f));
        ASoldat* Spieler = Cast<ASoldat>(Von ? Von->GetPawn() : nullptr);
        if (Spieler) Spieler->Melde(bKopf, Leben <= 0.f);
        if (Leben <= 0.f) Zerfall(Stoss);
        else if (Spieler) Entdecke(Spieler);
        return Menge;
    }

private:
    UPROPERTY() UStaticMeshComponent* Becken;
    UPROPERTY() UStaticMeshComponent* Rumpf;
    UPROPERTY() UStaticMeshComponent* Kopf;
    UPROPERTY() FGliedmass Arm[2];
    UPROPERTY() FGliedmass Bein[2];
    UPROPERTY() AGewehr* Waffe = nullptr;
    FTimerHandle Denkuhr;
    FVector Heimat, Zuletzt, KopfOrt;
    FRotator Zielblick, Zucken;
    bool bKaputt = false, bSieht = false;
    float Gier = 0.f, Bemerkt = 0.f, Wartet = 0.f, Geduld = 0.f, SeitSicht = 0.f, NaechsterSchuss = 0.f, NaechsterOrt = 0.f;
    float Phase = 0.f, Gang = 0.f, Anschlag = 0.f, Rueckstoss = 0.f, Tiefer = 0.f, Zufall = 0.f, Ton = 0.f;
    int32 Salve = 0, Salven = 0;

    ASoldat* Spieler() const { return Cast<ASoldat>(UGameplayStatics::GetPlayerPawn(this, 0)); }
    FVector Auge() const { return GetActorLocation() + FVector(0.f, 0.f, 80.f); }

    void GeheZu(const FVector& Ort, float Umkreis)
    {
        AAIController* KI = Cast<AAIController>(GetController());
        FNavLocation Frei;
        UNavigationSystemV1* Navi = UNavigationSystemV1::GetCurrent(GetWorld());
        if (KI && Navi && Navi->GetRandomReachablePointInRadius(Ort, Umkreis, Frei)) KI->MoveToLocation(Frei.Location, 45.f);
    }

    bool Unterwegs() const
    {
        const AAIController* KI = Cast<AAIController>(GetController());
        return KI && KI->GetMoveStatus() == EPathFollowingStatus::Moving;
    }

    bool KannSehen(const ASoldat* S) const
    {
        const FVector Ziel = S->GetActorLocation() + FVector(0.f, 0.f, 45.f), Weg = Ziel - Auge();
        const float Weit = Weg.Size();
        if (Weit > Sichtweite) return false;
        // Von hinten merkt er nichts, außer man steht direkt neben ihm. Im Kampf schaut er überall hin.
        if (Zustand != EWache::Kampf && Weit > 420.f && FMath::Abs(FMath::FindDeltaAngleDegrees(Gier, Weg.Rotation().Yaw)) > Blickwinkel) return false;
        FHitResult Davor;
        FCollisionQueryParams Regeln;
        Regeln.AddIgnoredActor(this);
        Regeln.AddIgnoredActor(Waffe);
        return !GetWorld()->LineTraceSingleByChannel(Davor, Auge(), Ziel, ECC_Pawn, Regeln) || Davor.GetActor() == S;
    }

    void Entdecke(ASoldat* S)
    {
        Zuletzt = S->GetActorLocation();
        SeitSicht = 0.f;
        if (Zustand == EWache::Kampf) return;
        Zustand = EWache::Kampf;
        Salve = Salven = 0;
        const float Jetzt = GetWorld()->GetTimeSeconds();
        NaechsterSchuss = Jetzt + FMath::FRandRange(0.45f, 0.9f);
        NaechsterOrt = Jetzt + FMath::FRandRange(1.f, 2.5f);
        UGameplayStatics::PlaySoundAtLocation(this, LoadObject<USoundBase>(nullptr, TEXT("/Game/Sounds/S_Robot")), GetActorLocation(), 0.8f, FMath::FRandRange(0.85f, 1.1f));
        // Die anderen in der Nähe hören das
        for (TActorIterator<AWaechter> It(GetWorld()); It; ++It)
            if (*It != this && FVector::Dist(It->GetActorLocation(), GetActorLocation()) < 1300.f) It->Alarm(Zuletzt);
    }

    /** Sechsmal pro Sekunde: Was sehe ich, was mache ich als Nächstes? */
    void Denke()
    {
        ASoldat* S = Spieler();
        const float Jetzt = GetWorld()->GetTimeSeconds(), Takt = 0.16f;
        // In den ersten Sekunden schaut niemand hin, damit man in Ruhe ankommen kann
        bSieht = S && !S->bTot && Jetzt > 5.f && KannSehen(S);
        SeitSicht += Takt;

        if (bSieht)
        {
            // Je näher man ist, desto schneller fällt man auf. Geduckt dauert es länger.
            const float Weit = FVector::Dist(S->GetActorLocation(), GetActorLocation());
            Bemerkt += Takt * FMath::Lerp(4.f, 0.28f, FMath::Clamp(Weit / 2400.f, 0.f, 1.f)) * (S->bIsCrouched ? 0.55f : 1.f);
            if (Bemerkt >= 1.f || Zustand == EWache::Kampf) Entdecke(S);
        }
        else Bemerkt = FMath::Max(0.f, Bemerkt - Takt * 0.4f);

        switch (Zustand)
        {
        case EWache::Streife:
            GetCharacterMovement()->MaxWalkSpeed = 135.f;
            if (!Unterwegs() && (Wartet -= Takt) <= 0.f)
            {
                Wartet = FMath::FRandRange(2.f, 6.f);
                GeheZu(Heimat, Revier);
            }
            break;
        case EWache::Suche:
            GetCharacterMovement()->MaxWalkSpeed = 260.f;
            if (!Unterwegs() && (Wartet -= Takt) <= 0.f)
            {
                Wartet = FMath::FRandRange(1.f, 2.5f);
                GeheZu(Zuletzt, 700.f);
            }
            if ((Geduld -= Takt) <= 0.f) Zustand = EWache::Streife;
            break;
        case EWache::Kampf:
            GetCharacterMovement()->MaxWalkSpeed = bSieht ? 250.f : 330.f;
            if (S && S->bTot) { Zustand = EWache::Streife; Bemerkt = 0.f; break; }
            if (!bSieht && SeitSicht > 2.f && !Unterwegs()) GeheZu(Zuletzt, 300.f);
            if (SeitSicht > 9.f) { Zustand = EWache::Suche; Geduld = 12.f; Wartet = 0.f; break; }
            if (bSieht && Jetzt > NaechsterOrt) SucheStellung(S, Jetzt);
            break;
        }
    }

    /** Im Kampf den Platz wechseln: gut sind etwa zwölf Meter Abstand und freie Sicht */
    void SucheStellung(ASoldat* S, float Jetzt)
    {
        NaechsterOrt = Jetzt + FMath::FRandRange(2.2f, 5.f);
        Tiefer = FMath::RandBool() ? 26.f : 0.f;
        AAIController* KI = Cast<AAIController>(GetController());
        UNavigationSystemV1* Navi = UNavigationSystemV1::GetCurrent(GetWorld());
        if (!KI || !Navi) return;
        const FVector Ziel = S->GetActorLocation() + FVector(0.f, 0.f, 40.f);
        FVector Bester;
        float Punkte = -1000.f;
        for (int32 i = 0; i < 5; i++)
        {
            FNavLocation Ort;
            if (!Navi->GetRandomReachablePointInRadius(GetActorLocation(), 750.f, Ort)) continue;
            float P = -FMath::Abs(FVector::Dist2D(Ort.Location, Ziel) - 1200.f) * 0.01f + FMath::FRandRange(0.f, 3.f);
            FHitResult Davor;
            FCollisionQueryParams Regeln;
            Regeln.AddIgnoredActor(this);
            Regeln.AddIgnoredActor(S);
            if (GetWorld()->LineTraceSingleByChannel(Davor, Ort.Location + FVector(0.f, 0.f, 140.f), Ziel, ECC_WorldStatic, Regeln)) P -= 7.f;
            if (P > Punkte) { Punkte = P; Bester = Ort.Location; }
        }
        if (Punkte > -999.f) KI->MoveToLocation(Bester, 40.f);
    }

    void Drehen(float DeltaTime)
    {
        const FVector V = GetVelocity();
        FRotator Ziel = FRotator(0.f, Gier, 0.f);
        ASoldat* S = Spieler();
        if (Zustand == EWache::Kampf && S) Ziel = ((bSieht ? S->GetActorLocation() + FVector(0.f, 0.f, 30.f) : Zuletzt + FVector(0.f, 0.f, 30.f)) - Auge()).Rotation();
        else if (V.Size2D() > 25.f) Ziel = FRotator(0.f, V.Rotation().Yaw, 0.f);
        else if (Zustand == EWache::Suche) Ziel.Yaw = Gier + FMath::Sin(GetWorld()->GetTimeSeconds() * 0.9f + Zufall) * 40.f * DeltaTime;
        const float Schnell = Zustand == EWache::Kampf ? 7.f : 4.f;
        Zielblick.Yaw += FMath::FindDeltaAngleDegrees(Zielblick.Yaw, Ziel.Yaw) * FMath::Min(1.f, DeltaTime * Schnell);
        Zielblick.Pitch = FMath::FInterpTo(Zielblick.Pitch, Ziel.Pitch, DeltaTime, Schnell);
        Gier = Zielblick.Yaw;
        SetActorRotation(FRotator(0.f, Gier, 0.f));
    }

    /** Kurze Salven mit Pausen, damit man Zeit hat, in Deckung zu gehen. Steht in Waechter.cpp */
    void Feuern();

    /** Zwei Knochen von A nach B. Gibt den Knick zurück, also Knie oder Ellbogen. */
    static FVector Knick(const FVector& A, FVector& B, float L1, float L2, const FVector& Pol)
    {
        const FVector R = (B - A).GetSafeNormal();
        const float D = FMath::Clamp(FVector::Dist(A, B), 8.f, L1 + L2 - 0.3f);
        B = A + R * D;
        const float K = (L1 * L1 - L2 * L2 + D * D) / (2.f * D);
        const float H = FMath::Sqrt(FMath::Max(0.f, L1 * L1 - K * K));
        return A + R * K + FVector::VectorPlaneProject(Pol, R).GetSafeNormal() * H;
    }

    /** Setzt ein Modell an sein Gelenk */
    static void Setze(UStaticMeshComponent* Teil, const FVector& Gelenk, const FQuat& Q, const FVector& Mitte)
    {
        Teil->SetWorldLocationAndRotation(Gelenk + Q.RotateVector(Mitte), Q);
    }

    /** Drehung für ein Glied, das von A nach B hängt und mit der Vorderseite nach Vorn zeigt */
    static FQuat Haengt(const FVector& A, const FVector& B, const FVector& Vorn) { return FRotationMatrix::MakeFromZX(A - B, Vorn).ToQuat(); }

    /** Die ganze Figur in jedem Bild neu stellen: Schritte, Oberkörper, Waffe, Arme und Kopf */
    void Haltung(float DeltaTime)
    {
        const float Jetzt = GetWorld()->GetTimeSeconds();
        const FVector V = GetVelocity();
        const float Tempo = V.Size2D();
        const bool bKampf = Zustand == EWache::Kampf;
        Gang = FMath::FInterpTo(Gang, Tempo > 20.f ? 1.f : 0.f, DeltaTime, 7.f);
        Anschlag = FMath::FInterpTo(Anschlag, bKampf ? 1.f : 0.f, DeltaTime, 5.f);
        Rueckstoss = FMath::FInterpTo(Rueckstoss, 0.f, DeltaTime, 16.f);
        Zucken = FMath::RInterpTo(Zucken, FRotator::ZeroRotator, DeltaTime, 8.f);

        const FVector Boden = GetActorLocation() - FVector(0.f, 0.f, 88.f);
        const FQuat Q = FRotator(0.f, Gier, 0.f).Quaternion();
        const FVector Vor = Q.GetForwardVector(), Rechts = Q.GetRightVector();
        const FVector Lauf = Tempo > 20.f ? V.GetSafeNormal2D() : Vor;

        // Schritte: Ein Fuß steht und wandert dabei unter dem Körper nach hinten, der andere schwingt nach vorn
        const float Weite = 30.f + Tempo * 0.13f, Davor = Phase;
        Phase = FMath::Frac(Phase + Tempo * DeltaTime / (2.f * Weite));
        if (Tempo > 40.f && (Phase < Davor || (Phase >= 0.5f && Davor < 0.5f))) UGameplayStatics::PlaySoundAtLocation(this, LoadObject<USoundBase>(nullptr, TEXT("/Game/Sounds/S_Stomp")), Boden, 0.22f, FMath::FRandRange(1.2f, 1.45f));

        const float Hocke = 4.f + Anschlag * (7.f + (Tempo < 30.f ? Tiefer : 0.f));
        SitzTief = FMath::FInterpTo(SitzTief, Hocke, DeltaTime, 5.f);
        const FVector Huefte = Boden + FVector(0.f, 0.f, 99.f - SitzTief + FMath::Abs(FMath::Sin(Phase * 2.f * PI)) * 2.4f * Gang) - Vor * (SitzTief * 0.25f);
        const float Neigung = -FVector::DotProduct(V, Vor) * 0.018f;
        const FQuat QBecken = FRotator(Neigung * 0.4f, Gier + Anschlag * 14.f, FMath::Sin(Phase * 2.f * PI) * 2.f * Gang).Quaternion();
        Setze(Becken, Huefte, QBecken, Bauplan::WaechterBecken);

        for (int32 i = 0; i < 2; i++)
        {
            const float Seite = i ? 1.f : -1.f, P = FMath::Frac(Phase + i * 0.5f), U = (P - 0.5f) * 2.f;
            const float Schwung = P < 0.5f ? 0.5f - P * 2.f : FMath::SmoothStep(0.f, 1.f, U) - 0.5f;
            const float Hoch = P < 0.5f ? 0.f : FMath::Sin(U * PI) * 13.f * Gang;
            const FVector A = Huefte + QBecken.RotateVector(FVector(0.f, Seite * 12.6f, -1.f));
            FVector B = Boden + Rechts * Seite * (13.f + Anschlag * 5.f) - Vor * Seite * (3.f + Anschlag * 12.f) * (1.f - Gang) + Lauf * Schwung * Weite * Gang + FVector(0.f, 0.f, 11.f + Hoch);
            const FVector Knie = Knick(A, B, 44.f, 43.f, Vor + Rechts * Seite * 0.18f);
            Setze(Bein[i].Oben, A, Haengt(A, Knie, Vor), Bauplan::WaechterOberschenkel);
            Setze(Bein[i].Unten, Knie, Haengt(Knie, B, Vor), Bauplan::WaechterUnterschenkel);
            Setze(Bein[i].Fuss, B, FRotator(-Hoch * 1.4f, Gier + Seite * 7.f, 0.f).Quaternion(), Bauplan::WaechterFuss);
        }

        // Oberkörper: Im Anschlag steht die linke Schulter vorn
        const float Atem = FMath::Sin(Jetzt * 1.6f + Zufall);
        const FQuat QRumpf = (FRotator(Neigung - 5.f * Anschlag + Zielblick.Pitch * 0.35f * Anschlag + Atem * 0.6f, Gier + Anschlag * 25.f, 0.f) + Zucken).Quaternion();
        const FVector Taille = Huefte + QBecken.RotateVector(FVector(0.f, 0.f, 8.f));
        Setze(Rumpf, Taille, QRumpf, Bauplan::WaechterRumpf);

        // Kopf: schaut zum Ziel, bei der Streife hin und her
        const float Umschau = (1.f - Anschlag) * FMath::Sin(Jetzt * 0.7f + Zufall) * 34.f;
        const FVector Hals = Taille + QRumpf.RotateVector(FVector(0.f, 0.f, 53.f));
        Setze(Kopf, Hals, FRotator(FMath::Clamp(Zielblick.Pitch, -35.0, 35.0) - 4.f, Gier + Umschau, 0.f).Quaternion(), Bauplan::WaechterKopf);

        // Waffe: gesenkt vor der Brust oder im Anschlag
        const FQuat QZiel = Zielblick.Quaternion(), QTief = FRotator(-18.f + Atem, Gier - 28.f, 0.f).Quaternion();
        const FVector OrtTief = Taille + Vor * 23.f + Rechts * 14.f + FVector(0.f, 0.f, 20.f + Atem * 0.4f);
        const FVector OrtZiel = Taille + QZiel.RotateVector(FVector(27.f - Rueckstoss * 4.f, 11.f, 0.f)) + FVector(0.f, 0.f, 47.f);
        const FQuat QWaffe = FQuat::Slerp(QTief, QZiel, Anschlag);
        const FVector OrtWaffe = FMath::Lerp(OrtTief, OrtZiel, Anschlag);
        if (Waffe) Waffe->SetActorLocationAndRotation(OrtWaffe, QWaffe.Rotator());

        // Arme: Die Hände greifen an Griff und Handschutz, der Ellbogen ergibt sich daraus
        const FVector Griff[2] = { FVector(27.f, 0.f, -4.f), FVector(-6.6f, 0.f, -8.f) };
        for (int32 i = 0; i < 2; i++)
        {
            const float Seite = i ? 1.f : -1.f;
            const FVector A = Taille + QRumpf.RotateVector(FVector(0.f, Seite * 27.6f, 42.f));
            FVector B = OrtWaffe + QWaffe.RotateVector(Griff[i]);
            const FVector Ellbogen = Knick(A, B, 30.f, 33.5f, FVector(0.f, 0.f, -1.f) + Rechts * Seite * 0.7f - Vor * 0.3f);
            Setze(Arm[i].Oben, A, Haengt(A, Ellbogen, Vor), Bauplan::WaechterOberarm);
            Setze(Arm[i].Unten, Ellbogen, Haengt(Ellbogen, B, FVector(0.f, 0.f, 1.f) - Rechts * Seite * 0.8f), Bauplan::WaechterUnterarm);
        }
    }

    /** Kaputt: Jedes Glied wird zu einem losen Teil mit Physik */
    void Zerfall(const FVector& Stoss)
    {
        bKaputt = true;
        GetWorldTimerManager().ClearTimer(Denkuhr);
        if (AController* KI = GetController()) KI->StopMovement();
        GetCapsuleComponent()->SetCollisionEnabled(ECollisionEnabled::NoCollision);
        GetCharacterMovement()->DisableMovement();
        const FVector Mitte = Rumpf->GetComponentLocation();
        UNiagaraFunctionLibrary::SpawnSystemAtLocation(this, LoadObject<UNiagaraSystem>(nullptr, TEXT("/Game/FX/NS_Sparks")), Mitte);
        UNiagaraFunctionLibrary::SpawnSystemAtLocation(this, LoadObject<UNiagaraSystem>(nullptr, TEXT("/Game/FX/NS_Lightning")), Mitte, FRotator::ZeroRotator, FVector(0.6f));
        UGameplayStatics::PlaySoundAtLocation(this, LoadObject<USoundBase>(nullptr, TEXT("/Game/Sounds/S_Sparks")), Mitte, 0.9f);
        UGameplayStatics::PlaySoundAtLocation(this, LoadObject<USoundBase>(nullptr, TEXT("/Game/Sounds/S_Robot")), Mitte, 0.7f, 0.5f);

        TArray<UStaticMeshComponent*> Teile = { Becken, Rumpf, Kopf };
        for (int32 i = 0; i < 2; i++)
        {
            Teile.Add(Arm[i].Oben); Teile.Add(Arm[i].Unten);
            Teile.Add(Bein[i].Oben); Teile.Add(Bein[i].Unten); Teile.Add(Bein[i].Fuss);
        }
        if (Waffe) { Teile.Add(Waffe->Koerper); Waffe->Magazin->SetVisibility(false); Waffe->Visier->SetVisibility(false); Waffe->Glas->SetVisibility(false); }
        const FVector Schwung = GetVelocity() * 0.6f + Stoss.GetSafeNormal() * 170.f;
        for (UStaticMeshComponent* Teil : Teile)
        {
            Teil->SetCollisionProfileName(TEXT("PhysicsActor"));
            Teil->SetSimulatePhysics(true);
            Teil->SetPhysicsLinearVelocity(Schwung * FMath::FRandRange(0.5f, 1.2f) + FMath::VRand() * 70.f);
            Teil->SetPhysicsAngularVelocityInDegrees(FMath::VRand() * 160.f);
        }
        BeimZerfall.Broadcast();
        if (Waffe) Waffe->SetLifeSpan(16.f);
        SetLifeSpan(16.f);
    }

    float SitzTief = 4.f;
};
`;

const EINSATZ = String.raw`#pragma once

#include "CoreMinimal.h"
#include "GameFramework/GameModeBase.h"
#include "Components/PointLightComponent.h"
#include "Kismet/GameplayStatics.h"
#include "EngineUtils.h"
#include "Soldat.h"
#include "Waechter.h"
#include "Umgebung.h"
#include "Einsatz.generated.h"

UENUM()
enum class EPhase : uint8 { Sender, Flucht, Geschafft, Verloren };

/** Die Regeln: drei Störsender abschalten, dann durch das Nordtor entkommen */
UCLASS()
class AEinsatz : public AGameModeBase
{
    GENERATED_BODY()

public:
    EPhase Phase = EPhase::Sender;
    int32 SenderAn = 0, SenderAlle = 0, Zerstoert = 0;
    float PhaseSeit = 0.f, Dauer = 0.f;
    FString Meldung;
    float MeldungZeit = -10.f;

    AEinsatz();

    virtual void BeginPlay() override
    {
        Super::BeginPlay();
        for (TActorIterator<AStoersender> It(GetWorld()); It; ++It) SenderAlle++;
        SenderAn = SenderAlle;
        for (TActorIterator<AWaechter> It(GetWorld()); It; ++It) It->BeimZerfall.AddUObject(this, &AEinsatz::WaechterWeg);
        if (ASoldat* S = Cast<ASoldat>(UGameplayStatics::GetPlayerPawn(this, 0)))
        {
            S->BeimTod.AddUObject(this, &AEinsatz::SpielerTot);
            S->BeimSchuss.AddUObject(this, &AEinsatz::SchussGehoert);
            S->BeimAbschalten.AddUObject(this, &AEinsatz::SenderWeg);
        }
        Sage(TEXT("Schalte die drei Störsender ab"));
        UGameplayStatics::SpawnSound2D(this, LoadObject<USoundBase>(nullptr, TEXT("/Game/Sounds/S_Drone")), 0.35f);
    }

    virtual void Tick(float DeltaTime) override
    {
        Super::Tick(DeltaTime);
        if (Phase == EPhase::Sender || Phase == EPhase::Flucht) Dauer += DeltaTime;
        APawn* S = UGameplayStatics::GetPlayerPawn(this, 0);
        // Hinter dem Tor im Norden ist man frei. Norden ist hier die Richtung X.
        if (Phase == EPhase::Flucht && S && S->GetActorLocation().X > 3420.f)
        {
            Wechsel(EPhase::Geschafft);
            UGameplayStatics::PlaySound2D(this, LoadObject<USoundBase>(nullptr, TEXT("/Game/Sounds/S_Win")), 0.8f);
            S->DisableInput(UGameplayStatics::GetPlayerController(this, 0));
        }
        if ((Phase == EPhase::Geschafft || Phase == EPhase::Verloren) && GetWorld()->GetTimeSeconds() - PhaseSeit > (Phase == EPhase::Verloren ? 5.f : 12.f)) Neustart();
    }

    void Sage(const FString& Text) { Meldung = Text; MeldungZeit = GetWorld()->GetTimeSeconds(); }

    /** Wer schießen will, braucht eine von zwei Marken. Nach der angegebenen Zeit ist sie wieder frei. */
    bool NimmMarke(const AActor* Wer, float Dauer)
    {
        const float Jetzt = GetWorld()->GetTimeSeconds();
        for (int32 i = 0; i < 2; i++)
        {
            if (MarkeBis[i] > Jetzt && MarkeVon[i] != Wer) continue;
            MarkeBis[i] = Jetzt + Dauer;
            MarkeVon[i] = Wer;
            return true;
        }
        return false;
    }

private:
    float LetzterLaerm = -10.f;
    float MarkeBis[2] = { 0.f, 0.f };
    const AActor* MarkeVon[2] = { nullptr, nullptr };

    void Wechsel(EPhase Neu) { Phase = Neu; PhaseSeit = GetWorld()->GetTimeSeconds(); }
    void Neustart() { UGameplayStatics::OpenLevel(this, FName(*UGameplayStatics::GetCurrentLevelName(this))); }
    void WaechterWeg() { Zerstoert++; }

    void SpielerTot()
    {
        Wechsel(EPhase::Verloren);
        UGameplayStatics::PlaySound2D(this, LoadObject<USoundBase>(nullptr, TEXT("/Game/Sounds/S_Lose")), 0.7f, 0.7f);
    }

    /** Schüsse sind laut: Wer in der Nähe ist, kommt nachsehen */
    void SchussGehoert()
    {
        const float Jetzt = GetWorld()->GetTimeSeconds();
        if (Jetzt - LetzterLaerm < 0.8f) return;
        LetzterLaerm = Jetzt;
        const FVector Ort = UGameplayStatics::GetPlayerPawn(this, 0)->GetActorLocation();
        for (TActorIterator<AWaechter> It(GetWorld()); It; ++It)
            if (FVector::Dist2D(It->GetActorLocation(), Ort) < 2100.f) It->Alarm(Ort);
    }

    void SenderWeg(AStoersender* Sender)
    {
        SenderAn--;
        if (SenderAn > 0)
        {
            Sage(FString::Printf(TEXT("Störsender aus. Noch %d"), SenderAn));
            return;
        }
        Wechsel(EPhase::Flucht);
        Sage(TEXT("Das Nordtor geht auf. Raus hier!"));
        UGameplayStatics::PlaySound2D(this, LoadObject<USoundBase>(nullptr, TEXT("/Game/Sounds/S_Alarm")), 0.5f);
        for (TActorIterator<ATorfluegel> It(GetWorld()); It; ++It) It->Oeffne();

        TArray<AActor*> Lichter;
        UGameplayStatics::GetAllActorsWithTag(this, TEXT("Torlicht"), Lichter);
        for (AActor* L : Lichter)
        {
            if (UPointLightComponent* P = L->FindComponentByClass<UPointLightComponent>()) P->SetLightColor(FLinearColor(0.25f, 1.f, 0.45f));
            if (UStaticMeshComponent* K = L->FindComponentByClass<UStaticMeshComponent>())
                if (UMaterialInstanceDynamic* M = K->CreateDynamicMaterialInstance(0)) M->SetVectorParameterValue(TEXT("Color"), FLinearColor(0.25f, 1.f, 0.45f));
        }

        // Verstärkung kommt durch das offene Tor
        TArray<AActor*> Orte;
        UGameplayStatics::GetAllActorsWithTag(this, TEXT("Verstaerkung"), Orte);
        const FVector Ziel = UGameplayStatics::GetPlayerPawn(this, 0)->GetActorLocation();
        for (AActor* O : Orte)
            if (AWaechter* Neu = GetWorld()->SpawnActor<AWaechter>(O->GetActorLocation(), O->GetActorRotation()))
            {
                Neu->BeimZerfall.AddUObject(this, &AEinsatz::WaechterWeg);
                Neu->Alarm(Ziel);
            }
    }
};
`;

const HUD = String.raw`#pragma once

#include "CoreMinimal.h"
#include "GameFramework/HUD.h"
#include "Engine/Canvas.h"
#include "Einsatz.h"
#include "EinsatzHUD.generated.h"

/** Alles, was flach auf dem Bildschirm steht: Fadenkreuz, Leben, Munition, Auftrag */
UCLASS()
class AEinsatzHUD : public AHUD
{
    GENERATED_BODY()

public:
    virtual void DrawHUD() override
    {
        Super::DrawHUD();
        ASoldat* S = Cast<ASoldat>(GetOwningPawn());
        AEinsatz* E = Cast<AEinsatz>(UGameplayStatics::GetGameMode(this));
        if (!S || !E) return;
        B = Canvas->SizeX;
        H = Canvas->SizeY;
        Jetzt = GetWorld()->GetTimeSeconds();

        Wunde(S);
        if (E->Phase == EPhase::Geschafft || E->Phase == EPhase::Verloren) { Ende(S, E); return; }
        if (S->bTot) return;
        Fadenkreuz(S);
        Werte(S);
        Auftrag(S, E);
        if (!S->Hinweis.IsEmpty()) Mittig(S->Hinweis, H * 0.62f, 1.f, FLinearColor::White);
    }

private:
    float B = 960.f, H = 540.f, Jetzt = 0.f;

    void Mittig(const FString& Text, float Y, float Groesse, FLinearColor Farbe)
    {
        float TB = 0.f, TH = 0.f;
        GetTextSize(Text, TB, TH, nullptr, Groesse);
        DrawText(Text, FLinearColor(0.f, 0.f, 0.f, Farbe.A * 0.55f), (B - TB) * 0.5f + 1.5f, Y + 1.5f, nullptr, Groesse);
        DrawText(Text, Farbe, (B - TB) * 0.5f, Y, nullptr, Groesse);
    }

    void Schrift(const FString& Text, float X, float Y, float Groesse, FLinearColor Farbe)
    {
        DrawText(Text, FLinearColor(0.f, 0.f, 0.f, Farbe.A * 0.5f), X + 1.5f, Y + 1.5f, nullptr, Groesse);
        DrawText(Text, Farbe, X, Y, nullptr, Groesse);
    }

    void Fadenkreuz(ASoldat* S)
    {
        const float X = B * 0.5f, Y = H * 0.5f;
        if (S->Zielt > 0.6f)
        {
            // Der rote Punkt im Visier
            const float A = FMath::Clamp((S->Zielt - 0.6f) / 0.3f, 0.f, 1.f);
            DrawRect(FLinearColor(1.f, 0.12f, 0.06f, A), X - 1.5f, Y - 1.5f, 3.f, 3.f);
            DrawRect(FLinearColor(1.f, 0.12f, 0.06f, A * 0.25f), X - 3.f, Y - 3.f, 6.f, 6.f);
        }
        else
        {
            // Vier Striche, die mit der Streuung auseinandergehen
            const float A = (1.f - S->Zielt / 0.6f) * 0.9f, L = 5.f + S->Streuung * 6.5f;
            const FLinearColor F(1.f, 1.f, 1.f, A), D(0.f, 0.f, 0.f, A * 0.4f);
            for (int32 i = 0; i < 2; i++)
            {
                const FLinearColor C = i ? F : D;
                const float V = i ? 0.f : 1.f;
                DrawRect(C, X - L - 8.f + V, Y - 1.f + V, 8.f, 2.f);
                DrawRect(C, X + L + V, Y - 1.f + V, 8.f, 2.f);
                DrawRect(C, X - 1.f + V, Y - L - 8.f + V, 2.f, 8.f);
                DrawRect(C, X - 1.f + V, Y + L + V, 2.f, 8.f);
            }
        }
        // Treffermarke: weiß, beim Kopf gelb, beim Zerstören rot
        const float M = 1.f - (Jetzt - S->TrefferZeit) / 0.28f;
        if (M > 0.f)
        {
            const FLinearColor F = Jetzt - S->AbschussZeit < 0.3f ? FLinearColor(1.f, 0.2f, 0.12f, M) : Jetzt - S->KopfZeit < 0.3f ? FLinearColor(1.f, 0.8f, 0.2f, M) : FLinearColor(1.f, 1.f, 1.f, M);
            const float I = 7.f + (1.f - M) * 3.f, O = I + 9.f;
            for (float SX : { -1.f, 1.f }) for (float SY : { -1.f, 1.f }) DrawLine(X + SX * I, Y + SY * I, X + SX * O, Y + SY * O, F, 2.2f);
        }
    }

    void Werte(ASoldat* S)
    {
        const float X = B * 0.5f, Y = H - 50.f;
        const FLinearColor Weiss(0.95f, 0.96f, 0.97f), Matt(0.75f, 0.78f, 0.8f, 0.85f), Rot(1.f, 0.3f, 0.2f);
        // Leben
        const float L = S->Leben / S->MaxLeben;
        DrawRect(FLinearColor(0.f, 0.f, 0.f, 0.42f), X - 236.f, Y + 22.f, 200.f, 7.f);
        DrawRect(L < 0.35f ? Rot : Weiss, X - 236.f, Y + 22.f, 200.f * L, 7.f);
        Schrift(FString::Printf(TEXT("%d"), FMath::CeilToInt(S->Leben)), X - 236.f, Y - 8.f, 1.25f, L < 0.35f ? Rot : Weiss);
        // Munition
        const bool bKnapp = S->Patronen <= 7;
        Schrift(FString::Printf(TEXT("%d"), S->Patronen), X + 40.f, Y - 14.f, 1.9f, bKnapp ? Rot : Weiss);
        Schrift(FString::Printf(TEXT("/ %d"), S->Reserve), X + 92.f, Y - 1.f, 1.f, Matt);
        for (int32 i = 0; i < 4; i++) DrawRect(i < S->Granaten ? Weiss : FLinearColor(0.f, 0.f, 0.f, 0.42f), X + 168.f + i * 16.f, Y + 4.f, 10.f, 14.f);
        for (int32 i = 0; i < S->MagazinGroesse; i++) DrawRect(i < S->Patronen ? (bKnapp ? Rot : Weiss) : FLinearColor(0.f, 0.f, 0.f, 0.42f), X + 40.f + i * 6.4f, Y + 22.f, 4.4f, 7.f);
        if (S->Nachlade >= 0.f)
        {
            Mittig(TEXT("Nachladen"), H * 0.56f, 0.8f, Matt);
            DrawRect(FLinearColor(0.f, 0.f, 0.f, 0.45f), X - 45.f, H * 0.6f, 90.f, 4.f);
            DrawRect(Weiss, X - 45.f, H * 0.6f, 90.f * S->Nachlade, 4.f);
        }
        else if (S->Patronen == 0) Mittig(S->Reserve > 0 ? TEXT("[R] Nachladen") : TEXT("Keine Munition mehr. Suche eine grüne Kiste."), H * 0.56f, 0.9f, Rot);
    }

    void Auftrag(ASoldat* S, AEinsatz* E)
    {
        const FLinearColor Gelb(1.f, 0.78f, 0.3f), Weiss(0.95f, 0.96f, 0.97f);
        const bool bFlucht = E->Phase == EPhase::Flucht;
        DrawRect(FLinearColor(0.f, 0.f, 0.f, 0.34f), 18.f, 16.f, 254.f, 50.f);
        DrawRect(Gelb, 18.f, 16.f, 3.f, 50.f);
        Schrift(bFlucht ? TEXT("Durch das Nordtor entkommen") : TEXT("Störsender abschalten"), 32.f, 23.f, 0.8f, Weiss);
        Schrift(bFlucht ? TEXT("Verstärkung ist unterwegs") : FString::Printf(TEXT("%d von %d erledigt"), E->SenderAlle - E->SenderAn, E->SenderAlle), 32.f, 44.f, 0.65f, FLinearColor(0.8f, 0.82f, 0.84f));

        // Zeiger zu jedem Ziel, mit Entfernung in Metern
        if (bFlucht) Zeiger(S, FVector(3250.f, 1200.f, 190.f), Gelb);
        else for (TActorIterator<AStoersender> It(GetWorld()); It; ++It) if (It->bAn) Zeiger(S, It->GetActorLocation() + FVector(0.f, 0.f, 130.f), Gelb);

        const float T = Jetzt - E->MeldungZeit;
        if (T < 4.5f) Mittig(E->Meldung, H * 0.2f, 1.25f, FLinearColor(1.f, 1.f, 1.f, FMath::Clamp(FMath::Min(T * 3.f, (4.5f - T) * 1.5f), 0.f, 1.f)));
    }

    void Zeiger(ASoldat* S, const FVector& Ort, FLinearColor Farbe)
    {
        FVector2D P;
        if (!GetOwningPlayerController()->ProjectWorldLocationToScreen(Ort, P)) return;
        if (P.X < 20.f || P.X > B - 20.f || P.Y < 70.f || P.Y > H - 80.f) return;
        // In der Mitte durchsichtig, damit er beim Zielen nicht stört
        Farbe.A = FMath::Clamp((FVector2D::Distance(P, FVector2D(B * 0.5f, H * 0.5f)) - 30.f) / 90.f, 0.12f, 0.95f);
        for (int32 i = 0; i < 4; i++)
        {
            const float W = i * PI * 0.5f, W2 = W + PI * 0.5f;
            DrawLine(P.X + FMath::Sin(W) * 7.f, P.Y - FMath::Cos(W) * 7.f, P.X + FMath::Sin(W2) * 7.f, P.Y - FMath::Cos(W2) * 7.f, Farbe, 2.f);
        }
        const FString Text = FString::Printf(TEXT("%d m"), FMath::RoundToInt(FVector::Dist(S->GetActorLocation(), Ort) / 100.f));
        float TB = 0.f, TH = 0.f;
        GetTextSize(Text, TB, TH, nullptr, 0.6f);
        Schrift(Text, P.X - TB * 0.5f, P.Y + 11.f, 0.6f, Farbe);
    }

    /** Roter Rand bei Treffern und Pfeile in die Richtung, aus der geschossen wurde */
    void Wunde(ASoldat* S)
    {
        const float Frisch = FMath::Clamp(1.f - (Jetzt - S->WundZeit) / 0.7f, 0.f, 1.f), Not = FMath::Clamp(1.f - S->Leben / (S->MaxLeben * 0.4f), 0.f, 1.f);
        const float A = FMath::Clamp(Frisch * 0.4f + Not * (0.3f + 0.08f * FMath::Sin(Jetzt * 6.f)), 0.f, 0.75f);
        if (A > 0.01f)
            // Schmale Streifen, die zur Mitte hin immer blasser werden. So sieht man keine Stufen.
            for (int32 i = 0; i < 28; i++)
            {
                const float N = 1.f - i / 28.f, D = 4.f;
                const FLinearColor F(0.5f, 0.02f, 0.f, A * N * N);
                DrawRect(F, 0.f, i * D * 0.75f, B, D * 0.75f);
                DrawRect(F, 0.f, H - (i + 1) * D * 0.75f, B, D * 0.75f);
                DrawRect(F, i * D, 0.f, D, H);
                DrawRect(F, B - (i + 1) * D, 0.f, D, H);
            }
        for (const FTrefferSpur& W : S->Wunden)
        {
            const float T = 1.f - (Jetzt - W.Zeit) / 1.3f;
            if (T <= 0.f) continue;
            const float G = FMath::DegreesToRadians(FMath::FindDeltaAngleDegrees(S->GetControlRotation().Yaw, (W.Von - S->GetActorLocation()).Rotation().Yaw));
            for (int32 i = -5; i < 5; i++)
            {
                const float G1 = G + i * 0.055f, G2 = G1 + 0.055f, R = 108.f;
                DrawLine(B * 0.5f + FMath::Sin(G1) * R, H * 0.5f - FMath::Cos(G1) * R, B * 0.5f + FMath::Sin(G2) * R, H * 0.5f - FMath::Cos(G2) * R, FLinearColor(1.f, 0.16f, 0.08f, T * 0.9f), 5.f);
            }
        }
    }

    void Ende(ASoldat* S, AEinsatz* E)
    {
        const bool bGut = E->Phase == EPhase::Geschafft;
        const float T = FMath::Clamp((Jetzt - E->PhaseSeit) / 1.2f, 0.f, 1.f);
        DrawRect(FLinearColor(0.f, 0.f, 0.f, T * 0.72f), 0.f, 0.f, B, H);
        Mittig(bGut ? TEXT("Entkommen") : TEXT("Ausgeschaltet"), H * 0.3f, 2.4f, bGut ? FLinearColor(1.f, 1.f, 1.f, T) : FLinearColor(1.f, 0.35f, 0.25f, T));
        const int32 Sek = FMath::FloorToInt(E->Dauer), Quote = S->Schuesse > 0 ? FMath::RoundToInt(100.f * S->Treffer / S->Schuesse) : 0;
        Mittig(FString::Printf(TEXT("Zeit %d:%02d     Wächter %d     Treffer %d %%"), Sek / 60, Sek % 60, E->Zerstoert, Quote), H * 0.48f, 0.95f, FLinearColor(0.85f, 0.87f, 0.9f, T));
        Mittig(TEXT("Gleich geht es von vorn los"), H * 0.58f, 0.75f, FLinearColor(0.7f, 0.72f, 0.75f, T));
    }
};
`;

const WAECHTERCPP = String.raw`#include "Waechter.h"
#include "Einsatz.h"

// Der Wächter fragt den GameMode, und der GameMode kennt die Wächter. Zwei Header, die sich gegenseitig
// einbinden, gehen nicht. Darum steht diese Funktion hier in der .cpp-Datei.
void AWaechter::Feuern()
{
    const float Jetzt = GetWorld()->GetTimeSeconds();
    ASoldat* S = Spieler();
    if (!bSieht || !S || Jetzt < NaechsterSchuss || Anschlag < 0.9f) return;
    const FVector Ziel = S->GetActorLocation() + FVector(0.f, 0.f, S->bIsCrouched ? 10.f : 35.f), Von = Auge() - FVector(0.f, 0.f, 22.f);
    const FVector Weg = (Ziel - Von).GetSafeNormal();
    if (FVector::DotProduct(Weg, Zielblick.Vector()) < 0.985f) return;

    if (Salve <= 0)
    {
        // Neue Salve: Der GameMode lässt nur zwei Wächter gleichzeitig schießen, sonst hätte man keine Chance
        Salve = FMath::RandRange(3, 5);
        AEinsatz* E = GetWorld()->GetAuthGameMode<AEinsatz>();
        if (E && !E->NimmMarke(this, Salve * 0.115f + 0.45f)) { Salve = 0; NaechsterSchuss = Jetzt + FMath::FRandRange(0.25f, 0.7f); return; }
        Salven++;
    }

    // Die ersten zwei Salven gehen meist daneben. So merkt man, dass man entdeckt ist. Rennen hilft auch.
    const float Grad = Streuung + FMath::Max(0, 3 - Salven) * 1.5f + (S->GetVelocity().Size2D() > 450.f ? 1.6f : 0.f);
    Waffe->Schiesse(Von + Weg * 40.f, FMath::VRandCone(Weg, FMath::DegreesToRadians(Grad)), this, 0.75f, 0.82f);
    Rueckstoss = 1.f;
    Salve--;
    NaechsterSchuss = Jetzt + (Salve > 0 ? 0.115f : FMath::FRandRange(1.1f, 2.3f));
}
`;

const EINSATZCPP = String.raw`#include "Einsatz.h"
#include "EinsatzHUD.h"

AEinsatz::AEinsatz()
{
    PrimaryActorTick.bCanEverTick = true;
    DefaultPawnClass = ASoldat::StaticClass();
    HUDClass = AEinsatzHUD::StaticClass();
}
`;

export function klassen(P, W) {
  P.cpp = [C('Einsatz.cpp', EINSATZCPP), C('Einsatz', EINSATZ), C('EinsatzHUD', HUD), C('Soldat', SOLDAT), C('Waechter', WAECHTER), C('Waechter.cpp', WAECHTERCPP), C('Gewehr', GEWEHR), C('Granate', GRANATE), C('Explosivfass', FASS), C('Vorrat', VORRAT), C('Umgebung', KLEINES), C('Explosion', EXPLOSION), C('Leuchtspur', LEUCHTSPUR), C('Bauplan', BAUPLAN(W))];
  P.modus = 'AEinsatz'; P.pawn = 'ASoldat'; P.hud = 'AEinsatzHUD';
}
