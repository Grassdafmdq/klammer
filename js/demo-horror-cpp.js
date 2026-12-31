// C++-Klassen der Vorlage „Haus im Nebel“. Dieselbe Geschichte wie in Luau, geschrieben wie in Unreal.
import { neueId } from './welt2.js';
const C = (name, code) => ({ id: neueId('c'), name, code });

/** linse: Ort der Lampe in der Hand, vom Mittelpunkt des Modells aus, als FVector */
export const klassen = linse => [
  C('Geschichte.cpp', GESCHICHTE_CPP), C('Geschichte', GESCHICHTE), C('Besucher', BESUCHER.replace('LINSE', linse)), C('Benutzbar', BENUTZBAR), C('Tuer', TUER), C('Fund', FUND), C('Auto', AUTO), C('Gestalt', GESTALT),
  C('Lampen', LAMPEN), C('Pendel', PENDEL), C('Geraete', GERAETE), C('Ausloeser', AUSLOESER), C('Stimmung', STIMMUNG), C('Anzeige', ANZEIGE),
];

const GESCHICHTE = String.raw`#pragma once

#include "CoreMinimal.h"
#include "GameFramework/GameModeBase.h"
#include "Kismet/GameplayStatics.h"
#include "Geschichte.generated.h"

class AAuto;
class ABesucher;
class AFernseher;
class AGestalt;
class ASpieluhr;

/** Die Geschichte: Was passiert wann? Alle anderen Klassen melden sich hier. Der Ablauf steht in Geschichte.cpp */
UCLASS()
class AGeschichte : public AGameModeBase
{
    GENERATED_BODY()

public:
    AGeschichte();
    virtual void BeginPlay() override;

    // Das liest die Anzeige
    FString Satz, Auftrag, Endzeit;
    float SatzSeit = -100.f, AuftragSeit = -100.f, EndeSeit = -1.f;
    bool bBriefOffen = false;

    // Das hast du schon
    bool bLampe = false, bSchluessel = false, bKanister = false, bFahrt = false;

    /** Ein Satz unten auf dem Bildschirm */
    void Sage(const FString& Neu);
    /** Was ist zu tun? Steht oben links */
    void NeuerAuftrag(const FString& Neu);
    /** Ein Gegenstand wurde aufgehoben */
    void Gefunden(const FString& Was);
    /** Jemand ist durch einen Auslöser gegangen */
    void Betreten(const FString& Kennung);
    /** Das Ende: tanken, einsteigen, weg hier */
    void Losfahren();
    void NochEinmal();

private:
    UPROPERTY() ABesucher* Besucher = nullptr;
    UPROPERTY() AGestalt* Gestalt = nullptr;
    UPROPERTY() AFernseher* Fernseher = nullptr;
    UPROPERTY() ASpieluhr* Spieluhr = nullptr;
    UPROPERTY() AAuto* Auto = nullptr;
    TSet<FString> War;

    bool Einmal(const FString& Was);
    void Spaeter(float Sekunden, TFunction<void()> Tu);
    void Blende(float Von, float Bis, float Dauer);
    void Licht(FName Marke, bool bAn);
    void Blitz(float Weit);
    void Ton(const FString& Name, const FVector& Ort, float Laut = 1.f);
    AActor* Finde(FName Marke) const;
    void ScheinwerferFlackern();
    void SchluesselGenommen();
    void KanisterGenommen();
    void Jagen();
    void Gefangen();
};
`;

