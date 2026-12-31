// Vorlagen, fertige Verhalten und Bausätze fürs Studio, jeweils in Luau und in C++ im Unreal-Stil.
import { teil, ding, boden, start, neu, gruppe, neueId, matkennung } from './welt2.js'; import * as Film from './film.js';
import { Gelaende } from '../engine/gelaende.js'; import { bewachse } from './pflanzen.js';
const S = (an, name, code, art = 'script') => ({ id: neueId('s'), an, art, name, code: code.trim() + '\n' }), C = (name, code) => ({ id: neueId('c'), name, code: code.trim() + '\n' }), KOPF = '#include "CoreMinimal.h"\n#include "GameFramework/Actor.h"\n';
/** kurze Klasse für ein Verhalten */
const akteur = (n, felder, rest, eltern = 'AActor', kopf = '') => `${KOPF}${kopf}
UCLASS()
class A${n} : public ${eltern}
{
    GENERATED_BODY()

public:
${felder}
${rest}
};`;
const UP = (t, n, v) => `    UPROPERTY(EditAnywhere, Category = "Einstellungen")\n    ${t} ${n} = ${v};\n`, TICK = `    A@()\n    {\n        PrimaryActorTick.bCanEverTick = true;\n    }\n`;
/** Verhalten: n Name, s Beschreibung, k Klasse, teil: Änderungen am Teil */
export const VERHALTEN = [
  { n: 'Drehen', s: 'Dreht sich dauerhaft um die eigene Achse.', k: 'Dreher', gr: 'Bewegung', lua: `local RunService = game:GetService("RunService")
local teil = script.Parent
local TEMPO = 90 -- Grad pro Sekunde

RunService.Heartbeat:Connect(function(dt)
	teil.CFrame *= CFrame.Angles(0, math.rad(TEMPO) * dt, 0)
end)`, cpp: k => akteur(k, UP('float', 'Tempo', '90.f') + '\n' + TICK.replace('@', k), `
    virtual void Tick(float DeltaTime) override
    {
        Super::Tick(DeltaTime);
        AddActorLocalRotation(FRotator(0.f, Tempo * DeltaTime, 0.f));
    }`) },
  { n: 'Schweben', s: 'Schwebt sanft auf und ab.', k: 'Schweber', gr: 'Bewegung', lua: `local RunService = game:GetService("RunService")
local teil = script.Parent
local start = teil.Position
local HOEHE, TEMPO = 1.5, 2

RunService.Heartbeat:Connect(function()
	teil.Position = start + Vector3.new(0, math.sin(os.clock() * TEMPO) * HOEHE, 0)
end)`, cpp: k => akteur(k, UP('float', 'Hoehe', '40.f') + UP('float', 'Tempo', '2.f') + '\n    FVector Start;\n\n' + TICK.replace('@', k), `
    virtual void BeginPlay() override
    {
        Super::BeginPlay();
        Start = GetActorLocation();
    }

    virtual void Tick(float DeltaTime) override
    {
        Super::Tick(DeltaTime);
        const float Zeit = GetWorld()->GetTimeSeconds();
        SetActorLocation(Start + FVector(0.f, 0.f, FMath::Sin(Zeit * Tempo) * Hoehe));
    }`) },
  { n: 'Hin und her', s: 'Eine Plattform, die hin und her fährt und dich mitnimmt.', k: 'Plattform', gr: 'Bewegung', lua: `local TweenService = game:GetService("TweenService")
local teil = script.Parent
local WEG = Vector3.new(16, 0, 0)

local info = TweenInfo.new(3, Enum.EasingStyle.Sine, Enum.EasingDirection.InOut, -1, true)
TweenService:Create(teil, info, { Position = teil.Position + WEG }):Play()`, cpp: k => akteur(k, UP('FVector', 'Weg', 'FVector(0.f, 400.f, 0.f)') + UP('float', 'Dauer', '3.f') + '\n    FVector Start;\n    float Zeit = 0.f;\n\n' + TICK.replace('@', k), `
    virtual void BeginPlay() override
    {
        Super::BeginPlay();
        Start = GetActorLocation();
    }

    virtual void Tick(float DeltaTime) override
    {
        Super::Tick(DeltaTime);
        Zeit += DeltaTime;
        // Alpha läuft weich zwischen 0 und 1
        const float Alpha = (1.f - FMath::Cos(Zeit / Dauer * PI)) * 0.5f;
        SetActorLocation(FMath::Lerp(Start, Start + Weg, Alpha));
    }`) },
  { n: 'Lava', s: 'Wer das Teil berührt, verliert sein ganzes Leben.', k: 'Lava', gr: 'Gefahr', teil: { mat: 'CrackedLava', farbe: '#ff5a1f' }, lua: `local teil = script.Parent

teil.Touched:Connect(function(treffer)
	local humanoid = treffer.Parent:FindFirstChildOfClass("Humanoid")
	if humanoid then
		humanoid.Health = 0
	end
end)`, cpp: k => akteur(k, UP('float', 'Schaden', '100.f'), `
    virtual void NotifyHit(UPrimitiveComponent* MyComp, AActor* Other, UPrimitiveComponent* OtherComp, bool bSelfMoved, FVector HitLocation, FVector HitNormal, FVector NormalImpulse, const FHitResult& Hit) override
    {
        if (ACharacter* Spieler = Cast<ACharacter>(Other))
        {
            UGameplayStatics::ApplyDamage(Spieler, Schaden, nullptr, this, UDamageType::StaticClass());
            // Zurück zum Start
            Spieler->SetActorLocation(UGameplayStatics::GetActorOfClass(GetWorld(), APlayerStart::StaticClass())->GetActorLocation());
        }
    }`, 'AActor', '#include "GameFramework/Character.h"\n#include "GameFramework/PlayerStart.h"\n#include "Kismet/GameplayStatics.h"\n') },
  { n: 'Einsammeln', s: 'Verschwindet beim Berühren und zählt Punkte.', k: 'Muenze', gr: 'Spielregeln', teil: { fest: false, anker: true, farbe: '#ffd43b', mat: 'Metal' }, lua: `local Players = game:GetService("Players")
local teil = script.Parent
local weg = false

local function punkte(spieler)
	local stats = spieler:FindFirstChild("leaderstats")
	if not stats then
		stats = Instance.new("Folder")
		stats.Name = "leaderstats"
		stats.Parent = spieler
		local wert = Instance.new("IntValue")
		wert.Name = "Punkte"
		wert.Parent = stats
	end
	return stats.Punkte
end

teil.Touched:Connect(function(treffer)
	local spieler = Players:GetPlayerFromCharacter(treffer.Parent)
	if spieler and not weg then
		weg = true
		punkte(spieler).Value += 1

		local ton = Instance.new("Sound")
		ton.SoundId = "klang://muenze"
		ton.Parent = workspace
		ton:Play()
		teil:Destroy()
	end
end)`, cpp: k => akteur(k, UP('int32', 'Wert', '1') + '\n    // zählt für alle Münzen zusammen\n    static inline int32 Punkte = 0;\n', `
    virtual void BeginPlay() override
    {
        Super::BeginPlay();
        Punkte = 0;
    }

    virtual void NotifyActorBeginOverlap(AActor* Other) override
    {
        if (Cast<APawn>(Other))
        {
            Punkte += Wert;
            GEngine->AddOnScreenDebugMessage(1, 5.f, FColor::Yellow, FString::Printf(TEXT("Punkte: %d"), Punkte));
            UGameplayStatics::PlaySoundAtLocation(this, LoadObject<USoundBase>(nullptr, TEXT("/Game/Sounds/S_Coin")), GetActorLocation());
            Destroy();
        }
    }`, 'AActor', '#include "Kismet/GameplayStatics.h"\n') },
  { n: 'Sprungfeld', s: 'Schleudert dich in die Luft.', k: 'Sprungfeld', gr: 'Bewegung', teil: { farbe: '#4aa3ff', mat: 'Neon' }, lua: `local teil = script.Parent
local KRAFT = 110

teil.Touched:Connect(function(treffer)
	local wurzel = treffer.Parent:FindFirstChild("HumanoidRootPart")
	if wurzel then
		wurzel.AssemblyLinearVelocity = Vector3.new(0, KRAFT, 0)
	end
end)`, cpp: k => akteur(k, UP('float', 'Kraft', '1600.f'), `
    virtual void NotifyHit(UPrimitiveComponent* MyComp, AActor* Other, UPrimitiveComponent* OtherComp, bool bSelfMoved, FVector HitLocation, FVector HitNormal, FVector NormalImpulse, const FHitResult& Hit) override
    {
        if (ACharacter* Spieler = Cast<ACharacter>(Other))
        {
            Spieler->LaunchCharacter(FVector(0.f, 0.f, Kraft), false, true);
        }
    }`, 'AActor', '#include "GameFramework/Character.h"\n') },
  { n: 'Tür mit E', s: 'Geht auf, wenn du davor E drückst.', k: 'Tuer', gr: 'Bedienen', lua: `local TweenService = game:GetService("TweenService")
local tuer = script.Parent
local zu = tuer.CFrame
local auf = zu * CFrame.new(0, tuer.Size.Y * 0.95, 0)
local offen = false

local hinweis = Instance.new("ProximityPrompt")
hinweis.ActionText = "Öffnen"
hinweis.ObjectText = tuer.Name
hinweis.Parent = tuer

hinweis.Triggered:Connect(function()
	offen = not offen
	hinweis.ActionText = if offen then "Schließen" else "Öffnen"
	TweenService:Create(tuer, TweenInfo.new(0.6), { CFrame = if offen then auf else zu }):Play()
end)`, cpp: k => akteur(k, UP('float', 'Hoehe', '200.f') + UP('float', 'Reichweite', '300.f') + '\n    FVector Zu;\n    bool bOffen = false;\n\n' + TICK.replace('@', k), `
    virtual void BeginPlay() override
    {
        Super::BeginPlay();
        Zu = GetActorLocation();
    }

    virtual void Tick(float DeltaTime) override
    {
        Super::Tick(DeltaTime);
        APlayerController* PC = GetWorld()->GetFirstPlayerController();
        const float Abstand = FVector::Dist(PC->GetPawn()->GetActorLocation(), Zu);
        if (Abstand < Reichweite)
        {
            GEngine->AddOnScreenDebugMessage(2, 0.1f, FColor::White, TEXT("E: Tür"));
            if (PC->WasInputKeyJustPressed(EKeys::E))
            {
                bOffen = !bOffen;
            }
        }
        const FVector Ziel = bOffen ? Zu + FVector(0.f, 0.f, Hoehe) : Zu;
        SetActorLocation(FMath::VInterpTo(GetActorLocation(), Ziel, DeltaTime, 5.f));
    }`, 'AActor', '#include "Engine/Engine.h"\n') },
  { n: 'Explodiert beim Berühren', s: 'Eine Mine mit Druckwelle.', k: 'Mine', gr: 'Gefahr', teil: { farbe: '#2b2d31', mat: 'Metal' }, lua: `local teil = script.Parent
local scharf = true

teil.Touched:Connect(function(treffer)
	if scharf and treffer.Parent:FindFirstChildOfClass("Humanoid") then
		scharf = false
		local knall = Instance.new("Explosion")
		knall.Position = teil.Position
		knall.BlastRadius = 14
		knall.BlastPressure = 400000
		knall.Parent = workspace
		teil:Destroy()
	end
end)`, cpp: k => akteur(k, UP('float', 'Radius', '400.f') + UP('float', 'Schaden', '60.f') + '\n    bool bScharf = true;\n', `
    virtual void NotifyHit(UPrimitiveComponent* MyComp, AActor* Other, UPrimitiveComponent* OtherComp, bool bSelfMoved, FVector HitLocation, FVector HitNormal, FVector NormalImpulse, const FHitResult& Hit) override
    {
        if (!bScharf || !Cast<APawn>(Other))
        {
            return;
        }
        bScharf = false;
        const FVector Ort = GetActorLocation();
        UGameplayStatics::SpawnEmitterAtLocation(GetWorld(), LoadObject<UParticleSystem>(nullptr, TEXT("/Game/StarterContent/Particles/P_Explosion")), Ort);
        UGameplayStatics::PlaySoundAtLocation(this, LoadObject<USoundBase>(nullptr, TEXT("/Game/Sounds/S_Explosion")), Ort);
        UGameplayStatics::ApplyRadialDamage(this, Schaden, Ort, Radius, UDamageType::StaticClass(), {}, this);

        // Alles in der Nähe wegschleudern
        TArray<FOverlapResult> Treffer;
        GetWorld()->OverlapMultiByChannel(Treffer, Ort, FQuat::Identity, ECC_PhysicsBody, FCollisionShape::MakeSphere(Radius));
        for (const FOverlapResult& T : Treffer)
        {
            if (UPrimitiveComponent* Teil = T.GetComponent(); Teil && Teil->IsSimulatingPhysics())
            {
                Teil->AddRadialImpulse(Ort, Radius, 1200.f, ERadialImpulseFalloff::RIF_Linear, true);
            }
        }
        Destroy();
    }`, 'AActor', '#include "Kismet/GameplayStatics.h"\n') },
  { n: 'Checkpoint', s: 'Merkt sich, wo du nach einem Sturz weitermachst.', k: 'Checkpoint', gr: 'Spielregeln', teil: { farbe: '#4fd08a', mat: 'Neon' }, lua: `local Players = game:GetService("Players")
local teil = script.Parent

teil.Touched:Connect(function(treffer)
	local spieler = Players:GetPlayerFromCharacter(treffer.Parent)
	if spieler and spieler:GetAttribute("Checkpoint") ~= teil.Name then
		spieler:SetAttribute("Checkpoint", teil.Name)
		print("Checkpoint:", teil.Name)
	end
end)

local function neueFigur(spieler, figur)
	if spieler:GetAttribute("Checkpoint") == teil.Name then
		task.wait(0.1)
		figur:PivotTo(teil.CFrame + Vector3.new(0, 5, 0))
	end
end

Players.PlayerAdded:Connect(function(spieler)
	spieler.CharacterAdded:Connect(function(figur) neueFigur(spieler, figur) end)
end)
for _, spieler in Players:GetPlayers() do
	spieler.CharacterAdded:Connect(function(figur) neueFigur(spieler, figur) end)
end`, cpp: k => akteur(k, '    // der zuletzt berührte Checkpoint gilt\n', `
    virtual void NotifyHit(UPrimitiveComponent* MyComp, AActor* Other, UPrimitiveComponent* OtherComp, bool bSelfMoved, FVector HitLocation, FVector HitNormal, FVector NormalImpulse, const FHitResult& Hit) override
    {
        AActor* Start = UGameplayStatics::GetActorOfClass(GetWorld(), APlayerStart::StaticClass());
        const FVector Neu = GetActorLocation() + FVector(0.f, 0.f, 120.f);
        if (Cast<APawn>(Other) && Start && !Start->GetActorLocation().Equals(Neu, 1.f))
        {
            Start->SetActorLocation(Neu);
            UE_LOG(LogTemp, Display, TEXT("Checkpoint: %s"), *GetName());
        }
    }`, 'AActor', '#include "GameFramework/PlayerStart.h"\n#include "Kismet/GameplayStatics.h"\n') },
  { n: 'Ziel', s: 'Zeigt „Geschafft!“ und spielt eine Fanfare.', k: 'Ziel', gr: 'Spielregeln', teil: { farbe: '#ffd43b', mat: 'Neon' }, lua: `local Players = game:GetService("Players")
local teil = script.Parent
local start = os.clock()
local fertig = false

teil.Touched:Connect(function(treffer)
	local spieler = Players:GetPlayerFromCharacter(treffer.Parent)
	if not spieler or fertig then return end
	fertig = true

	local gui = Instance.new("ScreenGui")
	local text = Instance.new("TextLabel")
	text.Size = UDim2.fromScale(1, 0.2)
	text.Position = UDim2.fromScale(0, 0.3)
	text.BackgroundTransparency = 1
	text.TextColor3 = Color3.new(1, 1, 1)
	text.TextScaled = true
	text.Font = Enum.Font.GothamBold
	text.Text = string.format("Geschafft! %.1f Sekunden", os.clock() - start)
	text.Parent = gui
	gui.Parent = spieler.PlayerGui

	local ton = Instance.new("Sound")
	ton.SoundId = "klang://gewonnen"
	ton.Parent = workspace
	ton:Play()
end)`, cpp: k => akteur(k, '    bool bFertig = false;\n', `
    virtual void NotifyHit(UPrimitiveComponent* MyComp, AActor* Other, UPrimitiveComponent* OtherComp, bool bSelfMoved, FVector HitLocation, FVector HitNormal, FVector NormalImpulse, const FHitResult& Hit) override
    {
        if (!bFertig && Cast<APawn>(Other))
        {
            bFertig = true;
            const float Zeit = GetWorld()->GetTimeSeconds();
            GEngine->AddOnScreenDebugMessage(3, 10.f, FColor::Green, FString::Printf(TEXT("Geschafft! %.1f Sekunden"), Zeit));
            UGameplayStatics::PlaySound2D(this, LoadObject<USoundBase>(nullptr, TEXT("/Game/Sounds/S_Win")));
        }
    }`, 'AActor', '#include "Kismet/GameplayStatics.h"\n') },
  { n: 'Tor zum nächsten Level', s: 'Wer hindurchgeht, landet im nächsten Level deines Spiels.', k: 'LevelTor', gr: 'Spielregeln', teil: { fest: false, anker: true, farbe: '#8b5cf6', mat: 'Neon', durch: .35 }, lua: `local Players = game:GetService("Players")
local TeleportService = game:GetService("TeleportService")
local teil = script.Parent

-- Jedes Level hat eine Nummer, die PlaceId. Das erste hat die 1.
local ZIEL = game.PlaceId + 1

teil.Touched:Connect(function(anderes)
	local spieler = Players:GetPlayerFromCharacter(anderes.Parent)
	if spieler then
		-- Die Tabelle am Ende kommt im neuen Level an: spieler:GetJoinData().TeleportData
		TeleportService:Teleport(ZIEL, spieler, { von = game.PlaceId })
	end
end)`, cpp: k => akteur(k, `    // So heißt das Level oben in der Welt-Ansicht\n${UP('FName', 'Ziel', 'TEXT("Level 2")')}`, `
    virtual void NotifyActorBeginOverlap(AActor* Anderer) override
    {
        Super::NotifyActorBeginOverlap(Anderer);
        if (Anderer == UGameplayStatics::GetPlayerPawn(this, 0))
        {
            UGameplayStatics::OpenLevel(this, Ziel);
        }
    }`, 'AActor', '#include "Kismet/GameplayStatics.h"\n') },
  { n: 'Gegner, der dich jagt', s: 'Für Figuren: läuft dir nach und greift an.', k: 'Jaeger', gr: 'Figuren', nur: 'figur', lua: `local Players = game:GetService("Players")
local PathfindingService = game:GetService("PathfindingService")
local figur = script.Parent
local humanoid = figur:WaitForChild("Humanoid")
local wurzel = figur:WaitForChild("HumanoidRootPart")
local SICHT, SCHADEN = 60, 10

local function naechster()
	local ziel, weite = nil, SICHT
	for _, spieler in Players:GetPlayers() do
		local f = spieler.Character
		local h = f and f:FindFirstChildOfClass("Humanoid")
		if h and h.Health > 0 then
			local d = (f:GetPivot().Position - wurzel.Position).Magnitude
			if d < weite then
				ziel, weite = f, d
			end
		end
	end
	return ziel, weite
end

while humanoid.Health > 0 do
	local ziel, weite = naechster()
	if ziel then
		if weite < 5 then
			ziel.Humanoid:TakeDamage(SCHADEN)
			task.wait(0.6)
		else
			local weg = PathfindingService:CreatePath()
			weg:ComputeAsync(wurzel.Position, ziel:GetPivot().Position)
			local punkte = weg:GetWaypoints()
			if #punkte > 1 then
				humanoid:MoveTo(punkte[2].Position)
			end
		end
	end
	task.wait(0.2)
end`, cpp: k => `#include "CoreMinimal.h"
#include "GameFramework/Character.h"
#include "AIController.h"
#include "Kismet/GameplayStatics.h"

UCLASS()
class A${k} : public ACharacter
{
    GENERATED_BODY()

public:
${UP('float', 'Sicht', '1500.f')}${UP('float', 'Schaden', '10.f')}
    float Pause = 0.f;

    A${k}()
    {
        PrimaryActorTick.bCanEverTick = true;
        AutoPossessAI = EAutoPossessAI::PlacedInWorldOrSpawned;
        AIControllerClass = AAIController::StaticClass();
        GetCharacterMovement()->MaxWalkSpeed = 320.f;
    }

    virtual void Tick(float DeltaTime) override
    {
        Super::Tick(DeltaTime);
        Pause -= DeltaTime;
        APawn* Spieler = UGameplayStatics::GetPlayerPawn(GetWorld(), 0);
        if (!Spieler)
        {
            return;
        }
        const float Abstand = GetDistanceTo(Spieler);
        if (Abstand < 130.f && Pause <= 0.f)
        {
            Pause = 0.8f;
            UGameplayStatics::ApplyDamage(Spieler, Schaden, GetController(), this, UDamageType::StaticClass());
        }
        else if (Abstand < Sicht)
        {
            if (AAIController* KI = Cast<AAIController>(GetController()))
            {
                KI->MoveToActor(Spieler, 80.f);
            }
        }
    }
};` },
  { n: 'Läuft umher', s: 'Für Figuren: spaziert zufällig durch die Gegend.', k: 'Bewohner', gr: 'Figuren', nur: 'figur', lua: `local figur = script.Parent
local humanoid = figur:WaitForChild("Humanoid")
local start = figur:GetPivot().Position
local RADIUS = 25

while humanoid.Health > 0 do
	local ziel = start + Vector3.new(math.random(-RADIUS, RADIUS), 0, math.random(-RADIUS, RADIUS))
	humanoid:MoveTo(ziel)
	humanoid.MoveToFinished:Wait()
	task.wait(math.random(1, 3))
end`, cpp: k => `#include "CoreMinimal.h"
#include "GameFramework/Character.h"
#include "AIController.h"
#include "NavigationSystem.h"

UCLASS()
class A${k} : public ACharacter
{
    GENERATED_BODY()

public:
${UP('float', 'Radius', '600.f')}
    FVector Start;
    FTimerHandle Uhr;

    A${k}()
    {
        AutoPossessAI = EAutoPossessAI::PlacedInWorldOrSpawned;
        AIControllerClass = AAIController::StaticClass();
        GetCharacterMovement()->MaxWalkSpeed = 200.f;
    }

    virtual void BeginPlay() override
    {
        Super::BeginPlay();
        Start = GetActorLocation();
        GetWorldTimerManager().SetTimer(Uhr, this, &A${k}::GeheWeiter, 3.f, true, 0.5f);
    }

    void GeheWeiter()
    {
        FNavLocation Ziel;
        UNavigationSystemV1* Nav = UNavigationSystemV1::GetCurrent(GetWorld());
        if (Nav && Nav->GetRandomReachablePointInRadius(Start, Radius, Ziel))
        {
            if (AAIController* KI = Cast<AAIController>(GetController()))
            {
                KI->MoveToLocation(Ziel.Location);
            }
        }
    }
};` },
  { n: 'Farbe wechseln', s: 'Geht langsam durch alle Farben.', k: 'Farbwechsel', gr: 'Aussehen', lua: `local teil = script.Parent

while true do
	for farbton = 0, 1, 0.01 do
		teil.Color = Color3.fromHSV(farbton, 0.8, 1)
		task.wait(0.05)
	end
end`, cpp: k => akteur(k, UP('float', 'Tempo', '40.f') + '\n    UMaterialInstanceDynamic* Material = nullptr;\n    float Farbton = 0.f;\n\n' + TICK.replace('@', k), `
    virtual void BeginPlay() override
    {
        Super::BeginPlay();
        if (UStaticMeshComponent* Netz = FindComponentByClass<UStaticMeshComponent>())
        {
            Material = Netz->CreateDynamicMaterialInstance(0);
        }
    }

    virtual void Tick(float DeltaTime) override
    {
        Super::Tick(DeltaTime);
        Farbton = FMath::Fmod(Farbton + Tempo * DeltaTime, 360.f);
        if (Material)
        {
            Material->SetVectorParameterValue(TEXT("Color"), FLinearColor::MakeFromHSV8(Farbton / 360.f * 255, 200, 255));
        }
    }`) },
  { n: 'Bricht zusammen', s: 'Wackelt kurz, wenn du draufstehst, und fällt dann.', k: 'Brueckenteil', gr: 'Gefahr', lua: `local teil = script.Parent
local start = teil.CFrame
local an = false

teil.Touched:Connect(function(treffer)
	if an or not treffer.Parent:FindFirstChildOfClass("Humanoid") then return end
	an = true
	for _ = 1, 10 do
		teil.CFrame = start * CFrame.Angles(math.rad(math.random(-3, 3)), 0, math.rad(math.random(-3, 3)))
		task.wait(0.05)
	end
	teil.Anchored = false
	task.wait(4)
	teil.Anchored = true
	teil.AssemblyLinearVelocity = Vector3.zero
	teil.CFrame = start
	an = false
end)`, cpp: k => akteur(k, UP('float', 'Wartezeit', '0.6f') + '\n    FTransform Start;\n    FTimerHandle Uhr;\n    bool bAn = false;\n', `
    virtual void BeginPlay() override
    {
        Super::BeginPlay();
        Start = GetActorTransform();
    }

    virtual void NotifyHit(UPrimitiveComponent* MyComp, AActor* Other, UPrimitiveComponent* OtherComp, bool bSelfMoved, FVector HitLocation, FVector HitNormal, FVector NormalImpulse, const FHitResult& Hit) override
    {
        if (!bAn && Cast<APawn>(Other))
        {
            bAn = true;
            GetWorldTimerManager().SetTimer(Uhr, this, &A${k}::Falle, Wartezeit, false);
        }
    }

    void Falle()
    {
        UPrimitiveComponent* Koerper = Cast<UPrimitiveComponent>(GetRootComponent());
        Koerper->SetMobility(EComponentMobility::Movable);
        Koerper->SetSimulatePhysics(true);
        GetWorldTimerManager().SetTimer(Uhr, this, &A${k}::Zurueck, 4.f, false);
    }

    void Zurueck()
    {
        Cast<UPrimitiveComponent>(GetRootComponent())->SetSimulatePhysics(false);
        SetActorTransform(Start);
        bAn = false;
    }`) },
  { n: 'Heilt', s: 'Gibt Leben zurück, solange du daraufstehst.', k: 'Heiler', gr: 'Spielregeln', teil: { farbe: '#4fd08a', mat: 'Neon' }, lua: `local teil = script.Parent
local pause = {}

teil.Touched:Connect(function(treffer)
	local humanoid = treffer.Parent:FindFirstChildOfClass("Humanoid")
	if humanoid and not pause[humanoid] then
		pause[humanoid] = true
		humanoid.Health = math.min(humanoid.MaxHealth, humanoid.Health + 10)
		task.wait(0.5)
		pause[humanoid] = nil
	end
end)`, cpp: k => akteur(k, UP('float', 'ProSekunde', '20.f') + '\n    static inline float Leben = 50.f;\n\n' + TICK.replace('@', k), `
    virtual void Tick(float DeltaTime) override
    {
        Super::Tick(DeltaTime);
        APawn* Spieler = GetWorld()->GetFirstPlayerController()->GetPawn();
        if (Spieler && FVector::Dist2D(Spieler->GetActorLocation(), GetActorLocation()) < 120.f)
        {
            Leben = FMath::Min(100.f, Leben + ProSekunde * DeltaTime);
            GEngine->AddOnScreenDebugMessage(4, 0.2f, FColor::Green, FString::Printf(TEXT("Leben: %.0f"), Leben));
        }
    }`, 'AActor', '#include "Engine/Engine.h"\n') },
  { n: 'Schatz mit Klick', s: 'Klick darauf, und es fliegen Kugeln heraus.', k: 'Schatz', gr: 'Bedienen', lua: `local teil = script.Parent
local klick = Instance.new("ClickDetector")
klick.MaxActivationDistance = 40
klick.Parent = teil

klick.MouseClick:Connect(function(spieler)
	print(spieler.Name, "hat geklickt")
	for i = 1, 8 do
		local kugel = Instance.new("Part")
		kugel.Shape = Enum.PartType.Ball
		kugel.Size = Vector3.one * 1.2
		kugel.Color = Color3.fromHSV(i / 8, 0.8, 1)
		kugel.Position = teil.Position + Vector3.new(0, teil.Size.Y / 2 + 1, 0)
		kugel.AssemblyLinearVelocity = Vector3.new(math.random(-20, 20), 50, math.random(-20, 20))
		kugel.Parent = workspace
		game:GetService("Debris"):AddItem(kugel, 6)
	end
end)`, cpp: k => akteur(k, UP('int32', 'Anzahl', '8'), `
    virtual void NotifyActorOnClicked(FKey Taste) override
    {
        for (int32 i = 0; i < Anzahl; i++)
        {
            const FVector Ort = GetActorLocation() + FVector(0.f, 0.f, 120.f + i * 30.f);
            AStaticMeshActor* Kugel = GetWorld()->SpawnActor<AStaticMeshActor>(Ort, FRotator::ZeroRotator);
            Kugel->SetMobility(EComponentMobility::Movable);
            UStaticMeshComponent* Netz = Kugel->GetStaticMeshComponent();
            Netz->SetStaticMesh(LoadObject<UStaticMesh>(nullptr, TEXT("/Engine/BasicShapes/Sphere")));
            Kugel->SetActorScale3D(FVector(0.3f));
            Netz->SetSimulatePhysics(true);
            Netz->AddImpulse(FVector(FMath::FRandRange(-300.f, 300.f), FMath::FRandRange(-300.f, 300.f), 900.f), NAME_None, true);
            Kugel->SetLifeSpan(6.f);
        }
    }`, 'AActor', '#include "Engine/StaticMeshActor.h"\n') },
  { n: 'Förderband', s: 'Schiebt alles, was daraufliegt.', k: 'Foerderband', gr: 'Bewegung', teil: { mat: 'DiamondPlate', farbe: '#5b6066' }, lua: `local teil = script.Parent
local TEMPO = 14

-- Ein verankertes Teil mit Tempo schiebt alles, was es berührt
teil.AssemblyLinearVelocity = teil.CFrame.LookVector * TEMPO`, cpp: k => akteur(k, UP('float', 'Tempo', '350.f') + '\n' + TICK.replace('@', k), `
    virtual void Tick(float DeltaTime) override
    {
        Super::Tick(DeltaTime);
        // Was liegt auf dem Band?
        TArray<FOverlapResult> Oben;
        const FVector Mitte = GetActorLocation() + FVector(0.f, 0.f, 40.f);
        const FVector Halb = GetActorScale3D() * 50.f + FVector(0.f, 0.f, 40.f);
        GetWorld()->OverlapMultiByChannel(Oben, Mitte, GetActorQuat(), ECC_WorldDynamic, FCollisionShape::MakeBox(Halb));
        for (const FOverlapResult& O : Oben)
        {
            AActor* Ding = O.GetActor();
            if (Ding && Ding != this && (O.GetComponent()->IsSimulatingPhysics() || Cast<APawn>(Ding)))
            {
                Ding->AddActorWorldOffset(GetActorForwardVector() * Tempo * DeltaTime, true);
            }
        }
    }`) },
  { n: 'Lampe mit Taste', s: 'Schaltet Lichter an diesem Teil mit L an und aus.', k: 'Lampe', gr: 'Bedienen', licht: true, lua: `local teil = script.Parent
local hinweis = Instance.new("ProximityPrompt")
hinweis.ActionText = "Licht"
hinweis.KeyboardKeyCode = Enum.KeyCode.L
hinweis.Parent = teil

local an = true
hinweis.Triggered:Connect(function()
	an = not an
	for _, kind in teil:GetDescendants() do
		if kind:IsA("Light") then
			kind.Enabled = an
		end
	end
	teil.Material = if an then Enum.Material.Neon else Enum.Material.SmoothPlastic
end)`, cpp: k => akteur(k, TICK.replace('@', k), `
    virtual void Tick(float DeltaTime) override
    {
        Super::Tick(DeltaTime);
        APlayerController* PC = GetWorld()->GetFirstPlayerController();
        if (PC->WasInputKeyJustPressed(EKeys::L))
        {
            TArray<ULightComponent*> Lichter;
            GetComponents<ULightComponent>(Lichter);
            for (ULightComponent* Licht : Lichter)
            {
                Licht->ToggleVisibility();
            }
        }
    }`, 'AActor', '#include "Components/PointLightComponent.h"\n') },
];
/** leeres Skript je Ort */
export const leer = { script: n => `-- läuft auf dem Server, sobald das Spiel startet\nlocal teil = script.Parent\n\nprint("Hallo von " .. script.Name)\n`, lokal: () => `-- läuft auf dem Gerät des Spielers\nlocal Players = game:GetService("Players")\nlocal spieler = Players.LocalPlayer\n\nprint("Hallo", spieler.Name)\n`, modul: n => `local ${n} = {}\n\nfunction ${n}.gruss(name)\n\treturn "Hallo " .. name\nend\n\nreturn ${n}\n` };
export const KLASSEN = {
  Actor: ['Etwas in der Welt', n => akteur(n, `    A${n}()\n    {\n        PrimaryActorTick.bCanEverTick = true;\n    }\n`, `
    virtual void BeginPlay() override
    {
        Super::BeginPlay();
        UE_LOG(LogTemp, Display, TEXT("Hallo von %s"), *GetName());
    }

    virtual void Tick(float DeltaTime) override
    {
        Super::Tick(DeltaTime);
    }`)],
  Character: ['Figur, die läuft und springt', n => `#include "CoreMinimal.h"
#include "GameFramework/Character.h"
#include "GameFramework/SpringArmComponent.h"
#include "Camera/CameraComponent.h"

UCLASS()
class A${n} : public ACharacter
{
    GENERATED_BODY()

public:
    UPROPERTY(VisibleAnywhere)
    USpringArmComponent* Arm;

    UPROPERTY(VisibleAnywhere)
    UCameraComponent* Kamera;

    A${n}()
    {
        Arm = CreateDefaultSubobject<USpringArmComponent>(TEXT("Arm"));
        Arm->SetupAttachment(RootComponent);
        Arm->TargetArmLength = 400.f;
        Arm->bUsePawnControlRotation = true;

        Kamera = CreateDefaultSubobject<UCameraComponent>(TEXT("Kamera"));
        Kamera->SetupAttachment(Arm);

        bUseControllerRotationYaw = false;
        GetCharacterMovement()->bOrientRotationToMovement = true;
        GetCharacterMovement()->MaxWalkSpeed = 600.f;
        GetCharacterMovement()->JumpZVelocity = 700.f;
    }

    virtual void SetupPlayerInputComponent(UInputComponent* Eingabe) override
    {
        Super::SetupPlayerInputComponent(Eingabe);
        Eingabe->BindAxis("MoveForward", this, &A${n}::Vor);
        Eingabe->BindAxis("MoveRight", this, &A${n}::Rechts);
        Eingabe->BindAxis("Turn", this, &APawn::AddControllerYawInput);
        Eingabe->BindAxis("LookUp", this, &APawn::AddControllerPitchInput);
        Eingabe->BindAction("Jump", IE_Pressed, this, &ACharacter::Jump);
        Eingabe->BindAction("Jump", IE_Released, this, &ACharacter::StopJumping);
    }

    void Vor(float Wert)
    {
        const FRotator Blick(0.f, GetControlRotation().Yaw, 0.f);
        AddMovementInput(FRotationMatrix(Blick).GetUnitAxis(EAxis::X), Wert);
    }

    void Rechts(float Wert)
    {
        const FRotator Blick(0.f, GetControlRotation().Yaw, 0.f);
        AddMovementInput(FRotationMatrix(Blick).GetUnitAxis(EAxis::Y), Wert);
    }
};`],
  GameMode: ['Spielregeln', n => `#include "CoreMinimal.h"
#include "GameFramework/GameModeBase.h"

UCLASS()
class A${n} : public AGameModeBase
{
    GENERATED_BODY()

public:
    UPROPERTY(EditAnywhere, BlueprintReadWrite)
    int32 Punkte = 0;

    virtual void BeginPlay() override
    {
        Super::BeginPlay();
        UE_LOG(LogTemp, Display, TEXT("Das Spiel beginnt"));
    }

    void PunktDazu(int32 Anzahl)
    {
        Punkte += Anzahl;
    }
};`],
  Projektil: ['Geschoss, das fliegt und trifft', n => akteur(n, `    UPROPERTY(VisibleAnywhere)
    USphereComponent* Kugel;

    UPROPERTY(VisibleAnywhere)
    UProjectileMovementComponent* Flug;

    A${n}()
    {
        Kugel = CreateDefaultSubobject<USphereComponent>(TEXT("Kugel"));
        Kugel->InitSphereRadius(12.f);
        Kugel->SetCollisionProfileName(TEXT("BlockAllDynamic"));
        Kugel->OnComponentHit.AddDynamic(this, &A${n}::Treffer);
        RootComponent = Kugel;

        Flug = CreateDefaultSubobject<UProjectileMovementComponent>(TEXT("Flug"));
        Flug->InitialSpeed = 2500.f;
        Flug->MaxSpeed = 2500.f;
        Flug->bShouldBounce = true;
        InitialLifeSpan = 4.f;
    }
`, `
    UFUNCTION()
    void Treffer(UPrimitiveComponent* Selbst, AActor* Anderer, UPrimitiveComponent* Teil, FVector Stoss, const FHitResult& Hit)
    {
        if (Teil && Teil->IsSimulatingPhysics())
        {
            Teil->AddImpulseAtLocation(GetVelocity() * 20.f, GetActorLocation());
        }
        Destroy();
    }`, 'AActor', '#include "Components/SphereComponent.h"\n#include "GameFramework/ProjectileMovementComponent.h"\n')],
  Component: ['Baustein, den man an Akteure hängt', n => `#include "CoreMinimal.h"
#include "Components/ActorComponent.h"

UCLASS(ClassGroup = (Custom), meta = (BlueprintSpawnableComponent))
class U${n} : public UActorComponent
{
    GENERATED_BODY()

public:
    UPROPERTY(EditAnywhere)
    float Leben = 100.f;

    U${n}()
    {
        PrimaryComponentTick.bCanEverTick = false;
    }

    void Verletze(float Menge)
    {
        Leben = FMath::Max(0.f, Leben - Menge);
        if (Leben <= 0.f)
        {
            GetOwner()->Destroy();
        }
    }
};`],
  Leer: ['Leere Datei', () => '#include "CoreMinimal.h"\n'],
};

