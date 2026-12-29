# Texte
Zeichen, Stücke und alle wichtigen Text-Befehle.
## Zeichen herausgreifen
Ein Text ist eine Kette von Zeichen, und jedes hat eine Platznummer, den **Index**. Python zählt ab **0**, weil der Index sagt, wie weit man vom Anfang entfernt ist. Mit `text[2]` bekommst du also das dritte Zeichen.
```demo
wort = "Python"
print(wort[0])  #» P, das erste Zeichen
print(wort[2])  #» t, zwei vom Anfang entfernt
```
?? Was ist `"Hallo"[1]`?
+ `a`
- `H`
- `l`
= Index 0 ist H, Index 1 ist a.
!! `wort = "Klammer"`. Gib das erste und das vierte Zeichen in einer Zeile aus.
```start
wort = "Klammer"
```
```loesung
wort = "Klammer"
print(wort[0], wort[3])
```
% code /wort\[/ | Greife mit eckigen Klammern zu
## Von hinten zählen
Negative Nummern zählen vom Ende: `text[-1]` ist das letzte Zeichen, `text[-2]` das vorletzte. So musst du die Länge nicht kennen. Greifst du über das Ende hinaus, gibt es einen `IndexError`.
```demo
datei = "bild.png"
print(datei[-1])  #» g
print(datei[-4])  #» Der Punkt
```
?? Was ist `"Maus"[-2]`?
+ `u`
- `s`
- `a`
= Letztes ist s, davor steht u.
!! `code = "A7-X9"`. Gib das letzte Zeichen aus, ohne die Länge zu benutzen.
```start
code = "A7-X9"
```
```loesung
code = "A7-X9"
print(code[-1])
```
% code /\[-1\]/ | Benutze -1
## Stücke ausschneiden
`text[start:ende]` schneidet ein Stück heraus. Der Start zählt mit, das Ende **nicht**. So ist die Länge immer Ende minus Start. Lässt du eine Seite weg, geht es bis zum Rand.
```demo
t = "Sonnenblume"
print(t[0:5])  #» Zeichen 0 bis 4
print(t[6:])  #» Ab 6 bis zum Schluss
print(t[-5:])  #» Die letzten fünf
```
?? Was ist `"abcdef"[1:4]`?
+ `bcd`
- `abcd`
- `bcde`
= Index 1, 2 und 3. Die 4 ist nicht mehr dabei.
!! `datum = "2026-12-24"`. Gib das Jahr und darunter den Tag aus, beide ausgeschnitten.
```start
datum = "2026-12-24"
```
```loesung
datum = "2026-12-24"
print(datum[:4])
print(datum[-2:])
```
% code /datum\[.*:/ | Benutze einen Ausschnitt mit :
## Schrittweite und umdrehen
Eine dritte Zahl gibt die **Schrittweite** an: `text[::2]` nimmt jedes zweite Zeichen. Mit `-1` läufst du rückwärts, `text[::-1]` dreht also den Text um. Den Trick kennt jeder Python-Profi.
```demo
print("abcdefgh"[::2])  #» Jedes zweite
print("Lager"[::-1])  #» Rückwärts
```
?? Was ist `"123456"[::3]`?
+ `14`
- `36`
- `123`
= Start bei Index 0, dann immer drei weiter: 1 und 4.
!! `wort = "rentner"`. Gib aus, ob das Wort rückwärts gleich ist (ein Palindrom).
```start
wort = "rentner"
```
```loesung
wort = "rentner"
print(wort == wort[::-1])
```
% code /\[::-1\]/ | Drehe das Wort mit [::-1] um
## len
`len()` zählt, wie viele Zeichen ein Text hat. Leerzeichen und Satzzeichen zählen mit. Bei Listen zählt es die Einträge. Weil der Index bei 0 beginnt, hat das letzte Zeichen die Nummer `len(text) - 1`.
```demo
print(len("Hallo Welt"))  #» 10, das Leerzeichen zählt
print(len(""))  #» 0, leerer Text
```
?? Ein Text hat die Länge 5. Welchen Index hat das letzte Zeichen?
+ 4
- 5
- 6
= Gezählt wird ab 0.
!! `satz = "Übung macht den Meister"`. Gib die Länge aus.
```start
satz = "Übung macht den Meister"
```
```loesung
satz = "Übung macht den Meister"
print(len(satz))
```
% code /len\(/ | Benutze len
## upper und lower
Texte haben eigene Befehle, die man mit einem **Punkt** anhängt. Man nennt sie **Methoden**. `.upper()` macht alles groß, `.lower()` alles klein. Wichtig: Der ursprüngliche Text bleibt unverändert, du bekommst einen neuen.
```demo
name = "Mia"
print(name.upper())
print(name)  #» Unverändert!
name = name.lower()  #» So behältst du das Ergebnis
print(name)
```
?? Nach `t = "a"` und `t.upper()` allein in einer Zeile: Was ist t?
+ `a`
- `A`
- None
= Das Ergebnis wurde nicht gespeichert.
!! `ruf = "achtung"`. Gib ihn in Großbuchstaben mit einem `!` dahinter aus.
```start
ruf = "achtung"
```
```loesung
ruf = "achtung"
print(ruf.upper() + "!")
```
% code /\.upper\(\)/ | Benutze upper
## capitalize und title
`.capitalize()` macht nur den ersten Buchstaben groß und **alle anderen klein**. `.title()` macht den ersten Buchstaben jedes Wortes groß. `.swapcase()` vertauscht groß und klein.
```demo
print("hALLO welt".capitalize())  #» Hallo welt
print("mia schmidt".title())  #» Mia Schmidt
print("Hallo".swapcase())
```
?? Was ist `"PYTHON".capitalize()`?
+ `Python`
- `PYTHON`
- `pYTHON`
= Der Rest wird kleingeschrieben.
!! `name = "ben müller"`. Gib den Namen richtig großgeschrieben aus.
```start
name = "ben müller"
```
```loesung
name = "ben müller"
print(name.title())
```
% code /\.title\(\)/ | Benutze title
## strip: Ränder säubern
Menschen tippen gern Leerzeichen zu viel. `.strip()` entfernt sie an beiden Enden, `.lstrip()` nur links, `.rstrip()` nur rechts. In der Mitte bleibt alles. Du kannst auch angeben, welche Zeichen weg sollen.
```demo
print("[" + "  Mia  ".strip() + "]")
print("...Ende...".strip("."))  #» Punkte an den Rändern weg
```
?? Was ist `" a b ".strip()`?
+ `a b`
- `ab`
- ` a b`
= Nur die Ränder werden gesäubert.
!! `eingabe = "   JA "`. Säubere sie, mach sie klein und gib sie aus.
```start
eingabe = "   JA "
```
```loesung
eingabe = "   JA "
print(eingabe.strip().lower())
```
% code /\.strip\(\)/ | Benutze strip
## replace: ersetzen
`.replace(alt, neu)` tauscht **alle** Vorkommen aus. Mit einem leeren Text als Ersatz löschst du. Eine dritte Zahl begrenzt, wie oft ersetzt wird.
```demo
print("1,99".replace(",", "."))  #» Komma zu Punkt
print("a b c".replace(" ", ""))  #» Leerzeichen löschen
print("haha".replace("ha", "ho", 1))  #» Nur einmal
```
?? Was ist `"Papa".replace("a", "i")`?
+ `Pipi`
- `Pipa`
- `Papi`
= Alle kleinen a werden ersetzt.
!! `preis = "1.299 Euro"`. Entferne den Punkt und gib den Text aus.
```start
preis = "1.299 Euro"
```
```loesung
preis = "1.299 Euro"
print(preis.replace(".", ""))
```
% code /\.replace\(/ | Benutze replace
## find und index
`.find()` sagt, **an welcher Stelle** etwas zum ersten Mal vorkommt. Gibt es das nicht, kommt `-1` heraus. `.index()` macht dasselbe, meldet aber einen Fehler, wenn nichts gefunden wird.
```demo
mail = "mia@web.de"
print(mail.find("@"))  #» 3
print(mail.find("x"))  #» -1: nicht da
print(mail[:mail.find("@")])  #» Alles vor dem @
```
?? Was bedeutet es, wenn `find` -1 liefert?
+ Der gesuchte Text kommt nicht vor
- Er steht an letzter Stelle
- Er steht einmal da
= Vorsicht, -1 ist als Index gültig und meint das letzte Zeichen.
!! `mail = "ben@schule.org"`. Gib alles **nach** dem @ aus. Benutze find.
```start
mail = "ben@schule.org"
```
```loesung
mail = "ben@schule.org"
print(mail[mail.find("@") + 1:])
```
% code /\.find\(|\.index\(/ | Benutze find
## count: zählen
`.count()` zählt, wie oft ein Stück im Text vorkommt. Groß und klein ist dabei verschieden. Überlappende Treffer zählen nur einmal: In `"aaa"` steckt `"aa"` nur einmal.
```demo
satz = "Fischers Fritz fischt frische Fische"
print(satz.count("isch"))
print(satz.lower().count("f"))  #» Erst klein, dann zählen alle f
```
?? Was ist `"Anna".count("a")`?
+ 1
- 2
- 0
= Das große A zählt nicht mit.
!! `wort = "Mississippi"`. Gib aus, wie oft `s` vorkommt.
```start
wort = "Mississippi"
```
```loesung
wort = "Mississippi"
print(wort.count("s"))
```
% code /\.count\(/ | Benutze count
## startswith und endswith
Fängt der Text damit an? Hört er damit auf? Beide geben `True` oder `False`. Du darfst mehrere Möglichkeiten in runden Klammern übergeben, das ist super für Dateiendungen.
```demo
datei = "foto.jpg"
print(datei.startswith("foto"))
print(datei.endswith((".png", ".jpg")))  #» Eine von beiden reicht
```
?? Was ist `"Hallo".startswith("h")`?
+ False
- True
- 0
= Groß und klein zählt als verschieden.
!! `adresse = "https://klammer.de"`. Gib aus, ob sie mit `https` anfängt, und darunter, ob sie mit `.com` endet.
```start
adresse = "https://klammer.de"
```
```loesung
adresse = "https://klammer.de"
print(adresse.startswith("https"))
print(adresse.endswith(".com"))
```
% code /startswith/ | Benutze startswith
% code /endswith/ | Benutze endswith
## split: Text zerlegen
`.split()` zerlegt einen Text in eine **Liste**. Ohne Angabe trennt es an Leerzeichen (auch an mehreren). Mit Angabe trennst du an diesem Zeichen. Fast jede Datei und jede Eingabe wird so verarbeitet.
```demo
print("rot grün blau".split())
print("Mia;12;Ulm".split(";"))
name, alter = "Ben:14".split(":")  #» Direkt auf Namen verteilen
print(name, alter)
```
?? Wie viele Einträge hat `"a,b,,c".split(",")`?
+ 4
- 3
- 2
= Zwischen zwei Kommas steht ein leerer Text.
!! `zeit = "18:45"`. Zerlege sie und gib aus, wie viele Minuten seit Mitternacht vergangen sind.
```start
zeit = "18:45"
```
```loesung
zeit = "18:45"
h, m = zeit.split(":")
print(int(h) * 60 + int(m))
```
% code /\.split\(/ | Benutze split
## join: Text zusammensetzen
`.join()` ist das Gegenteil von split. Das Trennzeichen steht **vorne**, die Liste in den Klammern. Alle Einträge müssen Texte sein. Es ist viel schneller, als in einer Schleife mit `+` zu kleben.
```demo
farben = ["rot", "grün", "blau"]
print(", ".join(farben))
print("".join(["K", "I"]))  #» Ohne Trennzeichen
```
?? Was ist `"-".join(["a", "b"])`?
+ `a-b`
- `-a-b`
- `a-b-`
= Das Zeichen steht nur dazwischen.
!! `worte = ["Python", "macht", "Spaß"]`. Gib sie als Satz mit Leerzeichen und einem Punkt am Ende aus.
```start
worte = ["Python", "macht", "Spaß"]
```
```loesung
worte = ["Python", "macht", "Spaß"]
print(" ".join(worte) + ".")
```
% code /\.join\(/ | Benutze join
## Was für Zeichen sind das?
Diese Fragen helfen beim Prüfen von Eingaben: `.isdigit()` nur Ziffern, `.isalpha()` nur Buchstaben, `.isalnum()` beides, `.isspace()` nur Leerraum, `.isupper()` und `.islower()`. Bei einem leeren Text ist alles `False`.
```demo
print("123".isdigit(), "12a".isdigit())
print("Hallo".isalpha(), "Hallo!".isalpha())
print("-5".isdigit())  #» False, das Minus ist keine Ziffer
```
?? Warum ist `"3.5".isdigit()` falsch?
+ Der Punkt ist keine Ziffer
- 3.5 ist zu klein
- Weil es Text ist
= Alle Zeichen müssen Ziffern sein.
!! `pin = "4711"`. Gib aus, ob sie aus **genau 4** Zeichen besteht und alle Ziffern sind.
```start
pin = "4711"
```
```loesung
pin = "4711"
print(len(pin) == 4 and pin.isdigit())
```
% code /isdigit/ | Benutze isdigit
## Texte sind unveränderlich
Du kannst ein einzelnes Zeichen in einem Text nicht austauschen: `wort[0] = "M"` ist ein Fehler. Texte sind **unveränderlich**. Du baust dir immer einen neuen, aus Stücken des alten.
```demo
wort = "Haus"
neu = "M" + wort[1:]  #» Neuer Anfang, alter Rest
print(neu, wort)
```
?? Warum meldet `t[0] = "X"` einen Fehler?
+ Weil man Texte nicht ändern, nur neu bauen kann
- Weil der Index 1 sein muss
- Weil X kein Text ist
= Bei Listen geht das, bei Texten nicht.
!! `wort = "Tisch"`. Baue daraus mit einem Ausschnitt `Fisch` und gib es aus.
```start
wort = "Tisch"
```
```loesung
wort = "Tisch"
print("F" + wort[1:])
```
% code /wort\[1:\]/ | Benutze wort[1:]
## Durch einen Text laufen
Eine `for`-Schleife holt die Zeichen eines Textes nacheinander. Mit `enumerate` bekommst du die Nummer dazu.
```demo
for zeichen in "abc":
    print(zeichen, end="|")  #» a|b|c|
print()
for i, zeichen in enumerate("Hi"):
    print(i, zeichen)
```
?? Wie oft läuft `for z in "Hallo":`?
+ 5 mal
- 1 mal
- 4 mal
= Einmal für jedes Zeichen.
!! Zähle mit einer Schleife die Vokale (`aeiou`) in `wort = "programmieren"` und gib die Zahl aus.
```start
wort = "programmieren"
```
```loesung
wort = "programmieren"
anzahl = 0
for z in wort:
    if z in "aeiou":
        anzahl += 1
print(anzahl)
```
% code /\bfor\b/ | Benutze eine Schleife
## ord und chr: Zeichen sind Zahlen
Im Computer ist jedes Zeichen eine Nummer (Unicode). `ord("A")` ist 65, `chr(65)` ist `A`. Die Buchstaben liegen direkt hintereinander, darum kann man mit ihnen rechnen. So funktionieren Geheimschriften.
```demo
print(ord("A"), ord("B"))
print(chr(97))  #» a
print(chr(ord("C") + 1))  #» Der nächste Buchstabe: D
```
?? `ord("a")` ist 97. Was ist `chr(99)`?
+ `c`
- `d`
- `99`
= 97 a, 98 b, 99 c.
!! Gib mit einer Schleife das Alphabet von a bis j in einer Zeile ohne Leerzeichen aus. Benutze `chr`.
```loesung
for i in range(10):
    print(chr(97 + i), end="")
print()
```
% code /chr\(/ | Benutze chr
## center, ljust, rjust und zfill
Diese Methoden füllen einen Text auf eine feste Breite auf: `.ljust(10)` links, `.rjust(10)` rechts, `.center(10, "*")` in der Mitte mit Füllzeichen. `.zfill(3)` füllt Zahlen-Texte mit Nullen.
```demo
print("Titel".center(15, "="))
print("7".zfill(3))  #» 007
print("Mia".ljust(8, ".") + "12")
```
?? Was ist `"42".zfill(5)`?
+ `00042`
- `42000`
- `42   `
= Die Nullen kommen nach vorne.
!! Gib `START` in 21 Zeichen Breite mittig aus, aufgefüllt mit `-`.
```loesung
print("START".center(21, "-"))
```
% code /\.center\(/ | Benutze center
## Methoden aneinanderhängen
Weil jede Text-Methode wieder einen Text liefert, kannst du sie verketten. Python arbeitet von links nach rechts. Werden es mehr als drei, ist eine Zwischenvariable lesbarer.
```demo
roh = "  HALLO, Welt!  "
print(roh.strip().lower().replace("!", ""))
```
?? Was ist `" Ab ".strip().upper().replace("A", "x")`?
+ `xB`
- `xb`
- ` xB `
= Erst säubern, dann groß, dann ersetzen.
!! `titel = "  Mein Erster Text "`. Mach daraus `mein-erster-text`: säubern, klein, Leerzeichen durch `-` ersetzen.
```start
titel = "  Mein Erster Text "
```
```loesung
titel = "  Mein Erster Text "
print(titel.strip().lower().replace(" ", "-"))
```
### Geheimschrift
Die Cäsar-Schrift verschiebt jeden Buchstaben um ein paar Stellen im Alphabet. Aus a wird bei 3 Stellen d, aus z wird c.
!! Schreibe `geheim(text, n)`. Kleine Buchstaben werden um n verschoben, alles andere bleibt. Gib `geheim("hallo welt", 3)` aus.
```start
def geheim(text, n):
    return text

print(geheim("hallo welt", 3))
```
```loesung
def geheim(text, n):
    neu = ""
    for z in text:
        if "a" <= z <= "z":
            neu += chr((ord(z) - 97 + n) % 26 + 97)
        else:
            neu += z
    return neu

print(geheim("hallo welt", 3))
```
~ Lauf durch alle Zeichen
~ Ist es ein kleiner Buchstabe: Nummer holen, n dazu, mit `% 26` im Kreis bleiben
~ Alles andere unverändert anhängen
* `(ord(z) - 97 + n) % 26 + 97` ergibt die neue Nummer.
% test geheim("xyz", 3) == "abc" | Nach z geht es bei a weiter
% test geheim(geheim("test", 5), -5) == "test" | Zurückschieben klappt

# Listen
Viele Werte unter einem Namen, und alles, was man damit tun kann.
## Liste anlegen
Eine Liste ist eine Reihe von Werten in eckigen Klammern, getrennt durch Kommas. Die Einträge dürfen verschiedene Typen haben. Der Index beginnt wie bei Texten bei 0. Anders als Texte darf man Listen **verändern**.
```demo
tiere = ["Hund", "Katze", "Maus"]
print(tiere[0], tiere[-1])
tiere[1] = "Tiger"  #» Eintrag austauschen
print(tiere)
```
?? Wie änderst du den dritten Eintrag von `a`?
+ `a[2] = neu`
- `a[3] = neu`
- `a(2) = neu`
= Gezählt wird ab 0.
!! Lege `noten = [2, 5, 1]` an, ändere die 5 zu einer 3 und gib die Liste aus.
```loesung
noten = [2, 5, 1]
noten[1] = 3
print(noten)
```
% code /noten\[(1|-2)\]\s*=/ | Ändere den Eintrag über seinen Index
## append: hinten anhängen
`.append(x)` hängt **einen** Eintrag ans Ende. Listen wachsen mit, du musst nie sagen, wie groß sie werden. Achtung: append verändert die Liste und gibt nichts zurück. `a = a.append(1)` macht a zu `None`!
```demo
korb = []
korb.append("Brot")
korb.append("Milch")
print(korb)
```
?? Was ist x nach `x = [1].append(2)`?
+ None
- [1, 2]
- [1]
= append ändert die Liste selbst und liefert nichts zurück.
!! Starte mit `zahlen = []`, hänge in einer Schleife die Quadrate von 1 bis 5 an und gib die Liste aus.
```loesung
zahlen = []
for i in range(1, 6):
    zahlen.append(i * i)
print(zahlen)
```
% code /\.append\(/ | Benutze append
## insert: dazwischenschieben
`.insert(stelle, wert)` fügt an einer bestimmten Stelle ein, alles dahinter rutscht weiter. `insert(0, x)` setzt an den Anfang. Bei langen Listen ist das langsam, weil alle rutschen müssen.
```demo
schlange = ["Ben", "Cem"]
schlange.insert(0, "Anna")  #» Ganz nach vorne
schlange.insert(2, "Bo")
print(schlange)
```
?? `a = [1, 3]`, dann `a.insert(1, 2)`. Was ist a?
+ [1, 2, 3]
- [2, 1, 3]
- [1, 3, 2]
= Die 2 landet auf Index 1, die 3 rutscht weiter.
!! `tage = ["Mo", "Mi"]`. Füge `"Di"` an der richtigen Stelle ein und gib die Liste aus.
```start
tage = ["Mo", "Mi"]
```
```loesung
tage = ["Mo", "Mi"]
tage.insert(1, "Di")
print(tage)
```
% code /\.insert\(/ | Benutze insert
## remove: nach Wert löschen
`.remove(wert)` sucht den **ersten** Eintrag mit diesem Wert und löscht ihn. Gibt es ihn nicht, kommt ein `ValueError`. Darum prüft man vorher mit `in`.
```demo
farben = ["rot", "blau", "rot"]
farben.remove("rot")  #» Nur das erste
print(farben)
if "grün" in farben:
    farben.remove("grün")  #» Läuft nicht, also kein Fehler
```
?? Was bleibt von `[5, 3, 5]` nach `remove(5)`?
+ [3, 5]
- [3]
- [5, 3]
= Nur der erste Treffer verschwindet.
!! `spieler = ["Mia", "Bot", "Ben"]`. Entferne `"Bot"` und gib die Liste aus.
```start
spieler = ["Mia", "Bot", "Ben"]
```
```loesung
spieler = ["Mia", "Bot", "Ben"]
spieler.remove("Bot")
print(spieler)
```
% code /\.remove\(/ | Benutze remove
## pop: herausnehmen
`.pop()` nimmt den **letzten** Eintrag heraus und gibt ihn dir. Mit einer Zahl nimmst du einen bestimmten. Der Unterschied zu remove: pop arbeitet mit der Stelle und liefert den Wert.
```demo
karten = ["7", "Ass", "König"]
gezogen = karten.pop()  #» Letzte Karte
print(gezogen, karten)
print(karten.pop(0))  #» Erste Karte
```
?? Was liefert `[1, 2, 3].pop(1)`?
+ 2
- 1
- [1, 3]
= Der Eintrag an Stelle 1 kommt heraus.
!! `stapel = [10, 20, 30]`. Nimm den letzten Eintrag heraus, gib ihn aus, darunter den Rest der Liste.
```start
stapel = [10, 20, 30]
```
```loesung
stapel = [10, 20, 30]
print(stapel.pop())
print(stapel)
```
% code /\.pop\(/ | Benutze pop
## del und clear
`del liste[1]` löscht einen Eintrag nach seiner Stelle, ohne ihn zurückzugeben. `del liste[1:3]` löscht einen ganzen Bereich. `.clear()` leert die Liste komplett.
```demo
a = [1, 2, 3, 4, 5]
del a[1:3]  #» 2 und 3 weg
print(a)
a.clear()
print(a)
```
?? Was macht `del a[0]`?
+ Es löscht den ersten Eintrag
- Es löscht alle Nullen
- Es leert die Liste
= Die Zahl ist eine Stelle, kein Wert.
!! `woche = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"]`. Lösche mit `del` die ersten fünf Tage und gib den Rest aus.
```start
woche = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"]
```
```loesung
woche = ["Mo", "Di", "Mi", "Do", "Fr", "Sa", "So"]
del woche[:5]
print(woche)
```
% code /\bdel\b/ | Benutze del
## extend und +
`append` hängt **einen** Eintrag an, `extend` **alle** Einträge einer anderen Liste. `a + b` baut eine neue Liste und lässt beide alten in Ruhe. Gibst du append eine Liste, steckt danach eine Liste in der Liste.
```demo
a = [1, 2]
a.extend([3, 4])
print(a)
a.append([5, 6])  #» Eine Liste als einzelner Eintrag
print(a, len(a))
print([1] + [2, 3])
```
?? `x = [1]`, dann `x.append([2, 3])`. Wie lang ist x?
+ 2
- 3
- 1
= Die ganze Liste ist ein einziger neuer Eintrag.
!! `rot = ["Mia", "Ben"]` und `blau = ["Cem"]`. Gib mit `+` alle zusammen aus.
```start
rot = ["Mia", "Ben"]
blau = ["Cem"]
```
```loesung
rot = ["Mia", "Ben"]
blau = ["Cem"]
print(rot + blau)
```
% code /rot\s*\+\s*blau/ | Benutze +
## sort und sorted
`.sort()` sortiert die Liste **selbst**, `sorted(liste)` liefert eine **neue** sortierte und lässt das Original. Mit `reverse=True` geht es absteigend. Texte und Zahlen gemischt lassen sich nicht sortieren.
```demo
zahlen = [3, 1, 2]
print(sorted(zahlen), zahlen)  #» Original unverändert
zahlen.sort(reverse=True)
print(zahlen)
```
?? Was gibt `print([3, 1].sort())` aus?
+ None
- [1, 3]
- [3, 1]
= sort ändert die Liste und liefert nichts. Zum Ausgeben nimmt man sorted.
!! `punkte = [40, 95, 60]`. Gib die Liste absteigend sortiert aus, ohne sie zu verändern, darunter das Original.
```start
punkte = [40, 95, 60]
```
```loesung
punkte = [40, 95, 60]
print(sorted(punkte, reverse=True))
print(punkte)
```
% code /sorted\(/ | Benutze sorted
## Sortieren nach Regel
Mit `key` gibst du an, **wonach** sortiert wird. Du übergibst eine Funktion (ohne Klammern), die für jeden Eintrag einen Wert liefert. `key=len` sortiert nach Länge, `key=str.lower` ohne Rücksicht auf Großbuchstaben.
```demo
worte = ["Banane", "Ei", "apfel"]
print(sorted(worte, key=len))
print(sorted(worte))  #» Großbuchstaben zuerst
print(sorted(worte, key=str.lower))
```
?? Warum steht `key=len` ohne Klammern?
+ sorted soll die Funktion selbst aufrufen
- Weil len keine Klammern braucht
- Das ist ein Tippfehler
= Du gibst das Werkzeug weiter, nicht ein Ergebnis.
!! `zahlen = [-8, 3, -1, 5]`. Gib sie nach ihrem Betrag sortiert aus (`key=abs`).
```start
zahlen = [-8, 3, -1, 5]
```
```loesung
zahlen = [-8, 3, -1, 5]
print(sorted(zahlen, key=abs))
```
% code /key\s*=/ | Benutze key
## reverse
`.reverse()` dreht die Reihenfolge der Liste um, `liste[::-1]` liefert eine umgedrehte Kopie. Umdrehen ist nicht dasselbe wie absteigend sortieren.
```demo
a = [3, 1, 2]
a.reverse()
print(a)  #» [2, 1, 3], nur umgedreht
print(a[::-1])
```
?? Was wird aus `[1, 3, 2]` nach `reverse()`?
+ [2, 3, 1]
- [3, 2, 1]
- [1, 2, 3]
= Es wird nur umgedreht, nicht sortiert.
!! `weg = ["Haus", "Park", "Schule"]`. Gib den Rückweg aus, verbunden mit ` > `.
```start
weg = ["Haus", "Park", "Schule"]
```
```loesung
weg = ["Haus", "Park", "Schule"]
weg.reverse()
print(" > ".join(weg))
```
% code /reverse|\[::-1\]/ | Drehe die Liste um
## index und count
`.index(wert)` sagt, an welcher Stelle etwas zuerst steht. `.count(wert)` zählt, wie oft es vorkommt. index meldet einen Fehler, wenn es den Wert nicht gibt.
```demo
ziel = ["Mia", "Ben", "Cem"]
print(ziel.index("Ben") + 1)  #» Platz 2, Plätze zählen ab 1
print([1, 2, 1, 1].count(1))
```
?? Was ist `["a", "b", "a"].index("a")`?
+ 0
- 2
- 1
= Der erste Treffer zählt.
!! `wurf = [6, 2, 6, 1, 6]`. Gib aus, wie oft die 6 fiel, darunter die Stelle der 1.
```start
wurf = [6, 2, 6, 1, 6]
```
```loesung
wurf = [6, 2, 6, 1, 6]
print(wurf.count(6))
print(wurf.index(1))
```
## sum, min und max
Diese Funktionen arbeiten direkt auf Listen. Zusammen mit `len` hast du den Durchschnitt: Summe durch Anzahl. Bei einer leeren Liste liefert `sum` die 0, `min` und `max` melden einen Fehler.
```demo
noten = [2, 1, 4, 3]
print(sum(noten), min(noten), max(noten))
print(sum(noten) / len(noten))  #» Durchschnitt
```
?? Wie berechnest du den Durchschnitt einer Liste a?
+ `sum(a) / len(a)`
- `max(a) / 2`
- `a / len(a)`
= Alles zusammenzählen und durch die Anzahl teilen.
!! `zeiten = [12.5, 11.9, 13.2]`. Gib die beste Zeit aus und darunter den Durchschnitt auf 2 Stellen gerundet.
```start
zeiten = [12.5, 11.9, 13.2]
```
```loesung
zeiten = [12.5, 11.9, 13.2]
print(min(zeiten))
print(round(sum(zeiten) / len(zeiten), 2))
```
% code /sum\(/ | Benutze sum
## Die Kopier-Falle
`b = a` kopiert eine Liste **nicht**. Beide Namen meinen dieselbe Liste. Änderst du sie über b, ist sie auch bei a geändert. Eine echte Kopie bekommst du mit `a.copy()` oder `a[:]`.
```demo
a = [1, 2]
b = a
b.append(3)
print(a)  #» [1, 2, 3], auch a ist geändert
c = a.copy()
c.append(4)
print(a)  #» Diesmal unverändert
```
?? Wie machst du eine unabhängige Kopie?
+ `neu = alt.copy()`
- `neu = alt`
- `neu == alt`
= Sonst gibt es nur einen zweiten Namen.
!! Repariere den Code: `original` soll `[1, 2, 3]` bleiben.
```start
original = [1, 2, 3]
test = original
test.append(99)
print(original)
print(test)
```
```loesung
original = [1, 2, 3]
test = original.copy()
test.append(99)
print(original)
print(test)
```
## Listen in Listen
Einträge dürfen selbst Listen sein. So entstehen Tabellen und Spielfelder. Du greifst zweimal zu: erst die Zeile, dann die Spalte. Kopierst du so eine Liste mit `copy`, bleiben die inneren Listen geteilt.
```demo
feld = [
    ["X", "O", "."],
    [".", "X", "."],
]
print(feld[0][1])  #» Zeile 0, Spalte 1
feld[1][2] = "O"
for zeile in feld:
    print("".join(zeile))
```
?? Was ist `[[1, 2], [3, 4]][1][0]`?
+ 3
- 2
- 1
= Zeile 1 ist [3, 4], davon der erste Eintrag.
!! `m = [[1, 2, 3], [4, 5, 6]]`. Gib die Zahl 6 über ihre Stelle aus, darunter die Summe der ersten Zeile.
```start
m = [[1, 2, 3], [4, 5, 6]]
```
```loesung
m = [[1, 2, 3], [4, 5, 6]]
print(m[1][2])
print(sum(m[0]))
```
% code /m\[(1|-1)\]\[(2|-1)\]/ | Greife mit zwei Klammern zu
## Listen auspacken
Du kannst die Einträge einer Liste direkt auf Namen verteilen. Mit `*rest` fängst du alles Übrige in einer Liste auf. Beim Aufruf macht `*liste` aus einer Liste einzelne Argumente.
```demo
erster, zweiter, *rest = [10, 20, 30, 40]
print(erster, rest)
print(*[1, 2, 3])  #» Wie print(1, 2, 3)
```
?? `a, *b = [1, 2, 3]`. Was ist b?
+ [2, 3]
- 2
- [1, 2, 3]
= Der Stern sammelt den ganzen Rest.
!! `ziel = ["Gold", "Silber", "Bronze", "Vierter"]`. Verteile auf `sieger` und `*andere` und gib beide untereinander aus.
```start
ziel = ["Gold", "Silber", "Bronze", "Vierter"]
```
```loesung
ziel = ["Gold", "Silber", "Bronze", "Vierter"]
sieger, *andere = ziel
print(sieger)
print(andere)
```
% code /\*andere/ | Benutze *andere
## any und all
`any()` fragt: Ist **mindestens einer** wahr? `all()` fragt: Sind **alle** wahr? Meist gibt man ihnen eine Frage für jeden Eintrag mit. Bei einer leeren Liste ist `all` wahr und `any` falsch.
```demo
noten = [2, 3, 5]
print(any(n == 5 for n in noten))  #» Gibt es eine 5?
print(all(n <= 4 for n in noten))  #» Alles bestanden?
```
?? Was ist `all([True, False, True])`?
+ False
- True
- Ein Fehler
= Einer ist falsch, also sind nicht alle wahr.
!! `alter = [12, 14, 9]`. Gib aus, ob alle mindestens 10 sind, darunter, ob jemand mindestens 14 ist.
```start
alter = [12, 14, 9]
```
```loesung
alter = [12, 14, 9]
print(all(a >= 10 for a in alter))
print(any(a >= 14 for a in alter))
```
% code /all\(/ | Benutze all
% code /any\(/ | Benutze any
## Liste mit festem Inhalt füllen
`[0] * 5` ergibt fünf Nullen. Das ist der schnellste Weg, etwas vorzubereiten. Vorsicht bei Listen in Listen: `[[0] * 3] * 2` erzeugt zweimal **dieselbe** Zeile. Richtig ist eine Listen-Abkürzung mit `for`.
```demo
print([0] * 5)
falsch = [[0] * 2] * 2
falsch[0][0] = 9
print(falsch)  #» Beide Zeilen geändert!
gut = [[0] * 2 for _ in range(2)]
gut[0][0] = 9
print(gut)
```
?? Warum ändern sich im falschen Beispiel beide Zeilen?
+ Es ist zweimal dieselbe Liste
- Python macht das absichtlich
- Weil 9 größer als 0 ist
= Mal kopiert nur den Verweis auf die innere Liste.
!! Baue ein Feld mit 3 Zeilen und 4 Spalten voller Nullen, setze Zeile 1, Spalte 2 auf 7 und gib das Feld aus.
```loesung
feld = [[0] * 4 for _ in range(3)]
feld[1][2] = 7
print(feld)
```
## Listen-Abkürzung
Eine **List Comprehension** baut eine Liste in einer Zeile: `[ausdruck for x in liste]`. Lies sie von hinten: Für jedes x aus der Liste nimm diesen Ausdruck. Mit `if` am Ende filterst du.
```demo
print([x * 2 for x in [1, 2, 3]])
print([x for x in range(10) if x % 3 == 0])  #» Nur Vielfache von 3
print([w.upper() for w in ["ja", "nein"]])
```
?? Was ist `[x + 1 for x in [1, 5] if x > 2]`?
+ [6]
- [2, 6]
- [5]
= Nur die 5 kommt durch den Filter, dann plus 1.
!! `preise = [5, 12, 30, 8]`. Gib in einer Zeile alle Preise über 6 verdoppelt als Liste aus.
```start
preise = [5, 12, 30, 8]
```
```loesung
preise = [5, 12, 30, 8]
print([p * 2 for p in preise if p > 6])
```
% code /\[.*\bfor\b.*\bif\b.*\]/ | Benutze die Kurzform mit for und if
## list(): in eine Liste verwandeln
`list()` macht aus fast allem eine Liste: aus einem Text die einzelnen Zeichen, aus `range` die Zahlen, aus einer Menge ihre Einträge. Ein `range` selbst speichert die Zahlen nämlich nicht, es berechnet sie erst beim Laufen.
```demo
print(list("Hey"))
print(range(3))  #» Nur eine Beschreibung
print(list(range(3)))
```
?? Was ist `list("ab")`?
+ `['a', 'b']`
- `['ab']`
- `ab`
= Jedes Zeichen wird ein Eintrag.
!! Gib die geraden Zahlen von 2 bis 20 als Liste aus. Benutze `list` und `range` mit Schrittweite.
```loesung
print(list(range(2, 21, 2)))
```
% code /list\(range\(/ | Benutze list(range(...))
### Notenspiegel
Eine Klasse schreibt eine Arbeit. Werte sie aus.
!! `noten = [2, 3, 1, 4, 2, 5, 3, 2]`. Gib vier Zeilen aus: `Beste: 1`, `Schnitt: 2.75`, für den Spiegel `Zweien: 3` und `Sortiert: [1, 2, ...]`.
```start
noten = [2, 3, 1, 4, 2, 5, 3, 2]
```
```loesung
noten = [2, 3, 1, 4, 2, 5, 3, 2]
print("Beste:", min(noten))
print("Schnitt:", sum(noten) / len(noten))
print("Zweien:", noten.count(2))
print("Sortiert:", sorted(noten))
```
~ `min` findet die beste Note
~ Schnitt ist Summe durch Anzahl
~ `count` zählt die Zweien, `sorted` sortiert
* Rechne alles aus, statt die Zahlen hinzuschreiben.
% code /count\(/ | Zähle mit count
% code /sorted\(|\.sort\(/ | Sortiere mit Python