const GESCHICHTE_CPP = String.raw`#include "Geschichte.h"
#include "Anzeige.h"
#include "Auto.h"
#include "Besucher.h"
#include "Geraete.h"
#include "Gestalt.h"
#include "Stimmung.h"
#include "Tuer.h"
#include "Camera/PlayerCameraManager.h"
#include "EngineUtils.h"
#include "TimerManager.h"

AGeschichte::AGeschichte()
{
    DefaultPawnClass = ABesucher::StaticClass();
    HUDClass = AAnzeige::StaticClass();
}

void AGeschichte::BeginPlay()
{
    Super::BeginPlay();
    Besucher = Cast<ABesucher>(UGameplayStatics::GetPlayerPawn(this, 0));
    for (TActorIterator<AGestalt> It(GetWorld()); It; ++It) Gestalt = *It;
    for (TActorIterator<AFernseher> It(GetWorld()); It; ++It) Fernseher = *It;
    for (TActorIterator<ASpieluhr> It(GetWorld()); It; ++It) Spieluhr = *It;
    for (TActorIterator<AAuto> It(GetWorld()); It; ++It) Auto = *It;
    Gestalt->BeimFangen.AddUObject(this, &AGeschichte::Gefangen);
    GetWorld()->SpawnActor<AStimmung>(FVector::ZeroVector, FRotator::ZeroRotator);

    // Vorspann: Den Titel zeichnet die Anzeige, danach geht das Bild auf
    Blende(1.f, 1.f, 4.f);
    Spaeter(4.f, [this] { Blende(1.f, 0.f, 3.f); NeuerAuftrag(TEXT("Nimm die Taschenlampe von der Motorhaube")); });
    Spaeter(6.f, [this] { Sage(TEXT("Der Tank ist leer. Weit und breit nur dieses Haus.")); });
}

// Orte: Gehst du durch einen unsichtbaren AAusloeser, kommt hier seine Kennung an ---------------

void AGeschichte::Betreten(const FString& Kennung)
{
    if (Kennung == TEXT("Wald"))
    {
        if (!bLampe) Sage(TEXT("Ohne Licht sehe ich nichts. Auf der Motorhaube liegt die Taschenlampe."));
        else if (Einmal(TEXT("Wald"))) ScheinwerferFlackern();
    }
    else if (Kennung == TEXT("Tor") && Einmal(TEXT("Tor")))
    {
        Licht(TEXT("Kinderlicht"), false);
        Ton(TEXT("S_Whisper"), Spieluhr->GetActorLocation(), 1.5f);
        Sage(TEXT("Oben im Haus war gerade noch Licht."));
    }
    else if (Kennung == TEXT("Haus") && Einmal(TEXT("Haus")))
    {
        Sage(TEXT("Hallo? Ist hier jemand?"));
        NeuerAuftrag(TEXT("Sieh dich im Haus um"));
    }
    else if (Kennung == TEXT("Wohnzimmer") && !War.Contains(TEXT("Brief")) && Einmal(TEXT("Wohnzimmer")))
    {
        Sage(TEXT("Auf dem Tisch liegt ein Brief."));
    }
    else if (Kennung == TEXT("Treppe") && !bSchluessel && Einmal(TEXT("Spieluhr")))
    {
        Spieluhr->Schalte(true);
        Licht(TEXT("Kinderlicht"), true);
    }
    else if (Kennung == TEXT("Treppe") && bSchluessel && Einmal(TEXT("Fernseher")))
    {
        Fernseher->Schalte(true, 1.5f); // geht von selbst wieder an, viel zu laut
    }
    else if (Kennung == TEXT("Flurende") && !bSchluessel && Einmal(TEXT("Flurende")))
    {
        Ton(TEXT("S_Breath"), ATuer::Finde(GetWorld(), TEXT("keiner"))->GetActorLocation());
    }
    else if (Kennung == TEXT("Flur oben") && bSchluessel && Einmal(TEXT("Begegnung")))
    {
        Gestalt->Zeige(FVector(430.f, 40.f, 400.f));
        Blitz(1500.f);
        Ton(TEXT("S_Scare"), Gestalt->GetActorLocation(), 0.6f);
        Spaeter(1.3f, [this] { Gestalt->Weg(); });
    }
    else if (Kennung == TEXT("Garten") && bSchluessel && Einmal(TEXT("Garten")))
    {
        Ton(TEXT("S_Whisper"), Finde(TEXT("Schaukel"))->GetActorLocation(), 1.4f);
        Sage(TEXT("Die Schaukel bewegt sich. Es ist doch gar kein Wind."));
    }
}

void AGeschichte::ScheinwerferFlackern()
{
    for (int32 i = 0; i < 4; i++)
    {
        Spaeter(i * 0.2f + 0.01f, [this] { Licht(TEXT("Scheinwerfer"), false); });
        Spaeter(i * 0.2f + 0.08f, [this] { Licht(TEXT("Scheinwerfer"), true); });
    }
    Spaeter(0.8f, [this]
    {
        Licht(TEXT("Scheinwerfer"), false);
        Sage(TEXT("Wer hat das Licht am Auto ausgemacht?"));
    });
}

// Gegenstände ----------------------------------------------------------------------------------

void AGeschichte::Gefunden(const FString& Was)
{
    UGameplayStatics::PlaySound2D(this, LoadObject<USoundBase>(nullptr, Was == TEXT("Brief") ? TEXT("/Game/Sounds/S_Paper") : TEXT("/Game/Sounds/S_Click")), 0.7f);
    if (Was == TEXT("Taschenlampe"))
    {
        bLampe = true;
        Besucher->NimmLampe();
        NeuerAuftrag(TEXT("Such im Haus nach Hilfe"));
        Sage(TEXT("F schaltet die Lampe um. Mit Shift läufst du schneller."));
    }
    else if (Was == TEXT("Brief"))
    {
        bBriefOffen = true;
        if (Einmal(TEXT("Brief")) && !bSchluessel) NeuerAuftrag(TEXT("Hol den Schlüssel aus dem Kinderzimmer"));
    }
    else if (Was == TEXT("Schluessel")) SchluesselGenommen();
    else if (Was == TEXT("Kanister")) KanisterGenommen();
}

void AGeschichte::SchluesselGenommen()
{
    bSchluessel = true;
    // Mit einem Schlag ist alles dunkel und still
    Spieluhr->Schalte(false);
    Fernseher->Schalte(false);
    Licht(TEXT("Kinderlicht"), false);
    Licht(TEXT("Hauslicht"), false);
    Sage(TEXT("Auf dem Anhänger steht: Schuppen."));
    NeuerAuftrag(TEXT("Geh zum Schuppen hinter dem Haus"));

    ATuer* Zimmer = ATuer::Finde(GetWorld(), TEXT("keiner"));
    ATuer* Haustuer = Cast<ATuer>(Finde(TEXT("Haustuer")));
    Spaeter(4.f, [this, Zimmer] { Ton(TEXT("S_Knock"), Zimmer->GetActorLocation(), 1.4f); });
    Spaeter(7.f, [this] { Sage(TEXT("Im Zimmer nebenan ist jemand.")); });
    Spaeter(10.f, [this, Zimmer, Haustuer]
    {
        Ton(TEXT("S_Whisper"), Zimmer->GetActorLocation());
        Ton(TEXT("S_Hit"), Haustuer->GetActorLocation(), 1.2f);
        Haustuer->Stelle(false);
    });
}

void AGeschichte::KanisterGenommen()
{
    bKanister = true;
    Auto->Bereit();
    NeuerAuftrag(TEXT("Lauf zum Auto!"));
    Blitz(3000.f);
    // Sie steht vor dem Schuppen und wartet
    Gestalt->Zeige(FVector(900.f, -750.f, 75.f));
    Ton(TEXT("S_Scare"), Gestalt->GetActorLocation(), 0.8f);
    Spaeter(2.5f, [this] { Gestalt->Weg(); });
    Spaeter(7.5f, [this] { Jagen(); });
}

// Der Rückweg: Sie folgt dir, solange du nicht hinsiehst ----------------------------------------

void AGeschichte::Jagen()
{
    if (!bKanister) return;
    Gestalt->Zeige(Besucher->GetActorLocation() - Besucher->GetActorForwardVector() * 1200.f);
    Gestalt->Verfolge(325.f);
}

void AGeschichte::Gefangen()
{
    UGameplayStatics::PlaySound2D(this, LoadObject<USoundBase>(nullptr, TEXT("/Game/Sounds/S_Scare")));
    Blende(0.f, 1.f, 0.12f);
    Spaeter(0.15f, [this]
    {
        Besucher->SetActorLocation(FVector(850.f, -800.f, 110.f));
        Sage(TEXT("Sieh sie an, dann bleibt sie stehen."));
    });
    Spaeter(1.4f, [this] { Blende(1.f, 0.f, 1.5f); });
    Spaeter(7.5f, [this] { Jagen(); });
}

void AGeschichte::Losfahren()
{
    if (!bKanister)
    {
        Sage(TEXT("Ohne Benzin geht nichts."));
        return;
    }
    bKanister = false;
    bFahrt = true;
    Gestalt->Weg();
    NeuerAuftrag(TEXT(""));
    APlayerController* Spieler = UGameplayStatics::GetPlayerController(this, 0);
    Spieler->SetIgnoreMoveInput(true);
    Blende(0.f, 1.f, 0.5f);

    // Die Kamera steigt ein
    Spaeter(0.6f, [this, Spieler]
    {
        Besucher->SetActorHiddenInGame(true);
        Spieler->SetViewTargetWithBlend(Auto);
        Blende(1.f, 0.f, 0.6f);
        Ton(TEXT("S_EngineStart"), Auto->GetActorLocation());
    });
    // Licht an, und da steht sie
    Spaeter(3.1f, [this]
    {
        Gestalt->Zeige(Auto->GetActorLocation() + Auto->GetActorForwardVector() * 850.f);
        Licht(TEXT("Scheinwerfer"), true);
        Ton(TEXT("S_Scare"), Gestalt->GetActorLocation(), 0.7f);
        Auto->Fahre();
    });
    Spaeter(6.7f, [this]
    {
        Licht(TEXT("Scheinwerfer"), false);
        Gestalt->Weg();
    });
    Spaeter(7.3f, [this]
    {
        Gestalt->Zeige(Auto->GetActorLocation() + Auto->GetActorForwardVector() * 325.f);
        Licht(TEXT("Scheinwerfer"), true);
        Ton(TEXT("S_Scare"), Auto->GetActorLocation());
    });
    Spaeter(8.1f, [this]
    {
        Auto->Halte();
        Blende(0.f, 1.f, 0.1f);
        EndeSeit = GetWorld()->GetTimeSeconds();
        const int32 Sekunden = FMath::FloorToInt(EndeSeit);
        Endzeit = FString::Printf(TEXT("%d:%02d"), Sekunden / 60, Sekunden % 60);
    });
}

void AGeschichte::NochEinmal()
{
    UGameplayStatics::OpenLevel(this, FName(*UGameplayStatics::GetCurrentLevelName(this)));
}

// Kleine Helfer --------------------------------------------------------------------------------

/** true beim ersten Mal, danach false */
bool AGeschichte::Einmal(const FString& Was)
{
    if (War.Contains(Was)) return false;
    War.Add(Was);
    return true;
}

/** Führt etwas erst nach ein paar Sekunden aus */
void AGeschichte::Spaeter(float Sekunden, TFunction<void()> Tu)
{
    FTimerHandle Uhr;
    GetWorldTimerManager().SetTimer(Uhr, MoveTemp(Tu), Sekunden, false);
}

void AGeschichte::Sage(const FString& Neu)
{
    Satz = Neu;
    SatzSeit = GetWorld()->GetTimeSeconds();
}

void AGeschichte::NeuerAuftrag(const FString& Neu)
{
    Auftrag = Neu;
    AuftragSeit = GetWorld()->GetTimeSeconds();
}

/** 1 ist schwarz, 0 ist frei. Am Ende bleibt es, wie es ist */
void AGeschichte::Blende(float Von, float Bis, float Dauer)
{
    UGameplayStatics::GetPlayerCameraManager(this, 0)->StartCameraFade(Von, Bis, Dauer, FLinearColor::Black, false, true);
}

/** Schaltet alles mit dieser Marke an oder aus: Lampen, leuchtende Birnen und Flammen */
void AGeschichte::Licht(FName Marke, bool bAn)
{
    TArray<AActor*> Lampen;
    UGameplayStatics::GetAllActorsWithTag(this, Marke, Lampen);
    for (AActor* Lampe : Lampen) Lampe->SetActorHiddenInGame(!bAn);
}

/** Ein Blitz in der Nähe, der Abstand ist in cm. AWeather gibt es nur in Klammer */
void AGeschichte::Blitz(float Weit)
{
    AWeather::Get(this)->Strike(Weit);
}

void AGeschichte::Ton(const FString& Name, const FVector& Ort, float Laut)
{
    UGameplayStatics::PlaySoundAtLocation(this, LoadObject<USoundBase>(nullptr, *(TEXT("/Game/Sounds/") + Name)), Ort, Laut);
}

AActor* AGeschichte::Finde(FName Marke) const
{
    TArray<AActor*> Alle;
    UGameplayStatics::GetAllActorsWithTag(this, Marke, Alle);
    return Alle.Num() > 0 ? Alle[0] : nullptr;
}
`;