// Bausätze zum Einfügen ---------------------------------------------------------------------------------------------------
const wd = (n, p, g, o = {}) => teil({ name: n, p, g, mat: 'Brick', farbe: '#b9826a', ...o });
/** je Eintrag {teile, dinge, gruppen, lua, cpp}: um den Nullpunkt gebaut, steht auf y = 0 */
export const BAUSATZ = {
  baum: ['Baum', () => { const g = gruppe('Baum'), t = [teil({ form: 'zylinder', name: 'Stamm', p: [0, 4, 0], g: [1.8, 8, 1.8], farbe: '#6d4a2f', mat: 'Wood' })]; for (const [x, y, z, s] of [[0, 10, 0, 8], [2.4, 8.6, 1, 5.5], [-2.2, 8.8, -1.2, 5.8], [.3, 12.6, .4, 5.4]]) t.push(teil({ form: 'kugel', name: 'Krone', p: [x, y, z], g: [s, s, s], farbe: '#4f8f3a', mat: 'LeafyGrass' })); return { gruppen: [g], teile: t.map(o => ({ ...o, gruppe: g.id })) }; }],
  tanne: ['Tanne', () => { const g = gruppe('Tanne'), t = [teil({ form: 'zylinder', name: 'Stamm', p: [0, 1.5, 0], g: [1.4, 3, 1.4], farbe: '#5b3d26', mat: 'Wood' })]; [[4.5, 5, 7.4], [7.6, 4.6, 5.8], [10.4, 4.4, 4]].forEach(([y, h, w]) => t.push(teil({ form: 'kegel', name: 'Zweige', p: [0, y, 0], g: [w, h, w], farbe: '#2f6b3a', mat: 'LeafyGrass' }))); return { gruppen: [g], teile: t.map(o => ({ ...o, gruppe: g.id })) }; }],
  haus: ['Haus mit Tür', () => { const g = gruppe('Haus'), W = 24, D = 20, H = 12, t = [wd('Boden', [0, .25, 0], [W, .5, D], { mat: 'WoodPlanks', farbe: '#a07a52' }), wd('Rückwand', [0, H / 2, D / 2 - .5], [W, H, 1]), wd('Seite links', [-W / 2 + .5, H / 2, 0], [1, H, D]), wd('Seite rechts', [W / 2 - .5, H / 2, 0], [1, H, D]), wd('Vorne links', [-7.25, H / 2, -D / 2 + .5], [9.5, H, 1]), wd('Vorne rechts', [7.25, H / 2, -D / 2 + .5], [9.5, H, 1]), wd('Sturz', [0, 10, -D / 2 + .5], [5, 4, 1]), teil({ form: 'rampe', name: 'Dach vorn', p: [0, H + 3, -5.5], g: [W + 3, 6, 11], r: [0, 0, 0], mat: 'RoofShingles', farbe: '#8e3f2f' }), teil({ form: 'rampe', name: 'Dach hinten', p: [0, H + 3, 5.5], g: [W + 3, 6, 11], r: [0, 180, 0], mat: 'RoofShingles', farbe: '#8e3f2f' })], tuer = wd('Tür', [0, 4, -D / 2 + .5], [5, 8, .6], { mat: 'Wood', farbe: '#5a3a22' }), lampe = teil({ form: 'kugel', name: 'Lampe', p: [0, 10.6, 0], g: [1.2, 1.2, 1.2], mat: 'Neon', farbe: '#ffe2a8' }); t.push(tuer, lampe); return { gruppen: [g], teile: t.map(o => ({ ...o, gruppe: g.id })), dinge: [ding('PointLight', lampe.id, { Color: '#ffd9a0', Range: 26, Brightness: 2 })], verhalten: [[tuer.id, 'Tür mit E']] }; }],
  laterne: ['Laterne', () => { const g = gruppe('Laterne'), k = teil({ form: 'kugel', name: 'Licht', p: [0, 11.3, 0], g: [2, 2, 2], mat: 'Neon', farbe: '#ffe2a8' }); return { gruppen: [g], teile: [teil({ form: 'zylinder', name: 'Mast', p: [0, 5.2, 0], g: [.6, 10.4, .6], mat: 'Metal', farbe: '#2f3338' }), teil({ form: 'zylinder', name: 'Fuß', p: [0, .4, 0], g: [2, .8, 2], mat: 'Metal', farbe: '#2f3338' }), k].map(o => ({ ...o, gruppe: g.id })), dinge: [ding('PointLight', k.id, { Color: '#ffd9a0', Range: 45, Brightness: 3 })] }; }],
  lagerfeuer: ['Lagerfeuer', () => { const g = gruppe('Lagerfeuer'), t = [0, 60, 120].map(r => teil({ form: 'zylinder', name: 'Scheit', p: [0, .6, 0], g: [.8, 5, .8], r: [90, r, 0], mat: 'Wood', farbe: '#5b3d26' })); for (let i = 0; i < 8; i++) t.push(teil({ form: 'kugel', name: 'Stein', p: [Math.cos(i * .785) * 3.4, .5, Math.sin(i * .785) * 3.4], g: [1.4, 1.4, 1.4], mat: 'Slate', farbe: '#77767a' })); return { gruppen: [g], teile: t.map(o => ({ ...o, gruppe: g.id })), dinge: [ding('Fire', t[0].id, { Size: 7 }), ding('PointLight', t[0].id, { Color: '#ff9a3d', Range: 32, Brightness: 3 }), ding('Sound', t[0].id, { SoundId: 'feuer', Volume: .5 })] }; }],
  auto: ['Auto zum Fahren', () => ({ teile: [teil({ form: 'auto', name: 'Auto', p: [0, 2.7, 0], farbe: '#d5342b' })] })],
  gegner: ['Gegner', () => { const f = teil({ form: 'figur', name: 'Gegner', p: [0, 3, 0], farbe: '#7a2a2a', farbe2: '#26262b', haut: '#8fae6a', hum: { hp: 60, tempo: 13 } }); return { teile: [f], verhalten: [[f.id, 'Gegner, der dich jagt']] }; }],
  bewohner: ['Bewohner', () => { const f = teil({ form: 'figur', name: 'Bewohner', p: [0, 3, 0], farbe: '#3f7ad0' }); return { teile: [f], verhalten: [[f.id, 'Läuft umher']] }; }],
  kisten: ['Kistenturm', () => { const t = []; for (let y = 0; y < 4; y++) for (let x = 0; x < 4 - y; x++) t.push(teil({ name: 'Kiste', p: [(x - (3 - y) / 2) * 3.1, 1.5 + y * 3, 0], g: [3, 3, 3], anker: false, mat: 'WoodPlanks', farbe: '#c08b52' })); const g = gruppe('Kistenturm'); return { gruppen: [g], teile: t.map(o => ({ ...o, gruppe: g.id })) }; }],
  bruecke: ['Hängebrücke', () => { const g = gruppe('Hängebrücke', { art: 'Folder' }), a = teil({ name: 'Pfeiler A', p: [-16, 4, 0], g: [3, 8, 6], mat: 'Slate', farbe: '#7b7d82' }), b = teil({ name: 'Pfeiler B', p: [16, 4, 0], g: [3, 8, 6], mat: 'Slate', farbe: '#7b7d82' }), t = [a], d = []; for (let i = 0; i < 9; i++) t.push(teil({ name: 'Brett ' + (i + 1), p: [-12.8 + i * 3.2, 7.6, 0], g: [2.9, .5, 5], anker: false, mat: 'WoodPlanks', farbe: '#9a6b3f', phys: [1.5, .8, 0] })); t.push(b); for (let i = 0; i < t.length - 1; i++) { const l = t[i], r = t[i + 1], x = i === 0 ? 1.5 : 1.45, y = i === 0 ? 3.6 : 0; d.push(ding('BallSocketConstraint', l.id, { B: r.id, ort: [x + .15, y, -2] }), ding('BallSocketConstraint', l.id, { B: r.id, ort: [x + .15, y, 2] })); } return { gruppen: [g], teile: t.map(o => ({ ...o, gruppe: g.id })), dinge: d }; }],
  pendel: ['Pendel', () => { const g = gruppe('Pendel', { art: 'Folder' }), a = teil({ name: 'Aufhängung', p: [0, 18, 0], g: [4, 1, 4], mat: 'Metal', farbe: '#3a3f45' }), k = teil({ form: 'kugel', name: 'Abrissbirne', p: [9, 9, 0], g: [5, 5, 5], anker: false, mat: 'Metal', farbe: '#2b2d31', phys: [4, .3, .2] }); return { gruppen: [g], teile: [a, k].map(o => ({ ...o, gruppe: g.id })), dinge: [ding('RopeConstraint', a.id, { B: k.id, Length: 12.8, ort: [0, -.5, 0], Thickness: .4, Color: '#30343a' })] }; }],
  drehtuer: ['Drehtür', () => { const g = gruppe('Drehtür', { art: 'Folder' }), a = teil({ name: 'Rahmen', p: [-3, 4.5, 0], g: [1, 9, 1], mat: 'Metal', farbe: '#3a3f45' }), t = teil({ name: 'Türblatt', p: [.2, 4.5, 0], g: [5, 8, .5], anker: false, mat: 'Wood', farbe: '#8a5a34' }); return { gruppen: [g], teile: [a, t].map(o => ({ ...o, gruppe: g.id })), dinge: [ding('HingeConstraint', a.id, { B: t.id, ort: [.6, 0, 0], achse: 'Y' })] }; }],
  windrad: ['Windrad mit Motor', () => { const g = gruppe('Windrad', { art: 'Folder' }), m = teil({ form: 'zylinder', name: 'Mast', p: [0, 12, 0], g: [2, 24, 2], mat: 'SmoothPlastic', farbe: '#f2f2f2' }), f = [0, 1].map(i => teil({ name: 'Flügel ' + (i + 1), p: [0, 23, -2.2], g: i ? [2, 20, .4] : [20, 2, .4], anker: false, mat: 'SmoothPlastic', farbe: '#ffffff' })); return { gruppen: [g], teile: [m, ...f].map(o => ({ ...o, gruppe: g.id })), dinge: [ding('HingeConstraint', m.id, { B: f[0].id, ort: [0, 11, -2.2], achse: 'Z', ActuatorType: 'Motor', AngularVelocity: 1.5 }), ding('WeldConstraint', f[0].id, { B: f[1].id })] }; }],
  fahne: ['Fahne', () => { const m = teil({ form: 'zylinder', name: 'Fahnenmast', p: [0, 8, 0], g: [.5, 16, .5], mat: 'Metal', farbe: '#c9ccd1' }); return { teile: [m], dinge: [ding('Cloth', m.id, { breit: 8, hoch: 5, Color: '#c4281c' })] }; }],
  sprungfeld: ['Sprungfeld', () => { const t = teil({ form: 'zylinder', name: 'Sprungfeld', p: [0, .4, 0], g: [7, .8, 7], mat: 'Neon', farbe: '#4aa3ff' }); return { teile: [t], verhalten: [[t.id, 'Sprungfeld']] }; }],
  schwert: ['Schwert (Werkzeug)', () => { const g = gruppe('Schwert', { art: 'Tool', tip: 'Klicken zum Schlagen' }), h = teil({ name: 'Handle', p: [0, 2, 0], g: [.5, 4.4, .25], anker: false, mat: 'Metal', farbe: '#d8dde4', gruppe: g.id }); return { gruppen: [g], teile: [h], lua: [S(g.id, 'Schlag', `local tool = script.Parent
local griff = tool:WaitForChild("Handle")
local SCHADEN = 25
local schlaegt = false

tool.Activated:Connect(function()
	if schlaegt then return end
	schlaegt = true
	local ton = Instance.new("Sound")
	ton.SoundId = "klang://wusch"
	ton.Parent = griff
	ton:Play()

	-- Alles treffen, was in einem Kasten vor der Figur steht
	local ich = tool.Parent
	local regeln = OverlapParams.new()
	regeln.FilterType = Enum.RaycastFilterType.Exclude
	regeln.FilterDescendantsInstances = { ich }
	local ort = ich:GetPivot() * CFrame.new(0, 0, -3)
	local getroffen = {}
	for _, teil in workspace:GetPartBoundsInBox(ort, Vector3.new(7, 6, 8), regeln) do
		local humanoid = teil.Parent:FindFirstChildOfClass("Humanoid")
		if humanoid and not getroffen[humanoid] then
			getroffen[humanoid] = true
			humanoid:TakeDamage(SCHADEN)
		end
	end
	task.wait(0.4)
	schlaegt = false
end)`)] }; }],
};

