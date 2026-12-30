# Klammer, die App zum Programmierenlernen

Die App: **https://grassdafmdq.github.io/klammer/** (auf dem Handy „Zum Home-Bildschirm“ oder „App installieren“, am PC das Installieren-Zeichen in der Adressleiste). Python, C++, Luau und Web in 1000 Leveln: 310 Kurslevel und 690 kurze Theorielevel, zusammen 103 Prüfungen. Dazu ein Studio, in dem man 3D-Spiele baut und zwischen Luau und C++ wechselt. Alle Programme laufen direkt im Browser.
- Kurse: `kurs/*.md`, jedes Level mit Erklärung, Beispiel, Frage, Aufgabe, Musterlösung und Prüfregeln (Format: `kurs/FORMAT.md`) · `kurs/spick.md` Spickzettel und Wörterbuch
- Theorie: `kurs/t*.md`, ein Befehl oder Begriff pro Level. Neue Dateien trägt `python3 tools/theorie-liste.py` ein.
- Studio: 3D-Editor mit echter Physik, in Luau aufgebaut wie Roblox Studio, in C++ wie der Unreal Editor (beides eigene, vereinfachte Nachbauten)
  - Oberfläche `js/studio.js` (Startseite), `js/studio2.js`, `js/sicht.js`, `css/studio.css` · Weltmodell und Übersetzung `js/welt2.js`, `js/unreal.js` · Vorlagen `js/vorlagen2.js`
  - Grafik `js/szene.js`, `himmel`, `landschaft`, `effekte`, `nachbild`, `stoffe`, `nanit` (Nachbau von Nanite, nur am PC ab Stufe Hoch) · Import `js/lager.js`, `js/blend.js` (.blend, .glb, .fbx, .obj, .stl, .ply)
  - Physik und Figuren `engine/physik.js`, `figur.js`, `extra.js`, `gelaende.js`, `wegsuche.js` · Luau-Teil `engine/studio.luau` · C++-Teil `engine/ue/`. Nach Änderungen dort: `node tools/motor-bauen.mjs` und die Zahl bei `motor.o.gz?v=` in `engine/cpp.js` erhöhen.
  - Material-Knoten wie im Shader Editor von Blender: Knotenfläche `js/graph.js`, Seite `js/kn-editor.js`, Knoten und Übersetzer in Shader-Code `js/kn-material.js` und `js/kn-basis.js`, Anbindung an three.js `js/kn-stoff.js`, Vorlagen `js/kn-vorlagen.js` (Bilder: `node tools/knoten-bilder.mjs mat`), Aussehen `css/knoten.css`
  - Formen-Knoten wie die Geometry Nodes von Blender: Rechenkern `js/kn-netz.js` (Netze, Kurven, Schneiden), Knoten `js/kn-formen.js`, Seite `js/kn-form.js` mit Vorschau `js/kn-formschau.js`, gerechnet wird in einem Worker (`js/kn-rechner.js`, `engine/formbau.js`), Vorlagen `js/kn-formvorlagen.js` (Bilder: `node tools/knoten-bilder.mjs form`), Übungen `js/uebungen-formen.js`
  - Bild-Knoten wie der Compositor von Blender (in Unreal: Post Process Material): Knoten und Übersetzer `js/kn-bilder.js`, Rechnung in mehreren Durchgängen `js/kn-bildlauf.js`, Seite `js/kn-bild.js`, Vorlagen `js/kn-bildvorlagen.js` (Bilder: `node tools/knoten-bilder.mjs post`). Im Spiel sind es `KnotenEffect` unter Lighting (Luau) und `PP_…` in einem `APostProcessVolume` (C++).
  - Teile vereinen, ausschneiden, Schnittmenge und wieder trennen (Union, Negate, Intersect, Separate): `js/schnitt.js` macht daraus einen Formen-Knotenplan und zerlegt ihn für die Kollision in gewölbte Stücke, `engine/schnittbau.js` rechnet `UnionAsync`, `SubtractAsync` und `IntersectAsync` im Spiel
  - Pflanzen-Pinsel (wie der Foliage-Modus): 23 Arten von Bäumen bis Felsen, alle aus Code gebaut. `js/pflanzen.js` verteilt und speichert sie und liefert die festen Körper fürs Spiel, `js/gewaechs.js` malt Blätter und Rinden, baut die Netze und zeichnet jede Art mit wenigen Aufrufen
  - Zeitleiste für Animationen, Kamerafahrten, Licht, Ton und Titel (in Unreal der Sequencer): Oberfläche `js/zeitleiste.js`, Rechenkern `js/film.js`. In Luau entsteht daraus das Modul `Filme` in ReplicatedStorage, in C++ eine `ULevelSequence` unter `/Game/Cinematics/LS_…`, abgespielt von `engine/ue/motor.cpp`. Marken rufen in Luau `GetMarkerReachedSignal`, in C++ die `UFUNCTION` mit demselben Namen.
  - Übungen `js/uebungen-*.js` · Befehlsliste `kurs/befehle-*.txt` · Vorschaubilder: `node tools/studio-bilder.mjs`
  - Spiele aus der ersten Fassung laufen weiter mit `js/studio1.js`, `js/welt.js` und `engine/unreal.h`
- `engine/` lässt die Programme laufen: `py.js`, `cpp.js` und `cpprun.js`, `lua.js`, dazu eigene Nachbauten von pygame, turtle, ursina (`engine/py/`), raylib (`raylib.h`) und der Roblox-Welt (`roblox.luau`)
- `js/pruef.js` prüft Lösungen · `js/feld.js` Ergebnisfeld · `js/buehne.js` und `js/drei.js` 2D und 3D · `js/web.js` Webseiten · `js/ueben.js` Wiederholen · `js/app.js` Oberfläche
- Nach jeder Änderung an Kursen oder `engine/`: `node tools/pruefen.mjs py cpp lua web --schreib --bild` (braucht Playwright). Mit `--nur=muster` nur einen Teil, mehrere Teile dürfen gleichzeitig laufen. Prüft jede Musterlösung, schreibt die Vergleichswerte nach `kurs/soll.json` und die Vorschaubilder nach `bild/`.
- Neue Dateien in `sw.js` eintragen und dort `V` hochzählen, bei Änderungen in `vendor/` auch `GROSS`.
- Fremde Bausteine und Lizenzen: `vendor/LIZENZEN.md`
- Icon: die Zeichen `{;}` aus JetBrains Mono (OFL), nur eingefärbt. Kein KI-Bild.