const BENUTZBAR = String.raw`#pragma once

#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "Benutzbar.generated.h"

class ABesucher;

/** Alles, was man mit E benutzen kann. Türen, Fundsachen und das Auto erben davon */
UCLASS(Abstract)
class ABenutzbar : public AActor
{
    GENERATED_BODY()

public:
    /** Das steht neben der Taste */
    FString Hinweis = TEXT("Benutzen");
    /** So nah muss man sein, in cm */
    float Reichweite = 225.f;
    /** So lange muss man E halten. 0 heißt: einmal drücken genügt */
    float Haltezeit = 0.f;

    /** Jede Klasse schreibt hier hinein, was bei ihr passiert */
    virtual void Benutze(ABesucher* Wer) {}
};
`;

const TUER = String.raw`#pragma once

#include "CoreMinimal.h"
#include "Benutzbar.h"
#include "EngineUtils.h"
#include "Geschichte.h"
#include "Tuer.generated.h"

/** Eine Tür. Sie dreht sich um ihre Angel, nicht um ihre Mitte */
UCLASS()
class ATuer : public ABenutzbar
{
    GENERATED_BODY()

public:
    /** So viele Grad geht sie auf */
    UPROPERTY(EditAnywhere, Category = "Tür") float Offen = 100.f;
    /** So breit ist das Türblatt in cm. Die Angel sitzt an der linken Kante */
    UPROPERTY(EditAnywhere, Category = "Tür") float Breite = 90.f;
    /** Leer: immer offen. keiner: bleibt für immer zu. Sonst braucht man den Schlüssel */
    UPROPERTY(EditAnywhere, Category = "Tür") FString Schluessel;

    ATuer()
    {
        PrimaryActorTick.bCanEverTick = true;
        Hinweis = TEXT("Öffnen");
    }

    virtual void BeginPlay() override
    {
        Super::BeginPlay();
        Zu = GetActorRotation();
        Angel = GetActorLocation() - GetActorRightVector() * Breite * 0.5f;
    }

    virtual void Benutze(ABesucher* Wer) override
    {
        AGeschichte* Spiel = Cast<AGeschichte>(UGameplayStatics::GetGameMode(this));
        if (Schluessel == TEXT("keiner") || (!Schluessel.IsEmpty() && !Spiel->bSchluessel))
        {
            Ton(TEXT("/Game/Sounds/S_Click"), 1.f);
            Spiel->Sage(TEXT("Abgeschlossen."));
            return;
        }
        if (!Schluessel.IsEmpty())
        {
            // Erst aufschließen, ein Moment später geht sie auf
            Schluessel = TEXT("");
            Ton(TEXT("/Game/Sounds/S_Lock"), 1.f);
            FTimerHandle Uhr;
            GetWorldTimerManager().SetTimer(Uhr, [this] { Stelle(true); }, 0.8f, false);
            return;
        }
        Stelle(!bAuf);
    }

    /** Öffnet oder schließt die Tür. Das darf auch die Geschichte */
    void Stelle(bool bNeu)
    {
        if (bAuf == bNeu) return;
        bAuf = bNeu;
        Hinweis = bAuf ? TEXT("Schließen") : TEXT("Öffnen");
        Ton(TEXT("/Game/Sounds/S_Creak"), 0.5f);
        SetActorEnableCollision(false); // sonst schiebt sie dich weg
    }

    virtual void Tick(float DeltaTime) override
    {
        Super::Tick(DeltaTime);
        const float Ziel = bAuf ? -Offen : 0.f;
        if (Winkel == Ziel) return;
        Winkel = FMath::FInterpConstantTo(Winkel, Ziel, DeltaTime, 110.f);
        const FRotator Dreh = Zu + FRotator(0.f, Winkel, 0.f);
        SetActorLocationAndRotation(Angel + Dreh.RotateVector(FVector(0.f, Breite * 0.5f, 0.f)), Dreh);
        if (Winkel == Ziel) SetActorEnableCollision(true);
    }

    /** Die erste Tür mit diesem Schlüssel */
    static ATuer* Finde(UWorld* Welt, const FString& Name)
    {
        for (TActorIterator<ATuer> It(Welt); It; ++It)
            if (It->Schluessel == Name) return *It;
        return nullptr;
    }

private:
    bool bAuf = false;
    float Winkel = 0.f;
    FRotator Zu;
    FVector Angel;

    void Ton(const TCHAR* Pfad, float Laut) { UGameplayStatics::PlaySoundAtLocation(this, LoadObject<USoundBase>(nullptr, Pfad), GetActorLocation(), Laut); }
};
`;

