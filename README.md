# Klammer, die App zum Programmierenlernen

Die App: **https://grassdafmdq.github.io/klammer/** (auf dem Handy „Zum Home-Bildschirm“ oder „App installieren“, am PC das Installieren-Zeichen in der Adressleiste). Python, C++, Luau und Web in 310 Leveln, davon 56 Prüfungen. Alle Programme laufen direkt im Browser.
- Kurse: `kurs/*.md`, jedes Level mit Erklärung, Beispiel, Frage, Aufgabe, Musterlösung und Prüfregeln (Format: `kurs/FORMAT.md`) · `kurs/spick.md` Spickzettel und Wörterbuch
- `engine/` lässt die Programme laufen: `py.js`, `cpp.js` und `cpprun.js`, `lua.js`, dazu eigene Nachbauten von pygame, turtle, ursina (`engine/py/`), raylib (`raylib.h`) und der Roblox-Welt (`roblox.luau`)
- `js/pruef.js` prüft Lösungen · `js/feld.js` Ergebnisfeld · `js/buehne.js` und `js/drei.js` 2D und 3D · `js/web.js` Webseiten · `js/ueben.js` Wiederholen · `js/app.js` Oberfläche
- Nach jeder Änderung an Kursen oder `engine/`: `node tools/pruefen.mjs py cpp lua web --schreib --bild` (braucht Playwright). Prüft jede Musterlösung, schreibt die Vergleichswerte nach `kurs/soll.json` und die Vorschaubilder nach `bild/`.
- Neue Dateien in `sw.js` eintragen und dort `V` hochzählen, bei Änderungen in `vendor/` auch `GROSS`.
- Fremde Bausteine und Lizenzen: `vendor/LIZENZEN.md`
- Icon: die Zeichen `{;}` aus JetBrains Mono (OFL), nur eingefärbt. Kein KI-Bild.