// Vorlagen -----------------------------------------------------------------------------------------------------------------
const v = (P, id, n) => { const V = VERHALTEN.find(x => x.n === n); P.lua.push(S(id, V.k, V.lua)); const o = P.teile.find(t => t.id === id); if (!P.cpp.some(c => c.name === V.k)) P.cpp.push(C(V.k, V.cpp(V.k))); o.klasse = 'A' + V.k; if (V.teil) Object.assign(o, V.teil, { farbe: o.farbe === '#a3a2a5' ? V.teil.farbe || o.farbe : o.farbe }); return o; };
export const verhalten = v;
/** Code, der einen Film aus der Zeitleiste startet. a: 'beruehr' oder 'taste'. Gibt das neue Skript der eingestellten Sprache zurück */
export function filmstart(P, id, film, a) {
  let o = P.teile.find(t => t.id === id); const spieler = Film.brauchtSpieler(film), ken = matkennung(film.name), taste = a === 'taste', w = Film.weg(P, id), einmal = spieler || film.schleife, kette = (i => { const L = [id]; while (i) { L.push(i); i = P.gruppen.find(g => g.id === i)?.an; } return L; })(o.gruppe), bewegt = film.spuren.some(s => s.was === 'p' && kette.includes(s.ziel)), wort = o.form === 'figur' ? '.Head' : o.form === 'auto' ? '.PrimaryPart' : '';
  const kopf = `local ReplicatedStorage = game:GetService("ReplicatedStorage")\n${taste ? '' : 'local Players = game:GetService("Players")\n'}local Filme = require(ReplicatedStorage:WaitForChild("Filme"))\n\nlocal film = ${Film.luauName(film)}\nlocal teil = ${spieler ? w.code.replace(/:FindFirstChild\(/g, ':WaitForChild(') : 'script.Parent'}${wort}\n`;
  const lua = kopf + (taste ? `
local hinweis = Instance.new("ProximityPrompt")
hinweis.ActionText = "Los"
hinweis.ObjectText = teil.Name
${bewegt ? `
-- Der Film bewegt das Teil. Der Hinweis hängt deshalb an einem Punkt, der stehen bleibt.
local punkt = Instance.new("Attachment")
punkt.Parent = workspace.Terrain
punkt.WorldPosition = teil.Position
hinweis.Parent = punkt` : 'hinweis.Parent = teil'}
${einmal ? `
hinweis.Triggered:Connect(function()
	if not film.IsPlaying then
		film:Play()
	end
end)` : `
-- einmal E spielt vorwärts, noch einmal E spielt zurück
local vorwaerts = true
hinweis.Triggered:Connect(function()
	if vorwaerts then
		film:Play()
	else
		film:PlayReverse()
	end
	vorwaerts = not vorwaerts
end)`}` : spieler ? `
teil.Touched:Connect(function(treffer)
	if treffer.Parent == Players.LocalPlayer.Character and not film.IsPlaying then
		film:Play()
	end
end)` : `
teil.Touched:Connect(function(treffer)
	local spieler = Players:GetPlayerFromCharacter(treffer.Parent)
	if spieler and not film.IsPlaying then
		film:Play()
	end
end)`), ls = S(spieler ? '@Spieler' : id, 'Film' + ken, (w.viele ? `-- Achtung: Es gibt mehrere Teile mit dem Namen ${o.name}. Gib diesem hier einen eigenen Namen.\n` : '') + lua, spieler ? 'lokal' : 'script'); if (spieler) ls.code = ls.code.replace(/kind\((.*), "(.*)", \d+\)/, '$1:WaitForChild("$2")'); P.lua.push(ls);
  const k = 'Start' + ken.replace(/_/g, ''), n = P.cpp.some(c => c.name === k) ? frei2(P, k) : k; if (o.klasse || ['figur', 'auto', 'start'].includes(o.form)) { const b = teil('block', 'Auslöser ' + film.name, [...o.p], o.g.map(x => x + (taste ? 1 : 2)), '#ffd43b', { durch: 1, fest: false, gruppe: o.gruppe || '' }); b.r = [...o.r]; P.teile.push(b); o = b; } o.klasse = 'A' + n; const fest = o.fest !== false;
  const c = C(n, akteur(n, `    UPROPERTY()\n    ULevelSequencePlayer* Spieler = nullptr;\n${taste ? UP('float', 'Reichweite', '350.f') + '\n    FVector Ort;\n' + (einmal ? '' : '    bool bVorwaerts = true;\n') + '\n' + TICK.replace('@', n) : ''}`, `
    virtual void BeginPlay() override
    {
        Super::BeginPlay();
        ULevelSequence* Film = LoadObject<ULevelSequence>(nullptr, TEXT("/Game/Cinematics/LS_${ken}"));
        ALevelSequenceActor* Akteur = nullptr;
        Spieler = ULevelSequencePlayer::CreateLevelSequencePlayer(GetWorld(), Film, FMovieSceneSequencePlaybackSettings(), Akteur);
${taste ? '        Ort = GetActorLocation();\n' : ''}    }

${taste ? `    virtual void Tick(float DeltaTime) override
    {
        Super::Tick(DeltaTime);
        APlayerController* PC = GetWorld()->GetFirstPlayerController();
        const float Abstand = FVector::Dist(PC->GetPawn()->GetActorLocation(), Ort);
        if (Abstand > Reichweite)
        {
            return;
        }
        GEngine->AddOnScreenDebugMessage(3, 0.1f, FColor::White, TEXT("E: ${film.name.replace(/[\\"]/g, '')}"));
        if (PC->WasInputKeyJustPressed(EKeys::E))
        {
${einmal ? '            Spieler->Play();' : `            // einmal E spielt vorwärts, noch einmal E spielt zurück
            if (bVorwaerts)
            {
                Spieler->Play();
            }
            else
            {
                Spieler->PlayReverse();
            }
            bVorwaerts = !bVorwaerts;`}
        }
    }` : fest ? `    // festes Teil: Zusammenstoß
    virtual void NotifyHit(UPrimitiveComponent* MyComp, AActor* Other, UPrimitiveComponent* OtherComp, bool bSelfMoved, FVector HitLocation, FVector HitNormal, FVector NormalImpulse, const FHitResult& Hit) override
    {
        if (Cast<APawn>(Other) && !Spieler->IsPlaying())
        {
            Spieler->Play();
        }
    }` : `    // durchlässiges Teil: jemand geht hinein
    virtual void NotifyActorBeginOverlap(AActor* Other) override
    {
        Super::NotifyActorBeginOverlap(Other);
        if (Cast<APawn>(Other) && !Spieler->IsPlaying())
        {
            Spieler->Play();
        }
    }`}`, 'AActor', `${taste ? '#include "Engine/Engine.h"\n' : ''}#include "GameFramework/Pawn.h"\n#include "LevelSequence.h"\n#include "LevelSequencePlayer.h"\n#include "LevelSequenceActor.h"\n`)); P.cpp.push(c); return P.lang === 'cpp' ? c : ls;
}
const frei2 = (P, k) => { let i = 2; while (P.cpp.some(c => c.name === k + i)) i++; return k + i; };
/** Bausatz an eine Stelle setzen */
export function setze(P, name, p, r = 0) {
  const B = BAUSATZ[name][1](), c = Math.cos(r * Math.PI / 180), s = Math.sin(r * Math.PI / 180); for (const o of B.teile) { o.p = [p[0] + o.p[0] * c + o.p[2] * s, p[1] + o.p[1], p[2] - o.p[0] * s + o.p[2] * c].map(x => Math.round(x * 1000) / 1000); o.r = [o.r[0], o.r[1] + r, o.r[2]]; P.teile.push(o); } P.gruppen.push(...(B.gruppen || [])); P.dinge.push(...(B.dinge || [])); P.lua.push(...(B.lua || [])); for (const [id, n] of B.verhalten || []) v(P, id, n); return B;
}
const flach = (P, art, seed, hoch, wasser) => { const g = new Gelaende(); g.erzeuge(art, seed, hoch, wasser); P.gelaende = g.text(); return g; };
const HUD = `#include "CoreMinimal.h"
#include "GameFramework/HUD.h"
#include "Engine/Canvas.h"
`;
export const VORLAGEN = [
  { n: 'Leere Welt', s: 'Eine Grundplatte und dein Startpunkt.', bau: () => neu('Leere Welt', [boden(), start()]) },
  { n: 'Landschaft', s: 'Hügel, Wasser, Bäume, ein Haus und ein Lagerfeuer.', bau() { const P = neu('Landschaft', [], { zeit: 16.2 }); const g = flach(P, 'huegel', 4, 1, true); P.licht.fx = { Atmosphere: { Density: .32, Haze: 1.2 }, Clouds: { Cover: .55 }, SunRaysEffect: {} }; const h = (x, z) => g.hoehe(x, z) ?? 0; let sx = 0, sz = 0; for (let i = 0; i < 400; i++) { const x = (i * 37 % 160) - 80, z = (i * 59 % 160) - 80, y = h(x, z); if (y > 3 && Math.abs(h(x + 14, z) - y) < 1.6 && Math.abs(h(x, z + 14) - y) < 1.6 && Math.abs(h(x - 14, z) - y) < 1.6) { sx = x; sz = z; break; } } P.teile.push(start([sx, h(sx, sz) + .6, sz])); setze(P, 'haus', [sx + 4, h(sx + 4, sz - 30) + .2, sz - 34], 180); setze(P, 'lagerfeuer', [sx - 10, h(sx - 10, sz - 10), sz - 10]); P.pflanzen = bewachse(g, { baum: .17, birke: .1, tanne: .13, busch: .26, blumen: .28, hochgras: .14, farn: .12, pilz: .12, sonnenblume: .05, fels: .14, steine: .25, stamm: .3, stumpf: .2, schilf: .6, seerose: .7 }, { samen: 11, frei: [[sx, sz, 17], [sx + 4, sz - 34, 21], [sx + 3, sz - 14, 15], [sx - 10, sz - 10, 7], [sx + 9, sz - 6, 6]] }); setze(P, 'bewohner', [sx + 9, h(sx + 9, sz - 6) + .5, sz - 6]); return P; } },
  { n: 'Physik-Spielplatz', s: 'Hängebrücke, Pendel, Kistenturm, Windrad und Drehtür zum Umwerfen.', bau() { const P = neu('Physik-Spielplatz', [boden({ mat: 'Concrete', farbe: '#8d9096' }), start([0, .5, 26])], { zeit: 15 }); setze(P, 'kisten', [0, 0, -6]); setze(P, 'pendel', [0, 0, -16]); setze(P, 'bruecke', [-34, 0, -10], 90); setze(P, 'windrad', [32, 0, -24]); setze(P, 'drehtuer', [20, 0, 6]); setze(P, 'fahne', [-12, 0, 8]); setze(P, 'sprungfeld', [14, 0, 20]); for (let i = 0; i < 9; i++) P.teile.push(teil({ name: 'Domino ' + (i + 1), p: [-18 + i * 2.6, 3, 16], g: [.8, 6, 3], anker: false, farbe: ['#e2332a', '#ffd43b', '#2352e8'][i % 3], mat: 'SmoothPlastic' })); const f = P.teile.push(teil({ form: 'rampe', name: 'Rampe', p: [30, 3, 24], g: [10, 6, 16], mat: 'WoodPlanks', farbe: '#b07a45' })); P.teile.push(teil({ form: 'kugel', name: 'Rollkugel', p: [30, 9, 30], g: [4, 4, 4], anker: false, mat: 'Rubber', farbe: '#f57c1f', phys: [.4, .6, .8] })); P.lua.push(S('@SSS', 'Kanone', `-- Klick irgendwohin: eine Kugel fliegt los
local Players = game:GetService("Players")
local Debris = game:GetService("Debris")
local RS = game:GetService("ReplicatedStorage")
local schuss = Instance.new("RemoteEvent")
schuss.Name = "Schuss"
schuss.Parent = RS

schuss.OnServerEvent:Connect(function(spieler, richtung)
	local kopf = spieler.Character and spieler.Character:FindFirstChild("Head")
	if not kopf then return end
	local kugel = Instance.new("Part")
	kugel.Shape = Enum.PartType.Ball
	kugel.Size = Vector3.one * 2.4
	kugel.Color = Color3.fromHSV(math.random(), 0.8, 1)
	kugel.CustomPhysicalProperties = PhysicalProperties.new(3, 0.3, 0.4)
	kugel.Position = kopf.Position + richtung * 5
	kugel.AssemblyLinearVelocity = richtung * 130
	kugel.Parent = workspace
	Debris:AddItem(kugel, 12)
end)`), S('@Spieler', 'Zielen', `local RS = game:GetService("ReplicatedStorage")
local maus = game:GetService("Players").LocalPlayer:GetMouse()
local schuss = RS:WaitForChild("Schuss")

maus.Button1Down:Connect(function()
	schuss:FireServer(maus.UnitRay.Direction)
end)`, 'lokal')); P.cpp.push(C('Kugel', KLASSEN.Projektil[1]('Kugel').replace('Teil->AddImpulseAtLocation(GetVelocity() * 20.f, GetActorLocation());\n        }\n        Destroy();', 'Teil->AddImpulseAtLocation(GetVelocity() * 60.f, GetActorLocation());\n        }')), C('Held', `#include "Kugel.h"
` + KLASSEN.Character[1]('Held').replace('IE_Released, this, &ACharacter::StopJumping);', 'IE_Released, this, &ACharacter::StopJumping);\n        Eingabe->BindAction("Fire", IE_Pressed, this, &AHeld::Schiesse);').replace('    void Vor(', `    // Linke Maustaste: eine Kugel fliegt in Blickrichtung
    void Schiesse()
    {
        const FRotator Blick = GetControlRotation();
        const FVector Ort = GetActorLocation() + FVector(0.f, 0.f, 50.f) + Blick.Vector() * 120.f;
        GetWorld()->SpawnActor<AKugel>(Ort, Blick);
    }

    void Vor(`))); return P; } },
  { n: 'Autorennen', s: 'Eine Rundstrecke mit Auto, Rundenzeit und Rampen.', bau() { const P = neu('Autorennen', [boden({ g: [420, 16, 420] }), ...[[209, 0, 2, 420], [-209, 0, 2, 420], [0, 209, 420, 2], [0, -209, 420, 2]].map(([x, z, b, t]) => teil({ name: 'Rand', p: [x, 25, z], g: [b, 50, t], durch: 1, schatten: false }))], { zeit: 15.6 }); P.licht.fx = { Atmosphere: { Density: .28, Haze: 1.5 }, Clouds: { Cover: .4 }, SunRaysEffect: { Intensity: .2 }, BloomEffect: { Intensity: .8 } }; const g = gruppe('Strecke', { art: 'Folder' }); P.gruppen.push(g); const N = 40, A = 92, B = 62, w = 26, pt = a => [Math.cos(a) * A, Math.sin(a) * B]; for (let i = 0; i < N; i++) { const a = i / N * Math.PI * 2, b = (i + 1) / N * Math.PI * 2, [x, z] = pt(a), [u, q] = pt(b), l = Math.hypot(u - x, q - z), r = Math.atan2(x - u, z - q) * 180 / Math.PI; P.teile.push(teil({ name: 'Straße', p: [(x + u) / 2, .1 + (i % 2) * .02, (z + q) / 2], g: [w, .3, l + 5], r: [0, r, 0], mat: 'Asphalt', farbe: '#4a4c50', gruppe: g.id })); for (const s of [-1, 1]) { const nx = Math.cos(r * Math.PI / 180), nz = -Math.sin(r * Math.PI / 180); P.teile.push(teil({ name: 'Randstein', p: [(x + u) / 2 + nx * s * (w / 2 + .5), .5, (z + q) / 2 + nz * s * (w / 2 + .5)], g: [1, 1, l + (s > 0 ? 1.6 : -.6)], r: [0, r, 0], mat: 'Concrete', farbe: i % 2 ? '#e8e8e8' : '#d23b30', gruppe: g.id })); } } P.teile.push(start([A + 5, .5, 34], 0)); setze(P, 'auto', [A, 0, 14], 0); const ziel = teil({ name: 'Ziel', p: [A, 6, -4], g: [w, 12, 2], fest: false, durch: .9, mat: 'SmoothPlastic', farbe: '#ffd43b' }), halb = teil({ name: 'Halbzeit', p: [-A, 6, 0], g: [w, 12, 2], fest: false, durch: .92, mat: 'SmoothPlastic', farbe: '#4aa3ff' }); P.teile.push(ziel, halb); for (const s of [-1, 1]) P.teile.push(teil({ name: 'Zielpfosten', p: [A + s * 14.5, 7, -4], g: [1.5, 14, 1.5], mat: 'Metal', farbe: '#2b2d31' })); const bn = teil({ name: 'Banner', p: [A, 14.5, -4], g: [31, 3, 1], mat: 'SmoothPlastic', farbe: '#161616' }); P.teile.push(bn); P.dinge.push(ding('SurfaceGui', bn.id, { Text: 'START UND ZIEL', Face: 'Back', BackgroundColor3: '#161616' })); for (let i = 0; i < 14; i++) { const a = i * 2.4; setze(P, i % 2 ? 'tanne' : 'baum', [Math.cos(a) * (30 - i % 3 * 8), 0, Math.sin(a) * (22 - i % 4 * 4)], i * 50); } P.lua.push(S('@SSS', 'Rundenzeit', `-- Zählt eine Runde nur, wenn vorher die Halbzeit durchfahren wurde
local halbzeit = false
local start = nil
local beste = math.huge

local gui = Instance.new("ScreenGui")
gui.ResetOnSpawn = false
local text = Instance.new("TextLabel")
text.Size = UDim2.fromScale(0.34, 0.09)
text.Position = UDim2.fromScale(0.33, 0.02)
text.BackgroundColor3 = Color3.new(0, 0, 0)
text.BackgroundTransparency = 0.4
text.TextColor3 = Color3.new(1, 1, 1)
text.TextScaled = true
text.Font = Enum.Font.GothamBold
text.Text = "Steig ins Auto und fahr los"
text.Parent = gui

game:GetService("Players").PlayerAdded:Connect(function(spieler)
	gui.Parent = spieler:WaitForChild("PlayerGui")
end)
for _, spieler in game:GetService("Players"):GetPlayers() do
	gui.Parent = spieler:WaitForChild("PlayerGui")
end

workspace.Halbzeit.Touched:Connect(function(teil)
	if start and teil:FindFirstAncestor("Auto") then halbzeit = true end
end)

workspace.Ziel.Touched:Connect(function(teil)
	-- Nur das Auto zählt, nicht wer zu Fuß durchläuft
	if not teil:FindFirstAncestor("Auto") then return end
	if start and not halbzeit then return end
	if halbzeit then
		local zeit = os.clock() - start
		beste = math.min(beste, zeit)
		print(string.format("Runde: %.2f Sekunden, beste: %.2f", zeit, beste))
	end
	start, halbzeit = os.clock(), false
end)

while true do
	task.wait(0.1)
	if start then
		text.Text = string.format("%.1f s   Beste: %s", os.clock() - start, if beste < math.huge then string.format("%.2f s", beste) else "-")
	end
end`)); P.cpp.push(C('Rennleitung', `${KOPF}#include "WheeledVehiclePawn.h"

// Liegt auf dem Ziel und auf der Halbzeit. Eine Runde zählt nur mit beiden.
UCLASS()
class ARennleitung : public AActor
{
    GENERATED_BODY()

public:
    UPROPERTY(EditAnywhere)
    bool bIstZiel = true;

    static inline float Start = -1.f;
    static inline float Beste = 9999.f;
    static inline bool bHalbzeit = false;

    ARennleitung()
    {
        PrimaryActorTick.bCanEverTick = true;
    }

    virtual void BeginPlay() override
    {
        Super::BeginPlay();
        Start = -1.f;
        bHalbzeit = false;
    }

    virtual void NotifyActorBeginOverlap(AActor* Other) override
    {
        // Nur das Auto zählt, nicht wer zu Fuß durchläuft
        if (!Cast<AWheeledVehiclePawn>(Other))
        {
            return;
        }
        if (!bIstZiel)
        {
            bHalbzeit = Start >= 0.f;
            return;
        }
        const float Jetzt = GetWorld()->GetTimeSeconds();
        if (Start >= 0.f && !bHalbzeit)
        {
            return;
        }
        if (bHalbzeit)
        {
            Beste = FMath::Min(Beste, Jetzt - Start);
            UE_LOG(LogTemp, Display, TEXT("Runde: %.2f Sekunden, beste: %.2f"), Jetzt - Start, Beste);
        }
        Start = Jetzt;
        bHalbzeit = false;
    }

    virtual void Tick(float DeltaTime) override
    {
        Super::Tick(DeltaTime);
        if (bIstZiel)
        {
            const FString Text = Start < 0.f ? FString(TEXT("Geh zum Auto, F zum Einsteigen")) : FString::Printf(TEXT("%.1f s"), GetWorld()->GetTimeSeconds() - Start);
            GEngine->AddOnScreenDebugMessage(7, 0.2f, FColor::White, Text);
        }
    }
};`)); ziel.klasse = halb.klasse = 'ARennleitung'; halb.werte = { bIstZiel: false }; return P; } },
  { n: 'Arena', s: 'Kämpfe mit dem Schwert gegen Wellen von Gegnern.', bau() { const P = neu('Arena', [teil({ form: 'zylinder', name: 'Arena', p: [0, -1, 0], g: [120, 2, 120], mat: 'Sandstone', farbe: '#c8a878' }), start([0, .5, 0])], { zeit: 17 }); P.licht.fx = { Atmosphere: { Density: .35, Haze: 2, Color: '#d9b38c' }, BloomEffect: {}, ColorCorrectionEffect: { Contrast: .12, Saturation: .1 } }; const g = gruppe('Mauer', { art: 'Folder' }); P.gruppen.push(g); for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2; P.teile.push(teil({ name: 'Mauer', p: [Math.cos(a) * 58, 6, Math.sin(a) * 58], g: [15.8, 14, 3], r: [0, 90 - i * 15, 0], mat: 'Brick', farbe: '#a98463', gruppe: g.id })); if (i % 3 === 0) { const f = teil({ form: 'zylinder', name: 'Fackel', p: [Math.cos(a) * 54, 5, Math.sin(a) * 54], g: [1, 10, 1], mat: 'Wood', farbe: '#4b3322', gruppe: g.id }), o = teil({ form: 'punkt', name: 'Flamme', p: [Math.cos(a) * 54, 10.4, Math.sin(a) * 54], gruppe: g.id }); P.teile.push(f, o); P.dinge.push(ding('Fire', o.id, { Size: 5 }), ding('PointLight', o.id, { Color: '#ff9a3d', Range: 34, Brightness: 2.4, Shadows: false })); } } setze(P, 'schwert', [0, 0, 0]); const f = teil({ form: 'figur', name: 'Gegner', p: [0, 3, -30], farbe: '#6b2424', farbe2: '#1f1f24', haut: '#8fae6a', vorlage: true, hum: { hp: 50, tempo: 13 } }); P.teile.push(f); v(P, f.id, 'Gegner, der dich jagt'); P.lua.push(S('@SSS', 'Wellen', `-- Jede Welle bringt mehr Gegner aus dem ReplicatedStorage
local RS = game:GetService("ReplicatedStorage")
local vorlage = RS:WaitForChild("Gegner")
local welle = 0

while true do
	welle += 1
	print("Welle", welle)
	local leben = 0
	for i = 1, welle + 1 do
		local gegner = vorlage:Clone()
		local winkel = math.random() * math.pi * 2
		gegner:PivotTo(CFrame.new(math.cos(winkel) * 42, 4, math.sin(winkel) * 42))
		gegner.Parent = workspace
		leben += 1
		gegner.Humanoid.Died:Connect(function()
			leben -= 1
			task.wait(2)
			gegner:Destroy()
		end)
	end
	repeat task.wait(0.5) until leben == 0
	print("Welle", welle, "geschafft")
	task.wait(3)
end`)); const J = P.cpp.find(c => c.name === 'Jaeger'); J.code = J.code.replace('    float Pause = 0.f;', '    UPROPERTY(EditAnywhere)\n    float Leben = 50.f;\n\n    float Pause = 0.f;').replace('    virtual void Tick(', `    virtual float TakeDamage(float Menge, const FDamageEvent& Ereignis, AController* Wer, AActor* Womit) override
    {
        Leben -= Menge;
        if (Leben <= 0.f && !IsActorBeingDestroyed())
        {
            // schlaff umfallen und später verschwinden
            GetMesh()->SetSimulatePhysics(true);
            SetActorTickEnabled(false);
            SetLifeSpan(3.f);
        }
        return Menge;
    }

    virtual void Tick(`); P.cpp.push(C('Kaempfer', '#include "Jaeger.h"\n#include "Kismet/GameplayStatics.h"\n' + KLASSEN.Character[1]('Kaempfer').replace('IE_Released, this, &ACharacter::StopJumping);', 'IE_Released, this, &ACharacter::StopJumping);\n        Eingabe->BindAction("Fire", IE_Pressed, this, &AKaempfer::Schlage);').replace('    void Vor(', `    // Linke Maustaste: trifft alle Gegner vor dir
    void Schlage()
    {
        UGameplayStatics::PlaySoundAtLocation(this, LoadObject<USoundBase>(nullptr, TEXT("/Game/Sounds/S_Whoosh")), GetActorLocation());
        for (TActorIterator<AJaeger> It(GetWorld()); It; ++It)
        {
            const FVector Weg = It->GetActorLocation() - GetActorLocation();
            if (Weg.Size() < 260.f)
            {
                UGameplayStatics::ApplyDamage(*It, 25.f, GetController(), this, UDamageType::StaticClass());
                It->LaunchCharacter(Weg.GetSafeNormal() * 500.f + FVector(0.f, 0.f, 250.f), true, true);
            }
        }
    }

    void Vor(`)), C('Arenaregeln', `#include "CoreMinimal.h"
#include "GameFramework/GameModeBase.h"
#include "Jaeger.h"

// Schickt immer größere Wellen von Gegnern
UCLASS()
class AArenaregeln : public AGameModeBase
{
    GENERATED_BODY()

public:
    int32 Welle = 0;
    FTimerHandle Uhr;

    virtual void BeginPlay() override
    {
        Super::BeginPlay();
        GetWorldTimerManager().SetTimer(Uhr, this, &AArenaregeln::Pruefe, 1.f, true, 2.f);
    }

    void Pruefe()
    {
        for (TActorIterator<AJaeger> It(GetWorld()); It; ++It)
        {
            if (It->Leben > 0.f)
            {
                return;
            }
        }
        Welle++;
        UE_LOG(LogTemp, Display, TEXT("Welle %d"), Welle);
        for (int32 i = 0; i <= Welle; i++)
        {
            const float Winkel = FMath::FRandRange(0.f, 360.f);
            const FVector Ort = FRotator(0.f, Winkel, 0.f).Vector() * 1050.f + FVector(0.f, 0.f, 120.f);
            GetWorld()->SpawnActor<AJaeger>(Ort, FRotator::ZeroRotator);
        }
    }
};`)); return P; } },
  { n: 'Hindernislauf', s: 'Springen, Lava, fahrende Plattformen, Checkpoint und Ziel.', bau() { const P = neu('Hindernislauf', [], { zeit: 13 }), T = (o, vh) => { const t = teil(o); P.teile.push(t); if (vh) v(P, t.id, vh); return t; }; P.killz = -60; P.licht.fx = { Atmosphere: { Density: .25 }, Clouds: { Cover: .6 } }; P.teile.push(start([0, .5, 0])); T({ name: 'Insel', p: [0, -2, 0], g: [20, 4, 20], mat: 'Grass', farbe: '#6fa04a' }); for (let i = 0; i < 5; i++) T({ name: 'Stufe ' + (i + 1), p: [(i % 2 ? 3 : -3), i * 1.6, -16 - i * 8], g: [6, 1, 6], mat: 'SmoothPlastic', farbe: ['#e2332a', '#f57c1f', '#ffd43b', '#4c9a45', '#2352e8'][i] }); T({ name: 'Weg', p: [0, 7, -62], g: [14, 1, 16], mat: 'Slate', farbe: '#8c8f95' }); T({ name: 'Lava', p: [0, 7.6, -62], g: [14, .4, 5] }, 'Lava'); T({ name: 'Fähre', p: [-8, 7, -80], g: [8, 1, 8], mat: 'WoodPlanks', farbe: '#b07a45' }, 'Hin und her'); T({ name: 'Rast', p: [0, 7, -96], g: [16, 1, 10], mat: 'Marble', farbe: '#e4e0d6' }); T({ name: 'Checkpoint 1', p: [0, 7.7, -96], g: [6, .4, 6], farbe: '#4fd08a' }, 'Checkpoint'); for (let i = 0; i < 4; i++) T({ name: 'Wackelbrett ' + (i + 1), p: [0, 7, -106 - i * 7], g: [6, .8, 6], mat: 'WoodPlanks', farbe: '#9a6b3f' }, 'Bricht zusammen'); T({ name: 'Trampolin', p: [0, 5, -134], g: [8, 1, 8] }, 'Sprungfeld'); T({ name: 'Turm', p: [0, 10, -150], g: [18, 24, 14], mat: 'Brick', farbe: '#a2705a' }); T({ name: 'Ziel', p: [0, 22.4, -150], g: [8, .8, 8] }, 'Ziel'); for (let i = 0; i < 10; i++) T({ form: 'zylinder', name: 'Münze', p: [i < 5 ? (i % 2 ? 3 : -3) : 0, i < 5 ? 3.5 + i * 1.6 : 10.5, i < 5 ? -16 - i * 8 : -106 - (i - 5) * 7], g: [2, .3, 2], r: [90, 0, 0] }, 'Einsammeln'); const s = teil({ name: 'Schild', p: [-7, 3, -7], g: [7, 4, .4], mat: 'Wood', farbe: '#7b5434' }); P.teile.push(s); P.dinge.push(ding('SurfaceGui', s.id, { Text: 'Hier geht es los!', Face: 'Back', BackgroundColor3: '#5b3d26' })); return P; } },
  { n: 'Nacht mit Lichtern', s: 'Regen, nasse Straße, Neon und Nebel. Zeigt, was Licht und Wetter können.', bau() { const P = neu('Nacht mit Lichtern', [boden({ mat: 'Asphalt', farbe: '#3c3f45' }), start([0, .5, 40])], { zeit: 22.5 }); P.licht = { Brightness: 1.4, Ambient: '#2a2f45', OutdoorAmbient: '#39415c', ExposureCompensation: .3, fx: { HeightFog: { Density: .36, Height: 18, Color: '#7f90ab', Scattering: .5 }, Weather: { Rain: .7, Wetness: .95, Wind: .25 }, Clouds: { Cover: .85, Density: .8 }, BloomEffect: { Intensity: 1.1, Size: 30, Threshold: 1.2 }, ColorCorrectionEffect: { Contrast: .15, Saturation: .2 } } }; for (let i = 0; i < 4; i++) for (const s of [-1, 1]) setze(P, 'laterne', [s * 14, 0, 26 - i * 24], 0); const F = ['#ff2d78', '#28d7ff', '#ffd43b', '#7a45ff', '#3dff8f', '#ff7a1f']; for (let i = 0; i < 6; i++) { const s = i % 2 ? 1 : -1, z = 20 - (i >> 1) * 28, h = 26 + i * 5 % 17; const b = teil({ name: 'Haus ' + (i + 1), p: [s * 34, h / 2, z], g: [24, h, 22], mat: i % 3 ? 'Concrete' : 'Brick', farbe: ['#4d515b', '#5a4a45', '#41505a'][i % 3] }), n = teil({ name: 'Leuchtschild ' + (i + 1), p: [s * 21.4, 12, z], g: [.6, 4, 12], mat: 'Neon', farbe: F[i] }); P.teile.push(b, n); P.dinge.push(ding('SurfaceLight', n.id, { Color: F[i], Face: s > 0 ? 'Left' : 'Right', Range: 34, Brightness: 4, Angle: 150 }), ding('SurfaceGui', n.id, { Text: ['ARCADE', 'KINO', 'IMBISS', 'MUSIK', 'APOTHEKE', 'HOTEL'][i], Face: s > 0 ? 'Left' : 'Right', TextColor3: '#ffffff', BackgroundTransparency: 1 })); } setze(P, 'auto', [6, 0, 20], 0); setze(P, 'bewohner', [-6, 0, 0]); const m = teil({ form: 'punkt', name: 'Musik', p: [0, 8, 0] }); P.teile.push(m); P.dinge.push(ding('Sound', m.id, { SoundId: 'musik2', Volume: .35 })); return P; } },
  { n: 'Steinwelt für starke PCs', s: 'Felsen und Säulen mit Millionen Dreiecken. Am Handy wird sie automatisch vereinfacht.', schwer: true, bau() { const P = neu('Steinwelt', [], { zeit: 16.8 }), g = flach(P, 'schlucht', 7, 1, true); P.licht.fx = { Atmosphere: { Density: .36, Haze: 1.6, Color: '#d8c4a8' }, Clouds: { Cover: .45 }, SunRaysEffect: { Intensity: .25 }, BloomEffect: { Intensity: .7 } }; const M = [['form:fels:1', 'Felsbrocken', [8.56, 5.89, 8], 'Rock', '#9a9184'], ['form:fels:2', 'Felsbrocken 2', [8.4, 6, 8], 'Rock', '#a0958a'], ['form:saeule:1', 'Alte Säule', [6, 19.95, 6], 'Marble', '#ded6c6'], ['form:klippe:1', 'Felswand', [26, 19.6, 11.8], 'Basalt', '#857d72'], ['form:stamm:1', 'Alter Baumstamm', [9, 10.4, 8.3], 'Wood', '#7a5c41'], ['form:knoten:1', 'Steinknoten', [8.61, 9, 3.88], 'Slate', '#7f8890']]; P.modelle = M.map(([id, n, g2], i) => ({ id, nr: 1000 + i, n: n.replace(/ä/g, 'ae').replace(/\W/g, ''), g: g2, clips: [], koll: 'huelle' })); const h = (x, z) => g.hoehe(x, z) ?? 0, setz = (i, x, z, f, r, t = .12) => { const s = M[i][2].map(q => Math.round(q * f * 100) / 100); P.teile.push(teil({ form: 'modell', name: M[i][1], modell: M[i][0], p: [x, h(x, z) + s[1] * (.5 - t), z], g: s, r: [0, r, 0], mat: M[i][3], farbe: M[i][4] })); }; let sx = 0, sz = 0; for (let i = 0; i < 300; i++) { const x = (i * 37 % 120) - 60, z = (i * 53 % 120) - 60, y = h(x, z); if (y > 1 && Math.abs(h(x + 10, z) - y) < 1.2 && Math.abs(h(x, z - 10) - y) < 1.2) { sx = x; sz = z; break; } } P.teile.push(start([sx, h(sx, sz) + .6, sz])); for (let i = 0; i < 6; i++) setz(2, sx + (i % 2 ? 9 : -9), sz - 14 - (i >> 1) * 13, 1, i * 60, .03); setz(5, sx, sz - 58, 1.6, 0, 0); for (let i = 0; i < 26; i++) { const x = (i * 71 % 210) - 105, z = (i * 97 % 210) - 105; if (Math.hypot(x - sx, z - sz) < 18 || h(x, z) < .5) continue; setz(i % 5 === 0 ? 3 : i % 7 === 3 ? 4 : i % 2, x, z, .7 + (i * 13 % 10) / 8, i * 47 % 360, .16); } return P; } },
  { n: 'Sperrzone', s: 'Demo-Spiel: ein Shooter aus der Ich-Perspektive mit Gewehr, Granaten, Wächtern und Regen. Über 350 Teile und 15 Klassen zum Spielen und Umbauen.', nur: 'cpp', schwer: true, bau: async () => (await import('./demo-shooter.js')).bau() },
  { n: 'Haus im Nebel', s: 'Demo-Welt zum Gruseln: ein verlassenes Haus bei Nacht mit Taschenlampe, Regen, Nebel und Geräuschen. Fast 300 Teile und eine kleine Geschichte. Achtung: mit Schreckmomenten und flackerndem Licht.', schwer: true, bau: async () => (await import('./demo-horror.js')).bau() },
];