const FUND = String.raw`#pragma once

#include "CoreMinimal.h"
#include "Benutzbar.h"
#include "Geschichte.h"
#include "Fund.generated.h"

/** Etwas zum Aufheben: Taschenlampe, Brief, Schlüssel oder Kanister */
UCLASS()
class AFund : public ABenutzbar
{
    GENERATED_BODY()

public:
    /** Unter diesem Namen meldet es sich bei der Geschichte */
    UPROPERTY(EditAnywhere, Category = "Fund") FString Was;
    UPROPERTY(EditAnywhere, Category = "Fund") FString Text;

    virtual void BeginPlay() override
    {
        Super::BeginPlay();
        Hinweis = Text;
    }

    virtual void Benutze(ABesucher* Wer) override
    {
        Cast<AGeschichte>(UGameplayStatics::GetGameMode(this))->Gefunden(Was);
        // Der Brief bleibt liegen, alles andere nimmst du mit
        if (Was != TEXT("Brief")) Destroy();
    }
};
`;

const AUTO = String.raw`#pragma once

#include "CoreMinimal.h"
#include "Benutzbar.h"
#include "Camera/CameraComponent.h"
#include "Components/AudioComponent.h"
#include "Geschichte.h"
#include "Auto.generated.h"

/** Der Geländewagen. Am Ende sitzt die Kamera auf dem Fahrersitz, und er fährt rückwärts los */
UCLASS()
class AAuto : public ABenutzbar
{
    GENERATED_BODY()

public:
    UPROPERTY() UCameraComponent* Kamera;

    AAuto()
    {
        PrimaryActorTick.bCanEverTick = true;
        Hinweis = TEXT("Einsteigen");
        Reichweite = 330.f;
        RootComponent = CreateDefaultSubobject<USceneComponent>(TEXT("Wurzel"));
        Kamera = CreateDefaultSubobject<UCameraComponent>(TEXT("Fahrersitz"));
        Kamera->SetupAttachment(RootComponent);
        Kamera->SetRelativeLocation(Sitz);
        Kamera->SetFieldOfView(94.f);
    }

    virtual void Benutze(ABesucher* Wer) override { Cast<AGeschichte>(UGameplayStatics::GetGameMode(this))->Losfahren(); }

    /** Jetzt hast du Benzin, und Tanken dauert einen Moment */
    void Bereit()
    {
        Hinweis = TEXT("Tanken und losfahren");
        Haltezeit = 1.5f;
    }

    void Fahre()
    {
        bFaehrt = true;
        // Die Scheinwerfer sind eigene Actors. Angehängt fahren sie mit
        TArray<AActor*> Lampen;
        UGameplayStatics::GetAllActorsWithTag(this, TEXT("Scheinwerfer"), Lampen);
        for (AActor* Lampe : Lampen) Lampe->AttachToActor(this, FAttachmentTransformRules::KeepWorldTransform);
        Motor = UGameplayStatics::SpawnSoundAttached(LoadObject<USoundBase>(nullptr, TEXT("/Game/Sounds/S_Engine")), RootComponent);
    }

    void Halte()
    {
        bFaehrt = false;
        if (Motor) Motor->Stop();
    }

    virtual void Tick(float DeltaTime) override
    {
        Super::Tick(DeltaTime);
        // Der Motor rüttelt am Sitz
        const float Zeit = GetWorld()->GetTimeSeconds();
        Kamera->SetRelativeLocation(Sitz + FVector(0.f, FMath::Sin(Zeit * 23.f), FMath::Sin(Zeit * 31.f)) * 0.3f);
        if (!bFaehrt) return;
        Tempo = FMath::Min(Tempo + 225.f * DeltaTime, 600.f);
        AddActorWorldOffset(GetActorForwardVector() * -Tempo * DeltaTime);
        if (Motor) Motor->SetPitchMultiplier(0.9f + Tempo / 750.f);
    }

private:
    const FVector Sitz = FVector(-17.5f, -37.5f, 54.f);
    bool bFaehrt = false;
    float Tempo = 0.f;
    UPROPERTY() UAudioComponent* Motor = nullptr;
};
`;

const GESTALT = String.raw`#pragma once

#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "GameFramework/PlayerController.h"
#include "EngineUtils.h"
#include "Kismet/GameplayStatics.h"
#include "Landscape.h"
#include "Gestalt.generated.h"

DECLARE_MULTICAST_DELEGATE(FGefangen)

/** Sie erscheint, verschwindet und folgt dir, solange du nicht hinsiehst */
UCLASS()
class AGestalt : public AActor
{
    GENERATED_BODY()

public:
    FGefangen BeimFangen;

    AGestalt() { PrimaryActorTick.bCanEverTick = true; }

    virtual void BeginPlay() override
    {
        Super::BeginPlay();
        Versteck = GetActorLocation(); // tief unter dem Haus
        FVector Mitte, Halb;
        GetActorBounds(false, Mitte, Halb);
        HalbeHoehe = Halb.Z;
    }

    /** Auf den Boden an diesem Ort stellen, das Gesicht zu dir */
    void Zeige(const FVector& Ort)
    {
        const FVector Du = UGameplayStatics::GetPlayerPawn(this, 0)->GetActorLocation();
        SetActorLocationAndRotation(FVector(Ort.X, Ort.Y, Boden(Ort) + HalbeHoehe), FRotator(0.f, (Du - Ort).Rotation().Yaw, 0.f));
    }

    void Weg()
    {
        Tempo = 0.f;
        SetActorLocation(Versteck);
    }

    void Verfolge(float Schnell) { Tempo = Schnell; }

    virtual void Tick(float DeltaTime) override
    {
        Super::Tick(DeltaTime);
        if (Tempo <= 0.f) return;
        const FVector Du = UGameplayStatics::GetPlayerPawn(this, 0)->GetActorLocation();
        FVector Hin = Du - GetActorLocation();
        Hin.Z = 0.f;
        if (Hin.Size() < 125.f)
        {
            Weg();
            BeimFangen.Broadcast();
        }
        else if (!WirdGesehen())
        {
            // Wände halten sie nicht auf
            const FVector Neu = GetActorLocation() + Hin.GetSafeNormal() * Tempo * DeltaTime;
            Zeige(FVector(Neu.X, Neu.Y, Du.Z));
        }
    }

private:
    FVector Versteck;
    float HalbeHoehe = 99.f, Tempo = 0.f;

    /** Das Skalarprodukt sagt, ob du hinsiehst: 1 ist genau darauf, 0 ist zur Seite, -1 ist nach hinten */
    bool WirdGesehen() const
    {
        FVector Auge;
        FRotator Blick;
        UGameplayStatics::GetPlayerController(this, 0)->GetPlayerViewPoint(Auge, Blick);
        return FVector::DotProduct(Blick.Vector(), (GetActorLocation() - Auge).GetSafeNormal()) > 0.5f;
    }

    /** Wie hoch ist der Boden hier? Ein Strahl nach unten findet ihn, auch im Haus */
    float Boden(const FVector& Ort) const
    {
        FCollisionQueryParams Regeln;
        Regeln.AddIgnoredActor(this);
        Regeln.AddIgnoredActor(UGameplayStatics::GetPlayerPawn(this, 0));
        FHitResult Treffer;
        if (GetWorld()->LineTraceSingleByChannel(Treffer, Ort + FVector(0.f, 0.f, 75.f), Ort - FVector(0.f, 0.f, 280.f), ECC_Visibility, Regeln)) return Treffer.ImpactPoint.Z;
        // Kein Treffer: Der Ort liegt unter der Erde, also zählt die Höhe der Landschaft
        for (TActorIterator<ALandscape> It(GetWorld()); It; ++It)
        {
            const TOptional<float> Hoehe = It->GetHeightAtLocation(Ort);
            if (Hoehe.IsSet()) return Hoehe.GetValue();
        }
        return Ort.Z;
    }
};
`;

