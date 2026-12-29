# Erste Befehle
Dein Computer tut genau das, was du schreibst. Hier lernst du die ersten Wörter seiner Sprache.
## Hallo Welt
Ein Programm ist eine Liste von Befehlen. Der Computer liest sie von oben nach unten und führt sie aus.

Der erste Befehl heißt `print`. Er schreibt etwas auf den Bildschirm. Was er schreiben soll, steht in runden Klammern. Text steht immer in Anführungszeichen, damit Python weiß: Das ist kein Befehl, sondern Text.
```demo
print("Hallo Welt")  #» print schreibt den Text in den Klammern auf den Bildschirm
print("Ich lerne Python")  #» Jeder print beginnt eine neue Zeile
```
?? Was fehlt bei `print(Hallo)`?
+ Die Anführungszeichen um Hallo
- Ein Semikolon am Ende
- Ein zweites print
= Ohne Anführungszeichen sucht Python nach etwas, das Hallo heißt, und findet nichts.
!! Lass den Computer genau diese zwei Zeilen schreiben: `Hallo Klammer` und darunter `Es geht los!`
```start
print("Hallo ...")
```
```loesung
print("Hallo Klammer")
print("Es geht los!")
```
* Du brauchst zwei Befehle, jeden in einer eigenen Zeile.
* Groß- und Kleinschreibung und das Ausrufezeichen müssen stimmen.
## Rechnen
Zahlen schreibst du ohne Anführungszeichen. Dann kann Python damit rechnen.

| Zeichen | Bedeutung |
|---|---|
| `+` `-` | plus, minus |
| `*` | mal |
| `/` | geteilt, Ergebnis mit Komma |
| `//` | geteilt, nur der ganze Teil |
| `%` | der Rest beim Teilen |
| `**` | hoch |

Punkt vor Strich gilt auch hier, Klammern gehen vor.
```demo
print(7 + 5)
print(3 * (2 + 4))  #» Erst die Klammer, dann mal
print(17 / 5)  #» Ergibt 3.4, Python schreibt Punkt statt Komma
print(17 // 5)  #» Wie oft passt 5 ganz in 17? 3 mal
print(17 % 5)  #» Was bleibt übrig? 2
print("7 + 5")  #» In Anführungszeichen ist es nur Text
```
?? Was ergibt `10 % 3`?
- 3
+ 1
- 3.33
= 3 passt dreimal in 10, das sind 9. Es bleibt 1 übrig.
!! Ein Tag hat 24 Stunden, eine Stunde 60 Minuten. Lass Python ausrechnen und ausgeben, wie viele **Minuten** eine Woche hat. In die zweite Zeile kommt der Rest von 100 geteilt durch 7.
```start
print()
```
```loesung
print(7 * 24 * 60)
print(100 % 7)
```
* Eine Woche sind 7 Tage. Multipliziere alles in einer Zeile.
* Den Rest bekommst du mit `%`.
% code /\*/ | Rechne mit `*`, schreib nicht das fertige Ergebnis hin
% code /%/ | Nutze `%` für den Rest
## Variablen
Eine Variable ist ein Name für einen Wert. Du legst sie mit `=` an: links der Name, rechts der Wert. Danach kannst du den Namen benutzen, wo du sonst den Wert schreiben würdest.

