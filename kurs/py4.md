# Profi-Python
Die Werkzeuge, an denen man erkennt, dass jemand Python wirklich kann.
## Generatoren
Eine Funktion mit `yield` liefert Werte **einen nach dem anderen**, statt alle auf einmal in eine Liste zu packen. Zwischen zwei Werten schläft sie und merkt sich, wo sie war. So kannst du sogar mit unendlichen Folgen arbeiten.
```demo
def quadrate():
    n = 1
    while True:  #» Unendlich, aber es wird nur gerechnet, was gebraucht wird
        yield n * n  #» Wert abgeben und hier einschlafen
        n += 1

for q in quadrate():
    if q > 50:
        break
    print(q, end=" ")
print()

def gerade(zahlen):
    for z in zahlen:
        if z % 2 == 0:
            yield z
print(sum(gerade(range(1_000_000))))  #» Keine Liste mit einer halben Million Einträgen nötig
```
?? Was unterscheidet `yield` von `return`?
+ Nach yield geht die Funktion beim nächsten Mal dort weiter
- yield ist schneller
- yield gibt immer eine Liste zurück
= return beendet die Funktion, yield macht nur eine Pause.
!! Schreibe den Generator `primzahlen()`, der endlos Primzahlen liefert. Gib die ersten zehn in einer Zeile aus.
```start
def primzahlen():
    

```
```loesung
def primzahlen():
    gefunden = []
    n = 2
    while True:
        if all(n % p != 0 for p in gefunden):
            gefunden.append(n)
            yield n
        n += 1

anzahl = 0
for p in primzahlen():
    print(p, end=" ")
    anzahl += 1
    if anzahl == 10:
        break
```
* `n` ist prim, wenn keine der bisher gefundenen Primzahlen sie teilt.
% code /yield/ | Nutze `yield`
% test (lambda g: [next(g) for _ in range(25)][-1])(primzahlen()) == 97 | Die 25. Primzahl ist 97
## Dekoratoren
Ein **Dekorator** wickelt eine Funktion in eine andere ein und erweitert sie, ohne sie zu ändern. `@name` über einer Funktion heißt: Ersetze sie durch `name(funktion)`. Flask und viele andere Bibliotheken arbeiten damit.
```demo
def laut(f):
    def neu(*werte):  #» *werte nimmt beliebig viele Angaben an
        print(f"-> {f.__name__}{werte}")
        ergebnis = f(*werte)  #» Die echte Funktion aufrufen
        print(f"<- {ergebnis}")
        return ergebnis
    return neu  #» Die eingewickelte Version zurückgeben

@laut  #» Dasselbe wie: addiere = laut(addiere)
def addiere(a, b):
    return a + b

addiere(3, 4)
```
?? Was gibt ein Dekorator zurück?
+ Eine Funktion
- Eine Zahl
- Den Namen der Funktion
= Sie tritt an die Stelle der alten.
!! Schreibe den Dekorator `merken`: Ruft man die Funktion mit denselben Werten nochmal auf, wird das gemerkte Ergebnis genommen, statt neu zu rechnen.
```start
def merken(f):
    

@merken
def langsam(x):
    print("rechne ...")
    return x * x

print(langsam(9))
print(langsam(9))
print(langsam(4))
```
```loesung
def merken(f):
    speicher = {}
    def neu(*werte):
        if werte not in speicher:
            speicher[werte] = f(*werte)
        return speicher[werte]
    return neu

@merken
def langsam(x):
    print("rechne ...")
    return x * x

print(langsam(9))
print(langsam(9))
print(langsam(4))
```
* Das Dictionary liegt in `merken`, aber außerhalb von `neu`.
* `werte` ist ein Tupel und darf deshalb Schlüssel sein.
% code /@merken/ | Benutze den Dekorator mit `@`
## Typen und Dataclasses
Typangaben wie `x: int` ändern nichts am Ablauf, aber sie sagen Menschen und Werkzeugen, was gemeint ist. `@dataclass` schreibt aus solchen Angaben `__init__`, `__eq__` und eine lesbare Ausgabe von selbst.
```demo
from dataclasses import dataclass, field

@dataclass
class Spieler:
    name: str  #» Name und Typ, mehr braucht es nicht
    punkte: int = 0
    items: list[str] = field(default_factory=list)  #» Jeder bekommt seine eigene Liste

def bester(alle: list[Spieler]) -> Spieler:  #» Der Pfeil nennt den Typ des Ergebnisses
    return max(alle, key=lambda s: s.punkte)

a = Spieler("Mina", 40, ["Bogen"])
b = Spieler("Leo")
print(a)
print(bester([a, b]).name, b == Spieler("Leo"))
```
?? Was macht Python, wenn du trotz `x: int` einen Text übergibst?
+ Nichts, es läuft einfach weiter
- Es bricht ab
- Es wandelt um
= Typangaben werden beim Laufen nicht geprüft. Das machen Werkzeuge wie mypy.
!! Baue die Dataclass `Buch` mit `titel` (Text), `seiten` (Zahl) und `gelesen` (Zahl, Standard 0). Dazu die Methode `prozent()`, die ganzzahlig sagt, wie weit man ist.
```start
from dataclasses import dataclass

b = Buch("Momo", 300, 75)
print(b)
print(b.prozent())
```
```loesung
from dataclasses import dataclass

@dataclass
class Buch:
    titel: str
    seiten: int
    gelesen: int = 0

    def prozent(self) -> int:
        return self.gelesen * 100 // self.seiten

b = Buch("Momo", 300, 75)
print(b)
print(b.prozent())
```
* Methoden schreibst du in eine Dataclass wie in jede andere Klasse.
% code /@dataclass/ | Nutze `@dataclass`
% test Buch("X", 10).gelesen == 0 | `gelesen` ist von selbst 0
## Muster in Texten
Reguläre Ausdrücke beschreiben, **wie Text aussieht**. Damit findest du Mailadressen, Uhrzeiten oder Preise in beliebig langen Texten.