const LAMPEN = String.raw`#pragma once

#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "Components/PointLightComponent.h"
#include "Lampen.generated.h"

/** Alte Birnen flackern, Kerzen und Glut bewegen sich ganz leicht. Die Lichter hängen am Actor */
UCLASS()
class AFlackerlicht : public AActor
{
    GENERATED_BODY()

public:
    /** So viele Sekunden brennt sie ungefähr ruhig. Unter 0.6 ist es ein Feuer */
    UPROPERTY(EditAnywhere, Category = "Licht") float Ruhe = 3.f;

    AFlackerlicht() { PrimaryActorTick.bCanEverTick = true; }

    virtual void BeginPlay() override
    {
        Super::BeginPlay();
        GetComponents(Lichter); // Ein USpotLightComponent ist auch ein UPointLightComponent
        for (UPointLightComponent* L : Lichter) Voll.Add(L->Intensity);
        Pause = FMath::FRandRange(0.f, Ruhe);
    }

    virtual void Tick(float DeltaTime) override
    {
        Super::Tick(DeltaTime);
        Pause -= DeltaTime;
        if (Pause > 0.f) return;
        if (Ruhe < 0.6f)
        {
            Stelle(FMath::FRandRange(0.6f, 1.f));
            Pause = FMath::FRandRange(0.06f, 0.18f);
            return;
        }
        // Ein paar kurze Aussetzer, dann wieder Ruhe
        if (Zuckt == 0) Zuckt = FMath::RandRange(3, 7);
        Zuckt--;
        Stelle(Zuckt == 0 ? 1.f : FMath::FRand() < 0.4f ? 0.02f : FMath::FRandRange(0.3f, 1.f));
        Pause = Zuckt == 0 ? Ruhe * FMath::FRandRange(0.3f, 1.7f) : FMath::FRandRange(0.03f, 0.12f);
    }

private:
    UPROPERTY() TArray<UPointLightComponent*> Lichter;
    TArray<float> Voll;
    float Pause = 0.f;
    int32 Zuckt = 0;

    void Stelle(float Anteil)
    {
        for (int32 i = 0; i < Lichter.Num(); i++) Lichter[i]->SetIntensity(Voll[i] * Anteil);
    }
};
`;

const PENDEL = String.raw`#pragma once

#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "Pendel.generated.h"

/** Schaukel, Schaukelstuhl, Schaukelpferd und das Tor bewegen sich hin und her */
UCLASS()
class APendel : public AActor
{
    GENERATED_BODY()

public:
    /** 0: vor und zurück, 1: um die eigene Hochachse */
    UPROPERTY(EditAnywhere, Category = "Pendel", meta = (ClampMin = "0", ClampMax = "1")) int32 Achse = 0;
    /** Darum dreht es sich: so weit über der Mitte und so weit rechts davon, in cm */
    UPROPERTY(EditAnywhere, Category = "Pendel") float Hoehe = 0.f;
    UPROPERTY(EditAnywhere, Category = "Pendel") float Seite = 0.f;
    /** Grad in jede Richtung */
    UPROPERTY(EditAnywhere, Category = "Pendel") float Weite = 6.f;
    /** Sekunden für einmal hin und her */
    UPROPERTY(EditAnywhere, Category = "Pendel") float Dauer = 3.f;

    APendel() { PrimaryActorTick.bCanEverTick = true; }

    virtual void BeginPlay() override
    {
        Super::BeginPlay();
        Ruhe = GetActorQuat();
        Punkt = FVector(0.f, Seite, Hoehe);
        Mitte = GetActorLocation() + Ruhe.RotateVector(Punkt);
    }

    virtual void Tick(float DeltaTime) override
    {
        Super::Tick(DeltaTime);
        const float Zeit = GetWorld()->GetTimeSeconds();
        // mal stärker, mal schwächer, sonst sieht es nach Maschine aus
        const float Kraft = 0.7f + 0.3f * FMath::Sin(Zeit * 0.37f);
        const float Winkel = FMath::Sin(Zeit / Dauer * 2.f * PI) * Weite * Kraft;
        const FQuat Dreh = Ruhe * FQuat(Achse == 0 ? FVector::RightVector : FVector::UpVector, FMath::DegreesToRadians(Winkel));
        SetActorLocationAndRotation(Mitte - Dreh.RotateVector(Punkt), Dreh);
    }

private:
    FQuat Ruhe;
    FVector Punkt, Mitte;
};
`;

const GERAETE = String.raw`#pragma once

#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "Components/AudioComponent.h"
#include "Kismet/GameplayStatics.h"
#include "Geraete.generated.h"

/** Der Bildschirm rauscht. Bild und Licht verschwinden, wenn er aus ist */
UCLASS()
class AFernseher : public AActor
{
    GENERATED_BODY()

public:
    virtual void BeginPlay() override
    {
        Super::BeginPlay();
        USoundBase* Ton = LoadObject<USoundBase>(nullptr, TEXT("/Game/Sounds/S_Static"));
        Ton->bLooping = true;
        Rauschen = UGameplayStatics::SpawnSoundAtLocation(this, Ton, GetActorLocation(), FRotator::ZeroRotator, 0.22f);
    }

    void Schalte(bool bAn, float Laut = 0.22f)
    {
        SetActorHiddenInGame(!bAn);
        Rauschen->Stop();
        if (!bAn) return;
        Rauschen->SetVolumeMultiplier(Laut);
        Rauschen->Play();
    }

private:
    UPROPERTY() UAudioComponent* Rauschen = nullptr;
};

/** Spielt ein Schlaflied, bis jemand den Schlüssel nimmt */
UCLASS()
class ASpieluhr : public AActor
{
    GENERATED_BODY()

public:
    void Schalte(bool bAn)
    {
        if (Lied) Lied->Stop();
        Lied = nullptr;
        if (!bAn) return;
        USoundBase* Ton = LoadObject<USoundBase>(nullptr, TEXT("/Game/Sounds/S_MusicBox"));
        Ton->bLooping = true;
        Lied = UGameplayStatics::SpawnSoundAtLocation(this, Ton, GetActorLocation(), FRotator::ZeroRotator, 0.9f);
    }

private:
    UPROPERTY() UAudioComponent* Lied = nullptr;
};
`;

const AUSLOESER = String.raw`#pragma once

#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "Besucher.h"
#include "Geschichte.h"
#include "Ausloeser.generated.h"

/** Ein unsichtbarer Kasten. Gehst du hindurch, erfährt es die Geschichte */
UCLASS()
class AAusloeser : public AActor
{
    GENERATED_BODY()

public:
    UPROPERTY(EditAnywhere, Category = "Geschichte") FString Kennung;

    virtual void NotifyActorBeginOverlap(AActor* Wer) override
    {
        Super::NotifyActorBeginOverlap(Wer);
        if (Cast<ABesucher>(Wer)) Cast<AGeschichte>(UGameplayStatics::GetGameMode(this))->Betreten(Kennung);
    }
};
`;

