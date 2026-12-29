# Ausgeben
Alles, was `print` kann. Damit siehst du, was dein Programm denkt.
## print
`print()` ist eine **Funktion**: ein fertiger Befehl mit einem Namen und runden Klammern. Was in den Klammern steht, heißt **Argument**. `print` schreibt sein Argument auf den Bildschirm und springt danach in die nächste Zeile.

Text steht in Anführungszeichen, Zahlen nicht. Python arbeitet die Zeilen streng von oben nach unten ab.
```demo
print("Hallo")  #» Text, in Anführungszeichen
print(42)  #» Eine Zahl braucht keine
print("42")  #» Sieht gleich aus, ist aber Text
```
?? Warum steht `Hallo` in Anführungszeichen?
+ Damit Python weiß, dass es Text ist und kein Befehl
- Damit es fett erscheint
- Damit Python es übersetzt
= Ohne Anführungszeichen sucht Python nach etwas, das Hallo heißt.
!! Gib in drei Zeilen aus: `Start`, die Zahl `3`, `Los`
```loesung
print("Start")
print(3)
print("Los")
```
## Mehrere Dinge auf einmal
`print` nimmt beliebig viele Argumente, getrennt durch Kommas. Python setzt automatisch **ein Leerzeichen** dazwischen. Das ist praktisch, weil du Text und Zahlen mischen kannst, ohne etwas umzuwandeln.
```demo
print("Punkte:", 120)  #» Text und Zahl, mit Leerzeichen dazwischen
print("a", "b", "c")
print("2 + 3 ist", 2 + 3)  #» Erst wird gerechnet, dann ausgegeben
```
?? Was gibt `print("Level", 5)` aus?
+ `Level 5`
- `Level5`
- `Level, 5`
= Das Komma im Code wird zu einem Leerzeichen in der Ausgabe.
!! Gib `Leben: 3 von 5` aus. Schreibe die beiden Zahlen als Zahlen, nicht als Text.
```loesung
print("Leben:", 3, "von", 5)
```
% code /print\(\s*"[^"]*"\s*,\s*3\s*,/ | Benutze Kommas in print
## sep: das Trennzeichen
Willst du etwas anderes als ein Leerzeichen dazwischen, sagst du es mit `sep` (von englisch *separator*, Trenner). Das ist ein **benanntes Argument**: Du schreibst den Namen dazu, damit klar ist, was gemeint ist. Es kommt immer ans Ende.
```demo
print(24, 12, 2026, sep=".")  #» Punkt statt Leerzeichen
print("a", "b", "c", sep="")  #» Leerer Text: nichts dazwischen
print("rot", "blau", sep=" oder ")
```
?? Was gibt `print(1, 2, 3, sep="-")` aus?
+ `1-2-3`
- `1 2 3-`
- `-1-2-3`
= Das Zeichen steht nur zwischen den Teilen, nicht am Rand.
!! Gib die Uhrzeit `18:45:07` aus. Benutze `sep` und die drei Teile `18`, `45` und `"07"`.
```loesung
print(18, 45, "07", sep=":")
```
% code /sep\s*=/ | Benutze sep
## end: das Zeilenende
Nach jedem `print` kommt ein Zeilenumbruch. Mit `end` legst du fest, was stattdessen am Ende steht. So bleibst du in derselben Zeile.
```demo
print("Lade", end="")  #» Kein Umbruch
print("...", end="")
print(" fertig")  #» Geht in derselben Zeile weiter
```
?? Was bewirkt `end=" "`?
+ Nach der Ausgabe kommt ein Leerzeichen statt einer neuen Zeile
- Das Programm endet
- Vor der Ausgabe kommt ein Leerzeichen
= Das nächste print schreibt dann in derselben Zeile weiter.
!! Gib mit drei `print`-Befehlen eine Zeile aus: `3 2 1 Start` geht auch mit weniger, aber nimm genau drei, der erste gibt `3`, der zweite `2`, der dritte `1 Start` aus.
```loesung
print("3", end=" ")
print("2", end=" ")
print("1 Start")
```
% code /end\s*=/ | Benutze end
## Neue Zeile mit \n
In einem Text hat der **Backslash** `\` eine besondere Aufgabe: Er macht aus dem nächsten Zeichen einen Befehl. `\n` heißt „neue Zeile“. Es sind zwei Zeichen im Code, aber nur eines im Text.
```demo
print("Zeile 1\nZeile 2")  #» Ein print, zwei Zeilen
print("Oben\n\nUnten")  #» Zweimal \n lässt eine Zeile frei
```
?? Wie viele Zeilen gibt `print("a\nb\nc")` aus?
+ 3
- 1
- 2
= Zwei Umbrüche trennen drei Zeilen.
!! Gib mit **einem** `print` drei Zeilen aus: `Rot`, `Gelb`, `Grün`
```loesung
print("Rot\nGelb\nGrün")
```
% nicht /print[\s\S]*print/ | Nur ein print
## Tabulator mit \t
`\t` springt zur nächsten Spalte, wie die Tabulatortaste. So stehen Dinge ordentlich untereinander, auch wenn die Wörter davor verschieden lang sind.
```demo
print("Name\tPunkte")
print("Mia\t120")  #» Die Zahlen stehen untereinander
print("Ben\t95")
```
?? Wofür ist `\t` gut?
+ Um Ausgaben in Spalten auszurichten
- Um Text zu löschen
- Um die Zeit auszugeben
= Es springt bis zur nächsten festen Spalte.
!! Gib zwei Zeilen aus, jeweils mit `\t` getrennt: `Apfel` und `2`, darunter `Birne` und `5`
```loesung
print("Apfel\t2")
print("Birne\t5")
```
## Anführungszeichen im Text
Text darf in `"..."` oder in `'...'` stehen, beides ist gleich. Brauchst du ein Anführungszeichen **im** Text, nimmst du außen die andere Sorte. Oder du schreibst `\"`, dann beendet es den Text nicht.
```demo
print('Er sagt "Hallo"')  #» Außen einfache, innen doppelte
print("Er sagt \"Hallo\"")  #» Mit Backslash geht es auch
print("Rock 'n' Roll")
```
?? Was ist an `print("Sie ruft "Stopp"")` falsch?
+ Der Text endet für Python schon vor Stopp
- Stopp ist ein verbotenes Wort
- Es fehlt ein Komma
= Python sieht den Text „Sie ruft “ und danach ein unbekanntes Wort.
!! Gib genau aus: `Das Schild sagt "Halt"`
```loesung
print('Das Schild sagt "Halt"')
```
## Den Backslash selbst ausgeben
Weil `\` ein Sonderzeichen ist, schreibst du es doppelt: `\\` ergibt ein einzelnes `\`. Oder du setzt ein `r` vor den Text (*raw*, roh): Dann bleibt jeder Backslash so stehen, wie er ist. Das hilft bei Windows-Pfaden.
```demo
print("C:\\Spiele")  #» Doppelt geschrieben, einmal ausgegeben
print(r"C:\neu\text")  #» Roher Text: \n ist hier kein Umbruch
```
?? Was gibt `print(r"a\nb")` aus?
+ `a\nb`
- a und b in zwei Zeilen
- Einen Fehler
= Das r schaltet die Sonderzeichen ab.
!! Gib den Pfad `D:\neu\test` aus.
```loesung
print(r"D:\neu\test")
```
## Text über mehrere Zeilen
Drei Anführungszeichen `"""` öffnen einen Text, der über mehrere Zeilen gehen darf. Alle Umbrüche und Leerzeichen bleiben genau so erhalten.
```demo
print("""Speisekarte
  Suppe    4 Euro
  Nudeln   7 Euro""")  #» Der Text endet erst hier
```
?? Was passiert mit Leerzeichen in einem Text mit `"""`?
+ Sie bleiben genau so stehen
- Sie werden entfernt
- Sie werden zu einem Tab
= Was du tippst, kommt auch heraus.
!! Gib mit einem `print` und `"""` ein Dreieck aus drei Zeilen aus: `*`, `**`, `***`
```loesung
print("""*
**
***""")
```
% nicht /print[\s\S]*print/ | Nur ein print
% nicht /\\n/ | Nimm drei Anführungszeichen statt \n
## Text wiederholen
Mit `*` und einer Zahl wiederholst du Text. Das ist perfekt für Trennlinien. Mit `+` hängst du Texte aneinander, ohne Leerzeichen dazwischen.
```demo
print("=" * 12)  #» Zwölf Zeichen am Stück
print("Ha" * 3 + "!")  #» Erst wiederholen, dann anhängen
```
?? Was ergibt `"ab" * 2 + "c"`?
+ `ababc`
- `abcabc`
- Einen Fehler
= Mal geht vor plus, auch bei Texten.
!! Gib eine Überschrift aus: `MENÜ`, darunter eine Linie aus 20 Minuszeichen, die du mit `*` erzeugst.
```loesung
print("MENÜ")
print("-" * 20)
```
% code /\*\s*20|20\s*\*/ | Erzeuge die Linie mit * 20
## Kommentare
Alles hinter `#` ist für Menschen, Python überspringt es. Ein guter Kommentar sagt nicht, **was** der Code tut (das sieht man), sondern **warum**. Mit `#` kannst du auch eine Zeile kurz abschalten, um etwas zu testen.
```demo
# Preis ohne Steuer
preis = 100
print(preis * 1.19)  # 19 Prozent Mehrwertsteuer
# print("Diese Zeile ist abgeschaltet")
```
?? Welcher Kommentar hilft am meisten?
+ `# 86400 = Sekunden pro Tag`
- `# hier wird gerechnet`
- `# Zeile 7`
= Er erklärt, woher eine Zahl kommt.
!! Der Startcode gibt drei Zeilen aus. Schalte die mittlere mit `#` ab, statt sie zu löschen.
```start
print("Anfang")
print("Fehler!")
print("Ende")
```
```loesung
print("Anfang")
# print("Fehler!")
print("Ende")
```
## Ein leeres print
`print()` ohne Argument gibt nur einen Umbruch aus, also eine leere Zeile. Damit bekommen Ausgaben Luft und sind leichter zu lesen.
```demo
print("Kapitel 1")
print()  #» Eine leere Zeile
print("Es war einmal ...")
```
?? Was gibt `print()` aus?
+ Eine leere Zeile
- Nichts, es ist ein Fehler
- Das Wort None
= Der Umbruch am Ende kommt immer, auch ohne Text.
!! Gib `Oben` aus, dann zwei leere Zeilen, dann `Unten`.
```loesung
print("Oben")
print()
print()
print("Unten")
```

# Zahlen und Rechnen
Ganze Zahlen, Kommazahlen und alle Rechenzeichen.
## Ganze Zahlen und Kommazahlen
Python unterscheidet zwei Zahlenarten. **int** (integer) sind ganze Zahlen wie `7` oder `-20`. **float** sind Kommazahlen wie `3.5`. Das Komma schreibt man als **Punkt**. `type()` verrät dir, was etwas ist.
```demo
print(type(7))  #» int
print(type(7.0))  #» float, auch wenn nichts hinter dem Punkt steht
print(7 + 0.5)  #» Gemischt ergibt float
```
?? Welchen Typ hat `10.0`?
+ float
- int
- str
= Der Punkt macht die Zahl zur Kommazahl, egal was dahinter steht.
!! Gib mit `type` den Typ von `3.14` aus und darunter den Typ von `314`.
```loesung
print(type(3.14))
print(type(314))
```
## Die vier Grundrechenarten
`+`, `-`, `*` und `/`. Bei `/` gibt es eine Besonderheit: Das Ergebnis ist **immer** ein float, auch wenn es glatt aufgeht. `8 / 2` ist also `4.0`.
```demo
print(6 * 7)
print(8 / 2)  #» 4.0, nicht 4
print(7 / 2)
```
?? Was gibt `print(10 / 5)` aus?
+ `2.0`
- `2`
- `2,0`
= Geteilt ergibt in Python immer eine Kommazahl.
!! 17 Freunde teilen sich 102 Euro. Gib aus, wie viel jeder bekommt. Lass Python rechnen.
```loesung
print(102 / 17)
```
% code /102\s*\/\s*17/ | Teile 102 durch 17
## Ganzzahlig teilen mit //
`//` teilt und **rundet nach unten** auf eine ganze Zahl. Es beantwortet die Frage: Wie oft passt es komplett hinein? 50 Eier in Kartons zu 12: `50 // 12` ergibt 4 volle Kartons.
```demo
print(50 // 12)  #» 4 volle Kartons
print(7 // 2)  #» 3, nicht 3.5
print(-7 // 2)  #» -4, weil nach unten gerundet wird
```
?? Was ist `29 // 10`?
+ 2
- 2.9
- 3
= Die 10 passt zweimal ganz hinein.
!! Ein Film dauert 137 Minuten. Gib aus, wie viele **ganze** Stunden das sind.
```loesung
print(137 // 60)
```
% code /137\s*\/\/\s*60/ | Benutze //
## Der Rest mit %
`%` heißt **Modulo** und gibt den Rest beim Teilen. `50 % 12` ist 2, denn nach 4 vollen Kartons bleiben 2 Eier übrig. Modulo ist eines der nützlichsten Zeichen überhaupt: `x % 2` ist 0 bei geraden Zahlen, und mit `% 12` läuft eine Uhr im Kreis.
```demo
print(50 % 12)  #» 2 bleiben übrig
print(8 % 2, 9 % 2)  #» 0 heißt gerade, 1 heißt ungerade
print((11 + 3) % 12)  #» 3 Stunden nach 11 Uhr ist es 2
```
?? Woran erkennst du, dass `x` durch 5 teilbar ist?
+ `x % 5` ist 0
- `x // 5` ist 0
- `x % 5` ist 5
= Teilbar heißt: Es bleibt kein Rest.
!! 137 Minuten: Gib die übrigen Minuten aus, nachdem die ganzen Stunden abgezogen sind.
```loesung
print(137 % 60)
```
% code /137\s*%\s*60/ | Benutze %
## Hoch mit **
`**` rechnet Potenzen: `2 ** 10` ist 2 mal sich selbst, zehnmal. Mit `** 0.5` bekommst du die **Wurzel**, denn hoch ein halb und Wurzel sind dasselbe.
```demo
print(2 ** 10)  #» 1024
print(5 ** 2)  #» 5 zum Quadrat
print(81 ** 0.5)  #» Wurzel aus 81
```
?? Was ist `3 ** 3`?
+ 27
- 9
- 6
= 3 mal 3 mal 3.
!! Ein Würfel hat die Kantenlänge 6. Gib sein Volumen aus (Kante hoch 3).
```loesung
print(6 ** 3)
```
% code /\*\*/ | Benutze **
## Reihenfolge beim Rechnen
Python hält sich an die Schulregeln: erst Klammern, dann `**`, dann `*` `/` `//` `%`, zuletzt `+` und `-`. Bei gleichem Rang geht es von links nach rechts. Im Zweifel setzt du Klammern, sie kosten nichts und machen es lesbar.
```demo
print(2 + 3 * 4)  #» 14, Punkt vor Strich
print((2 + 3) * 4)  #» 20
print(2 * 3 ** 2)  #» 18, hoch geht vor mal
```
?? Was ist `10 - 2 * 3`?
+ 4
- 24
- 2
= Erst 2 mal 3, dann abziehen.
!! Berechne den Durchschnitt von 4, 8 und 9. Achte auf die Klammern.
```loesung
print((4 + 8 + 9) / 3)
```
% code /\(\s*4/ | Setze Klammern um die Summe
## Runden mit round
`round(zahl, stellen)` rundet auf so viele Stellen, wie du willst. Ohne zweites Argument kommt eine ganze Zahl heraus. Eine Eigenheit: Bei genau `.5` rundet Python zur **geraden** Zahl, also `round(2.5)` ist 2. Das gleicht Rundungsfehler über viele Werte aus.
```demo
print(round(3.14159, 2))  #» Zwei Stellen
print(round(7.8))  #» 8, ohne Stellen
print(round(2.5), round(3.5))  #» 2 und 4, immer zur geraden Zahl
```
?? Was gibt `round(9.876, 1)`?
+ 9.9
- 9.8
- 10
= Eine Stelle nach dem Punkt, aufgerundet.
!! 100 Euro werden auf 7 Leute verteilt. Gib den Anteil auf 2 Stellen gerundet aus.
```loesung
print(round(100 / 7, 2))
```
% code /round\(/ | Benutze round
## abs, min und max
Drei Helfer, die du ständig brauchst. `abs(x)` ist der **Betrag**, also der Abstand zur Null, immer positiv. `min(...)` und `max(...)` geben das kleinste und das größte ihrer Argumente.
```demo
print(abs(-15))  #» 15
print(abs(3 - 10))  #» Abstand zwischen 3 und 10
print(min(4, 9, 2), max(4, 9, 2))
```
?? Wie bekommst du den Abstand zweier Zahlen a und b, egal welche größer ist?
+ `abs(a - b)`
- `a - b`
- `max(a, b)`
= Der Betrag macht aus -7 eine 7.
!! Heute sind es -4 Grad, gestern waren es 9. Gib den Temperaturunterschied mit `abs` aus, darunter mit `max` die höhere Temperatur.
```loesung
print(abs(-4 - 9))
print(max(-4, 9))
```
% code /abs\(/ | Benutze abs
% code /max\(/ | Benutze max
## divmod: beides auf einmal
`divmod(a, b)` liefert Ergebnis **und** Rest zusammen. Du fängst sie mit zwei Namen auf. Das ist genau das, was man bei Uhrzeiten braucht: Stunden und übrige Minuten.
```demo
stunden, minuten = divmod(200, 60)  #» Zwei Ergebnisse, zwei Namen
print(stunden, "h", minuten, "min")
```
?? Was liefert `divmod(17, 5)`?
+ 3 und 2
- 3.4
- 5 und 2
= 5 passt dreimal hinein, 2 bleiben übrig.
!! 500 Sekunden: Gib `8 min 20 s` aus, berechnet mit `divmod`.
```loesung
m, s = divmod(500, 60)
print(m, "min", s, "s")
```
% code /divmod\(/ | Benutze divmod
## Kurz schreiben mit +=
`punkte += 10` ist die Kurzform von `punkte = punkte + 10`. Python nimmt den alten Wert, rechnet und legt das Ergebnis wieder unter demselben Namen ab. Das geht mit allen Rechenzeichen: `-=`, `*=`, `/=`, `//=`, `%=`, `**=`.
```demo
leben = 100
leben -= 30  #» 70
leben *= 2  #» 140
print(leben)
```
?? `x = 5`, dann `x += 2`, dann `x *= 3`. Was ist x?
+ 21
- 11
- 15
= Erst 5 + 2 = 7, dann 7 mal 3.
!! Starte mit `geld = 50`. Verdopple es, zieh 15 ab und gib es aus. Benutze nur Kurzformen.
```loesung
geld = 50
geld *= 2
geld -= 15
print(geld)
```
% code /\*=/ | Benutze *=
% code /-=/ | Benutze -=
## Warum 0.1 + 0.2 nicht 0.3 ist
Computer speichern Kommazahlen als Zweierbrüche. 0.1 lässt sich so nicht genau darstellen, genau wie 1/3 im Zehnersystem nie aufgeht. Darum entstehen winzige Fehler. Vergleiche floats nie mit `==`, sondern runde vorher oder prüfe, ob der Abstand winzig ist.
```demo
print(0.1 + 0.2)  #» Fast 0.3, aber nicht ganz
print(0.1 + 0.2 == 0.3)  #» Falsch!
print(round(0.1 + 0.2, 9) == 0.3)  #» So geht der Vergleich
```
?? Wie vergleichst du Kommazahlen sicher?
+ Vorher runden oder den Abstand prüfen
- Mit `==`, das reicht
- Gar nicht, das geht nicht
= Winzige Fehler verschwinden beim Runden.
!! Rechne `0.1 * 3` und gib aus, ob das gerundet auf 5 Stellen gleich `0.3` ist. Es soll `True` herauskommen.
```loesung
print(round(0.1 * 3, 5) == 0.3)
```
% code /round\(/ | Runde vor dem Vergleichen
## Große Zahlen lesbar schreiben
Zwischen Ziffern darfst du `_` setzen, Python ignoriert es. In Python können ganze Zahlen beliebig groß werden, in vielen anderen Sprachen ist bei etwa 2 Milliarden Schluss. Sehr große Kommazahlen zeigt Python mit `e`: `1e6` heißt 1 mal 10 hoch 6.
```demo
print(1_000_000 + 1)  #» Leichter zu lesen als 1000000
print(2 ** 100)  #» Kein Problem für Python
print(1e6)  #» Eine Million als float
```
?? Was ist `3e2`?
+ 300.0
- 32
- 3.2
= 3 mal 10 hoch 2, als Kommazahl.
!! Gib aus, wie viele Sekunden 1_000 Tage haben (Tage mal 24 mal 60 mal 60).
```loesung
print(1_000 * 24 * 60 * 60)
```
## Zahlen umwandeln
`int()` macht aus einer Kommazahl eine ganze, indem es alles hinter dem Punkt **abschneidet**. Es rundet nicht! `float()` geht andersherum. Beide verstehen auch Text, wenn nur eine Zahl darin steht.
```demo
print(int(3.99))  #» 3, abgeschnitten
print(float(5))
print(int("12") + 1)  #» Aus Text wird eine Zahl
```
?? Was ist `int(7.8)`?
+ 7
- 8
- 7.8
= int schneidet ab, round würde 8 ergeben.
!! `wert = 8.75`. Gib ihn abgeschnitten aus, darunter gerundet.
```start
wert = 8.75
```
```loesung
wert = 8.75
print(int(wert))
print(round(wert))
```
% code /int\(/ | Benutze int
### Kassensturz
Rechne wie eine Kasse: 987 Cent sollen mit möglichst wenigen Münzen ausgezahlt werden. Es gibt nur 200, 50, 10 und 1 Cent.
!! Gib vier Zeilen aus, zum Beispiel `200 Cent: 4`. Rechne alles mit `//` und `%`.
```start
rest = 987
```
```loesung
rest = 987
print("200 Cent:", rest // 200)
rest %= 200
print("50 Cent:", rest // 50)
rest %= 50
print("10 Cent:", rest // 10)
rest %= 10
print("1 Cent:", rest)
```
~ Teile mit `//` durch 200, das ist die Anzahl
~ Behalte mit `%` nur den Rest
~ Mach mit 50, 10 und 1 genauso weiter
* `rest %= 200` ist kurz für `rest = rest % 200`.
% code /\/\// | Benutze //
% code /%/ | Benutze %

# Variablen und Typen
Namen für Werte und welche Arten von Werten es gibt.
## Was eine Variable wirklich ist
Eine Variable ist ein **Namensschild**, das an einem Wert klebt. `x = 5` heißt: Erzeuge die 5 und häng das Schild x daran. Das `=` ist also kein Gleichheitszeichen wie in Mathe, sondern eine Anweisung: Rechts ausrechnen, links ablegen.

Schreibst du `y = x`, klebt ein zweites Schild am selben Wert. Änderst du danach x, bleibt y, wo es war.
```demo
x = 5
y = x  #» y zeigt auf die 5
x = 8  #» x zieht um, y bleibt
print(x, y)
```
?? `a = 1`, `b = a`, `a = 2`. Was ist b?
+ 1
- 2
- a
= b wurde einmal festgelegt und hängt nicht dauerhaft an a.
!! Lege `alt = 10` an, dann `neu = alt`, dann erhöhe nur `neu` um 5. Gib beide in einer Zeile aus.
```loesung
alt = 10
neu = alt
neu += 5
print(alt, neu)
```
## Gute Namen
Erlaubt sind Buchstaben, Ziffern und `_`, aber **keine Ziffer am Anfang**, keine Leerzeichen und keine Schlüsselwörter wie `if`. Groß und klein ist verschieden: `Punkte` und `punkte` sind zwei Variablen. In Python schreibt man mehrere Wörter mit Unterstrich: `anzahl_leben`.
```demo
spieler_name = "Mia"  #» Klar und lesbar
Punkte = 5
punkte = 9  #» Eine andere Variable als Punkte
print(spieler_name, Punkte, punkte)
```
?? Welcher Name ist erlaubt?
+ `runde_2`
- `2_runde`
- `meine runde`
= Ziffern dürfen vorkommen, nur nicht am Anfang.
!! Lege die Variable `max_punkte` mit dem Wert 500 an und gib sie aus.
```loesung
max_punkte = 500
print(max_punkte)
```
% test max_punkte == 500 | max_punkte ist 500
## Mehrere auf einmal
Du kannst mehrere Variablen in einer Zeile füllen. Links und rechts müssen gleich viele stehen. Sollen alle denselben Wert haben, hängst du die `=` aneinander.
```demo
x, y, z = 1, 2, 3  #» Der Reihe nach verteilt
a = b = 0  #» Beide sind 0
print(x, y, z, a, b)
```
?? Was passiert bei `a, b = 1, 2, 3`?
+ Ein Fehler, rechts steht einer zu viel
- b wird 2 und die 3 verschwindet
- b wird 23
= Python will genau so viele Werte wie Namen.
!! Lege in **einer** Zeile `breite` mit 16 und `hoehe` mit 9 an und gib `16 9` aus.
```loesung
breite, hoehe = 16, 9
print(breite, hoehe)
```
% code /breite\s*,\s*hoehe\s*=/ | Beide in einer Zeile
## Zwei Werte tauschen
Tauschen ist ein Klassiker. In vielen Sprachen braucht man eine dritte Variable als Zwischenablage. In Python geht es direkt, denn die rechte Seite wird **komplett** ausgerechnet, bevor links etwas passiert.
```demo
links, rechts = "A", "B"
links, rechts = rechts, links  #» Getauscht, ohne Hilfsvariable
print(links, rechts)
```
?? Warum geht `a = b` und danach `b = a` nicht zum Tauschen?
+ Der alte Wert von a ist nach der ersten Zeile weg
- Weil das ein Fehler ist
- Weil b dann leer ist
= Danach haben beide den Wert von b.
!! Tausche `erster` und `zweiter` in einer Zeile und gib beide aus.
```start
erster = "Ben"
zweiter = "Mia"
```
```loesung
erster = "Ben"
zweiter = "Mia"
erster, zweiter = zweiter, erster
print(erster, zweiter)
```
% test erster == "Mia" and zweiter == "Ben" | Die Werte sind getauscht
## Die wichtigsten Typen
Jeder Wert hat einen **Typ**, der bestimmt, was man damit tun kann: `int` (ganze Zahl), `float` (Kommazahl), `str` (Text, von *string*), `bool` (wahr oder falsch), `list` (Liste), `NoneType` (nichts). Zahlen kann man teilen, Texte nicht. Darum achtet Python streng auf den Typ.
```demo
for wert in [5, 2.5, "Hi", True, [1, 2], None]:
    print(wert, type(wert).__name__)  #» Nur der Name des Typs
```
?? Welchen Typ hat `"True"`?
+ str
- bool
- NoneType
= Die Anführungszeichen machen Text daraus.
!! Gib mit `type(...).__name__` die Typnamen von `False` und von `"5"` aus, jeweils in einer Zeile.
```loesung
print(type(False).__name__)
print(type("5").__name__)
```
## Text und Zahl mischen
`"Alter: " + 12` geht nicht: Python weiß nicht, ob du rechnen oder zusammenkleben willst, und meldet einen `TypeError`. Mit `str()` machst du aus der Zahl erst Text. Bequemer sind Kommas in `print` oder ein f-Text.
```demo
alter = 12
print("Alter: " + str(alter))  #» Zahl wird zu Text
print(f"Alter: {alter}")  #» f-Text: dasselbe, kürzer
```
?? Was ergibt `"5" + "5"`?
+ `55` als Text
- 10
- Einen Fehler
= Zwei Texte werden aneinandergehängt, nicht addiert.
!! Aus `tor = 3` soll der Text `Tor3` entstehen. Setz ihn mit `+` und `str` zusammen und gib ihn aus.
```start
tor = 3
```
```loesung
tor = 3
print("Tor" + str(tor))
```
% code /str\(/ | Benutze str
## f-Texte
Ein `f` vor dem Text erlaubt Lücken in geschweiften Klammern. Python füllt sie mit dem Wert, der darin steht. In den Klammern darf auch gerechnet werden.
```demo
name = "Mia"
punkte = 40
print(f"{name} hat {punkte} Punkte")
print(f"Doppelt wären es {punkte * 2}")  #» Rechnen in der Lücke
```
?? Was fehlt bei `print("Hallo {name}")`?
+ Das `f` vor dem Text
- Ein Komma
- Die runden Klammern um name
= Ohne f steht die Klammer einfach so im Text.
!! Mit `stadt = "Ulm"` und `grad = 21`: Gib `In Ulm sind es 21 Grad.` als f-Text aus.
```start
stadt = "Ulm"
grad = 21
```
```loesung
stadt = "Ulm"
grad = 21
print(f"In {stadt} sind es {grad} Grad.")
```
% code /f["'].*\{stadt\}/ | Benutze einen f-Text
## Zahlen im f-Text formen
Hinter einem Doppelpunkt sagst du, **wie** die Zahl aussehen soll. `:.2f` heißt zwei Stellen nach dem Punkt, `:,` trennt Tausender, `:03` füllt mit Nullen auf drei Stellen auf, `:%` macht Prozent daraus.
```demo
print(f"{3.14159:.2f}")  #» 3.14
print(f"{1234567:,}")  #» 1,234,567
print(f"{7:03}")  #» 007
print(f"{0.256:.0%}")  #» 26%
```
?? Was gibt `f"{5:.2f}"`?
+ `5.00`
- `5`
- `0.05`
= .2f zeigt immer genau zwei Stellen, wichtig bei Preisen.
!! `preis = 4.5`. Gib `Preis: 4.50 Euro` aus.
```start
preis = 4.5
```
```loesung
preis = 4.5
print(f"Preis: {preis:.2f} Euro")
```
% code /:\.2f/ | Benutze :.2f
## Spalten im f-Text
Mit einer Zahl nach dem Doppelpunkt gibst du die **Breite** vor: `:<10` linksbündig, `:>10` rechtsbündig, `:^10` in der Mitte. So entstehen saubere Tabellen.
```demo
print(f"{'Name':<8}{'Punkte':>8}")
print(f"{'Mia':<8}{120:>8}")
print(f"{'Ben':<8}{95:>8}")  #» Rechts stehen die Zahlen bündig
print(f"{'Ende':*^16}")  #» In die Mitte, mit * aufgefüllt
```
?? Was macht `:>6`?
+ Rechtsbündig in 6 Zeichen Breite
- Prüft, ob die Zahl größer als 6 ist
- Schneidet nach 6 Zeichen ab
= Links wird mit Leerzeichen aufgefüllt.
!! Gib die Zahlen 5, 50 und 500 untereinander aus, rechtsbündig in 5 Zeichen Breite.
```loesung
print(f"{5:>5}")
print(f"{50:>5}")
print(f"{500:>5}")
```
% code /:>?5/ | Benutze eine Breite im f-Text
## None: absichtlich leer
`None` bedeutet „hier ist noch nichts“. Es ist nicht 0 und auch nicht der leere Text, sondern ein eigener Wert. Du benutzt ihn, wenn etwas noch unbekannt ist. Geprüft wird mit `is None`, nicht mit `==`.
```demo
gewinner = None  #» Noch steht keiner fest
print(gewinner is None)
gewinner = "Mia"
print(gewinner is None)
```
?? Was ist der Unterschied zwischen `0` und `None`?
+ 0 ist ein Wert, None heißt „kein Wert“
- Es gibt keinen
- None ist eine negative Zahl
= 0 Punkte zu haben ist etwas anderes, als noch nicht gespielt zu haben.
!! Lege `rekord = None` an und gib mit `is None` aus, ob es noch keinen Rekord gibt.
```loesung
rekord = None
print(rekord is None)
```
% code /is None/ | Benutze is None
## Feste Werte: Konstanten
Manche Werte ändern sich im Programm nie, etwa die Schwerkraft oder die Spielfeldgröße. Man schreibt sie in GROSSBUCHSTABEN oben hin. Python verbietet das Ändern nicht, aber jeder weiß: Finger weg. Der große Vorteil: Du änderst die Zahl an **einer** Stelle.
```demo
MWST = 0.19  #» Großgeschrieben: bitte nicht ändern
netto = 200
print("Steuer:", netto * MWST)
print("Brutto:", netto * (1 + MWST))
```
?? Warum `MAX_LEBEN` statt überall `3` schreiben?
+ Man versteht es sofort und ändert es nur einmal
- Weil Zahlen im Code verboten sind
- Weil es schneller läuft
= Zahlen ohne Namen nennt man magische Zahlen, und die sind schwer zu verstehen.
!! Lege `TAGE_PRO_WOCHE` mit 7 an und gib aus, wie viele Tage 12 Wochen haben. Benutze die Konstante.
```loesung
TAGE_PRO_WOCHE = 7
print(12 * TAGE_PRO_WOCHE)
```
% code /TAGE_PRO_WOCHE\s*\*|\*\s*TAGE_PRO_WOCHE/ | Rechne mit der Konstante
## Den Typ prüfen mit isinstance
`isinstance(wert, typ)` fragt: Ist dieser Wert von diesem Typ? Du darfst auch mehrere Typen in Klammern angeben. Das ist besser als `type(x) == int`, weil es auch mit verwandten Typen klarkommt.
```demo
print(isinstance(5, int))
print(isinstance("5", int))
print(isinstance(2.5, (int, float)))  #» Eins von beiden reicht
```
?? Was gibt `isinstance("7", str)`?
+ True
- False
- 7
= In Anführungszeichen ist es Text.
!! Gib aus, ob `3.0` ein `int` ist, und darunter, ob es ein `float` ist.
```loesung
print(isinstance(3.0, int))
print(isinstance(3.0, float))
```

# Wahr und falsch
Vergleiche, Logik und Entscheidungen im Detail.
## Vergleichen
Ein Vergleich ist eine Frage, und die Antwort ist immer `True` oder `False`. Es gibt `==` gleich, `!=` ungleich, `<`, `>`, `<=` und `>=`. Achtung: `=` legt ab, `==` fragt. Die Verwechslung ist der häufigste Anfängerfehler.
```demo
print(5 == 5)
print(5 != 5)
print(3 <= 3)  #» Kleiner oder gleich, also wahr
```
?? Was bedeutet `!=`?
+ ungleich
- wichtig
- fast gleich
= Das Ausrufezeichen steht für „nicht“.
!! Gib in drei Zeilen aus: Ist 10 größer als 9? Ist 4 gleich 5? Ist 4 ungleich 5?
```loesung
print(10 > 9)
print(4 == 5)
print(4 != 5)
```
## Vergleiche verketten
Python kann etwas, das viele Sprachen nicht können: `0 <= x < 10` fragt, ob x zwischen 0 und 10 liegt, genau wie in Mathe geschrieben. Die 0 zählt hier mit, die 10 nicht.
```demo
grad = 21
print(18 <= grad <= 25)  #» Angenehm warm?
print(0 < 5 < 3)  #» Beide Teile müssen stimmen
```
?? Für welche x ist `1 <= x <= 6` wahr?
+ Für 1 bis 6, beide eingeschlossen
- Nur für 2 bis 5
- Für alle ab 1
= Das = in <= schließt den Rand mit ein.
!! `alter = 15`. Gib aus, ob es zwischen 13 und 19 liegt (beide eingeschlossen), in einem einzigen Vergleich.
```start
alter = 15
```
```loesung
alter = 15
print(13 <= alter <= 19)
```
% code /13\s*<=\s*alter\s*<=\s*19/ | Verkette den Vergleich
## Texte vergleichen
Auch Texte lassen sich vergleichen. `==` prüft Zeichen für Zeichen, Groß und Klein ist verschieden. `<` vergleicht wie im Wörterbuch, wobei alle Großbuchstaben **vor** den kleinen kommen. Damit es fair ist, wandelt man vorher mit `.lower()` um.
```demo
print("Apfel" < "Birne")  #» A kommt vor B
print("Zebra" < "affe")  #» Wahr, weil Z groß ist
print("Ja".lower() == "ja")  #» So spielt die Größe keine Rolle
```
?? Warum ist `"Hallo" == "hallo"` falsch?
+ H und h sind verschiedene Zeichen
- Texte kann man nicht vergleichen
- Es fehlt ein Leerzeichen
= Mit .lower() auf beiden Seiten klappt es.
!! `eingabe = "JA"`. Gib `True` aus, indem du sie in Kleinbuchstaben mit `"ja"` vergleichst.
```start
eingabe = "JA"
```
```loesung
eingabe = "JA"
print(eingabe.lower() == "ja")
```
% code /\.lower\(\)/ | Benutze lower
## and
Mit `and` verknüpfst du zwei Fragen. Das Ergebnis ist nur dann wahr, wenn **beide** wahr sind. Python ist dabei faul: Ist die erste Frage schon falsch, schaut es die zweite gar nicht mehr an.
```demo
alter, ticket = 14, True
print(alter >= 12 and ticket)  #» Beides stimmt
print(alter >= 16 and ticket)  #» Das erste ist schon falsch
```
?? Wann ist `a and b` wahr?
+ Nur wenn beide wahr sind
- Wenn mindestens eins wahr ist
- Wenn beide gleich sind
= Schon ein False reicht für False.
!! `x = 14`. Gib aus, ob x gerade **und** größer als 10 ist.
```start
x = 14
```
```loesung
x = 14
print(x % 2 == 0 and x > 10)
```
% code /\band\b/ | Benutze and
## or und not
`or` ist wahr, wenn **mindestens eine** Seite wahr ist. `not` dreht um. Ein beliebter Fehler: `tag == "Sa" or "So"` ist **immer** wahr, weil ein nicht leerer Text als wahr zählt. Du musst den Vergleich ganz ausschreiben.
```demo
tag = "Mo"
print(tag == "Sa" or tag == "So")  #» Richtig: zweimal vergleichen
print(bool(tag == "Sa" or "So"))  #» Falle: immer True
print(not (tag == "Mo"))
```
?? Was ist `not True or True`?
+ True
- False
- Ein Fehler
= not bindet stärker: (not True) or True.
!! `wetter = "Regen"`. Gib aus, ob es regnet oder schneit (`"Regen"` oder `"Schnee"`), und darunter das Gegenteil.
```start
wetter = "Regen"
```
```loesung
wetter = "Regen"
nass = wetter == "Regen" or wetter == "Schnee"
print(nass)
print(not nass)
```
% code /\bor\b/ | Benutze or
% code /\bnot\b/ | Benutze not
## Kommt es vor? in
`in` prüft, ob etwas enthalten ist: ein Zeichen oder Wort in einem Text, ein Eintrag in einer Liste. `not in` fragt das Gegenteil. Das ersetzt lange Ketten mit `or`.
```demo
print("a" in "Banane")
print("Sa" in ["Sa", "So"])  #» Kürzer als zweimal ==
print(7 not in [1, 2, 3])
```
?? Was ist `"nan" in "Banane"`?
+ True
- False
- Ein Fehler
= Bei Texten darf auch ein Stück am Stück gesucht werden.
!! `buchstabe = "e"`. Gib mit `in` aus, ob er ein Vokal ist (steht in `"aeiou"`).
```start
buchstabe = "e"
```
```loesung
buchstabe = "e"
print(buchstabe in "aeiou")
```
% code /\bin\b/ | Benutze in
## Was zählt als wahr?
In einem `if` darf jeder Wert stehen. Als **falsch** zählen: `0`, `0.0`, `""`, leere Listen und `None`. Alles andere ist wahr. `bool()` zeigt es dir. Darum schreibt man `if name:` statt `if name != "":`.
```demo
print(bool(0), bool(""), bool([]))  #» Leer oder null: falsch
print(bool(-1), bool("0"), bool([0]))  #» Alles wahr, auch der Text "0"
```
?? Was ist `bool("False")`?
+ True, denn der Text ist nicht leer
- False
- Ein Fehler
= Nur der leere Text zählt als falsch.
!! `korb = []`. Wenn der Korb leer ist, gib `Nichts drin` aus, sonst `Voll`. Benutze `if korb:`, ohne `len` und ohne Vergleich.
```start
korb = []
```
```loesung
korb = []
if korb:
    print("Voll")
else:
    print("Nichts drin")
```
% code /if (not )?korb\s*:/ | Frag direkt nach korb
## Einrücken ist Pflicht
In Python bestimmen die Leerzeichen am Zeilenanfang, was zusammengehört. Nach dem Doppelpunkt rückst du **vier Leerzeichen** ein. Alles gleich weit Eingerückte ist ein **Block**. Die erste Zeile, die wieder links steht, gehört nicht mehr dazu.
```demo
regen = False
if regen:
    print("Schirm")  #» Gehört zum if
    print("Stiefel")  #» Auch noch
print("Los geht es")  #» Läuft immer
```
?? Was gibt das Beispiel aus?
+ Nur `Los geht es`
- Alle drei Zeilen
- `Stiefel` und `Los geht es`
= Der ganze Block wird übersprungen.
!! Repariere den Code: Beide Zeilen `Alarm` und `Tür zu` sollen nur bei Feuer kommen, `Ende` immer. Es brennt nicht.
```start
feuer = False
if feuer:
    print("Alarm")
print("Tür zu")
print("Ende")
```
```loesung
feuer = False
if feuer:
    print("Alarm")
    print("Tür zu")
print("Ende")
```
## elif-Ketten
Mehrere Möglichkeiten prüfst du mit `if`, `elif`, `elif`, `else`. Python nimmt den **ersten** Zweig, der stimmt, und überspringt den Rest. Darum ist die Reihenfolge wichtig: das Strengste zuerst.
```demo
punkte = 95
if punkte >= 90:  #» Stimmt, der Rest wird übersprungen
    print("Sehr gut")
elif punkte >= 50:
    print("Bestanden")
else:
    print("Nochmal")
```
?? Was passiert, wenn `punkte >= 50` ganz oben steht?
+ Auch 95 Punkte ergeben nur „Bestanden“
- Nichts ändert sich
- Es gibt einen Fehler
= Der erste Treffer gewinnt, die 90 wird nie mehr geprüft.
!! Schreibe `ampel` so: bei `"rot"` `Stehen`, bei `"gelb"` `Achtung`, sonst `Gehen`. Teste mit `"gelb"`.
```start
ampel = "gelb"
```
```loesung
ampel = "gelb"
if ampel == "rot":
    print("Stehen")
elif ampel == "gelb":
    print("Achtung")
else:
    print("Gehen")
```
% code /elif/ | Benutze elif
## Entscheidung in einer Zeile
Für einfache Fälle gibt es die Kurzform: `wert_wenn_ja if frage else wert_wenn_nein`. Sie ergibt einen Wert, den du direkt ablegen oder ausgeben kannst. Bei mehr als zwei Fällen nimm lieber ein normales `if`.
```demo
punkte = 1
wort = "Punkt" if punkte == 1 else "Punkte"  #» Einzahl oder Mehrzahl
print(punkte, wort)
```
?? Was ist `"ja" if 3 > 5 else "nein"`?
+ `nein`
- `ja`
- False
= 3 ist nicht größer als 5, also kommt der Wert hinter else.
!! `zahl = 7`. Gib `gerade` oder `ungerade` aus, mit der Kurzform in einer Zeile.
```start
zahl = 7
```
```loesung
zahl = 7
print("gerade" if zahl % 2 == 0 else "ungerade")
```
% code /\bif\b.*\belse\b/ | Alles in einer Zeile
## match und case
Wenn du **einen** Wert mit vielen festen Möglichkeiten vergleichst, ist `match` übersichtlicher als eine lange `elif`-Kette. Mit `|` fasst du Fälle zusammen, `_` heißt „alles andere“. `match` gibt es seit Python 3.10.
```demo
tag = "So"
match tag:
    case "Sa" | "So":  #» Einer von beiden
        print("Wochenende")
    case "Fr":
        print("Fast geschafft")
    case _:  #» Alles andere
        print("Schule")
```
?? Was bedeutet `case _`?
+ Alle Fälle, die vorher nicht passten
- Ein leerer Text
- Ein Unterstrich als Eingabe
= Es ist das else von match.
!! `befehl = "links"`. Mit `match`: bei `"links"` gib `x - 1` aus, bei `"rechts"` `x + 1`, sonst `Unbekannt`.
```start
befehl = "links"
```
```loesung
befehl = "links"
match befehl:
    case "links":
        print("x - 1")
    case "rechts":
        print("x + 1")
    case _:
        print("Unbekannt")
```
% code /^match /m | Benutze match
## Gleich oder dasselbe? is
`==` fragt: Haben beide den **gleichen Inhalt**? `is` fragt: Sind beide **dasselbe Ding** im Speicher? Zwei Listen mit gleichem Inhalt sind gleich, aber nicht dasselbe. `is` benutzt man fast nur mit `None`.
```demo
a = [1, 2]
b = [1, 2]
c = a  #» Zweiter Name für dieselbe Liste
print(a == b, a is b)  #» Gleich, aber zwei Listen
print(a is c)
```
?? Zwei gleiche T-Shirts im Laden: Was trifft zu?
+ `==` ist wahr, `is` ist falsch
- Beides ist wahr
- Beides ist falsch
= Gleich, aber nicht dasselbe Stück.
!! Lege `x = [5]`, `y = x` und `z = [5]` an. Gib `x is y` aus, darunter `x is z`, darunter `x == z`.
```loesung
x = [5]
y = x
z = [5]
print(x is y)
print(x is z)
print(x == z)
```
### Schaltjahr
Ein Jahr ist ein Schaltjahr, wenn es durch 4 teilbar ist. Ausnahme: Durch 100 teilbare Jahre sind keine. Ausnahme von der Ausnahme: Durch 400 teilbare sind doch welche.
!! Schreibe für die Jahre 2024, 1900, 2000 und 2023 je eine Zeile wie `2024 True`. Benutze eine Schleife über die Liste.
```start
for jahr in [2024, 1900, 2000, 2023]:
    pass
```
```loesung
for jahr in [2024, 1900, 2000, 2023]:
    schalt = jahr % 4 == 0 and (jahr % 100 != 0 or jahr % 400 == 0)
    print(jahr, schalt)
```
~ Teilbar durch 4 ist Pflicht
~ Dazu muss gelten: nicht durch 100 teilbar oder durch 400 teilbar
~ Setze Klammern um den `or`-Teil
* `jahr % 4 == 0 and (... or ...)`
% code /%\s*400/ | Denk an die Regel mit 400
