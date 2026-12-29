# Listen und Texte
Eine Variable für tausend Werte: So merkt sich dein Programm Spieler, Gegner und Punkte.
## Listen
Eine Liste hält viele Werte in einer festen Reihenfolge. Sie steht in eckigen Klammern. Jeder Platz hat eine Nummer, den **Index**, und der beginnt bei **0**. Von hinten zählst du mit Minus: `-1` ist der letzte Platz.
```demo
tiere = ["Hund", "Katze", "Fuchs"]
print(tiere[0])  #» Der erste Eintrag hat die Nummer 0
print(tiere[-1])  #» Der letzte Eintrag
print(len(tiere))  #» len zählt die Einträge
tiere[1] = "Tiger"  #» Einen Platz austauschen
print(tiere)
```
?? Welchen Index hat der dritte Eintrag?
- 3
+ 2
- -3
= Gezählt wird 0, 1, 2. Der dritte Platz hat die 2.
!! Gegeben ist eine Liste. Gib den ersten Eintrag, den letzten Eintrag und die Anzahl aus, jeweils in einer eigenen Zeile.
```start
spiele = ["Schach", "Go", "Mühle", "Dame", "Halma"]
```
```loesung
spiele = ["Schach", "Go", "Mühle", "Dame", "Halma"]
print(spiele[0])
print(spiele[-1])
print(len(spiele))
```
* Der letzte Platz ist `spiele[-1]`.
% code /spiele\[/ | Greife mit `[ ]` auf die Liste zu
## Listen verändern
Listen wachsen und schrumpfen mit **Methoden**. Das sind Befehle, die mit Punkt an einem Wert hängen.

| Methode | Wirkung |
|---|---|
| `append(x)` | hinten anfügen |
| `insert(0, x)` | an einer Stelle einfügen |
| `remove(x)` | den ersten passenden Eintrag löschen |
| `pop()` | den letzten herausnehmen und zurückgeben |
| `sort()` | sortieren |
```demo
rucksack = ["Seil", "Lampe"]
rucksack.append("Karte")
rucksack.insert(0, "Brot")
print(rucksack)
rucksack.remove("Lampe")
oben = rucksack.pop()  #» Nimmt die Karte heraus und merkt sie sich
print(oben, rucksack)
if "Seil" in rucksack:  #» in fragt, ob etwas drin ist
    print("Klettern geht")
```
?? Was gibt `liste.append(5)` zurück?
+ Nichts, es ändert die Liste selbst
- Die neue Liste
- Die 5
= Schreib deshalb nie liste = liste.append(5), sonst ist die Liste weg.
!! Beginne mit der Warteschlange. `Ali` stellt sich hinten an. Dann ist `Ben` dran und verlässt die Schlange. Zum Schluss sortierst du die Schlange nach dem Alphabet und gibst sie aus.
```start
schlange = ["Ben", "Zoe", "Mia"]
```
```loesung
schlange = ["Ben", "Zoe", "Mia"]
schlange.append("Ali")
schlange.remove("Ben")
schlange.sort()
print(schlange)
```
* Drei Methoden: `append`, `remove`, `sort`.
% code /append/ | Nutze `append`
% code /\.sort\(|sorted\(/ | Sortiere die Liste
## Durch Listen laufen
`for` kann direkt durch eine Liste laufen. In jeder Runde steht der nächste Eintrag in der Variable. Brauchst du auch die Nummer, nimm `enumerate`.
```demo
namen = ["Mina", "Leo", "Ada"]
for name in namen:  #» name ist erst Mina, dann Leo, dann Ada
    print(f"Hallo {name}")
for nr, name in enumerate(namen, 1):  #» Zählt mit, ab 1
    print(f"{nr}. {name}")
```
?? Was steht in `x` bei `for x in [4, 8, 2]:` in der zweiten Runde?
- 1
+ 8
- 2
= Die Schleife liefert die Einträge selbst, nicht ihre Nummern.
!! Berechne den Durchschnitt der Noten und gib ihn aus. Danach gib aus, wie viele Noten besser (kleiner) als 3 sind.
```start
noten = [2, 1, 4, 3, 2, 6]
```
```loesung
noten = [2, 1, 4, 3, 2, 6]
summe = 0
gut = 0
for n in noten:
    summe += n
    if n < 3:
        gut += 1
print(summe / len(noten))
print(gut)
```
* Durchschnitt: Summe geteilt durch `len(noten)`.
* Zähle in derselben Schleife die guten Noten mit.
% code /for/ | Laufe mit `for` durch die Liste
## Teile herausschneiden
Mit `[von:bis]` schneidest du ein Stück aus einer Liste oder einem Text. `von` ist dabei, `bis` nicht. Lässt du eine Seite weg, geht es bis zum Rand. Mit `[::-1]` drehst du alles um.
```demo
zahlen = [10, 20, 30, 40, 50]
print(zahlen[1:3])  #» Platz 1 und 2
print(zahlen[:2])  #» Die ersten zwei
print(zahlen[-2:])  #» Die letzten zwei
wort = "Klammer"
print(wort[0], wort[-1])  #» Texte haben auch Plätze
print(wort[::-1])
```
?? Was ist `"Python"[0:3]`?
+ Pyt
- Pyth
- yth
= Platz 0, 1 und 2. Die 3 ist nicht mehr dabei.
!! Ein Palindrom liest sich vorwärts wie rückwärts. Frag mit `Wort: ` und gib `Palindrom` oder `Kein Palindrom` aus.
```start
wort = input("Wort: ")
```
```loesung
wort = input("Wort: ")
if wort == wort[::-1]:
    print("Palindrom")
else:
    print("Kein Palindrom")
```
* Vergleiche das Wort mit seiner Umkehrung `wort[::-1]`.
% ein rentner
% ein hallo
% ein otto
## Texte bearbeiten
Auch Texte haben Methoden. Sie verändern den Text nicht, sondern geben einen **neuen** zurück.

| Methode | Ergebnis |
|---|---|
| `lower()` `upper()` | alles klein, alles groß |
| `strip()` | Leerzeichen am Rand weg |
| `replace("a", "o")` | ersetzen |
| `split(",")` | am Komma in eine Liste teilen |
| `", ".join(liste)` | Liste zu einem Text verbinden |
| `count("e")` | zählen |
```demo
satz = "  Python macht Spaß  "
print(satz.strip().upper())  #» Methoden lassen sich aneinanderhängen
teile = "rot,grün,blau".split(",")
print(teile)
print(" und ".join(teile))
print("banane".replace("a", "o").count("o"))
```
?? `name = "mina"`. Was gibt `name.upper()` und danach `print(name)` aus?
- MINA
+ mina
= upper gibt einen neuen Text zurück. Ohne name = name.upper() bleibt alles beim Alten.
!! Frag mit `Satz: ` nach einem Satz. Gib aus, wie viele Wörter er hat, und dann den Satz in Großbuchstaben mit Bindestrichen statt Leerzeichen.
```start
satz = input("Satz: ")
```
```loesung
satz = input("Satz: ")
woerter = satz.split()
print(len(woerter))
print("-".join(woerter).upper())
```
* `split()` ohne Angabe trennt an Leerzeichen.
* `"-".join(woerter)` verbindet wieder.
% ein heute lerne ich viel
% ein Hallo
## Listen in einer Zeile bauen
Python kann eine neue Liste aus einer alten bauen, in einer einzigen Zeile. Lies es wie einen Satz: **nimm x mal 2, für jedes x in zahlen, wenn x größer 2 ist**. Das heißt List Comprehension und du siehst es in echtem Code überall.
```demo
zahlen = [1, 2, 3, 4, 5]
doppelt = [x * 2 for x in zahlen]
print(doppelt)
gross = [x for x in zahlen if x > 2]  #» Nur wer die Bedingung erfüllt, kommt mit
print(gross)
print(sum(zahlen), max(zahlen), min(zahlen))  #» Fertige Helfer für Listen
print([w[0] for w in ["Rot", "Blau"]])
```
?? Was ist `[x + 1 for x in [1, 5]]`?
+ [2, 6]
- [1, 5, 1]
- 8
= Zu jedem Eintrag kommt 1 dazu, heraus kommt eine neue Liste.
!! Baue aus `preise` die Liste `guenstig` mit allen Preisen unter 10, jeder davon halbiert. Gib die Liste und ihre Summe aus.
```start
preise = [4, 12, 8, 30, 6]
```
```loesung
preise = [4, 12, 8, 30, 6]
guenstig = [p / 2 for p in preise if p < 10]
print(guenstig)
print(sum(guenstig))
```
* `[p / 2 for p in preise if p < 10]`
% code /\[.+for\s+\w+\s+in\s+preise/ | Baue die Liste in einer Zeile
### Rangliste
!! Ein Spiel liefert Ergebnisse als Text: `Mina:320,Leo:150,Ada:410`. Lies die Zeile mit `Daten: ` ein und gib eine Rangliste aus, die besten zuerst, so wie im Ziel. Der Balken hat für je 50 Punkte ein `#`.
~ Trenne am Komma, dann jeden Teil am Doppelpunkt
~ Sammle Paare in einer Liste: erst Punkte als Zahl, dann Name
~ Sortiere absteigend mit `sort(reverse=True)`
~ Gib Platz, Name, Punkte und Balken aus
```start
daten = input("Daten: ")
```
```loesung
daten = input("Daten: ")
liste = []
for teil in daten.split(","):
    name, punkte = teil.split(":")
    liste.append([int(punkte), name])
liste.sort(reverse=True)
for platz, (punkte, name) in enumerate(liste, 1):
    print(f"{platz}. {name} {punkte} " + "#" * (punkte // 50))
```
* Listen von Listen sortiert Python nach dem ersten Eintrag. Darum stehen die Punkte vorn.
* `name, punkte = teil.split(":")` packt beide Teile auf einmal aus.
% ein Mina:320,Leo:150,Ada:410
% ein A:50,B:100

# Funktionen
Gib einem Stück Code einen Namen und benutze es, so oft du willst.
## Eigene Befehle
Mit `def` baust du einen eigenen Befehl, eine **Funktion**. Der eingerückte Teil läuft noch nicht, er wird nur gemerkt. Erst wenn du die Funktion mit Klammern aufrufst, passiert etwas.
```demo
def begruessen():  #» Funktion anlegen, noch passiert nichts
    print("Willkommen!")
    print("Schön, dass du da bist")

begruessen()  #» Jetzt läuft der Block
print("...")
begruessen()  #» Und noch einmal
```
?? Was passiert, wenn du nur `def` schreibst und nie aufrufst?
+ Nichts, der Block läuft nie
- Er läuft einmal
- Python meldet einen Fehler
= def merkt sich den Code nur.
!! Schreibe eine Funktion `trennlinie`, die zwanzig Minuszeichen ausgibt. Gib dann aus: Linie, `Menü`, Linie.
```start
def trennlinie():
```
```loesung
def trennlinie():
    print("-" * 20)

trennlinie()
print("Menü")
trennlinie()
```
* `"-" * 20` ergibt zwanzig Striche.
* Aufrufen nicht eingerückt, unter der Funktion.
% code /def\s+trennlinie\s*\(\s*\)/ | Die Funktion heißt `trennlinie`
## Parameter
In die Klammern der Funktion kommen **Parameter**: Platzhalter für Werte, die erst beim Aufruf feststehen. So macht eine Funktion bei jedem Aufruf etwas anderes. Mit `=` gibst du einen Standardwert vor, dann darf man ihn beim Aufruf weglassen.
```demo
def gruss(name, zeichen="!"):  #» zeichen hat einen Standardwert
    print(f"Hallo {name}{zeichen}")

gruss("Mina")  #» name ist hier Mina
gruss("Leo", "?")
gruss(zeichen="...", name="Ada")  #» Mit Namen ist die Reihenfolge egal
```
?? `def f(a, b=2): print(a + b)`. Was gibt `f(5)` aus?
+ 7
- 5
- Einen Fehler, weil b fehlt
= Für b gilt der Standardwert 2.
!! Schreibe `rahmen(text, zeichen="*")`. Die Funktion gibt drei Zeilen aus: oben und unten so viele Zeichen, wie der Text lang ist, dazwischen den Text. Rufe `rahmen("Hallo")` und `rahmen("Klammer", "=")` auf.
```start
def rahmen(text, zeichen="*"):
```
```loesung
def rahmen(text, zeichen="*"):
    print(zeichen * len(text))
    print(text)
    print(zeichen * len(text))

rahmen("Hallo")
rahmen("Klammer", "=")
```
* Die Länge des Textes ist `len(text)`.
## return
`print` zeigt etwas. `return` **gibt einen Wert zurück**, mit dem das Programm weiterrechnen kann. Nach `return` ist die Funktion sofort zu Ende. Gute Funktionen rechnen und geben zurück, das Ausgeben passiert woanders.
```demo
def flaeche(b, h):
    return b * h  #» Das Ergebnis geht zurück an die Stelle des Aufrufs

zimmer = flaeche(4, 5)  #» zimmer ist jetzt 20
print(zimmer)
print(flaeche(2, 3) + flaeche(1, 1))  #» Man kann direkt damit rechnen

def groesser(a, b):
    if a > b:
        return a  #» Hier ist die Funktion schon fertig
    return b

print(groesser(8, 3))
```
?? Eine Funktion hat kein `return`. Was kommt heraus, wenn du ihr Ergebnis speicherst?
- 0
+ None
- Der letzte Wert aus print
= None heißt: nichts. Das ist eine häufige Fehlerquelle.
!! Schreibe `ist_gerade(zahl)`, die `True` oder `False` zurückgibt, und `mittel(liste)`, die den Durchschnitt einer Liste zurückgibt.
```start
def ist_gerade(zahl):
    

def mittel(liste):
    
```
```loesung
def ist_gerade(zahl):
    return zahl % 2 == 0

def mittel(liste):
    return sum(liste) / len(liste)

print(ist_gerade(4), ist_gerade(7))
print(mittel([1, 2, 6]))
```
* Gerade heißt: Rest 0 beim Teilen durch 2.
* `sum` und `len` helfen beim Mittelwert.
% egal
% test ist_gerade(10) == True | `ist_gerade(10)` ist True
% test ist_gerade(7) == False | `ist_gerade(7)` ist False
% test mittel([2, 4, 9]) == 5 | `mittel([2, 4, 9])` ist 5
## Drinnen und draußen
Variablen aus einer Funktion gibt es nur **in** der Funktion. Draußen sind sie unbekannt. Das ist gut so, denn Funktionen kommen sich nicht in die Quere. Lesen darf eine Funktion Variablen von draußen, ändern nur mit `global`. Besser ist fast immer: Werte als Parameter hinein, Ergebnis mit `return` heraus.
```demo
punkte = 10

def bonus(p):
    neu = p + 5  #» neu gibt es nur hier drin
    return neu

punkte = bonus(punkte)  #» Sauber: Wert hinein, Ergebnis heraus
print(punkte)

leben = 3
def treffer():
    global leben  #» Erlaubt, die Variable von draußen zu ändern
    leben -= 1

treffer()
print(leben)
```
?? Warum ist `return` meistens besser als `global`?
+ Man sieht, woher Werte kommen und wohin sie gehen
- global ist in Python verboten
- return ist kürzer
= Je größer das Programm, desto schwerer findet man, wer eine globale Variable verändert hat.
!! Dieses Programm benutzt `global`. Baue es um: `heilen(leben, menge)` gibt das neue Leben zurück, aber nie mehr als 100. Gib danach das Leben nach `heilen(70, 20)` und `heilen(90, 50)` aus.
```start
leben = 70

def heilen(menge):
    global leben
    leben += menge

heilen(20)
print(leben)
```
```loesung
def heilen(leben, menge):
    return min(100, leben + menge)

print(heilen(70, 20))
print(heilen(90, 50))
```
* `min(100, x)` nimmt den kleineren der beiden Werte.
% nicht /global/ | Ohne `global`
% test heilen(10, 5) == 15 | `heilen(10, 5)` ist 15
% test heilen(99, 9) == 100 | Mehr als 100 geht nicht
## Funktionen als Werte
Eine Funktion ist auch nur ein Wert. Du kannst sie weitergeben, zum Beispiel an `sorted`, um zu sagen, **wonach** sortiert wird. Kleine Funktionen ohne Namen schreibst du mit `lambda`: links die Parameter, rechts das Ergebnis.
```demo
woerter = ["Kirsche", "Ei", "Apfel"]
print(sorted(woerter, key=len))  #» Nach Länge, len ohne Klammern: die Funktion selbst
spieler = [("Leo", 30), ("Mina", 90), ("Ada", 60)]
print(sorted(spieler, key=lambda s: s[1], reverse=True))  #» Nach dem zweiten Teil jedes Paars

def zweimal(f, x):  #» Bekommt eine Funktion und ruft sie zweimal auf
    return f(f(x))
print(zweimal(lambda x: x * 3, 2))
```
?? Was ist `(lambda a, b: a - b)(9, 4)`?
+ 5
- 13
- lambda
= Die namenlose Funktion wird sofort mit 9 und 4 aufgerufen.
!! Sortiere die Produkte nach dem **Preis**, das billigste zuerst, und gib nur die Namen aus, jeden in einer Zeile.
```start
produkte = [("Helm", 40), ("Ball", 15), ("Trikot", 25)]
```
```loesung
produkte = [("Helm", 40), ("Ball", 15), ("Trikot", 25)]
for name, preis in sorted(produkte, key=lambda p: p[1]):
    print(name)
```
* `sorted(produkte, key=lambda p: p[1])`
% code /key\s*=/ | Sortiere mit `key=`
### Passwort-Prüfer
!! Schreibe `staerke(passwort)`. Die Funktion gibt Punkte von 0 bis 5 zurück. Dann `urteil(punkte)`, die daraus ein Wort macht. Am Ende fragt das Programm nach einem Passwort und zeigt beides.
~ Je 1 Punkt: mindestens 8 Zeichen, mindestens 12 Zeichen, eine Ziffer, ein Großbuchstabe, ein Sonderzeichen aus `!?.-_#`
~ `urteil`: unter 2 ist `schwach`, unter 4 ist `mittel`, sonst `stark`
~ Frag mit `Passwort: ` und gib `Punkte: 3` und `Urteil: mittel` aus
```start
def staerke(passwort):
    punkte = 0

    return punkte

def urteil(punkte):
    

```
```loesung
def staerke(passwort):
    punkte = 0
    if len(passwort) >= 8:
        punkte += 1
    if len(passwort) >= 12:
        punkte += 1
    if any(z.isdigit() for z in passwort):
        punkte += 1
    if any(z.isupper() for z in passwort):
        punkte += 1
    if any(z in "!?.-_#" for z in passwort):
        punkte += 1
    return punkte

def urteil(punkte):
    if punkte < 2:
        return "schwach"
    if punkte < 4:
        return "mittel"
    return "stark"

p = staerke(input("Passwort: "))
print(f"Punkte: {p}")
print(f"Urteil: {urteil(p)}")
```
* Ein Zeichen `z` ist eine Ziffer, wenn `z.isdigit()` wahr ist, ein Großbuchstabe bei `z.isupper()`.
* `any(z.isdigit() for z in passwort)` fragt: Gibt es mindestens eins?
% ein hallo
% ein Drache2026
% ein Mein-Haus_hat5Fenster!
% test staerke("") == 0 | Leeres Passwort gibt 0 Punkte
% test urteil(4) == "stark" | 4 Punkte sind stark

# Daten ordnen
Mit Dictionaries, Tupeln und Mengen bekommt jede Information ihren Platz.
## Dictionary
Ein Dictionary speichert Paare aus **Schlüssel** und **Wert**, wie ein Wörterbuch. Du findest einen Wert nicht über die Nummer, sondern über seinen Namen.
```demo
spieler = {"name": "Mina", "leben": 3, "punkte": 120}
print(spieler["name"])  #» Wert zum Schlüssel name
spieler["punkte"] += 30  #» Ändern
spieler["waffe"] = "Bogen"  #» Neuer Schlüssel, einfach zuweisen
print(spieler)
print(spieler.get("gold", 0))  #» get gibt 0 zurück, wenn es gold nicht gibt
print("leben" in spieler)
```
?? Was passiert bei `spieler["gold"]`, wenn es den Schlüssel nicht gibt?
+ KeyError
- 0
- None
= Mit get bekommst du stattdessen einen Ersatzwert.
!! Lege ein Dictionary `tier` an mit `name` „Rex“, `art` „Hund“ und `alter` 4. Rex hat Geburtstag: erhöhe das Alter um 1. Gib dann aus: `Rex ist ein Hund und 5 Jahre alt.`
```start
tier = {}
```
```loesung
tier = {"name": "Rex", "art": "Hund", "alter": 4}
tier["alter"] += 1
print(f"{tier['name']} ist ein {tier['art']} und {tier['alter']} Jahre alt.")
```
* Im f-String mit `"` nimmst du innen einfache Anführungszeichen: `{tier['name']}`.
% test tier["alter"] == 5 | Das Alter ist jetzt 5
## Zählen mit Dictionaries
`for` läuft durch die Schlüssel, `.items()` liefert Schlüssel und Wert zusammen. Ein Klassiker ist das Zählen: Für jedes Ding eine Strichliste führen.
```demo
stimmen = ["Pizza", "Döner", "Pizza", "Sushi", "Pizza"]
anzahl = {}
for s in stimmen:
    anzahl[s] = anzahl.get(s, 0) + 1  #» Alter Stand oder 0, plus 1
for essen, n in anzahl.items():  #» Beides auf einmal
    print(f"{essen}: {n}")
```
?? Wozu dient das `0` in `anzahl.get(s, 0)`?
+ Als Startwert, wenn s noch nicht gezählt wurde
- Es löscht den alten Wert
- Es zählt ab dem ersten Eintrag
= Beim ersten Mal gibt es den Schlüssel noch nicht.
!! Frag mit `Text: ` und zähle, wie oft jeder Buchstabe vorkommt. Gib die Buchstaben alphabetisch aus: `a 3`. Leerzeichen zählen nicht, Groß und Klein ist gleich.
```start
text = input("Text: ").lower()
```
```loesung
text = input("Text: ").lower()
zaehler = {}
for z in text:
    if z != " ":
        zaehler[z] = zaehler.get(z, 0) + 1
for z in sorted(zaehler):
    print(z, zaehler[z])
```
* `for z in text:` läuft durch jeden Buchstaben.
* `sorted(zaehler)` gibt die Schlüssel sortiert.
% ein Banane
% ein Anna mag
## Daten in Daten
Listen können Dictionaries enthalten und umgekehrt. So sehen fast alle echten Daten aus, etwa aus dem Internet. Geh Schritt für Schritt hinein: erst die Liste, dann der Eintrag, dann der Schlüssel.
```demo
team = [
    {"name": "Mina", "tore": 5},
    {"name": "Leo", "tore": 2},
]
print(team[0]["name"])  #» Erster Eintrag, davon der Name
for s in team:
    print(f"{s['name']}: {s['tore']} Tore")
beste = max(team, key=lambda s: s["tore"])
print("Beste:", beste["name"])
```
?? Wie kommst du an die 7? `d = {"a": [3, 7]}`
+ d["a"][1]
- d[1]["a"]
- d["a", 1]
= Erst zum Schlüssel a, das ergibt die Liste, dann Platz 1.
!! Berechne den Gesamtwert des Warenkorbs (Preis mal Menge) und gib jede Zeile und die Summe aus, siehe Ziel.
```start
korb = [
    {"ware": "Heft", "preis": 2, "menge": 5},
    {"ware": "Stift", "preis": 1, "menge": 12},
    {"ware": "Tasche", "preis": 35, "menge": 1},
]
```
```loesung
korb = [
    {"ware": "Heft", "preis": 2, "menge": 5},
    {"ware": "Stift", "preis": 1, "menge": 12},
    {"ware": "Tasche", "preis": 35, "menge": 1},
]
summe = 0
for p in korb:
    wert = p["preis"] * p["menge"]
    summe += wert
    print(f"{p['menge']}x {p['ware']}: {wert}")
print(f"Summe: {summe}")
```
* In der Schleife ist `p` ein Dictionary.
% code /for/ | Laufe durch den Korb
## Tupel und Mengen
Ein **Tupel** `(3, 5)` ist eine Liste, die sich nicht ändern lässt, gut für Koordinaten und Farben. Eine **Menge** `{1, 2}` kennt jeden Wert nur einmal und beantwortet „ist das drin?“ blitzschnell. Mit Mengen kannst du rechnen: `&` gemeinsam, `|` zusammen, `-` ohne.
```demo
punkt = (3, 5)
x, y = punkt  #» Auspacken in zwei Variablen
print(x, y)
a, b = 1, 2
a, b = b, a  #» Tauschen ohne Hilfsvariable
print(a, b)
gesehen = set([4, 4, 7, 7, 7])  #» Doppelte verschwinden
print(len(gesehen))
print({1, 2, 3} & {2, 3, 4})
```
?? Wie viele Einträge hat `set("hallo")`?
- 5
+ 4
- 1
= Das l kommt zweimal vor, zählt aber nur einmal.
!! Finde heraus, wer in **beiden** Kursen ist, und gib die Namen sortiert als Liste aus. Darunter kommt, wie viele verschiedene Personen es insgesamt sind.
```start
mathe = ["Ada", "Ben", "Mina", "Leo"]
kunst = ["Leo", "Zoe", "Ada"]
```
```loesung
mathe = ["Ada", "Ben", "Mina", "Leo"]
kunst = ["Leo", "Zoe", "Ada"]
beide = set(mathe) & set(kunst)
print(sorted(beide))
print(len(set(mathe) | set(kunst)))
```
* Mach aus beiden Listen Mengen mit `set(...)`.
% code /set\(/ | Nutze Mengen
### Lager
!! Ein kleines Lager, gesteuert über Befehle. Das Programm liest mit `> ` so lange Befehle, bis `ende` kommt, und reagiert wie im Ziel.
~ `rein apfel 5` erhöht den Bestand und meldet `apfel: 5`
~ `raus apfel 2` verringert ihn. Ist nicht genug da, kommt `Zu wenig apfel`
~ `liste` zeigt alles sortiert, eine Zeile pro Ware
~ Unbekannte Befehle ergeben `Unbekannt`
```start
lager = {}
while True:
    teile = input("> ").split()
```
```loesung
lager = {}
while True:
    teile = input("> ").split()
    befehl = teile[0]
    if befehl == "ende":
        break
    elif befehl == "rein":
        ware, n = teile[1], int(teile[2])
        lager[ware] = lager.get(ware, 0) + n
        print(f"{ware}: {lager[ware]}")
    elif befehl == "raus":
        ware, n = teile[1], int(teile[2])
        if lager.get(ware, 0) < n:
            print(f"Zu wenig {ware}")
        else:
            lager[ware] -= n
            print(f"{ware}: {lager[ware]}")
    elif befehl == "liste":
        for ware in sorted(lager):
            print(f"{ware}: {lager[ware]}")
    else:
        print("Unbekannt")
```
* `teile[0]` ist der Befehl, `teile[1]` die Ware, `int(teile[2])` die Menge.
* Mit `lager.get(ware, 0)` klappt es auch bei Waren, die es noch nicht gibt.
% ein rein apfel 5\nraus apfel 2\nraus apfel 9\nende
% ein rein nuss 3\nrein apfel 1\nrein nuss 4\nliste\nende
% ein tanzen\nende