const BESUCHER = String.raw`#pragma once

#include "CoreMinimal.h"
#include "GameFramework/Character.h"
#include "GameFramework/CharacterMovementComponent.h"
#include "Camera/CameraComponent.h"
#include "Components/InputComponent.h"
#include "Components/SpotLightComponent.h"
#include "EngineUtils.h"
#include "Benutzbar.h"
#include "Geschichte.h"
#include "Landscape.h"
#include "Besucher.generated.h"

/** Du: Blick aus den Augen, Laufen mit Shift, Taschenlampe mit F, Benutzen mit E */
UCLASS()
class ABesucher : public ACharacter
{
    GENERATED_BODY()

public:
    UPROPERTY(EditAnywhere, Category = "Bewegung") float Geht = 225.f;
    UPROPERTY(EditAnywhere, Category = "Bewegung") float Rennt = 375.f;

    UPROPERTY() UCameraComponent* Kamera;
    UPROPERTY() USceneComponent* Halter;
    UPROPERTY() UStaticMeshComponent* Hand;
    UPROPERTY() USpotLightComponent* Strahl;
    UPROPERTY() USpotLightComponent* Schein;

    /** Das liegt gerade in Reichweite, die Anzeige zeigt den Hinweis dazu */
    UPROPERTY() ABenutzbar* Nah = nullptr;
    /** 0 bis 1: So weit ist das Halten von E */
    float Haelt = 0.f;

    ABesucher()
    {
        PrimaryActorTick.bCanEverTick = true;
        GetMesh()->SetVisibility(false);

        Kamera = CreateDefaultSubobject<UCameraComponent>(TEXT("Kamera"));
        Kamera->SetupAttachment(GetCapsuleComponent());
        Kamera->SetRelativeLocation(FVector(0.f, 0.f, 74.f));
        Kamera->SetFieldOfView(94.f);
        Kamera->bUsePawnControlRotation = true;

        // Am Halter hängen Hand und Licht. Er folgt dem Blick etwas träge
        Halter = CreateDefaultSubobject<USceneComponent>(TEXT("Halter"));
        Halter->SetupAttachment(GetCapsuleComponent());
        Hand = CreateDefaultSubobject<UStaticMeshComponent>(TEXT("Hand"));
        Hand->SetupAttachment(Halter);
        Hand->SetStaticMesh(LoadObject<UStaticMesh>(nullptr, TEXT("/Game/Models/SM_Handlampe")));
        Hand->SetRelativeLocation(FVector(36.f, 31.f, -38.f));
        Hand->SetCollisionEnabled(ECollisionEnabled::NoCollision);
        Hand->SetCastShadow(false);
        Hand->SetVisibility(false);

        // Wie bei einer echten Lampe: ein enger heller Kegel und ein weiter schwacher Schein
        Strahl = Lampe(TEXT("Strahl"), 34000.f, 23.f, 2500.f, true);
        Schein = Lampe(TEXT("Schein"), 900.f, 52.f, 850.f, false);

        GetCharacterMovement()->MaxWalkSpeed = Geht;
        GetCharacterMovement()->JumpZVelocity = 330.f;
    }

    virtual void SetupPlayerInputComponent(UInputComponent* Eingabe) override
    {
        Super::SetupPlayerInputComponent(Eingabe);
        Eingabe->BindAxis("MoveForward", this, &ABesucher::Vor);
        Eingabe->BindAxis("MoveRight", this, &ABesucher::Seite);
        Eingabe->BindAxis("Turn", this, &APawn::AddControllerYawInput);
        Eingabe->BindAxis("LookUp", this, &APawn::AddControllerPitchInput);
        Eingabe->BindAction("Jump", IE_Pressed, this, &ACharacter::Jump);
        Eingabe->BindAction("Jump", IE_Released, this, &ACharacter::StopJumping);
        Eingabe->BindKey(EKeys::E, IE_Pressed, this, &ABesucher::BenutzeAn); // Benutzen
        Eingabe->BindKey(EKeys::E, IE_Released, this, &ABesucher::BenutzeAus);
        Eingabe->BindKey(EKeys::F, IE_Pressed, this, &ABesucher::LampeUmschalten); // Licht
        Eingabe->BindKey(EKeys::LeftShift, IE_Pressed, this, &ABesucher::RennAn); // Laufen
        Eingabe->BindKey(EKeys::LeftShift, IE_Released, this, &ABesucher::RennAus);
    }

    void NimmLampe()
    {
        bLampe = true;
        Hand->SetVisibility(true);
        Strahl->SetVisibility(true);
        Schein->SetVisibility(true);
    }

    virtual void Tick(float DeltaTime) override
    {
        Super::Tick(DeltaTime);
        Gehe(DeltaTime);
        HalteLampe(DeltaTime);
        SucheInDerNaehe();

        // E halten, zum Beispiel beim Tanken
        Haelt = bHaelt && Nah ? Haelt + DeltaTime / FMath::Max(0.01f, Nah->Haltezeit) : 0.f;
        if (Haelt >= 1.f)
        {
            bHaelt = false;
            Nah->Benutze(this);
        }
    }

private:
    bool bLampe = false, bHaelt = false;
    float Weg = 0.f;
    FRotator Traege;

    USpotLightComponent* Lampe(const TCHAR* Name, float Hell, float Winkel, float Weite, bool bSchatten)
    {
        USpotLightComponent* Neu = CreateDefaultSubobject<USpotLightComponent>(Name);
        Neu->SetupAttachment(Hand);
        Neu->SetRelativeLocation(LINSE);
        Neu->SetIntensity(Hell);
        Neu->SetOuterConeAngle(Winkel);
        Neu->SetAttenuationRadius(Weite);
        Neu->SetLightColor(FLinearColor(1.f, 0.86f, 0.62f));
        Neu->SetCastShadows(bSchatten);
        Neu->SetVisibility(false);
        return Neu;
    }

    AGeschichte* Spiel() const { return Cast<AGeschichte>(UGameplayStatics::GetGameMode(this)); }
    void Vor(float Wert) { if (Wert != 0.f) AddMovementInput(FRotator(0.f, GetControlRotation().Yaw, 0.f).Vector(), Wert); }
    void Seite(float Wert) { if (Wert != 0.f) AddMovementInput(FRotationMatrix(FRotator(0.f, GetControlRotation().Yaw, 0.f)).GetUnitAxis(EAxis::Y), Wert); }
    void RennAn() { GetCharacterMovement()->MaxWalkSpeed = Rennt; }
    void RennAus() { GetCharacterMovement()->MaxWalkSpeed = Geht; }

    void BenutzeAn()
    {
        AGeschichte* G = Spiel();
        if (G->EndeSeit > 0.f) G->NochEinmal();
        else if (G->bBriefOffen) G->bBriefOffen = false;
        else if (Nah && Nah->Haltezeit > 0.f) bHaelt = true;
        else if (Nah) Nah->Benutze(this);
    }
    void BenutzeAus() { bHaelt = false; }

    void LampeUmschalten()
    {
        if (!bLampe) return;
        const bool bAn = !Strahl->IsVisible();
        Strahl->SetVisibility(bAn);
        Schein->SetVisibility(bAn);
        UGameplayStatics::PlaySound2D(this, LoadObject<USoundBase>(nullptr, TEXT("/Game/Sounds/S_Click")), 0.5f);
    }

    /** Sucht das nächste Ding zum Benutzen, das vor dir liegt */
    void SucheInDerNaehe()
    {
        Nah = nullptr;
        if (Spiel()->bFahrt || Spiel()->bBriefOffen) return;
        const FVector Auge = Kamera->GetComponentLocation(), Blick = GetControlRotation().Vector();
        float Beste = 100000.f;
        for (TActorIterator<ABenutzbar> It(GetWorld()); It; ++It)
        {
            const FVector Hin = It->GetActorLocation() - Auge;
            const float Weit = Hin.Size();
            if (Weit > It->Reichweite || Weit > Beste || FVector::DotProduct(Hin / Weit, Blick) < 0.4f) continue;
            Beste = Weit;
            Nah = *It;
        }
    }

    /** Schritte zählen: Bei jedem ganzen Schritt kommt ein Ton, dazwischen wippt der Kopf */
    void Gehe(float DeltaTime)
    {
        const float Tempo = GetVelocity().Size2D(), Davor = Weg;
        if (!GetCharacterMovement()->IsFalling()) Weg += Tempo * DeltaTime / (55.f + Tempo * 0.09f);
        if (FMath::FloorToInt(Weg) != FMath::FloorToInt(Davor)) Schritt(Tempo > 280.f ? 1.4f : 1.f);
        const float Wippen = FMath::Min(Tempo / Geht, 1.3f);
        Kamera->SetRelativeLocation(FVector(0.f, FMath::Cos(Weg * PI) * 1.8f * Wippen, 74.f - FMath::Abs(FMath::Sin(Weg * PI)) * 3.f));
    }

    /** Welcher Boden klingt wie? Das sagt die Marke am Actor unter dir */
    void Schritt(float Kraft)
    {
        FHitResult Boden;
        FCollisionQueryParams Regeln;
        Regeln.AddIgnoredActor(this);
        const FVector Ort = GetActorLocation();
        if (!GetWorld()->LineTraceSingleByChannel(Boden, Ort, Ort - FVector(0.f, 0.f, 130.f), ECC_Visibility, Regeln)) return;
        const AActor* Worauf = Boden.GetActor();
        FString Name = TEXT("S_Step");
        float Laut = 0.35f, Hoehe = 1.1f;
        if (!Worauf || Worauf->IsA(ALandscape::StaticClass())) { Name = TEXT("S_StepMud"); Laut = 0.3f; Hoehe = 1.f; }
        else if (Worauf->ActorHasTag(TEXT("Holz"))) { Name = TEXT("S_StepWood"); Laut = 0.4f; Hoehe = 1.f; }
        else if (Worauf->ActorHasTag(TEXT("Metall"))) Hoehe = 1.5f;
        UGameplayStatics::PlaySoundAtLocation(this, LoadObject<USoundBase>(nullptr, *(TEXT("/Game/Sounds/") + Name)), Ort - FVector(0.f, 0.f, 80.f), Laut * Kraft, Hoehe * FMath::FRandRange(0.9f, 1.1f));
        // alte Dielen knarren manchmal
        if (Name == TEXT("S_StepWood") && FMath::FRand() < 0.07f)
            UGameplayStatics::PlaySoundAtLocation(this, LoadObject<USoundBase>(nullptr, TEXT("/Game/Sounds/S_Creak")), Ort - FVector(0.f, 0.f, 80.f), 0.16f, FMath::FRandRange(0.7f, 1.2f));
    }

    void HalteLampe(float DeltaTime)
    {
        const float Zeit = GetWorld()->GetTimeSeconds();
        Traege = FMath::RInterpTo(Traege, GetControlRotation(), DeltaTime, 14.f);
        const FRotator Zittern(FMath::Sin(Zeit * 1.3f) * 0.35f, FMath::Sin(Zeit * 0.9f) * 0.45f, 0.f);
        Halter->SetWorldLocationAndRotation(Kamera->GetComponentLocation(), Traege + Zittern);
    }
};
`;

