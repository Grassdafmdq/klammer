// Übungen zu den Bild-Knoten (Compositor, Post Process). Sie gelten für beide Studios, außer es steht l dabei. Aufbau wie in uebungen-knoten.js.
import { teil, ding } from './welt2.js';
import { setze } from './vorlagen2.js';
import { baue, knoten, kommt, vorher, steckt, wert, rot } from './kn-plan.js';
const T = (name, p, g, farbe = '#ffffff', o = {}) => teil({ name, p, g, farbe, ...o });
/** fertigen Effekt in ein Projekt legen */
const leg = (P, name, plan, o = {}) => { const id = 'u' + name.toLowerCase().replace(/\W/g, ''), M = { id, name, hoch: P.lang === 'cpp' ? 'z' : 'y', ...plan, o: { an: true, ...plan.o, ...o } }; P.bilder = [...(P.bilder || []).filter(m => m.id !== id), M]; return M; };
const R = ['r', 'Render'], A = ['a', 'Output'], ramp = (n, r, ip = 'linear') => [n, 'Ramp', {}, { r, ip }];
/** kleine Straße, auf der man Farben, Kanten und Entfernung gut sieht */
function strasse(P) { P.teile.push(T('Weg', [0, .06, -40], [12, .1, 130], '#54565c', { mat: 'Asphalt' }), T('Mauer', [-13, 4, -24], [2, 8, 26], '#a8503a', { mat: 'Brick' }), T('Ball', [4.5, 1.6, -12], [3.2, 3.2, 3.2], '#ffd43b', { form: 'kugel' }), T('Kiste', [-4.5, 2, -15], [4, 4, 4], '#2f6fd6', { r: [0, 25, 0] }), T('Säule', [8.5, 4, -25], [2.4, 8, 2.4], '#d8352a', { form: 'zylinder' })); for (const [n, x, z, r] of [['baum', 17, -24, 0], ['tanne', 22, -44, 60], ['baum', -20, -52, 90], ['tanne', 12, -66, 20], ['baum', -11, -84, 200]]) setze(P, n, [x, 0, z], r); }
const NEON = P => { P.teile.push(T('Wand', [0, 6, -26], [30, 12, 1], '#2a2d38', { mat: 'Brick' }), T('Pink', [-6, 7.5, -25], [9, .7, .7], '#ff2f92', { mat: 'Neon' }), T('Blau', [6, 5.5, -25], [9, .7, .7], '#22c8ff', { mat: 'Neon' }), T('Gelb', [0, 3.2, -25], [4, .6, .6], '#ffc93a', { mat: 'Neon' })); for (const n of ['Pink', 'Blau', 'Gelb']) { const t = P.teile.find(o => o.name === n); P.dinge.push(ding('PointLight', t.id, { Color: t.farbe, Range: 14, Brightness: 1.4 })); } };
const VORN = { von: [.06, .16, 1], mitte: [0, 3.6, -24], weit: 30 }, WAND = { von: [.1, .06, 1], mitte: [0, 5, -26], weit: 25 };
const E = f => P => (P.bilder || []).some(M => M.o?.an !== false && vorher(M, 'Output', 'Image').length > 0 && f(M, P)), im = (M, ...x) => kommt(M, 'Output', 'Image', ...x), da = ['welt', 'Ein Bild-Effekt ist im Spiel an', E(() => true)], bild = ['welt', 'Dein Spielbild (Render Layers) läuft hindurch', E(M => im(M, 'Render'))];
const oeffne = { lua: 'Öffne oben **Bild-Knoten**', cpp: 'Öffne oben **Post Process**' }, zwei = f => ({ lua: f(oeffne.lua, 'lua'), cpp: f(oeffne.cpp, 'cpp') });
/** färbt ein Knoten das Bild blau? */
const blau = M => { const mehr = (h, um) => { const [r, , b] = rot(h); return b > r + um; }; return knoten(M, 'MixColor').some(k => ['A', 'B'].some(e => { const c = wert(M, k, e, '#808080'); return c && mehr(c, 25); })) || knoten(M, 'Balance').some(k => ['Color Lift', 'Color Gamma', 'Color Gain'].some(e => { const c = wert(M, k, e, '#ffffff'); return c && mehr(c, 15); })); };
const hinweis = 'Neue Knoten holst du mit dem Knopf „Knoten“. Tippe dort den Namen ein. Zum Verbinden ziehst du von Punkt zu Punkt, am Handy tippst du beide nacheinander an.';
const B0 = { boden: 'gras', extra: strasse, foto: VORN, st: 8 };
export const BILDUE = [
  { ...B0, id: 'p-grau', t: 'Schwarz-Weiß', s: 'Dein erster Bild-Effekt', text: zwei(a => `Bild-Knoten ändern das **fertige Bild** deines Spiels, so wie ein Filter auf einem Foto. In Blender heißt das Compositor, in Unreal **Post Process Material**.

- **Render Layers** links ist das Bild, das die Kamera sieht.
- **Composite** rechts ist das Bild, das am Ende auf dem Bildschirm landet.
- Alles dazwischen verändert die Farben.

**Aufgabe:** ${a} und fang leer an. Setz den Knoten **RGB to BW** dazwischen. Er rechnet aus jeder Farbe aus, wie hell sie ist.`), tipp: hinweis, weg: 'Render Layers: Image mit RGB to BW: Color verbinden, dann Val mit Composite: Image.', mach(P) { leg(P, 'Grau', baue([R, ['b', 'BW'], A], ['r.Image>b.Color', 'b.Val>a.Image'])); }, pruef: [da, ['welt', 'Das Spielbild geht in RGB to BW', E(M => kommt(M, 'BW', 'Color', 'Render'))], ['welt', 'Das Ergebnis geht in Composite', E(M => im(M, 'BW'))]] },

  { ...B0, id: 'p-bunt', t: 'Kräftige Farben', s: 'Sättigung mit Hue/Saturation', text: zwei(a => `Jede Farbe lässt sich mit drei Werten beschreiben:

- **Hue**: der Farbton, also Rot, Gelb, Grün und so weiter. 0.5 lässt ihn, wie er ist.
- **Saturation**: die Sättigung. 0 ist grau, 1 ist normal, mehr ist knalliger.
- **Value**: die Helligkeit.

Viele Spiele drehen die Sättigung etwas hoch, damit die Welt fröhlicher wirkt.

**Aufgabe:** ${a}. Setz **Hue/Saturation/Value** zwischen Render Layers und Composite und stell Saturation auf 1.4 oder mehr, aber höchstens 2.5.`), tipp: 'Der Eingang für das Bild heißt bei diesem Knoten Color.', weg: 'Render Layers Image an Color, Color an Composite Image, Saturation 1.6.', mach(P) { leg(P, 'Bunt', baue([R, ['h', 'HueSat', { Saturation: 1.6 }], A], ['r.Image>h.Color', 'h.Color>a.Image'])); }, pruef: [da, bild, ['welt', 'Saturation liegt zwischen 1.4 und 2.5', E(M => im(M, 'HueSat') && knoten(M, 'HueSat').some(k => { const s = wert(M, k, 'Saturation', 1); return s >= 1.4 && s <= 2.5; }))]] },

  { ...B0, id: 'p-abend', t: 'Warmes Abendlicht', s: 'Schatten und Licht einzeln färben', text: zwei(a => `**Color Balance** färbt dunkle und helle Stellen getrennt:

- **Lift** wirkt auf die Schatten,
- **Gamma** auf die Mitte,
- **Gain** auf die hellen Stellen.

Weiß ändert nichts. Nimmst du bei **Color Gain** ein helles Orange, werden die Lichter warm. Mit einem hellen Blau bei **Color Lift** bleiben die Schatten kühl. So sehen viele Kinofilme aus.

**Aufgabe:** ${a} und färbe das Bild mit Color Balance: Gain in Richtung Orange oder Gelb, Lift in Richtung Blau. Benutze helle Farben.`), tipp: 'Gut klappen zum Beispiel `#ffe2b8` bei Color Gain und `#dce9ff` bei Color Lift.', weg: 'Render Layers Image an Color Balance Image, weiter an Composite. Color Gain #ffe2b8, Color Lift #dce9ff.', mach(P) { leg(P, 'Abendlicht', baue([R, ['b', 'Balance', { 'Color Gain': '#ffe2b8', 'Color Lift': '#dce9ff' }, { art: 'lgg' }], A], ['r.Image>b.Image', 'b.Image>a.Image'])); }, pruef: [da, bild, ['welt', 'Color Gain ist warm: mehr Rot als Blau', E(M => im(M, 'Balance') && knoten(M, 'Balance').some(k => { const [r, , b] = rot(wert(M, k, 'Color Gain', '#ffffff')); return r > b + 15; }))], ['welt', 'Color Lift ist kühl: mehr Blau als Rot', E(M => im(M, 'Balance') && knoten(M, 'Balance').some(k => { const [r, , b] = rot(wert(M, k, 'Color Lift', '#ffffff')); return b > r + 8; }))]] },

  { ...B0, id: 'p-glow', boden: '', o: { zeit: 22 }, extra: NEON, foto: WAND, t: 'Neonlicht strahlt', s: 'Glare mit Threshold', text: zwei(a => `Echte Kameras überstrahlen an sehr hellen Stellen. Der Knoten **Glare** macht das nach:

- **Threshold** ist die Grenze. Nur was heller ist, bekommt einen Schein.
- **Strength** ist die Stärke.
- **Size** ist die Größe des Scheins.
- Oben wählst du die Art: Bloom, Streaks (Streifen), Simple Star (Sternchen), Ghosts oder Sun Beams.

**Aufgabe:** ${a} und lass die Neonröhren strahlen: Threshold unter 1 und Strength mindestens 1.`), tipp: 'Probier danach auch die anderen Arten durch. Bei Streaks und Star siehst du, woher der Look aus Science-Fiction-Filmen kommt.', weg: 'Render Layers Image an Glare Image, weiter an Composite. Threshold 0.6, Strength 1.6.', mach(P) { leg(P, 'Strahlen', baue([R, ['g', 'Glare', { Threshold: .6, Strength: 1.8, Size: .6 }, { art: 'bloom' }], A], ['r.Image>g.Image', 'g.Image>a.Image'])); }, pruef: [da, bild, ['welt', 'Glare mit Threshold unter 1 und Strength ab 1', E(M => im(M, 'Glare') && knoten(M, 'Glare').some(k => wert(M, k, 'Threshold', .8) < 1 && wert(M, k, 'Strength', 1) >= 1))]] },

  { ...B0, id: 'p-comic', t: 'Comic-Look', s: 'Posterize und Outline', text: zwei(a => `Comics haben wenige Farbstufen und dicke Linien. Dafür brauchst du zwei Knoten hintereinander:

1. **Posterize** rundet jede Farbe auf wenige Stufen. Bei Steps 4 gibt es pro Farbe nur noch 4 Helligkeiten.
2. **Outline** findet Kanten. Er schaut, wo die Entfernung oder die Richtung der Fläche plötzlich springt, und malt dort eine Linie.

Die Reihenfolge zählt: Erst Farben vereinfachen, dann die Linien darüber.

**Aufgabe:** ${a} und bau die Kette Render Layers, Posterize, Outline, Composite. Steps soll zwischen 2 und 10 liegen.`), tipp: 'Thickness bei Outline macht die Linien dicker.', weg: 'Render Layers Image an Posterize Color, Posterize Color an Outline Image, Outline Image an Composite Image. Steps 6, Thickness 3.', mach(P) { leg(P, 'Comic', baue([R, ['p', 'Posterize', { Steps: 6 }], ['h', 'HueSat', { Saturation: 1.4 }], ['k', 'Kontur', { Thickness: 3 }], A], ['r.Image>p.Color', 'p.Color>h.Color', 'h.Color>k.Image', 'k.Image>a.Image'])); }, pruef: [da, ['welt', 'Posterize kommt vor Outline', E(M => kommt(M, 'Kontur', 'Image', 'Posterize'))], ['welt', 'Steps liegt zwischen 2 und 10', E(M => im(M, 'Posterize') && knoten(M, 'Posterize').some(k => { const s = wert(M, k, 'Steps', 8); return s >= 2 && s <= 10; }))], ['welt', 'Outline geht in Composite', E(M => im(M, 'Kontur', 'Render'))]] },

  { ...B0, id: 'p-pixel', t: 'Pixel-Spiel', s: 'Pixelate und Palette', text: zwei(a => `Alte Konsolen hatten wenige Bildpunkte und nur ein paar Farben.

- **Pixelate** macht große Kästchen. Size ist ihre Breite in Bildpunkten.
- **Palette** erlaubt nur die Farben aus ihrer Liste. Jeder Bildpunkt bekommt die Farbe, die am besten passt. Mit **Dither** mischt sie zwei Farben als Muster.

**Aufgabe:** ${a}. Bau Pixelate mit Size ab 4 und dahinter Palette mit mindestens 4 Farben.`), tipp: 'Stell „Pixel Size“ bei Palette genauso groß ein wie Size bei Pixelate, dann passt das Muster zu den Kästchen.', weg: 'Render Layers Image an Pixelate, weiter an Palette, weiter an Composite. Size 6, bei Palette Pixel Size 6.', mach(P) { leg(P, 'Pixel', baue([R, ['e', 'HueSat', { Saturation: 1.3, Value: 1.15 }], ['p', 'Pixel', { Size: 6 }], ['c', 'Palette', { Dither: .5, 'Pixel Size': 6 }, { r: [[0, '#1a1c2c'], [.12, '#5d275d'], [.24, '#b13e53'], [.36, '#ef7d57'], [.48, '#ffcd75'], [.6, '#38b764'], [.72, '#257179'], [.84, '#41a6f6'], [1, '#f4f4f4']], ip: 'constant' }], A], ['r.Image>e.Color', 'e.Color>p.Image', 'p.Image>c.Image', 'c.Image>a.Image'])); }, pruef: [da, ['welt', 'Pixelate mit Size ab 4 kommt vor Palette', E(M => kommt(M, 'Palette', 'Image', 'Pixel') && knoten(M, 'Pixel').some(k => wert(M, k, 'Size', 8) >= 4))], ['welt', 'Palette hat mindestens 4 Farben', E(M => im(M, 'Palette', 'Render') && knoten(M, 'Palette').some(k => !k.o.r || k.o.r.length >= 4))]] },

  { ...B0, id: 'p-maske', t: 'Nur die Mitte ist bunt', s: 'Eine Maske mischt zwei Bilder', text: zwei(a => `Eine **Maske** ist ein Bild aus Schwarz und Weiß. Sie sagt, wo ein Effekt wirkt.

**Mix Color** mischt zwei Bilder. Der **Factor** entscheidet an jeder Stelle: Bei 0 siehst du **A**, bei 1 siehst du **B**. Steckst du eine Maske hinein, ist also außen A und innen B.

**Aufgabe:** ${a}. Mach das Bild außen grau und in der Mitte bunt:

- RGB to BW an **A**
- Render Layers an **B**
- **Ellipse Mask** an **Factor**`), tipp: 'Mit Size stellst du bei Ellipse Mask die Größe ein, mit Softness wird der Rand weich.', weg: 'Render Layers Image an RGB to BW Color und an Mix Color B. Val an A. Ellipse Mask Mask an Factor. Result an Composite Image.', mach(P) { leg(P, 'Mitte', baue([R, ['b', 'BW'], ['e', 'EllipseMask', { Size: [.7, .7, 0], Softness: .3 }], ['m', 'MixColor'], A], ['r.Image>b.Color', 'e.Mask>m.Factor', 'b.Val>m.A', 'r.Image>m.B', 'm.Result>a.Image'])); }, pruef: [da, ['welt', 'Eine Maske steckt im Factor von Mix Color', E(M => kommt(M, 'MixColor', 'Factor', ['EllipseMask', 'BoxMask']))], ['welt', 'Ein Eingang ist grau, der andere bunt', E(M => { const g = e => kommt(M, 'MixColor', e, 'BW'), b = e => kommt(M, 'MixColor', e, 'Render') && !g(e); return g('A') && b('B') || g('B') && b('A'); })], ['welt', 'Mix Color geht in Composite', E(M => im(M, 'MixColor', 'Render'))]] },

  { ...B0, id: 'p-tiefe', t: 'Nebel aus der Entfernung', s: 'Depth und Map Range', text: zwei(a => `**Render Layers** kennt nicht nur die Farbe. Der Ausgang **Depth** sagt für jeden Bildpunkt, wie viele Meter er weg ist.

Für Mix Color brauchst du aber eine Zahl von 0 bis 1. Das macht **Map Range**: Es rechnet einen Bereich in einen anderen um, zum Beispiel 3 bis 25 Meter in 0 bis 1.

**Aufgabe:** ${a} und bau Nebel, der mit der Entfernung dichter wird:

- Depth an Map Range: **Value**
- Result an Mix Color: **Factor**
- A ist dein Bild, B eine helle Nebelfarbe`), tipp: 'From Min und From Max sind Meter: Dort fängt der Nebel an, und dort ist er ganz dicht. To Min bleibt 0, To Max 1.', weg: 'Render Layers Depth an Map Range Value (3 bis 25 auf 0 bis 1), Result an Mix Color Factor, Image an A, B auf #c9d6e2, Result an Composite.', mach(P) { leg(P, 'Nebel', baue([R, ['m', 'MapRange', { 'From Min': 4, 'From Max': 24, 'To Max': .95 }], ['x', 'MixColor', { B: '#c9d6e2' }], A], ['r.Depth>m.Value', 'm.Result>x.Factor', 'r.Image>x.A', 'x.Result>a.Image'])); }, pruef: [da, ['welt', 'Depth geht in Map Range', E(M => M.d.some(d => d[1] === 'Depth' && M.k.find(k => k.i === d[2])?.a === 'MapRange'))], ['welt', 'Map Range steuert den Factor', E(M => kommt(M, 'MixColor', 'Factor', 'MapRange'))], ['welt', 'Dein Bild steckt in A und B ist eine helle Farbe', E(M => kommt(M, 'MixColor', 'A', 'Render') && knoten(M, 'MixColor').some(k => !steckt(M, k, 'B') && Math.max(...rot(wert(M, k, 'B', '#808080'))) > 150))], ['welt', 'Mix Color geht in Composite', E(M => im(M, 'MixColor'))]] },

  { ...B0, id: 'p-wasser', t: 'Unter Wasser', s: 'Displace verschiebt das Bild', text: zwei(a => `**Displace** verschiebt jeden Bildpunkt um ein paar Pixel. Wohin, sagt der Eingang **Displacement**, ein Vektor aus X und Y.

Steckst du dort eine **Noise Texture** hinein, wackelt das Bild an jeder Stelle anders. Damit es sich bewegt, muss sich das Rauschen mit der Zeit ändern: **Scene Time** an den **W**-Eingang der Noise Texture (oben bei ihr 4D wählen) oder über **Mapping** und Location.

Noise liefert Werte von 0 bis 1. Zieh 0.5 ab, damit es in beide Richtungen geht, und nimm mal 40, damit man es sieht. Beides kann **Vector Math**.

**Aufgabe:** ${a}. Bau ein Bild, das schwankt, und mach es blau.`), tipp: 'Vector Math kennt Subtract und Scale. Blau wird es mit Mix Color auf Multiply oder mit Color Balance.', weg: 'Scene Time an Noise W (4D), Noise Color an Vector Math Subtract 0.5, weiter an Vector Math Scale 40, weiter an Displace Displacement. Render Layers an Displace Image, dann Mix Color (Multiply) mit Blau.', mach(P) { leg(P, 'Unterwasser', baue([R, ['t', 'Time', { Speed: .4 }], ['n', 'Noise', { Scale: 3.4, Detail: 1 }, { dim: '4' }], ['v', 'VecMath', { 'Vector 2': [.5, .5, .5] }, { art: 'sub' }], ['s', 'VecMath', { Scale: 46 }, { art: 'scale' }], ['d', 'Displace'], ['m', 'MixColor', { Factor: .9, B: '#3fb6e0' }, { art: 'mult' }], A], ['t.Time>n.W', 'n.Color>v.Vector', 'v.Vector>s.Vector', 's.Vector>d.Displacement', 'r.Image>d.Image', 'd.Image>m.A', 'm.Result>a.Image'])); }, pruef: [da, ['welt', 'Ein Muster steckt in Displacement', E(M => kommt(M, 'Displace', 'Displacement', ['Noise', 'Wave', 'Voronoi', 'Magic']))], ['welt', 'Es bewegt sich mit der Zeit', E(M => kommt(M, 'Displace', 'Displacement', 'Time'))], ['welt', 'Das verschobene Bild geht in Composite', E(M => im(M, 'Displace', 'Render'))], ['welt', 'Eine Farbe färbt es blau', E(M => blau(M) && im(M, ['MixColor', 'Balance']))]] },

  // Luau -------------------------------------------------------------------------------------------------------------
  { ...B0, id: 'p-l-nachtsicht', l: 'lua', o: { zeit: 20 }, t: 'Nachtsichtgerät', s: 'Effekt mit einer Taste schalten', extra(P) { strasse(P); leg(P, 'Nachtsicht', NACHTSICHT(), { an: false }); }, an: '@Spieler', art: 'lokal', name: 'Schalter', text: `Dein Bild-Effekt liegt im laufenden Spiel unter **Lighting**. Im Code hast du drei Möglichkeiten:

\`\`\`lua
local effekt = game:GetService("Lighting").Nachtsicht

effekt.Enabled = true    -- an oder aus
effekt.Intensity = 0.5   -- halb so stark
\`\`\`

Der Effekt „Nachtsicht“ ist schon fertig, aber noch aus.

**Aufgabe:** Mit der Taste **N** geht die Nachtsicht an, mit dem nächsten Druck wieder aus.`, tipp: 'Umschalten geht mit `effekt.Enabled = not effekt.Enabled`.', tasten: [[78, 20, 30]], bilder: 80, code: `local UserInputService = game:GetService("UserInputService")
local effekt = game:GetService("Lighting"):WaitForChild("Nachtsicht")

UserInputService.InputBegan:Connect(function(input, imChat)
	if imChat then return end
-	-- Hier die Taste N abfragen
+	if input.KeyCode == Enum.KeyCode.N then
+		effekt.Enabled = not effekt.Enabled
+	end
end)`, pruef: [['lauf', 'Nach einem Druck auf N ist die Nachtsicht an', 'game:GetService("Lighting").Nachtsicht.Enabled == true'], ['code', 'Es wird umgeschaltet und nicht nur eingeschaltet', c => /Enabled\s*=\s*not\b/.test(c) || /Enabled\s*=\s*false/.test(c) && /Enabled\s*=\s*true/.test(c) || /=\s*not\s+\w+/.test(c)]] },

  { ...B0, id: 'p-l-treffer', l: 'lua', t: 'Getroffen', s: 'Werte an den Effekt schicken', extra(P) { strasse(P); leg(P, 'Getroffen', TREFFER()); }, an: '@Figur', art: 'lokal', name: 'Lebensanzeige', text: `Im Effekt „Getroffen“ steckt ein Knoten **Attribute** mit dem Namen \`Schaden\`. Bei 0 sieht das Bild normal aus, bei 1 ist der Rand blutrot und alles grau.

Solche Werte setzt du mit \`SetAttribute\`:

\`\`\`lua
effekt:SetAttribute("Schaden", 0.5)
\`\`\`

**Aufgabe:** Immer wenn sich die Lebenspunkte ändern, soll „Schaden“ dazu passen: volles Leben ergibt 0, kein Leben ergibt 1. Zum Testen zieht das Skript nach einer Sekunde 60 Punkte ab.`, tipp: 'Der Anteil, der fehlt, ist `1 - leben / humanoid.MaxHealth`.', bilder: 110, code: `local humanoid = script.Parent:WaitForChild("Humanoid")
local effekt = game:GetService("Lighting"):WaitForChild("Getroffen")
effekt:SetAttribute("Schaden", 0)

humanoid.HealthChanged:Connect(function(leben)
-	-- Hier „Schaden“ ausrechnen und setzen
+	effekt:SetAttribute("Schaden", 1 - leben / humanoid.MaxHealth)
end)

-- Zum Testen
task.wait(1)
humanoid.Health -= 60`, pruef: [['lauf', 'Bei 40 von 100 Leben ist Schaden ungefähr 0.6', 'math.abs(game:GetService("Lighting").Getroffen:GetAttribute("Schaden") - (1 - game.Players.LocalPlayer.Character.Humanoid.Health / 100)) < 0.05 and game:GetService("Lighting").Getroffen:GetAttribute("Schaden") > 0.4'], ['code', 'SetAttribute steht in HealthChanged', /HealthChanged[\s\S]*SetAttribute/]] },

  { ...B0, id: 'p-l-tempo', l: 'lua', t: 'Sprint mit Tempo-Linien', s: 'Weich einblenden mit TweenService', extra(P) { strasse(P); leg(P, 'Tempo', TEMPO(), { gewicht: 0 }); }, an: '@Spieler', art: 'lokal', name: 'Sprint', text: `Springt ein Effekt plötzlich an, wirkt das hart. Schöner ist es, wenn er weich einblendet. **TweenService** ändert dafür \`Intensity\` Stück für Stück:

\`\`\`lua
TweenService:Create(effekt, TweenInfo.new(0.4), { Intensity = 1 }):Play()
\`\`\`

**Aufgabe:** Wird **Umschalt links** gedrückt, läuft die Figur mit 32 und „Tempo“ blendet auf 1. Beim Loslassen geht es zurück auf 16 und 0.`, tipp: 'Schreib dir eine Funktion `sprint(an)`, die beides macht, und ruf sie in InputBegan und InputEnded auf.', tasten: [[340, 20, 200]], bilder: 120, code: `local UserInputService = game:GetService("UserInputService")
local TweenService = game:GetService("TweenService")
local spieler = game:GetService("Players").LocalPlayer
local effekt = game:GetService("Lighting"):WaitForChild("Tempo")

local function sprint(an)
	local humanoid = spieler.Character and spieler.Character:FindFirstChildOfClass("Humanoid")
	if not humanoid then return end
	humanoid.WalkSpeed = if an then 32 else 16
-	-- Hier den Effekt weich ein- und ausblenden
+	TweenService:Create(effekt, TweenInfo.new(0.4), { Intensity = if an then 1 else 0 }):Play()
end

UserInputService.InputBegan:Connect(function(input)
	if input.KeyCode == Enum.KeyCode.LeftShift then sprint(true) end
end)
-- Hier fehlt noch das Loslassen
+UserInputService.InputEnded:Connect(function(input)
+	if input.KeyCode == Enum.KeyCode.LeftShift then sprint(false) end
+end)`, pruef: [['lauf', 'Beim Sprinten ist der Effekt ganz da', 'game:GetService("Lighting").Tempo.Intensity > 0.95'], ['lauf', 'Die Figur läuft mit 32', 'game.Players.LocalPlayer.Character.Humanoid.WalkSpeed == 32'], ['code', 'Es wird weich geblendet (TweenService)', /TweenService\s*:\s*Create|:\s*Create\s*\(\s*effekt/], ['code', 'Beim Loslassen geht es zurück', /InputEnded/]] },

  // C++ --------------------------------------------------------------------------------------------------------------
  { ...B0, id: 'p-c-nachtsicht', l: 'cpp', o: { zeit: 20 }, t: 'Nachtsichtgerät', s: 'Blendable mit einer Taste schalten', extra(P) { strasse(P); leg(P, 'Nachtsicht', NACHTSICHT(), { an: false }); }, name: 'Nachtheld', regeln: { pawn: 'ANachtheld' }, text: `Dein Bild-Effekt ist in Unreal ein **Post Process Material**. Es liegt unter \`/Game/PostProcess\` und heißt \`PP_\` und dann der Name:

\`\`\`cpp
UMaterialInterface* Effekt = LoadObject<UMaterialInterface>(nullptr, TEXT("/Game/PostProcess/PP_Nachtsicht"));
\`\`\`

Auf das Bild kommt es über die Kamera oder ein **Post Process Volume**. Die Zahl ist das Gewicht: 1 ist ganz an, 0 ist aus.

\`\`\`cpp
Camera->AddOrUpdateBlendable(Effekt, 1.0f);
\`\`\`

**Aufgabe:** Mit der Taste **N** geht die Nachtsicht an, mit dem nächsten Druck wieder aus.`, tipp: 'Merk dir in `bAn`, ob der Effekt an ist, und dreh den Wert mit `bAn = !bAn;` um.', tasten: [[78, 40, 50]], bilder: 100, code: `#include "CoreMinimal.h"
#include "GameFramework/Character.h"
#include "GameFramework/CharacterMovementComponent.h"
#include "Camera/CameraComponent.h"
#include "GameFramework/SpringArmComponent.h"

UCLASS()
class ANachtheld : public ACharacter
{
    GENERATED_BODY()

public:
    UPROPERTY(VisibleAnywhere)
    USpringArmComponent* Arm;

    UPROPERTY(VisibleAnywhere)
    UCameraComponent* Camera;

    UPROPERTY()
    UMaterialInterface* Effekt;

    bool bAn = false;

    ANachtheld()
    {
        Arm = CreateDefaultSubobject<USpringArmComponent>(TEXT("Arm"));
        Arm->SetupAttachment(RootComponent);
        Arm->TargetArmLength = 400.0f;
        Arm->bUsePawnControlRotation = true;
        Camera = CreateDefaultSubobject<UCameraComponent>(TEXT("Camera"));
        Camera->SetupAttachment(Arm);
        bUseControllerRotationYaw = false; // die Figur schaut dorthin, wohin sie läuft
        GetCharacterMovement()->bOrientRotationToMovement = true;
    }

    virtual void BeginPlay() override
    {
        Super::BeginPlay();
        Effekt = LoadObject<UMaterialInterface>(nullptr, TEXT("/Game/PostProcess/PP_Nachtsicht"));
    }

    virtual void SetupPlayerInputComponent(UInputComponent* PlayerInputComponent) override
    {
        Super::SetupPlayerInputComponent(PlayerInputComponent);
        PlayerInputComponent->BindKey(EKeys::N, IE_Pressed, this, &ANachtheld::Umschalten);
    }

    void Umschalten()
    {
-        // Hier umschalten
+        bAn = !bAn;
+        Camera->AddOrUpdateBlendable(Effekt, bAn ? 1.0f : 0.0f);
    }
};`, pruef: [['lauf', 'Nach einem Druck auf N ist die Nachtsicht an', '([&]{ auto H = UGameplayStatics::GetPlayerPawn(GetWorld(), 0); auto K = H ? H->FindComponentByClass<UCameraComponent>() : nullptr; if (K) for (auto& B : K->PostProcessSettings.WeightedBlendables.Array) if (B.Object && B.Weight > 0.9f) return true; for (TActorIterator<APostProcessVolume> It(GetWorld()); It; ++It) for (auto& B : It->Settings.WeightedBlendables.Array) if (B.Object && B.Weight > 0.9f) return true; return false; })()'], ['code', 'AddOrUpdateBlendable oder AddBlendable wird benutzt', /Add(OrUpdate)?Blendable\s*\(/], ['code', 'Es wird umgeschaltet und nicht nur eingeschaltet', c => /=\s*!\s*\w+/.test(c) || /RemoveBlendable/.test(c) || /if\s*\(\s*!?\s*bAn/.test(c)]] },

  { ...B0, id: 'p-c-treffer', l: 'cpp', t: 'Getroffen', s: 'Dynamic Material Instance im Post Process', extra(P) { strasse(P); leg(P, 'Getroffen', TREFFER()); P.teile.push(T('Regler', [0, 40, 0], [1, 1, 1], '#ffffff', { durch: true, klasse: 'ATrefferbild', vorlage: false })); }, name: 'Trefferbild', text: `Im Effekt „Getroffen“ steckt ein Knoten **Attribute** mit dem Namen \`Schaden\`, in Unreal ein **Scalar Parameter**. Bei 0 sieht das Bild normal aus, bei 1 ist der Rand blutrot.

Ändern darfst du nur eine eigene Kopie des Materials, eine **Dynamic Material Instance**. Sie kommt statt des Originals ins Volume:

\`\`\`cpp
Dyn = UMaterialInstanceDynamic::Create(Effekt, this);
Volume->AddOrUpdateBlendable(Dyn, 1.0f);
Dyn->SetScalarParameterValue(TEXT("Schaden"), 0.5f);
\`\`\`

**Aufgabe:** \`Schaden\` springt bei einem Treffer auf 1. Lass ihn in \`Tick\` jede Sekunde um 0.4 sinken, aber nie unter 0, und schick ihn an den Effekt.`, tipp: '`Schaden = FMath::Max(Schaden - 0.4f * DeltaTime, 0.0f);`', bilder: 100, code: `#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "Engine/PostProcessVolume.h"
#include "EngineUtils.h"

UCLASS()
class ATrefferbild : public AActor
{
    GENERATED_BODY()

public:
    UPROPERTY()
    UMaterialInstanceDynamic* Dyn = nullptr;

    float Schaden = 1.0f;

    ATrefferbild()
    {
        PrimaryActorTick.bCanEverTick = true;
    }

    virtual void BeginPlay() override
    {
        Super::BeginPlay();
        UMaterialInterface* Effekt = LoadObject<UMaterialInterface>(nullptr, TEXT("/Game/PostProcess/PP_Getroffen"));
        Dyn = UMaterialInstanceDynamic::Create(Effekt, this);
        for (TActorIterator<APostProcessVolume> It(GetWorld()); It; ++It)
        {
            It->AddOrUpdateBlendable(Effekt, 0.0f);
            It->AddOrUpdateBlendable(Dyn, 1.0f);
        }
    }

    virtual void Tick(float DeltaTime) override
    {
        Super::Tick(DeltaTime);
-        // Schaden senken und an Dyn schicken
+        Schaden = FMath::Max(Schaden - 0.4f * DeltaTime, 0.0f);
+        Dyn->SetScalarParameterValue(TEXT("Schaden"), Schaden);
    }
};`, pruef: [['lauf', 'Nach anderthalb Sekunden ist Schaden etwa 0.4', '([&]{ for (TActorIterator<APostProcessVolume> It(GetWorld()); It; ++It) for (auto& B : It->Settings.WeightedBlendables.Array) if (auto D = Cast<UMaterialInstanceDynamic>(B.Object)) { const float S = D->K2_GetScalarParameterValue(TEXT("Schaden")); return S > 0.25f && S < 0.6f; } return false; })()'], ['code', 'Schaden hängt von DeltaTime ab', /DeltaTime/], ['code', 'Er wird nie kleiner als 0', /FMath::(Max|Clamp|FInterpConstantTo|FInterpTo)|if\s*\([^)]*Schaden\s*[<>]/]] },

  { ...B0, id: 'p-c-tempo', l: 'cpp', t: 'Tempo-Linien beim Sprint', s: 'Weich einblenden mit FInterpTo', extra(P) { strasse(P); leg(P, 'Tempo', TEMPO(), { an: false }); }, name: 'Sprinter', regeln: { pawn: 'ASprinter' }, text: `Springt ein Effekt plötzlich an, wirkt das hart. Mit \`FMath::FInterpTo\` nähert sich ein Wert weich seinem Ziel:

\`\`\`cpp
Staerke = FMath::FInterpTo(Staerke, Ziel, DeltaTime, 8.0f);
\`\`\`

Die letzte Zahl ist das Tempo: je größer, desto schneller.

**Aufgabe:** Beim Sprinten (Umschalt links) ist das Ziel 1, sonst 0. Lass \`Staerke\` in \`Tick\` weich dorthin laufen und gib sie als Gewicht an den Effekt.`, tipp: 'Das Gewicht ist die zweite Zahl bei `Camera->AddOrUpdateBlendable(Effekt, Staerke);`.', tasten: [[340, 20, 200]], bilder: 130, code: `#include "CoreMinimal.h"
#include "GameFramework/Character.h"
#include "GameFramework/CharacterMovementComponent.h"
#include "Camera/CameraComponent.h"
#include "GameFramework/SpringArmComponent.h"

UCLASS()
class ASprinter : public ACharacter
{
    GENERATED_BODY()

public:
    UPROPERTY(VisibleAnywhere)
    USpringArmComponent* Arm;

    UPROPERTY(VisibleAnywhere)
    UCameraComponent* Camera;

    UPROPERTY()
    UMaterialInterface* Effekt;

    bool bSprint = false;
    float Staerke = 0.0f;

    ASprinter()
    {
        PrimaryActorTick.bCanEverTick = true;
        Arm = CreateDefaultSubobject<USpringArmComponent>(TEXT("Arm"));
        Arm->SetupAttachment(RootComponent);
        Arm->bUsePawnControlRotation = true;
        Camera = CreateDefaultSubobject<UCameraComponent>(TEXT("Camera"));
        Camera->SetupAttachment(Arm);
        bUseControllerRotationYaw = false; // die Figur schaut dorthin, wohin sie läuft
        GetCharacterMovement()->bOrientRotationToMovement = true;
    }

    virtual void BeginPlay() override
    {
        Super::BeginPlay();
        Effekt = LoadObject<UMaterialInterface>(nullptr, TEXT("/Game/PostProcess/PP_Tempo"));
    }

    virtual void SetupPlayerInputComponent(UInputComponent* PlayerInputComponent) override
    {
        Super::SetupPlayerInputComponent(PlayerInputComponent);
        PlayerInputComponent->BindKey(EKeys::LeftShift, IE_Pressed, this, &ASprinter::Los);
        PlayerInputComponent->BindKey(EKeys::LeftShift, IE_Released, this, &ASprinter::Stopp);
    }

    void Los() { bSprint = true; GetCharacterMovement()->MaxWalkSpeed = 1000.0f; }
    void Stopp() { bSprint = false; GetCharacterMovement()->MaxWalkSpeed = 600.0f; }

    virtual void Tick(float DeltaTime) override
    {
        Super::Tick(DeltaTime);
-        // Staerke weich ändern und an die Kamera geben
+        const float Ziel = bSprint ? 1.0f : 0.0f;
+        Staerke = FMath::FInterpTo(Staerke, Ziel, DeltaTime, 8.0f);
+        Camera->AddOrUpdateBlendable(Effekt, Staerke);
    }
};`, pruef: [['lauf', 'Beim Sprinten ist der Effekt fast ganz da', '([&]{ auto H = UGameplayStatics::GetPlayerPawn(GetWorld(), 0); auto K = H ? H->FindComponentByClass<UCameraComponent>() : nullptr; if (K) for (auto& B : K->PostProcessSettings.WeightedBlendables.Array) if (B.Object && B.Weight > 0.9f) return true; return false; })()'], ['code', 'Es wird weich geblendet', /FInterpTo|FInterpConstantTo|Lerp/], ['code', 'Das Gewicht geht an die Kamera', /AddOrUpdateBlendable\s*\(\s*Effekt/]] },
];
function NACHTSICHT() { return baue([R, ['b', 'BW'], ['e', 'Exposure', { Exposure: 4 }], ramp('f', [[0, '#010a02'], [.35, '#17a52c'], [1, '#d9ffd0']]), ['k', 'Korn', { Strength: .7, Size: 2.4 }], ['v', 'Vignette', { Strength: 1, Size: .5, Softness: .3, Roundness: 1 }], A], ['r.Image>b.Color', 'b.Val>e.Image', 'e.Image>f.Fac', 'f.Color>k.Image', 'k.Image>v.Image', 'v.Image>a.Image']); }
function TREFFER() { return baue([R, ['s', 'Attribute', { Default: 0 }, { name: 'Schaden', art: 'f' }], ['h', 'HueSat'], ['m', 'MapRange', { 'To Min': 1, 'To Max': .15 }], ['v', 'Vignette', { Color: '#a30012', Size: .32, Softness: .75, Roundness: .4 }], A], ['s.Fac>m.Value', 'm.Result>h.Saturation', 'r.Image>h.Color', 'h.Color>v.Image', 's.Fac>v.Strength', 'v.Image>a.Image']); }
function TEMPO() { return baue([R, ['d', 'Richtung', { Scale: 1.1 }], ['l', 'Tempo', { Count: 110, Inner: .42, Strength: .65 }], A], ['r.Image>d.Image', 'd.Image>l.Image', 'l.Image>a.Image']); }
