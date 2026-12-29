# Eigene Klassen
Baupläne für Dinge, die Daten **und** Verhalten haben. So sind fast alle großen Programme aufgebaut.
## Bauplan und Objekt
Eine **Klasse** ist ein Bauplan, ein **Objekt** ist das gebaute Ding. `__init__` läuft automatisch, wenn du ein Objekt baust. `self` ist das Objekt selbst: Alles, was du an `self` hängst, merkt es sich.
```demo
class Hund:
    def __init__(self, name, alter):  #» Läuft beim Bauen, self kommt immer zuerst
        self.name = name  #» Das Objekt merkt sich seinen Namen
        self.alter = alter

rex = Hund("Rex", 4)  #» Ein Hund nach Bauplan, self gibst du nicht mit an
luna = Hund("Luna", 2)
print(rex.name, luna.name)
rex.alter += 1  #» Betrifft nur Rex
print(rex.alter, luna.alter)
```
?? Wofür steht `self`?
+ Für das Objekt, um das es gerade geht
- Für die Klasse
- Für das ganze Programm
= Bei rex ist self der Rex, bei luna die Luna.
!! Baue eine Klasse `Auto` mit `marke` und `tempo`. Das Tempo ist am Anfang immer 0 und wird nicht mit angegeben. Baue ein Auto `a` der Marke `"Fiat"` und gib Marke und Tempo in einer Zeile aus.
```start
class Auto:
    def __init__(self, marke):
        
```
```loesung
class Auto:
    def __init__(self, marke):
        self.marke = marke
        self.tempo = 0

a = Auto("Fiat")
print(a.marke, a.tempo)
```
* In `__init__`: `self.marke = marke` und `self.tempo = 0`.
% test a.tempo == 0 and a.marke == "Fiat" | `a` ist ein Fiat mit Tempo 0
% test Auto("Audi").marke == "Audi" | Andere Marken gehen auch
## Methoden
Funktionen in einer Klasse heißen **Methoden**. Sie bekommen `self` und können so die Daten des Objekts lesen und verändern. Der Vorteil: Alles, was zusammengehört, steht an einem Ort.
```demo
class Konto:
    def __init__(self, besitzer):
        self.besitzer = besitzer
        self.stand = 0

    def einzahlen(self, betrag):
        self.stand += betrag  #» Ändert den Stand genau dieses Kontos

    def abheben(self, betrag):
        if betrag > self.stand:
            return False  #» Die Regel steckt in der Klasse, niemand kann sie vergessen
        self.stand -= betrag
        return True

k = Konto("Mina")
k.einzahlen(100)  #» Aufruf mit Punkt, self ist hier k
print(k.abheben(150), k.stand)
print(k.abheben(30), k.stand)
```
?? Warum prüft `abheben` selbst, ob genug Geld da ist?
+ Damit die Regel überall gilt, wo ein Konto benutzt wird
- Weil Python das verlangt
- Damit das Programm schneller ist
= Regeln gehören zu den Daten, die sie schützen.
!! Baue die Klasse `Lampe`: Am Anfang ist `an` gleich `False`. Die Methode `schalten()` dreht den Zustand um, `text()` gibt `"hell"` oder `"dunkel"` zurück.
```start
class Lampe:
    def __init__(self):
        self.an = False

lampe = Lampe()
```
```loesung
class Lampe:
    def __init__(self):
        self.an = False

    def schalten(self):
        self.an = not self.an

    def text(self):
        return "hell" if self.an else "dunkel"

lampe = Lampe()
print(lampe.text())
lampe.schalten()
print(lampe.text())
```
* Umdrehen geht mit `self.an = not self.an`.
* Kurzform für if und else in einer Zeile: `return "hell" if self.an else "dunkel"`
% egal
% test Lampe().text() == "dunkel" | Am Anfang ist es dunkel
% test (lambda l: (l.schalten(), l.text())[1])(Lampe()) == "hell" | Einmal schalten macht hell
% test (lambda l: (l.schalten(), l.schalten(), l.text())[2])(Lampe()) == "dunkel" | Zweimal schalten macht wieder dunkel
## Objekte arbeiten zusammen
Objekte können andere Objekte enthalten. Ein Rucksack hat Gegenstände, ein Team hat Spieler. Jedes Objekt kümmert sich nur um seinen Teil.
```demo
class Ding:
    def __init__(self, name, gewicht):
        self.name = name
        self.gewicht = gewicht

class Rucksack:
    def __init__(self, maximum):
        self.maximum = maximum
        self.inhalt = []  #» Eine Liste voller Ding-Objekte

    def gewicht(self):
        return sum(d.gewicht for d in self.inhalt)

    def packen(self, ding):
        if self.gewicht() + ding.gewicht > self.maximum:  #» Fragt die eigene Methode
            print(f"{ding.name} passt nicht")
        else:
            self.inhalt.append(ding)

r = Rucksack(10)
r.packen(Ding("Zelt", 7))
r.packen(Ding("Amboss", 40))
r.packen(Ding("Brot", 1))
print([d.name for d in r.inhalt], r.gewicht())
```
?? Was liegt in `r.inhalt`?
+ Objekte der Klasse Ding
- Nur die Namen
- Nur die Gewichte
= Erst d.name holt aus jedem Objekt den Namen.
!! Es gibt schon `Lied`. Baue `Playlist` mit `dazu(lied)`, `dauer()` (Summe der Sekunden) und `laengstes()` (gibt das **Lied-Objekt** mit den meisten Sekunden zurück).
```start
class Lied:
    def __init__(self, titel, sekunden):
        self.titel = titel
        self.sekunden = sekunden

class Playlist:
    

p = Playlist()
p.dazu(Lied("Regen", 180))
p.dazu(Lied("Nacht", 245))
print(p.dauer())
print(p.laengstes().titel)
```
```loesung
class Lied:
    def __init__(self, titel, sekunden):
        self.titel = titel
        self.sekunden = sekunden

class Playlist:
    def __init__(self):
        self.lieder = []

    def dazu(self, lied):
        self.lieder.append(lied)

    def dauer(self):
        return sum(l.sekunden for l in self.lieder)

    def laengstes(self):
        return max(self.lieder, key=lambda l: l.sekunden)

p = Playlist()
p.dazu(Lied("Regen", 180))
p.dazu(Lied("Nacht", 245))
print(p.dauer())
print(p.laengstes().titel)
```
* `Playlist` braucht ein `__init__` mit einer leeren Liste.
* `max(self.lieder, key=lambda l: l.sekunden)`
% test Playlist().dauer() == 0 | Eine leere Playlist dauert 0 Sekunden
## Vererbung
Eine Klasse kann von einer anderen **erben**: Sie bekommt alles und ändert nur, was anders ist. Mit `super()` rufst du die Methode der Elternklasse auf. So schreibst du Gemeinsames nur einmal.
```demo
class Tier:
    def __init__(self, name):
        self.name = name
    def laut(self):
        return "..."
    def vorstellen(self):
        print(f"{self.name} macht {self.laut()}")  #» Ruft die passende Version auf

class Katze(Tier):  #» Katze erbt von Tier
    def laut(self):  #» Ersetzt laut, alles andere bleibt
        return "Miau"

class Papagei(Tier):
    def __init__(self, name, wort):
        super().__init__(name)  #» Erst das machen, was Tier macht
        self.wort = wort
    def laut(self):
        return self.wort

for t in [Katze("Minka"), Papagei("Coco", "Pizza"), Tier("Etwas")]:
    t.vorstellen()
```
?? Was passiert, wenn `Katze` kein eigenes `laut` hätte?
+ Es gilt laut von Tier, also „...“
- Es gibt einen Fehler
- Nichts wird ausgegeben
= Was eine Klasse nicht selbst hat, sucht Python bei der Elternklasse.
!! `Gegner` ist fertig. Baue `Boss`, der von `Gegner` erbt: Er hat doppelt so viel Leben wie angegeben, und `treffer(schaden)` zieht ihm nur die Hälfte (ganzzahlig) ab.
```start
class Gegner:
    def __init__(self, name, leben):
        self.name = name
        self.leben = leben
    def treffer(self, schaden):
        self.leben -= schaden
        print(f"{self.name}: {self.leben}")

Gegner("Schleim", 20).treffer(8)
b = Boss("Drache", 100)
b.treffer(30)
```
```loesung
class Gegner:
    def __init__(self, name, leben):
        self.name = name
        self.leben = leben
    def treffer(self, schaden):
        self.leben -= schaden
        print(f"{self.name}: {self.leben}")

class Boss(Gegner):
    def __init__(self, name, leben):
        super().__init__(name, leben * 2)
    def treffer(self, schaden):
        super().treffer(schaden // 2)

Gegner("Schleim", 20).treffer(8)
b = Boss("Drache", 100)
b.treffer(30)
```
* `class Boss(Gegner):` und in `__init__` dann `super().__init__(name, leben * 2)`.
% test issubclass(Boss, Gegner) | Boss erbt von Gegner
% code /super\(\)/ | Nutze `super()`
## Magische Methoden
Methoden mit zwei Unterstrichen vorn und hinten ruft Python selbst auf. `__str__` bei `print`, `__add__` bei `+`, `__eq__` bei `==`, `__len__` bei `len`. So fühlen sich deine Objekte an wie eingebaute.
```demo
class Vektor:
    def __init__(self, x, y):
        self.x, self.y = x, y
    def __str__(self):  #» Was print anzeigt
        return f"({self.x} | {self.y})"
    def __add__(self, o):  #» Was bei + passiert
        return Vektor(self.x + o.x, self.y + o.y)
    def __eq__(self, o):  #» Was == bedeutet
        return self.x == o.x and self.y == o.y

a, b = Vektor(1, 2), Vektor(3, 4)
print(a + b)
print(a + b == Vektor(4, 6))
```
?? Was steht ohne `__str__` bei `print(a)`?
+ Etwas wie <Vektor object at 0x...>
- Eine leere Zeile
- (1 | 2)
= Python kennt dann nur Klasse und Speicherplatz.
!! Baue `Geld(euro, cent)`. `print` zeigt `3,05 €` (Cent immer zweistellig). `+` addiert richtig: 100 Cent werden zu einem Euro.
```start
class Geld:
    

print(Geld(3, 5))
print(Geld(1, 80) + Geld(2, 50))
```
```loesung
class Geld:
    def __init__(self, euro, cent):
        self.euro = euro
        self.cent = cent
    def __str__(self):
        return f"{self.euro},{self.cent:02} €"
    def __add__(self, o):
        summe = (self.euro + o.euro) * 100 + self.cent + o.cent
        return Geld(summe // 100, summe % 100)

print(Geld(3, 5))
print(Geld(1, 80) + Geld(2, 50))
```
* Zweistellig mit Null davor: `{self.cent:02}`
* Rechne alles in Cent um, dann mit `//` und `%` zurück.
% test str(Geld(0, 99) + Geld(0, 1)) == "1,00 €" | 0,99 € + 0,01 € ergibt 1,00 €
### Arena
!! Ein Kampf in Runden. Baue die Klassen `Kaempfer`, `Ritter` und `Magier` und lass sie gegeneinander antreten. Alles ist fest vorgegeben, damit das Ergebnis immer gleich ist.
~ `Kaempfer(name, leben, kraft)` mit `lebt()` und `angriff(gegner)`, das dem Gegner `kraft` Schaden macht
~ `Ritter`: Schaden, den er bekommt, ist um 3 kleiner (nie unter 0)
~ `Magier`: Jeder dritte Angriff macht dreifachen Schaden
~ Jeder Angriff meldet: `Merlin trifft Bors: 40 -> 33`
~ Abwechselnd, der Magier beginnt, bis einer 0 Leben hat. Dann: `Bors gewinnt!`
```start
class Kaempfer:
    def __init__(self, name, leben, kraft):
        self.name, self.leben, self.kraft = name, leben, kraft


a = Magier("Merlin", 30, 10)
b = Ritter("Bors", 40, 8)
```
```loesung
class Kaempfer:
    def __init__(self, name, leben, kraft):
        self.name, self.leben, self.kraft = name, leben, kraft

    def lebt(self):
        return self.leben > 0

    def schaden(self):
        return self.kraft

    def treffer(self, schaden):
        self.leben = max(0, self.leben - schaden)

    def angriff(self, gegner):
        vorher = gegner.leben
        gegner.treffer(self.schaden())
        print(f"{self.name} trifft {gegner.name}: {vorher} -> {gegner.leben}")

class Ritter(Kaempfer):
    def treffer(self, schaden):
        super().treffer(max(0, schaden - 3))

class Magier(Kaempfer):
    def __init__(self, name, leben, kraft):
        super().__init__(name, leben, kraft)
        self.nummer = 0

    def schaden(self):
        self.nummer += 1
        return self.kraft * 3 if self.nummer % 3 == 0 else self.kraft

a = Magier("Merlin", 30, 10)
b = Ritter("Bors", 40, 8)
while True:
    a.angriff(b)
    if not b.lebt():
        print(f"{a.name} gewinnt!")
        break
    a, b = b, a
```
* Teile den Angriff auf: `schaden()` sagt, wie viel ausgeteilt wird, `treffer(schaden)` sagt, wie viel ankommt. Dann muss jede Klasse nur eine Methode ändern.
* Rollen tauschen: `a, b = b, a`
% code /class\s+Ritter\s*\(\s*Kaempfer/ | Ritter erbt von Kaempfer
% code /class\s+Magier\s*\(\s*Kaempfer/ | Magier erbt von Kaempfer

# Spiele in 2D | art 2d
Mit pygame baust du echte Spiele: Fenster, Tasten, Bewegung, Zusammenstöße.
## Fenster und Formen
Jedes pygame-Programm hat denselben Rahmen: Fenster öffnen, dann eine Schleife, die ein Bild nach dem anderen malt. Der Punkt `(0, 0)` ist **oben links**, `y` wächst nach **unten**. Farben sind drei Zahlen von 0 bis 255: Rot, Grün, Blau.
```demo
import pygame
pygame.init()
bild = pygame.display.set_mode((640, 360))  #» Fenster, 640 breit und 360 hoch
while True:
    for e in pygame.event.get():
        if e.type == pygame.QUIT:  #» Fenster zu: Schluss
            raise SystemExit
    bild.fill((20, 30, 60))  #» Alles mit einer Farbe übermalen
    pygame.draw.rect(bild, (255, 200, 0), (50, 80, 120, 60))  #» x, y, Breite, Höhe
    pygame.draw.circle(bild, (255, 80, 80), (400, 180), 50)  #» Mitte und Radius
    pygame.draw.line(bild, (255, 255, 255), (0, 300), (640, 300), 4)
    pygame.display.flip()  #» Erst jetzt wird das fertige Bild gezeigt
```
?? Wo liegt der Punkt `(0, 360)` in diesem Fenster?
- Oben links
+ Unten links
- Oben rechts
= x ist 0, also ganz links, y ist die volle Höhe, also ganz unten.
!! Male eine Ampel: ein dunkles Rechteck und darin drei Kreise, von oben nach unten Rot, Gelb, Grün.
```start
import pygame
pygame.init()
bild = pygame.display.set_mode((640, 360))
while True:
    for e in pygame.event.get():
        if e.type == pygame.QUIT:
            raise SystemExit
    bild.fill((190, 220, 240))
    pygame.draw.rect(bild, (40, 40, 45), (260, 30, 120, 300))

    pygame.display.flip()
```
```loesung
import pygame
pygame.init()
bild = pygame.display.set_mode((640, 360))
while True:
    for e in pygame.event.get():
        if e.type == pygame.QUIT:
            raise SystemExit
    bild.fill((190, 220, 240))
    pygame.draw.rect(bild, (40, 40, 45), (260, 30, 120, 300))
    pygame.draw.circle(bild, (230, 50, 40), (320, 85), 40)
    pygame.draw.circle(bild, (250, 200, 30), (320, 180), 40)
    pygame.draw.circle(bild, (40, 190, 90), (320, 275), 40)
    pygame.display.flip()
```
* Alle drei Kreise haben x gleich 320, nur y ändert sich.
% form rechteck>=1 | Das Gehäuse ist da
% form kreis>=3 | Drei Lichter
## Bewegung
Bewegung ist eine Täuschung: Du malst 60 Bilder pro Sekunde, und in jedem ist die Figur ein kleines Stück weiter. Die Position steht in einer Variable **vor** der Schleife, geändert wird sie **in** der Schleife.
```demo
import pygame
pygame.init()
bild = pygame.display.set_mode((640, 360))
uhr = pygame.time.Clock()
x, vx = 50, 5  #» Ort und Geschwindigkeit, vor der Schleife
while True:
    for e in pygame.event.get():
        if e.type == pygame.QUIT:
            raise SystemExit
    x += vx  #» Jedes Bild 5 Pixel weiter
    if x > 610 or x < 30:
        vx = -vx  #» Am Rand umdrehen
    bild.fill((15, 20, 35))  #» Altes Bild wegwischen
    pygame.draw.circle(bild, (255, 180, 0), (x, 180), 30)
    pygame.display.flip()
    uhr.tick(60)  #» Höchstens 60 Bilder pro Sekunde
```
?? Was sieht man ohne `bild.fill(...)` in der Schleife?
+ Der Ball zieht eine Spur hinter sich her
- Nichts
- Der Ball bleibt stehen
= Die alten Kreise bleiben stehen, wenn du sie nicht übermalst.
!! Der Ball soll an **allen vier** Rändern abprallen. Gib ihm dafür auch eine Geschwindigkeit `vy`.
```start
import pygame
pygame.init()
bild = pygame.display.set_mode((640, 360))
uhr = pygame.time.Clock()
x, y = 100, 80
vx = 6
while True:
    for e in pygame.event.get():
        if e.type == pygame.QUIT:
            raise SystemExit
    x += vx
    if x > 615 or x < 25:
        vx = -vx
    bild.fill((15, 20, 35))
    pygame.draw.circle(bild, (90, 220, 180), (x, y), 25)
    pygame.display.flip()
    uhr.tick(60)
```
```loesung
import pygame
pygame.init()
bild = pygame.display.set_mode((640, 360))
uhr = pygame.time.Clock()
x, y = 100, 80
vx, vy = 6, 5
while True:
    for e in pygame.event.get():
        if e.type == pygame.QUIT:
            raise SystemExit
    x += vx
    y += vy
    if x > 615 or x < 25:
        vx = -vx
    if y > 335 or y < 25:
        vy = -vy
    bild.fill((15, 20, 35))
    pygame.draw.circle(bild, (90, 220, 180), (x, y), 25)
    pygame.display.flip()
    uhr.tick(60)
```
* Für y gilt dasselbe wie für x, nur mit der Höhe 360.
% bewegt | Der Ball bewegt sich
% szene frames:40
% test y > 90 | Er bewegt sich auch nach unten
% szene frames:400
% test 0 <= y <= 360 and 0 <= x <= 640 | Er bleibt im Fenster
## Tasten
`pygame.key.get_pressed()` sagt dir, welche Tasten **gerade gedrückt** sind. Das passt für Bewegung. Für einzelne Drücke, etwa einen Schuss, nimmst du das Ereignis `KEYDOWN`.
```demo
import pygame
pygame.init()
bild = pygame.display.set_mode((640, 360))
uhr = pygame.time.Clock()
x, y, farbe = 300, 160, (255, 255, 255)
while True:
    for e in pygame.event.get():
        if e.type == pygame.QUIT:
            raise SystemExit
        if e.type == pygame.KEYDOWN and e.key == pygame.K_SPACE:  #» Einmal pro Druck
            farbe = (255, 90, 90)
    tasten = pygame.key.get_pressed()
    if tasten[pygame.K_LEFT]:  #» Solange gedrückt
        x -= 5
    if tasten[pygame.K_RIGHT]:
        x += 5
    bild.fill((30, 60, 50))
    pygame.draw.rect(bild, farbe, (x, y, 40, 40))
    pygame.display.flip()
    uhr.tick(60)
```
?? Womit steuerst du flüssiges Laufen?
+ pygame.key.get_pressed()
- KEYDOWN
- input()
= KEYDOWN kommt nur einmal pro Druck.
!! Steuere das Raumschiff mit allen vier Pfeiltasten. Es darf das Fenster nicht verlassen.
```start
import pygame
pygame.init()
bild = pygame.display.set_mode((640, 360))
uhr = pygame.time.Clock()
x, y = 320, 180
while True:
    for e in pygame.event.get():
        if e.type == pygame.QUIT:
            raise SystemExit
    tasten = pygame.key.get_pressed()

    bild.fill((10, 10, 30))
    pygame.draw.polygon(bild, (120, 200, 255), [(x, y - 22), (x - 18, y + 18), (x + 18, y + 18)])
    pygame.display.flip()
    uhr.tick(60)
```
```loesung
import pygame
pygame.init()
bild = pygame.display.set_mode((640, 360))
uhr = pygame.time.Clock()
x, y = 320, 180
while True:
    for e in pygame.event.get():
        if e.type == pygame.QUIT:
            raise SystemExit
    tasten = pygame.key.get_pressed()
    if tasten[pygame.K_LEFT]:
        x -= 6
    if tasten[pygame.K_RIGHT]:
        x += 6
    if tasten[pygame.K_UP]:
        y -= 6
    if tasten[pygame.K_DOWN]:
        y += 6
    x = max(20, min(620, x))
    y = max(20, min(340, y))
    bild.fill((10, 10, 30))
    pygame.draw.polygon(bild, (120, 200, 255), [(x, y - 22), (x - 18, y + 18), (x + 18, y + 18)])
    pygame.display.flip()
    uhr.tick(60)
```
* Vier `if` untereinander, dann `x = max(20, min(620, x))` als Grenze.
% taste LEFT,RIGHT,UP,DOWN
% szene RIGHT:1-300 DOWN:1-300 frames:300
% test x <= 640 and y <= 360 | Es bleibt im Fenster
## Zusammenstöße
Ein `pygame.Rect` ist ein Rechteck mit eingebauter Intelligenz: Es kennt seine Mitte und Kanten (`center`, `left`, `bottom`) und kann mit `colliderect` fragen, ob es ein anderes berührt. Damit prüfst du fast jede Berührung im Spiel.
```demo
import pygame
pygame.init()
bild = pygame.display.set_mode((640, 360))
uhr = pygame.time.Clock()
figur = pygame.Rect(20, 160, 40, 40)
wand = pygame.Rect(400, 100, 60, 160)
while True:
    for e in pygame.event.get():
        if e.type == pygame.QUIT:
            raise SystemExit
    figur.x += 3
    if figur.colliderect(wand):  #» Berühren sie sich?
        figur.right = wand.left  #» Genau an die Wand stellen
    bild.fill((40, 42, 54))
    pygame.draw.rect(bild, (100, 110, 130), wand)
    pygame.draw.rect(bild, (80, 250, 123), figur)
    pygame.display.flip()
    uhr.tick(60)
```
?? Was macht `figur.center = (100, 100)`?
+ Es verschiebt das Rechteck, bis seine Mitte dort liegt
- Es ändert die Größe
- Es prüft, ob die Mitte dort liegt
= Alle Kanten und Punkte lassen sich lesen und setzen.
!! Berührt die Figur die Münze, springt die Münze an eine zufällige Stelle und `punkte` steigt um 1.
```start
import pygame, random
pygame.init()
bild = pygame.display.set_mode((640, 360))
uhr = pygame.time.Clock()
figur = pygame.Rect(100, 160, 40, 40)
muenze = pygame.Rect(300, 165, 28, 28)
punkte = 0
while True:
    for e in pygame.event.get():
        if e.type == pygame.QUIT:
            raise SystemExit
    t = pygame.key.get_pressed()
    figur.x += (t[pygame.K_RIGHT] - t[pygame.K_LEFT]) * 6
    figur.y += (t[pygame.K_DOWN] - t[pygame.K_UP]) * 6

    bild.fill((25, 70, 55))
    pygame.draw.ellipse(bild, (255, 205, 60), muenze)
    pygame.draw.rect(bild, (240, 240, 240), figur, border_radius=8)
    pygame.display.flip()
    uhr.tick(60)
```
```loesung
import pygame, random
pygame.init()
bild = pygame.display.set_mode((640, 360))
uhr = pygame.time.Clock()
figur = pygame.Rect(100, 160, 40, 40)
muenze = pygame.Rect(300, 165, 28, 28)
punkte = 0
while True:
    for e in pygame.event.get():
        if e.type == pygame.QUIT:
            raise SystemExit
    t = pygame.key.get_pressed()
    figur.x += (t[pygame.K_RIGHT] - t[pygame.K_LEFT]) * 6
    figur.y += (t[pygame.K_DOWN] - t[pygame.K_UP]) * 6
    if figur.colliderect(muenze):
        punkte += 1
        muenze.topleft = (random.randint(0, 612), random.randint(0, 332))
    bild.fill((25, 70, 55))
    pygame.draw.ellipse(bild, (255, 205, 60), muenze)
    pygame.draw.rect(bild, (240, 240, 240), figur, border_radius=8)
    pygame.display.flip()
    uhr.tick(60)
```
* `if figur.colliderect(muenze):`, dann Punkte hoch und `muenze.topleft` neu setzen.
% szene RIGHT:2-40 frames:60
% test punkte >= 1 | Einsammeln zählt
% test (muenze.x, muenze.y) != (300, 165) | Die Münze ist umgezogen
% szene frames:30
% test punkte == 0 | Ohne Berührung gibt es keine Punkte
## Viele Gegner
Viele gleiche Dinge gehören in eine Liste. In jedem Bild gehst du die Liste durch und bewegst alle. Willst du dabei löschen, baue die Liste neu und behalte nur, was bleiben soll.
```demo
import pygame, random
pygame.init()
bild = pygame.display.set_mode((640, 360))
uhr = pygame.time.Clock()
tropfen = []
while True:
    for e in pygame.event.get():
        if e.type == pygame.QUIT:
            raise SystemExit
    tropfen.append([random.randint(0, 640), 0, random.randint(4, 9)])  #» x, y, Tempo
    for t in tropfen:
        t[1] += t[2]  #» Jeder fällt mit eigenem Tempo
    tropfen = [t for t in tropfen if t[1] < 360]  #» Nur behalten, was noch zu sehen ist
    bild.fill((30, 35, 50))
    for x, y, v in tropfen:
        pygame.draw.line(bild, (120, 170, 255), (x, y), (x, y + v * 2), 2)
    pygame.display.flip()
    uhr.tick(60)
```
?? Warum löscht man alte Tropfen?
+ Sonst wird die Liste endlos lang und das Spiel langsam
- Sonst fallen sie nach oben
- Das ist nur Deko
= Auch unsichtbare Dinge kosten Rechenzeit.
!! Alle 20 Bilder soll ein neuer Asteroid oben erscheinen (x zufällig), alle fallen mit Tempo 4. Wer unten raus ist, verschwindet aus der Liste.
```start
import pygame, random
pygame.init()
bild = pygame.display.set_mode((640, 360))
uhr = pygame.time.Clock()
asteroiden = []
zaehler = 0
while True:
    for e in pygame.event.get():
        if e.type == pygame.QUIT:
            raise SystemExit
    zaehler += 1

    bild.fill((8, 8, 20))
    for a in asteroiden:
        pygame.draw.circle(bild, (150, 140, 130), a.center, 18)
    pygame.display.flip()
    uhr.tick(60)
```
```loesung
import pygame, random
pygame.init()
bild = pygame.display.set_mode((640, 360))
uhr = pygame.time.Clock()
asteroiden = []
zaehler = 0
while True:
    for e in pygame.event.get():
        if e.type == pygame.QUIT:
            raise SystemExit
    zaehler += 1
    if zaehler % 20 == 0:
        asteroiden.append(pygame.Rect(random.randint(0, 604), -36, 36, 36))
    for a in asteroiden:
        a.y += 4
    asteroiden = [a for a in asteroiden if a.y < 360]
    bild.fill((8, 8, 20))
    for a in asteroiden:
        pygame.draw.circle(bild, (150, 140, 130), a.center, 18)
    pygame.display.flip()
    uhr.tick(60)
```
* Alle 20 Bilder: `if zaehler % 20 == 0:`
* Ein neuer Asteroid ist ein `pygame.Rect(random.randint(0, 604), -36, 36, 36)`.
% szene frames:70
% test len(asteroiden) == 3 | Nach 69 Bildern gibt es drei
% szene frames:600
% test len(asteroiden) < 12 | Alte Asteroiden werden entfernt
% test all(a.y < 400 for a in asteroiden) | Unten ist keiner übrig
% bild frames:180
## Schrift und Punkte
Text wird erst gerendert, also in ein kleines Bild verwandelt, und dann mit `blit` auf das Fenster geklebt. Das Bild muss neu gerendert werden, wenn sich der Text ändert.
```demo
import pygame
pygame.init()
bild = pygame.display.set_mode((640, 360))
uhr = pygame.time.Clock()
schrift = pygame.font.Font(None, 60)  #» None ist die Standardschrift, 60 die Größe
start = pygame.time.get_ticks()
while True:
    for e in pygame.event.get():
        if e.type == pygame.QUIT:
            raise SystemExit
    sekunden = (pygame.time.get_ticks() - start) / 1000  #» Millisekunden seit Start
    text = schrift.render(f"Zeit: {sekunden:.1f}", True, (255, 255, 255))
    bild.fill((60, 30, 80))
    bild.blit(text, text.get_rect(center=(320, 180)))  #» Genau in die Mitte kleben
    pygame.display.flip()
    uhr.tick(60)
```
?? Was bedeutet `{sekunden:.1f}`?
+ Eine Stelle nach dem Komma
- Zehnmal schneller
- Genau 1 Sekunde
= .1f rundet auf eine Nachkommastelle, .2f auf zwei.
!! Zähle, wie oft die Leertaste gedrückt wurde, und zeige oben links `Klicks: 0`.
```start
import pygame
pygame.init()
bild = pygame.display.set_mode((640, 360))
uhr = pygame.time.Clock()
schrift = pygame.font.Font(None, 48)
klicks = 0
while True:
    for e in pygame.event.get():
        if e.type == pygame.QUIT:
            raise SystemExit

    bild.fill((20, 80, 90))

    pygame.display.flip()
    uhr.tick(60)
```
```loesung
import pygame
pygame.init()
bild = pygame.display.set_mode((640, 360))
uhr = pygame.time.Clock()
schrift = pygame.font.Font(None, 48)
klicks = 0
while True:
    for e in pygame.event.get():
        if e.type == pygame.QUIT:
            raise SystemExit
        if e.type == pygame.KEYDOWN and e.key == pygame.K_SPACE:
            klicks += 1
    bild.fill((20, 80, 90))
    bild.blit(schrift.render(f"Klicks: {klicks}", True, (255, 255, 255)), (20, 20))
    pygame.display.flip()
    uhr.tick(60)
```
* Der Druck kommt als `KEYDOWN` in der Ereignis-Schleife an.
% text /Klicks: 0/ | Am Anfang steht `Klicks: 0`
% szene SPACE:5-8 SPACE:15-18 SPACE:25-40 frames:60
% text /Klicks: 3/ | Drei Drücke ergeben `Klicks: 3`
% bild SPACE:5-8 SPACE:15-18 SPACE:25-40 frames:60
## Schwerkraft
Springen klingt schwer, sind aber drei Zeilen: Jedes Bild wird die Geschwindigkeit nach unten etwas größer (**Schwerkraft**), dann bewegt sie die Figur. Springen heißt: einmal kräftig nach oben, der Rest passiert von allein. Oben ist Minus!
```demo
import pygame
pygame.init()
bild = pygame.display.set_mode((640, 360))
uhr = pygame.time.Clock()
y, vy = 60, 0
while True:
    for e in pygame.event.get():
        if e.type == pygame.QUIT:
            raise SystemExit
    vy += 0.6  #» Die Schwerkraft zieht jedes Bild ein bisschen mehr
    y += vy  #» Erst die Geschwindigkeit ändern, dann den Ort
    if y > 280:  #» Boden erreicht
        y = 280
        vy = -vy * 0.8  #» Hüpft zurück, verliert dabei Schwung
    bild.fill((255, 245, 225))
    pygame.draw.rect(bild, (120, 90, 60), (0, 300, 640, 60))
    pygame.draw.circle(bild, (225, 70, 60), (320, y), 20)
    pygame.display.flip()
    uhr.tick(60)
```
?? Die Figur steht auf dem Boden. Wie lässt du sie springen?
+ vy = -12
- vy = 12
- y = 0
= Minus geht nach oben. Danach holt die Schwerkraft sie zurück.
!! Bau einen Springer: Schwerkraft 0.7, Boden bei `figur.bottom = 300`. Die Leertaste gibt `vy = -13`, aber **nur, wenn die Figur am Boden steht**.
```start
import pygame
pygame.init()
bild = pygame.display.set_mode((640, 360))
uhr = pygame.time.Clock()
figur = pygame.Rect(300, 100, 36, 48)
vy = 0
am_boden = False
while True:
    for e in pygame.event.get():
        if e.type == pygame.QUIT:
            raise SystemExit

    bild.fill((140, 205, 245))
    pygame.draw.rect(bild, (90, 170, 80), (0, 300, 640, 60))
    pygame.draw.rect(bild, (60, 60, 90), figur, border_radius=6)
    pygame.display.flip()
    uhr.tick(60)
```
```loesung
import pygame
pygame.init()
bild = pygame.display.set_mode((640, 360))
uhr = pygame.time.Clock()
figur = pygame.Rect(300, 100, 36, 48)
vy = 0
am_boden = False
while True:
    for e in pygame.event.get():
        if e.type == pygame.QUIT:
            raise SystemExit
        if e.type == pygame.KEYDOWN and e.key == pygame.K_SPACE and am_boden:
            vy = -13
    vy += 0.7
    figur.y += vy
    am_boden = figur.bottom >= 300
    if am_boden:
        figur.bottom = 300
        vy = 0
    bild.fill((140, 205, 245))
    pygame.draw.rect(bild, (90, 170, 80), (0, 300, 640, 60))
    pygame.draw.rect(bild, (60, 60, 90), figur, border_radius=6)
    pygame.display.flip()
    uhr.tick(60)
```
* Reihenfolge: `vy += 0.7`, `figur.y += vy`, dann Boden prüfen.
% szene frames:90
% test figur.bottom == 300 | Die Figur landet auf dem Boden
% szene SPACE:60-63 frames:75
% test figur.bottom < 260 | Die Leertaste lässt sie springen
% szene SPACE:60-62 SPACE:66-68 SPACE:72-74 SPACE:78-80 frames:130
% test figur.bottom == 300 | In der Luft kann man nicht nochmal springen
% bild SPACE:60-63 frames:78
### Sternenfänger
!! Dein erstes komplettes Spiel. Ein Korb unten fängt fallende Sterne. Links und rechts steuern. Gefangen gibt einen Punkt, drei verpasste Sterne beenden das Spiel.
~ Korb: `pygame.Rect`, bewegt sich mit den Pfeiltasten und bleibt im Fenster
~ Alle 45 Bilder fällt ein neuer Stern mit zufälligem x
~ Gefangen: `punkte` steigt. Unten raus: `leben` sinkt (Start bei 3)
~ Oben links steht `Punkte: 0`, oben rechts `Leben: 3`
~ Bei 0 Leben steht groß `Vorbei` da und nichts fällt mehr
```start
import pygame, random
pygame.init()
bild = pygame.display.set_mode((640, 400))
uhr = pygame.time.Clock()
schrift = pygame.font.Font(None, 40)
gross = pygame.font.Font(None, 110)
korb = pygame.Rect(270, 350, 100, 28)
sterne = []
punkte, leben, bilder = 0, 3, 0

while True:
    for e in pygame.event.get():
        if e.type == pygame.QUIT:
            raise SystemExit

    pygame.display.flip()
    uhr.tick(60)
```
```loesung
import pygame, random, math
pygame.init()
bild = pygame.display.set_mode((640, 400))
uhr = pygame.time.Clock()
schrift = pygame.font.Font(None, 40)
gross = pygame.font.Font(None, 110)
korb = pygame.Rect(270, 350, 100, 28)
sterne = []
punkte, leben, bilder = 0, 3, 0
himmel = [(random.randint(0, 640), random.randint(0, 330), random.randint(1, 2)) for _ in range(60)]

def stern(x, y, r, farbe):
    ecken = []
    for i in range(10):
        radius = r if i % 2 == 0 else r * 0.45
        winkel = math.radians(i * 36 - 90)
        ecken.append((x + math.cos(winkel) * radius, y + math.sin(winkel) * radius))
    pygame.draw.polygon(bild, farbe, ecken)

while True:
    for e in pygame.event.get():
        if e.type == pygame.QUIT:
            raise SystemExit
    if leben > 0:
        bilder += 1
        t = pygame.key.get_pressed()
        korb.x += (t[pygame.K_RIGHT] - t[pygame.K_LEFT]) * 8
        korb.x = max(0, min(540, korb.x))
        if bilder % 45 == 0:
            sterne.append(pygame.Rect(random.randint(0, 606), -34, 34, 34))
        for s in sterne[:]:
            s.y += 4
            if s.colliderect(korb):
                sterne.remove(s)
                punkte += 1
            elif s.y > 400:
                sterne.remove(s)
                leben -= 1

    bild.fill((18, 20, 48))
    for x, y, r in himmel:
        pygame.draw.circle(bild, (110, 115, 160), (x, y), r)
    pygame.draw.rect(bild, (38, 60, 70), (0, 378, 640, 22))
    for s in sterne:
        stern(s.centerx, s.centery, 18, (255, 214, 70))
    pygame.draw.rect(bild, (190, 110, 60), korb, border_radius=8)
    pygame.draw.rect(bild, (235, 160, 95), (korb.x, korb.y, korb.w, 8), border_radius=4)
    bild.blit(schrift.render(f"Punkte: {punkte}", True, (255, 255, 255)), (16, 12))
    text = schrift.render(f"Leben: {leben}", True, (255, 255, 255))
    bild.blit(text, (624 - text.get_width(), 12))
    if leben <= 0:
        text = gross.render("Vorbei", True, (255, 120, 100))
        bild.blit(text, text.get_rect(center=(320, 190)))
    pygame.display.flip()
    uhr.tick(60)
```
* Gehe beim Löschen durch eine Kopie der Liste: `for s in sterne[:]:`
* Alles, was sich bewegt, gehört in ein `if leben > 0:`.
% text /Punkte: 0/ | Die Punkte stehen da
% text /Leben: 3/ | Die Leben stehen da
% taste LEFT,RIGHT
% szene LEFT:1-200 frames:200
% test korb.left >= 0 | Der Korb bleibt im Fenster
% szene frames:800
% test punkte + (3 - leben) > 0 | Sterne werden gefangen oder verpasst
% szene LEFT:1-3000 frames:2500
% text /Vorbei/ | Nach drei verpassten Sternen ist es vorbei
% test leben == 0 | Die Leben enden bei 0
% bild RIGHT:60-80 frames:210

# Denken wie ein Profi
Fehler abfangen, Probleme zerlegen, schnelle Verfahren wählen.
## Fehler abfangen
Manche Fehler kannst du nicht verhindern, etwa wenn jemand „acht“ statt 8 tippt. Mit `try` versuchst du etwas, `except` springt ein, wenn es schiefgeht. Nenne immer den **genauen** Fehler, sonst versteckst du echte Tippfehler.
```demo
def lies_zahl(text):
    try:
        return int(text)  #» Kann schiefgehen
    except ValueError:  #» Nur dieser Fehler wird abgefangen
        print(f"'{text}' ist keine Zahl")
        return None

print(lies_zahl("42"))
print(lies_zahl("acht"))

def teile(a, b):
    if b == 0:
        raise ValueError("Durch 0 geht nicht")  #» Selbst einen Fehler auslösen
    return a / b

try:
    teile(1, 0)
except ValueError as f:  #» f ist der Fehler mit seinem Text
    print("Abgefangen:", f)
finally:
    print("Das kommt immer")  #» Egal, ob es geklappt hat
```
?? Warum ist `except:` ohne Fehlernamen schlecht?
+ Es verschluckt auch Fehler, die du sehen willst
- Es ist langsamer
- Python erlaubt es nicht
= Ein Tippfehler im try-Block würde einfach verschwinden.
!! Frag so lange mit `Zahl: `, bis eine ganze Zahl kommt. Bei Unsinn gib `Nochmal` aus. Dann gib das Doppelte aus.
```start
while True:
    text = input("Zahl: ")
```
```loesung
while True:
    text = input("Zahl: ")
    try:
        zahl = int(text)
        break
    except ValueError:
        print("Nochmal")
print(zahl * 2)
```
* Klappt `int(text)`, dann `break`. Sonst kommt `except ValueError`.
% ein hallo\n3,5\n21
% ein 7
% code /except\s+ValueError/ | Fange genau `ValueError` ab
## Rekursion
Eine Funktion darf sich **selbst** aufrufen. Das passt, wenn ein Problem aus kleineren Kopien von sich besteht. Wichtig sind zwei Teile: ein **Ende**, bei dem Schluss ist, und ein Schritt, der das Problem kleiner macht.
```demo
def fakultaet(n):
    if n <= 1:  #» Das Ende, ohne es liefe die Funktion ewig weiter
        return 1
    return n * fakultaet(n - 1)  #» Dasselbe Problem, eins kleiner

print(fakultaet(5))

def zeig(baum, tiefe=0):
    for name, inhalt in baum.items():
        print("  " * tiefe + name)
        zeig(inhalt, tiefe + 1)  #» Ordner im Ordner im Ordner

zeig({"Bilder": {"Urlaub": {"Strand": {}}, "Katze": {}}, "Musik": {}})
```
?? Was passiert ohne die Zeile `if n <= 1`?
+ Die Funktion ruft sich auf, bis Python mit RecursionError abbricht
- Das Ergebnis ist 0
- Gar nichts
= Sie hört nie auf und jeder Aufruf braucht Speicher.
!! Schreibe `summe(liste)` für verschachtelte Listen: `summe([1, [2, 3], [4, [5]]])` ist 15. Tipp: `isinstance(x, list)` fragt, ob `x` eine Liste ist.
```start
def summe(liste):
    

print(summe([1, [2, 3], [4, [5]]]))
```
```loesung
def summe(liste):
    gesamt = 0
    for x in liste:
        if isinstance(x, list):
            gesamt += summe(x)
        else:
            gesamt += x
    return gesamt

print(summe([1, [2, 3], [4, [5]]]))
```
* Ist der Eintrag eine Liste, rufe `summe` für ihn auf. Sonst zähle ihn dazu.
% test summe([]) == 0 | Eine leere Liste ergibt 0
% test summe([[[[7]]], 1]) == 8 | Auch tief verschachtelt
## Suchen wie im Lexikon
In einer **sortierten** Liste suchst du nicht von vorn. Schau in die Mitte: Ist der Wert zu groß, wirf die rechte Hälfte weg, sonst die linke. So brauchst du für eine Million Einträge nur etwa 20 Schritte. Das heißt **binäre Suche**.
```demo
def suche(liste, ziel):
    links, rechts, schritte = 0, len(liste) - 1, 0
    while links <= rechts:  #» Solange noch etwas übrig ist
        schritte += 1
        mitte = (links + rechts) // 2
        if liste[mitte] == ziel:
            return mitte, schritte
        if liste[mitte] < ziel:
            links = mitte + 1  #» Linke Hälfte fällt weg
        else:
            rechts = mitte - 1  #» Rechte Hälfte fällt weg
    return -1, schritte

zahlen = list(range(0, 2000000, 2))  #» Eine Million gerade Zahlen
print(suche(zahlen, 1234568))
print(suche(zahlen, 7))
```
?? Was muss für die binäre Suche gelten?
+ Die Liste ist sortiert
- Alle Zahlen sind gerade
- Die Liste ist kurz
= Nur dann weiß man, in welcher Hälfte der Wert liegt.
!! Schreibe `wurzel(n)`: die größte ganze Zahl, deren Quadrat höchstens `n` ist. Nutze die Halbierung, denn `n` kann riesig sein.
```start
def wurzel(n):
    links, rechts = 0, n
    

print(wurzel(17))
print(wurzel(10**30))
```
```loesung
def wurzel(n):
    links, rechts = 0, n
    while links <= rechts:
        mitte = (links + rechts) // 2
        if mitte * mitte <= n:
            beste = mitte
            links = mitte + 1
        else:
            rechts = mitte - 1
    return beste

print(wurzel(17))
print(wurzel(10**30))
```
* Passt `mitte * mitte <= n`, merke dir `mitte` und suche rechts davon weiter.
% test wurzel(0) == 0 and wurzel(1) == 1 | 0 und 1 klappen
% test wurzel(10**40 - 1) == 10**20 - 1 | Riesige Zahlen klappen
## Selbst sortieren
`sort()` ist fertig, aber wer versteht, wie Sortieren geht, versteht viele andere Verfahren. **Mergesort** teilt die Liste in zwei Hälften, sortiert jede (rekursiv) und fügt sie zusammen. Zusammenfügen ist leicht: Nimm immer das kleinere der beiden vordersten Elemente.
```demo
def bubble(liste):  #» Einfach, aber langsam: Nachbarn tauschen, bis alles passt
    l = liste[:]
    for i in range(len(l)):
        for j in range(len(l) - 1 - i):
            if l[j] > l[j + 1]:
                l[j], l[j + 1] = l[j + 1], l[j]
        print(l)
    return l

bubble([5, 2, 4, 1])
```
?? Bubblesort vergleicht jeden mit jedem. Die Liste wird 10-mal so lang. Wie viel länger dauert es?
- 10-mal
+ Etwa 100-mal
- Gleich lang
= 10 mal 10. Mergesort braucht nur etwa 13-mal so lang.
!! Schreibe `mische(a, b)`: Aus zwei sortierten Listen wird eine sortierte, **ohne** `sort` oder `sorted`. Die Funktion `mergesort` ist schon fertig und benutzt sie.
```start
def mische(a, b):
    ergebnis = []

    return ergebnis

def mergesort(l):
    if len(l) <= 1:
        return l
    m = len(l) // 2
    return mische(mergesort(l[:m]), mergesort(l[m:]))

print(mische([1, 4, 9], [2, 3, 10, 11]))
print(mergesort([5, 2, 9, 1, 5, 6]))
```
```loesung
def mische(a, b):
    ergebnis = []
    i = j = 0
    while i < len(a) and j < len(b):
        if a[i] <= b[j]:
            ergebnis.append(a[i])
            i += 1
        else:
            ergebnis.append(b[j])
            j += 1
    return ergebnis + a[i:] + b[j:]

def mergesort(l):
    if len(l) <= 1:
        return l
    m = len(l) // 2
    return mische(mergesort(l[:m]), mergesort(l[m:]))

print(mische([1, 4, 9], [2, 3, 10, 11]))
print(mergesort([5, 2, 9, 1, 5, 6]))
```
* Zwei Zeiger `i` und `j`. Vergleiche `a[i]` mit `b[j]` und schiebe den Zeiger des kleineren weiter.
* Ist eine Liste leer, hängst du den Rest der anderen an.
% nicht /\bsort(ed)?\s*\(|\.sort/ | Ohne eingebautes Sortieren
% test mische([], [1]) == [1] | Eine leere Liste klappt
% test mergesort(list(range(500, 0, -1))) == list(range(1, 501)) | 500 Zahlen klappen
## Merken statt neu rechnen
Manche Funktionen rechnen dasselbe tausendfach. Wenn du Ergebnisse in einem Dictionary **merkst**, wird aus Minuten ein Augenblick. Das heißt Memoisierung oder dynamische Programmierung.
```demo
aufrufe = 0
def fib(n):
    global aufrufe
    aufrufe += 1
    return n if n < 2 else fib(n - 1) + fib(n - 2)

print(fib(22), "mit", aufrufe, "Aufrufen")

gemerkt = {}
def fib2(n):
    if n < 2:
        return n
    if n not in gemerkt:  #» Nur rechnen, wenn es noch keiner getan hat
        gemerkt[n] = fib2(n - 1) + fib2(n - 2)
    return gemerkt[n]

print(fib2(200))
```
?? Was tauscht man bei der Memoisierung ein?
+ Speicher gegen Zeit
- Genauigkeit gegen Zeit
- Lesbarkeit gegen Speicher
= Die gemerkten Werte brauchen Platz, sparen aber viel Rechnen.
!! Eine Treppe hat `n` Stufen, du nimmst 1, 2 oder 3 auf einmal. Schreibe `wege(n)`: Wie viele Möglichkeiten gibt es? `wege(3)` ist 4. Für 60 Stufen muss es sofort gehen.
```start
def wege(n):
    

print(wege(3), wege(10))
print(wege(60))
```
```loesung
gemerkt = {}
def wege(n):
    if n < 0:
        return 0
    if n == 0:
        return 1
    if n not in gemerkt:
        gemerkt[n] = wege(n - 1) + wege(n - 2) + wege(n - 3)
    return gemerkt[n]

print(wege(3), wege(10))
print(wege(60))
```
* Der letzte Schritt war 1, 2 oder 3. Also `wege(n-1) + wege(n-2) + wege(n-3)`.
* `wege(0)` ist 1, für negative Zahlen 0.
% test wege(1) == 1 and wege(2) == 2 | Kleine Treppen stimmen
### Weg aus dem Labyrinth
!! Finde den **kürzesten** Weg von `S` nach `Z`. `#` ist eine Wand. Das Verfahren heißt Breitensuche: Erkunde erst alle Felder in Entfernung 1, dann 2, dann 3. Das erste Mal am Ziel ist automatisch der kürzeste Weg.
~ Finde Start und Ziel im Raster
~ Benutze eine Warteschlange (`deque` mit `append` und `popleft`)
~ Merke dir zu jedem Feld, von wo du gekommen bist
~ Gehe vom Ziel rückwärts und markiere den Weg mit `.`
~ Gib das Labyrinth und darunter `Schritte: 34` aus
```start
from collections import deque

karte = """
###############
#S#     #     #
# # ### # ### #
#   #   #   # #
##### ##### # #
#     #     # #
# ##### ##### #
#            Z#
###############
""".strip().split("\n")
raster = [list(z) for z in karte]
```
```loesung
from collections import deque

karte = """
###############
#S#     #     #
# # ### # ### #
#   #   #   # #
##### ##### # #
#     #     # #
# ##### ##### #
#            Z#
###############
""".strip().split("\n")
raster = [list(z) for z in karte]

def finde(zeichen):
    for y, zeile in enumerate(raster):
        for x, z in enumerate(zeile):
            if z == zeichen:
                return x, y

start, ziel = finde("S"), finde("Z")
woher = {start: None}
schlange = deque([start])
while schlange:
    x, y = schlange.popleft()
    if (x, y) == ziel:
        break
    for dx, dy in [(1, 0), (-1, 0), (0, 1), (0, -1)]:
        nach = (x + dx, y + dy)
        if raster[nach[1]][nach[0]] != "#" and nach not in woher:
            woher[nach] = (x, y)
            schlange.append(nach)

schritte = 0
ort = ziel
while ort != start:
    ort = woher[ort]
    schritte += 1
    if ort != start:
        raster[ort[1]][ort[0]] = "."

for zeile in raster:
    print("".join(zeile))
print(f"Schritte: {schritte}")
```
* `woher = {start: None}` ist zugleich die Liste der besuchten Felder.
* Rückweg: `ort = woher[ort]`, bis du am Start bist.
% code /popleft|pop\(0\)/ | Nutze eine Warteschlange
