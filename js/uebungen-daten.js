// Übungen zu Datentabellen (Data Tables). Code: Zeilen mit + stehen nur in der Lösung
import { teil, neueId } from './welt2.js';
import * as Tab from './tabellen.js';
const T = (name, p, g, farbe = '#a3a2a5', o = {}) => teil({ name, p, g, farbe, ...o });
/** Tabelle bauen: Spalten [Name, Art], Zeilen [Name, Werte ...]. In C++ gehört der Struct F<Name>Zeile dazu, sein Code steht in struct() */
const tab = (name, S, Z, cpp) => ({ id: neueId('t'), name, struct: cpp ? `F${name}Zeile` : '', spalten: S.map(([n, art]) => ({ n, art, ...(cpp ? { typ: Tab.ARTEN[art].u } : {}) })), zeilen: Z.map(([k, ...w]) => ({ k, w: Object.fromEntries(S.map(([n], i) => [n, w[i]])) })) });
const struct = (name, S) => [`${name}Zeile`, Tab.structcode(tab(name, S, [], true), `F${name}Zeile`)];
const hol = (P, n) => P.tabellen?.find(t => t.name.toLowerCase() === n.toLowerCase()), wert = (P, n, k, s) => hol(P, n)?.zeilen.find(z => z.k === k)?.w[s];
const WAFFEN = [['Schaden', 'zahl'], ['Magazin', 'ganz'], ['Farbe', 'farbe']], WZ = [['Pistole', 25, 12, '#a3a2a5'], ['Gewehr', 18, 30, '#4c5a3a'], ['Laser', 9, 60, '#22c8ff']];
const SCHATZ = [['Farbe', 'farbe'], ['Groesse', 'zahl'], ['Wert', 'ganz']], SZ = [['Kupfer', '#c8743c', 2, 5], ['Silber', '#d5dbe3', 2.6, 20], ['Gold', '#ffc93a', 3.3, 50], ['Rubin', '#e0214b', 4, 120], ['Diamant', '#7fe9ff', 5, 400]];
const REGAL = () => [T('Regal', [0, 1.5, -18], [34, 3, 6], '#6b4a30', { mat: 'WoodPlanks' }), T('Rückwand', [0, 7, -21.5], [34, 14, 1], '#4d5058', { mat: 'Brick' })];
const KISTEN = [['Kiste 1', -8, 'Pistole'], ['Kiste 2', 0, 'Gewehr'], ['Kiste 3', 8, 'Laser']], tempo = P => hol(P, 'Tiere')?.spalten.find(s => s.n === 'Tempo' && /^(zahl|ganz)$/.test(s.art));
const farbe = (P, k) => { const n = parseInt(String(wert(P, 'Waffen', k, 'Farbe') || '#ffffff').slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; };
const anfang = { lua: 'Werte wie Schaden, Preis oder Leben änderst du beim Spielebauen ständig. Stehen sie mitten im Code, suchst du jedes Mal. In einer **Datentabelle** siehst du alle auf einen Blick: Jede Zeile ist eine Sache, jede Spalte ein Wert.', cpp: 'Werte wie Schaden, Preis oder Leben änderst du beim Spielebauen ständig. Stehen sie mitten im Code, suchst du jedes Mal. In einer **Data Table** siehst du alle auf einen Blick: Jede Zeile ist eine Sache, jede Spalte ein Wert. Dazu gehört ein **Struct**, der sagt, welche Spalten es gibt. Das Studio schreibt ihn für dich.' };
const auftrag = n => `**Aufgabe:** Lege eine Tabelle an und nenne sie \`Tiere\`. Sie braucht eine Spalte \`Tempo\` mit Zahlen und mindestens drei Zeilen. Jedes Tier bekommt einen eigenen Namen und ein Tempo über 0.

- Öffne oben **${n}** und fang mit **Leer** an.
- Tippe auf den Kopf der Spalte, dann auf **Umbenennen oder Art ändern**.
- Die Tabelle selbst benennst du über die drei Punkte rechts oben um.`;
export const DATENUE = [
  { id: 'd-tabelle', bild: false, t: 'Deine erste Tabelle', s: 'Zeilen, Spalten, Werte', text: { lua: `${anfang.lua}\n\n${auftrag('Datentabellen')}`, cpp: `${anfang.cpp}\n\n${auftrag('Data Tables')}` }, tipp: 'Mit Enter springst du eine Zeile weiter, mit Tab eine Spalte. Am Ende der Tabelle entsteht dabei von allein eine neue Zeile.', mach: P => { const c = P.lang === 'cpp', t = tab('Tiere', [['Tempo', 'zahl']], [['Schnecke', 1], ['Hase', 38], ['Gepard', 93]], c); (P.tabellen ??= []).push(t); if (c) P.cpp.push({ id: neueId('c'), name: 'TiereZeile', code: Tab.structcode(t, t.struct) }); }, pruef: l => [['welt', 'Es gibt die Tabelle „Tiere“', P => hol(P, 'Tiere')], ['welt', 'Sie hat eine Spalte „Tempo“ mit Zahlen', P => tempo(P)], ['welt', 'Es sind mindestens drei Tiere', P => hol(P, 'Tiere').zeilen.length > 2], ['welt', 'Jedes Tier hat ein Tempo über 0', P => tempo(P) && hol(P, 'Tiere').zeilen.every(z => z.w.Tempo > 0)], ...(l === 'cpp' ? [['welt', 'Der Struct kennt das Tempo', P => Tab.structfelder(P, hol(P, 'Tiere').struct).some(f => f.n === 'Tempo'), 'Tippe in der Tabelle auf „In den Struct eintragen“ oder „Struct anlegen“.']] : [])] },

  { id: 'd-require', l: 'lua', bild: false, t: 'Einen Wert holen', s: 'require und die Punkte', bilder: 60, extra: P => { P.tabellen = [tab('Waffen', WAFFEN, WZ)]; }, name: 'Schmied', text: `Jede Datentabelle ist im Spiel ein **ModuleScript** in ReplicatedStorage. Mit \`require\` holst du sie. Danach kommst du mit Punkten an jeden Wert: erst die Zeile, dann die Spalte.

\`\`\`lua
local Tiere = require(ReplicatedStorage.Tiere)
print(Tiere.Hase.Tempo)
\`\`\`

**Aufgabe:** Die Tabelle \`Waffen\` ist schon da, schau sie dir oben unter **Datentabellen** an. Gib den Schaden vom \`Laser\` aus, genau so: \`Laser macht 9 Schaden\`. Die 9 holt dein Code aus der Tabelle.

Ändere danach die Zahl in der Tabelle und starte neu. Dein Code bleibt gleich, die Ausgabe nicht.`, tipp: 'Texte klebst du mit zwei Punkten zusammen: `"Laser macht " .. zahl .. " Schaden"`.', code: `local ReplicatedStorage = game:GetService("ReplicatedStorage")
+local Waffen = require(ReplicatedStorage.Waffen)
+
+print("Laser macht " .. Waffen.Laser.Schaden .. " Schaden")`, pruef: [['aus', 'In der Ausgabe steht der Schaden vom Laser', P => new RegExp(`^Laser macht ${String(wert(P, 'Waffen', 'Laser', 'Schaden')).replace('.', '\\.')} Schaden$`, 'm')], ['code', 'Du holst die Tabelle mit require', /\brequire\s*\(/], ['code', 'Der Wert kommt aus der Tabelle', /Laser["'\]]*\.Schaden|\[\s*["']Schaden["']\s*\]/, 'Er steht bei `Waffen.Laser.Schaden`.']] },

  { id: 'd-regal', l: 'lua', t: 'Ein Regal voller Schätze', s: 'Eine Schleife über alle Zeilen', bilder: 90, foto: { bilder: 70, mitte: [0, 6, -18], weit: 40, von: [0, .22, 1] }, teile: REGAL, extra: P => { P.tabellen = [tab('Schaetze', SCHATZ, SZ)]; }, name: 'Haendler', text: `Mit einer Schleife gehst du durch alle Zeilen. Du bekommst jedes Mal den Namen und die Werte.

\`\`\`lua
for name, zeile in Tiere do
	print(name, zeile.Tempo, zeile.Nr)
end
\`\`\`

\`zeile.Nr\` sagt, die wievielte Zeile es ist. Das ist praktisch, denn die Schleife selbst hält sich an keine Reihenfolge.

**Aufgabe:** Stelle für jeden Schatz aus \`Schaetze\` eine Kugel ins Regal. Der Anfang ist schon da. Es fehlen drei Zeilen:

- \`Name\` ist der Name der Zeile.
- \`Color\` ist die \`Farbe\` aus der Tabelle.
- \`Size\` ist \`Vector3.new(1, 1, 1)\` mal \`Groesse\`.`, tipp: 'Einen Vektor kannst du mit einer Zahl malnehmen: `Vector3.new(1, 1, 1) * zeile.Groesse`.', code: `local ReplicatedStorage = game:GetService("ReplicatedStorage")
local Schaetze = require(ReplicatedStorage.Schaetze)

for name, zeile in Schaetze do
	local kugel = Instance.new("Part")
	kugel.Shape = Enum.PartType.Ball
	kugel.Anchored = true
	kugel.Material = Enum.Material.Metal
+	kugel.Name = name
+	kugel.Color = zeile.Farbe
+	kugel.Size = Vector3.new(1, 1, 1) * zeile.Groesse
	kugel.Position = Vector3.new(zeile.Nr * 6 - 18, 3 + kugel.Size.Y / 2, -18)
	kugel.Parent = workspace
end`, pruef: [['lauf', 'Für jede Zeile liegt eine Kugel da', P => `(function() for _, n in {${hol(P, 'Schaetze').zeilen.map(z => JSON.stringify(z.k)).join(', ')}} do if not workspace:FindFirstChild(n) then return false end end return true end)()`, 'Jede Kugel heißt so wie ihre Zeile.'], ['lauf', 'Die Farben stimmen', '(function() local S = require(game.ReplicatedStorage.Schaetze) for n, z in S do local k = workspace:FindFirstChild(n) if not k or k.Color ~= z.Farbe then return false end end return true end)()'], ['lauf', 'Die Größen stimmen', '(function() local S = require(game.ReplicatedStorage.Schaetze) for n, z in S do local k = workspace:FindFirstChild(n) if not k or math.abs(k.Size.X - z.Groesse) > 0.01 then return false end end return true end)()'], ['code', 'Du benutzt eine Schleife', /\bfor\b/]] },

  { id: 'd-findrow', l: 'cpp', bild: false, t: 'Eine Zeile holen', s: 'UDataTable und FindRow', bilder: 60, teile: () => [T('Schmiede', [0, 3, -14], [6, 6, 6], '#4d5058', { mat: 'Metal', werte: { Tabelle: '/Game/Data/DT_Waffen' } })], an: { Schmiede: 'ASchmiede' }, extra: P => { P.tabellen = [tab('Waffen', WAFFEN, WZ, true)]; }, name: 'Schmiede', mehr: [struct('Waffen', WAFFEN)], text: `Eine **Data Table** hältst du im Code als \`UDataTable*\`. Welche Tabelle es ist, wählst du im Details-Fenster aus. Hier ist es schon \`DT_Waffen\`.

\`FindRow\` holst du mit dem Struct der Zeile. In die Klammer kommt der Name der Zeile und ein Text, der nur in Warnungen auftaucht.

\`\`\`cpp
const FTiereZeile* Hase = Tabelle->FindRow<FTiereZeile>(TEXT("Hase"), TEXT("Zoo"));
\`\`\`

Gibt es die Zeile nicht, bekommst du \`nullptr\`. Darum prüfst du mit \`if\`, bevor du etwas liest.

**Aufgabe:** Hole die Zeile \`Laser\` und gib ihren Schaden aus, genau so: \`Laser macht 9 Schaden\`. Die 9 kommt aus der Tabelle.`, tipp: 'Schaden ist ein float. Mit `%.0f` steht er ohne Komma da.', code: `#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "Engine/DataTable.h"
#include "WaffenZeile.h"

UCLASS()
class ASchmiede : public AActor
{
    GENERATED_BODY()

public:
    UPROPERTY(EditAnywhere, Category = "Schmiede")
    UDataTable* Tabelle = nullptr;

    virtual void BeginPlay() override
    {
        Super::BeginPlay();
+
+        if (const FWaffenZeile* Laser = Tabelle->FindRow<FWaffenZeile>(TEXT("Laser"), TEXT("Schmiede")))
+        {
+            UE_LOG(LogTemp, Display, TEXT("Laser macht %.0f Schaden"), Laser->Schaden);
+        }
    }
};`, pruef: [['aus', 'Im Output Log steht der Schaden vom Laser', P => new RegExp(`^Laser macht ${String(wert(P, 'Waffen', 'Laser', 'Schaden')).replace('.', '\\.')}(?:\\.0+)? Schaden$`, 'm')], ['code', 'Du holst die Zeile mit FindRow', /FindRow\s*</], ['code', 'Der Wert kommt aus der Tabelle', /(?:->|\.)\s*Schaden\b/]] },

  { id: 'd-handle', l: 'cpp', t: 'Jede Kiste eine andere Waffe', s: 'FDataTableRowHandle', bilder: 60, foto: { bilder: 50, mitte: [0, 3, -16], weit: 34, von: [.25, .35, 1] }, teile: () => KISTEN.map(([n, x, k]) => T(n, [x, 2.5, -16], [5, 5, 5], '#8d8f96', { werte: { Inhalt: '/Game/Data/DT_Waffen|' + k } })), an: Object.fromEntries(KISTEN.map(k => [k[0], 'AWaffenkiste'])), extra: P => { P.tabellen = [tab('Waffen', WAFFEN, WZ, true)]; }, name: 'Waffenkiste', mehr: [struct('Waffen', WAFFEN)], text: `Ein \`FDataTableRowHandle\` merkt sich eine Tabelle **und** eine Zeile. Beides wählst du im Details-Fenster aus. So benutzen alle Kisten dieselbe Klasse, und trotzdem ist jede anders.

\`\`\`cpp
if (const FTiereZeile* Zeile = Tier.GetRow<FTiereZeile>(TEXT("Zoo")))
{
    UE_LOG(LogTemp, Display, TEXT("Tempo %.0f"), Zeile->Tempo);
}
\`\`\`

Klick die drei Kisten an und schau dir im Details-Fenster ihren \`Inhalt\` an.

**Aufgabe:** Jede Kiste bekommt die \`Farbe\` ihrer Waffe. Hole die Zeile mit \`GetRow\` und gib die Farbe an \`SetVectorParameterValue\` weiter.`, tipp: 'Das Material ist schon da. Es fehlt nur das `if` mit `Inhalt.GetRow` und darin eine Zeile mit `Material->SetVectorParameterValue(TEXT("Color"), Zeile->Farbe);`.', code: `#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "Engine/StaticMeshActor.h"
#include "Engine/DataTable.h"
#include "WaffenZeile.h"

UCLASS()
class AWaffenkiste : public AStaticMeshActor
{
    GENERATED_BODY()

public:
    UPROPERTY(EditAnywhere, Category = "Kiste")
    FDataTableRowHandle Inhalt;

    virtual void BeginPlay() override
    {
        Super::BeginPlay();
        UMaterialInstanceDynamic* Material = GetStaticMeshComponent()->CreateAndSetMaterialInstanceDynamic(0);

+        if (const FWaffenZeile* Zeile = Inhalt.GetRow<FWaffenZeile>(TEXT("Kiste")))
+        {
+            Material->SetVectorParameterValue(TEXT("Color"), Zeile->Farbe);
+        }
    }
};`, pruef: [...KISTEN.map(([n]) => ['lauf', `${n} hat die Farbe ihrer Waffe`, P => { const h = P.teile.find(t => t.name === n)?.werte?.Inhalt || '', k = h.split('|')[1] || ''; return `[&]() -> bool { UMaterialInstanceDynamic* M = Cast<UMaterialInstanceDynamic>(Akteur(TEXT("${n}"))->FindComponentByClass<UStaticMeshComponent>()->GetMaterial(0)); if (!M) return false; FLinearColor F; M->GetVectorParameterValue(TEXT("Color"), F); return F.Equals(FLinearColor(FColor(${farbe(P, k).join(', ')})), 0.02f); }()`; }]), ['code', 'Du holst die Zeile mit GetRow', /GetRow\s*</]] },
];
