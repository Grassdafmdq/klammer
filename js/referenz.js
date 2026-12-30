// Befehlslisten als Text. Zeilen: "# Gruppe", "## Befehl | Erklärung" und danach das Beispiel.
// "##L" läuft nur im LocalScript, "##K" ist eine ganze Klasse.
export const REF = {};
let p; export const ladeRef = () => (p ??= Promise.all(['lua', 'cpp'].map(async l => { const r = await fetch(new URL(`../kurs/befehle-${l}.txt`, import.meta.url)); REF[l] = r.ok ? await r.text() : '# Befehle\n'; })).catch(() => { p = null; REF.lua ??= '# Befehle\n'; REF.cpp ??= '# Befehle\n'; }));
