// Übungen zu den Knoten. Sie gelten für beide Studios, außer es steht l dabei. Code: Zeilen mit + stehen nur in der Lösung, mit - nur am Start.
import { teil } from './welt2.js';
import { baue, knoten, kommt, vorher, steckt, wert, rot, matdes } from './kn-plan.js';
const T = (name, p, g, farbe = '#ffffff', o = {}) => teil({ name, p, g, farbe, ...o });
const kugel = (o = {}) => T('Kugel', [0, 6, -16], [11, 11, 11], '#ffffff', { form: 'kugel', ...o }), wand = (o = {}) => T('Wand', [0, 6, -18], [18, 12, 1], '#ffffff', o);
/** fertiges Material in ein Projekt legen und einem Teil geben */
const leg = (P, name, plan, T0) => { const M = { id: 'm' + name.toLowerCase().replace(/\W/g, ''), name, hoch: P.lang === 'cpp' ? 'z' : 'y', ...plan }; P.mats = [...(P.mats || []).filter(m => m.name !== name), M]; for (const n of [T0].flat()) { const o = P.teile.find(t => t.name === n); if (o) o.mat = 'm:' + name; } return M; };
const P_ = 'Principled', OUT = 'p.BSDF>o.Surface', o = ['o', 'Output'], p = (w = {}, q = {}) => ['p', P_, w, q], ramp = (n, r) => [n, 'Ramp', {}, { r, ip: 'linear' }];
const da = n => ['welt', `Ein eigenes Material liegt auf „${n}“`, P => !!matdes(P, n)], M = (n, f) => P => { const m = matdes(P, n); return !!m && kommt(m, 'Output', 'Surface') !== undefined && f(m, P); };
const oeffne = { lua: 'Öffne oben **Material-Knoten**', cpp: 'Öffne oben den **Material Editor**' }, zwei = f => ({ lua: f(oeffne.lua, 'lua'), cpp: f(oeffne.cpp, 'cpp') });
/** Blick fürs Vorschaubild */
const NAH = { von: [.3, .2, 1], mitte: [0, 5.4, -16], weit: 24 };
const hinweis = 'Neue Knoten holst du mit dem Knopf „Knoten“. Am PC geht auch ein Rechtsklick auf die freie Fläche. Zum Verbinden ziehst du von Punkt zu Punkt, am Handy tippst du beide nacheinander an.';
export const KNOTEN = [
  { id: 'k-farbe', foto: NAH, st: 6, t: 'Dein erstes Material', s: 'Farbe und Glanz', teile: () => [kugel()], text: zwei(a => `Ein **Material** besteht aus Knoten. Jeder Knoten macht eine Sache und gibt sein Ergebnis nach rechts weiter. Ganz rechts steht **Material Output**. Davor steht **Principled BSDF**, der bestimmt, wie die Oberfläche aussieht.

- **Base Color** ist die Farbe.
- **Roughness** ist die Rauheit: 0 glänzt wie ein Spiegel, 1 ist matt wie Kreide.

**Aufgabe:** ${a} und leg ein neues Material an. Mach es rot und glänzend (Roughness unter 0.3). Leg es mit **Auf Teile legen** auf die Kugel.`), tipp: 'Klick die Kugel zuerst in der Welt an. Dann schlägt „Auf Teile legen“ sie gleich vor.', weg: 'Neues Material, bei Principled BSDF die Base Color auf Rot und Roughness auf 0.15 stellen, dann Auf Teile legen und Kugel wählen.', mach(P) { leg(P, 'Rot', baue([p({ 'Base Color': '#d81f1f', Roughness: .15 }), o], [OUT]), 'Kugel'); }, pruef: [da('Kugel'), ['welt', 'Die Farbe ist rot', M('Kugel', m => { const [r, g, b] = rot(wert(m, knoten(m, P_)[0], 'Base Color', '#cccccc') || '#000000'); return r > 130 && g < r * .5 && b < r * .5; })], ['welt', 'Es glänzt (Roughness unter 0.3)', M('Kugel', m => { const r = wert(m, knoten(m, P_)[0], 'Roughness', .5); return r !== null && r < .3; })]] },

  { id: 'k-gold', foto: NAH, st: 6, t: 'Gold', s: 'Metallic macht aus Farbe Metall', teile: () => [kugel(), T('Sockel', [0, .4, -16], [9, .8, 9], '#4a4f57', { mat: 'Marble' })], text: zwei(a => `**Metallic** sagt, ob etwas Metall ist: 0 heißt nein, 1 heißt ja. Metall hat keine eigene helle Fläche. Es spiegelt die Umgebung und färbt sie dabei ein.

**Aufgabe:** ${a} und bau Gold: Metallic auf 1, Roughness zwischen 0.1 und 0.4, und eine gelbe Base Color. Leg es auf die Kugel.`), tipp: 'Goldgelb ist zum Beispiel `#ffc24a`. Bei Metall wirkt eine helle Farbe besser als eine dunkle.', weg: 'Principled BSDF: Base Color #ffc24a, Metallic 1, Roughness 0.22.', mach(P) { leg(P, 'Gold', baue([p({ 'Base Color': '#ffc24a', Metallic: 1, Roughness: .22 }), o], [OUT]), 'Kugel'); }, pruef: [da('Kugel'), ['welt', 'Metallic ist 1', M('Kugel', m => wert(m, knoten(m, P_)[0], 'Metallic', 0) >= .9)], ['welt', 'Roughness liegt zwischen 0.1 und 0.4', M('Kugel', m => { const r = wert(m, knoten(m, P_)[0], 'Roughness', .5); return r !== null && r >= .1 && r <= .4; })], ['welt', 'Die Farbe ist goldgelb', M('Kugel', m => { const [r, g, b] = rot(wert(m, knoten(m, P_)[0], 'Base Color', '#cccccc') || '#000000'); return r > 170 && g > 110 && g < r + 5 && b < g * .75; })]] },

  { id: 'k-neon', foto: NAH, st: 6, t: 'Neonschild', s: 'Emission lässt etwas leuchten', o: { zeit: 21 }, teile: () => [T('Schild', [0, 6, -18], [14, 5, .6], '#ffffff'), T('Mauer', [0, 6, -19], [24, 14, 1], '#8a5a48', { mat: 'Brick' })], text: zwei(a => `Mit **Emission** leuchtet eine Oberfläche von selbst. **Emission Color** ist die Farbe des Lichts, **Emission Strength** die Stärke. Ab etwa 2 strahlt es über den Rand hinaus.

Die beiden Werte stecken beim Principled BSDF unter dem Pfeil **Emission**.

**Aufgabe:** ${a} und lass das Schild in einer kräftigen Farbe leuchten, Stärke mindestens 2.`), tipp: 'Klapp „Emission“ beim Principled BSDF auf. Weiß zählt nicht als kräftige Farbe.', weg: 'Emission Color auf Pink oder Türkis stellen, Emission Strength auf 4, auf das Schild legen.', mach(P) { leg(P, 'Neonpink', baue([p({ 'Base Color': '#1a0512', 'Emission Color': '#ff2f92', 'Emission Strength': 4 }), o], [OUT]), 'Schild'); }, pruef: [da('Schild'), ['welt', 'Emission Strength ist mindestens 2', M('Schild', m => knoten(m, P_).some(k => wert(m, k, 'Emission Strength', 0) >= 2) || knoten(m, 'Emission').some(k => wert(m, k, 'Strength', 1) >= 2))], ['welt', 'Das Licht hat eine kräftige Farbe', M('Schild', m => { const f = h => { const c = rot(h); return Math.max(...c) - Math.min(...c) > 90; }; return knoten(m, P_).some(k => steckt(m, k, 'Emission Color') || f(wert(m, k, 'Emission Color', '#ffffff'))) && kommt(m, 'Output', 'Surface', P_) || knoten(m, 'Emission').some(k => steckt(m, k, 'Color') || f(wert(m, k, 'Color', '#ffffff'))); })]] },

  { id: 'k-muster', foto: NAH, st: 6, t: 'Flecken aus Zufall', s: 'Noise Texture und Color Ramp', teile: () => [kugel()], text: zwei(a => `**Noise Texture** macht weiche, zufällige Flecken. Ihr Ausgang **Fac** ist eine Zahl von 0 bis 1 an jeder Stelle.

Die **Color Ramp** macht aus so einer Zahl eine Farbe: links die Farbe für 0, rechts die für 1. Mit dem Plus kommen weitere Farben dazu.

**Aufgabe:** ${a}. Bau die Kette Noise Texture, Color Ramp, Principled BSDF. Die Color Ramp soll mindestens 3 Farben haben. Leg das Material auf die Kugel.`), tipp: hinweis, weg: 'Noise: Fac mit Color Ramp: Fac verbinden, Color Ramp: Color mit Principled BSDF: Base Color.', mach(P) { leg(P, 'Flecken', baue([['t', 'TexCoord'], ['n', 'Noise', { Scale: .35, Detail: 4 }], ramp('r', [[.35, '#123a5c'], [.5, '#2fa88a'], [.62, '#f3d36b']]), p({ Roughness: .4 }), o], ['t.Object>n.Vector', 'n.Fac>r.Fac', 'r.Color>p.Base Color', OUT]), 'Kugel'); }, pruef: [da('Kugel'), ['welt', 'Noise Texture läuft in eine Color Ramp', M('Kugel', m => kommt(m, 'Ramp', 'Fac', 'Noise'))], ['welt', 'Die Color Ramp bestimmt die Base Color', M('Kugel', m => kommt(m, P_, 'Base Color', 'Ramp'))], ['welt', 'Die Color Ramp hat mindestens 3 Farben', M('Kugel', m => vorher(m, P_, 'Base Color').some(k => k.a === 'Ramp' && k.o.r?.length >= 3))]] },

  { id: 'k-ziegel', foto: NAH, st: 6, t: 'Ziegelwand mit Fugen', s: 'Bump macht Tiefe', teile: () => [wand()], text: zwei(a => `Mit **Bump** sieht eine glatte Fläche uneben aus. Der Knoten bekommt eine **Height**: Helles steht vor, Dunkles liegt tiefer. Heraus kommt eine **Normal**, die zum Principled BSDF gehört.

**Brick Texture** hat zwei Ausgänge: **Color** für die Farbe, **Fac** ist in den Fugen 1 und auf den Steinen 0. Die Fugen sollen tiefer liegen, also braucht Bump hier **Invert**.

**Aufgabe:** ${a}. Bau eine Ziegelwand: Color an Base Color, Fac an Height, Normal an Normal. Setz bei Bump den Haken Invert.`), tipp: 'Sind die Steine zu groß oder zu klein, dreh bei Brick Texture an Scale.', weg: 'Brick Texture: Color an Principled Base Color, Fac an Bump Height, Haken bei Invert, Bump Normal an Principled Normal.', mach(P) { leg(P, 'Ziegel', baue([['t', 'TexCoord'], ['b', 'Brick', { Color1: '#a8442c', Color2: '#7d2f20', Mortar: '#b8b1a4', Scale: 1 }], ['h', 'Bump', { Strength: .8, Distance: .08 }, { um: true }], p({ Roughness: .85 }), o], ['t.Object>b.Vector', 'b.Color>p.Base Color', 'b.Fac>h.Height', 'h.Normal>p.Normal', OUT]), 'Wand'); }, pruef: [da('Wand'), ['welt', 'Die Ziegelfarbe geht an Base Color', M('Wand', m => kommt(m, P_, 'Base Color', 'Brick'))], ['welt', 'Brick Texture bestimmt die Höhe von Bump', M('Wand', m => kommt(m, 'Bump', 'Height', 'Brick'))], ['welt', 'Bump geht an Normal', M('Wand', m => kommt(m, P_, 'Normal', 'Bump'))]] },

  { id: 'k-fliessen', foto: { von: [.25, .6, 1], mitte: [0, 0, -20], weit: 38 }, st: 6, t: 'Fließender Strom', s: 'Time bewegt das Muster', teile: () => [T('Strom', [0, .6, -22], [16, .4, 30], '#ffffff'), T('Ufer1', [-10, 1, -22], [4, 2, 30], '#7a6a4c', { mat: 'Rock' }), T('Ufer2', [10, 1, -22], [4, 2, 30], '#7a6a4c', { mat: 'Rock' })], text: zwei(a => `Der Knoten **Time** zählt die Sekunden. Steckst du ihn irgendwo hinein, ändert sich der Wert mit der Zeit.

**Mapping** verschiebt, dreht und vergrößert ein Muster. Sein Eingang **Location** ist ein Vektor aus X, Y und Z. Einen Vektor baust du aus Zahlen mit **Combine XYZ**.

**Aufgabe:** ${a} und lass ein Muster über den Strom fließen: Time in Combine XYZ, weiter in Mapping: Location, dann in eine Textur und von dort in die Farbe.`), tipp: 'Texture Coordinate: Object gehört an Mapping: Vector. Speed bei Time macht es schneller.', weg: 'Time an Combine XYZ, das an Mapping Location. Texture Coordinate Object an Mapping Vector. Mapping an Noise Vector, Noise Fac an Color Ramp, Color an Base Color.', mach(P) { const y = P.lang === 'cpp' ? 'Y' : 'Z'; leg(P, 'Strom', baue([['z', 'Time', { Speed: 2 }], ['x', 'ComXYZ'], ['t', 'TexCoord'], ['m', 'Mapping', { Scale: [1, 1, .35] }], ['n', 'Noise', { Scale: .5, Detail: 5, Distortion: .8 }], ramp('r', [[.32, '#06304f'], [.52, '#1487ab'], [.7, '#d9fbff']]), ['b', 'Bump', { Strength: .5, Distance: .1 }], p({ Roughness: .12 }), o], [`z.Time>x.${y}`, 'x.Vector>m.Location', 't.Object>m.Vector', 'm.Vector>n.Vector', 'n.Fac>r.Fac', 'r.Color>p.Base Color', 'n.Fac>b.Height', 'b.Normal>p.Normal', OUT]), 'Strom'); }, pruef: [da('Strom'), ['welt', 'Time steuert Mapping, Panner oder die Textur', M('Strom', m => kommt(m, P_, 'Base Color', 'Time') || kommt(m, 'Output', 'Surface', 'Time'))], ['welt', 'Eine Textur macht die Farbe', M('Strom', m => vorher(m, 'Output', 'Surface').some(k => ['Noise', 'Voronoi', 'Wave', 'Magic', 'Image', 'Surface', 'Checker', 'Gradient', 'Hexagon'].includes(k.a)))], ['welt', 'Das Muster wird verschoben, nicht nur umgefärbt', M('Strom', m => kommt(m, 'Mapping', 'Location', 'Time') || kommt(m, 'Panner', null, 'Time') || knoten(m, 'Panner').length > 0 || ['Noise', 'Voronoi', 'Wave'].some(a => kommt(m, a, null, 'Time')))]] },

  { id: 'k-schnee', foto: { von: [.3, .35, 1], mitte: [2.5, 4.2, -17], weit: 28 }, st: 6, t: 'Schnee nur oben', s: 'Wohin zeigt die Fläche?', teile: () => [T('Fels', [0, 4.6, -18], [14, 11, 12], '#ffffff', { form: 'kugel' }), T('Stein', [10.5, 2.4, -14], [6, 5, 6], '#ffffff', { r: [18, 30, 0] })], text: { lua: `Jede Stelle einer Oberfläche zeigt irgendwohin. Diese Richtung heißt **Normal**. Beim Knoten **Geometry** ist der Y-Wert der Normal oben 1, an den Seiten 0 und unten -1.

Mit **Separate XYZ** holst du den Y-Wert heraus. Als **Factor** bei **Mix Color** entscheidet er dann: Schnee oder Stein?

**Aufgabe:** Öffne oben **Material-Knoten**. Bau ein Material, das oben weiß und an den Seiten grau ist, und leg es auf den Fels.`, cpp: `Jede Stelle einer Oberfläche zeigt irgendwohin. Diese Richtung heißt **Normal**. Beim Knoten **Geometry** ist der Z-Wert der Normal oben 1, an den Seiten 0 und unten -1. In Unreal heißt er PixelNormalWS.

Mit **Separate XYZ** holst du den Z-Wert heraus. Als **Factor** bei **Mix Color** entscheidet er dann: Schnee oder Stein?

**Aufgabe:** Öffne oben den **Material Editor**. Bau ein Material, das oben weiß und an den Seiten grau ist, und leg es auf den Fels.` }, tipp: 'Eine Color Ramp zwischen Separate XYZ und Mix Color macht die Kante schärfer.', weg: 'Geometry Normal an Separate XYZ, davon die Achse nach oben an eine Color Ramp, Color an Mix Color Factor. A ist grau, B ist weiß. Result an Base Color.', mach(P) { const y = P.lang === 'cpp' ? 'Z' : 'Y'; leg(P, 'Schneefels', baue([['g', 'Geometry'], ['s', 'SepXYZ'], ramp('r', [[.35, '#000000'], [.5, '#ffffff']]), ['t', 'TexCoord'], ['n', 'Noise', { Scale: 2, Detail: 7, Roughness: .6 }], ramp('q', [[.35, '#45423f'], [.65, '#8d8780']]), ['b', 'Bump', { Strength: .7, Distance: .12 }], ['m', 'MixColor', { B: '#f4f8ff' }], p({ Roughness: .8 }), o], ['g.Normal>s.Vector', `s.${y}>r.Fac`, 'r.Color>m.Factor', 't.Object>n.Vector', 'n.Fac>q.Fac', 'q.Color>m.A', 'n.Fac>b.Height', 'b.Normal>p.Normal', 'm.Result>p.Base Color', OUT]), ['Fels', 'Stein']); }, pruef: [da('Fels'), ['welt', 'Die Richtung der Fläche wird zerlegt', M('Fels', m => kommt(m, 'SepXYZ', 'Vector', ['Geometry', 'TexCoord', 'NormalN']) || knoten(m, 'NormalN').length > 0)], ['welt', 'Sie entscheidet beim Mischen', M('Fels', m => ['MixColor', 'MixShader', 'Mix'].some(a => kommt(m, a, a === 'MixShader' ? 'Fac' : 'Factor', ['SepXYZ', 'NormalN'])) || kommt(m, 'Ramp', 'Fac', ['SepXYZ', 'NormalN']))], ['welt', 'Das Ergebnis geht in die Ausgabe', M('Fels', m => kommt(m, 'Output', 'Surface', ['SepXYZ', 'NormalN']))]] },

  { id: 'k-feld', foto: NAH, st: 6, t: 'Kraftfeld', s: 'Leuchtender Rand mit Layer Weight', o: { zeit: 19 }, teile: () => [kugel({ name: 'Schild' }), T('Kern', [0, 6, -16], [3, 3, 3], '#ffd43b', { form: 'kugel', mat: 'Neon' })], text: zwei(a => `**Layer Weight** weiß, wie schräg du auf eine Fläche schaust. Der Ausgang **Facing** ist am Rand der Kugel 1 und in der Mitte 0.

**Alpha** sagt, wie deckend etwas ist: 1 ganz, 0 unsichtbar.

**Aufgabe:** ${a} und bau ein Kraftfeld für die Kugel „Schild“: am Rand sichtbar, in der Mitte fast durchsichtig. Es soll in einer Farbe leuchten.`), tipp: 'Facing geht an Alpha. Unter Emission stellst du Farbe und Stärke ein.', weg: 'Layer Weight Facing an Principled Alpha, Emission Color hellblau, Emission Strength 2.', mach(P) { leg(P, 'Kraftfeld', baue([['l', 'LayerWeight', { Blend: .35 }], p({ 'Base Color': '#0b3a5c', Roughness: .2, 'Emission Color': '#2fb4ff', 'Emission Strength': 2.4 }), o], ['l.Facing>p.Alpha', OUT]), 'Schild'); }, pruef: [da('Schild'), ['welt', 'Layer Weight oder Fresnel steuert Alpha', M('Schild', m => kommt(m, P_, 'Alpha', ['LayerWeight', 'Fresnel']) || kommt(m, 'MixShader', 'Fac', ['LayerWeight', 'Fresnel']) && knoten(m, 'Transparent').length > 0)], ['welt', 'Es leuchtet', M('Schild', m => knoten(m, P_).some(k => steckt(m, k, 'Emission Strength') || wert(m, k, 'Emission Strength', 0) > 0) || knoten(m, 'Emission').length > 0)]] },

  { id: 'k-rost', foto: NAH, st: 6, t: 'Rost auf Metall', s: 'Zwei Shader mischen', teile: () => [T('Tonne', [0, 5.5, -16], [9, 11, 9], '#ffffff', { form: 'zylinder' })], text: zwei(a => `**Mix Shader** mischt zwei ganze Oberflächen. **Fac** entscheidet: 0 zeigt die erste, 1 die zweite, dazwischen wird gemischt.

Steckt an Fac ein Muster, wechseln sich beide ab: hier blankes Metall, dort stumpfer Rost.

**Aufgabe:** ${a}. Bau zwei Principled BSDF: einen mit Metallic 1, einen rotbraunen matten. Misch sie mit Mix Shader und einer Noise Texture. Leg das Material auf die Tonne.`), tipp: 'Zwischen Noise und Fac hilft eine Color Ramp mit zwei eng beieinander liegenden Farben: So werden die Ränder scharf.', weg: 'Beide BSDF-Ausgänge an Shader und Shader 2, Noise Fac über eine Color Ramp an Fac, Mix Shader an Material Output.', mach(P) { leg(P, 'Rosttonne', baue([['t', 'TexCoord'], ['n', 'Noise', { Scale: .5, Detail: 8, Roughness: .65 }], ramp('r', [[.5, '#000000'], [.56, '#ffffff']]), p({ 'Base Color': '#b9c0c8', Metallic: 1, Roughness: .3 }), ['q', P_, { 'Base Color': '#7a3515', Roughness: .95 }], ['x', 'MixShader'], o], ['t.Object>n.Vector', 'n.Fac>r.Fac', 'r.Color>x.Fac', 'p.BSDF>x.Shader', 'q.BSDF>x.Shader 2', 'x.Shader>o.Surface']), 'Tonne'); }, pruef: [da('Tonne'), ['welt', 'Mix Shader geht in die Ausgabe', M('Tonne', m => kommt(m, 'Output', 'Surface', 'MixShader'))], ['welt', 'Zwei verschiedene Shader hängen daran', M('Tonne', m => knoten(m, 'MixShader').some(k => steckt(m, k, 'Shader') && steckt(m, k, 'Shader 2') && m.d.find(d => d[2] === k.i && d[3] === 'Shader')[0] !== m.d.find(d => d[2] === k.i && d[3] === 'Shader 2')[0]))], ['welt', 'Eine Textur steuert Fac', M('Tonne', m => kommt(m, 'MixShader', 'Fac', ['Noise', 'Voronoi', 'Wave', 'Magic', 'White', 'Edge']))], ['welt', 'Ein Teil davon ist Metall', M('Tonne', m => knoten(m, P_).some(k => wert(m, k, 'Metallic', 0) >= .8) || knoten(m, 'MetalBSDF').length > 0 || knoten(m, 'Glossy').length > 0)]] },

  { id: 'k-gitter', foto: NAH, st: 6, t: 'Zaun mit Löchern', s: 'Alpha und Blend Mode', teile: () => [T('Zaun', [0, 5, -16], [18, 10, .3], '#ffffff'), T('Kiste', [2, 2, -24], [4, 4, 4], '#a9754a', { mat: 'WoodPlanks' })], text: { lua: `Löcher brauchst du nicht zu modellieren. Es reicht, wenn **Alpha** an manchen Stellen 0 ist.

Links unter Einstellungen gibt es **Blend Mode**. Bei **Alpha Clip** wird alles unter der Schwelle ganz weggelassen. Das ist schnell und auch der Schatten hat Löcher.

**Aufgabe:** Öffne oben **Material-Knoten**. Bau einen Zaun aus einer Textur, die an Alpha geht, und stell Blend Mode auf Alpha Clip.`, cpp: `Löcher brauchst du nicht zu modellieren. Es reicht, wenn **Alpha** an manchen Stellen 0 ist. In Unreal heißt das Opacity Mask.

Links unter Einstellungen gibt es **Blend Mode**. Bei **Masked** wird alles unter der Schwelle ganz weggelassen. Das ist schnell und auch der Schatten hat Löcher.

**Aufgabe:** Öffne oben den **Material Editor**. Bau einen Zaun aus einer Textur, die an Alpha geht, und stell Blend Mode auf Masked.` }, tipp: 'Brick Texture mit Fac macht ein Netz aus Linien. Hexagon Texture oder Voronoi mit „Distance to Edge“ gehen auch.', weg: 'Brick Texture: Offset 0, Fac an Principled Alpha. Metallic 1. Blend Mode auf Alpha Clip oder Masked.', mach(P) { leg(P, 'Maschen', baue([['t', 'TexCoord'], ['m', 'Mapping', { Rotation: [0, 0, 45] }], ['b', 'Brick', { Scale: 1.6, 'Mortar Size': .06, 'Mortar Smooth': 0, Offset: 0, 'Brick Width': .5, 'Row Height': .5 }], p({ 'Base Color': '#c9ced6', Metallic: 1, Roughness: .4 }), o], ['t.Object>m.Vector', 'm.Vector>b.Vector', 'b.Fac>p.Alpha', OUT], { blend: 'maske' }), 'Zaun'); }, pruef: [da('Zaun'), ['welt', 'Eine Textur steuert Alpha', M('Zaun', m => kommt(m, P_, 'Alpha', ['Brick', 'Voronoi', 'Checker', 'Wave', 'Hexagon', 'Noise', 'Image', 'Gradient', 'Magic']))], ['welt', 'Blend Mode schneidet Löcher aus', M('Zaun', m => m.o?.blend === 'maske')]] },

  { id: 'k-echt', foto: NAH, st: 6, t: 'Echte Zacken', s: 'Displacement verformt wirklich', teile: () => [kugel({ name: 'Igel' })], text: zwei(a => `Bump tut nur so, als wäre etwas uneben. Der Umriss bleibt glatt. **Displacement** verschiebt die Oberfläche wirklich.

Dafür brauchst du zwei Dinge: den Knoten **Displacement**, der an **Material Output: Displacement** geht, und links unter Einstellungen **Displacement: Echt verformen**.

**Aufgabe:** ${a} und verforme die Kugel „Igel“ mit einer Textur.`), tipp: 'Scale beim Knoten Displacement sagt, wie weit es herausragt. Am Handy mit einfacher Grafik siehst du nur Bump, das ist richtig so.', weg: 'Voronoi Distance an Displacement Height, Displacement an Material Output Displacement, Einstellung Echt verformen.', mach(P) { leg(P, 'Zacken', baue([['t', 'TexCoord'], ['v', 'Voronoi', { Scale: 1.7 }], ['i', 'Math', { Value: 1 }, { art: 'sub', kl: true }], ['w', 'Math', { 'Value 2': 2.5 }, { art: 'pow' }], ['d', 'Displacement', { Scale: .8, Midlevel: .1 }], ramp('r', [[.1, '#fff1c4'], [.6, '#c2461e'], [1, '#3a1020']]), p({ Roughness: .5 }), o], ['t.Object>v.Vector', 'v.Distance>i.Value 2', 'i.Value>w.Value', 'w.Value>d.Height', 'v.Distance>r.Fac', 'r.Color>p.Base Color', 'd.Displacement>o.Displacement', OUT], { verformung: 'echt' }), 'Igel'); }, pruef: [da('Igel'), ['welt', 'Displacement geht in die Ausgabe', M('Igel', m => kommt(m, 'Output', 'Displacement', ['Displacement', 'VecDisp']))], ['welt', 'Eine Textur bestimmt die Höhe', M('Igel', m => kommt(m, 'Output', 'Displacement', ['Noise', 'Voronoi', 'Wave', 'Brick', 'Checker', 'Magic', 'Hexagon', 'Image']))], ['welt', 'Echt verformen ist an', M('Igel', m => m.o?.verformung === 'echt')]] },

  { id: 'k-l-reaktor', foto: NAH, l: 'lua', st: 6, t: 'Reaktor überhitzt', s: 'Material mit Luau steuern', o: { zeit: 19 }, teile: () => [kugel({ name: 'Reaktor' })], an: 'Reaktor', name: 'Hitze', extra(P) { leg(P, 'Kernglut', KERN(), 'Reaktor'); }, text: `Im Material „Kernglut“ steckt ein Knoten **Attribute** mit dem Namen \`Glut\`. Sein Wert kommt vom Teil. Dein Skript kann ihn jederzeit ändern:

\`\`\`lua
teil:SetAttribute("Glut", 2)
\`\`\`

Das Material reagiert sofort, neu bauen musst du nichts. Genauso macht es auch Roblox mit Attributen.

**Aufgabe:** Lass den Reaktor heiß werden: Erhöhe \`Glut\` in einer Schleife von 0 auf 6, in Schritten von 1, mit einer kurzen Pause dazwischen.`, tipp: '`for i = 0, 6 do ... task.wait(0.15) end`', code: `local teil = script.Parent
+
+for i = 0, 6 do
+	teil:SetAttribute("Glut", i)
+	task.wait(0.15)
+end`, pruef: [['lauf', 'Am Ende ist Glut 6', 'workspace.Reaktor:GetAttribute("Glut") == 6'], ['code', 'Du benutzt eine Schleife', /\b(for|while|repeat)\b/], ['code', 'Zwischen den Schritten ist eine Pause', /\bwait\s*\(/]] },

  { id: 'k-l-wechsel', foto: { von: [.9, .5, 1], mitte: [0, 2, -11], weit: 20 }, l: 'lua', st: 6, t: 'Zauberstein', s: 'MaterialVariant beim Berühren', teile: () => [T('Stein', [0, 1.5, -12], [7, 3, 7], '#8b9099', { mat: 'Slate' })], an: 'Stein', name: 'Zauber', extra(P) { leg(P, 'Zauber', ZAUBER(), []); }, text: `Eigene Materialien heißen in Roblox **MaterialVariant**. Du setzt sie mit ihrem Namen:

\`\`\`lua
teil.MaterialVariant = "Zauber"
\`\`\`

Ein leerer Text \`""\` stellt das alte Aussehen wieder her.

**Aufgabe:** Wenn eine Figur den Stein berührt, soll er das Material „Zauber“ bekommen.`, tipp: 'Das Ereignis heißt `Touched`. Prüfe mit `FindFirstChild("Humanoid")`, ob es eine Figur war.', tasten: [[265, 1, 90]], bilder: 170, code: `local stein = script.Parent
+
+stein.Touched:Connect(function(teil)
+	if teil.Parent:FindFirstChild("Humanoid") then
+		stein.MaterialVariant = "Zauber"
+	end
+end)`, pruef: [['lauf', 'Nach der Berührung hat er das Material „Zauber“', 'workspace.Stein.MaterialVariant == "Zauber"'], ['code', 'Es passiert beim Berühren', /\.\s*Touched\b/]] },

  { id: 'k-c-reaktor', foto: NAH, l: 'cpp', st: 6, t: 'Reaktor überhitzt', s: 'Dynamic Material Instance', o: { zeit: 19 }, teile: () => [kugel({ name: 'Reaktor' })], an: { Reaktor: 'AReaktor' }, name: 'Reaktor', extra(P) { leg(P, 'Kernglut', KERN(), 'Reaktor'); }, text: `Im Material „Kernglut“ steckt ein Knoten **Attribute** mit dem Namen \`Glut\`. In Unreal heißt so etwas **Scalar Parameter**.

Damit C++ ihn ändern darf, braucht der Actor eine eigene Kopie des Materials, eine **Dynamic Material Instance**:

\`\`\`cpp
UMaterialInstanceDynamic* Dyn = Mesh->CreateAndSetMaterialInstanceDynamic(0);
Dyn->SetScalarParameterValue(TEXT("Glut"), 2.0f);
\`\`\`

**Aufgabe:** Lass den Reaktor in \`Tick\` heiß werden: \`Hitze\` steigt jede Sekunde um 3, höchstens bis 6, und geht als „Glut“ ins Material.`, tipp: '`Hitze = FMath::Min(Hitze + 3.0f * DeltaTime, 6.0f);`', bilder: 170, code: `#include "CoreMinimal.h"
#include "GameFramework/Actor.h"

UCLASS()
class AReaktor : public AActor
{
    GENERATED_BODY()

public:
    UMaterialInstanceDynamic* Dyn = nullptr;
    float Hitze = 0.0f;

    AReaktor()
    {
        PrimaryActorTick.bCanEverTick = true;
    }

    virtual void BeginPlay() override
    {
        Super::BeginPlay();
        UStaticMeshComponent* Mesh = FindComponentByClass<UStaticMeshComponent>();
-        // Hier die Dynamic Material Instance anlegen
+        Dyn = Mesh->CreateAndSetMaterialInstanceDynamic(0);
    }

    virtual void Tick(float DeltaTime) override
    {
        Super::Tick(DeltaTime);
-        // Hitze erhöhen und an das Material geben
+        Hitze = FMath::Min(Hitze + 3.0f * DeltaTime, 6.0f);
+        Dyn->SetScalarParameterValue(TEXT("Glut"), Hitze);
    }
};`, pruef: [['lauf', 'Glut ist am Ende 6', '([&]{ UStaticMeshComponent* M = Akteur(TEXT("Reaktor"))->FindComponentByClass<UStaticMeshComponent>(); UMaterialInstanceDynamic* D = Cast<UMaterialInstanceDynamic>(M->GetMaterial(0)); return D && D->K2_GetScalarParameterValue(TEXT("Glut")) > 5.9f; })()'], ['code', 'Es gibt eine Dynamic Material Instance', /CreateAndSetMaterialInstanceDynamic|CreateDynamicMaterialInstance/], ['code', 'Hitze hängt von DeltaTime ab', /DeltaTime/]] },

  { id: 'k-c-wechsel', foto: { von: [.9, .5, 1], mitte: [0, 2, -11], weit: 20 }, l: 'cpp', st: 6, t: 'Zauberstein', s: 'SetMaterial beim Berühren', teile: () => [T('Stein', [0, 1.5, -12], [7, 3, 7], '#8b9099', { mat: 'Slate' })], an: { Stein: 'AZauberstein' }, name: 'Zauberstein', extra(P) { leg(P, 'Zauber', ZAUBER(), []); }, text: `Materialien liegen in Unreal als Datei im Ordner \`/Game/Materials\`. Dein eigenes heißt dort \`M_\` und dann der Name. Mit \`LoadObject\` holst du es:

\`\`\`cpp
UMaterialInterface* M = LoadObject<UMaterialInterface>(nullptr, TEXT("/Game/Materials/M_Zauber"));
Mesh->SetMaterial(0, M);
\`\`\`

**Aufgabe:** Wenn etwas gegen den Stein stößt (\`NotifyHit\`), soll er das Material „Zauber“ bekommen.`, tipp: 'Das Mesh bekommst du mit `FindComponentByClass<UStaticMeshComponent>()`.', tasten: [[265, 1, 90]], bilder: 170, code: `#include "CoreMinimal.h"
#include "GameFramework/Actor.h"

UCLASS()
class AZauberstein : public AActor
{
    GENERATED_BODY()

public:
    virtual void NotifyHit(UPrimitiveComponent* MyComp, AActor* Other, UPrimitiveComponent* OtherComp, bool bSelfMoved, FVector HitLocation, FVector HitNormal, FVector NormalImpulse, const FHitResult& Hit) override
    {
        Super::NotifyHit(MyComp, Other, OtherComp, bSelfMoved, HitLocation, HitNormal, NormalImpulse, Hit);
-        // Hier das Material wechseln
+        UStaticMeshComponent* Mesh = FindComponentByClass<UStaticMeshComponent>();
+        Mesh->SetMaterial(0, LoadObject<UMaterialInterface>(nullptr, TEXT("/Game/Materials/M_Zauber")));
    }
};`, pruef: [['lauf', 'Nach der Berührung hat er das Material „Zauber“', 'Akteur(TEXT("Stein"))->FindComponentByClass<UStaticMeshComponent>()->GetMaterial(0) == LoadObject<UMaterialInterface>(nullptr, TEXT("/Game/Materials/M_Zauber"))'], ['code', 'Du lädst das Material mit LoadObject', /LoadObject\s*<\s*UMaterialInterface/]] },
];
/** Glühender Kern mit dem Parameter Glut */
function KERN() { return baue([['t', 'TexCoord'], ['v', 'Voronoi', { Scale: .55 }, { art: '3' }], ramp('r', [[0, '#ffffff'], [.1, '#ffffff'], [.22, '#000000']]), ['g', 'Attribute', { Default: 0 }, { name: 'Glut', art: 'f' }], ['x', 'Math', {}, { art: 'mul' }], p({ 'Base Color': '#23272e', Metallic: .6, Roughness: .4, 'Emission Color': '#ff6a1f' }), o], ['t.Object>v.Vector', 'v.Distance>r.Fac', 'r.Color>x.Value', 'g.Fac>x.Value 2', 'x.Value>p.Emission Strength', OUT]); }
/** Violetter Zauber mit wandernden Adern */
function ZAUBER() { return baue([['t', 'TexCoord'], ['z', 'Time', { Speed: .4 }], ['n', 'Noise', { Scale: .5, Detail: 4, Distortion: 1.2 }, { dim: '4' }], ramp('r', [[.4, '#1a0838'], [.5, '#c65cff'], [.56, '#1a0838']]), p({ 'Base Color': '#1a0838', Roughness: .3, 'Emission Strength': 2.5 }), o], ['t.Object>n.Vector', 'z.Time>n.W', 'n.Fac>r.Fac', 'r.Color>p.Emission Color', OUT]); }