Namen bestehen aus Buchstaben, Ziffern und `_`, ohne Leerzeichen. Üblich sind kleine Buchstaben: `anzahl_leben`.
```demo
name = "Mina"  #» Der Name name steht jetzt für den Text Mina
punkte = 10
print(name)  #» Ohne Anführungszeichen: der Inhalt der Variable
punkte = punkte + 5  #» Rechts wird gerechnet, das Ergebnis kommt wieder in punkte
print(punkte)
punkte += 1  #» Kurzform für punkte = punkte + 1
print(punkte)
```
?? Was steht am Ende in `x`?
```code
x = 3
x = x * 2
x = x + 1
```
+ 7
- 3
- 8
= 3 mal 2 ist 6, plus 1 ist 7. Jede Zeile ersetzt den alten Wert.
!! Lege `leben` mit dem Wert 3 an. Gib es aus. Dann verliert die Figur ein Leben: zieh 1 ab und gib `leben` nochmal aus.
```start
leben = 3
```
```loesung
leben = 3
print(leben)
leben = leben - 1
print(leben)
```
* Abziehen geht wie dazuzählen: `leben = leben - 1` oder kurz `leben -= 1`.
% code /leben\s*(=\s*leben\s*-\s*1|-=\s*1)/ | Verändere die Variable, statt eine neue Zahl auszugeben
## Texte zusammenbauen
Oft willst du Text und Werte mischen. Dafür gibt es **f-Strings**: ein `f` vor dem ersten Anführungszeichen, und in geschweiften Klammern steht, was eingesetzt werden soll.
```demo
name = "Mina"
level = 4
print(f"{name} ist auf Level {level}")  #» Die Werte kommen an die Stelle der Klammern
print(f"Nächstes Level: {level + 1}")  #» In den Klammern darf gerechnet werden
print("Zeile eins\nZeile zwei")  #» \n ist ein Zeilenumbruch mitten im Text
```
?? Was gibt `print("{x}")` aus, wenn `x = 5` ist?
- 5
+ {x}
- x
= Ohne das f davor ist es ganz normaler Text, auch die Klammern.
!! Gib mit einem f-String diesen Satz aus: `Leo hat 3 Äpfel und isst 1. Es bleiben 2.` Der Name und die Zahl der Äpfel kommen aus den Variablen, der Rest wird berechnet.
```start
name = "Leo"
aepfel = 3

```
```loesung
name = "Leo"
aepfel = 3
print(f"{name} hat {aepfel} Äpfel und isst 1. Es bleiben {aepfel - 1}.")
```
* Denk an das `f` vor dem Anführungszeichen.
* In der letzten Klammer steht eine Rechnung: `{aepfel - 1}`.
% code /f["']/ | Nutze einen f-String
% code /\{\s*aepfel\s*-\s*1\s*\}/ | Berechne den Rest in den Klammern
## Eingaben
Mit `input` fragt dein Programm den Menschen davor. Es wartet, bis etwas eingetippt wurde, und gibt den Text zurück. Den speicherst du am besten in einer Variable.
```demo
name = input("Wie heißt du? ")  #» Zeigt die Frage und wartet auf die Eingabe
print(f"Hallo {name}!")
stadt = input("Wo wohnst du? ")
print(f"{stadt} klingt gut.")
```
?? Was macht das Programm bei `input`?
+ Es hält an und wartet auf eine Eingabe
- Es rät eine Antwort
- Es liest die nächste Zeile im Code vor
= Erst nach Enter geht es in der nächsten Zeile weiter.
!! Frag mit `Tier: ` nach einem Tier und mit `Farbe: ` nach einer Farbe. Gib danach aus: `Ein blau Elefant? Kreativ!`, natürlich mit den Eingaben in der richtigen Reihenfolge, erst Farbe, dann Tier.
```start
tier = input("Tier: ")
```
```loesung
tier = input("Tier: ")
farbe = input("Farbe: ")
print(f"Ein {farbe} Elefant? Kreativ!".replace("Elefant", tier))
```
* Du brauchst eine zweite Variable `farbe`.
* `print(f"Ein {farbe} {tier}? Kreativ!")`
% ein Elefant\nblau
% ein Hai\ngrün
## Aus Text wird Zahl
`input` gibt **immer Text** zurück, auch wenn jemand 5 tippt. `"5" + "5"` ergibt deshalb `55`. Zum Rechnen wandelst du um: `int(...)` macht eine ganze Zahl daraus, `float(...)` eine Kommazahl, `str(...)` macht Text.
```demo
text = "5"
print(text + text)  #» Text plus Text: aneinandergehängt
zahl = int(text)  #» Aus dem Text wird die Zahl 5
print(zahl + zahl)
preis = float("2.50")
print(preis * 2)
```
?? Was ergibt `int("4") * 2`?
+ 8
- 44
- Eine Fehlermeldung
= int macht aus dem Text "4" die Zahl 4.
!! Frag mit `Alter: ` nach dem Alter und gib aus, wie alt die Person in 10 Jahren ist: `In 10 Jahren bist du 23.`
```start
alter = input("Alter: ")
```
```loesung
alter = int(input("Alter: "))
print(f"In 10 Jahren bist du {alter + 10}.")
```
* Pack `input(...)` in `int(...)`.
% ein 13
% ein 40
## Kommentare und Fehler
Alles hinter einem `#` ignoriert Python. Das sind **Kommentare**, Notizen für Menschen.

Fehler gehören dazu, auch Profis machen täglich welche. Python sagt dir die Zeile und die Art des Fehlers. Lies immer beides:

- **SyntaxError**: Python kann den Satz nicht lesen, oft fehlt eine Klammer.
- **NameError**: Ein Name ist unbekannt, oft ein Tippfehler.
- **TypeError**: Der Typ passt nicht, zum Beispiel Text plus Zahl.
```demo
# Punkte ausrechnen
runden = 3
punkte = runden * 100  # 100 pro Runde
print(punkte)
# print("Das hier passiert nicht")  #» Auskommentierter Code läuft nicht
```
?? Welcher Fehler kommt bei `print(naem)`, wenn die Variable `name` heißt?
- SyntaxError
+ NameError
- TypeError
= Der Satz ist lesbar, aber den Namen naem kennt Python nicht.
!! In diesem Programm stecken drei Fehler. Finde sie. Heraus soll kommen: `Mina hat 12 Punkte`
```start
name = "Mina
punkte = 5 + 7
print(f"{name} hat {punkt} Punkte"
```
```loesung
name = "Mina"
punkte = 5 + 7
print(f"{name} hat {punkte} Punkte")
```
* Starte das Programm und lies die Meldung. Behebe einen Fehler, starte neu.
* Ein Anführungszeichen, eine Klammer und ein Buchstabe fehlen.
### Kassenbon
!! Eine Eisdiele braucht ein Programm. Frag nach der Anzahl Kugeln und nach dem Namen. Eine Kugel kostet 2 Euro, die Waffel 1 Euro extra. Drucke dann den Bon genau wie im Zielbild.
~ Frag mit `Kugeln: ` und wandle in eine Zahl um
~ Frag mit `Name: `
~ Berechne den Preis: Kugeln mal 2 plus 1
~ Drucke die vier Zeilen des Bons
```start
# Eisdiele Klammer

```
```loesung
kugeln = int(input("Kugeln: "))
name = input("Name: ")
preis = kugeln * 2 + 1
print("--- Eisdiele ---")
print(f"Für: {name}")
print(f"{kugeln} Kugeln + Waffel")
print(f"Summe: {preis} Euro")
```
* Die erste Zeile des Bons ist `--- Eisdiele ---`.
* `preis = kugeln * 2 + 1`
% ein 3\nMina
% ein 5\nLeo

# Entscheidungen
Bisher lief jede Zeile. Jetzt entscheidet dein Programm selbst, was passiert.
## Wahr oder falsch
Ein Vergleich hat nur zwei mögliche Ergebnisse: `True` (wahr) oder `False` (falsch).

| Zeichen | Frage |
|---|---|
| `==` | gleich? |
| `!=` | ungleich? |
| `<` `>` | kleiner? größer? |
| `<=` `>=` | kleiner oder gleich? größer oder gleich? |

Ein einzelnes `=` speichert, ein doppeltes `==` vergleicht.
```demo
print(5 > 3)
print(5 == 6)
alter = 12
print(alter >= 12)  #» 12 ist gleich 12, also wahr
print("Hund" == "hund")  #» Groß und klein ist nicht dasselbe
```
?? Was macht `leben == 0`?
- Es setzt leben auf 0
+ Es fragt, ob leben gleich 0 ist
= Mit einem = würde gespeichert, mit == wird gefragt.
!! Lege `punkte = 80` an. Gib drei Vergleiche aus: ob die Punkte größer als 50 sind, ob sie genau 100 sind und ob sie ungleich 0 sind.
```start
punkte = 80
```
```loesung
punkte = 80
print(punkte > 50)
print(punkte == 100)
print(punkte != 0)
```
* Der erste ist `print(punkte > 50)`.
% code /punkte\s*>\s*50/ | Vergleiche mit `punkte > 50`
## if
`if` heißt wenn. Dahinter steht eine Frage, dann ein **Doppelpunkt**. Alles, was darunter **eingerückt** ist, passiert nur, wenn die Antwort wahr ist. Eingerückt wird mit 4 Leerzeichen.
```demo
temperatur = 31
if temperatur > 28:  #» Frage, dann Doppelpunkt
    print("Freibad!")  #» Eingerückt: passiert nur, wenn es stimmt
    print("Sonnencreme mitnehmen")
print("Schönen Tag")  #» Nicht eingerückt: passiert immer
```
?? Was gibt das Programm aus, wenn `temperatur = 20` ist?
+ Nur „Schönen Tag“
- Alles
- Gar nichts
= 20 ist nicht größer als 28, der eingerückte Teil wird übersprungen.
!! Frag mit `Punkte: ` nach den Punkten. Ab **100** Punkten kommt `Neuer Rekord!`. Zum Schluss kommt immer `Spiel vorbei`.
```start
punkte = int(input("Punkte: "))
```
```loesung
punkte = int(input("Punkte: "))
if punkte >= 100:
    print("Neuer Rekord!")
print("Spiel vorbei")
```
* „Ab 100“ heißt: 100 zählt auch. Das ist `>=`.
* Die letzte Zeile ist nicht eingerückt.
% ein 120
% ein 100
% ein 40
## else und elif
`else` heißt sonst: Es fängt alles auf, was nicht gepasst hat. Mit `elif` (sonst wenn) hängst du weitere Fragen an. Python prüft von oben nach unten und nimmt den **ersten** Treffer, der Rest wird übersprungen.
```demo
note = 2
if note == 1:
    print("Sehr gut")
elif note <= 3:  #» Wird nur gefragt, wenn die erste Antwort falsch war
    print("Ordentlich")
elif note == 4:
    print("Gerade so")
else:  #» Für alles, was übrig bleibt
    print("Nächstes Mal")
```
?? Wie viele der Texte oben können bei einem Lauf erscheinen?
+ Genau einer
- Alle, die passen
- Zwei
= Nach dem ersten Treffer ist Schluss.
!! Eine Ampel fürs Handy: Frag mit `Akku: ` nach dem Ladestand. Unter 20 kommt `Bitte laden`, unter 80 kommt `Reicht noch`, sonst `Voll genug`.
```start
akku = int(input("Akku: "))
```
```loesung
akku = int(input("Akku: "))
if akku < 20:
    print("Bitte laden")
elif akku < 80:
    print("Reicht noch")
else:
    print("Voll genug")
```
* Fang mit der kleinsten Grenze an.
% ein 10
% ein 20
% ein 95
## Und, oder, nicht
Fragen lassen sich verbinden:

- `and`: beide müssen wahr sein
- `or`: mindestens eine muss wahr sein
- `not`: dreht die Antwort um
```demo
alter = 13
ticket = True
if alter >= 12 and ticket:  #» Beides muss stimmen
    print("Du darfst rein")
tag = "Sonntag"
if tag == "Samstag" or tag == "Sonntag":  #» Eins reicht
    print("Wochenende")
if not ticket:
    print("Erst Ticket kaufen")
```
?? `x = 7`. Was ergibt `x > 5 and x < 7`?
- True
+ False
= Größer als 5 stimmt, kleiner als 7 stimmt nicht. Bei and muss beides stimmen.
!! Achterbahn: Frag mit `Größe: ` nach der Größe in cm und mit `Alter: ` nach dem Alter. Mitfahren darf, wer mindestens 140 groß **und** mindestens 10 Jahre alt ist: `Einsteigen!`. Sonst: `Leider nein`.
```start
groesse = int(input("Größe: "))
alter = int(input("Alter: "))
```
```loesung
groesse = int(input("Größe: "))
alter = int(input("Alter: "))
if groesse >= 140 and alter >= 10:
    print("Einsteigen!")
else:
    print("Leider nein")
```
* Verbinde beide Fragen mit `and`.
% ein 150\n12
% ein 150\n8
% ein 140\n10
% ein 130\n14
## Zufall
Python bringt viele fertige Werkzeuge mit, sortiert in **Module**. Mit `import` holst du eins dazu. Das Modul `random` würfelt für dich.
```demo
import random  #» Holt das Modul, steht ganz oben im Programm
wurf = random.randint(1, 6)  #» Eine ganze Zahl von 1 bis 6, beide dabei
print(f"Gewürfelt: {wurf}")
print(random.choice(["Kopf", "Zahl"]))  #» Wählt einen Eintrag aus
if wurf == 6:
    print("Nochmal!")
```
?? Welche Zahlen kann `random.randint(1, 3)` liefern?
- 1 oder 2
+ 1, 2 oder 3
- Jede Kommazahl dazwischen
= Bei randint gehören beide Grenzen dazu.
!! Würfle mit **zwei** Würfeln und speichere sie als `a` und `b`. Gib aus: `Summe: 9`, mit der echten Summe. Sind beide gleich, gib zusätzlich `Pasch!` aus.
```start
import random
```
```loesung
import random
a = random.randint(1, 6)
b = random.randint(1, 6)
print(f"Summe: {a + b}")
if a == b:
    print("Pasch!")
```
* Du brauchst zweimal `random.randint(1, 6)`.
% egal
% code /randint\(\s*1\s*,\s*6\s*\)[\s\S]*randint\(\s*1\s*,\s*6\s*\)/ | Zwei Würfe mit `random.randint(1, 6)`
% enthaelt /^Summe: \d+$/ | Die Summe wird ausgegeben
% test 2 <= a + b <= 12 | Beide Würfel liegen zwischen 1 und 6
% code /if\s+a\s*==\s*b|if\s+b\s*==\s*a/ | Prüfe auf einen Pasch
### Schere, Stein, Papier
!! Zwei Spieler, ein Schiedsrichter: dein Programm. Beide tippen `Schere`, `Stein` oder `Papier`. Gib `Unentschieden`, `Spieler 1 gewinnt` oder `Spieler 2 gewinnt` aus. Tippt jemand etwas anderes, kommt `Ungültig`.
~ Frag mit `Spieler 1: ` und `Spieler 2: `
~ Prüfe zuerst, ob beide Eingaben erlaubt sind
~ Gleich heißt unentschieden
~ Prüfe die drei Fälle, in denen Spieler 1 gewinnt
~ Alles andere gewinnt Spieler 2
```start
a = input("Spieler 1: ")
b = input("Spieler 2: ")
```
```loesung
a = input("Spieler 1: ")
b = input("Spieler 2: ")
erlaubt = ["Schere", "Stein", "Papier"]
if a not in erlaubt or b not in erlaubt:
    print("Ungültig")
elif a == b:
    print("Unentschieden")
elif (a == "Schere" and b == "Papier") or (a == "Stein" and b == "Schere") or (a == "Papier" and b == "Stein"):
    print("Spieler 1 gewinnt")
else:
    print("Spieler 2 gewinnt")
```
* Schere schlägt Papier, Stein schlägt Schere, Papier schlägt Stein.
* Ob ein Wort erlaubt ist, geht kurz mit `a in ["Schere", "Stein", "Papier"]`.
% ein Stein\nSchere
% ein Schere\nStein
% ein Papier\nPapier
% ein Papier\nStein
% ein Brunnen\nStein

# Schleifen
Tausendmal dasselbe tippen? Nein. Eine Schleife wiederholt für dich.
## for und range
`for` wiederholt einen Block. `range(5)` liefert dafür die Zahlen 0, 1, 2, 3, 4. Das sind fünf Stück, die 5 selbst ist nicht dabei. Die Variable hinter `for` bekommt in jeder Runde die nächste Zahl.
```demo
for i in range(5):  #» i ist nacheinander 0, 1, 2, 3, 4
    print(f"Runde {i}")
for i in range(1, 4):  #» Von 1 bis vor die 4
    print(i * 10)
for i in range(10, 0, -5):  #» Dritte Zahl: Schrittweite, hier rückwärts
    print(i)
```
?? Welche Zahlen liefert `range(2, 5)`?
- 2, 3, 4, 5
+ 2, 3, 4
- 3, 4, 5
= Der Anfang ist dabei, das Ende nicht.
!! Gib die Dreierreihe aus, von `1 x 3 = 3` bis `10 x 3 = 30`.
```start
for i in range(...):
```
```loesung
for i in range(1, 11):
    print(f"{i} x 3 = {i * 3}")
```
* Damit die 10 dabei ist, muss das Ende 11 sein.
% code /for\s+\w+\s+in\s+range/ | Nutze eine `for`-Schleife
## Sammeln in der Schleife
Ein Muster, das du ständig brauchst: **vor** der Schleife eine Variable auf 0 setzen, **in** der Schleife dazuzählen, **nach** der Schleife ausgeben.
```demo
summe = 0  #» Der leere Topf
for zahl in range(1, 5):
    summe += zahl  #» In jeder Runde kommt etwas in den Topf
    print(f"+{zahl} macht {summe}")
print(f"Fertig: {summe}")
```
?? Was passiert, wenn `summe = 0` **in** der Schleife steht?
+ Der Topf wird jede Runde geleert
- Nichts, das ist egal
- Es wird schneller
= Dann ist am Ende nur die letzte Zahl drin.
!! Frag mit `Bis: ` nach einer Zahl und gib die Summe aller Zahlen von 1 bis zu dieser Zahl aus. Bei 100 ist das 5050.
```start
n = int(input("Bis: "))
```
```loesung
n = int(input("Bis: "))
summe = 0
for i in range(1, n + 1):
    summe += i
print(summe)
```
* `range(1, n + 1)`, damit `n` selbst dabei ist.
* Das `print` gehört nach die Schleife, nicht eingerückt.
% ein 100
% ein 4
## while
`while` wiederholt, **solange** etwas wahr ist. Das passt, wenn du vorher nicht weißt, wie oft. Achtung: In der Schleife muss sich etwas ändern, sonst läuft sie ewig. Dann hilft der Stopp-Knopf.
```demo
sparen = 0
woche = 0
while sparen < 50:  #» Solange noch keine 50 da sind
    sparen += 15
    woche += 1
print(f"Nach {woche} Wochen sind es {sparen} Euro")
```
?? Warum hört diese Schleife nie auf?
```code
x = 1
while x < 10:
    print(x)
```
+ x ändert sich nie
- print ist zu langsam
- Es fehlt ein else
= x bleibt 1 und ist damit immer kleiner als 10. Es fehlt x += 1.
!! Countdown: Starte bei 5 und zähle mit `while` herunter bis 1. Danach kommt `Start!`
```start
zahl = 5
```
```loesung
zahl = 5
while zahl > 0:
    print(zahl)
    zahl -= 1
print("Start!")
```
* Erst ausgeben, dann 1 abziehen.
% code /while/ | Nutze `while`
## break und continue
`break` verlässt die Schleife sofort. `continue` springt direkt in die nächste Runde. Mit `while True` baust du eine Schleife, die nur durch `break` endet, ideal für Eingaben.
```demo
for zahl in range(1, 10):
    if zahl == 3:
        continue  #» Die 3 wird übersprungen
    if zahl == 6:
        break  #» Bei 6 ist ganz Schluss
    print(zahl)
```
?? Was gibt das Beispiel oben aus?
+ 1 2 4 5
- 1 2 3 4 5
- 1 2 4 5 6
= 3 wird übersprungen, bei 6 endet die Schleife vor dem print.
!! Frag immer wieder mit `Passwort: `, bis `drache` eingegeben wird. Bei falscher Eingabe kommt `Falsch`, bei richtiger `Willkommen` und Schluss.
```start
while True:
    wort = input("Passwort: ")
```
```loesung
while True:
    wort = input("Passwort: ")
    if wort == "drache":
        print("Willkommen")
        break
    print("Falsch")
```
* Prüfe mit `if`, ob das Wort stimmt. Dann ausgeben und `break`.
% ein katze\nhund\ndrache
% ein drache
## Schleife in der Schleife
In einer Schleife darf eine zweite stehen. Für **jede** Runde außen läuft die innere einmal ganz durch. So entstehen Raster: außen die Zeilen, innen die Spalten.

`print(x, end=" ")` macht am Ende ein Leerzeichen statt einer neuen Zeile.
```demo
for zeile in range(3):  #» Drei Zeilen
    for spalte in range(4):  #» In jeder Zeile vier Sterne
        print("*", end=" ")
    print()  #» Zeile beenden
print("ab" * 3)  #» Text mal Zahl wiederholt den Text
```
?? Wie oft läuft der innere Block bei `range(3)` außen und `range(4)` innen?
- 7 mal
+ 12 mal
- 4 mal
= 3 mal 4 sind 12.
!! Male eine Treppe aus `#`. Erste Zeile ein Zeichen, letzte Zeile fünf.
```start
for i in range(...):
```
```loesung
for i in range(1, 6):
    print("#" * i)
```
* Es geht mit zwei Schleifen oder kurz mit `"#" * i`.
% code /for/ | Nutze eine Schleife
### Zahlenraten
!! Bau ein Ratespiel. Die geheime Zahl ist fest **42**, damit wir testen können. Das Programm fragt so lange mit `Dein Tipp: `, bis die Zahl stimmt, gibt Hinweise und zählt die Versuche.
~ Bei zu kleinen Tipps kommt `Zu klein`, bei zu großen `Zu groß`
~ Zähle jeden Versuch mit
~ Am Ende kommt `Richtig! Du hast 3 Versuche gebraucht.`
~ Beim ersten Versuch richtig? Dann nur `Volltreffer!`
```start
geheim = 42
versuche = 0
```
```loesung
geheim = 42
versuche = 0
while True:
    tipp = int(input("Dein Tipp: "))
    versuche += 1
    if tipp < geheim:
        print("Zu klein")
    elif tipp > geheim:
        print("Zu groß")
    else:
        break
if versuche == 1:
    print("Volltreffer!")
else:
    print(f"Richtig! Du hast {versuche} Versuche gebraucht.")
```
* Nimm `while True` und verlasse die Schleife mit `break`, wenn der Tipp stimmt.
* Zähle direkt nach der Eingabe hoch.
% ein 50\n20\n42
% ein 42
% ein 1\n2\n3\n100\n42

# Zeichnen mit Code | art turtle
Eine Schildkröte läuft über das Blatt und zieht einen Strich. Hier siehst du, was Schleifen wirklich können.
## Die Schildkröte läuft
Das Modul `turtle` ist eingebaut. Du legst eine Schildkröte an und gibst ihr Befehle:

- `forward(100)`: 100 Schritte vorwärts
- `left(90)`, `right(90)`: auf der Stelle drehen, in Grad
- `penup()`, `pendown()`: Stift hoch, Stift runter
```demo
import turtle
t = turtle.Turtle()  #» Eine neue Schildkröte, sie heißt jetzt t
t.pensize(4)
t.forward(120)  #» Läuft nach rechts und malt
t.left(90)  #» Dreht sich nach links, ohne zu laufen
t.forward(80)
```
?? Die Schildkröte schaut nach rechts. Wohin schaut sie nach `t.left(90)`?
+ Nach oben
- Nach links
- Nach unten
= 90 Grad sind eine Vierteldrehung gegen den Uhrzeigersinn.
!! Zeichne ein Quadrat mit der Seitenlänge 100. Eine Schleife spart dir das viermalige Tippen.
```start
import turtle
t = turtle.Turtle()
t.pensize(4)

```
```loesung
import turtle
t = turtle.Turtle()
t.pensize(4)
for i in range(4):
    t.forward(100)
    t.left(90)
```
* Viermal: vorwärts, dann 90 Grad drehen.
% code /for/ | Nutze eine Schleife
% form linie>=4 | Vier Seiten sind gezeichnet
% test abs(t.xcor()) < 1 and abs(t.ycor()) < 1 | Die Schildkröte kommt am Anfang wieder an
## Vielecke
Läuft die Schildkröte einmal um eine Figur herum, hat sie sich insgesamt um 360 Grad gedreht. Bei einem Vieleck mit `n` Ecken dreht sie sich also jedes Mal um `360 / n`.
```demo
import turtle
t = turtle.Turtle()
t.pensize(3)
t.pencolor("tomato")  #» Farbe des Stifts, als englischer Name oder "#ff6347"
ecken = 6
for i in range(ecken):
    t.forward(80)
    t.left(360 / ecken)  #» Bei 6 Ecken sind das 60 Grad
```
?? Um wie viel Grad dreht man sich beim Achteck pro Ecke?
+ 45
- 80
- 8
= 360 geteilt durch 8 ist 45.
!! Zeichne ein **Dreieck** mit der Seitenlänge 150 in der Farbe `"royalblue"`.
```start
import turtle
t = turtle.Turtle()
t.pensize(5)

```
```loesung
import turtle
t = turtle.Turtle()
t.pensize(5)
t.pencolor("royalblue")
for i in range(3):
    t.forward(150)
    t.left(120)
```
* 360 geteilt durch 3 ergibt den Winkel.
% form linie>=3 | Drei Seiten sind gezeichnet
% code /royalblue/ | Die Farbe ist royalblue
% test abs(t.xcor()) < 1 and abs(t.ycor()) < 1 | Das Dreieck ist geschlossen
## Flächen füllen
Alles, was zwischen `begin_fill()` und `end_fill()` gelaufen wird, füllt sich mit der Füllfarbe. `color("black", "gold")` setzt Stift und Füllung zugleich. `goto(x, y)` springt an eine Stelle, die Mitte ist `0, 0`. `circle(50)` malt einen Kreis mit Radius 50.
```demo
import turtle
t = turtle.Turtle()
t.color("black", "gold")
t.begin_fill()  #» Ab hier merkt sich die Schildkröte den Weg
t.circle(60)
t.end_fill()  #» Jetzt wird die Fläche gefüllt
t.penup()  #» Stift hoch, sonst zieht goto einen Strich
t.goto(-20, 70)
t.dot(14)  #» Ein Punkt mit 14 Durchmesser
t.goto(20, 70)
t.dot(14)
```
?? Warum steht vor `goto` ein `penup()`?
+ Damit beim Springen kein Strich entsteht
- Damit es schneller geht
- Sonst gibt es einen Fehler
= Mit gesenktem Stift malt die Schildkröte auch beim Springen.
!! Zeichne ein gefülltes Quadrat (Seite 120) mit der Füllfarbe `"tomato"`.
```start
import turtle
t = turtle.Turtle()

```
```loesung
import turtle
t = turtle.Turtle()
t.color("black", "tomato")
t.begin_fill()
for i in range(4):
    t.forward(120)
    t.left(90)
t.end_fill()
t.hideturtle()
```
* Erst die Farbe, dann `begin_fill()`, dann das Quadrat, dann `end_fill()`.
% form vieleck>=1 | Eine Fläche ist gefüllt
% code /tomato/ | Die Füllfarbe ist tomato
## Muster aus Schleifen
Ändere in jeder Runde eine Kleinigkeit, und aus einfachen Schritten wird ein Muster. `speed(0)` ist die höchste Geschwindigkeit. Mit `%` wechselst du durch eine Liste von Farben: `farben[i % 3]` ergibt immer wieder Platz 0, 1, 2.
```demo
import turtle
t = turtle.Turtle()
t.speed(0)
farben = ["red", "orange", "blue"]
for i in range(60):
    t.pencolor(farben[i % 3])  #» Reihum rot, orange, blau
    t.forward(i * 3)  #» Jede Linie ist länger als die davor
    t.left(121)  #» Knapp mehr als beim Dreieck, darum dreht es sich
```
?? Was ist `7 % 3`?
- 2
+ 1
- 0
= 3 passt zweimal in 7, Rest 1. Bei 60 Runden kommt also immer 0, 1 oder 2 heraus.
!! Zeichne eine Blume aus **12 Kreisen** mit Radius 60. Nach jedem Kreis dreht sich die Schildkröte um 30 Grad.
```start
import turtle
t = turtle.Turtle()
t.speed(0)
t.pencolor("deeppink")

```
```loesung
import turtle
t = turtle.Turtle()
t.speed(0)
t.pencolor("deeppink")
for i in range(12):
    t.circle(60)
    t.left(30)
t.hideturtle()
```
* In der Schleife stehen nur zwei Zeilen: Kreis und Drehung.
% form linie>=150 | Zwölf Kreise sind gezeichnet
% code /circle\(\s*60\s*\)/ | Radius 60
### Haus bei Sonnenschein
!! Dein erstes Bild. Baue die Szene aus dem Zielbild nach: Himmel, Wiese, Haus mit Dach und Tür, Sonne. Es muss nicht auf den Punkt genau stimmen.
~ Setze den Himmel mit `turtle.bgcolor("skyblue")`
~ Schreibe dir eine Hilfe für gefüllte Rechtecke, siehe Vorlage
~ Wiese in `"forestgreen"`, Haus in `"wheat"`, Tür in `"sienna"`
~ Das Dach ist ein gefülltes Dreieck in `"firebrick"`
~ Die Sonne ist ein gefüllter Kreis in `"gold"`
```start
import turtle
turtle.bgcolor("skyblue")
t = turtle.Turtle()
t.speed(0)
t.penup()

def rechteck(x, y, breite, hoehe, farbe):  # unten links bei x, y
    t.goto(x, y)
    t.color(farbe)
    t.begin_fill()
    for i in range(2):
        t.forward(breite)
        t.left(90)
        t.forward(hoehe)
        t.left(90)
    t.end_fill()

rechteck(-300, -240, 600, 120, "forestgreen")

```
```loesung
import turtle
turtle.bgcolor("skyblue")
t = turtle.Turtle()
t.speed(0)
t.penup()

def rechteck(x, y, breite, hoehe, farbe):  # unten links bei x, y
    t.goto(x, y)
    t.color(farbe)
    t.begin_fill()
    for i in range(2):
        t.forward(breite)
        t.left(90)
        t.forward(hoehe)
        t.left(90)
    t.end_fill()

rechteck(-300, -240, 600, 120, "forestgreen")
rechteck(-110, -150, 200, 150, "wheat")
rechteck(-35, -150, 50, 90, "sienna")
rechteck(35, -70, 36, 36, "lightcyan")
rechteck(-90, -70, 36, 36, "lightcyan")

t.goto(-130, 0)
t.color("firebrick")
t.begin_fill()
t.goto(110, 0)
t.goto(-10, 100)
t.goto(-130, 0)
t.end_fill()

t.goto(190, 110)
t.color("gold")
t.begin_fill()
t.circle(45)
t.end_fill()
t.hideturtle()
```
* Rufe die Hilfe auf wie einen eigenen Befehl: `rechteck(-110, -150, 200, 150, "wheat")`.
* Dach: `goto` zur ersten Ecke, `begin_fill()`, `goto` zu den anderen Ecken, `end_fill()`.
% form vieleck>=5 | Mindestens fünf gefüllte Flächen
% code /skyblue/ | Der Himmel ist blau
% code /firebrick/ | Das Dach ist firebrick
% code /gold[\s\S]*circle|circle/ | Die Sonne ist ein Kreis
