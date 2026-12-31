// Bildschirm in C++: Aus den Elementen des Designers wird ein Widget Blueprint, wie mit UMG in Unreal.
export const UART = { Frame: 'UBorder', TextLabel: 'UTextBlock', TextButton: 'UButton', TextBox: 'UEditableTextBox', ImageLabel: 'UImage', ProgressBar: 'UProgressBar' };
export const PFAD = '/Game/UI/WBP_HUD', KLASSE = 'UWBP_HUD_C';
const z = v => String(+(+v || 0).toFixed(4)), F = (h, a = 1) => { const c = parseInt(/^#[\da-f]{6}$/i.test(h) ? h.slice(1) : 'ffffff', 16); return `FLinearColor(${z((c >> 16) / 255)}, ${z((c >> 8 & 255) / 255)}, ${z((c & 255) / 255)}, ${z(a)})`; };
const zeiger = t => { const m = /^(?:const )?(?:TObjectPtr<(?:class )?(\w+)>|(\w+)\*)$/.exec(t); return m && (m[1] || m[2]); };
const wurzeln = (K, n) => { const r = []; for (let k = K.find(q => q.n === n), i = 0; k && i < 20; k = K.find(q => q.n === k.von), i++) r.push(k); return r; };
/** Braucht das Spiel die Oberfläche in C++? */
export const gebraucht = P => !!P.gui?.length && (!!P.umg?.start || P.cpp.some(s => /WBP_HUD/.test(s.code)) || P.teile.some(o => Object.values(o.werte || {}).some(v => /WBP_HUD/.test(v))));
/** {setzer, src, haupt, hinweise} */
export function wbp(P, K, cz) {
  if (!gebraucht(P)) return null; const eltern = K.find(k => k.n === P.umg?.eltern && k.wurzel === 'UUserWidget'), B = eltern?.n || 'UUserWidget', H = [], L = wurzeln(K, B), setzer = [];
  for (const k of L) { const fe = k.felder.filter(f => f.bind); for (const f of fe) { const typ = zeiger(f.typ), e = P.gui.find(q => q.name === f.n); if (!e && f.bind === 1) H.push({ skript: k.skript, zeile: f.zeile, text: `${f.n} hat BindWidget, aber im Designer heißt nichts so. Der Zeiger bleibt leer.` }); else if (e && typ && UART[e.art] !== typ && typ !== 'UWidget' && !(typ === 'UPanelWidget' && /Border|Button/.test(UART[e.art]))) H.push({ skript: k.skript, zeile: f.zeile, text: `${f.n} ist im Designer ein ${UART[e.art]}, im Code steht ${typ}. Der Zeiger bleibt leer.` }); } if (fe.length) setzer.push(`\tstatic void ${k.n}_b(${k.n}* t) { ${fe.map(f => `if (auto x = dynamic_cast<${zeiger(f.typ)}*>(t->GetWidgetFromName(${cz(f.n)}))) t->${f.n} = x;`).join(' ')} }`); }
  if (!eltern) for (const k of K) if (k.wurzel === 'UUserWidget' && k.felder.some(f => f.bind)) { H.push({ skript: k.skript, zeile: k.zeile, text: `${k.n} benutzt BindWidget. Wähle sie im Designer als Parent Class von WBP_HUD.` }); break; }
  const sch = e => (e.font ? ` f.FontObject = LoadObject<UFont>(nullptr, ${cz('/Game/Fonts/' + e.font)});` : ''), teil = e => {
    const n = cz(e.name), r = [`auto x = t->ConstructWidget<${UART[e.art] || 'UBorder'}>(nullptr, ${n});`], a = 1 - (e.durch || 0);
    if (e.art === 'TextLabel') r.push(`x->SetText(FText::FromString(${cz(e.Text)})); x->SetColorAndOpacity(${F(e.tfarbe)}); { FSlateFontInfo f; f.Size = ${z(e.gr)}; f.TypefaceFontName = "Bold";${sch(e)} x->SetFont(f); } x->SetJustification(ETextJustify::${{ links: 'Left', rechts: 'Right' }[e.seite] || 'Center'});`);
    else if (e.art === 'TextButton') r.push(`x->SetBackgroundColor(${F(e.farbe, a)}); { auto y = t->ConstructWidget<UTextBlock>(nullptr, ${cz(e.name + 'Text')}); y->SetText(FText::FromString(${cz(e.Text)})); y->SetColorAndOpacity(${F(e.tfarbe)}); FSlateFontInfo f; f.Size = ${z(e.gr)}; f.TypefaceFontName = "Bold";${sch(e)} y->SetFont(f); x->AddChild(y); }`);
    else if (e.art === 'TextBox') r.push(`x->SetHintText(FText::FromString(${cz(e.Text)}));`); else if (e.art === 'ImageLabel') r.push(`x->SetBrushFromTexture(LoadObject<UTexture2D>(nullptr, ${cz(/^lager:/.test(e.bild || '') ? e.bild : '/Game/Textures/' + (e.bild || 'stern'))})); x->SetColorAndOpacity(${F('#ffffff', a)});`);
    else if (e.art === 'ProgressBar') r.push(`x->SetPercent(${z(e.wert ?? .7)}); x->SetFillColorAndOpacity(${F(e.tfarbe)}); x->Hinten = ${F(e.farbe, a)};`); else r.push(`x->SetBrushColor(${F(e.farbe, a)}); x->KlRund(${z(e.rund)});`);
    if (e.an === false) r.push('x->SetVisibility(ESlateVisibility::Collapsed);'); r.push(`auto s = c->AddChildToCanvas(x); s->SetAnchors(FAnchors(${z(e.x)}, ${z(e.y)}, ${z(e.x + e.w)}, ${z(e.y + e.h)})); s->SetOffsets(FMargin(0));`); return `\t{ ${r.join(' ')} }`;
  };
  const src = `static void KlHudBau(UUserWidget* w) {\n\tauto t = w->WidgetTree; auto c = t->ConstructWidget<UCanvasPanel>(nullptr, "CanvasPanel"); t->RootWidget = c;\n${P.gui.map(teil).join('\n')}\n}\nclass ${KLASSE} : public ${B} { public: bool Initialize() override { if (!WidgetTree->RootWidget) { KlHudBau(this); ${setzer.length ? L.filter(k => k.felder.some(f => f.bind)).map(k => `KlSetzer::${k.n}_b(this);`).join(' ') : ''} } return ${B}::Initialize(); } KL_KLASSE(${KLASSE}, ${B}) };\nstatic KlReg KlR_${KLASSE}(${KLASSE}::StaticClass(), [](UObject*, KlArchiv&) {});\n`;
  return { setzer: setzer.join('\n'), src, haupt: `KlPfade()["WBP_HUD"] = ${KLASSE}::StaticClass(); ${P.umg?.start ? `W.StartUi.push_back(${KLASSE}::StaticClass()); ` : ''}`, hinweise: H };
}
/** eine Klasse zu den Elementen des Designers, als Anfang zum Weiterschreiben */
export function klassencode(P, name) {
  const W = P.gui.filter(e => e.art !== 'Frame' && e.art !== 'ImageLabel'), arten = [...new Set(W.map(e => UART[e.art]))], K = W.filter(e => e.art === 'TextButton'), T = W.find(e => e.art === 'TextLabel'), B = W.find(e => e.art === 'ProgressBar'), kopf = a => `#include "Components/${a.slice(1)}.h"`;
  return `#pragma once

#include "CoreMinimal.h"
#include "Blueprint/UserWidget.h"
${arten.map(kopf).join('\n')}${arten.length ? '\n' : ''}#include "${name.slice(1)}.generated.h"

UCLASS()
class ${name} : public UUserWidget
{
    GENERATED_BODY()

public:
${W.map(e => `    // Im Designer heißt es genauso: ${e.name}\n    UPROPERTY(meta = (BindWidget))\n    ${UART[e.art]}* ${e.name};\n`).join('\n')}
    virtual void NativeConstruct() override
    {
        Super::NativeConstruct();
${K.map(e => `        ${e.name}->OnClicked.AddDynamic(this, &${name}::${e.name}Geklickt);\n`).join('')}    }
${T ? `\n    void Zeige(const FString& Neu)\n    {\n        ${T.name}->SetText(FText::FromString(Neu));\n    }\n` : ''}${B ? `\n    // Anteil von 0 bis 1\n    void SetzeBalken(float Anteil)\n    {\n        ${B.name}->SetPercent(Anteil);\n    }\n` : ''}${K.map(e => `\n    UFUNCTION()\n    void ${e.name}Geklickt()\n    {\n        UE_LOG(LogTemp, Log, TEXT("${e.name} geklickt"));\n    }\n`).join('')}};
`;
}
export const kennung = (n, L = []) => { let k = String(n).replace(/ä/g, 'ae').replace(/ö/g, 'oe').replace(/ü/g, 'ue').replace(/ß/g, 'ss').replace(/\W+/g, ' ').trim().split(' ').map(w => w[0]?.toUpperCase() + w.slice(1)).join('') || 'Element'; if (/^\d/.test(k)) k = 'E' + k; let r = k, i = 2; while (L.includes(r)) r = k + i++; return r; };
