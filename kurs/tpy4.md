# Module
Fertige Werkzeugkästen, die bei Python schon dabei sind.
## import
Ein **Modul** ist eine Datei voller fertiger Funktionen. Mit `import` holst du sie. Danach schreibst du Modulname, Punkt, Funktion. Mit `from modul import name` sparst du dir den Vornamen, mit `as` gibst du einen Spitznamen.
```demo
import math
from random import randint
import statistics as st

print(math.sqrt(49))
print(st.mean([2, 4, 9]))
print(1 <= randint(1, 6) <= 6)  #» Ein Würfelwurf liegt immer dazwischen
```
?? Wie rufst du `sqrt` nach `import math` auf?
+ `math.sqrt(9)`
- `sqrt(9)`
- `sqrt.math(9)`
= Erst mit from math import sqrt ginge es ohne math davor.
!! Hol dir **nur** `sqrt` aus `math` und gib die Wurzel aus 144 aus.
```loesung
from math import sqrt
print(sqrt(144))
```
% code /from\s+math\s+import/ | Benutze from ... import
## math: Runden und Wurzeln
`math.floor` rundet immer **ab**, `math.ceil` immer **auf**. `math.sqrt` ist die Wurzel, `math.pi` die Kreiszahl. Aufrunden braucht man oft: 25 Kinder, 8 pro Auto, macht 4 Autos.
```demo
import math
print(math.floor(3.9), math.ceil(3.1))
print(math.ceil(25 / 8))  #» 4 Autos
print(round(math.pi, 4))
```
?? Was ist `math.ceil(5.01)`?
+ 6
- 5
- 5.1
= ceil geht immer zur nächsten ganzen Zahl nach oben.
!! In eine Kiste passen 12 Flaschen. Gib aus, wie viele Kisten man für 100 Flaschen braucht.
```loesung
import math
print(math.ceil(100 / 12))
```
% code /math\.ceil\(|ceil\(/ | Benutze ceil
## math: Teiler und mehr
`math.gcd(a, b)` ist der größte gemeinsame Teiler, `math.lcm` das kleinste gemeinsame Vielfache. `math.factorial(5)` ist 5 mal 4 mal 3 mal 2 mal 1. `math.hypot(a, b)` rechnet den Abstand nach Pythagoras.
```demo
import math
print(math.gcd(24, 36))
print(math.lcm(4, 6))
print(math.factorial(5))
print(math.hypot(3, 4))  #» Lange Seite im Dreieck
```
?? Zwei Lichter blinken alle 4 und alle 6 Sekunden. Wann blinken sie wieder gemeinsam?
+ Nach `math.lcm(4, 6)` Sekunden
- Nach `math.gcd(4, 6)` Sekunden
- Nach 24 Sekunden zum ersten Mal
= Das kleinste gemeinsame Vielfache ist 12.
!! Ein Spieler steht bei (2, 3), ein Gegner bei (10, 9). Gib den Abstand mit `hypot` aus.
```loesung
import math
print(math.hypot(10 - 2, 9 - 3))
```
% code /hypot\(/ | Benutze hypot
## math: Winkel
`math.sin` und `math.cos` rechnen nicht in Grad, sondern in **Radiant**: 180 Grad sind Pi. `math.radians(grad)` wandelt um. Mit cos und sin findest du Punkte auf einem Kreis, zum Beispiel für kreisende Planeten.
```demo
import math
print(round(math.sin(math.radians(90)), 3))
for grad in (0, 90, 180):
    w = math.radians(grad)
    print(grad, round(math.cos(w) * 10), round(math.sin(w) * 10))  #» x und y auf einem Kreis
```
?? Warum ist `math.sin(90)` nicht 1?
+ Die 90 wird als Radiant verstanden, nicht als Grad
- sin ist bei 90 immer 0
- math.sin ist ungenau
= Erst mit math.radians(90) stimmt es.
!! Gib den Kosinus von 60 Grad aus, auf 2 Stellen gerundet.
```loesung
import math
print(round(math.cos(math.radians(60)), 2))
```
% code /radians\(|pi/ | Rechne in Radiant um
## random: Zufall
`randint(a, b)` liefert eine ganze Zahl, **beide** Grenzen zählen mit. `random()` liefert eine Kommazahl von 0 bis unter 1. Mit `seed(zahl)` kommt jedes Mal derselbe „Zufall“, das ist gut zum Testen.
```demo
import random
random.seed(1)  #» Immer dieselbe Folge
print([random.randint(1, 6) for _ in range(5)])
print(0 <= random.random() < 1)
```
?? Welche Werte kann `randint(1, 3)` liefern?
+ 1, 2 oder 3
- 1 oder 2
- 0 bis 3
= Anders als bei range zählt das Ende mit.
!! Setze `random.seed(7)` und gib die **Summe** von 10 Würfelwürfen (1 bis 6) mit `randint` aus.
```loesung
import random
random.seed(7)
print(sum(random.randint(1, 6) for _ in range(10)))
```
% code /seed\(\s*7\s*\)/ | Benutze seed(7)
% code /randint\(\s*1\s*,\s*6\s*\)/ | Würfle mit randint(1, 6)
## random: auswählen und mischen
`choice(liste)` zieht einen Eintrag, `sample(liste, n)` zieht n **verschiedene**, `shuffle(liste)` mischt die Liste selbst. `choices` mit `weights` macht manche Einträge wahrscheinlicher, so funktionieren seltene Gegenstände in Spielen.
```demo
import random
random.seed(3)
karten = ["Ass", "König", "Dame", "Bube"]
print(random.choice(karten) in karten)
random.shuffle(karten)
print(len(random.sample(karten, 2)))
beute = random.choices(["Holz", "Gold"], weights=[95, 5], k=100)  #» Gold ist selten
print(beute.count("Holz") > beute.count("Gold"))
```
?? Was liefert `shuffle(karten)` zurück?
+ None, es mischt die Liste selbst
- Eine gemischte Kopie
- Die oberste Karte
= Wie bei sort wird die Liste direkt verändert.
!! Zieh mit `random.sample` 6 verschiedene Zahlen aus `range(1, 50)` und gib aus, wie viele **verschiedene** es sind (mit `set`).
```loesung
import random
zahlen = random.sample(range(1, 50), 6)
print(len(set(zahlen)))
```
% code /sample\(/ | Benutze sample
## datetime: Datum
`date(jahr, monat, tag)` ist ein Datum. Zieht man zwei voneinander ab, bekommt man einen Abstand, dessen `.days` die Tage sind. `date.today()` liefert den heutigen Tag. `weekday()` ist 0 für Montag bis 6 für Sonntag.
```demo
from datetime import date
start = date(2026, 1, 1)
ende = date(2026, 12, 24)
print((ende - start).days)  #» Tage dazwischen
print(ende.weekday())  #» 3 ist Donnerstag
print(ende.strftime("%d.%m.%Y"))  #» Deutsche Schreibweise
```
?? Was liefert `datum1 - datum2`?
+ Einen Zeitabstand, zum Beispiel mit .days
- Ein neues Datum
- Eine Uhrzeit
= Der Abstand heißt timedelta.
!! Gib aus, wie viele Tage zwischen dem 15.3.2026 und dem 1.9.2026 liegen.
```loesung
from datetime import date
print((date(2026, 9, 1) - date(2026, 3, 15)).days)
```
% code /\.days/ | Rechne mit datetime
## datetime: rechnen mit timedelta
Mit `timedelta(days=..., hours=..., minutes=...)` verschiebst du Zeitpunkte. Python kennt die Länge der Monate und die Schaltjahre, das willst du nicht selbst rechnen.
```demo
from datetime import datetime, timedelta
abfahrt = datetime(2026, 2, 28, 23, 30)
ankunft = abfahrt + timedelta(hours=2, minutes=15)
print(ankunft)  #» Schon der 1. März
print(ankunft.strftime("%H:%M"))
```
?? Was bedeutet `%H:%M`?
+ Stunde und Minute
- Halb und Mittag
- Monat und Tag
= Großes M ist Minute, kleines m ist Monat.
!! Ein Paket wurde am 30.12.2026 verschickt und braucht 5 Tage. Gib die Ankunft als `TT.MM.JJJJ` aus.
```loesung
from datetime import date, timedelta
an = date(2026, 12, 30) + timedelta(days=5)
print(an.strftime("%d.%m.%Y"))
```
% code /timedelta\(/ | Benutze timedelta
## time: Zeit messen
`time.time()` ist die Zahl der Sekunden seit dem 1.1.1970. Interessanter ist `time.perf_counter()`: Vorher und nachher messen, abziehen, fertig ist die Stoppuhr. `time.sleep(s)` wartet.
```demo
import time
start = time.perf_counter()
summe = sum(range(200_000))
dauer = time.perf_counter() - start
print(summe)
print(dauer < 5)  #» Viel schneller als 5 Sekunden
```
?? Wie misst du die Dauer eines Stücks Code?
+ Zeit vorher und nachher holen und abziehen
- Mit time.sleep
- Mit einer Schleife mitzählen
= Der Unterschied ist die Dauer.
!! Miss, wie lange `time.sleep(0.2)` dauert, und gib aus, ob es mindestens 0.19 Sekunden waren.
```loesung
import time
start = time.perf_counter()
time.sleep(0.2)
print(time.perf_counter() - start >= 0.19)
```
% code /perf_counter|time\.time/ | Miss die Zeit
## Counter: fertig gezählt
`Counter` aus `collections` zählt für dich. Du gibst eine Liste oder einen Text hinein und bekommst ein dict mit Anzahlen. `most_common(n)` liefert die häufigsten.
```demo
from collections import Counter
z = Counter("mississippi")
print(z["s"])
print(z.most_common(2))
print(z["x"])  #» 0 statt Fehler
```
?? Was liefert `Counter([1, 1, 2])[1]`?
+ 2
- 1
- [1, 1]
= Die 1 kommt zweimal vor.
!! `satz = "der hund und die katze und der vogel"`. Gib die 2 häufigsten Wörter mit Anzahl aus.
```start
satz = "der hund und die katze und der vogel"
```
```loesung
from collections import Counter
satz = "der hund und die katze und der vogel"
print(Counter(satz.split()).most_common(2))
```
% code /Counter\(/ | Benutze Counter
## defaultdict und deque
`defaultdict(list)` ist ein dict, das fehlende Schlüssel selbst anlegt, ideal zum Gruppieren. `deque` ist eine Liste, die an **beiden** Enden schnell ist, ideal für Warteschlangen.
```demo
from collections import defaultdict, deque
gruppen = defaultdict(list)
for wort in ["Apfel", "Ananas", "Birne"]:
    gruppen[wort[0]].append(wort)  #» Kein Prüfen nötig
print(dict(gruppen))
schlange = deque(["Mia", "Ben"])
schlange.append("Cem")
print(schlange.popleft())  #» Wer zuerst kommt
```
?? Wofür ist `deque` besser als eine Liste?
+ Um vorne schnell etwas herauszunehmen
- Um Zahlen zu sortieren
- Um Doppelte zu vermeiden
= Bei einer Liste müssten alle nachrutschen.
!! Gruppiere `zahlen = [3, 8, 5, 12, 7]` mit `defaultdict` nach `"gerade"` und `"ungerade"`. Gib erst die geraden, dann die ungeraden aus.
```start
zahlen = [3, 8, 5, 12, 7]
```
```loesung
from collections import defaultdict
zahlen = [3, 8, 5, 12, 7]
g = defaultdict(list)
for z in zahlen:
    g["gerade" if z % 2 == 0 else "ungerade"].append(z)
print(g["gerade"])
print(g["ungerade"])
```
% code /defaultdict\(/ | Benutze defaultdict
## itertools: Kombinationen
`product` liefert alle Kombinationen aus mehreren Listen, `combinations(liste, 2)` alle Paare ohne Reihenfolge, `permutations` alle Reihenfolgen. Damit löst man Rätsel durch Ausprobieren.
```demo
from itertools import combinations, permutations, product
print(list(combinations("ABC", 2)))
print(len(list(permutations("ABCD"))))  #» 24 Reihenfolgen
print(len(list(product(range(10), repeat=3))))  #» Alle dreistelligen Codes
```
?? Vier Teams, jedes spielt gegen jedes einmal. Was passt?
+ `combinations(teams, 2)`
- `permutations(teams, 2)`
- `product(teams, teams)`
= A gegen B ist dasselbe Spiel wie B gegen A.
!! `teams = ["Rot", "Blau", "Gelb"]`. Gib alle Spiele aus, jeweils `Rot gegen Blau`.
```start
teams = ["Rot", "Blau", "Gelb"]
```
```loesung
from itertools import combinations
teams = ["Rot", "Blau", "Gelb"]
for a, b in combinations(teams, 2):
    print(a, "gegen", b)
```
% code /combinations\(/ | Benutze combinations
## json: Daten als Text
**JSON** ist das Format, in dem Programme Daten austauschen. `json.dumps` macht aus einem dict einen Text, `json.loads` macht aus dem Text wieder ein dict. `indent=2` macht es schön lesbar.
```demo
import json
spiel = {"name": "Mia", "level": 7, "tot": False}
text = json.dumps(spiel)
print(text)  #» False heißt in JSON false
zurueck = json.loads(text)
print(zurueck["level"] + 1)
```
?? Was macht `json.loads`?
+ Es liest einen JSON-Text und baut Python-Daten daraus
- Es lädt eine Webseite
- Es speichert eine Datei
= Das s steht für string, also Text.
!! `text = '{"stadt": "Ulm", "grad": 21}'`. Lies den Text ein und gib `Ulm: 21` aus.
```start
text = '{"stadt": "Ulm", "grad": 21}'
```
```loesung
import json
text = '{"stadt": "Ulm", "grad": 21}'
d = json.loads(text)
print(f"{d['stadt']}: {d['grad']}")
```
% code /json\.loads\(|loads\(/ | Benutze json.loads
## re: Muster im Text suchen
Mit **regulären Ausdrücken** beschreibst du, wie ein Text aussieht. `\d` ist eine Ziffer, `+` heißt „eins oder mehr“, `[a-z]` ein Buchstabe. `re.findall` liefert alle Treffer, `re.fullmatch` prüft, ob der ganze Text passt.
```demo
import re
text = "Raum 12, Platz 7, Reihe 104"
print(re.findall(r"\d+", text))  #» Alle Zahlen
print(bool(re.fullmatch(r"\d{5}", "89073")))  #» Genau 5 Ziffern
print(re.sub(r"\d", "#", "PIN 4711"))
```
?? Was findet `[A-Z]\d`?
+ Einen Großbuchstaben mit einer Ziffer dahinter
- Alle Buchstaben und Ziffern
- Den Text A-Z
= Zum Beispiel B7 in „Feld B7“.
!! `text = "Kontakt: mia@web.de oder ben@post.com"`. Finde mit `re.findall` beide Adressen und gib die Liste aus.
```start
text = "Kontakt: mia@web.de oder ben@post.com"
```
```loesung
import re
text = "Kontakt: mia@web.de oder ben@post.com"
print(re.findall(r"\w+@\w+\.\w+", text))
```
% code /findall\(/ | Benutze findall
### Lottomaschine
Ziehe Zahlen, zähle und werte aus.
!! Setze `random.seed(42)`. Zieh 1000-mal eine Zahl von 1 bis 6 mit `randint` und zähle mit `Counter`. Gib für jede Augenzahl von 1 bis 6 eine Zeile `1: 170` aus (mit deinen Zahlen), danach die Summe aller Anzahlen.
```loesung
import random
from collections import Counter
random.seed(42)
z = Counter(random.randint(1, 6) for _ in range(1000))
for augen in range(1, 7):
    print(f"{augen}: {z[augen]}")
print(sum(z.values()))
```
~ `seed(42)` vor dem ersten Wurf
~ 1000 Würfe in einen `Counter`
~ Mit einer Schleife von 1 bis 6 ausgeben
~ Summe der Werte ausgeben
* Die Anzahl für eine Augenzahl steht in `z[augen]`.
% code /Counter\(/ | Zähle mit Counter

# Fehler verstehen
Fehler lesen, abfangen, selbst melden und finden.
## Eine Fehlermeldung lesen
Lies von **unten nach oben**: Die letzte Zeile nennt die Fehlerart und den Grund, darüber steht die Zeile im Code. Mit `try` und `except ... as e` kannst du dir die Meldung ansehen, ohne dass das Programm abbricht.
```demo
try:
    print(10 / 0)
except Exception as e:
    print(type(e).__name__)  #» Die Fehlerart
    print(e)  #» Der Grund, auf Englisch
```
?? Wo steht das Wichtigste in einer Fehlermeldung?
+ In der letzten Zeile
- In der ersten Zeile
- In der Mitte
= Dort stehen Fehlerart und Grund.
!! Fang den Fehler ab, der bei `int("zwölf")` entsteht, und gib den Namen der Fehlerart aus.
```loesung
try:
    int("zwölf")
except Exception as e:
    print(type(e).__name__)
```
% code /\btry\b/ | Benutze try und except
## Die häufigsten Fehlerarten
`NameError`: Name unbekannt, oft vertippt. `TypeError`: falscher Typ, etwa Text plus Zahl. `ValueError`: richtiger Typ, falscher Inhalt. `IndexError`: Stelle gibt es nicht. `KeyError`: Schlüssel fehlt. `AttributeError`: diese Methode gibt es hier nicht.
```demo
def welcher(f):
    try:
        f()
    except Exception as e:
        print(type(e).__name__)

welcher(lambda: "a" + 1)
welcher(lambda: [1, 2][5])
welcher(lambda: {"a": 1}["b"])
welcher(lambda: (5).upper())
```
?? `punkt = 3`, danach `print(punkte)`. Welcher Fehler?
+ NameError
- ValueError
- KeyError
= Den Namen punkte gibt es nicht, nur punkt.
!! Repariere beide Fehler, sodass `Summe: 15` herauskommt.
```start
zahlen = [4, 5, 6]
summe = zahlen[1] + zahlen[2] + zahlen[3]
print("Summe: " + summe)
```
```loesung
zahlen = [4, 5, 6]
summe = zahlen[0] + zahlen[1] + zahlen[2]
print("Summe: " + str(summe))
```
## try und except
Code, der schiefgehen kann, kommt in `try`. Passiert ein Fehler, springt Python sofort zu `except`. Schreib immer dazu, **welchen** Fehler du erwartest, sonst versteckst du auch Tippfehler.
```demo
for eingabe in ["12", "abc"]:
    try:
        print(int(eingabe) * 2)
    except ValueError:  #» Nur dieser Fehler
        print(eingabe, "ist keine Zahl")
```
?? Warum ist ein nacktes `except:` schlecht?
+ Es verschluckt auch Fehler, die du finden willst
- Es ist langsamer
- Es ist verboten
= Dann suchst du ewig, warum nichts passiert.
!! Schreibe `zahl(text)`: Sie liefert die ganze Zahl oder bei einem ValueError `None`. Gib `zahl("7")` und `zahl("x")` aus.
```loesung
def zahl(text):
    try:
        return int(text)
    except ValueError:
        return None

print(zahl("7"))
print(zahl("x"))
```
% code /except\s+ValueError/ | Fang genau ValueError ab
## Mehrere Fehler abfangen
Du darfst mehrere `except`-Zweige haben, der erste passende läuft. In Klammern fasst du mehrere Arten zusammen.
```demo
def hole(liste, stelle):
    try:
        return liste[int(stelle)]
    except IndexError:
        return "zu weit"
    except (ValueError, TypeError):  #» Einer von beiden
        return "keine Zahl"

print(hole([1, 2], "1"), hole([1, 2], "9"), hole([1, 2], "x"))
```
?? Wie viele except-Zweige laufen bei einem Fehler?
+ Höchstens einer
- Alle
- Immer der letzte
= Der erste, der passt.
!! Schreibe `teile(a, b)`: bei Teilen durch 0 (`ZeroDivisionError`) liefert sie `"durch 0"`, bei `TypeError` `"falscher Typ"`. Gib `teile(6, 3)`, `teile(1, 0)` und `teile("a", 2)` aus.
```loesung
def teile(a, b):
    try:
        return a / b
    except ZeroDivisionError:
        return "durch 0"
    except TypeError:
        return "falscher Typ"

print(teile(6, 3))
print(teile(1, 0))
print(teile("a", 2))
```
% code /ZeroDivisionError/ | Fang ZeroDivisionError ab
## else und finally
`else` nach `try` läuft nur, wenn **kein** Fehler kam. `finally` läuft **immer**, egal was passiert, zum Aufräumen: Datei schließen, Verbindung trennen.
```demo
for t in ["5", "x"]:
    try:
        z = int(t)
    except ValueError:
        print("Fehler")
    else:
        print("Gut:", z)
    finally:
        print("fertig mit", t)  #» Immer
```
?? Wann läuft `finally`?
+ Immer, mit oder ohne Fehler
- Nur bei Fehlern
- Nur ohne Fehler
= Sogar wenn vorher ein return kommt.
!! Teile in `try` die 10 durch `n = 0`. Bei Fehler gib `Fehler` aus, in `finally` immer `Ende`.
```start
n = 0
```
```loesung
n = 0
try:
    print(10 / n)
except ZeroDivisionError:
    print("Fehler")
finally:
    print("Ende")
```
% code /\bfinally\b/ | Benutze finally
## Selbst Fehler melden: raise
Bekommt deine Funktion Unsinn, melde es laut mit `raise`. Das ist besser, als still etwas Falsches zu liefern. So findet man das Problem dort, wo es entsteht.
```demo
def setze_alter(a):
    if a < 0:
        raise ValueError("Alter darf nicht negativ sein")
    return a

try:
    setze_alter(-3)
except ValueError as e:
    print("Problem:", e)
```
?? Was macht `raise`?
+ Es löst einen Fehler aus
- Es erhöht eine Zahl
- Es behebt einen Fehler
= Die Funktion endet dort sofort.
!! Schreibe `ziehe_ab(konto, betrag)`: Ist der Betrag größer als das Konto, löse `ValueError("Zu wenig Geld")` aus, sonst liefere den Rest. Teste mit (50, 80) in try und gib die Meldung aus.
```loesung
def ziehe_ab(konto, betrag):
    if betrag > konto:
        raise ValueError("Zu wenig Geld")
    return konto - betrag

try:
    ziehe_ab(50, 80)
except ValueError as e:
    print(e)
```
% code /raise\s+ValueError/ | Benutze raise
% test ziehe_ab(50, 20) == 30 | Normales Abheben klappt
## Eigene Fehlerarten
Eine eigene Fehlerart ist eine leere Klasse, die von `Exception` erbt. So kann man genau deinen Fehler abfangen und mit nichts anderem verwechseln.
```demo
class LeerFehler(Exception):
    pass

def trinke(flasche):
    if flasche == 0:
        raise LeerFehler("Flasche ist leer")

try:
    trinke(0)
except LeerFehler as e:
    print("Aha:", e)
```
?? Wovon muss eine eigene Fehlerart erben?
+ Exception
- str
- Von nichts
= Sonst kann man sie nicht mit raise auslösen.
!! Lege `LevelFehler` an. `starte(level)` löst ihn mit `Gesperrt` aus, wenn level größer als 3 ist. Teste mit 5 und gib die Meldung aus.
```loesung
class LevelFehler(Exception):
    pass

def starte(level):
    if level > 3:
        raise LevelFehler("Gesperrt")
    return "Los"

try:
    starte(5)
except LevelFehler as e:
    print(e)
```
% code /class LevelFehler\(Exception\)/ | LevelFehler erbt von Exception
## assert: Annahmen prüfen
`assert bedingung, "Text"` heißt: Hier **muss** das stimmen, sonst stopp. Damit testet man eigene Funktionen. Stimmt alles, passiert nichts, und genau das ist gut.
```demo
def verdopple(x):
    return x * 2

assert verdopple(3) == 6  #» Alles gut, keine Ausgabe
assert verdopple("a") == "aa"
print("Alle Tests bestanden")
```
?? Was passiert, wenn ein assert nicht stimmt?
+ Ein AssertionError stoppt das Programm
- Es wird False ausgegeben
- Nichts
= So fällt der Fehler sofort auf.
!! Die Funktion ist falsch. Repariere sie, sodass alle Tests durchlaufen und `ok` erscheint.
```start
def ist_gerade(n):
    return n % 2 == 1

assert ist_gerade(4) == True
assert ist_gerade(7) == False
print("ok")
```
```loesung
def ist_gerade(n):
    return n % 2 == 0

assert ist_gerade(4) == True
assert ist_gerade(7) == False
print("ok")
```
% code /assert[\s\S]*assert/ | Lass die Tests stehen
## Debuggen mit print
Tut der Code nicht, was er soll, sieh nach, was wirklich in den Variablen steht. `print(f"{x=}")` zeigt Name **und** Wert. Frag dich in jeder Zeile: Ist das, was ich erwarte?
```demo
a, b = 7, 2
print(f"{a=} {b=}")  #» Name und Wert
print(f"{a // b=}")  #» Geht auch mit Rechnungen
```
?? Was gibt `x = 3; print(f"{x=}")` aus?
+ `x=3`
- `3`
- `{x=}`
= Das = in der Lücke druckt den Namen mit.
!! Der Durchschnitt stimmt nicht (es sollte 4.0 sein). Finde den Fehler und repariere ihn.
```start
zahlen = [2, 4, 6]
summe = 0
for z in zahlen:
    summe = z
print(summe / len(zahlen))
```
```loesung
zahlen = [2, 4, 6]
summe = 0
for z in zahlen:
    summe += z
print(summe / len(zahlen))
```
## Eingaben prüfen, bis sie stimmen
Verlass dich nie darauf, dass jemand richtig tippt. Das Muster: Endlosschleife, `try`, bei Erfolg `break`. So stürzt das Programm nie wegen einer falschen Eingabe ab.
```demo
for versuch in ["elf", "200", "11"]:  #» Hier statt input
    try:
        alter = int(versuch)
        if not 0 <= alter <= 120:
            raise ValueError
        break
    except ValueError:
        print("Bitte nochmal")
print("Alter:", alter)
```
?? Warum steht das Umwandeln im `try`?
+ int() meldet einen Fehler, wenn keine Zahl getippt wurde
- Damit es schneller geht
- input() braucht immer try
= Der Fehler wird abgefangen, und es wird noch einmal gefragt.
!! Frage mit `input()` nach einer Zahl von 1 bis 10. Bei etwas anderem gib `Nochmal` aus und frage erneut. Am Ende gib `Danke: 7` mit der Zahl aus.
```loesung
while True:
    try:
        z = int(input())
        if 1 <= z <= 10:
            break
    except ValueError:
        pass
    print("Nochmal")
print("Danke:", z)
```
% ein abc\n44\n7 | Falsche Eingaben, dann 7
% ein 3 | Gleich richtig
% code /\bexcept\b/ | Fang falsche Eingaben ab
### Robuster Import
Eine Datei mit Messwerten hat Schrott dazwischen. Rette die guten Werte.
!! `daten = ["12.5", "", "n/a", "7", "-3.2", "acht"]`. Sammle alle, die sich in Kommazahlen umwandeln lassen. Gib die Liste aus, dann `Fehler: 3`, dann die Summe auf 1 Stelle gerundet.
```start
daten = ["12.5", "", "n/a", "7", "-3.2", "acht"]
```
```loesung
daten = ["12.5", "", "n/a", "7", "-3.2", "acht"]
gut, fehler = [], 0
for d in daten:
    try:
        gut.append(float(d))
    except ValueError:
        fehler += 1
print(gut)
print("Fehler:", fehler)
print(round(sum(gut), 1))
```
~ Lauf durch die Liste
~ Versuch `float`, bei Fehler zählen
~ Am Ende Liste, Fehlerzahl und Summe ausgeben
* Das `try` gehört in die Schleife, nicht außen herum.
% code /except\s+ValueError/ | Fang ValueError ab

# Dateien
Lesen und Schreiben, damit Daten das Programm überleben.
## Schreiben mit open
`open(name, "w")` öffnet eine Datei zum Schreiben (*write*) und **leert** sie. Das `with` sorgt dafür, dass sie am Ende sicher geschlossen wird, auch bei einem Fehler. `write` setzt keinen Umbruch, den schreibst du mit `\n` selbst.
```demo
with open("notiz.txt", "w") as f:
    f.write("Erste Zeile\n")
    f.write("Zweite Zeile\n")
#» Hier ist die Datei schon wieder zu
print(open("notiz.txt").read())
```
?? Was passiert mit dem alten Inhalt bei `"w"`?
+ Er wird gelöscht
- Der neue kommt dahinter
- Es gibt einen Fehler
= Zum Anhängen nimmt man "a".
!! Schreibe `Hallo Datei` in `test.txt`, lies sie danach wieder ein und gib den Inhalt aus.
```loesung
with open("test.txt", "w") as f:
    f.write("Hallo Datei")
with open("test.txt") as f:
    print(f.read())
```
% code /open\([^)]*["']w["']/ | Öffne die Datei zum Schreiben
## Zeile für Zeile lesen
`for zeile in f:` liest Zeile um Zeile, so passen auch riesige Dateien. Am Ende jeder Zeile hängt noch `\n`, darum `.strip()`. `readlines()` liefert alle Zeilen auf einmal als Liste.
```demo
with open("namen.txt", "w") as f:
    f.write("Mia\nBen\nCem\n")
with open("namen.txt") as f:
    for nr, zeile in enumerate(f, 1):
        print(nr, zeile.strip())  #» strip nimmt den Umbruch weg
```
?? Warum stehen ohne strip leere Zeilen dazwischen?
+ Der Umbruch aus der Datei und der von print kommen zusammen
- Die Datei hat leere Zeilen
- Weil die Datei nicht geschlossen ist
= Zwei Umbrüche ergeben eine leere Zeile.
!! Die Datei wird schon geschrieben. Lies sie und gib nur die Zeilen aus, die länger als 4 Zeichen sind.
```start
with open("obst.txt", "w") as f:
    f.write("Kiwi\nBanane\nApfel\nNuss\n")
```
```loesung
with open("obst.txt", "w") as f:
    f.write("Kiwi\nBanane\nApfel\nNuss\n")
with open("obst.txt") as f:
    for zeile in f:
        zeile = zeile.strip()
        if len(zeile) > 4:
            print(zeile)
```
% code /strip\(/ | Entferne den Umbruch
## Anhängen mit a
Mit `"a"` (*append*) schreibst du ans Ende, der alte Inhalt bleibt. Gibt es die Datei nicht, wird sie angelegt. So entstehen Protokolle.
```demo
open("log.txt", "w").close()  #» Leere Datei
for ereignis in ["Start", "Treffer"]:
    with open("log.txt", "a") as f:
        f.write(ereignis + "\n")
print(open("log.txt").read().split())
```
?? Welcher Modus behält den alten Inhalt?
+ `"a"`
- `"w"`
- Beide
= a hängt an, w fängt neu an.
!! In `bestenliste.txt` steht schon `Mia 90`. Hänge `Ben 75` an und gib die ganze Datei aus.
```start
with open("bestenliste.txt", "w") as f:
    f.write("Mia 90\n")
```
```loesung
with open("bestenliste.txt", "w") as f:
    f.write("Mia 90\n")
with open("bestenliste.txt", "a") as f:
    f.write("Ben 75\n")
print(open("bestenliste.txt").read())
```
% code /open\([^)]*["']a["']/ | Öffne zum Anhängen
## Gibt es die Datei?
Lesen einer fehlenden Datei meldet `FileNotFoundError`. Prüfe vorher mit `os.path.exists` oder fang den Fehler ab. So kann ein Spiel beim ersten Start mit leerem Spielstand beginnen.
```demo
import os
print(os.path.exists("gibt_es_nicht.txt"))
try:
    open("gibt_es_nicht.txt")
except FileNotFoundError:
    print("Kein Spielstand, neues Spiel")
```
?? Welcher Fehler kommt beim Lesen einer fehlenden Datei?
+ FileNotFoundError
- IndexError
- Es kommt ein leerer Text
= Beim Schreiben wird sie dagegen einfach angelegt.
!! Schreibe `lade(name)`: Sie liefert den Inhalt oder `"neu"`, wenn es die Datei nicht gibt. Gib `lade("spiel1.txt")` aus.
```loesung
def lade(name):
    try:
        with open(name) as f:
            return f.read()
    except FileNotFoundError:
        return "neu"

print(lade("spiel1.txt"))
```
% code /FileNotFoundError|exists/ | Denk an fehlende Dateien
## Spielstand als JSON
Mit `json.dump(daten, datei)` schreibst du ein dict direkt in eine Datei, mit `json.load(datei)` holst du es zurück. Ohne s am Ende geht es um **Dateien**, mit s um Texte.
```demo
import json
stand = {"level": 4, "gold": 120, "tasche": ["Seil"]}
with open("stand.json", "w") as f:
    json.dump(stand, f)
with open("stand.json") as f:
    geladen = json.load(f)
print(geladen["tasche"], geladen == stand)
```
?? Unterschied zwischen `dump` und `dumps`?
+ dump schreibt in eine Datei, dumps liefert Text
- dumps ist für mehrere Dateien
- Es gibt keinen
= Das s steht für string.
!! Speichere `{"name": "Mia", "punkte": 50}` als JSON in `s.json`, lade es, erhöhe die Punkte um 25 und gib sie aus.
```loesung
import json
with open("s.json", "w") as f:
    json.dump({"name": "Mia", "punkte": 50}, f)
with open("s.json") as f:
    d = json.load(f)
d["punkte"] += 25
print(d["punkte"])
```
% code /json\.dump\(/ | Schreibe mit json.dump
% code /json\.load\(/ | Lies mit json.load
## CSV: Tabellen lesen
**CSV** ist die einfachste Tabelle: eine Zeile pro Datensatz, Kommas dazwischen. Excel kann das auch. `csv.DictReader` macht aus jeder Zeile ein dict mit den Spaltennamen. Achtung: Alles kommt als Text an.
```demo
import csv, io
text = "name,punkte\nMia,90\nBen,75\n"
for zeile in csv.DictReader(io.StringIO(text)):  #» StringIO tut so, als wäre der Text eine Datei
    print(zeile["name"], int(zeile["punkte"]) + 1)
```
?? Warum `int(zeile["punkte"])`?
+ In CSV-Dateien ist alles erst einmal Text
- Weil Punkte negativ sein können
- Sonst wird die Zeile übersprungen
= Zum Rechnen musst du umwandeln.
!! Berechne aus `text` die Summe aller Preise mal Menge und gib sie aus.
```start
import csv, io
text = "ware,preis,menge\nStift,2,10\nHeft,3,4\n"
```
```loesung
import csv, io
text = "ware,preis,menge\nStift,2,10\nHeft,3,4\n"
summe = 0
for z in csv.DictReader(io.StringIO(text)):
    summe += int(z["preis"]) * int(z["menge"])
print(summe)
```
% code /DictReader|\.reader\(|split\(/ | Lies die Tabelle ein

# Klassen genau erklärt
Eigene Typen bauen: Attribute, Methoden, Vererbung.
## class und Objekt
Eine **Klasse** ist ein Bauplan, ein **Objekt** das fertige Ding. Aus einem Plan baust du beliebig viele. Jedes Objekt hat eigene Werte, die **Attribute**, die du mit einem Punkt erreichst.
```demo
class Hund:
    pass  #» Leerer Bauplan

rex = Hund()  #» Ein Objekt bauen
rex.name = "Rex"
bella = Hund()
bella.name = "Bella"
print(rex.name, bella.name)
```
?? Was ist `rex` im Beispiel?
+ Ein Objekt der Klasse Hund
- Eine Klasse
- Eine Funktion
= Hund ist der Bauplan, rex das gebaute Ding.
!! Lege die leere Klasse `Auto` an, baue ein Objekt `a`, gib ihm `farbe = "blau"` und gib die Farbe aus.
```loesung
class Auto:
    pass

a = Auto()
a.farbe = "blau"
print(a.farbe)
```
% test isinstance(a, Auto) | a ist ein Auto
## __init__ und self
`__init__` läuft automatisch, wenn ein Objekt entsteht, und füllt die Startwerte. `self` ist das Objekt selbst: `self.name = name` heißt „**mein** Name ist der übergebene“. Beim Aufruf gibst du self nicht an.
```demo
class Held:
    def __init__(self, name, leben=100):
        self.name = name
        self.leben = leben

h = Held("Mia")
print(h.name, h.leben)
print(Held("Boss", 500).leben)
```
?? Wer übergibt `self`?
+ Python, automatisch
- Du beim Aufruf
- Niemand, es ist leer
= h.methode() bedeutet eigentlich Held.methode(h).
!! Schreibe `Buch` mit `titel` und `seiten`. Baue `Buch("Momo", 304)` und gib `Momo hat 304 Seiten` aus.
```loesung
class Buch:
    def __init__(self, titel, seiten):
        self.titel = titel
        self.seiten = seiten

b = Buch("Momo", 304)
print(f"{b.titel} hat {b.seiten} Seiten")
```
% test Buch("X", 1).seiten == 1 | Buch merkt sich die Seiten
## Methoden
Eine Funktion in einer Klasse heißt **Methode**. Der erste Parameter ist immer `self`, darüber kommt sie an die Daten des Objekts. So gehören Daten und das, was man damit tut, zusammen.
```demo
class Konto:
    def __init__(self):
        self.stand = 0
    def einzahlen(self, betrag):
        self.stand += betrag

k = Konto()
k.einzahlen(50)
k.einzahlen(20)
print(k.stand)
```
?? Was fehlt bei `def springe(): self.y += 1` in einer Klasse?
+ Der Parameter self
- Ein return
- Der Klassenname
= Ohne self kennt die Methode ihr Objekt nicht.
!! Schreibe `Lampe` mit `an = False` am Anfang und der Methode `schalte()`, die umschaltet. Schalte dreimal und gib `an` aus.
```loesung
class Lampe:
    def __init__(self):
        self.an = False
    def schalte(self):
        self.an = not self.an

l = Lampe()
for _ in range(3):
    l.schalte()
print(l.an)
```
% test Lampe().an == False | Eine neue Lampe ist aus
## __str__ und __repr__
Gibst du ein Objekt aus, steht dort etwas wie `<Held object at 0x...>`. Mit `__str__` bestimmst du, was `print` zeigt. `__repr__` ist die Fassung für Entwickler, sie erscheint auch in Listen.
```demo
class Punkt:
    def __init__(self, x, y):
        self.x, self.y = x, y
    def __str__(self):
        return f"({self.x} | {self.y})"
    def __repr__(self):
        return f"Punkt({self.x}, {self.y})"

print(Punkt(3, 4))
print([Punkt(1, 2)])  #» In Listen zählt __repr__
```
?? Was muss `__str__` liefern?
+ Einen Text, mit return
- Nichts, es druckt selbst
- Eine Zahl
= print holt sich den Text und gibt ihn aus.
!! Schreibe `Karte(farbe, wert)`, die als `Herz 7` ausgegeben wird. Gib `Karte("Herz", 7)` mit print aus.
```loesung
class Karte:
    def __init__(self, farbe, wert):
        self.farbe = farbe
        self.wert = wert
    def __str__(self):
        return f"{self.farbe} {self.wert}"

print(Karte("Herz", 7))
```
% test str(Karte("Pik", 9)) == "Pik 9" | __str__ liefert Farbe und Wert
## Attribute der Klasse
Was direkt in der Klasse steht (nicht in `__init__`), teilen sich **alle** Objekte. Gut für feste Werte und Zähler. Vorsicht bei Listen: Auch die wäre dann geteilt.
```demo
class Gegner:
    anzahl = 0  #» Einmal für alle
    def __init__(self):
        Gegner.anzahl += 1

for _ in range(3):
    Gegner()
print(Gegner.anzahl)
```
?? Wo legst du die Tasche eines Spielers an, wenn jeder seine eigene haben soll?
+ In `__init__` mit `self.tasche = []`
- Direkt in der Klasse
- Außerhalb der Klasse
= Sonst greifen alle in dieselbe Tasche.
!! Schreibe `Ticket`: Jedes neue bekommt eine fortlaufende `nummer`, beginnend bei 1. Baue drei und gib die Nummer des dritten aus.
```loesung
class Ticket:
    zaehler = 0
    def __init__(self):
        Ticket.zaehler += 1
        self.nummer = Ticket.zaehler

Ticket()
Ticket()
t = Ticket()
print(t.nummer)
```
## Vererbung
Eine Klasse kann von einer anderen **erben**: Sie bekommt alle Attribute und Methoden und fügt Eigenes hinzu. Der Name der Elternklasse steht in Klammern. So schreibst du Gemeinsames nur einmal.
```demo
class Tier:
    def __init__(self, name):
        self.name = name
    def frisst(self):
        print(self.name, "frisst")

class Katze(Tier):  #» Katze kann alles, was Tier kann
    def schnurrt(self):
        print(self.name, "schnurrt")

m = Katze("Mimi")
m.frisst()
m.schnurrt()
```
?? Woher hat Katze die Methode `frisst`?
+ Geerbt von Tier
- Selbst geschrieben
- Von Python eingebaut
= Darum steht Tier in den Klammern.
!! Gegeben ist `Fahrzeug`. Schreibe `Fahrrad(Fahrzeug)` mit der Methode `klingeln()`, die `Kling!` ausgibt. Baue eins mit Tempo 20, gib das Tempo aus und klingle.
```start
class Fahrzeug:
    def __init__(self, tempo):
        self.tempo = tempo
```
```loesung
class Fahrzeug:
    def __init__(self, tempo):
        self.tempo = tempo

class Fahrrad(Fahrzeug):
    def klingeln(self):
        print("Kling!")

f = Fahrrad(20)
print(f.tempo)
f.klingeln()
```
% test issubclass(Fahrrad, Fahrzeug) | Fahrrad erbt von Fahrzeug
## Überschreiben und super
Schreibt das Kind eine Methode mit demselben Namen, gilt seine Fassung. Mit `super()` rufst du die der Eltern auf, meist in `__init__`, damit deren Startwerte auch gesetzt werden.
```demo
class Gegner:
    def __init__(self, leben):
        self.leben = leben
    def ruf(self):
        return "Grr"

class Boss(Gegner):
    def __init__(self, leben, name):
        super().__init__(leben)  #» Erst die Eltern
        self.name = name
    def ruf(self):  #» Ersetzt die alte Fassung
        return self.name + ": " + super().ruf().upper()

print(Boss(500, "Gorm").ruf())
```
?? Was passiert, wenn Boss `super().__init__` vergisst?
+ self.leben gibt es nicht
- Nichts
- Boss hat 0 Leben
= Das eigene __init__ ersetzt das der Eltern.
!! Schreibe `Zauberer(Held)` mit zusätzlichem `mana` (über super). `info()` soll `Mia 100 Mana 50` liefern, aus der Info der Eltern plus Mana. Gib sie aus.
```start
class Held:
    def __init__(self, name):
        self.name = name
        self.leben = 100
    def info(self):
        return f"{self.name} {self.leben}"
```
```loesung
class Held:
    def __init__(self, name):
        self.name = name
        self.leben = 100
    def info(self):
        return f"{self.name} {self.leben}"

class Zauberer(Held):
    def __init__(self, name, mana):
        super().__init__(name)
        self.mana = mana
    def info(self):
        return super().info() + f" Mana {self.mana}"

print(Zauberer("Mia", 50).info())
```
% code /super\(\)/ | Benutze super
## Viele Formen: Polymorphie
Haben verschiedene Klassen dieselbe Methode, kannst du sie in einer Schleife gleich behandeln. Jedes Objekt weiß selbst, was zu tun ist. Das ersetzt lange if-Ketten.
```demo
class Kreis:
    def __init__(self, r): self.r = r
    def flaeche(self): return 3.14 * self.r ** 2

class Quadrat:
    def __init__(self, a): self.a = a
    def flaeche(self): return self.a ** 2

for form in [Kreis(2), Quadrat(3)]:
    print(type(form).__name__, form.flaeche())  #» Gleicher Aufruf, andere Rechnung
```
?? Was brauchen die Klassen, damit die Schleife funktioniert?
+ Alle eine Methode flaeche
- Dieselbe Elternklasse
- Gleich viele Attribute
= Python fragt nur, ob es die Methode gibt.
!! Schreibe `Hund` und `Kuh`, beide mit `laut()`, die `Wuff` oder `Muh` liefert. Geh durch eine Liste mit beiden und gib die Laute aus.
```loesung
class Hund:
    def laut(self):
        return "Wuff"

class Kuh:
    def laut(self):
        return "Muh"

for tier in [Hund(), Kuh()]:
    print(tier.laut())
```
% test Kuh().laut() == "Muh" | Die Kuh macht Muh
## Rechnen mit eigenen Objekten
Besondere Methoden mit doppelten Unterstrichen geben Zeichen eine Bedeutung: `__add__` für `+`, `__eq__` für `==`, `__lt__` für `<`, `__len__` für `len()`. So fühlen sich eigene Typen wie eingebaute an.
```demo
class Vektor:
    def __init__(self, x, y):
        self.x, self.y = x, y
    def __add__(self, o):
        return Vektor(self.x + o.x, self.y + o.y)
    def __eq__(self, o):
        return self.x == o.x and self.y == o.y

s = Vektor(1, 2) + Vektor(3, 4)
print(s.x, s.y)
print(s == Vektor(4, 6))
```
?? Welche Methode macht `len(objekt)` möglich?
+ `__len__`
- `len`
- `__count__`
= Python ruft sie im Hintergrund auf.
!! Schreibe `Geld(cent)`. Zwei addieren ergibt neues `Geld`, und `str()` ergibt etwas wie `3.50 Euro`. Gib `Geld(120) + Geld(230)` aus.
```loesung
class Geld:
    def __init__(self, cent):
        self.cent = cent
    def __add__(self, o):
        return Geld(self.cent + o.cent)
    def __str__(self):
        return f"{self.cent / 100:.2f} Euro"

print(Geld(120) + Geld(230))
```
% test (Geld(1) + Geld(2)).cent == 3 | Addieren liefert Geld
## Schützen mit _ und property
Ein Unterstrich am Anfang (`self._leben`) sagt: Das ist intern, bitte nicht von außen anfassen. Mit `@property` machst du aus einer Methode etwas, das wie ein Attribut aussieht. Mit `@name.setter` prüfst du beim Setzen.
```demo
class Spieler:
    def __init__(self):
        self._leben = 100
    @property
    def leben(self):
        return self._leben
    @leben.setter
    def leben(self, wert):
        self._leben = max(0, min(100, wert))  #» Bleibt zwischen 0 und 100

s = Spieler()
s.leben -= 250  #» Sieht aus wie ein Attribut
print(s.leben)
```
?? Wie liest man eine property?
+ `s.leben`, ohne Klammern
- `s.leben()`
- `s.get_leben()`
= Genau das ist der Witz: Außen sieht es einfach aus.
!! Schreibe `Rechteck(b, h)` mit einer property `flaeche`. Baue 4 mal 5, gib die Fläche aus, setze `b` auf 10 und gib sie noch einmal aus.
```loesung
class Rechteck:
    def __init__(self, b, h):
        self.b = b
        self.h = h
    @property
    def flaeche(self):
        return self.b * self.h

r = Rechteck(4, 5)
print(r.flaeche)
r.b = 10
print(r.flaeche)
```
% code /@property/ | Benutze @property
## dataclass
Für Klassen, die vor allem Daten halten, schreibt `@dataclass` das `__init__`, das `__repr__` und den Vergleich für dich. Du nennst nur noch die Felder mit Typ.
```demo
from dataclasses import dataclass

@dataclass
class Item:
    name: str
    preis: int
    menge: int = 1  #» Mit Vorgabe

i = Item("Trank", 30)
print(i)
print(i == Item("Trank", 30))  #» Vergleicht den Inhalt
```
?? Was musst du bei einer dataclass nicht selbst schreiben?
+ `__init__`
- Die Namen der Felder
- Den Klassennamen
= Es entsteht aus den Feldern.
!! Schreibe als dataclass `Stadt` mit `name: str` und `einwohner: int`. Gib `Stadt("Ulm", 129000)` aus.
```loesung
from dataclasses import dataclass

@dataclass
class Stadt:
    name: str
    einwohner: int

print(Stadt("Ulm", 129000))
```
% code /@dataclass/ | Benutze @dataclass
## Objekte in Objekten
Ein Objekt darf andere enthalten: Ein Team **hat** Spieler, ein Auto **hat** einen Motor. Die Faustregel: „ist ein“ heißt Vererbung, „hat ein“ heißt Objekt als Attribut.
```demo
class Motor:
    def __init__(self, ps): self.ps = ps

class Auto:
    def __init__(self, ps):
        self.motor = Motor(ps)  #» Auto HAT einen Motor
        self.insassen = []
    def einsteigen(self, name):
        self.insassen.append(name)
        return self  #» So kann man verketten

a = Auto(90).einsteigen("Mia").einsteigen("Ben")
print(a.motor.ps, a.insassen)
```
?? Playlist und Lied: Was passt?
+ Die Playlist hat Lieder, also eine Liste als Attribut
- Playlist erbt von Lied
- Lied erbt von Playlist
= Eine Playlist ist kein Lied.
!! Schreibe `Team` mit einer Liste `spieler` und den Methoden `dazu(name, punkte)` und `gesamt()`. Füge Mia (30) und Ben (45) hinzu und gib die Gesamtpunkte aus.
```loesung
class Team:
    def __init__(self):
        self.spieler = []
    def dazu(self, name, punkte):
        self.spieler.append((name, punkte))
    def gesamt(self):
        return sum(p for _, p in self.spieler)

t = Team()
t.dazu("Mia", 30)
t.dazu("Ben", 45)
print(t.gesamt())
```
% test Team().gesamt() == 0 | Ein leeres Team hat 0 Punkte
### Tamagotchi
Ein kleines Haustier mit Gefühlen.
!! Schreibe `Haustier(name)` mit `hunger = 5` und `laune = 5`. `fuettern()` senkt Hunger um 3 (nie unter 0), `spielen()` hebt Laune um 2 (nie über 10) und Hunger um 1. `print(tier)` zeigt `Pixel: Hunger 2, Laune 7`. Füttere und spiele einmal mit `Pixel` und gib ihn aus. Danach spiele noch dreimal und gib ihn wieder aus.
```loesung
class Haustier:
    def __init__(self, name):
        self.name = name
        self.hunger = 5
        self.laune = 5
    def fuettern(self):
        self.hunger = max(0, self.hunger - 3)
    def spielen(self):
        self.laune = min(10, self.laune + 2)
        self.hunger += 1
    def __str__(self):
        return f"{self.name}: Hunger {self.hunger}, Laune {self.laune}"

p = Haustier("Pixel")
p.fuettern()
p.spielen()
print(p)
for _ in range(3):
    p.spielen()
print(p)
```
~ `__init__` mit den drei Startwerten
~ `fuettern` und `spielen` mit den Grenzen
~ `__str__` für die Ausgabe
~ Aufrufen und zweimal ausgeben
* `max(0, x)` sorgt dafür, dass x nie unter 0 fällt.
% code /def __str__/ | Schreibe __str__

# Python für Könner
Generatoren, Decorators und andere Werkzeuge der Profis.
## Iteratoren
Hinter jeder for-Schleife steckt ein **Iterator**: ein Ding, das man mit `next()` nach dem nächsten Wert fragt. Ist nichts mehr da, kommt `StopIteration`, und die Schleife endet. `next(it, ersatz)` liefert dann den Ersatz.
```demo
it = iter(["a", "b"])
print(next(it))
print(next(it))
print(next(it, "Schluss"))  #» Nichts mehr da
```
?? Was tut eine for-Schleife im Hintergrund?
+ Sie ruft immer wieder next() auf
- Sie kopiert die Liste
- Sie zählt einen Index hoch
= Darum funktioniert for mit allem, was einen Iterator hat.
!! Hol aus `iter([5, 6, 7])` mit `next` die ersten beiden Werte und gib ihre Summe aus.
```loesung
it = iter([5, 6, 7])
print(next(it) + next(it))
```
% code /next\(/ | Benutze next
## Generatoren mit yield
Eine Funktion mit `yield` liefert Werte **nacheinander** und merkt sich, wo sie war. Sie rechnet erst, wenn jemand den nächsten Wert will. So sind sogar unendliche Folgen möglich.
```demo
def zaehler(start):
    while True:  #» Endlos, aber kein Problem
        yield start
        start += 1

z = zaehler(10)
print(next(z), next(z), next(z))
```
?? Unterschied zwischen return und yield?
+ Nach yield geht es später an derselben Stelle weiter
- yield ist nur für Texte
- yield beendet das Programm
= return beendet die Funktion, yield macht eine Pause.
!! Schreibe den Generator `gerade()`, der 0, 2, 4, ... endlos liefert. Gib mit `next` in einer Schleife die ersten 5 in einer Zeile aus.
```loesung
def gerade():
    n = 0
    while True:
        yield n
        n += 2

g = gerade()
for _ in range(5):
    print(next(g), end=" ")
print()
```
% code /\byield\b/ | Benutze yield
## Generator in einer Zeile
Runde statt eckige Klammern machen aus der Listen-Kurzform einen Generator. Er speichert nichts, sondern rechnet Stück für Stück. Bei `sum`, `max`, `any` und `all` darfst du die extra Klammern sogar weglassen.
```demo
print(sum(x * x for x in range(1000)))  #» Ohne Liste im Speicher
g = (n for n in range(3))
print(list(g))
print(list(g))  #» Leer: Ein Generator läuft nur einmal
```
?? Warum ist die zweite Liste leer?
+ Der Generator ist schon aufgebraucht
- Weil g gelöscht wurde
- Ein Fehler in Python
= Nach dem letzten Wert ist Schluss.
!! Gib mit einem Generator in `sum` aus, wie viele Zahlen von 1 bis 1000 durch 7 teilbar sind.
```loesung
print(sum(1 for n in range(1, 1001) if n % 7 == 0))
```
% code /sum\(.*\bfor\b/ | Benutze for in sum
## Funktion in der Funktion
Eine Funktion darf eine andere enthalten und zurückgeben. Die innere **merkt sich** die Variablen der äußeren, auch wenn diese längst fertig ist. Das heißt **Closure**.
```demo
def multiplikator(n):
    def f(x):
        return x * n  #» n wird gemerkt
    return f

mal3 = multiplikator(3)
print(mal3(10), multiplikator(5)(10))
```
?? Was ist `mal3`?
+ Eine Funktion, die sich die 3 merkt
- Die Zahl 3
- Das Ergebnis 30
= multiplikator baut Funktionen.
!! Schreibe `zaehler()`, das eine Funktion liefert. Jeder Aufruf davon gibt eine um 1 höhere Zahl (1, 2, 3). Benutze `nonlocal`. Rufe sie dreimal auf und gib jedes Mal das Ergebnis aus.
```loesung
def zaehler():
    n = 0
    def weiter():
        nonlocal n
        n += 1
        return n
    return weiter

z = zaehler()
print(z())
print(z())
print(z())
```
% code /nonlocal/ | Benutze nonlocal
## Decorators
Ein **Decorator** packt eine Funktion in eine andere ein, um etwas davor oder danach zu tun, ohne sie zu ändern. `@laut` über einer Funktion ist kurz für `f = laut(f)`. Du kennst das schon von `@property`.
```demo
def protokoll(f):
    def neu(*args):
        print("Rufe", f.__name__, "mit", args)
        return f(*args)
    return neu

@protokoll
def plus(a, b):
    return a + b

print(plus(2, 3))
```
?? Was bewirkt `@protokoll`?
+ plus wird durch die eingepackte Fassung ersetzt
- plus wird sofort aufgerufen
- Es ist ein Kommentar
= Der Name plus zeigt danach auf neu.
!! Schreibe den Decorator `doppelt`, der das Ergebnis einer Funktion verdoppelt. Setz ihn über `def sieben(): return 7` und gib `sieben()` aus.
```loesung
def doppelt(f):
    def neu(*args):
        return f(*args) * 2
    return neu

@doppelt
def sieben():
    return 7

print(sieben())
```
% code /@doppelt/ | Benutze @doppelt
## Ergebnisse merken mit lru_cache
Manche Funktionen rechnen dasselbe immer wieder. `@lru_cache` merkt sich jedes Ergebnis und gibt es beim nächsten Mal sofort zurück. Bei rekursiven Funktionen ist das der Unterschied zwischen Minuten und Millisekunden.
```demo
from functools import lru_cache

@lru_cache(maxsize=None)
def fib(n):
    return n if n < 2 else fib(n - 1) + fib(n - 2)

print(fib(90))  #» Ohne Cache würde das Jahre dauern
```
?? Bei welchen Funktionen darf man Ergebnisse merken?
+ Bei gleicher Eingabe muss immer dasselbe herauskommen
- Bei allen
- Bei Zufallsfunktionen
= Einen Würfel darf man nicht merken.
!! Eine Treppe hat n Stufen, du nimmst 1, 2 oder 3 auf einmal. Schreibe `wege(n)` mit Cache (`wege(0)` ist 1, negative sind 0) und gib `wege(30)` aus.
```loesung
from functools import lru_cache

@lru_cache(maxsize=None)
def wege(n):
    if n < 0:
        return 0
    if n == 0:
        return 1
    return wege(n - 1) + wege(n - 2) + wege(n - 3)

print(wege(30))
```
% test wege(4) == 7 | Für 4 Stufen gibt es 7 Wege
% code /lru_cache|@cache/ | Benutze einen Cache
## Walross :=
Der **Walross-Operator** `:=` legt einen Wert ab **und** gibt ihn zurück. So kannst du in einer Bedingung rechnen und das Ergebnis gleich weiterverwenden.
```demo
text = "Hallo Welt"
if (n := len(text)) > 5:
    print("Lang:", n)  #» n ist schon da
werte = [1, 5, 8]
print([q for w in werte if (q := w * w) > 20])
```
?? Unterschied zwischen `=` und `:=`?
+ := liefert den Wert auch zurück
- := ist nur für Texte
- Keiner
= Darum darf es mitten in einem Ausdruck stehen.
!! Halbiere `n = 100` ganzzahlig in einer while-Schleife mit `:=`, solange das Ergebnis größer als 0 ist, und gib jeden Wert aus.
```start
n = 100
```
```loesung
n = 100
while (n := n // 2) > 0:
    print(n)
```
% code /:=/ | Benutze :=
## with selbst bauen
`with` kennst du von Dateien. Du kannst eigene Umgebungen bauen: `@contextmanager` und ein `yield`. Was davor steht, läuft beim Betreten, was danach steht, beim Verlassen.
```demo
from contextlib import contextmanager

@contextmanager
def abschnitt(name):
    print("Anfang", name)
    yield
    print("Ende", name)  #» Nach dem Block

with abschnitt("Test"):
    print("  mittendrin")
```
?? Wozu ist `with` gut?
+ Das Aufräumen am Ende wird nicht vergessen
- Es macht Code schneller
- Es importiert Module
= Darum benutzt man es bei Dateien und Verbindungen.
!! Schreibe `html(tag)`, das vor dem Block `<tag>` und danach `</tag>` ausgibt. Benutze es mit `"h1"` und gib darin `Titel` aus.
```loesung
from contextlib import contextmanager

@contextmanager
def html(tag):
    print(f"<{tag}>")
    yield
    print(f"</{tag}>")

with html("h1"):
    print("Titel")
```
% code /@contextmanager/ | Benutze contextmanager
## Aufzählungen mit Enum
Für eine feste Auswahl (Richtungen, Zustände) nimmt man `Enum`. Vertippst du dich, meldet Python sofort einen Fehler. Bei einfachen Texten wie `"linsk"` würde es niemand merken.
```demo
from enum import Enum

class Ampel(Enum):
    ROT = 1
    GELB = 2
    GRUEN = 3

jetzt = Ampel.ROT
print(jetzt.name, jetzt.value)
print(jetzt == Ampel.ROT)
print([a.name for a in Ampel])  #» Alle Möglichkeiten
```
?? Was ist der Vorteil gegenüber Texten?
+ Tippfehler fallen sofort auf
- Enums sind bunter
- Man spart Speicher
= Ampel.RTO gibt es nicht, also kommt ein Fehler.
!! Lege `Richtung` mit `NORD`, `OST`, `SUED`, `WEST` und den Werten 0 bis 3 an. Gib den Namen der Richtung mit dem Wert 2 aus (`Richtung(2)`).
```loesung
from enum import Enum

class Richtung(Enum):
    NORD = 0
    OST = 1
    SUED = 2
    WEST = 3

print(Richtung(2).name)
```
% code /\(Enum\)/ | Benutze Enum
## Bits und Binärzahlen
Computer rechnen mit 0 und 1. `bin(10)` zeigt `0b1010`. Mit `int("1010", 2)` geht es zurück. `&` (und), `|` (oder), `^` (entweder oder) und `<<` (schieben) arbeiten direkt auf den Bits.
```demo
print(bin(10), int("1010", 2))
print(hex(255))  #» 0xff, wie bei Farben
print(6 & 3, 6 | 3)  #» 110 und 011
print(1 << 4)  #» Einmal schieben ist mal 2
```
?? Was ist `0b101`?
+ 5
- 101
- 3
= 4 plus 0 plus 1.
!! Gib die Zahl 200 als Binärzahl **ohne** das `0b` aus, mit einem f-Text (`:b`), und darunter `int("1111", 2)`.
```loesung
print(f"{200:b}")
print(int("1111", 2))
```
% code /:0?\d*b\}|bin\(/ | Wandle mit Python um

# Suchen und Sortieren
Wie Computer Probleme clever lösen.
## Lineare Suche
Die einfachste Suche: Schau **jeden** Eintrag der Reihe nach an. Bei 1000 Einträgen brauchst du im schlimmsten Fall 1000 Schritte. Sie funktioniert immer, auch wenn nichts sortiert ist.
```demo
def suche(liste, ziel):
    for i, x in enumerate(liste):
        if x == ziel:
            return i  #» Gefunden, sofort raus
    return -1

print(suche([7, 3, 9], 9), suche([7, 3, 9], 4))
```
?? Wie viele Schritte im schlimmsten Fall bei n Einträgen?
+ n
- 1
- n mal n
= Das Gesuchte könnte ganz hinten stehen.
!! Schreibe `letzte(liste, ziel)`, die die **letzte** Stelle liefert (oder -1). Gib `letzte([4, 1, 4, 2], 4)` aus.
```loesung
def letzte(liste, ziel):
    stelle = -1
    for i, x in enumerate(liste):
        if x == ziel:
            stelle = i
    return stelle

print(letzte([4, 1, 4, 2], 4))
```
% test letzte([1], 5) == -1 | Nichts gefunden ist -1
## Binäre Suche
In einer **sortierten** Liste geht es viel schneller: Schau in die Mitte. Zu groß? Dann nur noch links weiter. Zu klein? Rechts. Jeder Schritt halbiert den Rest. Eine Million Einträge schaffst du in 20 Schritten.
```demo
def binaer(liste, ziel):
    links, rechts, schritte = 0, len(liste) - 1, 0
    while links <= rechts:
        schritte += 1
        mitte = (links + rechts) // 2
        if liste[mitte] == ziel:
            return mitte, schritte
        if liste[mitte] < ziel:
            links = mitte + 1  #» Linke Hälfte fällt weg
        else:
            rechts = mitte - 1
    return -1, schritte

print(binaer(list(range(0, 2000, 2)), 1234))
```
?? Was muss für die binäre Suche gelten?
+ Die Liste ist sortiert
- Die Liste ist kurz
- Es gibt keine Doppelten
= Sonst weiß man nicht, auf welcher Seite man weitersuchen soll.
!! Rate eine Zahl von 1 bis 100 mit Halbieren: Schreibe `versuche(geheim)`, die zählt, wie oft du raten musst. Starte mit links 1, rechts 100. Gib `versuche(50)` und `versuche(100)` aus.
```loesung
def versuche(geheim):
    links, rechts, n = 1, 100, 0
    while True:
        n += 1
        mitte = (links + rechts) // 2
        if mitte == geheim:
            return n
        if mitte < geheim:
            links = mitte + 1
        else:
            rechts = mitte - 1

print(versuche(50))
print(versuche(100))
```
% test max(versuche(g) for g in range(1, 101)) == 7 | Nie mehr als 7 Versuche
## Bubble Sort
Der bekannteste Sortier-Weg: Vergleiche Nachbarn und tausche sie, wenn sie falsch stehen. Nach einem Durchgang ist der größte Wert hinten. Leicht zu verstehen, aber langsam: Doppelt so viele Einträge brauchen viermal so lang.
```demo
a = [5, 1, 4, 2]
for runde in range(len(a) - 1):
    for i in range(len(a) - 1 - runde):
        if a[i] > a[i + 1]:
            a[i], a[i + 1] = a[i + 1], a[i]  #» Tauschen
    print(a)
```
?? Was steht nach dem ersten Durchgang sicher richtig?
+ Der größte Wert ganz hinten
- Der kleinste ganz vorne
- Alles
= Er wird bei jedem Vergleich weitergereicht.
!! Schreibe `sortiere(liste)` als Bubble Sort (ohne sort und sorted), die die Liste zurückgibt. Gib `sortiere([9, 3, 7, 1])` aus.
```loesung
def sortiere(liste):
    for runde in range(len(liste) - 1):
        for i in range(len(liste) - 1 - runde):
            if liste[i] > liste[i + 1]:
                liste[i], liste[i + 1] = liste[i + 1], liste[i]
    return liste

print(sortiere([9, 3, 7, 1]))
```
% nicht /\.sort\(|sorted\(/ | Ohne sort und sorted
% test sortiere([2, 2, 1]) == [1, 2, 2] | Doppelte Werte klappen auch
## Quicksort
Viel schneller geht es mit Teilen: Nimm einen Wert, pack alles Kleinere nach links und alles Größere nach rechts. Sortiere beide Hälften genauso. Das ist Rekursion in Bestform.
```demo
def quick(a):
    if len(a) <= 1:
        return a
    p, rest = a[0], a[1:]
    klein = [x for x in rest if x < p]
    gross = [x for x in rest if x >= p]
    return quick(klein) + [p] + quick(gross)

print(quick([6, 2, 9, 4, 7, 1]))
```
?? Warum ist Quicksort meist viel schneller als Bubble Sort?
+ Das Problem wird bei jedem Schritt etwa halbiert
- Weil es weniger Zeilen hat
- Weil es nichts vergleicht
= Bei einer Million Einträgen sind es Sekunden statt Stunden.
!! Ändere die Idee so, dass `quick_ab(a)` **absteigend** sortiert. Gib `quick_ab([3, 8, 1, 5])` aus.
```loesung
def quick_ab(a):
    if len(a) <= 1:
        return a
    p, rest = a[0], a[1:]
    gross = [x for x in rest if x >= p]
    klein = [x for x in rest if x < p]
    return quick_ab(gross) + [p] + quick_ab(klein)

print(quick_ab([3, 8, 1, 5]))
```
% test quick_ab([1, 2, 3, 3]) == [3, 3, 2, 1] | Absteigend mit Doppelten
% nicht /\.sort\(|sorted\(/ | Ohne sort und sorted
## Wie schnell ist mein Code?
Man fragt nicht nach Sekunden, sondern: **Wie wächst** der Aufwand mit n? Das schreibt man mit großem O. O(1) bleibt gleich (dict nachschlagen), O(n) wächst mit (eine Schleife), O(n²) explodiert (Schleife in Schleife).
```demo
def paare(n):
    schritte = 0
    for a in range(n):
        for b in range(n):
            schritte += 1
    return schritte

for n in (10, 20, 40):
    print(n, paare(n))  #» Doppeltes n, vierfache Schritte
```
?? Du prüfst oft `x in ...` bei vielen Einträgen. Was ist schneller?
+ Eine Menge
- Eine Liste
- Beides gleich
= Menge ist O(1), Liste ist O(n).
!! Finde schnell, ob es in `zahlen` zwei gibt, die zusammen 100 ergeben: **eine** Schleife und eine Menge der schon gesehenen Zahlen. Gib das Paar aus, wie `35 65`.
```start
zahlen = [12, 35, 80, 7, 65, 41]
```
```loesung
zahlen = [12, 35, 80, 7, 65, 41]
gesehen = set()
for z in zahlen:
    if 100 - z in gesehen:
        print(100 - z, z)
    gesehen.add(z)
```
% nicht /for[\s\S]*for/ | Nur eine Schleife
## Stapel
Ein **Stapel** (Stack) ist wie Teller: Was zuletzt kommt, geht zuerst. `append` legt auf, `pop` nimmt ab. So funktionieren Rückgängig-Knöpfe und das Prüfen von Klammern.
```demo
def klammern_ok(text):
    stapel = []
    for z in text:
        if z == "(":
            stapel.append(z)
        elif z == ")":
            if not stapel:
                return False  #» Zu ohne auf
            stapel.pop()
    return not stapel  #» Nichts mehr offen

print(klammern_ok("(a(b))"), klammern_ok("(()"))
```
?? Du legst 1, 2, 3 auf den Stapel. Was kommt bei pop?
+ 3
- 1
- 2
= Das Letzte zuerst.
!! Bau ein Rückgängig: `text = ""`, geh durch `["H", "i", "x", "<", "!"]`. Ein Zeichen wird angehängt und der **alte** Text auf den Stapel gelegt, `"<"` holt den letzten Text zurück. Gib den Text am Ende aus.
```start
eingaben = ["H", "i", "x", "<", "!"]
```
```loesung
eingaben = ["H", "i", "x", "<", "!"]
text = ""
stapel = []
for e in eingaben:
    if e == "<":
        text = stapel.pop()
    else:
        stapel.append(text)
        text += e
print(text)
```
% code /\.pop\(\)/ | Hol mit pop zurück
## Warteschlange und Wegsuche
Bei einer **Schlange** kommt das Erste zuerst dran. Damit findet man den **kürzesten Weg** in einem Labyrinth: Geh von allen Feldern gleichzeitig einen Schritt weiter, bis das Ziel erreicht ist. Das heißt Breitensuche, so finden Gegner in Spielen zu dir.
```demo
from collections import deque
karte = ["S.#",
         ".##",
         "..Z"]
schlange, besucht = deque([(0, 0, 0)]), {(0, 0)}
while schlange:
    y, x, weit = schlange.popleft()
    if karte[y][x] == "Z":
        print("Schritte:", weit)
        break
    for ny, nx in ((y+1, x), (y-1, x), (y, x+1), (y, x-1)):
        if 0 <= ny < 3 and 0 <= nx < 3 and karte[ny][nx] != "#" and (ny, nx) not in besucht:
            besucht.add((ny, nx))
            schlange.append((ny, nx, weit + 1))
```
?? Warum merkt man sich `besucht`?
+ Sonst läuft man ewig im Kreis
- Um die Punkte zu zählen
- Damit die Karte gezeichnet wird
= Jedes Feld kommt nur einmal in die Schlange.
!! `freunde` ist ein Netz. Finde mit einer Schlange heraus, über wie viele Schritte Mia zu Eva kommt, und gib die Zahl aus.
```start
from collections import deque
freunde = {"Mia": ["Ben", "Cem"], "Ben": ["Dana"], "Cem": ["Dana"], "Dana": ["Eva"], "Eva": []}
```
```loesung
from collections import deque
freunde = {"Mia": ["Ben", "Cem"], "Ben": ["Dana"], "Cem": ["Dana"], "Dana": ["Eva"], "Eva": []}
schlange, besucht = deque([("Mia", 0)]), {"Mia"}
while schlange:
    name, weit = schlange.popleft()
    if name == "Eva":
        print(weit)
        break
    for f in freunde[name]:
        if f not in besucht:
            besucht.add(f)
            schlange.append((f, weit + 1))
```
% code /popleft\(/ | Benutze eine Schlange
## Gierig oder gründlich?
Ein **gieriger** Algorithmus nimmt immer das, was gerade am besten aussieht. Bei Euro-Münzen klappt das. Mit Münzen 1, 3, 4 für 6 aber nicht: gierig 4+1+1, besser 3+3. Dann rechnet man alle kleineren Beträge aus und baut darauf auf, das heißt **dynamische Programmierung**.
```demo
def wenigste(muenzen, betrag):
    best = [0] + [999] * betrag
    for b in range(1, betrag + 1):
        for m in muenzen:
            if m <= b:
                best[b] = min(best[b], best[b - m] + 1)  #» Baut auf Kleinerem auf
    return best[betrag]

print(wenigste([1, 3, 4], 6))
```
?? Wann liefert gierig das beste Ergebnis?
+ Nur bei passenden Problemen, nicht immer
- Immer
- Nie
= Man muss sich überlegen, ob es stimmt.
!! Gierig wechseln: Schreibe `wechsel(betrag)`, die mit Münzen 200, 100, 50, 20, 10, 5, 2, 1 die Liste der benutzten Münzen liefert. Gib `wechsel(388)` aus.
```loesung
def wechsel(betrag):
    benutzt = []
    for m in [200, 100, 50, 20, 10, 5, 2, 1]:
        while betrag >= m:
            benutzt.append(m)
            betrag -= m
    return benutzt

print(wechsel(388))
```
% test sum(wechsel(77)) == 77 | Die Summe stimmt
### Sudoku-Prüfer
Prüfe, ob ein kleines Sudoku (4 mal 4) richtig gelöst ist: In jeder Zeile, Spalte und jedem 2-mal-2-Block stehen 1 bis 4 genau einmal.
!! Schreibe `ok(s)`, die True oder False liefert. Gib `ok(gut)` und `ok(schlecht)` aus.
```start
gut = [[1, 2, 3, 4],
       [3, 4, 1, 2],
       [2, 1, 4, 3],
       [4, 3, 2, 1]]
schlecht = [[1, 2, 3, 4],
            [2, 3, 4, 1],
            [3, 4, 1, 2],
            [4, 1, 2, 3]]
```
```loesung
gut = [[1, 2, 3, 4],
       [3, 4, 1, 2],
       [2, 1, 4, 3],
       [4, 3, 2, 1]]
schlecht = [[1, 2, 3, 4],
            [2, 3, 4, 1],
            [3, 4, 1, 2],
            [4, 1, 2, 3]]

def ok(s):
    alle = {1, 2, 3, 4}
    for i in range(4):
        if set(s[i]) != alle:
            return False
        if {s[z][i] for z in range(4)} != alle:
            return False
    for y in (0, 2):
        for x in (0, 2):
            if {s[y + a][x + b] for a in (0, 1) for b in (0, 1)} != alle:
                return False
    return True

print(ok(gut))
print(ok(schlecht))
```
~ Eine Menge aus 4 Zahlen muss gleich `{1, 2, 3, 4}` sein
~ Prüfe alle Zeilen und Spalten
~ Prüfe die vier Blöcke, sie beginnen bei 0 und 2
* `{s[z][i] for z in range(4)}` ist die Menge der Spalte i.
% test ok([[1,1,1,1]]*4) == False | Lauter Einsen sind falsch