const STIMMUNG = String.raw`#pragma once

#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "Components/AudioComponent.h"
#include "EngineUtils.h"
#include "Gestalt.h"
#include "Stimmung.generated.h"

/** Geräusche rundherum. Drinnen klingt es anders als draußen */
UCLASS()
class AStimmung : public AActor
{
    GENERATED_BODY()

public:
    AStimmung()
    {
        PrimaryActorTick.bCanEverTick = true;
        PrimaryActorTick.TickInterval = 0.4f;
    }

    virtual void BeginPlay() override
    {
        Super::BeginPlay();
        Wind = Schleife(TEXT("/Game/Sounds/S_Wind"));
        Regen = Schleife(TEXT("/Game/Sounds/S_Rain"));
        Droehnen = Schleife(TEXT("/Game/Sounds/S_Drone"));
        Herz = Schleife(TEXT("/Game/Sounds/S_Heart"));
        for (TActorIterator<AGestalt> It(GetWorld()); It; ++It) Gestalt = *It;
    }

    virtual void Tick(float DeltaTime) override
    {
        Super::Tick(DeltaTime);
        APawn* Du = UGameplayStatics::GetPlayerPawn(this, 0);
        const FVector Ort = Du->GetActorLocation() + FVector(0.f, 0.f, 70.f);

        // Ist etwas über dir, dann bist du drinnen
        FHitResult Dach;
        FCollisionQueryParams Regeln;
        Regeln.AddIgnoredActor(Du);
        const bool bDach = GetWorld()->LineTraceSingleByChannel(Dach, Ort, Ort + FVector(0.f, 0.f, 1000.f), ECC_Visibility, Regeln);
        if (bDach != bDrinnen || bErst)
        {
            bErst = false;
            bDrinnen = bDach;
            Wind->AdjustVolume(1.2f, bDach ? 0.05f : 0.2f);
            Regen->AdjustVolume(1.2f, bDach ? 0.08f : 0.32f);
            Droehnen->AdjustVolume(1.2f, bDach ? 0.3f : 0.12f);
        }
        // Je näher sie ist, desto lauter schlägt das Herz
        const float Abstand = FVector::Dist(Gestalt->GetActorLocation(), Ort);
        Herz->AdjustVolume(1.f, FMath::Clamp(1.f - Abstand / 1500.f, 0.f, 1.f) * 0.9f);

        const float Jetzt = GetWorld()->GetTimeSeconds();
        if (Jetzt > Naechstes)
        {
            Naechstes = Jetzt + FMath::FRandRange(14.f, 32.f);
            Irgendwo(Ort);
        }
    }

private:
    UPROPERTY() UAudioComponent* Wind = nullptr;
    UPROPERTY() UAudioComponent* Regen = nullptr;
    UPROPERTY() UAudioComponent* Droehnen = nullptr;
    UPROPERTY() UAudioComponent* Herz = nullptr;
    UPROPERTY() AGestalt* Gestalt = nullptr;
    bool bDrinnen = false, bErst = true;
    float Naechstes = 20.f;

    UAudioComponent* Schleife(const TCHAR* Pfad)
    {
        USoundBase* Ton = LoadObject<USoundBase>(nullptr, Pfad);
        Ton->bLooping = true;
        return UGameplayStatics::SpawnSound2D(this, Ton, 0.01f);
    }

    /** Ein Geräusch in der Nähe, man sieht nicht, woher es kommt */
    void Irgendwo(const FVector& Ort)
    {
        const TArray<FString> Draussen = { TEXT("S_Owl"), TEXT("S_Creak"), TEXT("S_Chain"), TEXT("S_Whisper") };
        const TArray<FString> Drinnen = { TEXT("S_Creak"), TEXT("S_Drip"), TEXT("S_StepWood"), TEXT("S_Scratch") };
        const TArray<FString>& Liste = bDrinnen ? Drinnen : Draussen;
        const FString& Name = Liste[FMath::RandRange(0, Liste.Num() - 1)];
        const FVector Hin = FRotator(0.f, FMath::FRandRange(0.f, 360.f), 0.f).Vector() * FMath::FRandRange(450.f, 1000.f);
        UGameplayStatics::PlaySoundAtLocation(this, LoadObject<USoundBase>(nullptr, *(TEXT("/Game/Sounds/") + Name)), Ort + Hin, 0.5f, FMath::FRandRange(0.75f, 1.05f));
    }
};
`;

