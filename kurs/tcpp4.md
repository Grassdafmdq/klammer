# Eigene Typen
Von struct bis zur fertigen Klasse.
## struct
Ein `struct` fasst zusammen, was zusammengehört. Danach ist es ein eigener Typ wie `int`. Mit dem Punkt erreichst du die Felder. Hinter der schließenden Klammer steht ein **Semikolon**, das vergisst jeder einmal.
```demo
struct Item {
    string name;
    int preis = 0;  //» Startwert, falls nichts angegeben ist
};  //» Semikolon!
---
Item s = {"Schwert", 120};
Item leer;
cout << s.name << " " << s.preis << " " << leer.preis << "\n";
```
?? Was fehlt oft beim struct?
+ Das Semikolon am Ende
- Ein return
- Das Wort class
= Die Fehlermeldung kommt dann erst in der nächsten Zeile.
!! Schreibe `struct Punkt` mit `x` und `y` (int). Lege `p` mit 3 und 4 an und gib `3|4` aus.
```loesung
struct Punkt {
    int x, y;
};
---
Punkt p = {3, 4};
cout << p.x << "|" << p.y << "\n";
```
% test Punkt{1, 2}.y == 2 | Punkt hat x und y
## Felder beim Namen nennen
Seit C++20 darfst du beim Anlegen die Namen dazuschreiben: `{.name = "X", .preis = 5}`. Die Reihenfolge muss wie im struct sein, aber du darfst welche auslassen. So sieht man sofort, was was ist.
```demo
struct Fenster {
    int breite = 800;
    int hoehe = 600;
    bool voll = false;
};
---
Fenster f = {.breite = 1280, .voll = true};  //» hoehe bleibt 600
cout << f.breite << " " << f.hoehe << " " << f.voll << "\n";
```
?? Was ist erlaubt?
+ Felder auslassen, die einen Startwert haben
- Die Reihenfolge vertauschen
- Neue Felder erfinden
= C++ verlangt die Reihenfolge aus dem struct.
!! Schreibe `struct Gegner` mit `name`, `leben = 100`, `schaden = 10`. Lege einen mit `.name = "Ork"` und `.schaden = 25` an und gib alle drei mit Leerzeichen aus.
```loesung
struct Gegner {
    string name;
    int leben = 100;
    int schaden = 10;
};
---
Gegner g = {.name = "Ork", .schaden = 25};
cout << g.name << " " << g.leben << " " << g.schaden << "\n";
```
% code /\.schaden\s*=/ | Nenne das Feld beim Namen
## Funktionen im struct
Ein struct darf Funktionen haben, man nennt sie **Methoden**. Drinnen benutzt du die Felder direkt. Das `const` hinter der Klammer verspricht, dass die Methode nichts ändert.
```demo
struct Rechteck {
    double b, h;
    double flaeche() const { return b * h; }  //» Ändert nichts
    void verdopple() { b *= 2; h *= 2; }
};
---
Rechteck r = {3, 4};
r.verdopple();
cout << r.flaeche() << "\n";
```
?? Wozu das `const` bei `flaeche() const`?
+ Dann darf man sie auch bei unveränderlichen Objekten aufrufen
- Damit das Ergebnis gleich bleibt
- Es macht sie schneller
= Und C++ prüft, dass du dein Versprechen hältst.
!! Schreibe `struct Kreis` mit `double r` und `double umfang() const` (2 mal 3.14 mal r). Gib den Umfang für r gleich 5 aus.
```loesung
struct Kreis {
    double r;
    double umfang() const { return 2 * 3.14 * r; }
};
---
Kreis k = {5};
cout << k.umfang() << "\n";
```
% code /\)\s*const/ | Mach umfang const
## class: innen und außen
`class` ist wie struct, nur ist hier alles zuerst **privat**. Unter `private:` steht, was niemand von außen anfassen darf, unter `public:` die erlaubten Methoden. So kann niemand die Lebenspunkte auf minus 500 setzen.
```demo
class Konto {
    int stand = 0;  //» Privat
public:
    void einzahlen(int x) { if (x > 0) stand += x; }  //» Mit Kontrolle
    int zeige() const { return stand; }
};
---
Konto k;
k.einzahlen(50);
k.einzahlen(-999);  //» Wird ignoriert
cout << k.zeige() << "\n";
```
?? Was passiert bei `k.stand = 5;` in main?
+ Es übersetzt nicht, stand ist privat
- stand wird 5
- Das Programm stürzt ab
= Genau dieser Schutz ist gewollt.
!! Schreibe `class Leben` mit privatem Wert 100. `treffer(int s)` zieht ab, nie unter 0. `wert()` liefert ihn. Triff mit 30 und 200 und gib den Wert nach jedem Treffer aus.
```loesung
class Leben {
    int w = 100;
public:
    void treffer(int s) { w = max(0, w - s); }
    int wert() const { return w; }
};
---
Leben l;
l.treffer(30);
cout << l.wert() << "\n";
l.treffer(200);
cout << l.wert() << "\n";
```
% code /public\s*:/ | Trenne privat und public
## Konstruktor
Der **Konstruktor** heißt wie die Klasse, hat keinen Rückgabetyp und läuft beim Anlegen. Nach dem Doppelpunkt füllst du die Felder, das ist die **Initialisierungsliste**. Es darf mehrere geben.
```demo
class Held {
    string name;
    int leben;
public:
    Held(string n, int l) : name(n), leben(l) {}  //» Felder füllen
    Held(string n) : Held(n, 100) {}  //» Ruft den anderen auf
    void info() const { cout << name << " " << leben << "\n"; }
};
---
Held("Mia").info();
Held("Boss", 500).info();
```
?? Was steht zwischen `:` und `{ }`?
+ Die Startwerte der Felder
- Der Rückgabetyp
- Die Elternklasse
= Das ist besser, als sie erst im Block zuzuweisen.
!! Schreibe `class Auto` mit privaten Feldern `marke` und `ps`, Konstruktor und `info()`, die `Blitz mit 150 PS` ausgibt. Lege genau das an und rufe info auf.
```loesung
class Auto {
    string marke;
    int ps;
public:
    Auto(string m, int p) : marke(m), ps(p) {}
    void info() const { cout << marke << " mit " << ps << " PS\n"; }
};
---
Auto a("Blitz", 150);
a.info();
```
% code /Auto\s*\([^)]*\)\s*:/ | Fülle die Felder nach dem Doppelpunkt
## Destruktor
Der **Destruktor** `~Name()` läuft, wenn ein Objekt verschwindet: am Ende des Blocks, in umgekehrter Reihenfolge. Damit räumt man auf: Datei zu, Speicher frei. Dieses Prinzip heißt RAII und ist die große Stärke von C++.
```demo
struct Tuer {
    string n;
    Tuer(string n) : n(n) { cout << n << " auf\n"; }
    ~Tuer() { cout << n << " zu\n"; }  //» Automatisch am Ende
};
---
Tuer a("Haus");
{
    Tuer b("Zimmer");
}  //» Zimmer geht hier zu
cout << "gleich Schluss\n";
```
?? Wer ruft den Destruktor auf?
+ C++ selbst, wenn das Objekt verschwindet
- Du mit delete am Ende von main
- Niemand
= Darum vergisst man das Aufräumen nicht.
!! Schreibe `struct Protokoll`, das beim Anlegen `Start` und beim Verschwinden `Stopp` ausgibt. Benutze es in einem eigenen Block, in dem `Arbeit` ausgegeben wird, danach gib `Fertig` aus.
```loesung
struct Protokoll {
    Protokoll() { cout << "Start\n"; }
    ~Protokoll() { cout << "Stopp\n"; }
};
---
{
    Protokoll p;
    cout << "Arbeit\n";
}
cout << "Fertig\n";
```
% code /~Protokoll\(\)/ | Schreibe den Destruktor
## this
In einer Methode ist `this` ein Zeiger auf das eigene Objekt. Du brauchst ihn, wenn ein Parameter genauso heißt wie ein Feld, und um das Objekt zurückzugeben. Dann kann man Aufrufe verketten.
```demo
class Text {
    string s;
public:
    Text& dazu(const string& t) {
        s += t;
        return *this;  //» Gibt sich selbst zurück
    }
    void zeige() const { cout << s << "\n"; }
};
---
Text().dazu("Ha").dazu("llo").zeige();
```
?? Was ist `*this`?
+ Das Objekt selbst
- Die Adresse des Objekts
- Eine Kopie
= this ist der Zeiger, der Stern folgt ihm.
!! Schreibe `class Zaehler` mit `plus(int n)`, das verkettet werden kann, und `wert()`. Gib `Zaehler().plus(5).plus(7).wert()` aus.
```loesung
class Zaehler {
    int n = 0;
public:
    Zaehler& plus(int x) {
        n += x;
        return *this;
    }
    int wert() const { return n; }
};
---
cout << Zaehler().plus(5).plus(7).wert() << "\n";
```
% code /return\s*\*this/ | Gib *this zurück
## Operatoren überladen
Du bestimmst, was `+`, `==` oder `<<` für deinen Typ bedeuten. Die Funktion heißt `operator+`. Mit `operator<<` funktioniert dein Typ direkt in cout.
```demo
struct Vec {
    int x, y;
    Vec operator+(const Vec& o) const { return {x + o.x, y + o.y}; }
    bool operator==(const Vec&) const = default;  //» C++ vergleicht alle Felder
};
ostream& operator<<(ostream& o, const Vec& v) {
    return o << "(" << v.x << ", " << v.y << ")";
}
---
Vec a = {1, 2}, b = {3, 4};
cout << a + b << "\n";
cout << (a == Vec{1, 2}) << "\n";
```
?? Was bewirkt `= default` beim Vergleich?
+ C++ schreibt den Vergleich aller Felder für dich
- Es ist immer wahr
- Der Vergleich ist verboten
= Bei vielen Feldern spart das viel Arbeit.
!! Schreibe `struct Zeit` mit `min` und `sek`. `+` addiert richtig mit Übertrag (60 Sekunden sind 1 Minute). Gib `Zeit{2, 45} + Zeit{1, 30}` als `4:15` aus.
```loesung
struct Zeit {
    int min, sek;
    Zeit operator+(const Zeit& o) const {
        int s = (min + o.min) * 60 + sek + o.sek;
        return {s / 60, s % 60};
    }
};
ostream& operator<<(ostream& o, const Zeit& z) {
    return o << z.min << ":" << z.sek;
}
---
cout << Zeit{2, 45} + Zeit{1, 30} << "\n";
```
% code /operator\+/ | Schreibe operator+
## static in Klassen
Ein `static`-Feld gibt es nur **einmal** für alle Objekte zusammen. Mit `inline static` kannst du es gleich in der Klasse festlegen. Statische Methoden rufst du ohne Objekt auf: `Klasse::methode()`.
```demo
class Gegner {
    inline static int anzahl = 0;  //» Einmal für alle
public:
    Gegner() { anzahl++; }
    ~Gegner() { anzahl--; }
    static int wieviele() { return anzahl; }
};
---
Gegner a, b;
{
    Gegner c;
    cout << Gegner::wieviele() << "\n";
}
cout << Gegner::wieviele() << "\n";
```
?? Wie rufst du eine statische Methode auf?
+ `Gegner::wieviele()`
- `Gegner.wieviele()`
- `new wieviele()`
= Der doppelte Doppelpunkt gehört zur Klasse, nicht zu einem Objekt.
!! Schreibe `class Spieler`, bei der jedes Objekt eine fortlaufende `nummer()` bekommt (ab 1). Lege drei an und gib die Nummer des dritten aus.
```loesung
class Spieler {
    inline static int letzte = 0;
    int nr;
public:
    Spieler() : nr(++letzte) {}
    int nummer() const { return nr; }
};
---
Spieler a, b, c;
cout << c.nummer() << "\n";
```
% code /static/ | Benutze static
## enum class
Für eine feste Auswahl nimmst du `enum class`. Statt rätselhafter Zahlen schreibst du `Richtung::Links`. C++ prüft, dass nichts anderes vorkommt. Zusammen mit `switch` sehr lesbar.
```demo
enum class Zustand { Menue, Spiel, Pause };
string name(Zustand z) {
    switch (z) {
        case Zustand::Menue: return "Menü";
        case Zustand::Spiel: return "Spiel";
        case Zustand::Pause: return "Pause";
    }
    return "?";
}
---
Zustand z = Zustand::Spiel;
cout << name(z) << " " << static_cast<int>(z) << "\n";  //» Nummern ab 0
```
?? Was ist besser an `Zustand::Pause` als an der Zahl 2?
+ Man versteht es und kann sich nicht vertun
- Es ist schneller
- Zahlen sind verboten
= Der Übersetzer kennt alle erlaubten Werte.
!! Schreibe `enum class Ampel { Rot, Gelb, Gruen }` und `Ampel naechste(Ampel a)`: Rot wird Gruen, Gruen wird Gelb, Gelb wird Rot. Starte bei Rot, schalte zweimal und gib den Wert als Zahl aus.
```loesung
enum class Ampel { Rot, Gelb, Gruen };
Ampel naechste(Ampel a) {
    if (a == Ampel::Rot) return Ampel::Gruen;
    if (a == Ampel::Gruen) return Ampel::Gelb;
    return Ampel::Rot;
}
---
Ampel a = Ampel::Rot;
a = naechste(a);
a = naechste(a);
cout << static_cast<int>(a) << "\n";
```
% test naechste(Ampel::Gelb) == Ampel::Rot | Nach Gelb kommt Rot
### Inventar
Eine Klasse, die alles selbst verwaltet.
!! Schreibe `class Inventar` mit Platz für höchstens 3 **verschiedene** Sachen. `bool dazu(string, int)` erhöht oder legt an und liefert false, wenn kein Platz ist. `int wieviel(string) const` liefert die Menge oder 0. Teste mit Holz 5, Stein 2, Holz 3, Gold 1, Eisen 4 und gib bei jedem `ja` oder `nein` aus, danach die Menge von Holz und Eisen.
```loesung
class Inventar {
    map<string, int> sachen;
public:
    bool dazu(string name, int n) {
        if (!sachen.contains(name) && sachen.size() >= 3) return false;
        sachen[name] += n;
        return true;
    }
    int wieviel(string name) const {
        auto it = sachen.find(name);
        return it == sachen.end() ? 0 : it->second;
    }
};
---
Inventar i;
vector<pair<string, int>> test = {{"Holz", 5}, {"Stein", 2}, {"Holz", 3}, {"Gold", 1}, {"Eisen", 4}};
for (auto& [n, m] : test) cout << (i.dazu(n, m) ? "ja" : "nein") << "\n";
cout << i.wieviel("Holz") << " " << i.wieviel("Eisen") << "\n";
```
~ Speichere privat in einer `map`
~ Kein Platz heißt: neu **und** schon drei Sachen
~ `wieviel` darf nichts anlegen
* Bei const-Methoden geht `sachen[name]` nicht, nimm `find`.
% test ([]{ Inventar x; return x.dazu("a", 1) && x.dazu("b", 1) && x.dazu("c", 1) && !x.dazu("d", 1) && x.dazu("a", 1) && x.wieviel("a") == 2; })() | Die Grenze stimmt

