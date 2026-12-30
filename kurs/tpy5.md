# Fehler finden
Hier ist der Code schon da, aber kaputt. Finde den Fehler und repariere ihn.
## Es fehlt ein Zeichen
Die meisten Fehler sind winzig: eine Klammer, ein Anführungszeichen, ein Doppelpunkt. Python nennt dir die Zeile. Findest du dort nichts, schau **eine Zeile höher**, oft wurde dort etwas nicht geschlossen.
```demo
name = "Mia"
if name == "Mia":  #» Doppelpunkt nicht vergessen
    print("Hallo " + name)  #» So viele Klammern zu wie auf
```
?? Python meldet einen Fehler in Zeile 5, dort sieht aber alles gut aus. Was tust du?
+ Zeile 4 anschauen
- Zeile 5 löschen
- Das Programm noch einmal starten
= Eine offene Klammer fällt Python erst in der nächsten Zeile auf.
!! In diesem Programm fehlen drei Zeichen. Repariere es, ohne etwas anderes zu ändern.
```start
alter = 12
if alter >= 12
    print("Du darfst mitfahren"
else:
    print("Noch zu klein)
```
```loesung
alter = 12
if alter >= 12:
    print("Du darfst mitfahren")
else:
    print("Noch zu klein")
```
* Doppelpunkt, Klammer, Anführungszeichen.
% code /else:\s*print\(/ | Der else-Teil ist noch da
## Immer eins daneben
Dieser Fehler passiert jedem: Eine Schleife läuft einmal zu oft oder zu selten. Merke dir: `range(5)` geht von 0 bis 4, und das Ende bei `range(1, 5)` ist **nicht** dabei.
```demo
for i in range(1, 5):
    print(i, end=" ")  #» 1 2 3 4, ohne die 5
print()
for i in range(1, 5 + 1):  #» Mit + 1 ist die 5 dabei
    print(i, end=" ")
```
?? Du willst die Zahlen 1 bis 20. Was schreibst du?
+ `range(1, 21)`
- `range(1, 20)`
- `range(20)`
= Das Ende ist nie dabei, also eins mehr.
!! Das Programm soll 1 bis 10 zusammenzählen (55), liefert aber 45. Repariere es.
```start
summe = 0
for i in range(1, 10):
    summe += i
print(summe)
```
```loesung
summe = 0
for i in range(1, 11):
    summe += i
print(summe)
```
% code /range\(/ | Behalte die Schleife mit range
## Falsch eingerückt
In Python entscheidet die Einrückung, was zu einer Schleife gehört. Steht eine Zeile zu weit rechts, läuft sie bei jeder Runde. Python meldet dabei keinen Fehler, nur das Ergebnis ist seltsam.
```demo
summe = 0
for zahl in [3, 4, 5]:
    summe += zahl
    print("dabei:", summe)  #» Eingerückt: jede Runde
print("fertig:", summe)  #» Nicht eingerückt: einmal am Ende
```
?? Dein Ergebnis wird fünfmal ausgegeben statt einmal. Was ist wahrscheinlich?
+ `print` steht mit in der Schleife
- Die Liste ist zu lang
- `print` ist falsch geschrieben
= Alles Eingerückte wird wiederholt.
!! Der Durchschnitt soll nur einmal am Ende erscheinen. Repariere die Einrückung.
```start
noten = [2, 1, 3, 2]
summe = 0
for note in noten:
    summe += note
    print(summe / len(noten))
```
```loesung
noten = [2, 1, 3, 2]
summe = 0
for note in noten:
    summe += note
print(summe / len(noten))
```
## Der Startwert an der falschen Stelle
Setzt du den Zähler **in** der Schleife auf 0, fängt er jede Runde von vorn an. Startwerte gehören vor die Schleife.
```demo
treffer = 0  #» Einmal, vor der Schleife
for wurf in [6, 2, 6, 6]:
    if wurf == 6:
        treffer += 1
print(treffer)
```
?? Was gibt das Beispiel aus, wenn `treffer = 0` in die Schleife rutscht?
+ 1
- 3
- 0
= Nur die letzte Runde zählt, und die ist eine 6.
!! Es sollen alle geraden Zahlen gezählt werden. Der Zähler vergisst aber alles. Repariere ihn.
```start
zahlen = [4, 7, 10, 12, 3]
for z in zahlen:
    gerade = 0
    if z % 2 == 0:
        gerade += 1
print(gerade)
```
```loesung
zahlen = [4, 7, 10, 12, 3]
gerade = 0
for z in zahlen:
    if z % 2 == 0:
        gerade += 1
print(gerade)
```
## Text statt Zahl
`input()` liefert immer **Text**. Mit Text macht `+` aus "2" und "3" eine "23", und `*` wiederholt ihn. Wandle Eingaben sofort um, dann kann später nichts schiefgehen.
```demo
a = "2"
b = "3"
print(a + b)  #» Klebt zusammen: 23
print(int(a) + int(b))  #» Rechnet: 5
```
?? Was ist `"7" * 3`?
+ `"777"`
- `21`
- Ein Fehler
= Text mal Zahl wiederholt den Text.
!! Jemand gibt seinen Preis und die Menge ein. Das Programm soll den Gesamtpreis ausgeben, zum Beispiel 12 für 4 und 3. Repariere es.
```start
preis = input()
menge = input()
print(preis * int(menge))
```
```loesung
preis = int(input())
menge = int(input())
print(preis * menge)
```
% ein 4\n3 | 4 mal 3
% ein 10\n5 | 10 mal 5
## print ist nicht return
`print` zeigt etwas auf dem Bildschirm. `return` gibt etwas an den Aufrufer zurück. Fehlt das `return`, bekommt man `None`, und damit lässt sich nicht rechnen.
```demo
def doppelt(x):
    return x * 2  #» Zurückgeben

print(doppelt(4) + 1)  #» Mit dem Ergebnis geht es weiter
```
?? Eine Funktion gibt nur mit `print` aus. Was ist `ergebnis = f()`?
+ `None`
- Der ausgegebene Text
- 0
= Ohne return kommt immer None zurück.
!! `flaeche` soll das Ergebnis zurückgeben, damit man beide Zimmer zusammenzählen kann. Repariere die Funktion.
```start
def flaeche(a, b):
    print(a * b)

print(flaeche(3, 4) + flaeche(5, 2))
```
```loesung
def flaeche(a, b):
    return a * b

print(flaeche(3, 4) + flaeche(5, 2))
```
% test flaeche(2, 2) == 4 | flaeche gibt etwas zurück
## Zwei Namen, eine Liste
`b = a` kopiert eine Liste nicht. Beide Namen zeigen auf dieselbe. Änderst du b, ist a mitgeändert. Eine echte Kopie macht `a.copy()`.
```demo
a = [1, 2]
b = a  #» Nur ein zweiter Name
b.append(3)
print(a)  #» a ist auch gewachsen
c = a.copy()  #» Eigene Liste
c.append(99)
print(a)
```
?? Woran erkennst du den Fehler?
+ Eine Liste ändert sich, obwohl du sie nie angefasst hast
- Python meldet einen SyntaxError
- Die Liste ist leer
= Hier gibt es keine Fehlermeldung, nur ein falsches Ergebnis.
!! Die alte Bestenliste soll bleiben, wie sie war. Repariere das Programm mit einer Kopie.
```start
gestern = [90, 70]
heute = gestern
heute.append(100)
print(gestern)
print(heute)
```
```loesung
gestern = [90, 70]
heute = gestern.copy()
heute.append(100)
print(gestern)
print(heute)
```
## Falsche Reihenfolge bei elif
Python prüft von oben nach unten und nimmt den **ersten** Treffer. Steht die lockere Bedingung oben, kommen die strengen darunter nie dran.
```demo
punkte = 95
if punkte >= 90:  #» Das Strengste zuerst
    print("Gold")
elif punkte >= 50:
    print("Silber")
else:
    print("Bronze")
```
?? Was passiert, wenn `punkte >= 50` ganz oben steht?
+ Gold gibt es nie
- Es gibt Gold und Silber
- Python meldet einen Fehler
= 95 ist auch mindestens 50, also ist nach der ersten Prüfung Schluss.
!! Mit 95 Punkten soll „Sehr gut“ herauskommen, mit 60 „Bestanden“, sonst „Nochmal“. Bringe die Prüfungen in die richtige Reihenfolge.
```start
punkte = int(input())
if punkte >= 50:
    print("Bestanden")
elif punkte >= 90:
    print("Sehr gut")
else:
    print("Nochmal")
```
```loesung
punkte = int(input())
if punkte >= 90:
    print("Sehr gut")
elif punkte >= 50:
    print("Bestanden")
else:
    print("Nochmal")
```
% ein 95 | 95 ist sehr gut
% ein 60 | 60 ist bestanden
% ein 20 | 20 ist nochmal
## or richtig schreiben
`if farbe == "rot" or "blau":` sieht richtig aus, ist aber immer wahr. Python liest nämlich: (farbe ist rot) oder (der Text "blau"), und ein nicht leerer Text zählt als wahr. Schreibe den Vergleich zweimal oder nimm `in`.
```demo
farbe = "gelb"
print(bool(farbe == "rot" or "blau"))  #» Immer wahr!
print(farbe == "rot" or farbe == "blau")  #» Richtig
print(farbe in ("rot", "blau"))  #» Richtig und kurz
```
?? Warum ist `x == 1 or 2` immer wahr?
+ Weil die 2 allein schon als wahr zählt
- Weil x immer 1 ist
- Weil or immer wahr ist
= Alles außer 0, leer und None zählt als wahr.
!! Nur am Samstag und Sonntag ist frei. Repariere die Bedingung.
```start
tag = input()
if tag == "Samstag" or "Sonntag":
    print("Frei")
else:
    print("Schule")
```
```loesung
tag = input()
if tag in ("Samstag", "Sonntag"):
    print("Frei")
else:
    print("Schule")
```
% ein Montag | Montag ist Schule
% ein Samstag | Samstag ist frei
% ein Sonntag | Sonntag ist frei
### Kaputter Kiosk
In diesem Programm stecken fünf Fehler. Arbeite dich von oben nach unten durch und starte nach jeder Reparatur neu.
!! Der Kiosk soll den Einkauf zusammenzählen. Ab 10 Euro gibt es 10 Prozent Rabatt. Erwartet wird `Summe: 10.8`.
```start
preise = {"Eis": 2, "Cola": 3, "Pizza": 7

def summe(korb):
    for ware in korb:
        gesamt = 0
        gesamt += preise[ware]
    if gesamt > 10:
        gesamt = gesamt * 0.9
    print(gesamt)

korb = ["Eis", "Cola", "pizza"]
print("Summe:", summe(korb))
```
```loesung
preise = {"Eis": 2, "Cola": 3, "Pizza": 7}

def summe(korb):
    gesamt = 0
    for ware in korb:
        gesamt += preise[ware]
    if gesamt >= 10:
        gesamt = gesamt * 0.9
    return gesamt

korb = ["Eis", "Cola", "Pizza"]
print("Summe:", summe(korb))
```
~ Schließe die Klammer in Zeile 1
~ Setze den Startwert vor die Schleife
~ Gib das Ergebnis zurück, statt es auszugeben
~ Achte auf „ab 10“ und auf große Buchstaben
* „Ab 10“ heißt, dass die 10 dazugehört: `>=`.
% test summe(["Cola", "Pizza"]) == 9 | Genau 10 Euro bekommen auch Rabatt
% test summe(["Eis"]) == 2 | Ein Eis kostet 2

# Denkaufgaben
Kleine Rätsel zum Knobeln. Du kennst alle Befehle schon, jetzt geht es um die Idee.
## Das Muster: FizzBuzz
Diese Aufgabe kommt in vielen Vorstellungsgesprächen vor. Zähle hoch, aber sage bei jeder 3er-Zahl „Fizz“, bei jeder 5er-Zahl „Buzz“ und bei beidem „FizzBuzz“. Der Trick: **Prüfe den Sonderfall zuerst.**
```demo
for n in range(1, 7):
    if n % 2 == 0 and n % 3 == 0:  #» Beides zuerst
        print(n, "teilbar durch 2 und 3")
    elif n % 2 == 0:
        print(n, "gerade")
```
?? Warum prüft man „durch 3 und 5“ als Erstes?
+ Sonst greift schon die Prüfung für die 3
- Weil 15 die größte Zahl ist
- Das ist egal
= Bei elif gewinnt der erste Treffer.
!! Gib FizzBuzz für 1 bis 15 aus, jede Zahl oder jedes Wort in einer Zeile.
```loesung
for n in range(1, 16):
    if n % 15 == 0:
        print("FizzBuzz")
    elif n % 3 == 0:
        print("Fizz")
    elif n % 5 == 0:
        print("Buzz")
    else:
        print(n)
```
* Durch 3 und 5 teilbar heißt durch 15 teilbar.
% code /for|while/ | Benutze eine Schleife
## Ziffern einzeln anfassen
Mit `% 10` bekommst du die letzte Ziffer, mit `// 10` schneidest du sie ab. Wiederholst du das, kommst du an jede Ziffer. Kürzer geht es über Text: `for z in str(zahl)`.
```demo
zahl = 482
while zahl > 0:
    print(zahl % 10)  #» Letzte Ziffer
    zahl //= 10  #» Abschneiden
```
?? Was ist `7391 // 10`?
+ 739
- 1
- 7391
= Ganzzahlig durch 10 schneidet hinten ab.
!! Schreibe `quersumme(n)`, die alle Ziffern zusammenzählt. Gib `quersumme(98765)` aus.
```loesung
def quersumme(n):
    summe = 0
    while n > 0:
        summe += n % 10
        n //= 10
    return summe

print(quersumme(98765))
```
% test quersumme(111) == 3 | 111 hat die Quersumme 3
% test quersumme(0) == 0 | 0 hat die Quersumme 0
## Vorwärts wie rückwärts
Ein **Palindrom** liest sich von beiden Seiten gleich: Otto, Lagerregal. Vergleiche den Text mit seiner Umkehrung `t[::-1]`. Vorher alles klein machen und Leerzeichen entfernen.
```demo
wort = "Otto"
print(wort[::-1])  #» Umgedreht
print(wort == wort[::-1])  #» Großes O stört
print(wort.lower() == wort.lower()[::-1])
```
?? Warum ist `"Otto" == "Otto"[::-1]` falsch?
+ Weil ein großes O kein kleines o ist
- Weil Otto kein Palindrom ist
- Weil man Text nicht umdrehen kann
= Umgedreht steht da `ottO`.
!! Schreibe `palindrom(t)`, die True oder False liefert und Leerzeichen und Großschreibung ignoriert. Gib das Ergebnis für `"Ein Esel lese nie"` aus.
```loesung
def palindrom(t):
    t = t.lower().replace(" ", "")
    return t == t[::-1]

print(palindrom("Ein Esel lese nie"))
```
% test palindrom("Lagerregal") == True | Lagerregal ist eins
% test palindrom("Haus") == False | Haus ist keins
## Der größte gemeinsame Teiler
Vor über 2000 Jahren fand Euklid einen schnellen Weg: Teile die größere Zahl durch die kleinere und mach mit dem **Rest** weiter. Ist der Rest 0, bist du fertig.
```demo
a, b = 48, 18
while b:  #» Solange der Rest nicht 0 ist
    print(a, b)
    a, b = b, a % b  #» Rest nach hinten
print("ggT:", a)
```
?? Wozu braucht man den ggT?
+ Zum Kürzen von Brüchen
- Zum Sortieren von Listen
- Zum Runden
= 18/48 gekürzt durch 6 ist 3/8.
!! Schreibe `kuerze(z, n)`, die einen Bruch gekürzt als Tupel zurückgibt. Gib `kuerze(18, 48)` aus.
```loesung
def kuerze(z, n):
    a, b = z, n
    while b:
        a, b = b, a % b
    return z // a, n // a

print(kuerze(18, 48))
```
* Teile Zähler und Nenner durch den ggT.
% test kuerze(5, 10) == (1, 2) | 5/10 wird 1/2
% test kuerze(3, 7) == (3, 7) | 3/7 bleibt
## Fibonacci
0, 1, 1, 2, 3, 5, 8: Jede Zahl ist die Summe der beiden davor. Du brauchst dafür nur zwei Variablen, die mitwandern.
```demo
a, b = 0, 1
for _ in range(8):
    print(a, end=" ")
    a, b = b, a + b  #» Beide rücken einen Schritt weiter
```
?? Was macht `a, b = b, a + b`?
+ Rechnet erst rechts alles aus und verteilt dann
- Setzt a auf b und dann b auf 2 mal b
- Vergleicht a und b
= Python rechnet die rechte Seite komplett aus, bevor es zuweist.
!! Finde die erste Fibonacci-Zahl, die größer als 1000 ist, und gib sie aus.
```loesung
a, b = 0, 1
while a <= 1000:
    a, b = b, a + b
print(a)
```
% code /while/ | Du weißt nicht, wie viele Runden es werden, also while
## Gleiche Buchstaben
Zwei Wörter sind **Anagramme**, wenn sie aus denselben Buchstaben bestehen: Lampe und Palme. Statt lange zu vergleichen, sortierst du beide. Kommt dasselbe heraus, passt es.
```demo
print(sorted("lampe"))  #» Liste der Buchstaben in Reihenfolge
print(sorted("palme"))
print(sorted("lampe") == sorted("palme"))
```
?? Warum hilft das Sortieren?
+ Gleiche Buchstaben landen in gleicher Reihenfolge
- Es entfernt doppelte Buchstaben
- Es macht die Wörter kürzer
= Danach reicht ein einziger Vergleich.
!! Gib aus der Liste alle Wörter aus, die Anagramme von „lager“ sind.
```start
woerter = ["regal", "tiger", "large", "nagel", "egal"]
```
```loesung
woerter = ["regal", "tiger", "large", "nagel", "egal"]
for w in woerter:
    if sorted(w) == sorted("lager"):
        print(w)
```
% code /sorted|Counter/ | Vergleiche sortiert oder gezählt
## Das häufigste Zeichen
Viele Aufgaben bestehen aus zwei Schritten: erst **zählen**, dann den **Größten suchen**. `max(zaehler, key=zaehler.get)` sucht den Schlüssel mit dem größten Wert.
```demo
zaehler = {}
for z in "banane":
    zaehler[z] = zaehler.get(z, 0) + 1  #» Zählen
print(zaehler)
print(max(zaehler, key=zaehler.get))  #» Suchen
```
?? Was liefert `max(d, key=d.get)`?
+ Den Schlüssel mit dem größten Wert
- Den größten Wert
- Den letzten Schlüssel
= max läuft über die Schlüssel, get liefert den Wert zum Vergleichen.
!! Schreibe `haeufigstes(text)` für das häufigste **Wort**. Groß und klein ist egal. Gib das Ergebnis für den Satz aus.
```start
satz = "Der Hund sieht den Hund und der andere Hund bellt"
```
```loesung
satz = "Der Hund sieht den Hund und der andere Hund bellt"

def haeufigstes(text):
    z = {}
    for w in text.lower().split():
        z[w] = z.get(w, 0) + 1
    return max(z, key=z.get)

print(haeufigstes(satz))
```
% test haeufigstes("a b B") == "b" | Groß und klein zählt gleich
## Collatz: das ungelöste Rätsel
Nimm eine Zahl. Ist sie gerade, halbiere sie. Ist sie ungerade, rechne mal 3 plus 1. Wiederhole. Bisher landete **jede** Zahl irgendwann bei 1, aber niemand konnte beweisen, dass das immer so ist.
```demo
n = 6
while n != 1:
    print(n, end=" ")
    n = n // 2 if n % 2 == 0 else 3 * n + 1
print(1)
```
?? Warum steht hier `//` und nicht `/`?
+ Damit es eine ganze Zahl bleibt
- Weil es schneller tippt
- Weil / verboten ist
= `6 / 2` wäre 3.0.
!! Schreibe `schritte(n)`, die zählt, wie viele Schritte es bis zur 1 sind. Gib `schritte(27)` aus.
```loesung
def schritte(n):
    s = 0
    while n != 1:
        n = n // 2 if n % 2 == 0 else 3 * n + 1
        s += 1
    return s

print(schritte(27))
```
% test schritte(1) == 0 | Bei 1 sind es null Schritte
% test schritte(6) == 8 | Bei 6 sind es acht
## Römische Zahlen
MCMXC ist 1990. Gehe die Werte **von groß nach klein** durch und nimm jeden so oft, wie er passt. Schreibst du 900 (CM) und 4 (IV) einfach mit in die Liste, brauchst du keine Sonderregel.
```demo
rest = 27
text = ""
for wert, zeichen in [(10, "X"), (9, "IX"), (5, "V"), (4, "IV"), (1, "I")]:
    while rest >= wert:  #» So oft es passt
        text += zeichen
        rest -= wert
print(text)
```
?? Warum steht (9, "IX") in der Liste?
+ Damit aus 9 nicht VIIII wird
- Weil 9 eine Primzahl ist
- Damit es schneller geht
= Sonderfälle in die Daten zu packen macht den Code einfacher.
!! Schreibe `roemisch(n)` für Zahlen bis 3999. Gib `roemisch(1990)` aus.
```loesung
WERTE = [(1000, "M"), (900, "CM"), (500, "D"), (400, "CD"), (100, "C"), (90, "XC"),
         (50, "L"), (40, "XL"), (10, "X"), (9, "IX"), (5, "V"), (4, "IV"), (1, "I")]

def roemisch(n):
    text = ""
    for wert, zeichen in WERTE:
        while n >= wert:
            text += zeichen
            n -= wert
    return text

print(roemisch(1990))
```
% test roemisch(2024) == "MMXXIV" | 2024 ist MMXXIV
% test roemisch(49) == "XLIX" | 49 ist XLIX
### Galgenmännchen im Kopf
Eine größere Denkaufgabe: die Regeln eines ganzen Spiels.
!! Schreibe `spiel(wort, tipps)`. Die Funktion spielt Galgenmännchen: Sie gibt nach jedem Tipp das Wort mit Lücken aus, zum Beispiel `_a_s`, und liefert am Ende `"gewonnen"` oder nach 5 falschen Tipps sofort `"verloren"`. Sind alle Tipps verbraucht, gilt das auch als verloren. Rufe `print(spiel("maus", "eaxsum"))` auf.
```loesung
def spiel(wort, tipps):
    richtig = set()
    falsch = 0
    for t in tipps:
        if t in wort:
            richtig.add(t)
        else:
            falsch += 1
        print("".join(b if b in richtig else "_" for b in wort))
        if falsch == 5:
            return "verloren"
        if set(wort) <= richtig:
            return "gewonnen"
    return "verloren"

print(spiel("maus", "eaxsum"))
```
~ Merke dir richtige Buchstaben in einer Menge und zähle die falschen
~ Baue nach jedem Tipp das Wort mit Lücken
~ Prüfe danach, ob gewonnen oder verloren ist
* `"".join(...)` macht aus einzelnen Zeichen einen Text.
% egal
% enthaelt /_a_s/ | Zeigt das Wort mit Lücken
% enthaelt /gewonnen/ | Am Ende steht gewonnen
% test spiel("ei", "abcdfghei") == "verloren" | Nach fünf falschen Tipps ist Schluss
% test spiel("ei", "xei") == "gewonnen" | Mit einem falschen Tipp gewinnt man noch
% test spiel("hallo", "ha") == "verloren" | Zu wenige Tipps

# Was im Computer passiert
Ein Blick unter die Haube, mit Code zum Nachprüfen.
## Alles ist Nullen und Einsen
Ein Computer kennt nur Strom an oder aus. Eine solche Stelle heißt **Bit**, acht zusammen sind ein **Byte**. Mit einem Byte kann man bis 255 zählen, denn 2 hoch 8 sind 256 Möglichkeiten, die 0 mitgezählt.
```demo
print(2 ** 8)  #» Möglichkeiten in einem Byte
print(format(5, "08b"))  #» 5 als acht Bits
print(int("00000101", 2))  #» Und zurück
```
?? Wie viele verschiedene Werte passen in 3 Bits?
+ 8
- 3
- 6
= 2 mal 2 mal 2, von 000 bis 111.
!! Gib die Zahlen 0 bis 7 mit je drei Bits aus, untereinander von 000 bis 111.
```loesung
for i in range(8):
    print(format(i, "03b"))
```
% code /for|while|join/ | Lass die Schleife arbeiten
## Wie groß ist ein Megabyte?
1000 Byte sind ein Kilobyte (KB), 1000 KB ein Megabyte (MB), 1000 MB ein Gigabyte (GB). Computer rechnen intern lieber mit 1024, weil das 2 hoch 10 ist. Darum zeigt eine Festplatte mit 500 GB manchmal nur 465 an.
```demo
foto = 3_500_000  #» Byte
print(foto / 1000 / 1000, "MB")
print(500 * 1000**3 / 1024**3)  #» 500 GB in 1024er-Schritten
```
?? Dein Internet schafft 80 Megabit pro Sekunde. Wie viele Mega**byte** sind das?
+ 10
- 80
- 640
= Ein Byte hat 8 Bit, also durch 8 teilen.
!! Schreibe `lesbar(byte)`, die `"900 B"`, `"3.5 KB"`, `"12.0 MB"` oder GB liefert, immer in 1000er-Schritten und ab KB mit einer Stelle nach dem Punkt. Gib `lesbar(3500)` aus.
```loesung
def lesbar(byte):
    if byte < 1000:
        return f"{byte} B"
    for einheit in ["KB", "MB", "GB"]:
        byte /= 1000
        if byte < 1000 or einheit == "GB":
            return f"{byte:.1f} {einheit}"

print(lesbar(3500))
```
% test lesbar(900) == "900 B" | 900 bleiben Byte
% test lesbar(12_000_000) == "12.0 MB" | 12 Millionen sind 12.0 MB
% test lesbar(2_000_000_000) == "2.0 GB" | 2 Milliarden sind 2.0 GB
## Wie Text gespeichert wird
Jedes Zeichen hat eine Nummer, das regelt **Unicode**. Beim Speichern macht **UTF-8** daraus Bytes: ein a braucht 1 Byte, ein ä 2, ein Emoji 4. Darum ist eine Datei manchmal größer als die Zahl der Zeichen.
```demo
print("ä".encode("utf-8"))  #» Zwei Bytes
print(len("äpfel"), len("äpfel".encode("utf-8")))
print(b"\xc3\xa4".decode("utf-8"))  #» Und zurück
```
?? In einer Datei steht `Ã¤` statt ä. Was ist passiert?
+ Die Datei wurde mit der falschen Kodierung gelesen
- Die Tastatur ist kaputt
- Das ä wurde gelöscht
= Zwei Bytes wurden als zwei einzelne Zeichen gelesen.
!! Gib für jedes Wort in der Liste das Wort, die Zahl der Zeichen und die Zahl der Bytes aus, zum Beispiel `Haus 4 4`.
```start
woerter = ["Haus", "Bär", "Süßes"]
```
```loesung
woerter = ["Haus", "Bär", "Süßes"]
for w in woerter:
    print(w, len(w), len(w.encode("utf-8")))
```
% code /encode/ | Zähle die Bytes mit encode
## Farben sind drei Zahlen
Jeder Bildpunkt mischt Rot, Grün und Blau, je von 0 bis 255. `#ff8000` ist dasselbe als **Hexadezimalzahl**: zwei Zeichen pro Farbe, gezählt wird 0 bis 9 und dann a bis f.
```demo
print(int("ff", 16))  #» 255
print(format(128, "02x"))  #» 80
r, g, b = 255, 128, 0
print(f"#{r:02x}{g:02x}{b:02x}")
```
?? Welche Farbe ist `#0000ff`?
+ Blau
- Rot
- Schwarz
= Rot 0, Grün 0, Blau voll.
!! Schreibe `rgb(hex)`, die aus `"#ff8000"` das Tupel `(255, 128, 0)` macht. Gib `rgb("#ff8000")` aus.
```loesung
def rgb(hex):
    return tuple(int(hex[i:i + 2], 16) for i in (1, 3, 5))

print(rgb("#ff8000"))
```
* Schneide die Stellen 1 bis 2, 3 bis 4 und 5 bis 6 heraus.
% test rgb("#000000") == (0, 0, 0) | Schwarz
% test rgb("#0a141e") == (10, 20, 30) | Dunkles Blau
## So liest Python deinen Code
Python übersetzt deinen Text zuerst in kleine Befehle, den **Bytecode**. Den arbeitet eine virtuelle Maschine Schritt für Schritt ab. C++ wird dagegen direkt in die Sprache des Prozessors übersetzt, darum ist es schneller.
```demo
import dis

def plus(a, b):
    return a + b

dis.dis(plus)  #» Zeigt die kleinen Befehle
```
?? Wann merkt Python, dass eine Klammer fehlt?
+ Beim Übersetzen, noch bevor die erste Zeile läuft
- Erst wenn die Zeile dran ist
- Gar nicht
= Darum gibt ein Programm mit SyntaxError nicht einmal die erste Zeile aus.
!! Mit `compile(text, "x", "eval")` übersetzt Python einen Text selbst. Schreibe `gueltig(text)`, die True liefert, wenn der Text gültiges Python ist, und sonst False. Gib das Ergebnis für `"1 + 2"` und `"1 +"` aus.
```loesung
def gueltig(text):
    try:
        compile(text, "x", "eval")
        return True
    except SyntaxError:
        return False

print(gueltig("1 + 2"))
print(gueltig("1 +"))
```
* Fange den `SyntaxError` mit try und except ab.
% test gueltig("(3") == False | Offene Klammer ist ungültig
% test gueltig("len('a')") == True | Ein Aufruf ist gültig
## Objekte wohnen im Speicher
Jeder Wert liegt an einem Platz im Arbeitsspeicher. `id()` verrät eine Nummer für diesen Platz, `sys.getsizeof` seine Größe in Byte. Zwei Namen können auf denselben Platz zeigen.
```demo
import sys
a = [1, 2, 3]
b = a
print(id(a) == id(b))  #» Derselbe Platz
print(id(a) == id([1, 2, 3]))  #» Gleicher Inhalt, anderer Platz
print(sys.getsizeof([]) < sys.getsizeof(a))
```
?? Was passiert mit einem Wert, auf den kein Name mehr zeigt?
+ Python räumt ihn automatisch weg
- Er bleibt für immer
- Das Programm stürzt ab
= Das heißt Garbage Collection. In C++ musst du selbst daran denken.
!! Zeige mit `id`, dass `x += 1` bei einer Zahl einen neuen Platz ergibt, `append` bei einer Liste aber nicht. Gib zweimal aus, ob die id gleich geblieben ist: erst False, dann True.
```start
x = 1000
liste = [1]
```
```loesung
x = 1000
liste = [1]
alt = id(x)
x += 1
print(id(x) == alt)
alt = id(liste)
liste.append(2)
print(id(liste) == alt)
```
% code /append/ | Hänge mit append an
% code /id\(/ | Vergleiche mit id
## Passwörter und Hashes
Gute Seiten speichern dein Passwort nicht. Sie speichern einen **Hash**, eine Art Fingerabdruck. Aus dem Text wird immer derselbe Hash, aber aus dem Hash kommt man nicht zum Text zurück. Schon ein anderer Buchstabe ändert alles.
```demo
import hashlib
h = hashlib.sha256("geheim".encode()).hexdigest()
print(h[:16])
print(hashlib.sha256("Geheim".encode()).hexdigest()[:16])  #» Ganz anders
```
?? Wie prüft eine Seite dein Passwort, wenn sie es gar nicht kennt?
+ Sie hasht deine Eingabe und vergleicht die Hashes
- Sie rechnet den Hash zurück
- Sie fragt beim Browser nach
= Echte Seiten mischen noch einen Zufallstext dazu, das Salz, und benutzen besonders langsame Verfahren.
!! In `gespeichert` liegt ein Hash. Schreibe `stimmt(eingabe)`, die prüft, ob die Eingabe dazu passt. Gib das Ergebnis für `"hund"` und `"katze7"` aus.
```start
import hashlib
gespeichert = hashlib.sha256("katze7".encode()).hexdigest()
```
```loesung
import hashlib
gespeichert = hashlib.sha256("katze7".encode()).hexdigest()

def stimmt(eingabe):
    return hashlib.sha256(eingabe.encode()).hexdigest() == gespeichert

print(stimmt("hund"))
print(stimmt("katze7"))
```
% code /def stimmt[\s\S]*sha256/ | Hashe die Eingabe
### Mini-Computer
Zum Schluss baust du selbst einen winzigen Prozessor. Er hat einen Speicher mit Namen und arbeitet eine Liste von Befehlen ab.
!! Schreibe `rechner(programm)`. Befehle: `("setze", name, zahl)`, `("plus", name, name2)` addiert den Wert von name2 auf name, `("minus", name, zahl)`, `("springe", name, zeile)` springt zur Zeile (ab 0 gezählt), solange name größer als 0 ist, und `("zeige", name)`. Das Programm im Start rechnet 5 + 4 + 3 + 2 + 1 aus.
```start
programm = [
    ("setze", "summe", 0),
    ("setze", "i", 5),
    ("plus", "summe", "i"),
    ("minus", "i", 1),
    ("springe", "i", 2),
    ("zeige", "summe"),
]
```
```loesung
programm = [
    ("setze", "summe", 0),
    ("setze", "i", 5),
    ("plus", "summe", "i"),
    ("minus", "i", 1),
    ("springe", "i", 2),
    ("zeige", "summe"),
]

def rechner(programm):
    speicher = {}
    zeile = 0
    while zeile < len(programm):
        befehl, name, *rest = programm[zeile]
        zeile += 1
        if befehl == "setze":
            speicher[name] = rest[0]
        elif befehl == "plus":
            speicher[name] += speicher[rest[0]]
        elif befehl == "minus":
            speicher[name] -= rest[0]
        elif befehl == "springe" and speicher[name] > 0:
            zeile = rest[0]
        elif befehl == "zeige":
            print(speicher[name])
    return speicher

rechner(programm)
```
~ Lege ein dict als Speicher an und merke dir die aktuelle Zeile
~ Hole den Befehl und zähle die Zeile hoch
~ Führe jeden Befehl mit if und elif aus
~ Beim Springen änderst du die Zeile
* `befehl, name, *rest = programm[zeile]` packt den Befehl aus.
% code /while/ | Eine while-Schleife, weil gesprungen wird
% nicht /print\(\s*15\s*\)/ | Lass den Mini-Computer rechnen