const ANZEIGE = String.raw`#pragma once

#include "CoreMinimal.h"
#include "GameFramework/HUD.h"
#include "Engine/Canvas.h"
#include "Engine/Font.h"
#include "Besucher.h"
#include "Geschichte.h"
#include "Anzeige.generated.h"

/** Alles, was flach auf dem Bildschirm steht: Titel, Auftrag, Sätze, Hinweise und der Brief */
UCLASS()
class AAnzeige : public AHUD
{
    GENERATED_BODY()

public:
    UPROPERTY() UFont* Schreibmaschine;
    UPROPERTY() UFont* Buch;
    UPROPERTY() UFont* Handschrift;

    AAnzeige()
    {
        Schreibmaschine = LoadObject<UFont>(nullptr, TEXT("/Game/Fonts/SpecialElite"));
        Buch = LoadObject<UFont>(nullptr, TEXT("/Game/Fonts/Garamond"));
        Handschrift = LoadObject<UFont>(nullptr, TEXT("/Game/Fonts/Kalam"));
    }

    virtual void DrawHUD() override
    {
        Super::DrawHUD();
        AGeschichte* G = Cast<AGeschichte>(UGameplayStatics::GetGameMode(this));
        ABesucher* Du = Cast<ABesucher>(GetOwningPawn());
        if (!G || !Du) return;
        B = Canvas->SizeX;
        H = Canvas->SizeY;
        const float Jetzt = GetWorld()->GetTimeSeconds();

        if (G->EndeSeit > 0.f)
        {
            const float T = Jetzt - G->EndeSeit;
            Mittig(TEXT("Entkommen"), H * 0.4f, 2.7f, FMath::Clamp(T - 1.f, 0.f, 1.f), Schreibmaschine);
            Mittig(TEXT("Deine Zeit: ") + G->Endzeit, H * 0.56f, 1.15f, FMath::Clamp(T - 2.f, 0.f, 1.f), Buch);
            Mittig(TEXT("[E] Noch einmal"), H * 0.64f, 1.15f, FMath::Clamp(T - 3.f, 0.f, 1.f), Buch);
            return;
        }
        if (Jetzt < 4.4f) Mittig(TEXT("Haus im Nebel"), H * 0.4f, 2.7f, FMath::Clamp(FMath::Min(Jetzt / 1.4f, (4.4f - Jetzt) / 1.2f), 0.f, 1.f), Schreibmaschine);

        const FLinearColor Hell(0.8f, 0.79f, 0.74f, FMath::Clamp((Jetzt - G->AuftragSeit) / 1.5f, 0.f, 0.85f));
        Schrift(G->Auftrag, B * 0.03f, H * 0.05f, 0.9f, Hell, Buch);
        if (G->bBriefOffen) { Brief(); return; }

        // Der Satz tippt sich Buchstabe für Buchstabe und verschwindet dann
        const float T = Jetzt - G->SatzSeit, Fertig = G->Satz.Len() * 0.028f + 3.5f;
        if (T < Fertig + 0.8f) Mittig(G->Satz.Left(FMath::FloorToInt(T / 0.028f)), H * 0.8f, 1.15f, FMath::Clamp((Fertig + 0.8f - T) / 0.8f, 0.f, 1.f), Buch);

        if (Du->Nah && Jetzt > 5.f)
        {
            Mittig(TEXT("[E] ") + Du->Nah->Hinweis, H * 0.6f, 0.9f, 1.f, nullptr);
            if (Du->Haelt > 0.f) DrawRect(FLinearColor::White, B * 0.5f - 50.f, H * 0.65f, 100.f * Du->Haelt, 4.f);
        }
    }

private:
    float B = 960.f, H = 540.f;

    void Schrift(const FString& Text, float X, float Y, float Groesse, FLinearColor Farbe, UFont* Art)
    {
        DrawText(Text, FLinearColor(0.f, 0.f, 0.f, Farbe.A * 0.6f), X + 1.5f, Y + 1.5f, Art, Groesse);
        DrawText(Text, Farbe, X, Y, Art, Groesse);
    }

    void Mittig(const FString& Text, float Y, float Groesse, float Deckung, UFont* Art)
    {
        float TB = 0.f, TH = 0.f;
        GetTextSize(Text, TB, TH, Art, Groesse);
        Schrift(Text, (B - TB) * 0.5f, Y, Groesse, FLinearColor(0.85f, 0.84f, 0.79f, Deckung), Art);
    }

    void Brief()
    {
        const TArray<FString> Zeilen = {
            TEXT("Lieber Jonas,"), TEXT(""),
            TEXT("das Benzin steht im Schuppen hinter dem"), TEXT("Haus. Der Schlüssel liegt oben im"), TEXT("Kinderzimmer, neben der Spieluhr."), TEXT(""),
            TEXT("Geh leise. Sie schläft schlecht. Und wenn"), TEXT("du sie siehst: Schau nicht weg."), TEXT(""),
            TEXT("Mama") };
        const float X = B * 0.5f - 190.f, Y = H * 0.5f - 172.f;
        DrawRect(FLinearColor(0.f, 0.f, 0.f, 0.5f), X + 6.f, Y + 8.f, 380.f, 320.f);
        DrawRect(FLinearColor(0.67f, 0.6f, 0.4f), X, Y, 380.f, 320.f);
        for (int32 i = 0; i < Zeilen.Num(); i++) DrawText(Zeilen[i], FLinearColor(0.02f, 0.014f, 0.025f), X + 28.f, Y + 24.f + i * 27.f, Handschrift, 0.88f);
        Mittig(TEXT("[E] Weglegen"), Y + 332.f, 0.8f, 1.f, nullptr);
    }
};
`;