# Vererbung
Gemeinsames einmal schreiben, Besonderes ergänzen.
## Erben
`class Katze : public Tier` heißt: Katze kann alles, was Tier kann, und noch mehr. Was unter `protected:` steht, dürfen auch die Kinder benutzen, Fremde aber nicht.
```demo
class Tier {
protected:
    string name;  //» Auch für Kinder
public:
    Tier(string n) : name(n) {}
    void frisst() const { cout << name << " frisst\n"; }
};
class Katze : public Tier {
public:
    using Tier::Tier;  //» Konstruktor übernehmen
    void schnurrt() const { cout << name << " schnurrt\n"; }
};
---
Katze k("Mimi");
k.frisst();
k.schnurrt();
```
?? Wer kommt an `protected`-Felder?
+ Die Klasse selbst und ihre Kinder
- Alle
- Nur die Kinder
= Zwischen private und public.
!! Schreibe `class Roboter : public Maschine` mit `sprich()`, das `R2 piept` ausgibt (der Name kommt von der Elternklasse). Lege `R2` an, rufe `an()` und `sprich()` auf.
```start
class Maschine {
protected:
    string name;
public:
    Maschine(string n) : name(n) {}
    void an() const { cout << name << " läuft\n"; }
};
---
// Dein Code
```
```loesung
class Maschine {
protected:
    string name;
public:
    Maschine(string n) : name(n) {}
    void an() const { cout << name << " läuft\n"; }
};
class Roboter : public Maschine {
public:
    using Maschine::Maschine;
    void sprich() const { cout << name << " piept\n"; }
};
---
Roboter r("R2");
r.an();
r.sprich();
```
% code /class Roboter\s*:\s*public Maschine/ | Roboter erbt von Maschine
## Eltern-Konstruktor
Hat das Kind eigene Felder, braucht es einen eigenen Konstruktor. Der ruft zuerst den der Eltern auf, in der Liste nach dem Doppelpunkt. Erst werden die Eltern gebaut, dann das Kind.
```demo
class Gegner {
public:
    int leben;
    Gegner(int l) : leben(l) {}
};
class Boss : public Gegner {
public:
    string titel;
    Boss(string t) : Gegner(500), titel(t) {}  //» Erst die Eltern
};
---
Boss b("Drachenkönig");
cout << b.titel << " " << b.leben << "\n";
```
?? Was wird zuerst gebaut?
+ Der Elternteil
- Das Kind
- Beide gleichzeitig
= Beim Aufräumen geht es andersherum.
!! `Fahrzeug` hat `raeder`. Schreibe `class Lkw : public Fahrzeug` mit `ladung` (int), der immer 6 Räder hat. Lege einen mit Ladung 40 an und gib Räder und Ladung aus.
```start
class Fahrzeug {
public:
    int raeder;
    Fahrzeug(int r) : raeder(r) {}
};
---
// Dein Code
```
```loesung
class Fahrzeug {
public:
    int raeder;
    Fahrzeug(int r) : raeder(r) {}
};
class Lkw : public Fahrzeug {
public:
    int ladung;
    Lkw(int l) : Fahrzeug(6), ladung(l) {}
};
---
Lkw l(40);
cout << l.raeder << " " << l.ladung << "\n";
```
% code /Fahrzeug\(\s*6\s*\)/ | Rufe den Konstruktor der Eltern auf
## virtual und override
Ein Zeiger auf `Tier` kann auf eine Katze zeigen. Welche Methode läuft? Ohne `virtual` die von Tier, **mit** virtual die der Katze. Im Kind schreibst du `override` dazu, dann meldet C++ Tippfehler.
```demo
class Tier {
public:
    virtual string laut() const { return "..."; }
    virtual ~Tier() = default;  //» Gehört immer dazu
};
class Hund : public Tier {
public:
    string laut() const override { return "Wuff"; }
};
---
unique_ptr<Tier> t = make_unique<Hund>();
cout << t->laut() << "\n";  //» Wuff, obwohl t ein Tier-Zeiger ist
```
?? Was bringt `override`?
+ C++ prüft, dass es die Methode in der Elternklasse gibt
- Es macht die Methode schneller
- Es ist nötig, sonst läuft nichts
= Vertippst du dich im Namen, merkst du es sofort.
!! Ergänze `Kuh` und `Katze`, deren `laut()` `Muh` und `Miau` liefert. Pack beide in den vector und gib die Laute aus.
```start
class Tier {
public:
    virtual string laut() const { return "..."; }
    virtual ~Tier() = default;
};
---
vector<unique_ptr<Tier>> stall;
for (const auto& t : stall) cout << t->laut() << "\n";
```
```loesung
class Tier {
public:
    virtual string laut() const { return "..."; }
    virtual ~Tier() = default;
};
class Kuh : public Tier {
public:
    string laut() const override { return "Muh"; }
};
class Katze : public Tier {
public:
    string laut() const override { return "Miau"; }
};
---
vector<unique_ptr<Tier>> stall;
stall.push_back(make_unique<Kuh>());
stall.push_back(make_unique<Katze>());
for (const auto& t : stall) cout << t->laut() << "\n";
```
% code /override[\s\S]*override/ | Benutze override
## Abstrakte Klassen
`= 0` macht eine Methode **rein virtuell**: Es gibt keinen Code, aber jedes Kind **muss** sie schreiben. Von so einer Klasse kann man kein Objekt bauen. Sie ist ein Vertrag, andere Sprachen nennen das Interface.
```demo
class Form {
public:
    virtual double flaeche() const = 0;  //» Muss das Kind liefern
    virtual ~Form() = default;
};
class Quadrat : public Form {
    double a;
public:
    Quadrat(double a) : a(a) {}
    double flaeche() const override { return a * a; }
};
---
vector<unique_ptr<Form>> f;
f.push_back(make_unique<Quadrat>(3));
f.push_back(make_unique<Quadrat>(4));
double summe = 0;
for (auto& x : f) summe += x->flaeche();
cout << summe << "\n";
```
?? Was geht mit einer abstrakten Klasse nicht?
+ Direkt ein Objekt davon anlegen
- Davon erben
- Zeiger darauf haben
= Es fehlt ja noch Code.
!! Schreibe zusätzlich `class Rechteck : public Form` und gib die Summe aus einem Rechteck 2 mal 5 und einem Rechteck 3 mal 3 aus.
```start
class Form {
public:
    virtual double flaeche() const = 0;
    virtual ~Form() = default;
};
---
// Dein Code
```
```loesung
class Form {
public:
    virtual double flaeche() const = 0;
    virtual ~Form() = default;
};
class Rechteck : public Form {
    double b, h;
public:
    Rechteck(double b, double h) : b(b), h(h) {}
    double flaeche() const override { return b * h; }
};
---
vector<unique_ptr<Form>> f;
f.push_back(make_unique<Rechteck>(2, 5));
f.push_back(make_unique<Rechteck>(3, 3));
double summe = 0;
for (auto& x : f) summe += x->flaeche();
cout << summe << "\n";
```
% code /class Rechteck\s*:\s*public Form/ | Rechteck erbt von Form
## Abgeschnitten: Slicing
Kopierst du ein Kind in eine Variable vom Elterntyp, wird alles Besondere **abgeschnitten**. Übrig bleibt ein reines Elternteil. Darum benutzt man Vererbung immer mit Zeigern oder Referenzen.
```demo
struct Tier {
    virtual string laut() const { return "?"; }
    virtual ~Tier() = default;
};
struct Hund : Tier {
    string laut() const override { return "Wuff"; }
};
void kopie(Tier t) { cout << t.laut() << "\n"; }  //» Abgeschnitten
void referenz(const Tier& t) { cout << t.laut() << "\n"; }
---
Hund h;
kopie(h);
referenz(h);
```
?? Wie übergibst du Objekte mit virtuellen Methoden?
+ Als Referenz oder Zeiger
- Als Kopie
- Als Text
= Sonst geht das Kind verloren.
!! Repariere `vorstellen`, sodass `Ich bin der Boss` erscheint.
```start
struct Figur {
    virtual string wer() const { return "eine Figur"; }
    virtual ~Figur() = default;
};
struct Boss : Figur {
    string wer() const override { return "der Boss"; }
};
void vorstellen(Figur f) {
    cout << "Ich bin " << f.wer() << "\n";
}
---
vorstellen(Boss());
```
```loesung
struct Figur {
    virtual string wer() const { return "eine Figur"; }
    virtual ~Figur() = default;
};
struct Boss : Figur {
    string wer() const override { return "der Boss"; }
};
void vorstellen(const Figur& f) {
    cout << "Ich bin " << f.wer() << "\n";
}
---
vorstellen(Boss());
```
% code /vorstellen\(\s*(const\s+)?Figur\s*(const)?\s*[&*]/ | Übergib eine Referenz
## Hat ein statt ist ein
Vererbung ist nicht immer richtig. Ein Auto **ist kein** Motor, es **hat** einen. Dann wird der Motor ein Feld. Faustregel: Sag den Satz laut. „Ein Hund ist ein Tier“ stimmt, also erben.
```demo
struct Motor {
    int ps;
    void start() const { cout << "Brumm mit " << ps << " PS\n"; }
};
struct Auto {
    Motor motor;  //» Auto HAT einen Motor
    vector<string> insassen;
    void los() const { motor.start(); }
};
---
Auto a = {{120}, {"Mia", "Ben"}};
a.los();
cout << a.insassen.size() << "\n";
```
?? Raumschiff und Laser: Was passt?
+ Das Raumschiff hat einen Laser als Feld
- Raumschiff erbt von Laser
- Laser erbt von Raumschiff
= Ein Raumschiff ist kein Laser.
!! Schreibe `struct Waffe` (name, schaden) und `struct Held` (name, Waffe waffe) mit `angriff()`, das `Mia trifft mit Bogen: 35` ausgibt.
```loesung
struct Waffe {
    string name;
    int schaden;
};
struct Held {
    string name;
    Waffe waffe;
    void angriff() const {
        cout << name << " trifft mit " << waffe.name << ": " << waffe.schaden << "\n";
    }
};
---
Held h = {"Mia", {"Bogen", 35}};
h.angriff();
```
% test Held{"a", {"b", 7}}.waffe.schaden == 7 | Der Held hat eine Waffe
### Zauberschule
Verschiedene Zauber, ein gemeinsamer Aufruf.
!! Schreibe die abstrakte Klasse `Zauber` mit `virtual int wirke(int leben) const = 0`. `Feuer` zieht 40 ab, `Heilung` gibt 25 dazu, `Halbierer` halbiert. Starte mit 100 und wende in einer Schleife Feuer, Heilung, Halbierer, Feuer an. Gib das Leben nach jedem Zauber aus (nie unter 0).
```loesung
class Zauber {
public:
    virtual int wirke(int leben) const = 0;
    virtual ~Zauber() = default;
};
class Feuer : public Zauber {
public:
    int wirke(int leben) const override { return max(0, leben - 40); }
};
class Heilung : public Zauber {
public:
    int wirke(int leben) const override { return leben + 25; }
};
class Halbierer : public Zauber {
public:
    int wirke(int leben) const override { return leben / 2; }
};
---
vector<unique_ptr<Zauber>> buch;
buch.push_back(make_unique<Feuer>());
buch.push_back(make_unique<Heilung>());
buch.push_back(make_unique<Halbierer>());
buch.push_back(make_unique<Feuer>());
int leben = 100;
for (const auto& z : buch) {
    leben = z->wirke(leben);
    cout << leben << "\n";
}
```
~ Schreib zuerst die abstrakte Klasse mit virtuellem Destruktor
~ Dann die drei Zauber mit `override`
~ Sammle sie in einem `vector<unique_ptr<Zauber>>`
* `max(0, leben - 40)` verhindert negatives Leben.
% test Feuer().wirke(10) == 0 && Heilung().wirke(5) == 30 | Die Zauber rechnen richtig

# Vorlagen und modernes C++
Code, der mit jedem Typ funktioniert, und was es seit C++17 und C++20 Neues gibt.
## Funktions-Templates
Eine **Vorlage** schreibst du einmal, und C++ baut daraus für jeden Typ die passende Fassung. `T` ist der Platzhalter. Beim Aufruf erkennt C++ den Typ meist selbst.
```demo
template <typename T>
T groesser(T a, T b) {
    return a > b ? a : b;
}
---
cout << groesser(3, 8) << "\n";
cout << groesser(2.5, 1.5) << "\n";
cout << groesser("Mia"s, "Ben"s) << "\n";
cout << groesser<double>(3, 2.5) << "\n";  //» Typ selbst angeben
```
?? Was ist `T`?
+ Ein Platzhalter für einen Typ
- Der Typ Text
- Eine Variable
= Bei jedem Aufruf wird er durch den echten Typ ersetzt.
!! Schreibe das Template `summe(const vector<T>& v)`. Gib die Summe von `vector<int>{1, 2, 3}` und von `vector<double>{0.5, 0.25}` aus.
```loesung
template <typename T>
T summe(const vector<T>& v) {
    T s{};
    for (const T& x : v) s += x;
    return s;
}
---
cout << summe(vector<int>{1, 2, 3}) << "\n";
cout << summe(vector<double>{0.5, 0.25}) << "\n";
```
% test summe(vector<string>{"a", "b"}) == "ab" | Sogar mit Texten
## Klassen-Templates
Auch Klassen können Vorlagen sein. Genau so ist `vector<int>` gebaut. Der Typ steht beim Anlegen in spitzen Klammern.
```demo
template <typename T>
class Kiste {
    T inhalt;
public:
    Kiste(T x) : inhalt(x) {}
    T oeffne() const { return inhalt; }
};
---
Kiste<int> a(42);
Kiste<string> b("Gold");
cout << a.oeffne() << " " << b.oeffne() << "\n";
```
?? Was sind `Kiste<int>` und `Kiste<string>`?
+ Zwei verschiedene Typen aus einer Vorlage
- Dasselbe
- Zwei Objekte
= Du kannst eine nicht in die andere legen.
!! Schreibe das Template `Paar<A, B>` mit den Feldern `a` und `b` und `zeige()`, die beide mit ` / ` ausgibt. Benutze es mit `"Mia"s` und `12`.
```loesung
template <typename A, typename B>
struct Paar {
    A a;
    B b;
    void zeige() const { cout << a << " / " << b << "\n"; }
};
---
Paar<string, int> p = {"Mia", 12};
p.zeige();
```
% code /template\s*<\s*(typename|class)\s+\w+\s*,/ | Schreibe ein Template mit zwei Typen
## Concepts
Mit **Concepts** (C++20) sagst du, was ein Typ können muss. `integral` steht für ganze Zahlen, `floating_point` für Kommazahlen. Passt der Typ nicht, bekommst du eine klare Meldung statt seitenlangem Unsinn.
```demo
#include <concepts>
#include <iostream>
using namespace std;

template <integral T>  //» Nur ganze Zahlen
bool gerade(T x) { return x % 2 == 0; }

template <typename T>
concept Addierbar = requires(T a, T b) { a + b; };  //» Eigene Bedingung

int main() {
    cout << boolalpha << gerade(10) << "\n";
    cout << Addierbar<string> << "\n";
    // gerade(2.5) würde nicht übersetzt
}
```
?? Was bringt ein Concept?
+ Falsche Typen werden früh und verständlich abgelehnt
- Schnelleren Code
- Weniger Speicher
= Es beschreibt, was die Vorlage braucht.
!! Schreibe `template <floating_point T> T halb(T x)` und gib `halb(5.0)` aus. Denk an `#include <concepts>`.
```start
#include <concepts>
#include <iostream>
using namespace std;

int main() {

}
```
```loesung
#include <concepts>
#include <iostream>
using namespace std;

template <floating_point T>
T halb(T x) { return x / 2; }

int main() {
    cout << halb(5.0) << "\n";
}
```
% code /floating_point/ | Benutze floating_point
## optional
`optional<int>` enthält einen Wert **oder nichts**. Viel ehrlicher als -1 für „nicht gefunden“. Du fragst mit `if (x)`, holst mit `*x` und bekommst mit `value_or(ersatz)` einen Ersatz.
```demo
optional<int> stelle(const string& s, char c) {
    for (size_t i = 0; i < s.size(); i++) if (s[i] == c) return i;
    return nullopt;  //» Nichts
}
---
if (auto p = stelle("Hallo", 'l')) cout << "bei " << *p << "\n";
cout << stelle("Hallo", 'x').value_or(-1) << "\n";
```
?? Was ist `nullopt`?
+ Ein leeres optional
- Die Zahl 0
- Ein Fehler
= Es heißt: kein Wert vorhanden.
!! Schreibe `optional<double> teile(double a, double b)`, das bei b gleich 0 nichts liefert. Gib `teile(9, 2)` und für `teile(1, 0)` den Ersatz 0 mit `value_or` aus.
```loesung
optional<double> teile(double a, double b) {
    if (b == 0) return nullopt;
    return a / b;
}
---
cout << teile(9, 2).value_or(0) << "\n";
cout << teile(1, 0).value_or(0) << "\n";
```
% test !teile(5, 0) && *teile(6, 3) == 2 | Leer bei 0, sonst das Ergebnis
## variant
`variant<int, string>` enthält **genau einen** von mehreren Typen. `holds_alternative<int>(v)` fragt welchen, `get<int>(v)` holt ihn. Gut für Nachrichten, die ganz verschieden aussehen können.
```demo
variant<int, string> v = 42;
cout << get<int>(v) << "\n";
v = "jetzt Text"s;
if (holds_alternative<string>(v)) cout << get<string>(v) << "\n";
visit([](const auto& x) { cout << "Inhalt: " << x << "\n"; }, v);  //» Klappt für alle Typen
```
?? Was enthält ein `variant<int, string>` gleichzeitig?
+ Eines von beiden
- Beides
- Nichts
= Beim Zuweisen wird das alte ersetzt.
!! `vector<variant<int, string>> v = {5, "Mia"s, 7, "Ben"s};` Gib die Summe der Zahlen aus und darunter alle Texte aneinandergehängt.
```start
vector<variant<int, string>> v = {5, "Mia"s, 7, "Ben"s};
```
```loesung
vector<variant<int, string>> v = {5, "Mia"s, 7, "Ben"s};
int summe = 0;
string text;
for (const auto& x : v) {
    if (holds_alternative<int>(x)) summe += get<int>(x);
    else text += get<string>(x);
}
cout << summe << "\n" << text << "\n";
```
% code /holds_alternative|visit|get_if|index\(\)/ | Frag nach dem Typ
## Views: Daten im Fluss
Mit `views` verkettest du Schritte wie am Fließband: filtern, umwandeln, die ersten n nehmen. `|` heißt „und dann“. Es wird nichts kopiert, gerechnet wird erst beim Durchlaufen.
```demo
#include <iostream>
#include <ranges>
#include <vector>
using namespace std;

int main() {
    vector<int> v = {1, 2, 3, 4, 5, 6};
    auto fluss = v | views::filter([](int x) { return x % 2 == 0; })
                   | views::transform([](int x) { return x * x; });
    for (int x : fluss) cout << x << " ";
    cout << "\n";
    for (int x : views::iota(1) | views::take(4)) cout << x << " ";  //» 1, 2, 3, ... endlos, davon 4
    cout << "\n";
}
```
?? Was liefert `v | views::take(2)`?
+ Die ersten beiden Einträge
- Jeden zweiten Eintrag
- Zwei Kopien von v
= Mit views::drop(2) überspringst du sie.
!! `vector<string> n = {"Mia", "Ben", "Alexandra", "Jo"};` Gib mit views die Längen aller Namen aus, die mehr als 2 Zeichen haben, mit Leerzeichen.
```start
#include <iostream>
#include <ranges>
#include <string>
#include <vector>
using namespace std;

int main() {
    vector<string> n = {"Mia", "Ben", "Alexandra", "Jo"};

}
```
```loesung
#include <iostream>
#include <ranges>
#include <string>
#include <vector>
using namespace std;

int main() {
    vector<string> n = {"Mia", "Ben", "Alexandra", "Jo"};
    for (auto l : n | views::transform([](const string& s) { return s.size(); })
                    | views::filter([](size_t l) { return l > 2; })) cout << l << " ";
    cout << "\n";
}
```
% code /views::/ | Benutze views
## constexpr: beim Übersetzen rechnen
Eine `constexpr`-Funktion kann C++ schon **beim Übersetzen** ausrechnen. Im fertigen Programm steht dann nur noch das Ergebnis. `static_assert` prüft etwas, bevor das Programm überhaupt existiert.
```demo
constexpr int fakultaet(int n) {
    return n <= 1 ? 1 : n * fakultaet(n - 1);
}
static_assert(fakultaet(5) == 120);  //» Geprüft beim Übersetzen
---
constexpr int x = fakultaet(10);
cout << x << "\n";
```
?? Was passiert, wenn ein `static_assert` nicht stimmt?
+ Das Programm wird nicht übersetzt
- Es stürzt beim Start ab
- Es gibt false aus
= Der Fehler erreicht nie einen Benutzer.
!! Schreibe `constexpr int quadratsumme(int n)` (1² + 2² + ... + n²), prüfe mit static_assert, dass `quadratsumme(3)` 14 ist, und gib `quadratsumme(10)` aus.
```loesung
constexpr int quadratsumme(int n) {
    int s = 0;
    for (int i = 1; i <= n; i++) s += i * i;
    return s;
}
static_assert(quadratsumme(3) == 14);
---
cout << quadratsumme(10) << "\n";
```
% code /static_assert/ | Prüfe mit static_assert
## Fehler melden ohne Ausnahmen
In großen C++-Projekten, auch bei der Unreal Engine, verzichtet man oft auf Ausnahmen (`throw`). Stattdessen liefert die Funktion ein Ergebnis **und** eine Fehlermeldung zurück, zum Beispiel in einem struct. Wer sie aufruft, muss nachsehen.
```demo
struct Ergebnis {
    bool ok;
    int wert;
    string fehler;
};
Ergebnis lies(const string& s) {
    if (s.empty()) return {false, 0, "leer"};
    for (char c : s) if (!isdigit(c)) return {false, 0, "keine Zahl: "s + c};
    return {true, stoi(s), ""};
}
---
for (string s : {"42", "4x", ""}) {
    auto e = lies(s);
    cout << (e.ok ? to_string(e.wert) : e.fehler) << "\n";
}
```
?? Was ist der Vorteil gegenüber einem einfachen -1?
+ Man erfährt, was schiefging
- Es ist kürzer
- Es kann keine Fehler geben
= Außerdem könnte -1 ein echtes Ergebnis sein.
!! Schreibe `Ergebnis alter(int a)`: unter 0 Fehler `zu klein`, über 130 Fehler `zu groß`, sonst ok. Gib für -5, 12 und 200 den Wert oder die Meldung aus.
```start
struct Ergebnis {
    bool ok;
    int wert;
    string fehler;
};
---
// Dein Code
```
```loesung
struct Ergebnis {
    bool ok;
    int wert;
    string fehler;
};
Ergebnis alter(int a) {
    if (a < 0) return {false, 0, "zu klein"};
    if (a > 130) return {false, 0, "zu groß"};
    return {true, a, ""};
}
---
for (int a : {-5, 12, 200}) {
    auto e = alter(a);
    if (e.ok) cout << e.wert << "\n";
    else cout << e.fehler << "\n";
}
```
% test alter(0).ok && !alter(131).ok | Die Grenzen stimmen

# Datenstrukturen selbst bauen
Wie es im Inneren von vector, map und Co. aussieht.
## Verkettete Liste
Jeder **Knoten** speichert einen Wert und einen Zeiger auf den nächsten. Vorne einfügen geht sofort, egal wie lang die Liste ist. Dafür musst du dich zum zehnten Eintrag durchhangeln.
```demo
struct Knoten {
    int wert;
    unique_ptr<Knoten> nach;
};
---
unique_ptr<Knoten> kopf;
for (int x : {3, 2, 1}) {
    kopf = make_unique<Knoten>(x, std::move(kopf));  //» Neuer zeigt auf den alten Kopf
}
for (Knoten* k = kopf.get(); k; k = k->nach.get()) cout << k->wert << " ";
cout << "\n";
```
?? Was ist bei einer verketteten Liste schnell?
+ Vorne einfügen
- Den 500. Eintrag holen
- Sortieren
= Beim vector ist es genau andersherum.
!! Baue auf dem Beispiel auf: Lege die Liste `10, 20, 30` an (Kopf ist 10) und gib ihre Summe und ihre Länge aus.
```start
struct Knoten {
    int wert;
    unique_ptr<Knoten> nach;
};
---
// Dein Code
```
```loesung
struct Knoten {
    int wert;
    unique_ptr<Knoten> nach;
};
---
unique_ptr<Knoten> kopf;
for (int x : {30, 20, 10}) kopf = make_unique<Knoten>(x, std::move(kopf));
int summe = 0, n = 0;
for (Knoten* k = kopf.get(); k; k = k->nach.get()) {
    summe += k->wert;
    n++;
}
cout << summe << " " << n << "\n";
```
% code /->\s*nach|\.nach/ | Folge den Zeigern
## Ein eigener vector
Ein vector ist ein Array auf dem Heap, das bei Bedarf umzieht: Ist kein Platz mehr, holt er **doppelt** so viel und kopiert alles um. Weil er verdoppelt, passiert das selten.
```demo
vector<int> v;
size_t alt = 0;
for (int i = 0; i < 100; i++) {
    v.push_back(i);
    if (v.capacity() != alt) {  //» Umgezogen
        alt = v.capacity();
        cout << alt << " ";
    }
}
cout << "\n";
```
?? Wozu ist `v.reserve(1000)` gut?
+ Er holt den Platz gleich, dann muss er nicht umziehen
- Er legt 1000 Nullen an
- Er begrenzt die Größe
= Lohnt sich, wenn man die Menge ungefähr kennt.
!! Baue `class Liste`, die mit `new int[]` selbst wächst: `dazu(int)`, `groesse()`, `hole(i)`, und im Destruktor `delete[]`. Füge die Zahlen 0 bis 9 mal 10 hinzu, gib Größe und den letzten Wert aus.
```loesung
class Liste {
    int* a = new int[1];
    int n = 0, platz = 1;
public:
    ~Liste() { delete[] a; }
    void dazu(int x) {
        if (n == platz) {
            platz *= 2;
            int* neu = new int[platz];
            for (int i = 0; i < n; i++) neu[i] = a[i];
            delete[] a;
            a = neu;
        }
        a[n++] = x;
    }
    int groesse() const { return n; }
    int hole(int i) const { return a[i]; }
};
---
Liste l;
for (int i = 0; i < 10; i++) l.dazu(i * 10);
cout << l.groesse() << " " << l.hole(9) << "\n";
```
% code /delete\s*\[\]/ | Gib den Speicher frei
% nicht /vector</ | Ohne vector
## Suchbaum
Jeder Knoten hat links alles **Kleinere** und rechts alles **Größere**. Suchen heißt: vergleichen und abbiegen, wie bei der binären Suche. So ähnlich arbeitet `map`. Läuft man erst links, dann den Knoten, dann rechts ab, kommt alles sortiert heraus.
```demo
struct Knoten {
    int wert;
    unique_ptr<Knoten> links, rechts;
};
void dazu(unique_ptr<Knoten>& k, int x) {
    if (!k) k = make_unique<Knoten>(x);
    else if (x < k->wert) dazu(k->links, x);
    else dazu(k->rechts, x);
}
void zeige(const unique_ptr<Knoten>& k) {
    if (!k) return;
    zeige(k->links);  //» Erst alles Kleinere
    cout << k->wert << " ";
    zeige(k->rechts);
}
---
unique_ptr<Knoten> baum;
for (int x : {5, 2, 8, 1, 9, 3}) dazu(baum, x);
zeige(baum);
cout << "\n";
```
?? Wo liegt die 7 in einem Baum mit Wurzel 5?
+ Rechts von der 5
- Links von der 5
- Über der 5
= Größeres geht nach rechts.
!! Schreibe `int tiefe(const unique_ptr<Knoten>& k)`: 0 für leer, sonst 1 plus die größere Tiefe der beiden Seiten. Gib die Tiefe des Baums mit 5, 2, 8, 1, 9, 10 aus.
```start
struct Knoten {
    int wert;
    unique_ptr<Knoten> links, rechts;
};
void dazu(unique_ptr<Knoten>& k, int x) {
    if (!k) k = make_unique<Knoten>(x);
    else if (x < k->wert) dazu(k->links, x);
    else dazu(k->rechts, x);
}
---
unique_ptr<Knoten> baum;
for (int x : {5, 2, 8, 1, 9, 10}) dazu(baum, x);
```
```loesung
struct Knoten {
    int wert;
    unique_ptr<Knoten> links, rechts;
};
void dazu(unique_ptr<Knoten>& k, int x) {
    if (!k) k = make_unique<Knoten>(x);
    else if (x < k->wert) dazu(k->links, x);
    else dazu(k->rechts, x);
}
int tiefe(const unique_ptr<Knoten>& k) {
    if (!k) return 0;
    return 1 + max(tiefe(k->links), tiefe(k->rechts));
}
---
unique_ptr<Knoten> baum;
for (int x : {5, 2, 8, 1, 9, 10}) dazu(baum, x);
cout << tiefe(baum) << "\n";
```
% test tiefe(nullptr) == 0 | Ein leerer Baum hat Tiefe 0
## Hashtabelle
Eine **Hashfunktion** macht aus dem Schlüssel eine Zahl, und diese Zahl ist die Fachnummer. So weiß man sofort, wo man suchen muss. Landen zwei im selben Fach (Kollision), stehen sie dort in einer kleinen Liste. So arbeitet `unordered_map`.
```demo
size_t fach(const string& s) {
    size_t h = 7;
    for (char c : s) h = h * 31 + c;
    return h % 8;  //» Eines von 8 Fächern
}
---
vector<vector<pair<string, int>>> tab(8);
for (auto& [k, v] : vector<pair<string, int>>{{"Mia", 90}, {"Ben", 75}, {"Cem", 60}}) {
    tab[fach(k)].push_back({k, v});
}
for (auto& [k, v] : tab[fach("Ben")]) if (k == "Ben") cout << v << "\n";
```
?? Was ist eine Kollision?
+ Zwei Schlüssel landen im selben Fach
- Zwei gleiche Werte
- Ein Absturz
= Darum speichert man den Schlüssel mit.
!! Schreibe `size_t fach(const string& s, size_t n)`, die einfach alle Zeichen addiert und den Rest durch n liefert. Gib `fach("ab", 10)` und `fach("ba", 10)` aus. (Sie sind gleich, eine schlechte Hashfunktion!)
```loesung
size_t fach(const string& s, size_t n) {
    size_t h = 0;
    for (char c : s) h += c;
    return h % n;
}
---
cout << fach("ab", 10) << "\n";
cout << fach("ba", 10) << "\n";
```
% test fach("", 5) == 0 | Leerer Text ergibt Fach 0
## Graphen und Wege
Ein **Graph** sind Punkte mit Verbindungen: Straßen, Freunde, Spielfelder. Man speichert zu jedem Punkt seine Nachbarn. Mit einer Schlange findest du den kürzesten Weg: erst alle mit Abstand 1, dann 2 und so weiter.
```demo
map<string, vector<string>> karte = {
    {"Dorf", {"Wald", "See"}}, {"Wald", {"Dorf", "Höhle"}},
    {"See", {"Dorf"}}, {"Höhle", {"Wald"}}};
map<string, int> weit = {{"Dorf", 0}};
queue<string> q;
q.push("Dorf");
while (!q.empty()) {
    string ort = q.front();
    q.pop();
    for (auto& n : karte[ort]) if (!weit.contains(n)) {  //» Noch nicht besucht
        weit[n] = weit[ort] + 1;
        q.push(n);
    }
}
cout << weit["Höhle"] << "\n";
```
?? Warum prüft man `!weit.contains(n)`?
+ Sonst läuft man im Kreis
- Um zu sortieren
- Weil n leer sein kann
= Jeder Ort wird nur einmal besucht.
!! Gegeben ist ein Feld mit Wänden `#`. Finde die Schritte vom Start (0,0) bis unten rechts und gib sie aus.
```start
vector<string> f = {"..#.",
                    "#...",
                    "..#.",
                    "...."};
```
```loesung
vector<string> f = {"..#.",
                    "#...",
                    "..#.",
                    "...."};
vector<vector<int>> weit(4, vector<int>(4, -1));
queue<pair<int, int>> q;
q.push({0, 0});
weit[0][0] = 0;
while (!q.empty()) {
    auto [y, x] = q.front();
    q.pop();
    for (auto [dy, dx] : {pair{1, 0}, {-1, 0}, {0, 1}, {0, -1}}) {
        int ny = y + dy, nx = x + dx;
        if (ny < 0 || nx < 0 || ny > 3 || nx > 3) continue;
        if (f[ny][nx] == '#' || weit[ny][nx] >= 0) continue;
        weit[ny][nx] = weit[y][x] + 1;
        q.push({ny, nx});
    }
}
cout << weit[3][3] << "\n";
```
% code /queue</ | Benutze eine Schlange
### Rückgängig und Wiederholen
Bau das Herz eines Texteditors.
!! Schreibe `class Editor` mit `tippe(string)`, `rueckgaengig()`, `wiederhole()` und `text()`. Nach neuem Tippen gibt es nichts mehr zu wiederholen. Führe aus: tippe `Hallo`, tippe ` Welt`, rückgängig (ausgeben), wiederhole (ausgeben), rückgängig, tippe ` Mia`, wiederhole (ausgeben).
```loesung
class Editor {
    string t;
    stack<string> zurueck, vor;
public:
    void tippe(const string& s) {
        zurueck.push(t);
        t += s;
        vor = {};
    }
    void rueckgaengig() {
        if (zurueck.empty()) return;
        vor.push(t);
        t = zurueck.top();
        zurueck.pop();
    }
    void wiederhole() {
        if (vor.empty()) return;
        zurueck.push(t);
        t = vor.top();
        vor.pop();
    }
    string text() const { return t; }
};
---
Editor e;
e.tippe("Hallo");
e.tippe(" Welt");
e.rueckgaengig();
cout << e.text() << "\n";
e.wiederhole();
cout << e.text() << "\n";
e.rueckgaengig();
e.tippe(" Mia");
e.wiederhole();
cout << e.text() << "\n";
```
~ Zwei Stapel: einer für zurück, einer für vor
~ Vor jeder Änderung kommt der alte Text auf den Stapel
~ Tippen leert den Vor-Stapel
~ Prüfe immer, ob der Stapel leer ist
* Beim Rückgängig wandert der jetzige Text auf den Vor-Stapel.
% test ([]{ Editor x; x.rueckgaengig(); x.wiederhole(); return x.text() == ""; })() | Leere Stapel machen nichts kaputt
