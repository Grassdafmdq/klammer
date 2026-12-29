# Wörterbücher
Werte unter einem Namen nachschlagen statt unter einer Nummer.
## dict anlegen
Ein **dict** (Wörterbuch) speichert Paare aus **Schlüssel** und **Wert**. Du schlägst nicht nach der Stelle nach, sondern nach dem Schlüssel. Geschrieben wird es in geschweiften Klammern mit Doppelpunkt.
```demo
spieler = {"name": "Mia", "leben": 3}  #» Zwei Paare
print(spieler["name"])  #» Nachschlagen mit dem Schlüssel
print(len(spieler))  #» Zählt die Paare
```
?? Was ist `{"a": 1, "b": 2}["b"]`?
+ 2
- 1
- b
= Der Schlüssel b führt zum Wert 2.
!! Lege `auto` mit `farbe` gleich `"rot"` und `ps` gleich `150` an. Gib die PS aus.
```loesung
auto = {"farbe": "rot", "ps": 150}
print(auto["ps"])
```
% test auto["farbe"] == "rot" | Die Farbe ist rot
% code /auto\[["']ps["']\]/ | Schlage mit dem Schlüssel nach
## Ändern und hinzufügen
Beides sieht gleich aus: `d[schlüssel] = wert`. Gibt es den Schlüssel schon, wird der Wert ersetzt. Gibt es ihn nicht, entsteht ein neues Paar. Jeder Schlüssel kommt also nur einmal vor.
```demo
lager = {"Holz": 5}
lager["Holz"] = 8  #» Ersetzt
lager["Stein"] = 2  #» Neu
lager["Holz"] += 1  #» Rechnen geht auch
print(lager)
```
?? Was passiert, wenn du denselben Schlüssel zweimal belegst?
+ Der neue Wert ersetzt den alten
- Beide werden gespeichert
- Ein Fehler
= Schlüssel sind eindeutig.
!! `punkte = {"Mia": 10, "Ben": 7}`. Gib Ben 5 Punkte dazu, füge `"Cem"` mit 3 hinzu und gib das dict aus.
```start
punkte = {"Mia": 10, "Ben": 7}
```
```loesung
punkte = {"Mia": 10, "Ben": 7}
punkte["Ben"] += 5
punkte["Cem"] = 3
print(punkte)
```
## get: sicher nachschlagen
`d["x"]` meldet einen `KeyError`, wenn es x nicht gibt. `d.get("x")` liefert dann `None`, und mit einem zweiten Argument bestimmst du den Ersatz selbst.
```demo
preise = {"Apfel": 2}
print(preise.get("Apfel", 0))
print(preise.get("Mango", 0))  #» Gibt es nicht, also 0
print(preise.get("Mango"))  #» None
```
?? Was liefert `{"a": 1}.get("b", 9)`?
+ 9
- None
- Einen KeyError
= b gibt es nicht, also kommt der Ersatz.
!! `alter = {"Mia": 12}`. Gib das Alter von `"Ben"` aus, mit dem Ersatz `"unbekannt"`.
```start
alter = {"Mia": 12}
```
```loesung
alter = {"Mia": 12}
print(alter.get("Ben", "unbekannt"))
```
% code /\.get\(/ | Benutze get
## Gibt es den Schlüssel?
`in` prüft bei einem dict die **Schlüssel**, nicht die Werte. Für Werte schreibst du `in d.values()`.
```demo
hauptstadt = {"Italien": "Rom", "Japan": "Tokio"}
print("Italien" in hauptstadt)
print("Rom" in hauptstadt)  #» Falsch, Rom ist ein Wert
print("Rom" in hauptstadt.values())
```
?? Was ist `5 in {"a": 5}`?
+ False
- True
- Ein Fehler
= Es wird nur bei den Schlüsseln gesucht, und da steht nur "a".
!! `konto = {"mia": "1234"}`. Gib mit `in` aus, ob es `"mia"` gibt, darunter, ob es `"ben"` gibt.
```start
konto = {"mia": "1234"}
```
```loesung
konto = {"mia": "1234"}
print("mia" in konto)
print("ben" in konto)
```
% code /\bin konto/ | Benutze in
## Durchlaufen mit items
Eine Schleife über ein dict liefert nur die Schlüssel. Mit `.items()` bekommst du Schlüssel **und** Wert, mit `.keys()` nur die einen, mit `.values()` nur die anderen.
```demo
noten = {"Mathe": 2, "Sport": 1}
for fach, note in noten.items():  #» Immer ein Paar
    print(fach, note)
print(sum(noten.values()))
```
?? Was liefert `for x in d:` bei einem dict?
+ Die Schlüssel
- Die Werte
- Die Paare
= Für beides brauchst du items().
!! `korb = {"Brot": 3, "Käse": 5}`. Gib mit `items` jede Zeile als `Brot: 3 Euro` aus, danach die Summe aller Preise.
```start
korb = {"Brot": 3, "Käse": 5}
```
```loesung
korb = {"Brot": 3, "Käse": 5}
for ware, preis in korb.items():
    print(f"{ware}: {preis} Euro")
print(sum(korb.values()))
```
% code /\.items\(\)/ | Benutze items
## Löschen
`del d["x"]` löscht ein Paar. `d.pop("x")` löscht es auch, gibt dir aber den Wert zurück. Mit `pop("x", None)` gibt es keinen Fehler, wenn x fehlt.
```demo
d = {"a": 1, "b": 2, "c": 3}
del d["a"]
wert = d.pop("b")  #» Herausnehmen und behalten
print(wert, d)
print(d.pop("x", None))  #» Fehlt, aber kein Fehler
```
?? Wann nimmst du `pop` statt `del`?
+ Wenn du den Wert noch brauchst
- Wenn du alles löschen willst
- Nie, beides ist genau gleich
= pop liefert den gelöschten Wert.
!! `tasche = {"Schlüssel": 1, "Müll": 4}`. Nimm `"Müll"` mit `pop` heraus, gib den Wert aus und darunter die Tasche.
```start
tasche = {"Schlüssel": 1, "Müll": 4}
```
```loesung
tasche = {"Schlüssel": 1, "Müll": 4}
print(tasche.pop("Müll"))
print(tasche)
```
% code /\.pop\(/ | Benutze pop
## Zählen mit einem dict
Ein Muster, das du ständig brauchst: Für jeden Eintrag den Zähler um 1 erhöhen. Mit `get(x, 0)` klappt es auch beim ersten Mal, wenn der Schlüssel noch fehlt.
```demo
anzahl = {}
for z in "banane":
    anzahl[z] = anzahl.get(z, 0) + 1  #» Bisheriger Wert oder 0, plus 1
print(anzahl)
```
?? Warum `get(z, 0)` und nicht `anzahl[z]`?
+ Beim ersten Mal gibt es den Schlüssel noch nicht
- Weil get schneller zählt
- Weil z ein Text ist
= anzahl[z] würde beim ersten Mal einen KeyError melden.
!! Zähle so die Stimmen in `wahl = ["Rot", "Blau", "Rot", "Rot"]` und gib das dict aus.
```start
wahl = ["Rot", "Blau", "Rot", "Rot"]
```
```loesung
wahl = ["Rot", "Blau", "Rot", "Rot"]
stimmen = {}
for w in wahl:
    stimmen[w] = stimmen.get(w, 0) + 1
print(stimmen)
```
% code /\bfor\b/ | Benutze eine Schleife
## update und |
`.update()` übernimmt alle Paare aus einem anderen dict. Doppelte Schlüssel werden überschrieben. Mit `a | b` bekommst du ein **neues** dict, bei Gleichstand gewinnt das rechte.
```demo
standard = {"ton": True, "farbe": "blau"}
eigene = {"farbe": "rot"}
print(standard | eigene)  #» Rechts gewinnt
standard.update({"ton": False})
print(standard)
```
?? Was ist `{"a": 1} | {"a": 2}`?
+ {'a': 2}
- {'a': 1}
- {'a': 3}
= Bei gleichem Schlüssel zählt der rechte Wert.
!! `basis = {"tempo": 5, "leben": 3}` und `boss = {"leben": 50}`. Gib beide verbunden aus, der Boss soll gewinnen.
```start
basis = {"tempo": 5, "leben": 3}
boss = {"leben": 50}
```
```loesung
basis = {"tempo": 5, "leben": 3}
boss = {"leben": 50}
print(basis | boss)
```
## dict in dict
Werte dürfen selbst Listen oder dicts sein. So speichert man echte Daten: Spielstände, Profile, Antworten aus dem Internet. Du greifst Schicht für Schicht zu.
```demo
spiel = {
    "held": {"leben": 10, "tasche": ["Schwert", "Trank"]},
}
print(spiel["held"]["leben"])
print(spiel["held"]["tasche"][0])  #» dict, dict, Liste
spiel["held"]["tasche"].append("Karte")
print(len(spiel["held"]["tasche"]))
```
?? `d = {"x": {"y": [7, 8]}}`. Wie kommst du an die 8?
+ `d["x"]["y"][1]`
- `d["y"][1]`
- `d["x"][1]["y"]`
= Von außen nach innen: x, dann y, dann Stelle 1.
!! `klasse = {"7a": {"kinder": 24}, "7b": {"kinder": 27}}`. Gib die Summe der Kinder aus, mit einer Schleife oder direkt.
```start
klasse = {"7a": {"kinder": 24}, "7b": {"kinder": 27}}
```
```loesung
klasse = {"7a": {"kinder": 24}, "7b": {"kinder": 27}}
summe = 0
for daten in klasse.values():
    summe += daten["kinder"]
print(summe)
```
% code /kinder["']\]/ | Greif auf kinder zu
## dict in einer Zeile bauen
Wie bei Listen gibt es eine Kurzform: `{schlüssel: wert for x in ...}`. Auch ein Filter mit `if` geht.
```demo
print({n: n * n for n in range(1, 5)})
preise = {"Brot": 3, "Käse": 8}
print({k: v for k, v in preise.items() if v > 5})
```
?? Was ist `{x: len(x) for x in ["ab", "c"]}`?
+ {'ab': 2, 'c': 1}
- {2: 'ab', 1: 'c'}
- [2, 1]
= Links vom Doppelpunkt der Schlüssel, rechts der Wert.
!! Baue in einer Zeile aus `namen = ["Mia", "Ben"]` ein dict, in dem jeder Name den Wert 0 hat, und gib es aus.
```start
namen = ["Mia", "Ben"]
```
```loesung
namen = ["Mia", "Ben"]
print({n: 0 for n in namen})
```
% code /\{.*\bfor\b.*\}/ | Benutze die Kurzform
## Nach Werten sortieren
Ein dict merkt sich die Reihenfolge, in der du einfügst. Für eine Rangliste sortierst du die Paare mit `key`. `lambda p: p[1]` heißt: Nimm vom Paar den zweiten Teil, also den Wert.
```demo
punkte = {"Ben": 40, "Mia": 95, "Cem": 60}
rang = sorted(punkte.items(), key=lambda p: p[1], reverse=True)
for name, p in rang:
    print(name, p)
print(max(punkte, key=punkte.get))  #» Schlüssel mit dem größten Wert
```
?? Was ist `p[0]` bei einem Paar aus `items()`?
+ Der Schlüssel
- Der Wert
- Die Platznummer
= Jedes Paar besteht aus Schlüssel und Wert.
!! `zeiten = {"Mia": 12.4, "Ben": 11.8, "Cem": 13.0}`. Gib die Namen vom Schnellsten zum Langsamsten aus, einen pro Zeile.
```start
zeiten = {"Mia": 12.4, "Ben": 11.8, "Cem": 13.0}
```
```loesung
zeiten = {"Mia": 12.4, "Ben": 11.8, "Cem": 13.0}
for name in sorted(zeiten, key=zeiten.get):
    print(name)
```
% code /key\s*=/ | Sortiere mit key
### Vokabeltrainer
Ein kleines Wörterbuch, das auch rückwärts funktioniert.
!! Schreibe `uebersetze(wort)`: Sie sucht in `en` die Übersetzung, sucht sonst andersherum und liefert sonst `"?"`. Gib die Ergebnisse für `"dog"`, `"Haus"` und `"xyz"` aus.
```start
en = {"dog": "Hund", "house": "Haus", "tree": "Baum"}
```
```loesung
en = {"dog": "Hund", "house": "Haus", "tree": "Baum"}
de = {v: k for k, v in en.items()}

def uebersetze(wort):
    return en.get(wort) or de.get(wort, "?")

print(uebersetze("dog"))
print(uebersetze("Haus"))
print(uebersetze("xyz"))
```
~ Bau ein zweites dict mit vertauschten Seiten
~ Schau zuerst in `en`, dann im umgedrehten
~ Wenn beides fehlt, `"?"`
* `{v: k for k, v in en.items()}` dreht das dict um.
% test uebersetze("tree") == "Baum" | tree wird Baum
% test uebersetze("Hund") == "dog" | Hund wird dog
% test uebersetze("") == "?" | Unbekanntes wird ?

# Tupel und Mengen
Zwei weitere Sammlungen mit eigenen Stärken.
## Tupel
Ein **Tupel** ist wie eine Liste, aber **unveränderlich**. Geschrieben wird es mit runden Klammern. Man nimmt es für Dinge, die fest zusammengehören: eine Position `(x, y)`, eine Farbe `(255, 0, 0)`.
```demo
position = (4, 7)
print(position[0])
x, y = position  #» Auspacken wie bei Listen
print(x + y)
```
?? Was passiert bei `position[0] = 9`?
+ Ein Fehler, Tupel sind unveränderlich
- Die 4 wird zur 9
- Es entsteht ein neues Tupel
= Genau das ist der Sinn: Niemand ändert es aus Versehen.
!! Lege `farbe = (255, 128, 0)` an, packe es auf `r`, `g`, `b` aus und gib `g` aus.
```loesung
farbe = (255, 128, 0)
r, g, b = farbe
print(g)
```
% code /r\s*,\s*g\s*,\s*b\s*=/ | Packe das Tupel aus
## Tupel mit einem Eintrag
Nicht die Klammern machen das Tupel, sondern das **Komma**. `(5)` ist einfach die Zahl 5, `(5,)` ist ein Tupel mit einem Eintrag. Darum funktioniert auch `return a, b`: Das ist ein Tupel ohne Klammern.
```demo
print(type((5)).__name__)
print(type((5,)).__name__)  #» Das Komma macht es
punkt = 3, 4  #» Auch ein Tupel
print(punkt)
```
?? Was ist `("a")`?
+ Der Text a
- Ein Tupel mit a
- Eine Liste
= Es fehlt das Komma.
!! Lege ein Tupel `t` mit nur dem Eintrag `"solo"` an und gib seine Länge aus.
```loesung
t = ("solo",)
print(len(t))
```
% test t == ("solo",) | t ist ein Tupel mit einem Eintrag
## Tupel als Schlüssel
Listen können keine dict-Schlüssel sein, weil sie sich ändern könnten. Tupel schon. Damit baut man Spielfelder: Der Schlüssel ist die Position.
```demo
feld = {(0, 0): "Start", (2, 1): "Schatz"}
print(feld[(2, 1)])
print(feld.get((5, 5), "leer"))
```
?? Warum geht `{[1, 2]: "x"}` nicht?
+ Listen sind veränderlich und dürfen keine Schlüssel sein
- Weil x kein Text ist
- Schlüssel müssen Texte sein
= Man bekommt einen TypeError: unhashable type.
!! Lege `karte` an mit `"Baum"` bei `(1, 2)` und `"Fels"` bei `(3, 0)`. Gib aus, was bei `(3, 0)` steht.
```loesung
karte = {(1, 2): "Baum", (3, 0): "Fels"}
print(karte[(3, 0)])
```
% test karte[(1, 2)] == "Baum" | Bei (1, 2) steht ein Baum
## Mengen
Ein **set** (Menge) enthält jeden Wert **höchstens einmal** und hat keine Reihenfolge. Es steht in geschweiften Klammern ohne Doppelpunkt. Zum Ausgeben sortiert man es am besten.
```demo
farben = {"rot", "blau", "rot"}  #» Das doppelte rot verschwindet
print(len(farben))
print(sorted(farben))
print("rot" in farben)  #» Geht blitzschnell, auch bei Millionen
```
?? Wie viele Einträge hat `{1, 2, 2, 3, 3, 3}`?
+ 3
- 6
- 1
= Doppelte zählen nicht.
!! `gaeste = ["Mia", "Ben", "Mia", "Cem", "Ben"]`. Gib mit `set` aus, wie viele **verschiedene** Gäste es gibt.
```start
gaeste = ["Mia", "Ben", "Mia", "Cem", "Ben"]
```
```loesung
gaeste = ["Mia", "Ben", "Mia", "Cem", "Ben"]
print(len(set(gaeste)))
```
% code /set\(/ | Benutze set
## Mengen verändern
`.add(x)` fügt hinzu (ist es schon da, passiert nichts). `.discard(x)` entfernt, ohne zu meckern. `.remove(x)` meldet einen Fehler, wenn x fehlt. Die leere Menge ist `set()`, denn `{}` ist ein leeres dict.
```demo
besucht = set()  #» Nicht {}, das wäre ein dict
besucht.add("Rom")
besucht.add("Rom")
print(besucht)
besucht.discard("Paris")  #» Gibt es nicht, kein Problem
print(len(besucht))
```
?? Was ist `{}`?
+ Ein leeres dict
- Eine leere Menge
- Eine leere Liste
= Für die leere Menge schreibt man set().
!! Lauf durch `zahlen = [3, 5, 3, 8, 5]` und merke dir Gesehenes in einer Menge. Gib jede Zahl aus, die zum **zweiten** Mal kommt.
```start
zahlen = [3, 5, 3, 8, 5]
```
```loesung
zahlen = [3, 5, 3, 8, 5]
gesehen = set()
for z in zahlen:
    if z in gesehen:
        print(z)
    gesehen.add(z)
```
% code /\.add\(/ | Benutze add
## Mengen vergleichen
Wie in Mathe: `a & b` ist, was in **beiden** steckt, `a | b` alles zusammen, `a - b` was nur in a ist, `a ^ b` was nur in einer von beiden steckt.
```demo
mia = {"Tennis", "Chor", "Kunst"}
ben = {"Chor", "Kunst", "Judo"}
print(sorted(mia & ben))  #» Gemeinsam
print(sorted(mia - ben))  #» Nur Mia
print(sorted(mia | ben))  #» Alle
```
?? Was ist `{1, 2, 3} - {2}`?
+ {1, 3}
- {2}
- {1, 2, 3}
= Alles aus der ersten, was nicht in der zweiten steckt.
!! `noetig = {"Mehl", "Eier", "Milch"}` und `da = {"Milch", "Salz"}`. Gib sortiert aus, was noch fehlt.
```start
noetig = {"Mehl", "Eier", "Milch"}
da = {"Milch", "Salz"}
```
```loesung
noetig = {"Mehl", "Eier", "Milch"}
da = {"Milch", "Salz"}
print(sorted(noetig - da))
```
% code /noetig\s*-\s*da|\.difference\(/ | Zieh die Mengen voneinander ab
## Teilmenge
`a <= b` fragt: Steckt a **ganz** in b? So prüfst du in einer Zeile, ob alles Nötige vorhanden ist. `a.isdisjoint(b)` ist wahr, wenn sie nichts gemeinsam haben.
```demo
schluessel = {"rot", "blau", "gelb"}
print({"rot", "blau"} <= schluessel)
print({"grün"} <= schluessel)
print({"grün"}.isdisjoint(schluessel))
```
?? Was bedeutet `rechte <= alle_rechte`?
+ Jedes Element von rechte steckt in alle_rechte
- rechte hat weniger Einträge
- Beide sind gleich groß
= Bei Mengen heißt <= Teilmenge, nicht kleiner.
!! `rezept = {"Holz", "Stein"}`, `tasche = {"Holz", "Gold", "Stein"}`. Gib aus, ob du alles für das Rezept hast.
```start
rezept = {"Holz", "Stein"}
tasche = {"Holz", "Gold", "Stein"}
```
```loesung
rezept = {"Holz", "Stein"}
tasche = {"Holz", "Gold", "Stein"}
print(rezept <= tasche)
```
% code /<=|issubset/ | Benutze <= für die Teilmenge
## Welche Sammlung wann?
**Liste:** Reihenfolge zählt, Doppelte erlaubt, wird geändert. **Tupel:** gehört fest zusammen. **Menge:** nur ob etwas dabei ist, keine Doppelten. **dict:** etwas unter einem Namen nachschlagen. Mit der richtigen Wahl wird der Code kürzer.
```demo
warteliste = ["Mia", "Ben"]  #» Reihenfolge wichtig
ort = (48.4, 10.0)  #» Gehört zusammen
gesperrt = {"bot1", "bot2"}  #» Nur: ist er dabei?
telefon = {"Mia": "0171"}  #» Nachschlagen
print(type(gesperrt).__name__, type(telefon).__name__)
```
?? Du willst zu jedem Spieler den Punktestand finden. Was passt?
+ dict
- Menge
- Tupel
= Name ist der Schlüssel, Punkte der Wert.
!! `namen = ["Zoe", "Ali", "Zoe", "Bo"]`. Gib die Namen ohne Doppelte, alphabetisch sortiert, als Liste aus.
```start
namen = ["Zoe", "Ali", "Zoe", "Bo"]
```
```loesung
namen = ["Zoe", "Ali", "Zoe", "Bo"]
print(sorted(set(namen)))
```

# Schleifen genau erklärt
Alles über for, while und ihre Helfer.
## for und range
`range(5)` liefert 0, 1, 2, 3, 4: fünf Zahlen, aber die 5 ist **nicht** dabei. Die Schleife läuft einmal für jede Zahl und legt sie jedes Mal in die Variable. Nach der Schleife behält die Variable den letzten Wert.
```demo
for i in range(4):
    print(i, end=" ")
print()
print("Zuletzt:", i)  #» 3
```
?? Welche Zahl kommt bei `range(10)` zuletzt?
+ 9
- 10
- 11
= Zehn Zahlen, von 0 bis 9.
!! Gib mit einer Schleife `Runde 1` bis `Runde 4` aus.
```loesung
for i in range(4):
    print("Runde", i + 1)
```
% code /\bfor\b/ | Benutze eine Schleife
## range mit Start und Schritt
`range(start, ende, schritt)`: Start zählt mit, Ende nicht. Mit negativem Schritt zählst du rückwärts. Auch da ist das Ende nicht dabei, `range(5, 0, -1)` hört also bei 1 auf.
```demo
print(list(range(2, 6)))
print(list(range(0, 20, 5)))
print(list(range(5, 0, -1)))  #» Rückwärts bis 1
```
?? Was ist `list(range(10, 0, -4))`?
+ [10, 6, 2]
- [10, 6, 2, -2]
- [0, 4, 8]
= Von 10 in Viererschritten hinunter, solange es größer als 0 ist.
!! Gib einen Countdown von 10 bis 0 in Zweierschritten aus, jede Zahl in eine Zeile.
```loesung
for i in range(10, -1, -2):
    print(i)
```
% code /range\(.*-\s*2\s*\)/ | Benutze einen negativen Schritt
## enumerate
Brauchst du Eintrag **und** Nummer, nimm `enumerate`. Mit `start=1` beginnt die Zählung bei 1. Das ist sauberer als `range(len(liste))`.
```demo
for i, name in enumerate(["Mia", "Ben"], start=1):
    print(f"{i}. {name}")
```
?? Was liefert enumerate bei jedem Durchlauf?
+ Ein Paar aus Nummer und Eintrag
- Nur die Nummer
- Die Länge der Liste
= Darum stehen zwei Variablen nach for.
!! `lieder = ["Intro", "Sonne", "Ende"]`. Gib eine nummerierte Liste ab 1 aus, in der Form `1. Intro`.
```start
lieder = ["Intro", "Sonne", "Ende"]
```
```loesung
lieder = ["Intro", "Sonne", "Ende"]
for nr, lied in enumerate(lieder, start=1):
    print(f"{nr}. {lied}")
```
% code /enumerate\(/ | Benutze enumerate
## zip
`zip` läuft durch mehrere Listen **gleichzeitig**, wie ein Reißverschluss. Es hört auf, sobald die kürzeste zu Ende ist. `dict(zip(a, b))` macht aus zwei Listen ein Wörterbuch.
```demo
namen = ["Mia", "Ben", "Cem"]
punkte = [90, 75, 80]
for n, p in zip(namen, punkte):
    print(n, p)
print(dict(zip(namen, punkte)))
```
?? Wie oft läuft `for a, b in zip([1, 2, 3], [4, 5]):`?
+ 2 mal
- 3 mal
- 5 mal
= Die kürzere Liste bestimmt das Ende.
!! `ware = ["Stift", "Heft"]`, `preis = [2, 3]`, `menge = [5, 4]`. Gib mit `zip` für jede Ware Name und Gesamtpreis aus: `Stift 10`.
```start
ware = ["Stift", "Heft"]
preis = [2, 3]
menge = [5, 4]
```
```loesung
ware = ["Stift", "Heft"]
preis = [2, 3]
menge = [5, 4]
for w, p, m in zip(ware, preis, menge):
    print(w, p * m)
```
% code /zip\(/ | Benutze zip
## while
`while` wiederholt, **solange** eine Bedingung stimmt. Du nimmst es, wenn du vorher nicht weißt, wie oft. Im Block muss sich etwas ändern, sonst läuft es ewig.
```demo
geld, jahre = 100, 0
while geld < 200:
    geld *= 1.1  #» 10 Prozent mehr
    jahre += 1
print(jahre, "Jahre")
```
?? Wann nimmst du `for`, wann `while`?
+ for bei bekannter Anzahl, while bis etwas eintritt
- for für Zahlen, while für Texte
- while ist immer besser
= Mit for vergisst man das Weiterzählen nicht.
!! Starte mit `n = 1` und verdopple, bis n größer als 1000 ist. Gib n aus.
```loesung
n = 1
while n <= 1000:
    n *= 2
print(n)
```
% code /\bwhile\b/ | Benutze while
## break
`break` beendet die Schleife **sofort**, der Rest wird übersprungen. Perfekt beim Suchen: Sobald du es hast, kannst du aufhören. In verschachtelten Schleifen beendet es nur die innere.
```demo
for zahl in [3, 8, 12, 5]:
    if zahl > 10:
        print("Gefunden:", zahl)
        break  #» Die 5 wird nicht mehr angeschaut
```
?? Was gibt `for i in range(5): if i == 2: break; print(i)` aus (richtig eingerückt)?
+ 0 und 1
- 0, 1 und 2
- 3 und 4
= Bei 2 ist Schluss, bevor gedruckt wird.
!! Finde die **kleinste** Zahl ab 1, die durch 7 und durch 9 teilbar ist. Benutze `while True` und `break`.
```loesung
n = 1
while True:
    if n % 7 == 0 and n % 9 == 0:
        break
    n += 1
print(n)
```
% code /\bbreak\b/ | Benutze break
## continue
`continue` überspringt nur den **Rest dieses Durchlaufs** und macht mit dem nächsten weiter. So sortierst du Unpassendes am Anfang aus und sparst tiefe Einrückungen.
```demo
for z in [5, -1, 8, -3]:
    if z < 0:
        continue  #» Negative überspringen
    print(z)
```
?? Unterschied zwischen break und continue?
+ break beendet die Schleife, continue nur diesen Durchlauf
- Es gibt keinen
- continue fängt die Schleife von vorne an
= Nach continue kommt einfach der nächste Eintrag.
!! Gib die Zahlen von 1 bis 10 aus, aber überspringe mit `continue` alle Vielfachen von 3. Alles in einer Zeile mit Leerzeichen.
```loesung
for i in range(1, 11):
    if i % 3 == 0:
        continue
    print(i, end=" ")
print()
```
% code /\bcontinue\b/ | Benutze continue
## else bei Schleifen
Eine Besonderheit von Python: Eine Schleife darf ein `else` haben. Es läuft nur, wenn die Schleife **ohne break** zu Ende ging. Gut für „nichts gefunden“.
```demo
for name in ["Mia", "Ben"]:
    if name == "Zoe":
        print("Da ist sie")
        break
else:  #» Gehört zum for, nicht zum if
    print("Nicht gefunden")
```
?? Wann läuft das `else` einer Schleife nicht?
+ Wenn sie mit break beendet wurde
- Wenn die Liste leer ist
- Nie, es läuft immer
= Ohne break läuft es, auch bei einer leeren Liste.
!! Prüfe, ob 97 eine Primzahl ist: Lauf mit `t` von 2 bis 96. Teilt t die 97, gib `Keine Primzahl` aus und brich ab. Sonst (else der Schleife) gib `Primzahl` aus.
```loesung
for t in range(2, 97):
    if 97 % t == 0:
        print("Keine Primzahl")
        break
else:
    print("Primzahl")
```
% code /^else\s*:/m | Benutze else an der Schleife
## Schleifen in Schleifen
Eine Schleife im Block einer anderen läuft bei jedem äußeren Durchlauf **komplett** durch. 3 außen und 4 innen ergibt 12 Durchläufe. So geht man durch Tabellen und Bilder.
```demo
for zeile in range(3):
    for spalte in range(4):
        print(zeile * spalte, end="\t")
    print()  #» Nach jeder Zeile ein Umbruch
```
?? Außen `range(10)`, innen `range(10)`. Wie viele Durchläufe innen?
+ 100
- 20
- 10
= Zehn mal zehn.
!! Gib ein Rechteck aus 3 Zeilen mit je 6 `#` aus. Benutze zwei Schleifen.
```loesung
for y in range(3):
    for x in range(6):
        print("#", end="")
    print()
```
% code /for[\s\S]*\n\s+for/ | Benutze eine Schleife in der Schleife
## Sammeln in Schleifen
Drei Muster, die in fast jedem Programm stecken: **Summe** (Start 0, dazuzählen), **Zähler** (Start 0, plus 1), **Bestes** (Start mit dem ersten Eintrag, bei Besserem ersetzen). Die Startwerte stehen immer **vor** der Schleife.
```demo
werte = [4, 9, 2, 7]
summe, gross, beste = 0, 0, werte[0]
for w in werte:
    summe += w
    if w > 5:
        gross += 1
    if w > beste:
        beste = w
print(summe, gross, beste)
```
?? Warum startet `beste` mit `werte[0]` statt mit 0?
+ Sonst geht es bei nur negativen Zahlen schief
- Weil 0 verboten ist
- Weil es schneller ist
= Bei [-5, -2] würde sonst fälschlich 0 herauskommen.
!! `temps = [-5, -2, -9, -4]`. Finde mit einer Schleife (ohne max) die höchste Temperatur und gib sie aus.
```start
temps = [-5, -2, -9, -4]
```
```loesung
temps = [-5, -2, -9, -4]
beste = temps[0]
for t in temps:
    if t > beste:
        beste = t
print(beste)
```
% nicht /\bmax\(|sort/ | Ohne max und sort
## Nicht beim Laufen löschen
Löschst du Einträge aus einer Liste, durch die du gerade läufst, rutschen die anderen nach, und einer wird übersprungen. Besser: Bau eine neue Liste mit allem, was bleiben soll.
```demo
a = [1, 2, 2, 3]
for x in a:
    if x == 2:
        a.remove(x)  #» Falle: die zweite 2 wird übersprungen
print(a)
b = [x for x in [1, 2, 2, 3] if x != 2]  #» So klappt es
print(b)
```
?? Wie entfernst du sicher alle Nullen aus `a`?
+ `a = [x for x in a if x != 0]`
- In der Schleife `a.remove(0)`
- `del a[0]`
= Neue Liste bauen statt beim Laufen löschen.
!! `gegner = [30, 0, 0, 12, 0]` sind Lebenspunkte. Behalte nur die lebenden (größer als 0) und gib die Liste aus.
```start
gegner = [30, 0, 0, 12, 0]
```
```loesung
gegner = [30, 0, 0, 12, 0]
gegner = [g for g in gegner if g > 0]
print(gegner)
```
### Primzahlen bis 50
Eine Primzahl ist nur durch 1 und sich selbst teilbar.
!! Gib alle Primzahlen von 2 bis 50 in einer Zeile aus, getrennt durch Leerzeichen.
```loesung
prim = []
for n in range(2, 51):
    for t in range(2, n):
        if n % t == 0:
            break
    else:
        prim.append(n)
print(*prim)
```
~ Lauf außen durch alle Zahlen von 2 bis 50
~ Teste innen alle möglichen Teiler
~ Hat keiner geteilt, ist es eine Primzahl
~ Sammle sie in einer Liste und gib sie aus
* `print(*liste)` gibt die Einträge mit Leerzeichen aus.
% code /for[\s\S]*(for|while|all\()/ | Prüfe die Teiler mit Code

# Funktionen genau erklärt
Eigene Befehle bauen, vom ersten `def` bis zu Funktionen, die Funktionen bekommen.
## def und Aufruf
Mit `def` gibst du einem Stück Code einen Namen. Beim Definieren passiert noch **nichts**. Erst der Aufruf mit Klammern führt es aus, so oft du willst. Die Definition muss über dem Aufruf stehen.
```demo
def gruss():
    print("Hallo!")  #» Läuft erst beim Aufruf

gruss()
gruss()
```
?? Was passiert, wenn du `gruss` ohne Klammern schreibst?
+ Nichts wird ausgeführt, du nennst nur die Funktion
- Sie wird ausgeführt
- Sie wird gelöscht
= Die Klammern sind der Startknopf.
!! Schreibe `linie()`, die 10 Minuszeichen ausgibt. Rufe sie auf, gib dann `Menü` aus und rufe sie noch einmal auf.
```loesung
def linie():
    print("-" * 10)

linie()
print("Menü")
linie()
```
% code /def linie\(\)/ | Schreibe die Funktion linie
## Parameter
In den Klammern stehen **Parameter**: Platzhalter, die beim Aufruf einen Wert bekommen. So macht dieselbe Funktion jedes Mal etwas anderes. Die Werte beim Aufruf heißen **Argumente**.
```demo
def begruesse(name, uhrzeit):
    print(f"Guten {uhrzeit}, {name}!")

begruesse("Mia", "Morgen")
begruesse("Ben", "Abend")
```
?? Was ist hier der Parameter: `def f(x):` und `f(5)`?
+ x
- 5
- f
= x ist der Platzhalter, 5 das Argument.
!! Schreibe `kasten(text, breite)`, die den Text mit `center(breite, "*")` ausgibt. Rufe sie mit `"Hi"` und 10 auf.
```loesung
def kasten(text, breite):
    print(text.center(breite, "*"))

kasten("Hi", 10)
```
% code /def kasten\(\s*\w+\s*,\s*\w+\s*\)/ | kasten hat zwei Parameter
## return
`return` gibt ein Ergebnis zurück und **beendet** die Funktion sofort. Der Unterschied zu `print`: Mit einem zurückgegebenen Wert kannst du weiterrechnen, eine Ausgabe siehst du nur.
```demo
def flaeche(b, h):
    return b * h

wohnzimmer = flaeche(5, 4)  #» Ergebnis merken
print(wohnzimmer + flaeche(3, 3))  #» Und weiterrechnen
```
?? Eine Funktion ohne return liefert ...
+ None
- 0
- einen Fehler
= Darum gibt print(gruss()) auch noch None aus.
!! Schreibe `brutto(netto)`, die 19 Prozent aufschlägt und auf 2 Stellen gerundet zurückgibt. Gib `brutto(50)` aus.
```loesung
def brutto(netto):
    return round(netto * 1.19, 2)

print(brutto(50))
```
% test brutto(100) == 119 | brutto(100) ist 119
## Früh raus
Weil return sofort beendet, kannst du Sonderfälle ganz oben abhandeln. Danach steht der normale Weg ohne tiefe Einrückung. Das nennt man **Wächter**.
```demo
def teile(a, b):
    if b == 0:
        return "geht nicht"  #» Hier ist Schluss
    return a / b  #» Kein else nötig

print(teile(8, 2))
print(teile(1, 0))
```
?? Warum braucht es hier kein `else`?
+ Nach dem ersten return läuft der Rest nicht mehr
- Python fügt es automatisch ein
- Weil b eine Zahl ist
= return verlässt die Funktion.
!! Schreibe `eintritt(alter)`: unter 6 Jahren 0, unter 18 Jahren 5, sonst 9. Benutze frühe returns. Gib `eintritt(4)`, `eintritt(12)` und `eintritt(40)` aus.
```loesung
def eintritt(alter):
    if alter < 6:
        return 0
    if alter < 18:
        return 5
    return 9

print(eintritt(4))
print(eintritt(12))
print(eintritt(40))
```
% test eintritt(6) == 5 and eintritt(18) == 9 | Die Grenzen stimmen
## Vorgabewerte
Mit `=` gibst du einem Parameter eine **Vorgabe**. Wer nichts angibt, bekommt sie. Parameter mit Vorgabe stehen immer hinten. Beim Aufruf darfst du Namen benutzen und so die Reihenfolge ändern.
```demo
def pizza(sorte, groesse=30, scharf=False):
    print(sorte, groesse, scharf)

pizza("Salami")
pizza("Diavolo", scharf=True)  #» groesse bleibt 30
```
?? Welche Definition ist falsch?
+ `def f(a=1, b):`
- `def f(a, b=1):`
- `def f(a=1, b=2):`
= Nach einem Parameter mit Vorgabe darf keiner ohne kommen.
!! Schreibe `hoch(basis, exponent=2)`. Gib `hoch(5)` und `hoch(2, exponent=8)` aus.
```loesung
def hoch(basis, exponent=2):
    return basis ** exponent

print(hoch(5))
print(hoch(2, exponent=8))
```
% test hoch(3) == 9 and hoch(3, 3) == 27 | hoch rechnet richtig
## Die Falle mit der Vorgabe-Liste
Eine Liste als Vorgabe entsteht nur **einmal**, beim Definieren. Alle Aufrufe teilen sie sich, und sie wächst heimlich weiter. Profis nehmen `None` und legen die Liste in der Funktion an.
```demo
def falsch(x, liste=[]):
    liste.append(x)
    return liste

falsch(1)
print(falsch(2))  #» [1, 2]: die alte Liste ist noch da

def richtig(x, liste=None):
    if liste is None:
        liste = []
    liste.append(x)
    return liste

richtig(1)
print(richtig(2))
```
?? Warum ist `None` als Vorgabe sicher?
+ Bei jedem Aufruf entsteht eine neue Liste
- None ist eine leere Liste
- None ist schneller
= Die Liste wird dann in der Funktion angelegt.
!! Repariere `sammle`, sodass jeder Aufruf mit einer frischen Liste beginnt.
```start
def sammle(name, team=[]):
    team.append(name)
    return team

print(sammle("Mia"))
print(sammle("Ben"))
```
```loesung
def sammle(name, team=None):
    if team is None:
        team = []
    team.append(name)
    return team

print(sammle("Mia"))
print(sammle("Ben"))
```
## Beliebig viele Argumente: *args
Ein Stern vor dem Parameter sammelt alle Argumente in einem **Tupel**. So funktioniert auch `print`. Der Name `args` ist nur Gewohnheit.
```demo
def summe(*zahlen):
    print(zahlen)  #» Ein Tupel
    return sum(zahlen)

print(summe(1, 2, 3))
print(summe())  #» Auch null Argumente gehen
```
?? Welchen Typ hat `args` in `def f(*args):`?
+ tuple
- list
- dict
= Alle Argumente landen in einem Tupel.
!! Schreibe `schnitt(*noten)`, die den Durchschnitt liefert. Gib `schnitt(1, 2, 3)` und `schnitt(4, 5)` aus.
```loesung
def schnitt(*noten):
    return sum(noten) / len(noten)

print(schnitt(1, 2, 3))
print(schnitt(4, 5))
```
% code /def schnitt\(\*/ | Benutze *
% test schnitt(10) == 10 | Ein einzelner Wert geht auch
## Benannte Argumente: **kwargs
Zwei Sterne sammeln alle **benannten** Argumente in einem dict. Umgekehrt packt `**dict` beim Aufruf ein Wörterbuch in benannte Argumente aus.
```demo
def profil(name, **mehr):
    print(name, mehr)

profil("Mia", alter=12, stadt="Ulm")
daten = {"alter": 9}
profil("Ben", **daten)  #» Wie profil("Ben", alter=9)
```
?? Was ist `mehr` im Beispiel?
+ Ein dict mit alter und stadt
- Ein Text
- Eine Liste der Namen
= Name wird zum Schlüssel, Wert zum Wert.
!! Schreibe `zeige(**werte)`, die für jedes Paar eine Zeile `name = wert` ausgibt. Rufe sie mit `x=3, y=8` auf.
```loesung
def zeige(**werte):
    for name, wert in werte.items():
        print(name, "=", wert)

zeige(x=3, y=8)
```
% code /def zeige\(\*\*/ | Benutze **
## Mehrere Ergebnisse
`return a, b` liefert ein Tupel, das du beim Aufruf direkt auspacken kannst. So gibt eine Funktion mehrere Werte zurück.
```demo
def grenzen(liste):
    return min(liste), max(liste)

kleinster, groesster = grenzen([4, 9, 1])
print(kleinster, groesster)
```
?? Was liefert `def f(): return 1, 2` beim Aufruf?
+ (1, 2)
- 1
- 3
= Ein Tupel mit beiden Werten.
!! Schreibe `zerlege(cent)`, die Euro und Cent getrennt liefert. Für 1234 soll `12 Euro 34 Cent` ausgegeben werden.
```loesung
def zerlege(cent):
    return cent // 100, cent % 100

euro, cent = zerlege(1234)
print(euro, "Euro", cent, "Cent")
```
% test zerlege(250) == (2, 50) | zerlege(250) ist (2, 50)
## Lokal und global
Variablen, die in einer Funktion entstehen, gibt es nur dort: Sie sind **lokal**. Globale Variablen kannst du lesen, aber wenn du ihnen etwas zuweist, entsteht eine neue lokale. Mit `global` änderst du die äußere, doch besser ist return.
```demo
punkte = 10

def versuch():
    punkte = 99  #» Eine neue, lokale Variable
    print("innen", punkte)

versuch()
print("außen", punkte)  #» Immer noch 10
```
?? Was ist meist besser als `global`?
+ Werte hineingeben und mit return zurückgeben
- Alles in eine Funktion schreiben
- Variablen gleich nennen
= So sieht man, was hineingeht und was herauskommt.
!! Ändere den Code so, dass `plus_zehn` ohne `global` funktioniert: Punkte hineingeben, neuen Wert zurückgeben. Am Ende soll `15` ausgegeben werden.
```start
punkte = 5

def plus_zehn():
    punkte = punkte + 10

plus_zehn()
print(punkte)
```
```loesung
punkte = 5

def plus_zehn(p):
    return p + 10

punkte = plus_zehn(punkte)
print(punkte)
```
% nicht /\bglobal\b/ | Ohne global
% test plus_zehn(1) == 11 | plus_zehn(1) ist 11
## lambda: Funktion ohne Namen
`lambda x: x * 2` ist eine Mini-Funktion mit **einem** Ausdruck, das return ist eingebaut. Man benutzt sie dort, wo man kurz eine Funktion übergeben muss, vor allem bei `key`.
```demo
doppelt = lambda x: x * 2
print(doppelt(4))
leute = [("Mia", 12), ("Ben", 9)]
print(sorted(leute, key=lambda p: p[1]))  #» Nach dem Alter
```
?? Was ist `(lambda a, b: a + b)(2, 3)`?
+ 5
- 23
- Eine Funktion
= Sie wird sofort mit 2 und 3 aufgerufen.
!! `worte = ["Tee", "Banane", "Ei"]`. Sortiere mit einem `lambda` nach dem **letzten** Buchstaben und gib die Liste aus.
```start
worte = ["Tee", "Banane", "Ei"]
```
```loesung
worte = ["Tee", "Banane", "Ei"]
print(sorted(worte, key=lambda w: w[-1]))
```
% code /lambda/ | Benutze lambda
## map und filter
`map(f, liste)` wendet eine Funktion auf jeden Eintrag an, `filter(f, liste)` behält nur die, für die sie wahr ist. Beide rechnen erst, wenn man die Werte braucht, darum das `list()` außen herum.
```demo
print(list(map(int, ["3", "4", "5"])))  #» Alle zu Zahlen
print(list(filter(lambda x: x > 3, [1, 5, 2, 8])))
```
?? Was macht `map(str, [1, 2])`?
+ Es wandelt jeden Eintrag in Text um
- Es zeichnet eine Karte
- Es zählt die Einträge
= Die Funktion str wird auf jeden angewendet.
!! `eingabe = "4 8 15"`. Mach daraus mit `split` und `map` Zahlen und gib ihre Summe aus.
```start
eingabe = "4 8 15"
```
```loesung
eingabe = "4 8 15"
print(sum(map(int, eingabe.split())))
```
% code /map\(\s*int/ | Benutze map mit int
## Funktionen als Werte
Eine Funktion ist auch nur ein Wert. Du kannst sie in eine Variable legen, in ein dict packen oder an eine andere Funktion übergeben. Damit ersetzt man lange elif-Ketten.
```demo
def plus(a, b): return a + b
def mal(a, b): return a * b

rechner = {"+": plus, "*": mal}  #» Ohne Klammern!
print(rechner["*"](6, 7))
```
?? Warum steht im dict `plus` und nicht `plus()`?
+ Es soll die Funktion selbst gespeichert werden
- Weil plus keine Parameter hat
- Das ist egal
= Mit Klammern würde sie sofort laufen.
!! Schreibe `zweimal(f, x)`, die f auf x anwendet und auf das Ergebnis noch einmal. Mit `def plus3(n)` gib `zweimal(plus3, 10)` aus.
```loesung
def zweimal(f, x):
    return f(f(x))

def plus3(n):
    return n + 3

print(zweimal(plus3, 10))
```
% test zweimal(lambda x: x * 2, 3) == 12 | zweimal funktioniert mit jeder Funktion
## Rekursion
Eine Funktion darf sich **selbst** aufrufen. Sie braucht zwei Teile: einen einfachen Fall, bei dem Schluss ist, und einen Schritt, der die Aufgabe kleiner macht. Fehlt der Schluss, kommt ein `RecursionError`.
```demo
def fakultaet(n):
    if n <= 1:  #» Schluss
        return 1
    return n * fakultaet(n - 1)  #» Kleinere Aufgabe

print(fakultaet(5))  #» 5 * 4 * 3 * 2 * 1
```
?? Was passiert ohne den einfachen Fall?
+ Sie ruft sich endlos auf, bis Python abbricht
- Sie liefert 0
- Sie läuft nur einmal
= Python erlaubt etwa 1000 Aufrufe ineinander.
!! Schreibe rekursiv `summe_bis(n)`, also n + (n-1) + ... + 1. Gib `summe_bis(100)` aus.
```loesung
def summe_bis(n):
    if n == 0:
        return 0
    return n + summe_bis(n - 1)

print(summe_bis(100))
```
% test summe_bis(4) == 10 | summe_bis(4) ist 10
% code /return[^\n]*summe_bis\(/ | Rufe die Funktion in sich selbst auf
## Beschreiben mit Docstring und Typen
Direkt unter `def` steht oft ein Text in `"""`, der **Docstring**. Er erklärt die Funktion, und `help()` zeigt ihn an. **Typhinweise** wie `(a: int) -> str` sagen, was hineingeht und herauskommt. Python prüft sie nicht, aber Menschen und Editoren lesen sie.
```demo
def rabatt(preis: float, prozent: int = 10) -> float:
    """Zieht einen Rabatt in Prozent vom Preis ab."""
    return preis * (100 - prozent) / 100

print(rabatt(80))
print(rabatt.__doc__)  #» Der Docstring
```
?? Was passiert bei `rabatt("viel")` trotz `preis: float`?
+ Python startet die Funktion, der Fehler kommt erst beim Rechnen
- Python verhindert den Aufruf
- Python wandelt den Text um
= Typhinweise sind Hinweise, keine Kontrolle.
!! Schreibe `quadrat(x: int) -> int` mit dem Docstring `Rechnet x mal x.` und gib `quadrat(9)` und den Docstring aus.
```loesung
def quadrat(x: int) -> int:
    """Rechnet x mal x."""
    return x * x

print(quadrat(9))
print(quadrat.__doc__)
```
% code /->\s*int/ | Schreibe den Typhinweis dazu
### Taschenrechner
Bau einen Rechner, der Text wie `"12 * 3"` versteht.
!! Schreibe `rechne(text)`. Sie zerlegt den Text am Leerzeichen, rechnet mit `+`, `-`, `*` oder `/` und liefert das Ergebnis. Teilen durch 0 liefert `"Fehler"`. Gib `rechne("12 * 3")`, `rechne("9 / 2")` und `rechne("5 / 0")` aus.
```loesung
def rechne(text):
    a, zeichen, b = text.split()
    a, b = float(a), float(b)
    if zeichen == "+":
        return a + b
    if zeichen == "-":
        return a - b
    if zeichen == "*":
        return a * b
    if b == 0:
        return "Fehler"
    return a / b

print(rechne("12 * 3"))
print(rechne("9 / 2"))
print(rechne("5 / 0"))
```
~ Zerlege den Text in drei Teile
~ Wandle die beiden Zahlen mit `float` um
~ Prüfe das Zeichen und rechne
~ Fang das Teilen durch 0 ab
* `a, zeichen, b = text.split()`
% test rechne("1 + 2") == 3 and rechne("1 - 2") == -1 | Plus und minus stimmen
% nicht /\beval\b/ | Ohne eval