| Zeichen | passt auf |
|---|---|
| `\d` `\w` `\s` | Ziffer, Wortzeichen, Leerraum |
| `+` `*` `?` | ein oder mehr, beliebig viele, höchstens eins |
| `{2}` | genau zwei |
| `[abc]` | eins davon |
| `( )` | dieses Stück merken |
```demo
import re
text = "Treffen um 14:30 oder 9:15, Raum 204."
print(re.findall(r"\d+:\d\d", text))  #» Alle Uhrzeiten, das r schützt die Backslashes
m = re.search(r"Raum (\d+)", text)
print(m.group(1))  #» Das Stück aus der Klammer
print(re.sub(r"\d", "#", text))  #» Jede Ziffer ersetzen
print(bool(re.fullmatch(r"[A-Z]{2}\d{3}", "AB123")))  #» Muss der ganze Text passen?
```
?? Worauf passt `\d{2}` genau?
+ Auf zwei Ziffern hintereinander
- Auf die Ziffer 2
- Auf zwei beliebige Zeichen
= \d ist eine Ziffer, {2} heißt zweimal.
!! Lies mit `Text: ` eine Zeile und gib alle Preise wie `12,50 €` aus, einen pro Zeile, nur die Zahl. Danach die Summe mit zwei Nachkommastellen und Punkt.
```start
import re
text = input("Text: ")
```
```loesung
import re
text = input("Text: ")
summe = 0
for preis in re.findall(r"(\d+,\d\d) €", text):
    print(preis)
    summe += float(preis.replace(",", "."))
print(f"{summe:.2f}")
```
* Das Muster ist `(\d+,\d\d) €`. Die Klammer holt nur die Zahl.
* Für `float` musst du das Komma durch einen Punkt ersetzen.
% ein Hose 29,99 €, Socken 5,00 € und 3 Hemden für 60,50 €
% ein Heute um 12,30 Uhr gibt es Eis für 2,40 €
## JSON
JSON ist das Format, in dem Programme Daten austauschen, im Internet fast überall. Es sieht aus wie Dictionaries und Listen. `json.loads` macht aus Text Daten, `json.dumps` macht aus Daten Text.
```demo
import json
antwort = '{"stadt": "Köln", "tage": [{"tag": "Mo", "grad": 21}, {"tag": "Di", "grad": 17}]}'
daten = json.loads(antwort)  #» Text wird zu Dictionary und Liste
print(daten["tage"][0]["grad"])
for t in daten["tage"]:
    print(t["tag"], "#" * t["grad"])
daten["land"] = "DE"
print(json.dumps(daten, ensure_ascii=False, indent=2))  #» Schön eingerückt zurück in Text
```
?? Welche Zeile wandelt Text in Daten?
+ json.loads(text)
- json.dumps(text)
- text.json()
= Das s steht für String: load string, dump string.
!! Lies den Spielstand, gib Mina 50 Punkte dazu, entferne alle Spieler mit 0 Punkten und gib das Ergebnis als JSON in einer Zeile aus.
```start
import json
text = '[{"name": "Mina", "punkte": 20}, {"name": "Leo", "punkte": 0}, {"name": "Ada", "punkte": 35}]'
```
```loesung
import json
text = '[{"name": "Mina", "punkte": 20}, {"name": "Leo", "punkte": 0}, {"name": "Ada", "punkte": 35}]'
daten = json.loads(text)
for s in daten:
    if s["name"] == "Mina":
        s["punkte"] += 50
daten = [s for s in daten if s["punkte"] > 0]
print(json.dumps(daten))
```
* Reihenfolge: laden, ändern, filtern, ausgeben.
% code /json\.loads/ | Lies mit `json.loads`
% code /json\.dumps/ | Schreibe mit `json.dumps`
### Eigene Programmiersprache
!! Jetzt baust du selbst eine kleine Sprache und verstehst, was Python im Inneren tut. Sie kennt Variablen, Rechnen mit Punkt vor Strich, Klammern und `zeig`. Das Programm steht als Text in `code`.
~ **Zerlegen**: Mach aus `x = 2*(3+4)` die Teile `x`, `=`, `2`, `*`, `(` und so weiter
~ **summe** rechnet plus und minus, ruft für jeden Teil **produkt** auf
~ **produkt** rechnet mal und geteilt, ruft für jeden Teil **wert** auf
~ **wert** ist eine Zahl, eine Variable oder eine Klammer, in der wieder eine Summe steht
~ `zeig x + 1` gibt das Ergebnis aus, `x = 5` speichert
```start
import re

code = """
breite = 4
hoehe = 2 + 3
flaeche = breite * hoehe
zeig flaeche
zeig 2 * (flaeche - 5) + 10 / 4
zeig 10 - 4 - 3
"""

variablen = {}

def zerlege(zeile):
    return re.findall(r"\d+\.?\d*|\w+|[-+*/()=]", zeile)

```
```loesung
import re

code = """
breite = 4
hoehe = 2 + 3
flaeche = breite * hoehe
zeig flaeche
zeig 2 * (flaeche - 5) + 10 / 4
zeig 10 - 4 - 3
"""

variablen = {}

def zerlege(zeile):
    return re.findall(r"\d+\.?\d*|\w+|[-+*/()=]", zeile)

def summe(teile):
    ergebnis = produkt(teile)
    while teile and teile[0] in "+-":
        zeichen = teile.pop(0)
        rechts = produkt(teile)
        ergebnis = ergebnis + rechts if zeichen == "+" else ergebnis - rechts
    return ergebnis

def produkt(teile):
    ergebnis = wert(teile)
    while teile and teile[0] in "*/":
        zeichen = teile.pop(0)
        rechts = wert(teile)
        ergebnis = ergebnis * rechts if zeichen == "*" else ergebnis / rechts
    return ergebnis

def wert(teile):
    teil = teile.pop(0)
    if teil == "(":
        ergebnis = summe(teile)
        teile.pop(0)
        return ergebnis
    if teil in variablen:
        return variablen[teil]
    return float(teil)

for zeile in code.strip().split("\n"):
    teile = zerlege(zeile)
    if teile[0] == "zeig":
        print(summe(teile[1:]))
    else:
        variablen[teile[0]] = summe(teile[2:])
```
* Jede Funktion nimmt vorn Teile aus der Liste: `teil = teile.pop(0)`.
* In `summe`: erst `ergebnis = produkt(teile)`, dann solange vorn `+` oder `-` steht, weiterrechnen.
* Bei `(` rechnest du `summe(teile)` und wirfst danach die `)` weg.
% nicht /\beval\s*\(|\bexec\s*\(/ | Ohne `eval` und `exec`, du rechnest selbst
% test summe(zerlege("2 * (3 + 4) * 5")) == 70 | `2 * (3 + 4) * 5` ergibt 70
% test summe(zerlege("100 / 10 / 5")) == 2 | `100 / 10 / 5` ergibt 2

# Websites mit Python | art flask
Mit Flask antwortet dein Programm auf Anfragen aus dem Browser. So laufen echte Webseiten.
## Der erste Server
Ruft jemand eine Adresse auf, fragt der Browser einen **Server**. Der antwortet mit **HTML**, dem Text, aus dem Seiten bestehen. In Flask schreibst du für jede Adresse eine Funktion. Was sie zurückgibt, bekommt der Browser.

HTML besteht aus **Tags**: `<h1>` ist eine große Überschrift, `<p>` ein Absatz. Das Ende hat einen Schrägstrich: `</h1>`.
```demo
from flask import Flask
app = Flask(__name__)

@app.route("/")  #» Für die Startseite ist diese Funktion zuständig
def start():
    return "<h1>Hallo aus Python</h1><p>Diese Seite hat ein Programm gebaut.</p>"

@app.route("/info")  #» Zweite Adresse, tippe sie oben ein
def info():
    return "<h1>Info</h1><p>Zurück geht es <a href='/'>hier</a>.</p>"  #» <a> ist ein Link

app.run()  #» Startet den Server
```
?? Was macht `@app.route("/info")`?
+ Es verbindet die Adresse /info mit der Funktion darunter
- Es öffnet die Seite im Browser
- Es lädt eine Datei namens info
= Das ist ein Dekorator, er meldet die Funktion bei der App an.
!! Baue zwei Seiten: `/` mit der Überschrift `Mein Hobby` und einem Link zu `/bilder`. Und `/bilder` mit der Überschrift `Bilder`.
```start
from flask import Flask
app = Flask(__name__)

@app.route("/")
def start():
    return ""

app.run()
```
```loesung
from flask import Flask
app = Flask(__name__)

@app.route("/")
def start():
    return "<h1>Mein Hobby</h1><p>Ich zeichne gern.</p><a href='/bilder'>Zu den Bildern</a>"

@app.route("/bilder")
def bilder():
    return "<h1>Bilder</h1><p>Bald gibt es hier etwas zu sehen.</p>"

app.run()
```
* Link: `<a href='/bilder'>Zu den Bildern</a>`
% seite / enthaelt /<h1>\s*Mein Hobby/ | Startseite hat die Überschrift
% seite / enthaelt /href=.\/bilder/ | Ein Link führt zu /bilder
% seite /bilder enthaelt /<h1>\s*Bilder/ | Die Seite /bilder gibt es
## Adressen mit Platzhaltern
Ein Platzhalter in spitzen Klammern fängt ein Stück der Adresse auf und gibt es deiner Funktion. Aus einer einzigen Funktion werden so tausend Seiten. `<int:zahl>` nimmt nur ganze Zahlen an.
```demo
from flask import Flask
app = Flask(__name__)

@app.route("/")
def start():
    return "<a href='/gruss/Mina'>Mina</a> <a href='/mal/7'>Siebener-Reihe</a>"

@app.route("/gruss/<name>")  #» name kommt aus der Adresse
def gruss(name):
    return f"<h1>Hallo {name}</h1>"

@app.route("/mal/<int:n>")  #» Nur Zahlen, sonst kommt 404
def mal(n):
    zeilen = "".join(f"<li>{i} · {n} = {i * n}</li>" for i in range(1, 11))
    return f"<h1>Mal {n}</h1><ul>{zeilen}</ul>"  #» ul ist eine Liste, li ein Eintrag

app.run()
```
?? Was passiert bei `/mal/hund`?
+ Fehler 404, die Adresse passt nicht
- n ist „hund“
- n ist 0
= Der Platzhalter int nimmt nur Ziffern.
!! Es gibt ein Dictionary mit Planeten. `/planet/mars` zeigt Name und Infotext. Für unbekannte Namen antworte mit `Unbekannt` und dem Statuscode 404: `return "Unbekannt", 404`
```start
from flask import Flask
app = Flask(__name__)
planeten = {
    "mars": "Rot, kalt und staubig.",
    "saturn": "Berühmt für seine Ringe.",
}

@app.route("/")
def start():
    return "<a href='/planet/mars'>Mars</a> <a href='/planet/saturn'>Saturn</a>"

app.run()
```
```loesung
from flask import Flask
app = Flask(__name__)
planeten = {
    "mars": "Rot, kalt und staubig.",
    "saturn": "Berühmt für seine Ringe.",
}

@app.route("/")
def start():
    return "<a href='/planet/mars'>Mars</a> <a href='/planet/saturn'>Saturn</a>"

@app.route("/planet/<name>")
def planet(name):
    if name not in planeten:
        return "Unbekannt", 404
    return f"<h1>{name.title()}</h1><p>{planeten[name]}</p>"

app.run()
```
* `if name not in planeten:` und dann `return "Unbekannt", 404`.
% seite /planet/mars enthaelt /staubig/ | Mars zeigt seinen Text
% seite /planet/saturn enthaelt /Ringe/ | Saturn zeigt seinen Text
% seite /planet/pluto status 404 | Pluto ergibt 404
% bild /planet/saturn
## Vorlagen und Aussehen
HTML in f-Strings wird schnell unlesbar. Besser ist eine **Vorlage**: `{{ x }}` setzt einen Wert ein, `{% for %}` und `{% if %}` steuern den Aufbau. `render_template_string` füllt sie aus.

Das Aussehen steht in `<style>`. Das ist **CSS**: erst, was gemeint ist, dann in geschweiften Klammern die Eigenschaften.
```demo
from flask import Flask, render_template_string
app = Flask(__name__)

SEITE = """
<style>
  body { font-family: sans-serif; background: #f4f1ea; padding: 30px }
  li { background: white; margin: 8px 0; padding: 12px; border-radius: 8px }
</style>
<h1>{{ titel }}</h1>
<ul>
{% for f in filme %}
  <li>{{ f.name }} {% if f.gut %}<b>Tipp!</b>{% endif %}</li>
{% endfor %}
</ul>
"""

@app.route("/")
def start():
    filme = [{"name": "Kiki", "gut": True}, {"name": "Haie 7", "gut": False}]
    return render_template_string(SEITE, titel="Filmabend", filme=filme)  #» Werte in die Vorlage geben

app.run()
```
?? Wohin gehört `padding`?
+ Ins CSS, es macht Abstand nach innen
- In die Python-Funktion
- In die Adresse
= CSS regelt alles, was mit Aussehen zu tun hat.
!! Zeige die Aufgaben als Liste. Erledigte bekommen die Klasse `fertig` und sind per CSS durchgestrichen (`text-decoration: line-through`). Darunter steht `2 von 3 erledigt`, berechnet.
```start
from flask import Flask, render_template_string
app = Flask(__name__)
aufgaben = [
    {"text": "Zimmer aufräumen", "ok": True},
    {"text": "Mathe üben", "ok": False},
    {"text": "Pizza bestellen", "ok": True},
]

SEITE = """
<style>
  body { font-family: sans-serif; padding: 30px; background: #fffbe8 }
  li { font-size: 22px; padding: 6px }

</style>
<h1>Heute</h1>

"""

@app.route("/")
def start():
    return render_template_string(SEITE, aufgaben=aufgaben)

app.run()
```
```loesung
from flask import Flask, render_template_string
app = Flask(__name__)
aufgaben = [
    {"text": "Zimmer aufräumen", "ok": True},
    {"text": "Mathe üben", "ok": False},
    {"text": "Pizza bestellen", "ok": True},
]

SEITE = """
<style>
  body { font-family: sans-serif; padding: 30px; background: #fffbe8 }
  li { font-size: 22px; padding: 6px }
  .fertig { text-decoration: line-through; color: #999 }
</style>
<h1>Heute</h1>
<ul>
{% for a in aufgaben %}
  <li class="{{ 'fertig' if a.ok else '' }}">{{ a.text }}</li>
{% endfor %}
</ul>
<p>{{ fertig }} von {{ aufgaben|length }} erledigt</p>
"""

@app.route("/")
def start():
    fertig = sum(1 for a in aufgaben if a["ok"])
    return render_template_string(SEITE, aufgaben=aufgaben, fertig=fertig)

app.run()
```
* Schleife in der Vorlage: `{% for a in aufgaben %} ... {% endfor %}`
* Klasse setzen: `<li class="{{ 'fertig' if a.ok else '' }}">`
% seite / enthaelt /class="?'?fertig[^>]*>\s*Zimmer/ | Erledigtes hat die Klasse `fertig`
% seite / enthaelt /<li(?![^>]*fertig)[^>]*>\s*Mathe/ | Offenes hat sie nicht
% seite / enthaelt /line-through/ | Durchgestrichen per CSS
% seite / enthaelt /2 von 3 erledigt/ | Der Stand stimmt
## Formulare
Mit `<form method="post">` schickt der Browser Eingaben an deinen Server. Jedes Feld hat einen `name`, unter dem du es in `request.form` findest. Nach dem Speichern schickst du den Browser mit `redirect` weiter, sonst wird beim Neuladen alles doppelt gesendet.
```demo
from flask import Flask, request, redirect, render_template_string
app = Flask(__name__)
wuensche = ["Fahrrad"]

SEITE = """
<h1>Wunschliste</h1>
<ul>{% for w in wuensche %}<li>{{ w }}</li>{% endfor %}</ul>
<form method="post">
  <input name="wunsch" placeholder="Neuer Wunsch" required>
  <button>Dazu</button>
</form>
"""

@app.route("/", methods=["GET", "POST"])  #» GET ist Ansehen, POST ist Abschicken
def start():
    if request.method == "POST":
        wuensche.append(request.form["wunsch"])  #» Der Name des Felds
        return redirect("/")  #» Zurück zur Liste
    return render_template_string(SEITE, wuensche=wuensche)

app.run()
```
?? Woher kommt der Schlüssel `"wunsch"` in `request.form`?
+ Vom name des Eingabefelds
- Vom placeholder
- Von der Überschrift
= Ohne name wird ein Feld gar nicht mitgeschickt.
!! Baue einen Umrechner: ein Feld `euro`, nach dem Absenden zeigt die Seite `10 Euro sind 10.8 Dollar` (Kurs 1.08, auf 2 Stellen gerundet mit `round`). Bei Unsinn steht da `Bitte eine Zahl`.
```start
from flask import Flask, request
app = Flask(__name__)

FORMULAR = """
<h1>Euro in Dollar</h1>
<form method="post">
  <input name="euro"> <button>Umrechnen</button>
</form>
"""

@app.route("/", methods=["GET", "POST"])
def start():
    text = ""

    return FORMULAR + f"<p>{text}</p>"

app.run()
```
```loesung
from flask import Flask, request
app = Flask(__name__)

FORMULAR = """
<h1>Euro in Dollar</h1>
<form method="post">
  <input name="euro"> <button>Umrechnen</button>
</form>
"""

@app.route("/", methods=["GET", "POST"])
def start():
    text = ""
    if request.method == "POST":
        try:
            euro = float(request.form["euro"])
            text = f"{request.form['euro']} Euro sind {round(euro * 1.08, 2)} Dollar"
        except ValueError:
            text = "Bitte eine Zahl"
    return FORMULAR + f"<p>{text}</p>"

app.run()
```
* `float(...)` kann scheitern. Fange den `ValueError` ab.
% sende / euro=10 enthaelt /10(\.0)? Euro sind 10\.8 Dollar/ | 10 Euro werden 10.8 Dollar
% sende / euro=2.5 enthaelt /2\.5 Euro sind 2\.7 Dollar/ | 2.5 Euro werden 2.7 Dollar
% sende / euro=viel enthaelt /Bitte eine Zahl/ | Unsinn wird abgefangen
## Daten für andere Programme
Nicht jede Adresse muss eine Seite liefern. Eine **API** liefert Daten als JSON für Apps, Spiele oder JavaScript. Angaben hinter dem `?` in der Adresse liest du mit `request.args`.
```demo
from flask import Flask, jsonify, request
app = Flask(__name__)
orte = [{"name": "Köln", "km": 5}, {"name": "Bonn", "km": 30}, {"name": "Trier", "km": 180}]

@app.route("/")
def start():
    return "<p>Probier <a href='/api/orte?max=50'>/api/orte?max=50</a></p>"

@app.route("/api/orte")
def api():
    grenze = int(request.args.get("max", 9999))  #» Fehlt die Angabe, gilt 9999
    return jsonify([o for o in orte if o["km"] <= grenze])  #» Liste wird zu JSON

app.run()
```
?? Wofür ist eine API da?
+ Damit andere Programme an die Daten kommen
- Damit die Seite schöner aussieht
- Damit nur du sie lesen kannst
= Apps und Spiele fragen Server ständig über solche Adressen.
!! Baue `/api/wurf?seiten=20&anzahl=3`. Die Antwort ist JSON mit `wuerfe` (Liste) und `summe`. Ohne Angaben: ein Würfel mit 6 Seiten.
```start
import random
from flask import Flask, jsonify, request
app = Flask(__name__)

@app.route("/")
def start():
    return "<p><a href='/api/wurf?seiten=20&anzahl=3'>Drei W20 werfen</a></p>"

app.run()
```
```loesung
import random
from flask import Flask, jsonify, request
app = Flask(__name__)

@app.route("/")
def start():
    return "<p><a href='/api/wurf?seiten=20&anzahl=3'>Drei W20 werfen</a></p>"

@app.route("/api/wurf")
def wurf():
    seiten = int(request.args.get("seiten", 6))
    anzahl = int(request.args.get("anzahl", 1))
    wuerfe = [random.randint(1, seiten) for _ in range(anzahl)]
    return jsonify(wuerfe=wuerfe, summe=sum(wuerfe))

app.run()
```
* `request.args.get("seiten", 6)` ist Text oder die 6. Wandle mit `int` um.
% seite /api/wurf enthaelt /"summe":\s*[1-6]\b/ | Ohne Angaben: ein W6
% seite /api/wurf?seiten=1&anzahl=4 enthaelt /"summe":\s*4\b/ | Anzahl und Seiten wirken
% seite /api/wurf?seiten=1&anzahl=2 enthaelt /"wuerfe":\s*\[\s*1,\s*1\s*\]/ | Die Würfe stehen in der Liste
% bild /api/wurf?seiten=20&anzahl=3
### Gästebuch
!! Ein Gästebuch, in das Besucher schreiben. Es soll auch gut aussehen, das Zielbild ist ein Vorschlag, die Farben bestimmst du.
~ `/` zeigt alle Einträge, die neuesten **oben**, und das Formular mit den Feldern `name` und `text`
~ Nach dem Absenden geht es per `redirect` zurück auf `/`
~ Leere Texte werden nicht gespeichert, ohne Namen steht `Gast` da
~ Oben steht `3 Einträge`, bei einem `1 Eintrag`
~ Gestalte es mit CSS: Hintergrund, Abstände, Karten für Einträge mit der Klasse `eintrag`
```start
from flask import Flask, request, redirect, render_template_string
app = Flask(__name__)
eintraege = [{"name": "Mina", "text": "Erste!"}]

SEITE = """
<!doctype html>
<style>
  body { font-family: sans-serif }
</style>
<h1>Gästebuch</h1>
"""

@app.route("/", methods=["GET", "POST"])
def start():
    return render_template_string(SEITE, eintraege=eintraege)

app.run()
```
```loesung
from flask import Flask, request, redirect, render_template_string
app = Flask(__name__)
eintraege = [{"name": "Mina", "text": "Erste!"}]

SEITE = """
<!doctype html>
<meta name="viewport" content="width=device-width">
<style>
  body { font-family: Georgia, serif; background: #12372a; color: #fbfada; margin: 0; padding: 40px 20px }
  main { max-width: 620px; margin: auto }
  h1 { font-size: 52px; margin: 0 }
  form { display: grid; gap: 10px; margin: 28px 0 }
  input, textarea, button { font: inherit; padding: 12px; border: 0; border-radius: 6px }
  button { background: #f2c14e; color: #12372a; font-weight: bold; cursor: pointer }
  .eintrag { background: #436850; padding: 16px 20px; border-radius: 6px; margin: 10px 0 }
  .eintrag b { color: #f2c14e }
  .eintrag p { margin: 6px 0 0 }
</style>
<main>
  <h1>Gästebuch</h1>
  <p>{{ eintraege|length }} {{ 'Eintrag' if eintraege|length == 1 else 'Einträge' }}</p>
  <form method="post">
    <input name="name" placeholder="Dein Name">
    <textarea name="text" rows="3" placeholder="Schreib etwas Nettes"></textarea>
    <button>Eintragen</button>
  </form>
  {% for e in eintraege|reverse %}
    <div class="eintrag"><b>{{ e.name }}</b><p>{{ e.text }}</p></div>
  {% endfor %}
</main>
"""

@app.route("/", methods=["GET", "POST"])
def start():
    if request.method == "POST":
        text = request.form.get("text", "").strip()
        name = request.form.get("name", "").strip() or "Gast"
        if text:
            eintraege.append({"name": name, "text": text})
        return redirect("/")
    return render_template_string(SEITE, eintraege=eintraege)

app.run()
```
* Umdrehen geht in der Vorlage mit `eintraege|reverse`.
* `request.form["name"].strip() or "Gast"` nimmt „Gast“, wenn der Name leer ist.
% seite / enthaelt /1 Eintrag\b/ | Am Anfang steht `1 Eintrag`
% sende / name=Leo&text=Hallo+Welt enthaelt /Leo[\s\S]*Hallo Welt[\s\S]*Mina/ | Neue Einträge stehen oben
% sende / name=&text=Psst enthaelt /Gast/ | Ohne Namen steht `Gast` da
% sende / name=Leer&text= enthaelt /3 Einträge/ | Leere Texte werden nicht gespeichert
% seite / enthaelt /class="?'?eintrag/ | Einträge haben die Klasse `eintrag`
### Dein eigener Shop | gross
!! Eine komplette Website mit mehreren Seiten, Warenkorb und Gestaltung. Was du verkaufst, entscheidest du. Die Adressen und Feldnamen unten müssen stimmen, damit die Prüfung sie findet.
~ `/` zeigt alle Waren als Karten (Klasse `ware`), jede mit Link zu `/ware/1`, `/ware/2` und so weiter
~ `/ware/<int:nr>` zeigt Name, Preis, Beschreibung und einen Knopf, der per POST an `/korb/<int:nr>` sendet. Gibt es die Ware nicht: 404
~ `/korb` listet alles auf, gleiche Waren mit Anzahl, und zeigt `Summe: 24 €`
~ `/kasse` (POST mit `name`) leert den Korb und zeigt `Danke, Mina`
~ Auf jeder Seite steht oben eine Navigation mit `Warenkorb (2)`
~ Eine gemeinsame Vorlage für alle Seiten, dazu ein Aussehen, das zu deinem Laden passt
```start
from flask import Flask, request, redirect, render_template_string
app = Flask(__name__)

waren = {
    1: {"name": "Lava", "preis": 12, "text": "Glüht nicht, sieht aber so aus.", "farbe": "#d1495b"},
    2: {"name": "Moos", "preis": 9, "text": "Riecht nach Wald.", "farbe": "#66a182"},
}
korb = {}  # Nummer der Ware -> Anzahl

RAHMEN = """
<!doctype html>
<style>
  body { font-family: sans-serif; margin: 0 }
</style>
<nav><a href="/">Laden</a> <a href="/korb">Warenkorb ({{ anzahl }})</a></nav>
<main>{{ inhalt|safe }}</main>
"""

def seite(vorlage, **werte):
    inhalt = render_template_string(vorlage, **werte)
    return render_template_string(RAHMEN, inhalt=inhalt, anzahl=sum(korb.values()))

@app.route("/")
def start():
    return seite("<h1>Laden</h1>", waren=waren)

app.run()
```
```loesung
from flask import Flask, request, redirect, render_template_string
app = Flask(__name__)

waren = {
    1: {"name": "Lava", "preis": 12, "text": "Rauchiger Duft nach Glut und Zimt. Brennt vierzig Stunden.", "farbe": "#d1495b"},
    2: {"name": "Moos", "preis": 9, "text": "Riecht nach Wald nach dem Regen. Ganz ohne Farbstoff.", "farbe": "#66a182"},
    3: {"name": "Nebel", "preis": 14, "text": "Kühl und leise. Die richtige Kerze für ein langes Buch.", "farbe": "#8d99ae"},
    4: {"name": "Honig", "preis": 11, "text": "Echtes Bienenwachs aus der Eifel, sonst nichts.", "farbe": "#edae49"},
}
korb = {}

RAHMEN = """
<!doctype html>
<meta name="viewport" content="width=device-width">
<style>
  * { box-sizing: border-box }
  body { font-family: Georgia, serif; margin: 0; background: #fdf8f0; color: #2b2320 }
  nav { display: flex; gap: 24px; align-items: baseline; padding: 18px 5vw; border-bottom: 3px solid #2b2320 }
  nav a { color: inherit; text-decoration: none }
  nav a:first-child { font-size: 28px; font-weight: bold; margin-right: auto }
  main { padding: 32px 5vw; max-width: 1080px; margin: auto }
  h1 { font-size: clamp(36px, 6vw, 64px); line-height: 1; margin: 0 0 24px }
  .waren { display: grid; grid-template-columns: repeat(auto-fit, minmax(175px, 1fr)); gap: 18px }
  .ware { color: inherit; text-decoration: none; display: block }
  .kerze { height: 190px; border-radius: 10px 10px 4px 4px; position: relative; display: block }
  .kerze::before { content: ""; position: absolute; left: 50%; top: 22px; width: 16px; height: 34px; margin-left: -8px; background: #ffd166; border-radius: 50% 50% 50% 50% / 70% 70% 30% 30% }
  .kerze::after { content: ""; position: absolute; left: 22%; right: 22%; top: 66px; bottom: 0; background: rgba(255,255,255,.35); border-radius: 6px 6px 0 0 }
  .ware b { display: block; font-size: 22px; margin-top: 10px }
  .gross { display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 36px }
  .gross .kerze { height: 360px }
  button { font: inherit; background: #2b2320; color: #fdf8f0; border: 0; padding: 14px 26px; border-radius: 6px; cursor: pointer }
  input { font: inherit; padding: 13px; border: 2px solid #2b2320; border-radius: 6px }
  table { width: 100%; border-collapse: collapse; margin-bottom: 24px }
  td { padding: 14px 0; border-bottom: 1px solid #d9cfc0; font-size: 19px }
  td:last-child { text-align: right }
</style>
<nav><a href="/">Docht &amp; Co.</a><a href="/">Kerzen</a><a href="/korb">Warenkorb ({{ anzahl }})</a></nav>
<main>{{ inhalt|safe }}</main>
"""

def seite(vorlage, **werte):
    inhalt = render_template_string(vorlage, **werte)
    return render_template_string(RAHMEN, inhalt=inhalt, anzahl=sum(korb.values()))

@app.route("/")
def start():
    return seite("""
<h1>Kerzen, die nach etwas riechen</h1>
<div class="waren">
{% for nr, w in waren.items() %}
  <a class="ware" href="/ware/{{ nr }}"><span class="kerze" style="background: {{ w.farbe }}"></span><b>{{ w.name }}</b>{{ w.preis }} €</a>
{% endfor %}
</div>""", waren=waren)

@app.route("/ware/<int:nr>")
def ware(nr):
    if nr not in waren:
        return seite("<h1>Diese Kerze gibt es nicht</h1><a href='/'>Zurück zum Laden</a>"), 404
    return seite("""
<div class="gross">
  <span class="kerze" style="background: {{ w.farbe }}"></span>
  <div><h1>{{ w.name }}</h1><p>{{ w.text }}</p><p><b>{{ w.preis }} €</b></p>
  <form method="post" action="/korb/{{ nr }}"><button>In den Warenkorb</button></form></div>
</div>""", w=waren[nr], nr=nr)

@app.route("/korb/<int:nr>", methods=["POST"])
def dazu(nr):
    if nr in waren:
        korb[nr] = korb.get(nr, 0) + 1
    return redirect("/korb")

@app.route("/korb")
def zeige_korb():
    zeilen = [(anzahl, waren[nr]) for nr, anzahl in korb.items()]
    summe = sum(anzahl * w["preis"] for anzahl, w in zeilen)
    return seite("""
<h1>Warenkorb</h1>
{% if zeilen %}
<table>{% for n, w in zeilen %}<tr><td>{{ n }} × {{ w.name }}</td><td>{{ n * w.preis }} €</td></tr>{% endfor %}</table>
<p><b>Summe: {{ summe }} €</b></p>
<form method="post" action="/kasse"><input name="name" placeholder="Dein Name" required> <button>Bestellen</button></form>
{% else %}<p>Noch leer. <a href="/">Zu den Kerzen</a></p>{% endif %}""", zeilen=zeilen, summe=summe)

@app.route("/kasse", methods=["POST"])
def kasse():
    korb.clear()
    return seite("<h1>Danke, {{ name }}</h1><p>Deine Kerzen sind unterwegs.</p>", name=request.form["name"])

app.run()
```
* `korb` ist ein Dictionary: Nummer der Ware zu Anzahl. `korb[nr] = korb.get(nr, 0) + 1`
* Die Hilfsfunktion `seite` setzt jeden Inhalt in den gemeinsamen Rahmen. Nutze sie überall.
* Karten nebeneinander: `display: grid; grid-template-columns: repeat(auto-fit, minmax(190px, 1fr))`
% seite / enthaelt /class="?'?[^>]*ware[\s\S]*href="?'?\/ware\/1|href="?'?\/ware\/1[\s\S]*ware/ | Die Startseite zeigt Waren mit Links
% seite /ware/1 enthaelt /action="?'?\/korb\/1/ | Der Knopf sendet an `/korb/1`
% seite /ware/999 status 404 | Unbekannte Ware ergibt 404
% sende /korb/1 x=1 enthaelt /Warenkorb \(1\)/ | Die Navigation zählt mit
% sende /korb/1 x=1 enthaelt /2\s*(×|x|mal)?/ | Gleiche Waren werden zusammengezählt
% seite /korb enthaelt /Summe: \d+(,\d+)? €/ | Der Korb zeigt die Summe
% sende /kasse name=Mina enthaelt /Danke, Mina/ | Die Bestellung bedankt sich
% seite /korb enthaelt /Warenkorb \(0\)/ | Danach ist der Korb leer
% seite / enthaelt /<style/ | Der Laden ist gestaltet

# Große 2D-Spiele | art 2d
Aus Bausteinen werden richtige Spiele: Objekte, Zustände, Teilchen, Kamera.
## Spielfiguren als Klassen
pygame hat eine fertige Klasse für Figuren: `pygame.sprite.Sprite`. Sie braucht ein `image` und ein `rect`. Eine `Group` bewegt und zeichnet alle auf einmal, `kill()` entfernt eine Figur überall.
```demo
import pygame, random
pygame.init()
bild = pygame.display.set_mode((640, 360))
uhr = pygame.time.Clock()

class Blase(pygame.sprite.Sprite):
    def __init__(self):
        super().__init__()
        r = random.randint(10, 34)
        self.image = pygame.Surface((r * 2, r * 2), pygame.SRCALPHA)  #» Durchsichtiges Bild
        pygame.draw.circle(self.image, (150, 220, 255), (r, r), r, 3)
        self.rect = self.image.get_rect(center=(random.randint(20, 620), 380))
        self.tempo = random.randint(1, 4)
    def update(self):  #» Wird von der Gruppe aufgerufen
        self.rect.y -= self.tempo
        if self.rect.bottom < 0:
            self.kill()  #» Aus allen Gruppen entfernen

blasen = pygame.sprite.Group()
while True:
    for e in pygame.event.get():
        if e.type == pygame.QUIT:
            raise SystemExit
    if random.random() < 0.15:
        blasen.add(Blase())
    blasen.update()  #» Alle bewegen
    bild.fill((10, 50, 90))
    blasen.draw(bild)  #» Alle zeichnen
    pygame.display.flip()
    uhr.tick(60)
```
?? Was braucht jedes Sprite, damit `draw` klappt?
+ image und rect
- name und farbe
- x und y
= draw klebt image an die Stelle von rect.
!! Der Schütze ist fertig. Baue die Klasse `Schuss`: gelbes Rechteck, 6 breit und 16 hoch, fliegt mit Tempo 10 nach oben und verschwindet oben. Die Leertaste schießt.
```start
import pygame
pygame.init()
bild = pygame.display.set_mode((640, 360))
uhr = pygame.time.Clock()
figur = pygame.Rect(300, 310, 40, 30)
schuesse = pygame.sprite.Group()

class Schuss(pygame.sprite.Sprite):
    def __init__(self, x, y):
        super().__init__()


while True:
    for e in pygame.event.get():
        if e.type == pygame.QUIT:
            raise SystemExit

    t = pygame.key.get_pressed()
    figur.x += (t[pygame.K_RIGHT] - t[pygame.K_LEFT]) * 6
    schuesse.update()
    bild.fill((14, 14, 34))
    schuesse.draw(bild)
    pygame.draw.rect(bild, (120, 200, 255), figur, border_radius=6)
    pygame.display.flip()
    uhr.tick(60)
```
```loesung
import pygame
pygame.init()
bild = pygame.display.set_mode((640, 360))
uhr = pygame.time.Clock()
figur = pygame.Rect(300, 310, 40, 30)
schuesse = pygame.sprite.Group()

class Schuss(pygame.sprite.Sprite):
    def __init__(self, x, y):
        super().__init__()
        self.image = pygame.Surface((6, 16))
        self.image.fill((255, 220, 80))
        self.rect = self.image.get_rect(midbottom=(x, y))
    def update(self):
        self.rect.y -= 10
        if self.rect.bottom < 0:
            self.kill()

while True:
    for e in pygame.event.get():
        if e.type == pygame.QUIT:
            raise SystemExit
        if e.type == pygame.KEYDOWN and e.key == pygame.K_SPACE:
            schuesse.add(Schuss(figur.centerx, figur.top))
    t = pygame.key.get_pressed()
    figur.x += (t[pygame.K_RIGHT] - t[pygame.K_LEFT]) * 6
    schuesse.update()
    bild.fill((14, 14, 34))
    schuesse.draw(bild)
    pygame.draw.rect(bild, (120, 200, 255), figur, border_radius=6)
    pygame.display.flip()
    uhr.tick(60)
```
* `self.image = pygame.Surface((6, 16))`, dann `fill` mit Gelb und `self.rect = self.image.get_rect(midbottom=(x, y))`.
% szene SPACE:10-13 frames:20
% test len(schuesse) == 1 | Die Leertaste feuert einen Schuss
% test list(schuesse)[0].rect.y < 250 | Er fliegt nach oben
% szene SPACE:10-13 frames:80
% test len(schuesse) == 0 | Oben verschwindet er
% bild SPACE:5-8 SPACE:12-15 SPACE:19-22 frames:30
## Richtung und Ziel
Gegner sollen dich verfolgen, Schüsse auf ein Ziel fliegen. Dafür rechnest du mit **Vektoren**: Ziel minus Ort gibt den Pfeil dorthin, `normalize()` macht ihn genau 1 lang, mal Tempo ergibt die Bewegung.
```demo
import pygame
pygame.init()
bild = pygame.display.set_mode((640, 360))
uhr = pygame.time.Clock()
V = pygame.math.Vector2
ort = V(100, 100)
while True:
    for e in pygame.event.get():
        if e.type == pygame.QUIT:
            raise SystemExit
    ziel = V(pygame.mouse.get_pos())
    pfeil = ziel - ort  #» Der Weg vom Ort zum Ziel
    if pfeil.length() > 4:
        ort += pfeil.normalize() * 4  #» Länge 1 mal Tempo 4
    bild.fill((250, 240, 220))
    pygame.draw.circle(bild, (220, 60, 60), ziel, 8, 2)
    pygame.draw.circle(bild, (40, 40, 60), ort, 18)
    pygame.display.flip()
    uhr.tick(60)
```
?? Warum `normalize()`?
+ Damit das Tempo immer gleich ist, egal wie weit das Ziel weg ist
- Damit der Pfeil länger wird
- Damit er nach rechts zeigt
= Ohne das wäre man weit weg rasend schnell.
!! Drei Geister verfolgen die Figur. Jeder bewegt sich mit seinem Tempo auf sie zu, hält aber an, wenn er näher als 30 ist.
```start
import pygame
pygame.init()
bild = pygame.display.set_mode((640, 360))
uhr = pygame.time.Clock()
V = pygame.math.Vector2
figur = V(320, 180)
geister = [[V(30, 30), 1.5], [V(600, 40), 2], [V(320, 340), 1]]
while True:
    for e in pygame.event.get():
        if e.type == pygame.QUIT:
            raise SystemExit
    t = pygame.key.get_pressed()
    figur += V(t[pygame.K_RIGHT] - t[pygame.K_LEFT], t[pygame.K_DOWN] - t[pygame.K_UP]) * 5

    bild.fill((35, 30, 60))
    pygame.draw.circle(bild, (255, 220, 90), figur, 16)
    for ort, tempo in geister:
        pygame.draw.circle(bild, (210, 215, 255), ort, 15)
        pygame.draw.rect(bild, (210, 215, 255), (ort.x - 15, ort.y, 30, 18))
        pygame.draw.circle(bild, (30, 30, 50), ort + V(-5, -2), 3)
        pygame.draw.circle(bild, (30, 30, 50), ort + V(5, -2), 3)
    pygame.display.flip()
    uhr.tick(60)
```
```loesung
import pygame
pygame.init()
bild = pygame.display.set_mode((640, 360))
uhr = pygame.time.Clock()
V = pygame.math.Vector2
figur = V(320, 180)
geister = [[V(30, 30), 1.5], [V(600, 40), 2], [V(320, 340), 1]]
while True:
    for e in pygame.event.get():
        if e.type == pygame.QUIT:
            raise SystemExit
    t = pygame.key.get_pressed()
    figur += V(t[pygame.K_RIGHT] - t[pygame.K_LEFT], t[pygame.K_DOWN] - t[pygame.K_UP]) * 5
    for geist in geister:
        pfeil = figur - geist[0]
        if pfeil.length() > 30:
            geist[0] += pfeil.normalize() * geist[1]
    bild.fill((35, 30, 60))
    pygame.draw.circle(bild, (255, 220, 90), figur, 16)
    for ort, tempo in geister:
        pygame.draw.circle(bild, (210, 215, 255), ort, 15)
        pygame.draw.rect(bild, (210, 215, 255), (ort.x - 15, ort.y, 30, 18))
        pygame.draw.circle(bild, (30, 30, 50), ort + V(-5, -2), 3)
        pygame.draw.circle(bild, (30, 30, 50), ort + V(5, -2), 3)
    pygame.display.flip()
    uhr.tick(60)
```
* `geist[0]` ist der Ort, `geist[1]` das Tempo. Ändere `geist[0]` mit `+=`.
% szene frames:400
% test all(25 < (figur - g[0]).length() < 34 for g in geister) | Alle Geister kommen an und halten Abstand
% szene frames:11
% test 14 < (geister[0][0] - V(30, 30)).length() < 17.5 | Das Tempo stimmt
% bild frames:90
## Funken und Rauch
Explosionen, Staub, Feuer: alles **Partikel**. Viele kleine Punkte mit Ort, Geschwindigkeit und Restzeit. Sie entstehen auf einmal, fliegen auseinander, werden kleiner und verschwinden.
```demo
import pygame, random, math
pygame.init()
bild = pygame.display.set_mode((640, 360))
uhr = pygame.time.Clock()
teilchen, n = [], 0

def funken(x, y, anzahl):
    for _ in range(anzahl):
        w = random.uniform(0, math.tau)  #» Zufällige Richtung rundherum
        v = random.uniform(1, 6)
        teilchen.append([x, y, math.cos(w) * v, math.sin(w) * v, 40])  #» 40 Bilder Lebenszeit

while True:
    for e in pygame.event.get():
        if e.type == pygame.QUIT:
            raise SystemExit
    n += 1
    if n % 45 == 1:
        funken(random.randint(100, 540), random.randint(60, 200), 60)
    for t in teilchen:
        t[0] += t[2]; t[1] += t[3]
        t[3] += 0.12  #» Auch Funken fallen
        t[4] -= 1
    teilchen = [t for t in teilchen if t[4] > 0]
    bild.fill((12, 12, 24))
    for x, y, _, _, z in teilchen:
        pygame.draw.circle(bild, (255, 80 + z * 4, 60), (x, y), z / 10 + 1)  #» Kleiner und dunkler mit der Zeit
    pygame.display.flip()
    uhr.tick(60)
```
?? Warum hat jedes Teilchen eine Lebenszeit?
+ Damit es verschwindet und die Liste nicht wächst
- Damit es schneller fliegt
- Damit es bunter wird
= Ohne Ende wären es bald Hunderttausende.
!! Baue eine Rakete: Sie steht bei (320, 200). Solange die Leertaste gedrückt ist, entstehen pro Bild 3 Teilchen am Heck (320, 240), die nach unten fliegen (vy zwischen 3 und 6) und 30 Bilder leben.
```start
import pygame, random
pygame.init()
bild = pygame.display.set_mode((640, 360))
uhr = pygame.time.Clock()
teilchen = []
while True:
    for e in pygame.event.get():
        if e.type == pygame.QUIT:
            raise SystemExit
    tasten = pygame.key.get_pressed()

    bild.fill((20, 24, 60))

    pygame.draw.polygon(bild, (235, 235, 240), [(320, 130), (298, 180), (298, 235), (342, 235), (342, 180)])
    pygame.draw.circle(bild, (90, 160, 220), (320, 185), 10)
    pygame.display.flip()
    uhr.tick(60)
```
```loesung
import pygame, random
pygame.init()
bild = pygame.display.set_mode((640, 360))
uhr = pygame.time.Clock()
teilchen = []
while True:
    for e in pygame.event.get():
        if e.type == pygame.QUIT:
            raise SystemExit
    tasten = pygame.key.get_pressed()
    if tasten[pygame.K_SPACE]:
        for _ in range(3):
            teilchen.append([320, 240, random.uniform(-1, 1), random.uniform(3, 6), 30])
    for t in teilchen:
        t[0] += t[2]
        t[1] += t[3]
        t[4] -= 1
    teilchen = [t for t in teilchen if t[4] > 0]
    bild.fill((20, 24, 60))
    for x, y, vx, vy, z in teilchen:
        pygame.draw.circle(bild, (255, 80 + z * 5, 50), (x, y), z / 3 + 2)
    pygame.draw.polygon(bild, (235, 235, 240), [(320, 130), (298, 180), (298, 235), (342, 235), (342, 180)])
    pygame.draw.circle(bild, (90, 160, 220), (320, 185), 10)
    pygame.display.flip()
    uhr.tick(60)
```
* Ein Teilchen ist eine Liste `[x, y, vx, vy, zeit]`.
% szene SPACE:1-20 frames:20
% test len(teilchen) > 40 | Mit Leertaste entstehen Teilchen
% szene SPACE:1-20 frames:70
% test len(teilchen) == 0 | Nach dem Loslassen verschwinden sie
% bild SPACE:1-60 frames:60
## Eine Welt, größer als das Fenster
Der Trick hinter jeder scrollenden Welt: Nicht die Kamera bewegt sich, sondern **alles andere**. Beim Zeichnen ziehst du von jedem x die Kameraposition ab. Entfernte Berge ziehst du nur halb so stark ab, dann entsteht Tiefe.
```demo
import pygame
pygame.init()
bild = pygame.display.set_mode((640, 360))
uhr = pygame.time.Clock()
x = 100
while True:
    for e in pygame.event.get():
        if e.type == pygame.QUIT:
            raise SystemExit
    t = pygame.key.get_pressed()
    x += (t[pygame.K_RIGHT] - t[pygame.K_LEFT]) * 6 or 1
    kamera = x - 320  #» Die Figur bleibt in der Mitte
    bild.fill((250, 200, 150))
    for i in range(20):
        bx = i * 260 - kamera * 0.4  #» Weit weg: bewegt sich langsamer
        pygame.draw.polygon(bild, (200, 130, 130), [(bx, 300), (bx + 150, 120), (bx + 300, 300)])
    pygame.draw.rect(bild, (90, 70, 90), (0, 300, 640, 60))
    for i in range(60):
        pygame.draw.rect(bild, (120, 90, 110), (i * 120 - kamera, 300, 60, 8))  #» Nah: volle Bewegung
    pygame.draw.rect(bild, (40, 30, 50), (x - kamera - 15, 260, 30, 40))
    pygame.display.flip()
    uhr.tick(60)
```
?? Eine Kiste steht in der Welt bei x = 1000, die Kamera bei 800. Wo wird sie gemalt?
+ Bei 200
- Bei 1000
- Bei 1800
= 1000 minus 800.
!! Die Welt ist 2000 breit. Zeichne die Bäume mit Kamera. Die Kamera folgt der Figur, bleibt aber zwischen 0 und 1360, damit man nie über den Rand schaut.
```start
import pygame
pygame.init()
bild = pygame.display.set_mode((640, 360))
uhr = pygame.time.Clock()
baeume = [150, 420, 700, 1050, 1300, 1650, 1900]
x = 60
kamera = 0
while True:
    for e in pygame.event.get():
        if e.type == pygame.QUIT:
            raise SystemExit
    t = pygame.key.get_pressed()
    x += (t[pygame.K_RIGHT] - t[pygame.K_LEFT]) * 7
    x = max(20, min(1980, x))

    bild.fill((170, 220, 240))
    pygame.draw.rect(bild, (110, 170, 90), (0, 290, 640, 70))
    for b in baeume:
        pygame.draw.rect(bild, (110, 80, 60), (b - 8, 220, 16, 70))
        pygame.draw.circle(bild, (60, 130, 80), (b, 200), 40)
    pygame.draw.rect(bild, (200, 60, 60), (x - 15, 250, 30, 40), border_radius=6)
    pygame.display.flip()
    uhr.tick(60)
```
```loesung
import pygame
pygame.init()
bild = pygame.display.set_mode((640, 360))
uhr = pygame.time.Clock()
baeume = [150, 420, 700, 1050, 1300, 1650, 1900]
x = 60
kamera = 0
while True:
    for e in pygame.event.get():
        if e.type == pygame.QUIT:
            raise SystemExit
    t = pygame.key.get_pressed()
    x += (t[pygame.K_RIGHT] - t[pygame.K_LEFT]) * 7
    x = max(20, min(1980, x))
    kamera = max(0, min(1360, x - 320))
    bild.fill((170, 220, 240))
    pygame.draw.rect(bild, (110, 170, 90), (0, 290, 640, 70))
    for b in baeume:
        pygame.draw.rect(bild, (110, 80, 60), (b - kamera - 8, 220, 16, 70))
        pygame.draw.circle(bild, (60, 130, 80), (b - kamera, 200), 40)
    pygame.draw.rect(bild, (200, 60, 60), (x - kamera - 15, 250, 30, 40), border_radius=6)
    pygame.display.flip()
    uhr.tick(60)
```
* `kamera = max(0, min(1360, x - 320))`, und beim Zeichnen überall `- kamera`.
% szene frames:20
% test kamera == 0 | Links bleibt die Kamera am Rand
% szene RIGHT:1-100 frames:100
% test abs(kamera - (x - 320)) < 1 | In der Mitte folgt sie der Figur
% szene RIGHT:1-400 frames:400
% test kamera == 1360 | Rechts bleibt sie am Rand
% taste RIGHT
% bild RIGHT:1-90 frames:95
## Menü, Spiel, Ende
Ein Spiel besteht aus **Zuständen**: Menü, Spiel, Ende. Eine einzige Variable sagt, wo du gerade bist. In jedem Bild läuft nur der Teil, der dazu passt. So bleibt auch ein großes Spiel übersichtlich.
```demo
import pygame
pygame.init()
bild = pygame.display.set_mode((640, 360))
uhr = pygame.time.Clock()
schrift = pygame.font.Font(None, 60)
zustand, rest = "menü", 0
while True:
    for e in pygame.event.get():
        if e.type == pygame.QUIT:
            raise SystemExit
        if e.type == pygame.KEYDOWN and e.key == pygame.K_SPACE:
            if zustand == "menü":
                zustand, rest = "spiel", 180  #» Wechsel und alles zurücksetzen
            elif zustand == "ende":
                zustand = "menü"
    if zustand == "spiel":  #» Nur im Spiel läuft die Zeit
        rest -= 1
        if rest == 0:
            zustand = "ende"
    farbe, text = {"menü": ((40, 60, 120), "Leertaste zum Start"), "spiel": ((30, 110, 70), f"Noch {rest // 60 + 1}"), "ende": ((130, 40, 50), "Vorbei")}[zustand]
    bild.fill(farbe)
    b = schrift.render(text, True, (255, 255, 255))
    bild.blit(b, b.get_rect(center=(320, 180)))
    pygame.display.flip()
    uhr.tick(60)
```
?? Was ist der Vorteil einer Variable `zustand`?
+ Es kann immer nur genau ein Teil aktiv sein
- Das Spiel braucht weniger Speicher
- Man braucht keine Schleife
= Mit vielen einzelnen Schaltern kämen sie sich schnell in die Quere.
!! Baue einen Reaktionstest: `warte` (roter Grund) wechselt nach `dauer` Bildern zu `jetzt` (grün). Leertaste bei `jetzt` führt zu `fertig` und speichert die Bilder seit Grün in `reaktion`. Leertaste bei `warte` führt zu `zufrueh`. Zeige passende Texte.
```start
import pygame
pygame.init()
bild = pygame.display.set_mode((640, 360))
uhr = pygame.time.Clock()
schrift = pygame.font.Font(None, 64)
zustand = "warte"
dauer = 100
bilder = 0
reaktion = 0
while True:
    for e in pygame.event.get():
        if e.type == pygame.QUIT:
            raise SystemExit

    pygame.display.flip()
    uhr.tick(60)
```
```loesung
import pygame
pygame.init()
bild = pygame.display.set_mode((640, 360))
uhr = pygame.time.Clock()
schrift = pygame.font.Font(None, 64)
zustand = "warte"
dauer = 100
bilder = 0
reaktion = 0
farben = {"warte": (180, 50, 50), "jetzt": (40, 160, 80), "fertig": (40, 80, 160), "zufrueh": (90, 90, 90)}
while True:
    for e in pygame.event.get():
        if e.type == pygame.QUIT:
            raise SystemExit
        if e.type == pygame.KEYDOWN and e.key == pygame.K_SPACE:
            if zustand == "warte":
                zustand = "zufrueh"
            elif zustand == "jetzt":
                zustand = "fertig"
                reaktion = bilder - dauer
    bilder += 1
    if zustand == "warte" and bilder >= dauer:
        zustand = "jetzt"
    texte = {"warte": "Warte auf Grün", "jetzt": "Jetzt!", "fertig": f"{reaktion * 1000 // 60} Millisekunden", "zufrueh": "Zu früh"}
    bild.fill(farben[zustand])
    b = schrift.render(texte[zustand], True, (255, 255, 255))
    bild.blit(b, b.get_rect(center=(320, 180)))
    pygame.display.flip()
    uhr.tick(60)
```
* Bei der Leertaste fragst du zuerst, in welchem Zustand du bist.
% szene frames:50
% test zustand == "warte" | Am Anfang heißt es warten
% szene frames:140
% test zustand == "jetzt" | Dann wird es grün
% szene SPACE:20-22 frames:60
% test zustand == "zufrueh" | Zu frühes Drücken wird erkannt
% szene SPACE:120-122 frames:160
% test zustand == "fertig" and 10 < reaktion < 30 | Die Reaktion wird gemessen
### Sprung über die Dächer | gross
!! Ein richtiges Jump-and-run: laufen, springen, Plattformen, Münzen, ein Ziel. Alles, was du gelernt hast, kommt zusammen: Schwerkraft, Kamera, Zustände, Teilchen.
~ Eine Welt aus mindestens 8 Plattformen, breiter als das Fenster, mit scrollender Kamera
~ Die Figur `figur` (ein `Rect`) läuft mit links und rechts, springt mit der Leertaste und landet auf Plattformen
~ Münzen einsammeln erhöht `muenzen`, oben links steht `Münzen: 0`
~ Wer herunterfällt, beginnt wieder am Start
~ Eine Fahne am Ende setzt `gewonnen = True` und zeigt `Geschafft!`
~ Mach es schön: Himmel, Häuser im Hintergrund, Staub beim Landen
```start
import pygame, random
pygame.init()
bild = pygame.display.set_mode((800, 450))
uhr = pygame.time.Clock()
schrift = pygame.font.Font(None, 40)

plattformen = [pygame.Rect(0, 370, 400, 80), pygame.Rect(480, 320, 200, 130)]
figur = pygame.Rect(60, 300, 30, 44)
vy = 0
am_boden = False
muenzen = 0
gewonnen = False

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
bild = pygame.display.set_mode((800, 450))
uhr = pygame.time.Clock()
schrift = pygame.font.Font(None, 40)
gross = pygame.font.Font(None, 120)

plattformen = [pygame.Rect(*r) for r in [
    (0, 370, 420, 80), (490, 320, 210, 130), (770, 270, 170, 180), (1010, 330, 240, 120), (1330, 280, 130, 170),
    (1530, 220, 150, 230), (1750, 300, 200, 150), (2020, 240, 160, 210), (2260, 320, 500, 130)]]
geld = [pygame.Rect(x, y, 20, 20) for x, y in [(300, 330), (560, 280), (620, 280), (840, 230), (1080, 290), (1160, 290), (1385, 240), (1595, 180), (1840, 260), (2090, 200)]]
fahne = pygame.Rect(2620, 220, 12, 100)
figur = pygame.Rect(60, 300, 30, 44)
vx, vy = 0, 0
am_boden = False
muenzen = 0
gewonnen = False
kamera = 0
staub = []
random.seed(4)
haeuser = [(i * 95, random.randint(110, 250), random.randint(60, 90)) for i in range(28)]
bilder = 0

def neustart():
    global vx, vy
    figur.topleft = (60, 300)
    vx = vy = 0

while True:
    for e in pygame.event.get():
        if e.type == pygame.QUIT:
            raise SystemExit
        if e.type == pygame.KEYDOWN and e.key == pygame.K_SPACE and am_boden and not gewonnen:
            vy = -13.5
    bilder += 1
    t = pygame.key.get_pressed()
    if not gewonnen:
        vx += ((t[pygame.K_RIGHT] - t[pygame.K_LEFT]) * 6 - vx) * 0.25

        # erst waagerecht bewegen, dann senkrecht: So weiß man, von welcher Seite man anstößt
        figur.x += round(vx)
        figur.x = max(0, figur.x)
        for p in plattformen:
            if figur.colliderect(p):
                if vx > 0:
                    figur.right = p.left
                else:
                    figur.left = p.right
                vx = 0
        vy = min(16, vy + 0.7)
        figur.y += round(vy)
        war_oben = not am_boden
        am_boden = False
        for p in plattformen:
            if figur.colliderect(p):
                if vy > 0:
                    figur.bottom = p.top
                    am_boden = True
                else:
                    figur.top = p.bottom
                if am_boden and war_oben and vy > 4:
                    for _ in range(10):
                        staub.append([figur.centerx, figur.bottom, random.uniform(-3, 3), random.uniform(-2, 0), 20])
                vy = 0 if vy < 0 else 1
        if figur.top > 600:
            neustart()
        for m in geld[:]:
            if figur.colliderect(m):
                geld.remove(m)
                muenzen += 1
                for _ in range(12):
                    staub.append([m.centerx, m.centery, random.uniform(-4, 4), random.uniform(-4, 4), 25])
        if figur.colliderect(fahne):
            gewonnen = True

    for s in staub:
        s[0] += s[2]
        s[1] += s[3]
        s[4] -= 1
    staub = [s for s in staub if s[4] > 0]
    ziel = max(0, min(1960, figur.centerx - 330))
    kamera += (ziel - kamera) * 0.12

    # Himmel in Streifen, damit ein weicher Übergang entsteht
    for i in range(15):
        k = i / 14
        pygame.draw.rect(bild, (int(38 + 210 * k), int(44 + 110 * k), int(96 + 20 * k)), (0, i * 30, 800, 30))
    pygame.draw.circle(bild, (255, 214, 150), (610, 300), 56)
    for i, (x, h, b) in enumerate(haeuser):
        hx = x - kamera * 0.35
        if -120 < hx < 820:
            pygame.draw.rect(bild, (70, 50, 98), (hx, 450 - h, b, h))
            for fy in range(3):
                for fx in range(2):
                    if (i * 7 + fy * 3 + fx) % 3:
                        pygame.draw.rect(bild, (244, 184, 110), (hx + 14 + fx * 26, 450 - h + 16 + fy * 34, 12, 16))
    for p in plattformen:
        r = p.move(-kamera, 0)
        pygame.draw.rect(bild, (36, 30, 58), r)
        pygame.draw.rect(bild, (226, 96, 88), (r.x - 4, r.y, r.w + 8, 14), border_radius=4)
        for fy in range(r.y + 34, 450, 40):
            for fx in range(int(r.x) + 18, int(r.right) - 24, 42):
                pygame.draw.rect(bild, (64, 54, 92), (fx, fy, 16, 20))
    for m in geld:
        breite = abs(math.sin(bilder * 0.07 + m.x)) * 16 + 4
        pygame.draw.ellipse(bild, (255, 208, 74), (m.centerx - breite / 2 - kamera, m.y, breite, 20))
    f = fahne.move(-kamera, 0)
    pygame.draw.rect(bild, (240, 240, 240), f)
    pygame.draw.polygon(bild, (80, 200, 140), [(f.right, f.y), (f.right + 54, f.y + 18 + math.sin(bilder * .1) * 4), (f.right, f.y + 36)])
    for x, y, a, b, z in staub:
        pygame.draw.circle(bild, (255, 236, 200), (x - kamera, y), z / 6 + 1)
    k = figur.move(-kamera, 0)
    pygame.draw.rect(bild, (250, 246, 240), k, border_radius=9)
    pygame.draw.rect(bild, (36, 30, 58), (k.x + (15 if vx >= 0 else 3), k.y + 11, 12, 8), border_radius=3)
    pygame.draw.rect(bild, (80, 200, 140), (k.x, k.y + 24, 30, 6))
    bild.blit(schrift.render(f"Münzen: {muenzen}", True, (255, 255, 255)), (20, 16))
    if gewonnen:
        text = gross.render("Geschafft!", True, (255, 255, 255))
        bild.blit(text, text.get_rect(center=(400, 180)))
    pygame.display.flip()
    uhr.tick(60)
```
* Fang klein an: erst Laufen und Springen auf einer Plattform. Dann die Kamera, dann Münzen, zum Schluss die Schönheit.
* Bewege erst x und prüfe Zusammenstöße, dann y und prüfe nochmal. Sonst weißt du nicht, ob du auf oder an der Wand bist.
* Wer nach unten fällt (`vy > 0`) und eine Plattform trifft, landet: `figur.bottom = p.top`.
% text /Münzen: 0/ | Oben steht `Münzen: 0`
% test len(plattformen) >= 8 | Mindestens 8 Plattformen
% szene frames:60
% test am_boden | Die Figur landet auf der ersten Plattform
% szene SPACE:50-55 frames:62
% test not am_boden | Die Leertaste lässt sie springen
% szene RIGHT:20-60 frames:60
% test figur.x > 200 | Sie läuft nach rechts
% szene RIGHT:20-600 frames:600
% test figur.x < 1600 | Herunterfallen führt zurück zum Start
% taste RIGHT,LEFT
% bild RIGHT:20-125 SPACE:88-92 RIGHT:125-160 frames:165

# Eine KI von null
Kein fertiges Paket, nur Rechnen. Am Ende lernt dein eigenes neuronales Netz.
## Aus Beispielen raten
Die einfachste KI überhaupt: **nächster Nachbar**. Du hast bekannte Beispiele. Kommt etwas Neues, suchst du das ähnlichste Beispiel und nimmst dessen Antwort. „Ähnlich“ heißt: kleiner Abstand.
```demo
import math
# Gewicht in Gramm, Durchmesser in cm
beispiele = [((150, 7), "Apfel"), ((170, 8), "Apfel"), ((8, 2), "Kirsche"), ((10, 2.2), "Kirsche"), ((1200, 20), "Melone")]

def rate(neu):
    def abstand(b):
        return math.dist(b[0], neu)  #» Luftlinie zwischen zwei Punkten
    return min(beispiele, key=abstand)[1]  #» Das nächste Beispiel gewinnt

print(rate((160, 7.5)))
print(rate((12, 2)))
print(rate((900, 17)))
```
?? Was braucht dieses Verfahren, um besser zu werden?
+ Mehr und bessere Beispiele
- Eine längere Schleife
- Einen schnelleren Computer
= Es kann nur kennen, was in den Beispielen steckt.
!! Ein einzelner Nachbar kann ein Ausreißer sein. Schreibe `rate(neu, k)`: Nimm die `k` nächsten Beispiele und gib die häufigste Antwort zurück.
```start
import math
beispiele = [((1, 1), "Katze"), ((1, 2), "Katze"), ((2, 1), "Katze"), ((2.2, 2.2), "Hund"), ((6, 6), "Hund"), ((7, 6), "Hund"), ((6, 7), "Hund")]

def rate(neu, k):
    

print(rate((2, 2), 1))
print(rate((2, 2), 3))
```
```loesung
import math
beispiele = [((1, 1), "Katze"), ((1, 2), "Katze"), ((2, 1), "Katze"), ((2.2, 2.2), "Hund"), ((6, 6), "Hund"), ((7, 6), "Hund"), ((6, 7), "Hund")]

def rate(neu, k):
    nah = sorted(beispiele, key=lambda b: math.dist(b[0], neu))[:k]
    antworten = [a for _, a in nah]
    return max(set(antworten), key=antworten.count)

print(rate((2, 2), 1))
print(rate((2, 2), 3))
```
* Sortiere nach Abstand und schneide mit `[:k]` ab.
* Häufigste Antwort: `max(set(antworten), key=antworten.count)`
% test rate((6.5, 6.5), 3) == "Hund" | Bei (6.5, 6.5) ist es ein Hund
## Lernen heißt: Fehler verkleinern
Hier lernt das Programm eine Regel `y = a * x`, ohne dass wir ihm `a` verraten. Es rät, misst den **Fehler** und schiebt `a` ein kleines Stück in die Richtung, die den Fehler kleiner macht. Das heißt **Gradientenabstieg**, und genau so lernen auch die größten KI-Modelle.
```demo
daten = [(1, 3), (2, 6), (3, 9)]  #» Versteckte Regel: mal 3
a = 0.0  #» Wir starten ahnungslos
for runde in range(1, 31):
    steigung = 0
    for x, y in daten:
        fehler = a * x - y  #» Zu viel ist plus, zu wenig ist minus
        steigung += 2 * fehler * x  #» In welche Richtung wächst der Fehler?
    a -= 0.01 * steigung  #» Ein kleiner Schritt in die Gegenrichtung
    if runde in (1, 2, 5, 10, 30):
        print(f"Runde {runde}: a = {a:.3f}")
```
?? Was passiert, wenn die Schrittweite viel zu groß ist?
+ a springt über das Ziel hinaus und wird immer schlechter
- Es lernt sofort perfekt
- Nichts
= Kleine Schritte dauern länger, kommen aber an.
!! Jetzt mit zwei Zahlen: Finde `a` und `b` in `y = a * x + b`. Die Steigung für `b` ist `2 * fehler` (ohne `x`). Mach 2000 Runden mit Schrittweite 0.02 und gib beide auf zwei Stellen aus.
```start
daten = [(0, 5), (1, 7), (2, 9), (3, 11)]
a, b = 0.0, 0.0
```
```loesung
daten = [(0, 5), (1, 7), (2, 9), (3, 11)]
a, b = 0.0, 0.0
for runde in range(2000):
    sa = sb = 0
    for x, y in daten:
        fehler = a * x + b - y
        sa += 2 * fehler * x
        sb += 2 * fehler
    a -= 0.02 * sa
    b -= 0.02 * sb
print(f"a = {a:.2f}, b = {b:.2f}")
```
* Sammle zwei Steigungen, `sa` und `sb`, und ändere beide erst nach der inneren Schleife.
% test abs(a - 2) < 0.01 and abs(b - 5) < 0.01 | Gefunden: a = 2 und b = 5
% nicht /\ba\s*=\s*2(\.0*)?\s*$/ | Das Programm findet die Werte selbst
## Ein Neuron
Ein künstliches **Neuron** nimmt Eingaben, multipliziert jede mit einem **Gewicht**, zählt alles zusammen und drückt das Ergebnis mit der **Sigmoid**-Funktion zwischen 0 und 1. Große Gewichte bedeuten: Diese Eingabe ist wichtig.
```demo
import math
def sigmoid(x):
    return 1 / (1 + math.exp(-x))  #» Macht aus jeder Zahl etwas zwischen 0 und 1

for x in (-6, -1, 0, 1, 6):
    print(x, round(sigmoid(x), 3))

def neuron(eingaben, gewichte, schwelle):
    summe = sum(e * g for e, g in zip(eingaben, gewichte)) + schwelle  #» zip geht beide Listen zusammen durch
    return sigmoid(summe)

# Gehe ich ins Kino? Eingaben: guter Film, Freunde dabei, Hausaufgaben
print(round(neuron([1, 1, 0], [4, 3, -5], -3), 2))
print(round(neuron([1, 0, 1], [4, 3, -5], -3), 2))
```
?? Was bedeutet das Gewicht -5 bei den Hausaufgaben?
+ Sie sprechen stark dagegen
- Sie sind egal
- Es ist ein Fehler
= Negative Gewichte drücken das Ergebnis nach unten.
!! Lass ein Neuron **ODER** lernen. Rechne je Beispiel den Fehler `ausgabe - ziel` und zieh von jedem Gewicht `fehler * eingabe` ab, von `s` nur `fehler`. 500 Runden, Gewichte beginnen bei 0. Gib dann für alle vier Eingaben die gerundete Antwort aus.
```start
import math
daten = [((0, 0), 0), ((0, 1), 1), ((1, 0), 1), ((1, 1), 1)]
g1, g2, s = 0.0, 0.0, 0.0

def neuron(a, b):
    return 1 / (1 + math.exp(-(a * g1 + b * g2 + s)))

```
```loesung
import math
daten = [((0, 0), 0), ((0, 1), 1), ((1, 0), 1), ((1, 1), 1)]
g1, g2, s = 0.0, 0.0, 0.0

def neuron(a, b):
    return 1 / (1 + math.exp(-(a * g1 + b * g2 + s)))

for runde in range(500):
    for (a, b), ziel in daten:
        fehler = neuron(a, b) - ziel
        g1 -= fehler * a
        g2 -= fehler * b
        s -= fehler

for (a, b), ziel in daten:
    print(a, b, "->", round(neuron(a, b)))
```
* Zwei Schleifen: außen 500 Runden, innen die vier Beispiele.
% test neuron(0, 0) < 0.1 and neuron(1, 0) > 0.9 | Das Neuron ist sich sicher
% code /-=\s*fehler/ | Die Gewichte werden gelernt
### Neuronales Netz
!! Ein einzelnes Neuron schafft **entweder oder** nicht (1, wenn genau eine Eingabe 1 ist). Dafür brauchst du ein Netz mit einer versteckten Schicht. Du baust und trainierst es komplett selbst, ohne Bibliothek.
~ 4 versteckte Neuronen, jedes mit 2 Gewichten und Schwelle, dann ein Ausgabe-Neuron
~ **Vorwärts**: Eingaben durch die versteckten Neuronen, deren Werte in die Ausgabe
~ **Rückwärts**: Fehler der Ausgabe ist `(aus - ziel) * aus * (1 - aus)`
~ Fehler jedes versteckten Neurons: `fehler_aus * gewicht_zur_ausgabe * h * (1 - h)`
~ Ändere alle Gewichte um Schrittweite 2 mal Fehler mal Eingabe, 5000 Runden
~ Gib für alle vier Fälle `0 1 -> 1` aus und am Ende `Gelernt!`, wenn alles stimmt
```start
import math, random
random.seed(3)
daten = [((0, 0), 0), ((0, 1), 1), ((1, 0), 1), ((1, 1), 0)]

def sig(x):
    return 1 / (1 + math.exp(-x))

# je verstecktem Neuron: Gewicht 1, Gewicht 2, Schwelle
versteckt = [[random.uniform(-1, 1) for _ in range(3)] for _ in range(4)]
ausgang = [random.uniform(-1, 1) for _ in range(5)]  # 4 Gewichte und Schwelle

def vorwaerts(a, b):
    

```
```loesung
import math, random
random.seed(3)
daten = [((0, 0), 0), ((0, 1), 1), ((1, 0), 1), ((1, 1), 0)]

def sig(x):
    return 1 / (1 + math.exp(-x))

# je verstecktem Neuron: Gewicht 1, Gewicht 2, Schwelle
versteckt = [[random.uniform(-1, 1) for _ in range(3)] for _ in range(4)]
ausgang = [random.uniform(-1, 1) for _ in range(5)]  # 4 Gewichte und Schwelle

def vorwaerts(a, b):
    h = [sig(a * g[0] + b * g[1] + g[2]) for g in versteckt]
    aus = sig(sum(x * g for x, g in zip(h, ausgang)) + ausgang[4])
    return h, aus

for runde in range(5000):
    for (a, b), ziel in daten:
        h, aus = vorwaerts(a, b)
        fehler_aus = (aus - ziel) * aus * (1 - aus)
        for i in range(4):
            fehler_h = fehler_aus * ausgang[i] * h[i] * (1 - h[i])
            versteckt[i][0] -= 2 * fehler_h * a
            versteckt[i][1] -= 2 * fehler_h * b
            versteckt[i][2] -= 2 * fehler_h
            ausgang[i] -= 2 * fehler_aus * h[i]
        ausgang[4] -= 2 * fehler_aus

alles_richtig = True
for (a, b), ziel in daten:
    antwort = round(vorwaerts(a, b)[1])
    print(a, b, "->", antwort)
    if antwort != ziel:
        alles_richtig = False
if alles_richtig:
    print("Gelernt!")
```
* `vorwaerts` gibt am besten beides zurück: die Liste `h` und den Wert `aus`.
* Berechne `fehler_h`, **bevor** du `ausgang[i]` änderst.
% test len(versteckt) == 4 | Vier versteckte Neuronen
% nicht /import\s+(numpy|torch|sklearn)/ | Ohne fertige Bibliothek

# 3D-Welten | art 3d
Räume, durch die man laufen kann. Mit ursina reichen wenige Zeilen.
## Dein erster Würfel
In 3D hat jeder Punkt drei Zahlen: `x` nach rechts, `y` nach **oben**, `z` in die Tiefe, von dir weg. Alles in der Welt ist eine `Entity`: ein `model` (Form), eine `color`, ein Ort und eine Größe (`scale`).
```demo
from ursina import *
app = Ursina()

Entity(model="cube", color=color.orange, position=(-3, 0, 0))
Entity(model="sphere", color=color.azure, position=(0, 0, 0), scale=2)  #» Doppelt so groß
Entity(model="cube", color=color.lime, position=(3, 0, 0), scale=(1, 3, 1))  #» Nur nach oben gestreckt
Entity(model="plane", scale=20, y=-1.5, color=color.light_gray)  #» Eine große flache Ebene als Boden

camera.position = (0, 4, -16)  #» Zurück und etwas nach oben
camera.look_at((0, 0, 0))  #» Blick auf die Mitte
app.run()
```
?? Wohin zeigt die y-Achse in ursina?
+ Nach oben
- In die Tiefe
- Nach rechts
= Anders als bei pygame ist mehr y hier höher.
!! Baue einen Schneemann aus drei weißen Kugeln: unten Größe 2, darüber 1.5, oben 1. Dazu ein Boden.
```start
from ursina import *
app = Ursina()

Entity(model="plane", scale=20, color=color.azure)

camera.position = (0, 4, -14)
camera.look_at((0, 1.8, 0))
app.run()
```
```loesung
from ursina import *
app = Ursina()

Entity(model="plane", scale=20, color=color.azure)
Entity(model="sphere", color=color.white, scale=2, y=0.9)
Entity(model="sphere", color=color.white, scale=1.5, y=2.4)
Entity(model="sphere", color=color.white, scale=1, y=3.5)
Entity(model="sphere", color=color.black, scale=0.12, position=(-0.17, 3.6, -0.46))
Entity(model="sphere", color=color.black, scale=0.12, position=(0.17, 3.6, -0.46))
Entity(model="sphere", color=color.orange, scale=(0.15, 0.15, 0.6), position=(0, 3.45, -0.65))

camera.position = (0, 4, -14)
camera.look_at((0, 1.8, 0))
app.run()
```
* Die erste Kugel liegt bei `y=0.9`, die nächste bei `y=2.4`, der Kopf bei `y=3.5`.
% form kugel>=3 | Drei Kugeln
% form objekt>=4 | Boden und Schneemann
## Bewegung in 3D
Schreibst du eine Funktion `update()`, ruft ursina sie in jedem Bild auf. `time.dt` ist die Zeit seit dem letzten Bild. Mal `time.dt` heißt: **pro Sekunde**, egal wie schnell der Computer ist. Tasten stehen in `held_keys`, gedrückt ist 1.
```demo
from ursina import *
app = Ursina()
Entity(model="plane", scale=20, texture="grass")
w = Entity(model="cube", color=color.red, y=1)
camera.position = (0, 8, -18)
camera.look_at(w)

def update():  #» Läuft in jedem Bild
    w.rotation_y += 90 * time.dt  #» 90 Grad pro Sekunde
    w.x += (held_keys["d"] - held_keys["a"]) * 5 * time.dt  #» 5 Meter pro Sekunde

def input(key):  #» Läuft einmal pro Tastendruck
    if key == "space":
        w.color = color.random_color()

app.run()
```
?? Wozu multipliziert man mit `time.dt`?
+ Damit es auf jedem Gerät gleich schnell läuft
- Damit es ruckelt
- Damit die Zahl größer wird
= Schnelle Geräte zeichnen mehr Bilder, dafür ist dt kleiner.
!! Steuere die Kugel `ball` mit W, A, S, D über die Wiese, 6 Meter pro Sekunde. W geht in die Tiefe (`z`).
```start
from ursina import *
app = Ursina()
Entity(model="plane", scale=30, texture="grass")
ball = Entity(model="sphere", color=color.orange, y=0.5)
camera.position = (0, 12, -20)
camera.look_at((0, 0, 0))

def update():
    pass

app.run()
```
```loesung
from ursina import *
app = Ursina()
Entity(model="plane", scale=30, texture="grass")
ball = Entity(model="sphere", color=color.orange, y=0.5)
camera.position = (0, 12, -20)
camera.look_at((0, 0, 0))

def update():
    ball.x += (held_keys["d"] - held_keys["a"]) * 6 * time.dt
    ball.z += (held_keys["w"] - held_keys["s"]) * 6 * time.dt

app.run()
```
* `held_keys["d"] - held_keys["a"]` ist 1, -1 oder 0.
% szene D:1-61 frames:70
% test 5 < ball.x < 7 | D bewegt nach rechts, 6 Meter pro Sekunde
% szene W:1-61 frames:70
% test 5 < ball.z < 7 | W bewegt in die Tiefe
% szene A:1-31 S:1-31 frames:40
% test ball.x < -2 and ball.z < -2 | A und S gehen zurück
## Oberflächen und Licht
Mit `texture` bekommt eine Fläche Struktur, etwa `"brick"`, `"wood"`, `"stone"`, `"water"`, `"metal"` oder `"glass"`. `Sky()` setzt einen Himmel, `DirectionalLight` ist die Sonne. `color` färbt die Textur ein. In einer Schleife baust du daraus Mauern und Türme.
```demo
from ursina import *
app = Ursina()
Sky()  #» Himmel rundherum
sonne = DirectionalLight()
sonne.look_at(Vec3(1, -1.2, 0.8))  #» Von wo das Licht kommt
Entity(model="plane", scale=40, texture="grass")
for i in range(5):
    Entity(model="cube", texture="stone", scale=(1.6, 5, 1.6), position=(i * 4 - 8, 2.5, 3))  #» Fünf Säulen
Entity(model="cube", texture="wood", scale=(19, 0.6, 2.4), position=(0, 5.3, 3))
Entity(model="sphere", texture="metal", scale=2, position=(0, 1, -2))
EditorCamera()  #» Mit der Maus drehen und zoomen
app.run()
```
?? Was macht `EditorCamera()`?
+ Du kannst mit Maus oder Finger um die Szene drehen
- Sie macht ein Foto
- Sie folgt einer Figur
= Praktisch, um eine Szene von allen Seiten zu prüfen.
!! Baue einen runden Turm aus mindestens 60 Ziegeln (`texture="brick"`): 6 Ringe mit je 12 Würfeln. Dazu Himmel und Wiese. Ort im Kreis: `x = cos(w) * 3`, `z = sin(w) * 3`.
```start
from ursina import *
app = Ursina()
Sky()
Entity(model="plane", scale=40, texture="grass")

camera.position = (0, 9, -20)
camera.look_at((0, 3, 0))
app.run()
```
```loesung
from ursina import *
app = Ursina()
Sky()
Entity(model="plane", scale=40, texture="grass")
for ring in range(6):
    for i in range(12):
        w = (i + ring % 2 * 0.5) * 2 * pi / 12
        Entity(model="cube", texture="brick", scale=(0.7, 0.95, 1.5), position=(cos(w) * 3, 0.5 + ring, sin(w) * 3), rotation_y=-degrees(w))
for i in range(6):
    w = i * 2 * pi / 6
    Entity(model="cube", texture="stone", scale=(0.9, 0.9, 1.6), position=(cos(w) * 3, 6.4, sin(w) * 3), rotation_y=-degrees(w))

camera.position = (0, 9, -20)
camera.look_at((0, 3, 0))
app.run()
```
* Winkel für Würfel `i`: `w = i * 2 * pi / 12`
* Drehen, damit sie zur Mitte zeigen: `rotation_y=-degrees(w)`
% form wuerfel>=60 | Mindestens 60 Würfel
% code /for[\s\S]*for/ | Zwei Schleifen: Ringe und Würfel
% code /brick/ | Die Textur ist `brick`
% code /Sky\(\)/ | Es gibt einen Himmel
## Mit eigenen Augen
`FirstPersonController` ist eine fertige Figur: laufen mit WASD, umsehen mit der Maus, springen mit der Leertaste. Damit man nicht durch Wände fällt, brauchen Dinge einen `collider="box"`. Auf dem Handy ziehst du zum Umsehen über das Bild.
```demo
from ursina import *
from ursina.prefabs.first_person_controller import FirstPersonController
app = Ursina()
Sky()
Entity(model="plane", scale=60, texture="grass", collider="box")  #» Ohne collider fällt man durch
for i in range(8):
    Entity(model="cube", texture="wood", scale=(2, 0.4, 2), position=(0, i * 0.8 + 0.4, i * 2.4 + 5), collider="box")  #» Eine Treppe
spieler = FirstPersonController(position=(0, 0, -2))
app.run()
```
?? Du fällst durch den Boden. Was fehlt?
+ collider="box" am Boden
- Eine Textur
- Mehr Licht
= Ohne Collider ist ein Ding nur zu sehen, aber nicht fest.
!! Baue einen Raum: Boden 20 mal 20, vier Wände (4 hoch) mit `collider="box"`, darin den Controller als `spieler`. Man darf nicht durch die Wände kommen.
```start
from ursina import *
from ursina.prefabs.first_person_controller import FirstPersonController
app = Ursina()
Sky()
Entity(model="cube", scale=(20, 1, 20), y=-0.5, texture="stone", collider="box")

spieler = FirstPersonController()
app.run()
```
```loesung
from ursina import *
from ursina.prefabs.first_person_controller import FirstPersonController
app = Ursina()
Sky()
Entity(model="cube", scale=(20, 1, 20), y=-0.5, texture="stone", collider="box")
for x, z, breite, tiefe in [(0, 10, 20, 1), (0, -10, 20, 1), (10, 0, 1, 20), (-10, 0, 1, 20)]:
    Entity(model="cube", texture="brick", scale=(breite, 4, tiefe), position=(x, 2, z), collider="box")
Entity(model="cube", texture="wood", scale=2, position=(4, 1, 5), collider="box")
Entity(model="sphere", texture="metal", scale=1.4, position=(-3, 0.7, 6))

spieler = FirstPersonController()
app.run()
```
* Eine Wand hinten: `scale=(20, 4, 1), position=(0, 2, 10)`.
% szene W:5-300 frames:300
% test 5 < spieler.z < 10 and spieler.y > -1 | Vorn hält die Wand
% szene S:5-300 frames:300
% test -10 < spieler.z < -5 | Hinten hält die Wand
% szene D:5-300 frames:300
% test 5 < spieler.x < 10 | Rechts hält die Wand
% szene A:5-300 frames:300
% test -10 < spieler.x < -5 | Links hält die Wand
## Treffen mit Strahlen
Ein **Strahl** (Raycast) ist eine unsichtbare Linie. `raycast(start, richtung)` sagt dir, was sie zuerst trifft. Damit funktionieren Schüsse, Anklicken und „Steht da jemand vor mir?“. `camera.world_position` und `camera.forward` ergeben den Strahl aus deinen Augen.
```demo
from ursina import *
app = Ursina()
Sky()
Entity(model="plane", scale=40, texture="sand", collider="box")
ziele = [Entity(model="cube", color=color.red, scale=1.5, position=(x, 1, 6), collider="box") for x in (-4, 0, 4)]
turm = Entity(model="cube", texture="metal", scale=(1, 1, 2), y=1)
strahl = Entity(model="cube", color=color.yellow, scale=(0.05, 0.05, 20))
camera.position = (0, 9, -14)
camera.look_at((0, 0, 3))

def update():
    turm.rotation_y = sin(time.time()) * 40
    strahl.position, strahl.rotation = turm.position + turm.forward * 11, turm.rotation
    for z in ziele:
        z.color = color.red
    treffer = raycast(turm.position, turm.forward, distance=20, ignore=[turm])  #» Sich selbst nicht treffen
    if treffer.hit and treffer.entity in ziele:
        treffer.entity.color = color.lime  #» Das getroffene Ding

app.run()
```
?? Warum `ignore=[turm]`?
+ Sonst träfe der Strahl den Turm, aus dem er kommt
- Damit der Turm unsichtbar ist
- Damit es schneller geht
= Der Strahl beginnt mitten im Turm.
!! Schießbude: Die Leertaste schickt einen Strahl aus der Kamera nach vorn. Trifft er eine Dose, verschwindet sie mit `destroy` und `punkte` steigt. Der Text zeigt die Punkte.
```start
from ursina import *
app = Ursina()
Sky()
Entity(model="plane", scale=40, texture="wood", y=-2)
Entity(model="cube", texture="brick", scale=(20, 8, 1), position=(0, 2, 12), collider="box")
dosen = [Entity(model="cylinder", texture="metal", scale=(1, 1.6, 1), position=(x, 0, 8), collider="box") for x in (-4, -2, 0, 2, 4)]
punkte = 0
anzeige = Text(text="Punkte: 0", position=(-0.85, 0.46), scale=2)
camera.position = (0, 0, -6)
camera.fov = 70

def update():
    camera.x += (held_keys["d"] - held_keys["a"]) * 4 * time.dt

def input(key):
    global punkte

app.run()
```
```loesung
from ursina import *
app = Ursina()
Sky()
Entity(model="plane", scale=40, texture="wood", y=-2)
Entity(model="cube", texture="brick", scale=(20, 8, 1), position=(0, 2, 12), collider="box")
dosen = [Entity(model="cylinder", texture="metal", scale=(1, 1.6, 1), position=(x, 0, 8), collider="box") for x in (-4, -2, 0, 2, 4)]
punkte = 0
anzeige = Text(text="Punkte: 0", position=(-0.85, 0.46), scale=2)
camera.position = (0, 0, -6)
camera.fov = 70

def update():
    camera.x += (held_keys["d"] - held_keys["a"]) * 4 * time.dt

def input(key):
    global punkte
    if key == "space":
        treffer = raycast(camera.world_position, camera.forward, distance=50)
        if treffer.hit and treffer.entity in dosen:
            dosen.remove(treffer.entity)
            destroy(treffer.entity)
            punkte += 1
            anzeige.text = f"Punkte: {punkte}"

app.run()
```
* `treffer = raycast(camera.world_position, camera.forward, distance=50)`
* Entferne die Dose auch aus der Liste `dosen`.
% szene SPACE:10-13 frames:30
% test punkte == 1 and len(dosen) == 4 | Ein Schuss trifft die mittlere Dose
% text /Punkte: 1/ | Der Text zählt mit
% szene SPACE:10-13 SPACE:20-23 frames:40
% test punkte == 1 | Dieselbe Dose zählt nur einmal
## Klicken und bauen
Mit `on_click` reagiert ein Ding auf Klicks, wenn es einen Collider hat. Trifft der Strahl eine Fläche, sagt `normal`, in welche Richtung sie zeigt. Ort plus `normal` ist genau das Feld daneben. So setzt man in Klötzchenspielen neue Blöcke.
```demo
from ursina import *
app = Ursina()
Sky()
Entity(model="plane", scale=30, texture="grass", y=-0.5)

class Block(Button):  #» Ein Knopf in der Welt, reagiert auf Klicks
    def __init__(self, ort):
        super().__init__(parent=scene, position=ort, model="cube", texture="brick", color=color.white, collider="box")
        self.on_click = self.weg
    def weg(self):
        self.animate_scale(0, duration=0.2)  #» Schrumpfen
        destroy(self, delay=0.2)  #» Und dann löschen

for x in range(-3, 4):
    for y in range(3):
        Block((x, y, 0))
camera.position = (6, 6, -14)
camera.look_at((0, 1, 0))
app.run()
```
?? Ein Block steht bei (2, 0, 0), du triffst seine Oberseite. Wo kommt der neue hin?
+ (2, 1, 0)
- (2, 0, 1)
- (3, 0, 0)
= Die Oberseite zeigt nach oben: normal ist (0, 1, 0).
!! Die Leertaste setzt dort, wo du hinschaust, einen neuen Block: `treffer.entity.position + treffer.normal`. Alle Blöcke stehen in der Liste `bloecke`.
```start
from ursina import *
app = Ursina()
Sky()
bloecke = []

def setze(ort):
    bloecke.append(Entity(model="cube", texture="stone", position=ort, collider="box"))

for x in range(-3, 4):
    for z in range(-3, 4):
        setze((x, 0, z))

camera.position = (0, 6, -9)
camera.look_at((0, 0, 0))

def input(key):
    pass

app.run()
```
```loesung
from ursina import *
app = Ursina()
Sky()
bloecke = []

def setze(ort):
    bloecke.append(Entity(model="cube", texture="stone", position=ort, collider="box"))

for x in range(-3, 4):
    for z in range(-3, 4):
        setze((x, 0, z))

camera.position = (0, 6, -9)
camera.look_at((0, 0, 0))

def input(key):
    if key == "space":
        treffer = raycast(camera.world_position, camera.forward, distance=60)
        if treffer.hit:
            setze(treffer.entity.position + treffer.normal)

app.run()
```
* Bei `key == "space"`: Strahl schicken, bei Treffer `setze(treffer.entity.position + treffer.normal)`.
% test len(bloecke) == 49 | Am Anfang sind es 49 Blöcke
% szene SPACE:10-13 frames:30
% test len(bloecke) == 50 and bloecke[-1].y == 1 | Ein neuer Block sitzt oben drauf
% szene SPACE:10-13 SPACE:20-23 SPACE:30-33 frames:45
% test len(bloecke) == 52 | Man kann weiterbauen
% bild SPACE:10-13 SPACE:20-23 SPACE:30-33 frames:45
### Klötzchenwelt
!! Bau deine eigene Klötzchenwelt: Gelände mit Hügeln, herumlaufen, Blöcke setzen und abbauen. Wie bei den großen Vorbildern, nur von dir.
~ Gelände aus Würfeln, mindestens 12 mal 12, mit unterschiedlichen Höhen
~ Du läufst als `spieler` mit dem `FirstPersonController` darüber
~ Linksklick oder `e` baut den Block ab, auf den du schaust. Rechtsklick oder `q` setzt einen daneben
~ Mit 1, 2, 3 wählst du das Material: `grass`, `stone`, `wood`. Merke es in `material`
~ Alle Blöcke stehen in der Liste `bloecke`
```start
from ursina import *
from ursina.prefabs.first_person_controller import FirstPersonController
app = Ursina()
Sky()
bloecke = []
material = "grass"

def setze(ort, stoff):
    bloecke.append(Entity(model="cube", texture=stoff, position=ort, collider="box"))

spieler = FirstPersonController(position=(0, 6, 0))
app.run()
```
```loesung
from ursina import *
from ursina.prefabs.first_person_controller import FirstPersonController
app = Ursina()
Sky()
bloecke = []
material = "grass"
stoffe = {"1": "grass", "2": "stone", "3": "wood"}

def setze(ort, stoff):
    bloecke.append(Entity(model="cube", texture=stoff, position=ort, collider="box"))

def hoehe(x, z):
    return round(sin(x * 0.45) * 1.2 + cos(z * 0.4) * 1.2)

for x in range(-8, 8):
    for z in range(-8, 8):
        h = hoehe(x, z)
        setze((x, h, z), "sand" if h < -1 else "grass")
        if h - 1 > min(hoehe(x + 1, z), hoehe(x - 1, z), hoehe(x, z + 1), hoehe(x, z - 1)):
            setze((x, h - 1, z), "stone")

# ein kleiner Baum
for y in range(1, 5):
    setze((4, hoehe(4, 5) + y, 5), "wood")
for x in (3, 4, 5):
    for z in (4, 5, 6):
        setze((x, hoehe(4, 5) + 5, z), "grass")
setze((4, hoehe(4, 5) + 6, 5), "grass")

spieler = FirstPersonController(position=(0, 6, -4), speed=4, jump_height=1.4)
anzeige = Text(text="", position=(-0.85, 0.46), scale=1.6)

def zeige():
    anzeige.text = f"Material: {material}\nE abbauen, Q setzen, 1 bis 3 wählen"
zeige()

def blick():
    return raycast(camera.world_position, camera.forward, distance=7, ignore=[spieler])

def input(key):
    global material
    if key in stoffe:
        material = stoffe[key]
        zeige()
    if key in ("left mouse down", "e"):
        t = blick()
        if t.hit:
            bloecke.remove(t.entity)
            destroy(t.entity)
    if key in ("right mouse down", "q"):
        t = blick()
        if t.hit:
            neu = t.entity.position + t.normal
            if distance(neu, spieler.position + Vec3(0, 1, 0)) > 1.1:
                setze(neu, material)

def update():
    if spieler.y < -20:
        spieler.position = (0, 8, 0)

app.run()
```
* Hügel entstehen aus Wellen: `round(sin(x * 0.45) * 1.2 + cos(z * 0.4) * 1.2)`
* Für Abbauen und Setzen brauchst du denselben Strahl. Mach daraus eine Funktion `blick()`.
% test len(bloecke) >= 144 | Mindestens 144 Blöcke Gelände
% test len({b.y for b in bloecke}) >= 3 | Es gibt Hügel
% szene frames:120
% test spieler.y > -5 | Man steht auf dem Gelände
% szene 2:20-23 frames:60
% test material == "stone" | Die 2 wählt Stein
% taste W,A
% bild W:60-90 frames:120
### Die Kristallinsel | gross
!! Dein großes 3D-Spiel: eine Insel im Meer, durch die du läufst. Sammle alle Kristalle, bevor die Zeit abläuft, und lass dich nicht vom Wächter erwischen. Baue sie so schön, wie du kannst.
~ Eine Insel mit Boden, Wasser rundherum, Himmel und Sonne
~ Mindestens 12 Bäume oder Felsen, durch die man nicht laufen kann
~ 8 Kristalle in der Liste `kristalle`, die sich drehen. Kommt man näher als 1.6, wird eingesammelt und `gesammelt` steigt
~ Ein Wächter `waechter`, der sich auf `spieler` zubewegt. Berührt er dich, ist `zustand = "verloren"`
~ `zeit` läuft von 120 herunter, bei 0 ist verloren. Alle Kristalle: `zustand = "gewonnen"`
~ Anzeigen für Kristalle und Zeit, am Ende ein großer Text
```start
from ursina import *
from ursina.prefabs.first_person_controller import FirstPersonController
app = Ursina()
random.seed(7)
Sky()

Entity(model="cube", scale=(60, 2, 60), y=-1, texture="grass", collider="box")
spieler = FirstPersonController()

kristalle = []
gesammelt = 0
zeit = 120
zustand = "spiel"

def update():
    pass

app.run()
```
```loesung
from ursina import *
from ursina.prefabs.first_person_controller import FirstPersonController
app = Ursina()
random.seed(7)
Sky()
sonne = DirectionalLight()
sonne.look_at(Vec3(1, -0.7, 0.9))
scene.fog_color = color.rgb32(190, 215, 232)
scene.fog_density = 0.008

# Meer, Strand und Wiese
Entity(model="plane", scale=600, y=-0.9, texture="water")
Entity(model="cylinder", scale=(76, 1.2, 76), y=-1.05, texture="sand")
Entity(model="cylinder", scale=(66, 2, 66), y=-1, texture="grass")
Entity(scale=(80, 1, 80), y=-0.5, collider="box")

hindernisse = []

def baum(x, z, g):
    hindernisse.append(Entity(model="cylinder", texture="wood", scale=(0.7 * g, 4 * g, 0.7 * g), position=(x, 2 * g, z), collider="box"))
    for i in range(3):
        Entity(model="cone", texture="grass", color=color.rgb32(60 + i * 14, 112 + i * 14, 62), scale=((4.4 - i) * g, 2.6 * g, (4.4 - i) * g), position=(x, (3.4 + i * 1.5) * g, z), rotation_y=i * 40)

def fels(x, z, g):
    hindernisse.append(Entity(model="sphere", texture="stone", scale=(2.2 * g, 1.7 * g, 1.8 * g), position=(x, 0.4 * g, z), rotation_y=x * 30, collider="box"))

def frei(x, z, abstand):
    return sqrt(x * x + z * z) > 7 and all(distance_xz((x, 0, z), h) > abstand for h in hindernisse)

while len(hindernisse) < 34:
    w, r = random.uniform(0, 2 * pi), random.uniform(8, 30)
    x, z = cos(w) * r, sin(w) * r
    if frei(x, z, 4):
        if len(hindernisse) % 3:
            baum(x, z, random.uniform(0.9, 1.5))
        else:
            fels(x, z, random.uniform(0.8, 1.6))

# Steinkreis in der Mitte
for i in range(8):
    w = i * pi / 4
    Entity(model="cube", texture="stone", scale=(1, 3.4, 0.7), position=(cos(w) * 6, 1.6, sin(w) * 6), rotation_y=-degrees(w) + 90, collider="box")

kristalle = []
farben = [color.cyan, color.magenta, color.azure, color.yellow]
while len(kristalle) < 8:
    w, r = random.uniform(0, 2 * pi), random.uniform(9, 28)
    x, z = cos(w) * r, sin(w) * r
    if frei(x, z, 2.5):
        kristalle.append(Entity(model="diamond", texture="neon", color=farben[len(kristalle) % 4], scale=(0.7, 1.3, 0.7), position=(x, 1.2, z)))
kristalle[0].position = (0, 1.2, 4)

waechter = Entity(position=(0, 0, 30))
Entity(parent=waechter, model="sphere", color=color.rgb32(34, 30, 48), scale=(1.8, 2.4, 1.8), y=1.6)
for s in (-1, 1):
    Entity(parent=waechter, model="sphere", texture="neon", color=color.red, scale=0.34, position=(s * 0.38, 2.1, 0.75))

spieler = FirstPersonController(position=(0, 0, -3), speed=7)
gesammelt = 0
zeit = 120
zustand = "spiel"
anzeige = Text(text="", position=(-0.85, 0.46), scale=2)
gross = Text(text="", position=(0, 0.12), origin=(0, 0), scale=5)

def ende(neu, text):
    global zustand
    zustand = neu
    gross.text = text
    spieler.speed = 0

def update():
    global gesammelt, zeit
    for i, k in enumerate(kristalle):
        k.rotation_y += 90 * time.dt
        k.y = 1.2 + sin(time.time() * 2 + i) * 0.2
    if zustand != "spiel":
        return
    zeit -= time.dt
    for k in kristalle[:]:
        if distance_xz(k, spieler) < 1.6:
            kristalle.remove(k)
            destroy(k)
            gesammelt += 1
    waechter.look_at_2d(spieler)
    waechter.position += waechter.forward * (2.4 + gesammelt * 0.35) * time.dt
    anzeige.text = f"Kristalle: {gesammelt} von 8\nZeit: {max(0, int(zeit))}"
    if not kristalle:
        ende("gewonnen", "Du hast alle!")
    elif distance_xz(waechter, spieler) < 1.7:
        ende("verloren", "Erwischt")
    elif zeit <= 0:
        ende("verloren", "Zeit um")

app.run()
```
* Baue in dieser Reihenfolge: Insel, Spieler, Kristalle, Wächter, Anzeigen. Teste nach jedem Schritt.
* Verfolgen: `waechter.look_at_2d(spieler)`, dann `waechter.position += waechter.forward * 2.5 * time.dt`.
* Mit `random.seed(7)` sieht die Insel jedes Mal gleich aus. Das hilft beim Testen.
% test len(kristalle) + gesammelt == 8 | Es gibt 8 Kristalle
% form objekt>=30 | Die Insel ist mit Bäumen, Felsen und Kristallen gefüllt
% code /Sky\(/ | Es gibt einen Himmel
% code /water/ | Es gibt Wasser
% text /120|11\d/ | Die Zeit ist zu sehen
% szene frames:120
% test 115 < zeit < 119 | Die Zeit läuft rückwärts
% test waechter.position != Vec3(0, 0, 0) and distance_xz(waechter, spieler) < 45 | Der Wächter ist unterwegs
% test spieler.y > -2 | Man steht auf der Insel
% szene frames:2400
% test zustand == "verloren" | Wer stehen bleibt, wird erwischt
% bild frames:60
