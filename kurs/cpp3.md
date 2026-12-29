# Speicher verstehen
Das Besondere an C++: Du siehst, wo deine Daten liegen, und entscheidest selbst, wie lange.
## Adressen und Zeiger
Jede Variable liegt an einer Stelle im Speicher, ihrer **Adresse**. Mit `&x` fragst du danach. Ein **Zeiger** ist eine Variable, die eine Adresse enthält. Sein Typ hat einen Stern: `int*`. Mit `*p` gehst du zu der Stelle, auf die `p` zeigt.

Stell dir Häuser vor: `x` ist das, was im Haus liegt, `&x` ist die Hausnummer, und ein Zeiger ist ein Zettel mit einer Hausnummer darauf.
```demo
#include <iostream>
using namespace std;

int main() {
    int gold = 50;
    int* p = &gold;  //» p merkt sich, wo gold liegt
    cout << *p << "\n";  //» Geh zu der Adresse und lies, was da liegt
    *p = 80;  //» Geh hin und schreib etwas Neues hinein
    cout << gold << "\n";  //» gold selbst hat sich geändert

    int* leer = nullptr;  //» Zeigt auf nichts
    if (leer == nullptr) cout << "Zeigt nirgends hin\n";
}
```
?? `int x = 5; int* p = &x; *p = 9;` Was ist `x`?
+ 9
- 5
- Eine Adresse
= *p ist dasselbe wie x, nur über den Umweg der Adresse.
!! Schreibe `naechsterLevel(int* level, int* punkte)`: Die Funktion erhöht das Level um 1 und setzt die Punkte auf 0, beides über Zeiger. Ist ein Zeiger `nullptr`, wird er übersprungen.
```start
#include <iostream>
using namespace std;

void naechsterLevel(int* level, int* punkte) {

}

int main() {
    int level = 3, punkte = 250;
    naechsterLevel(&level, &punkte);
    cout << level << " " << punkte << "\n";
}
```
```loesung
#include <iostream>
using namespace std;

void naechsterLevel(int* level, int* punkte) {
    if (level != nullptr) (*level)++;
    if (punkte != nullptr) *punkte = 0;
}

int main() {
    int level = 3, punkte = 250;
    naechsterLevel(&level, &punkte);
    cout << level << " " << punkte << "\n";
}
```
* `(*level)++` braucht die Klammern, sonst wird der Zeiger weitergeschoben statt der Zahl.
% test ([]{ int l = 1; naechsterLevel(&l, nullptr); return l == 2; })() | `nullptr` bei den Punkten macht nichts kaputt
## Zeiger auf Listen
Ein festes Array `int a[5]` liegt am Stück im Speicher. Der Name `a` ist zugleich ein Zeiger auf das erste Element. `p + 1` zeigt auf das **nächste** Element, egal wie groß es ist. Darum ist `a[i]` nur eine andere Schreibweise für `*(a + i)`.
```demo
#include <iostream>
using namespace std;

int summe(const int* anfang, const int* ende) {  //» Bereich von anfang bis vor ende
    int s = 0;
    for (const int* p = anfang; p != ende; p++) {  //» p wandert Element für Element
        s += *p;
    }
    return s;
}

int main() {
    int a[5] = {2, 4, 6, 8, 10};  //» Feste Größe, liegt am Stück
    cout << *a << " " << *(a + 2) << " " << a[2] << "\n";
    cout << summe(a, a + 5) << "\n";
    cout << summe(a + 1, a + 3) << "\n";  //» Nur ein Ausschnitt
}
```
?? Was ist `*(a + 3)`?
+ Dasselbe wie a[3]
- a plus 3
- Die Adresse von a[3]
= Drei Elemente weiter und dort lesen.
!! Schreibe `laenge(const char* s)`: C-Texte enden mit dem Zeichen `'\0'`. Laufe mit einem Zeiger, bis du es findest, und gib die Anzahl der Zeichen davor zurück. Ohne `strlen` oder `string`.
```start
#include <iostream>
using namespace std;

int laenge(const char* s) {
    return 0;
}

int main() {
    cout << laenge("Klammer") << "\n";
    cout << laenge("") << "\n";
}
```
```loesung
#include <iostream>
using namespace std;

int laenge(const char* s) {
    const char* p = s;
    while (*p != '\0') {
        p++;
    }
    return p - s;
}

int main() {
    cout << laenge("Klammer") << "\n";
    cout << laenge("") << "\n";
}
```
* `while (*p != '\0') p++;` und am Ende `p - s`: Der Abstand zweier Zeiger ist die Anzahl der Elemente.
% nicht /strlen|string\s*\(|\.size/ | Ohne fertige Hilfen
% test laenge("ab cd") == 5 | Leerzeichen zählen mit
## new und delete
Normale Variablen verschwinden am Ende ihres Blocks. Mit `new` holst du Speicher, der bleibt, bis du ihn mit `delete` zurückgibst. Vergisst du das, hast du ein **Speicherleck**. Gibst du ihn zweimal zurück oder benutzt ihn danach noch, ist das Programm kaputt. Für Arrays: `new int[n]` und `delete[]`.
```demo
#include <iostream>
using namespace std;

int* baue(int n) {
    int* a = new int[n];  //» n Plätze, die Größe steht erst jetzt fest
    for (int i = 0; i < n; i++) a[i] = i * i;
    return a;  //» Der Speicher überlebt die Funktion
}

int main() {
    int* q = baue(5);
    for (int i = 0; i < 5; i++) cout << q[i] << " ";
    cout << "\n";
    delete[] q;  //» Zurückgeben, genau einmal
    q = nullptr;  //» Damit ihn niemand mehr aus Versehen benutzt
}
```
?? Was ist ein Speicherleck?
+ Mit new geholter Speicher, der nie zurückgegeben wird
- Ein Fehler in der Festplatte
- Eine zu lange Liste
= Läuft das Programm lange, frisst es immer mehr Speicher.
!! Schreibe `verdoppelt(const int* alt, int n)`: Sie holt ein neues Array mit `2 * n` Plätzen, in dem der Inhalt von `alt` zweimal hintereinander steht, und gibt es zurück. Gib den Speicher in `main` wieder frei.
```start
#include <iostream>
using namespace std;

int* verdoppelt(const int* alt, int n) {
    return nullptr;
}

int main() {
    int a[3] = {7, 8, 9};
    int* b = verdoppelt(a, 3);

}
```
```loesung
#include <iostream>
using namespace std;

int* verdoppelt(const int* alt, int n) {
    int* neu = new int[2 * n];
    for (int i = 0; i < 2 * n; i++) {
        neu[i] = alt[i % n];
    }
    return neu;
}

int main() {
    int a[3] = {7, 8, 9};
    int* b = verdoppelt(a, 3);
    for (int i = 0; i < 6; i++) cout << b[i] << " ";
    cout << "\n";
    delete[] b;
}
```
* `alt[i % n]` springt nach dem Ende wieder an den Anfang.
* Gib alle sechs Zahlen mit Leerzeichen aus, danach `delete[] b;`.
% code /delete\s*\[\s*\]/ | Der Speicher wird mit `delete[]` freigegeben
## Kluge Zeiger
Modernes C++ räumt selbst auf. Ein `unique_ptr` **besitzt** ein Objekt und löscht es, sobald er verschwindet. Kopieren geht nicht, denn es gibt nur einen Besitzer. Weitergeben geht mit `std::move`. Hier schreibt man das `std::` auch bei `using namespace std;` dazu, der Compiler besteht darauf. Schreib in neuem Code fast nie `new`, sondern `make_unique`.
```demo
#include <iostream>
#include <memory>  //» unique_ptr und make_unique
#include <string>
using namespace std;

struct Drache {
    string name;
    Drache(string n) : name(n) { cout << name << " schlüpft\n"; }
    ~Drache() { cout << name << " fliegt weg\n"; }  //» Läuft beim Löschen, ganz automatisch
};

int main() {
    auto a = make_unique<Drache>("Smo");  //» Statt new Drache("Smo")
    cout << a->name << " ist da\n";  //» Der Pfeil ist kurz für (*a).name
    auto b = std::move(a);  //» b ist der neue Besitzer
    cout << (a ? "a hat ihn" : "a ist leer") << "\n";
}  //» Hier verschwindet b, der Drache wird gelöscht
```
?? Warum lässt sich ein `unique_ptr` nicht kopieren?
+ Es darf nur einen Besitzer geben, sonst würde doppelt gelöscht
- Weil er zu groß ist
- Weil er keinen Namen hat
= Mit move wechselt der Besitz.
!! Baue einen Vorrat: `vector<unique_ptr<Trank>>`. Schreibe `gib(vorrat)`, die den **letzten** Trank herausnimmt und als `unique_ptr<Trank>` zurückgibt, oder `nullptr`, wenn nichts da ist.
```start
#include <iostream>
#include <memory>
#include <string>
#include <vector>
using namespace std;

struct Trank {
    string art;
};

unique_ptr<Trank> gib(vector<unique_ptr<Trank>>& vorrat) {
    return nullptr;
}

int main() {
    vector<unique_ptr<Trank>> vorrat;
    vorrat.push_back(make_unique<Trank>(Trank{"Heilung"}));
    vorrat.push_back(make_unique<Trank>(Trank{"Tempo"}));
    while (auto t = gib(vorrat)) {
        cout << t->art << ", noch " << vorrat.size() << "\n";
    }
    cout << "Leer\n";
}
```
```loesung
#include <iostream>
#include <memory>
#include <string>
#include <vector>
using namespace std;

struct Trank {
    string art;
};

unique_ptr<Trank> gib(vector<unique_ptr<Trank>>& vorrat) {
    if (vorrat.empty()) return nullptr;
    unique_ptr<Trank> t = std::move(vorrat.back());
    vorrat.pop_back();
    return t;
}

int main() {
    vector<unique_ptr<Trank>> vorrat;
    vorrat.push_back(make_unique<Trank>(Trank{"Heilung"}));
    vorrat.push_back(make_unique<Trank>(Trank{"Tempo"}));
    while (auto t = gib(vorrat)) {
        cout << t->art << ", noch " << vorrat.size() << "\n";
    }
    cout << "Leer\n";
}
```
* Erst `std::move(vorrat.back())` in eine Variable, dann `pop_back()`, dann zurückgeben.
% code /move\s*\(/ | Nutze `move`
## Geteilter Besitz
Manchmal brauchen mehrere dasselbe Objekt, etwa eine Karte, die drei Spieler lesen. Ein `shared_ptr` zählt mit, wie viele auf das Objekt zeigen. Erst wenn der letzte geht, wird gelöscht. Zeigen zwei Objekte im Kreis aufeinander, wird nie gelöscht. Dagegen hilft `weak_ptr`, der nicht mitzählt.
```demo
#include <iostream>
#include <memory>
using namespace std;

struct Karte {
    ~Karte() { cout << "Karte weg\n"; }
};

int main() {
    auto a = make_shared<Karte>();
    cout << a.use_count() << "\n";  //» Ein Besitzer
    {
        auto b = a;  //» Kopieren ist erlaubt und zählt hoch
        cout << a.use_count() << "\n";
    }  //» b verschwindet, zählt herunter
    cout << a.use_count() << "\n";
    weak_ptr<Karte> w = a;  //» Schaut nur zu
    a.reset();  //» Der letzte Besitzer geht
    cout << (w.expired() ? "nichts mehr da" : "noch da") << "\n";
}
```
?? Wann löscht ein `shared_ptr` das Objekt?
+ Wenn der letzte Besitzer verschwindet
- Sobald einer verschwindet
- Nie
= Dafür zählt er mit.
!! Mehrere Spieler teilen sich ein Team. Baue `struct Spieler` mit `name` und `shared_ptr<Team> team`. Mina und Leo sind im selben Team. Mina bringt 10 Punkte (über **ihren** Zeiger), dann gib die Punkte über Leos Zeiger und den `use_count` aus.
```start
#include <iostream>
#include <memory>
#include <string>
using namespace std;

struct Team {
    int punkte = 0;
};


int main() {
    auto rot = make_shared<Team>();

}
```
```loesung
#include <iostream>
#include <memory>
#include <string>
using namespace std;

struct Team {
    int punkte = 0;
};

struct Spieler {
    string name;
    shared_ptr<Team> team;
};

int main() {
    auto rot = make_shared<Team>();
    Spieler mina{"Mina", rot};
    Spieler leo{"Leo", rot};
    mina.team->punkte += 10;
    cout << leo.team->punkte << "\n";
    cout << rot.use_count() << "\n";
}
```
* `mina.team->punkte += 10;`. Der Zähler ist 3: `rot`, Mina und Leo.
% code /struct\s+Spieler/ | Es gibt `Spieler`
### Verkettete Liste
!! Baue eine Liste von Hand, wie sie unter vielen Datenstrukturen steckt: Jedes Glied kennt seinen Wert und das nächste Glied. Mit `unique_ptr` räumt sie sich selbst auf.
~ `struct Glied` mit `int wert` und `unique_ptr<Glied> weiter`
~ `vorn(liste, wert)` hängt vorn an
~ `loesche(liste, wert)` entfernt das erste passende Glied, gibt `bool` zurück
~ `umdrehen(liste)` dreht die Reihenfolge um, ohne neue Glieder zu bauen
~ `zeig(liste)` gibt `3 -> 2 -> 1` aus, bei leerer Liste `leer`
```start
#include <iostream>
#include <memory>
using namespace std;

struct Glied {
    int wert;
    unique_ptr<Glied> weiter;
};
using Liste = unique_ptr<Glied>;  // zweiter Name für den Typ


int main() {
    Liste l;
    zeig(l);
    for (int i = 1; i <= 4; i++) vorn(l, i);
    zeig(l);
    cout << loesche(l, 3) << loesche(l, 99) << "\n";
    zeig(l);
    umdrehen(l);
    zeig(l);
}
```
```loesung
#include <iostream>
#include <memory>
using namespace std;

struct Glied {
    int wert;
    unique_ptr<Glied> weiter;
};
using Liste = unique_ptr<Glied>;  // zweiter Name für den Typ

void vorn(Liste& l, int wert) {
    auto neu = make_unique<Glied>();
    neu->wert = wert;
    neu->weiter = std::move(l);
    l = std::move(neu);
}

bool loesche(Liste& l, int wert) {
    Liste* p = &l;
    while (*p) {
        if ((*p)->wert == wert) {
            *p = std::move((*p)->weiter);
            return true;
        }
        p = &(*p)->weiter;
    }
    return false;
}

void umdrehen(Liste& l) {
    Liste neu;
    while (l) {
        Liste rest = std::move(l->weiter);
        l->weiter = std::move(neu);
        neu = std::move(l);
        l = std::move(rest);
    }
    l = std::move(neu);
}

void zeig(const Liste& l) {
    if (!l) {
        cout << "leer\n";
        return;
    }
    for (const Glied* g = l.get(); g; g = g->weiter.get()) {
        cout << g->wert << (g->weiter ? " -> " : "\n");
    }
}

int main() {
    Liste l;
    zeig(l);
    for (int i = 1; i <= 4; i++) vorn(l, i);
    zeig(l);
    cout << loesche(l, 3) << loesche(l, 99) << "\n";
    zeig(l);
    umdrehen(l);
    zeig(l);
}
```
* Vorn anhängen: Das neue Glied übernimmt die alte Liste mit `move`, dann wird es selbst der Anfang.
* Zum Lesen reicht ein normaler Zeiger: `l.get()` leiht dir die Adresse, ohne den Besitz zu ändern.
* Löschen ist am leichtesten mit einem Zeiger auf den Zeiger: `Liste* p = &l;`
% nicht /\bnew\b|\bdelete\b|\bvector\b/ | Ohne `new`, `delete` und `vector`
% test ([]{ Liste l; vorn(l, 5); return loesche(l, 5) && !l; })() | Das letzte Glied löschen macht die Liste leer
% test ([]{ Liste l; umdrehen(l); return !l; })() | Eine leere Liste umdrehen geht gut

# Klassen
Eigene Typen mit Regeln, die niemand umgehen kann.
## Klasse und Konstruktor
Bei einer `class` ist alles **privat**, was nicht unter `public` steht: Von außen kommt niemand heran. So schützt du deine Daten. Der **Konstruktor** heißt wie die Klasse und läuft beim Anlegen. Hinter dem Doppelpunkt bekommen die Variablen ihren Startwert.
```demo
#include <iostream>
#include <string>
using namespace std;

class Konto {
public:  //» Ab hier darf jeder zugreifen
    Konto(string b, int start) : besitzer(b), stand(start) {}  //» Startwerte setzen
    bool abheben(int betrag) {
        if (betrag <= 0 || betrag > stand) return false;  //» Regeln an einer Stelle
        stand -= betrag;
        return true;
    }
    int wieviel() const { return stand; }  //» const: verändert das Objekt nicht

private:  //» Nur die Klasse selbst kommt heran
    string besitzer;
    int stand;
};

int main() {
    Konto k("Mina", 100);
    cout << boolalpha << k.abheben(150) << " " << k.abheben(30) << "\n";
    cout << k.wieviel() << "\n";
}
```
?? Was passiert bei `k.stand = 1000000;`?
+ Der Compiler verbietet es, stand ist privat
- Das Konto ist voll
- Nichts
= Nur die Methoden der Klasse dürfen stand ändern.
!! Baue `Temperatur`: Sie speichert intern Celsius. Konstruktor mit Celsius, `celsius()` und `fahrenheit()` (C mal 9 durch 5 plus 32) als `const`-Methoden, `setze(double c)` lehnt Werte unter -273.15 ab und gibt dann `false` zurück.
```start
#include <iostream>
using namespace std;

class Temperatur {

};

int main() {
    Temperatur t(20);
    cout << t.fahrenheit() << "\n";
    cout << t.setze(-300) << t.setze(100) << "\n";
    cout << t.fahrenheit() << "\n";
}
```
```loesung
#include <iostream>
using namespace std;

class Temperatur {
public:
    Temperatur(double c) : grad(c) {}
    double celsius() const { return grad; }
    double fahrenheit() const { return grad * 9 / 5 + 32; }
    bool setze(double c) {
        if (c < -273.15) return false;
        grad = c;
        return true;
    }

private:
    double grad;
};

int main() {
    Temperatur t(20);
    cout << t.fahrenheit() << "\n";
    cout << t.setze(-300) << t.setze(100) << "\n";
    cout << t.fahrenheit() << "\n";
}
```
* `Temperatur(double c) : grad(c) {}` und `grad` unter `private`.
% code /private\s*:/ | Der Wert ist privat
% test ([]{ const Temperatur t(5); return t.celsius() == 5; })() | `celsius()` ist `const`
## Operatoren
Mit `operator+` bestimmst du, was `+` bei deinem Typ bedeutet. Auch `==`, `<`, `[]` und `<<` gehen. So liest sich Code mit Vektoren wie Mathematik. Ein `friend` darf an die privaten Daten.
```demo
#include <iostream>
using namespace std;

struct Vec {
    double x = 0, y = 0;
    Vec operator+(const Vec& o) const { return {x + o.x, y + o.y}; }  //» Vec + Vec
    Vec operator*(double k) const { return {x * k, y * k}; }  //» Vec * Zahl
    bool operator==(const Vec&) const = default;  //» Vergleicht alle Werte, von selbst
    friend ostream& operator<<(ostream& os, const Vec& v) {  //» Damit cout es versteht
        return os << "(" << v.x << ", " << v.y << ")";
    }
};

int main() {
    Vec ort{1, 2}, tempo{0.5, -1};
    cout << ort + tempo * 4 << "\n";
    cout << boolalpha << (ort == Vec{1, 2}) << "\n";
}
```
?? Warum gibt `operator<<` den Strom `os` zurück?
+ Damit man weitere << anhängen kann
- Damit es schneller ist
- Weil main das braucht
= cout << a << b ruft erst << für a auf und macht mit dem Ergebnis weiter.
!! Baue `Bruch{zaehler, nenner}` mit `*`, `+` und `<<`. Ausgegeben wird **gekürzt**: `Bruch{2, 4}` zeigt `1/2`. `gcd` aus `<numeric>` liefert den größten gemeinsamen Teiler.
```start
#include <iostream>
#include <numeric>
using namespace std;

struct Bruch {
    int zaehler, nenner;

};

int main() {
    Bruch a{1, 2}, b{1, 3};
    cout << a + b << "\n";
    cout << a * b << "\n";
    cout << Bruch{2, 4} << "\n";
}
```
```loesung
#include <iostream>
#include <numeric>
using namespace std;

struct Bruch {
    int zaehler, nenner;
    Bruch operator+(const Bruch& o) const {
        return {zaehler * o.nenner + o.zaehler * nenner, nenner * o.nenner};
    }
    Bruch operator*(const Bruch& o) const {
        return {zaehler * o.zaehler, nenner * o.nenner};
    }
    friend ostream& operator<<(ostream& os, const Bruch& b) {
        int t = gcd(b.zaehler, b.nenner);
        return os << b.zaehler / t << "/" << b.nenner / t;
    }
};

int main() {
    Bruch a{1, 2}, b{1, 3};
    cout << a + b << "\n";
    cout << a * b << "\n";
    cout << Bruch{2, 4} << "\n";
}
```
* Addieren: über Kreuz. Zähler ist `a.z * b.n + b.z * a.n`, Nenner ist `a.n * b.n`.
% code /operator\s*<</ | `<<` ist überladen
## Vererbung und virtual
Eine Klasse kann von einer anderen erben. Mit `virtual` erlaubst du, eine Methode zu ersetzen, `override` in der neuen Klasse sagt: Hier ersetze ich sie. `= 0` heißt: Jeder **muss** sie selbst schreiben. So behandelst du verschiedene Dinge gleich, etwa über eine Liste von Zeigern.
```demo
#include <iostream>
#include <memory>
#include <vector>
using namespace std;

class Form {
public:
    virtual double flaeche() const = 0;  //» Jede Form muss das können
    virtual ~Form() = default;  //» Wichtig, damit richtig gelöscht wird
};
class Kreis : public Form {
    double r;
public:
    Kreis(double r) : r(r) {}
    double flaeche() const override { return 3.14159 * r * r; }  //» Die eigene Version
};
class Rechteck : public Form {
    double b, h;
public:
    Rechteck(double b, double h) : b(b), h(h) {}
    double flaeche() const override { return b * h; }
};

int main() {
    vector<unique_ptr<Form>> formen;  //» Verschiedene Formen in einer Liste
    formen.push_back(make_unique<Kreis>(2));
    formen.push_back(make_unique<Rechteck>(3, 4));
    for (auto& f : formen) cout << f->flaeche() << "\n";  //» Es läuft die passende Version
}
```
?? Was bedeutet `= 0` hinter einer virtuellen Methode?
+ Jede erbende Klasse muss sie selbst schreiben
- Sie gibt 0 zurück
- Sie ist gelöscht
= Von Form selbst kann man deshalb kein Objekt bauen.
!! Baue `Gegner` mit `virtual string zug(int runde)`. `Schleim` antwortet immer `huepft`. `Drache` spuckt in jeder dritten Runde (3, 6, ...) `Feuer`, sonst `kratzt`. Lass beide vier Runden spielen, siehe Ziel.
```start
#include <iostream>
#include <memory>
#include <string>
#include <vector>
using namespace std;


int main() {
    vector<unique_ptr<Gegner>> alle;
    alle.push_back(make_unique<Schleim>());
    alle.push_back(make_unique<Drache>());
    for (int r = 1; r <= 4; r++) {
        for (auto& g : alle) cout << g->zug(r) << " ";
        cout << "\n";
    }
}
```
```loesung
#include <iostream>
#include <memory>
#include <string>
#include <vector>
using namespace std;

class Gegner {
public:
    virtual string zug(int runde) = 0;
    virtual ~Gegner() = default;
};

class Schleim : public Gegner {
public:
    string zug(int) override { return "huepft"; }
};

class Drache : public Gegner {
public:
    string zug(int runde) override {
        return runde % 3 == 0 ? "Feuer" : "kratzt";
    }
};

int main() {
    vector<unique_ptr<Gegner>> alle;
    alle.push_back(make_unique<Schleim>());
    alle.push_back(make_unique<Drache>());
    for (int r = 1; r <= 4; r++) {
        for (auto& g : alle) cout << g->zug(r) << " ";
        cout << "\n";
    }
}
```
* `class Schleim : public Gegner { public: string zug(int) override { ... } };`
* Vergiss den virtuellen Destruktor nicht: `virtual ~Gegner() = default;`
% code /override/ | Nutze `override`
% code /virtual\s+~Gegner/ | Der Destruktor ist virtuell
## Aufräumen mit dem Destruktor
Der **Destruktor** `~Name()` läuft automatisch, wenn ein Objekt verschwindet, egal wie der Block verlassen wird. Darauf baut die wichtigste Idee von C++: Wer etwas holt, gibt es im Destruktor zurück. Das nennt sich **RAII** und gilt für Speicher, Dateien, Sperren und Verbindungen.
```demo
#include <iostream>
#include <string>
using namespace std;

class Tag {  //» Öffnet ein HTML-Tag und schließt es garantiert wieder
    string name;
public:
    Tag(string n) : name(n) { cout << "<" << name << ">"; }
    ~Tag() { cout << "</" << name << ">"; }  //» Läuft am Ende des Blocks
};

int main() {
    Tag a("ul");
    for (int i = 1; i <= 2; i++) {
        Tag b("li");
        cout << "Punkt " << i;
    }  //» li wird in jeder Runde geschlossen
}  //» Zuletzt gebaut, zuerst gelöscht
```
?? In welcher Reihenfolge werden Objekte gelöscht?
+ Umgekehrt zum Anlegen
- Wie angelegt
- Zufällig
= Wie ein Stapel Teller.
!! Baue `Einrueckung`: Ein `static int tiefe` zählt mit. Der Konstruktor erhöht, der Destruktor verringert. Die Funktion `zeile(text)` gibt vor dem Text `tiefe * 2` Leerzeichen aus. Setze sie in `main` ein, bis die Ausgabe stimmt.
```start
#include <iostream>
#include <string>
using namespace std;

struct Einrueckung {

};

void zeile(string text) {
    cout << text << "\n";
}

int main() {
    zeile("Haus");
    {
        zeile("Kueche");
        {
            zeile("Topf");
        }
        zeile("Bad");
    }
    zeile("Garten");
}
```
```loesung
#include <iostream>
#include <string>
using namespace std;

struct Einrueckung {
    inline static int tiefe = 0;
    Einrueckung() { tiefe++; }
    ~Einrueckung() { tiefe--; }
};

void zeile(string text) {
    cout << string(Einrueckung::tiefe * 2, ' ') << text << "\n";
}

int main() {
    zeile("Haus");
    {
        Einrueckung e;
        zeile("Kueche");
        {
            Einrueckung e2;
            zeile("Topf");
        }
        zeile("Bad");
    }
    zeile("Garten");
}
```
* In der Klasse: `inline static int tiefe = 0;`, benutzt wird es als `Einrueckung::tiefe`.
* Lege am Anfang jedes inneren Blocks ein Objekt an: `Einrueckung e;`
% code /~Einrueckung/ | Es gibt einen Destruktor
## Templates
Eine Funktion für `int`, eine für `double`, eine für `string`? Ein **Template** ist eine Schablone: Du schreibst sie einmal mit einem Platzhalter `T`, der Compiler baut für jeden Typ die passende Version. So sind auch `vector` und `map` gemacht.
```demo
#include <iostream>
#include <string>
#include <vector>
using namespace std;

template <typename T>  //» T steht für irgendeinen Typ
T groesser(T a, T b) { return a > b ? a : b; }

template <typename T>
class Stapel {  //» Eine Klasse für beliebige Inhalte
    vector<T> daten;
public:
    void drauf(T x) { daten.push_back(x); }
    T runter() { T x = daten.back(); daten.pop_back(); return x; }
    bool leer() const { return daten.empty(); }
};

int main() {
    cout << groesser(3, 9) << " " << groesser(2.5, 1.5) << " " << groesser<string>("Zoo", "Alm") << "\n";
    Stapel<string> s;  //» Hier wird T zu string
    s.drauf("unten");
    s.drauf("oben");
    while (!s.leer()) cout << s.runter() << "\n";
}
```
?? Wann entsteht der Code für `groesser<double>`?
+ Beim Übersetzen, sobald er gebraucht wird
- Beim Laufen
- Er steht schon in der Bibliothek
= Darum sind Templates so schnell wie von Hand geschrieben.
!! Schreibe als Template `filtere(liste, frage)`: Sie bekommt einen `vector<T>` und eine Funktion und gibt einen neuen `vector<T>` mit allen Einträgen zurück, bei denen die Funktion `true` sagt.
```start
#include <iostream>
#include <string>
#include <vector>
using namespace std;


int main() {
    vector<int> z = {1, 2, 3, 4, 5, 6};
    for (int x : filtere(z, [](int x) { return x % 2 == 0; })) cout << x << " ";
    cout << "\n";
    vector<string> w = {"Ei", "Banane", "Tee", "Kuchen"};
    for (auto& s : filtere(w, [](const string& s) { return s.size() > 3; })) cout << s << " ";
    cout << "\n";
}
```
```loesung
#include <iostream>
#include <string>
#include <vector>
using namespace std;

template <typename T, typename F>
vector<T> filtere(const vector<T>& liste, F frage) {
    vector<T> ergebnis;
    for (const T& x : liste) {
        if (frage(x)) ergebnis.push_back(x);
    }
    return ergebnis;
}

int main() {
    vector<int> z = {1, 2, 3, 4, 5, 6};
    for (int x : filtere(z, [](int x) { return x % 2 == 0; })) cout << x << " ";
    cout << "\n";
    vector<string> w = {"Ei", "Banane", "Tee", "Kuchen"};
    for (auto& s : filtere(w, [](const string& s) { return s.size() > 3; })) cout << s << " ";
    cout << "\n";
}
```
* Zwei Platzhalter: `template <typename T, typename F>`. `F` steht für die Funktion.
% code /template\s*</ | Nutze ein Template
### Dein eigener vector
!! Baue `vector` selbst nach, als Template mit Speicher aus `new`. Danach weißt du, was bei `push_back` wirklich passiert.
~ `Kiste<T>` mit `T* daten`, `groesse` und `platz`, alles privat
~ `dazu(x)`: Ist kein Platz mehr, hole doppelt so viel Speicher, ziehe um und gib den alten frei
~ `size()`, `operator[]` und `begin()`/`end()`, damit `for (auto& x : kiste)` geht
~ Destruktor gibt den Speicher frei
~ Kopieren baut eine echte Kopie (Kopierkonstruktor und `operator=`), sonst würde doppelt gelöscht
```start
#include <iostream>
#include <string>
using namespace std;

template <typename T>
class Kiste {
    T* daten = nullptr;
    int groesse = 0, platz = 0;
public:

};

int main() {
    Kiste<string> k;
    for (string s : {"Seil", "Lampe", "Karte", "Brot", "Messer"}) k.dazu(s);
    Kiste<string> kopie = k;
    k[0] = "Kette";
    for (auto& s : k) cout << s << " ";
    cout << "\n" << kopie[0] << " " << kopie.size() << "\n";
}
```
```loesung
#include <iostream>
#include <string>
using namespace std;

template <typename T>
class Kiste {
    T* daten = nullptr;
    int groesse = 0, platz = 0;
public:
    Kiste() = default;
    Kiste(const Kiste& o) : daten(new T[o.platz]), groesse(o.groesse), platz(o.platz) {
        for (int i = 0; i < groesse; i++) daten[i] = o.daten[i];
    }
    Kiste& operator=(Kiste o) {
        swap(daten, o.daten);
        swap(groesse, o.groesse);
        swap(platz, o.platz);
        return *this;
    }
    ~Kiste() { delete[] daten; }

    void dazu(const T& x) {
        if (groesse == platz) {
            platz = platz == 0 ? 2 : platz * 2;
            T* neu = new T[platz];
            for (int i = 0; i < groesse; i++) neu[i] = daten[i];
            delete[] daten;
            daten = neu;
        }
        daten[groesse++] = x;
    }
    int size() const { return groesse; }
    T& operator[](int i) { return daten[i]; }
    T* begin() { return daten; }
    T* end() { return daten + groesse; }
};

int main() {
    Kiste<string> k;
    for (string s : {"Seil", "Lampe", "Karte", "Brot", "Messer"}) k.dazu(s);
    Kiste<string> kopie = k;
    k[0] = "Kette";
    for (auto& s : k) cout << s << " ";
    cout << "\n" << kopie[0] << " " << kopie.size() << "\n";
}
```
* `begin()` gibt `daten` zurück, `end()` gibt `daten + groesse`. Zeiger reichen für die kurze `for`-Schleife.
* Für `operator=` gibt es einen Trick: Nimm den Parameter als Kopie und tausche die Inhalte mit `swap`.
% nicht /#include\s*<vector>|std::vector|\bvector\s*</ | Ohne den fertigen `vector`
% code /delete\s*\[\s*\]/ | Speicher wird freigegeben
% test ([]{ Kiste<int> k; for (int i = 0; i < 1000; i++) k.dazu(i); long s = 0; for (int x : k) s += x; return k.size() == 1000 && s == 499500; })() | 1000 Einträge klappen
% test ([]{ Kiste<int> a, b; a.dazu(1); b.dazu(2); b.dazu(3); a = b; b[0] = 9; return a.size() == 2 && a[0] == 2; })() | Zuweisen macht eine echte Kopie

# Spiele in 2D | art 2d
Mit raylib schreibst du Spiele in C++. Schnell, direkt, ohne Umwege.
## Fenster und Formen
raylib hat für alles einen Befehl. Der Rahmen ist immer gleich: Fenster öffnen, dann eine Schleife, solange es offen ist. Zwischen `BeginDrawing` und `EndDrawing` malst du ein Bild. `(0, 0)` ist **oben links**, y wächst nach unten.
```demo
#include "raylib.h"  //» Die Spiele-Bibliothek

int main() {
    InitWindow(640, 360, "Formen");
    SetTargetFPS(60);  //» 60 Bilder pro Sekunde
    while (!WindowShouldClose()) {
        BeginDrawing();
        ClearBackground(RAYWHITE);  //» Altes Bild wegwischen
        DrawRectangle(60, 80, 140, 80, ORANGE);  //» x, y, Breite, Höhe, Farbe
        DrawCircle(340, 120, 50, SKYBLUE);  //» Mitte und Radius
        DrawTriangle({520, 70}, {450, 170}, {590, 170}, RED);  //» Drei Ecken, gegen den Uhrzeigersinn
        DrawLineEx({40, 240}, {600, 240}, 6, DARKGRAY);
        DrawText("Hallo raylib", 40, 270, 40, BLACK);  //» Text, x, y, Größe
        EndDrawing();  //» Fertiges Bild zeigen
    }
    CloseWindow();
}
```
?? Warum steht alles in einer Schleife?
+ Weil das Bild viele Male pro Sekunde neu gemalt wird
- Weil raylib langsam ist
- Damit das Fenster größer wird
= Nur so kann sich etwas bewegen.
!! Male ein Gesicht: ein großer gelber Kreis, zwei schwarze Augen und ein Mund aus einer Linie oder einem Rechteck. Darunter ein Text deiner Wahl.
```start
#include "raylib.h"

int main() {
    InitWindow(640, 360, "Gesicht");
    SetTargetFPS(60);
    while (!WindowShouldClose()) {
        BeginDrawing();
        ClearBackground(RAYWHITE);

        EndDrawing();
    }
    CloseWindow();
}
```
```loesung
#include "raylib.h"

int main() {
    InitWindow(640, 360, "Gesicht");
    SetTargetFPS(60);
    while (!WindowShouldClose()) {
        BeginDrawing();
        ClearBackground({24, 90, 140, 255});
        DrawCircle(320, 150, 110, GOLD);
        DrawCircle(280, 125, 14, BLACK);
        DrawCircle(360, 125, 14, BLACK);
        DrawRectangleRounded({270, 185, 100, 16}, 1, 8, BLACK);
        DrawText("Guten Morgen", 190, 290, 40, WHITE);
        EndDrawing();
    }
    CloseWindow();
}
```
* `DrawCircle(320, 150, 110, GOLD);` ist der Kopf. Die Augen sind kleinere Kreise darüber.
% form kreis>=3 | Kopf und zwei Augen
% form text>=1 | Ein Text ist zu sehen
## Bewegung und Zeit
Die Position steht vor der Schleife und ändert sich in jedem Bild. `GetFrameTime()` gibt die Sekunden seit dem letzten Bild. Mal Tempo ergibt eine Bewegung, die auf jedem Gerät gleich schnell ist.
```demo
#include "raylib.h"

int main() {
    InitWindow(640, 360, "Ball");
    SetTargetFPS(60);
    float x = 60, vx = 300;  //» 300 Pixel pro Sekunde
    while (!WindowShouldClose()) {
        x += vx * GetFrameTime();  //» Tempo mal vergangene Zeit
        if (x > 610 || x < 30) vx = -vx;
        BeginDrawing();
        ClearBackground(DARKBLUE);
        DrawCircle(x, 180, 30, GOLD);
        EndDrawing();
    }
    CloseWindow();
}
```
?? Ein Spiel läuft auf einem alten Gerät nur mit 30 Bildern. Was passiert mit `GetFrameTime()`?
+ Es wird größer, die Bewegung bleibt gleich schnell
- Es wird kleiner
- Der Ball ist halb so schnell
= Halb so viele Bilder, dafür doppelt so große Schritte.
!! Lass den Ball fallen und hüpfen: Schwerkraft 900, Start bei y = 60, Boden bei y = 300. Beim Aufprall kehrt sich das Tempo um und verliert 20 Prozent.
```start
#include "raylib.h"

int main() {
    InitWindow(640, 360, "Huepfer");
    SetTargetFPS(60);
    float y = 60, vy = 0;
    while (!WindowShouldClose()) {

        BeginDrawing();
        ClearBackground({250, 240, 220, 255});
        DrawRectangle(0, 325, 640, 35, BROWN);
        DrawCircle(320, y, 25, RED);
        DrawText(TextFormat("y %i", (int)y), 20, 20, 20, DARKGRAY);
        EndDrawing();
    }
    CloseWindow();
}
```
```loesung
#include "raylib.h"

int main() {
    InitWindow(640, 360, "Huepfer");
    SetTargetFPS(60);
    float y = 60, vy = 0;
    while (!WindowShouldClose()) {
        float dt = GetFrameTime();
        vy += 900 * dt;
        y += vy * dt;
        if (y > 300) {
            y = 300;
            vy = -vy * 0.8f;
        }
        BeginDrawing();
        ClearBackground({250, 240, 220, 255});
        DrawRectangle(0, 325, 640, 35, BROWN);
        DrawCircle(320, y, 25, RED);
        DrawText(TextFormat("y %i", (int)y), 20, 20, 20, DARKGRAY);
        EndDrawing();
    }
    CloseWindow();
}
```
* Erst `vy += 900 * dt`, dann `y += vy * dt`, dann den Boden prüfen.
% bewegt | Der Ball bewegt sich
% szene frames:30
% text /y 1[2-9]\d/ | Er fällt immer schneller
% szene frames:1200
% text /y (29\d|300)$/ | Am Ende liegt er auf dem Boden
% bild frames:26
## Tasten und Steuerung
`IsKeyDown(KEY_RIGHT)` ist wahr, solange gedrückt wird, gut zum Laufen. `IsKeyPressed(KEY_SPACE)` ist nur im ersten Bild wahr, gut zum Springen und Schießen.
```demo
#include "raylib.h"

int main() {
    InitWindow(640, 360, "Steuern");
    SetTargetFPS(60);
    Vector2 ort = {320, 180};  //» x und y zusammen
    Color farbe = MAROON;
    while (!WindowShouldClose()) {
        float s = 260 * GetFrameTime();
        if (IsKeyDown(KEY_RIGHT)) ort.x += s;
        if (IsKeyDown(KEY_LEFT)) ort.x -= s;
        if (IsKeyDown(KEY_UP)) ort.y -= s;  //» Nach oben heißt weniger y
        if (IsKeyDown(KEY_DOWN)) ort.y += s;
        if (IsKeyPressed(KEY_SPACE)) farbe = ColorFromHSV(GetRandomValue(0, 359), 0.7f, 0.9f);  //» Einmal pro Druck
        BeginDrawing();
        ClearBackground(BEIGE);
        DrawCircleV(ort, 28, farbe);
        EndDrawing();
    }
    CloseWindow();
}
```
?? Welcher Befehl passt für einen Sprung?
+ IsKeyPressed
- IsKeyDown
- GetFrameTime
= IsKeyDown würde in jedem Bild neu springen.
!! Steuere den Schläger mit links und rechts, 400 Pixel pro Sekunde. Er darf nicht aus dem Fenster. `Clamp(x, von, bis)` begrenzt einen Wert.
```start
#include "raylib.h"
#include "raymath.h"

int main() {
    InitWindow(640, 360, "Schlaeger");
    SetTargetFPS(60);
    Rectangle s = {270, 310, 100, 18};
    while (!WindowShouldClose()) {

        BeginDrawing();
        ClearBackground({20, 24, 40, 255});
        DrawRectangleRounded(s, 1, 8, SKYBLUE);
        DrawText(TextFormat("x %i", (int)s.x), 20, 20, 20, GRAY);
        EndDrawing();
    }
    CloseWindow();
}
```
```loesung
#include "raylib.h"
#include "raymath.h"

int main() {
    InitWindow(640, 360, "Schlaeger");
    SetTargetFPS(60);
    Rectangle s = {270, 310, 100, 18};
    while (!WindowShouldClose()) {
        float dt = GetFrameTime();
        if (IsKeyDown(KEY_RIGHT)) s.x += 400 * dt;
        if (IsKeyDown(KEY_LEFT)) s.x -= 400 * dt;
        s.x = Clamp(s.x, 0, 640 - s.width);
        BeginDrawing();
        ClearBackground({20, 24, 40, 255});
        DrawRectangleRounded(s, 1, 8, SKYBLUE);
        DrawText(TextFormat("x %i", (int)s.x), 20, 20, 20, GRAY);
        EndDrawing();
    }
    CloseWindow();
}
```
* `s.x = Clamp(s.x, 0, 640 - s.width);`
% taste LEFT,RIGHT
% szene RIGHT:1-200 frames:200
% text /x 540$/ | Rechts ist am Rand Schluss
% szene LEFT:1-200 frames:200
% text /x 0$/ | Links auch
## Zusammenstöße
raylib prüft Berührungen für dich: `CheckCollisionRecs` für zwei Rechtecke, `CheckCollisionCircleRec` für Kreis und Rechteck, `CheckCollisionCircles` für zwei Kreise.
```demo
#include "raylib.h"

int main() {
    InitWindow(640, 360, "Treffer");
    SetTargetFPS(60);
    Rectangle wand = {300, 100, 60, 160};
    Vector2 ball = {40, 180};
    float vx = 240;
    while (!WindowShouldClose()) {
        ball.x += vx * GetFrameTime();
        bool treffer = CheckCollisionCircleRec(ball, 20, wand);  //» Berühren sie sich?
        if ((treffer && vx > 0) || ball.x < 20) vx = -vx;  //» Nur umdrehen, wenn er darauf zufliegt
        BeginDrawing();
        ClearBackground({38, 30, 50, 255});
        DrawRectangleRec(wand, treffer ? RED : PURPLE);
        DrawCircleV(ball, 20, GOLD);
        EndDrawing();
    }
    CloseWindow();
}
```
?? Wozu dient `vx > 0` in der Bedingung?
+ Sonst dreht der Ball in der Wand hin und her
- Damit er schneller wird
- Das ist überflüssig
= Er steckt noch ein Bild lang in der Wand und würde sofort wieder umdrehen.
!! Sammle die Münze ein: Berührt die Figur sie, steigt `punkte` und die Münze springt an eine neue zufällige Stelle. `GetRandomValue(a, b)` würfelt.
```start
#include "raylib.h"

int main() {
    InitWindow(640, 360, "Sammeln");
    SetTargetFPS(60);
    Rectangle figur = {100, 160, 36, 36};
    Vector2 muenze = {300, 178};
    int punkte = 0;
    while (!WindowShouldClose()) {
        float s = 300 * GetFrameTime();
        if (IsKeyDown(KEY_RIGHT)) figur.x += s;
        if (IsKeyDown(KEY_LEFT)) figur.x -= s;
        if (IsKeyDown(KEY_DOWN)) figur.y += s;
        if (IsKeyDown(KEY_UP)) figur.y -= s;

        BeginDrawing();
        ClearBackground(DARKGREEN);
        DrawCircleV(muenze, 14, GOLD);
        DrawRectangleRounded(figur, 0.4f, 8, RAYWHITE);
        DrawText(TextFormat("Punkte %i", punkte), 20, 20, 30, WHITE);
        EndDrawing();
    }
    CloseWindow();
}
```
```loesung
#include "raylib.h"

int main() {
    InitWindow(640, 360, "Sammeln");
    SetTargetFPS(60);
    Rectangle figur = {100, 160, 36, 36};
    Vector2 muenze = {300, 178};
    int punkte = 0;
    while (!WindowShouldClose()) {
        float s = 300 * GetFrameTime();
        if (IsKeyDown(KEY_RIGHT)) figur.x += s;
        if (IsKeyDown(KEY_LEFT)) figur.x -= s;
        if (IsKeyDown(KEY_DOWN)) figur.y += s;
        if (IsKeyDown(KEY_UP)) figur.y -= s;
        if (CheckCollisionCircleRec(muenze, 14, figur)) {
            punkte++;
            muenze = {(float)GetRandomValue(20, 620), (float)GetRandomValue(20, 340)};
        }
        BeginDrawing();
        ClearBackground(DARKGREEN);
        DrawCircleV(muenze, 14, GOLD);
        DrawRectangleRounded(figur, 0.4f, 8, RAYWHITE);
        DrawText(TextFormat("Punkte %i", punkte), 20, 20, 30, WHITE);
        EndDrawing();
    }
    CloseWindow();
}
```
* `if (CheckCollisionCircleRec(muenze, 14, figur)) { ... }`
% szene frames:40
% text /Punkte 0$/ | Ohne Berührung bleibt es bei 0
% szene RIGHT:2-50 frames:60
% text /Punkte [1-9]/ | Einsammeln zählt
## Tausend Teilchen
Hier zeigt C++ seine Stärke: Ein `vector<struct>` mit tausend Teilchen ist kein Problem. Aufräumen geht am schnellsten mit `erase_if`: Es löscht alles, wofür die Frage `true` ergibt.
```demo
#include "raylib.h"
#include <cmath>
#include <vector>
using namespace std;

struct Funke {
    Vector2 ort, tempo;
    float zeit;
};

int main() {
    InitWindow(640, 360, "Feuerwerk");
    SetTargetFPS(60);
    vector<Funke> funken;
    float pause = 0;
    while (!WindowShouldClose()) {
        float dt = GetFrameTime();
        pause -= dt;
        if (pause < 0) {
            pause = 0.7f;
            Vector2 m = {(float)GetRandomValue(120, 520), (float)GetRandomValue(60, 180)};
            for (int i = 0; i < 180; i++) {
                float w = GetRandomValue(0, 628) / 100.0f, v = GetRandomValue(20, 200);
                funken.push_back({m, {cosf(w) * v, sinf(w) * v}, 1.6f});  //» Rundherum in alle Richtungen
            }
        }
        for (Funke& f : funken) {  //» Mit &, sonst bewegst du nur Kopien
            f.tempo.y += 80 * dt;
            f.ort.x += f.tempo.x * dt;
            f.ort.y += f.tempo.y * dt;
            f.zeit -= dt;
        }
        erase_if(funken, [](const Funke& f) { return f.zeit < 0; });  //» Ausgebrannte löschen
        BeginDrawing();
        ClearBackground({8, 8, 22, 255});
        for (const Funke& f : funken) DrawCircleV(f.ort, 2.5f, Fade(GOLD, f.zeit / 1.6f));  //» Verblasst mit der Zeit
        EndDrawing();
    }
    CloseWindow();
}
```
?? Warum `for (Funke& f : funken)` mit `&`?
+ Damit die echten Funken bewegt werden
- Damit die Schleife rückwärts läuft
- Damit sie bunt werden
= Ohne & arbeitest du mit Kopien.
!! Lass es schneien: In jedem Bild entstehen 2 Flocken oben an zufälliger Stelle, jede fällt mit eigenem Tempo (40 bis 140) und schwankt leicht. Unten verschwinden sie. Schreib die Anzahl hin.
```start
#include "raylib.h"
#include <cmath>
#include <vector>
using namespace std;

struct Flocke {
    float x, y, tempo;
};

int main() {
    InitWindow(640, 360, "Schnee");
    SetTargetFPS(60);
    vector<Flocke> flocken;
    while (!WindowShouldClose()) {

        BeginDrawing();
        ClearBackground({40, 60, 90, 255});

        DrawText(TextFormat("Flocken %i", (int)flocken.size()), 20, 20, 20, WHITE);
        EndDrawing();
    }
    CloseWindow();
}
```
```loesung
#include "raylib.h"
#include <cmath>
#include <vector>
using namespace std;

struct Flocke {
    float x, y, tempo;
};

int main() {
    InitWindow(640, 360, "Schnee");
    SetTargetFPS(60);
    vector<Flocke> flocken;
    while (!WindowShouldClose()) {
        float dt = GetFrameTime();
        for (int i = 0; i < 2; i++) {
            flocken.push_back({(float)GetRandomValue(0, 640), -5, (float)GetRandomValue(40, 140)});
        }
        for (Flocke& f : flocken) {
            f.y += f.tempo * dt;
            f.x += sinf(f.y * 0.03f + f.tempo) * 0.6f;
        }
        erase_if(flocken, [](const Flocke& f) { return f.y > 365; });
        BeginDrawing();
        ClearBackground({40, 60, 90, 255});
        for (const Flocke& f : flocken) DrawCircle(f.x, f.y, 1 + f.tempo / 45, WHITE);
        DrawText(TextFormat("Flocken %i", (int)flocken.size()), 20, 20, 20, WHITE);
        EndDrawing();
    }
    CloseWindow();
}
```
* `erase_if(flocken, [](const Flocke& f) { return f.y > 365; });`
% form kreis>=100 | Es schneit
% szene frames:60
% text /Flocken 1[12]\d$/ | Zwei neue Flocken pro Bild
% szene frames:1500
% text /Flocken [3-6]\d\d$/ | Unten verschwinden sie wieder
% bild frames:400
### Pong
!! Der Klassiker von 1972. Du links, der Computer rechts. Alles, was du brauchst, hast du schon gelernt.
~ Schläger links mit W/S oder den Pfeiltasten hoch und runter, bleibt im Fenster
~ Der Ball prallt oben und unten ab und an beiden Schlägern
~ Trifft er den Schläger außen, fliegt er schräger zurück
~ Der rechte Schläger folgt dem Ball, aber nicht zu schnell, sonst ist er unschlagbar
~ Geht der Ball links oder rechts raus, bekommt der andere einen Punkt. Oben steht der Stand, etwa `0 : 1`
```start
#include "raylib.h"
#include "raymath.h"

int main() {
    InitWindow(800, 450, "Pong");
    SetTargetFPS(60);
    Rectangle ich = {30, 180, 16, 90}, er = {754, 180, 16, 90};
    Vector2 ball = {400, 225}, tempo = {-300, 120};
    int punkteIch = 0, punkteEr = 0;
    while (!WindowShouldClose()) {
        float dt = GetFrameTime();

        BeginDrawing();
        ClearBackground({14, 32, 38, 255});
        EndDrawing();
    }
    CloseWindow();
}
```
```loesung
#include "raylib.h"
#include "raymath.h"
#include <cmath>

int main() {
    InitWindow(800, 450, "Pong");
    SetTargetFPS(60);
    Rectangle ich = {30, 180, 16, 90}, er = {754, 180, 16, 90};
    Vector2 ball = {400, 225}, tempo = {-300, 120};
    int punkteIch = 0, punkteEr = 0;
    while (!WindowShouldClose()) {
        float dt = GetFrameTime();
        if (IsKeyDown(KEY_UP) || IsKeyDown(KEY_W)) ich.y -= 380 * dt;
        if (IsKeyDown(KEY_DOWN) || IsKeyDown(KEY_S)) ich.y += 380 * dt;
        ich.y = Clamp(ich.y, 0, 450 - ich.height);

        float ziel = ball.y - er.height / 2;
        er.y += Clamp(ziel - er.y, -230 * dt, 230 * dt);
        er.y = Clamp(er.y, 0, 450 - er.height);

        ball.x += tempo.x * dt;
        ball.y += tempo.y * dt;
        if (ball.y < 10) tempo.y = fabsf(tempo.y);
        if (ball.y > 440) tempo.y = -fabsf(tempo.y);
        if (tempo.x < 0 && CheckCollisionCircleRec(ball, 10, ich)) {
            tempo.x = -tempo.x * 1.05f;
            tempo.y = (ball.y - (ich.y + 45)) * 7;
        }
        if (tempo.x > 0 && CheckCollisionCircleRec(ball, 10, er)) {
            tempo.x = -tempo.x * 1.05f;
            tempo.y = (ball.y - (er.y + 45)) * 7;
        }
        if (ball.x < -20 || ball.x > 820) {
            if (ball.x < 0) punkteEr++; else punkteIch++;
            tempo = {ball.x < 0 ? 300.0f : -300.0f, (float)GetRandomValue(-150, 150)};
            ball = {400, 225};
        }

        BeginDrawing();
        ClearBackground({14, 32, 38, 255});
        for (int y = 8; y < 450; y += 32) DrawRectangle(397, y, 6, 18, {40, 78, 86, 255});
        const char* stand = TextFormat("%i : %i", punkteIch, punkteEr);
        DrawText(stand, 400 - MeasureText(stand, 60) / 2, 24, 60, {90, 150, 150, 255});
        DrawRectangleRec(ich, {120, 230, 190, 255});
        DrawRectangleRec(er, {255, 130, 110, 255});
        DrawCircleV(ball, 10, RAYWHITE);
        EndDrawing();
    }
    CloseWindow();
}
```
* Prüfe beim Schläger auch die Flugrichtung, sonst klebt der Ball fest: `if (tempo.x < 0 && CheckCollisionCircleRec(...))`
* Schräg zurück: `tempo.y = (ball.y - Schlägermitte) * 7`
* Langsam folgen: `er.y += Clamp(ziel - er.y, -230 * dt, 230 * dt);`
% text /0 : 0/ | Der Stand beginnt bei 0 : 0
% bewegt | Der Ball fliegt
% taste UP,DOWN
% szene DOWN:1-400 frames:400
% text /[0-9] : [1-9]/ | Verpasst du den Ball, bekommt der Computer einen Punkt
% bild frames:40
### Mauerbrecher | gross
!! Ein komplettes Spiel mit Start, Leben, Punkten und Ende. Der Ball zerlegt eine Mauer, dein Schläger hält ihn im Spiel.
~ `struct Stein` mit Rechteck, Farbe und ob er noch steht. Mindestens 40 Steine in bunten Reihen
~ Zustände: Start (Leertaste schießt los), Spiel, Gewonnen, Verloren
~ Der Ball prallt an Wänden, Steinen und Schläger ab. Steine geben 10 Punkte und zerbröseln in Teilchen
~ 3 Leben. Fällt der Ball, geht es am Schläger weiter
~ Oben stehen `Punkte 0` und `Leben 3`
~ Zeichne es schön: Farbverlauf, runde Steine, ein Schweif hinter dem Ball
```start
#include "raylib.h"
#include "raymath.h"
#include <vector>
using namespace std;

struct Stein {
    Rectangle r;
    Color farbe;
    bool da = true;
};

int main() {
    InitWindow(800, 500, "Mauerbrecher");
    SetTargetFPS(60);
    vector<Stein> steine;
    Rectangle schlaeger = {340, 460, 120, 16};
    Vector2 ball = {400, 448}, tempo = {0, 0};
    int punkte = 0, leben = 3;
    while (!WindowShouldClose()) {
        float dt = GetFrameTime();

        BeginDrawing();
        ClearBackground({24, 20, 40, 255});
        DrawText(TextFormat("Punkte %i", punkte), 20, 14, 26, RAYWHITE);
        EndDrawing();
    }
    CloseWindow();
}
```
```loesung
#include "raylib.h"
#include "raymath.h"
#include <cmath>
#include <vector>
using namespace std;

enum Zustand { START, SPIEL, GEWONNEN, VERLOREN };

struct Stein {
    Rectangle r;
    Color farbe;
    bool da = true;
};

struct Brocken {
    Vector2 ort, tempo;
    float zeit;
    Color farbe;
};

vector<Stein> baueMauer() {
    vector<Stein> s;
    Color farben[] = {{236, 78, 84, 255}, {244, 140, 66, 255}, {250, 200, 80, 255}, {92, 190, 130, 255}, {70, 150, 210, 255}};
    for (int y = 0; y < 5; y++) {
        for (int x = 0; x < 10; x++) {
            s.push_back({{25.0f + x * 75, 64.0f + y * 32, 70, 26}, farben[y]});
        }
    }
    return s;
}

int main() {
    InitWindow(800, 500, "Mauerbrecher");
    SetTargetFPS(60);
    vector<Stein> steine = baueMauer();
    vector<Brocken> brocken;
    vector<Vector2> schweif;
    Rectangle schlaeger = {340, 460, 120, 16};
    Vector2 ball = {400, 448}, tempo = {0, 0};
    int punkte = 0, leben = 3;
    Zustand zustand = START;

    while (!WindowShouldClose()) {
        float dt = GetFrameTime();
        if (IsKeyDown(KEY_LEFT)) schlaeger.x -= 560 * dt;
        if (IsKeyDown(KEY_RIGHT)) schlaeger.x += 560 * dt;
        schlaeger.x = Clamp(schlaeger.x, 0, 800 - schlaeger.width);

        if (zustand != SPIEL) {
            ball = {schlaeger.x + schlaeger.width / 2, 448};
            if (IsKeyPressed(KEY_SPACE)) {
                if (zustand != START) {
                    steine = baueMauer();
                    punkte = 0;
                    leben = 3;
                }
                tempo = {120, -360};
                zustand = SPIEL;
            }
        } else {
            ball.x += tempo.x * dt;
            ball.y += tempo.y * dt;
            if (ball.x < 9) tempo.x = fabsf(tempo.x);
            if (ball.x > 791) tempo.x = -fabsf(tempo.x);
            if (ball.y < 9) tempo.y = fabsf(tempo.y);

            if (tempo.y > 0 && CheckCollisionCircleRec(ball, 9, schlaeger)) {
                float schraeg = (ball.x - (schlaeger.x + schlaeger.width / 2)) / (schlaeger.width / 2);
                float schnell = fminf(Vector2Length(tempo) * 1.02f, 620);
                tempo = Vector2Scale(Vector2Normalize({schraeg * 1.1f, -1}), schnell);
            }
            int uebrig = 0;
            bool getroffen = false;
            for (Stein& s : steine) {
                if (!s.da) continue;
                if (!getroffen && CheckCollisionCircleRec(ball, 9, s.r)) {
                    getroffen = true;
                    s.da = false;
                    punkte += 10;
                    // von der Seite oder von oben und unten?
                    bool seite = ball.x < s.r.x || ball.x > s.r.x + s.r.width;
                    if (seite) tempo.x = -tempo.x; else tempo.y = -tempo.y;
                    for (int i = 0; i < 14; i++) {
                        brocken.push_back({{s.r.x + GetRandomValue(0, 70), s.r.y + GetRandomValue(0, 26)},
                                           {(float)GetRandomValue(-120, 120), (float)GetRandomValue(-140, 60)}, 0.8f, s.farbe});
                    }
                } else {
                    uebrig++;
                }
            }
            if (uebrig == 0) zustand = GEWONNEN;
            if (ball.y > 520) {
                leben--;
                zustand = leben > 0 ? START : VERLOREN;
            }
        }

        schweif.push_back(ball);
        if (schweif.size() > 14) schweif.erase(schweif.begin());
        for (Brocken& b : brocken) {
            b.tempo.y += 500 * dt;
            b.ort = Vector2Add(b.ort, Vector2Scale(b.tempo, dt));
            b.zeit -= dt;
        }
        erase_if(brocken, [](const Brocken& b) { return b.zeit <= 0; });

        BeginDrawing();
        ClearBackground(BLACK);
        DrawRectangleGradientV(0, 0, 800, 500, {30, 24, 52, 255}, {74, 40, 70, 255});
        for (const Stein& s : steine) {
            if (!s.da) continue;
            DrawRectangleRounded(s.r, 0.3f, 6, s.farbe);
            DrawRectangleRounded({s.r.x + 4, s.r.y + 3, s.r.width - 8, 5}, 1, 4, Fade(WHITE, 0.35f));
        }
        for (const Brocken& b : brocken) DrawRectangleV(b.ort, {6, 6}, Fade(b.farbe, b.zeit / 0.8f));
        for (size_t i = 0; i < schweif.size(); i++) DrawCircleV(schweif[i], 9.0f * i / schweif.size(), Fade(GOLD, 0.35f * i / schweif.size()));
        DrawCircleV(ball, 9, RAYWHITE);
        DrawRectangleRounded(schlaeger, 1, 8, {250, 200, 80, 255});
        DrawText(TextFormat("Punkte %i", punkte), 20, 14, 26, RAYWHITE);
        const char* l = TextFormat("Leben %i", leben);
        DrawText(l, 780 - MeasureText(l, 26), 14, 26, RAYWHITE);
        const char* text = zustand == START ? "Leertaste" : zustand == GEWONNEN ? "Gewonnen!" : zustand == VERLOREN ? "Verloren" : "";
        DrawText(text, 400 - MeasureText(text, 60) / 2, 300, 60, RAYWHITE);
        EndDrawing();
    }
    CloseWindow();
}
```
* Baue zuerst Pong mit einem Schläger unten nach. Dann kommen die Steine dazu.
* Seite oder oben: Liegt `ball.x` links oder rechts vom Stein, dreht `tempo.x`, sonst `tempo.y`.
* Ein `enum` macht Zustände lesbar: `enum Zustand { START, SPIEL, GEWONNEN, VERLOREN };`
% form rechteck>=41 | Mindestens 40 Steine und ein Schläger
% text /Punkte 0/ | Oben stehen die Punkte
% text /Leben 3/ | Oben stehen die Leben
% taste LEFT,RIGHT
% szene SPACE:5-8 frames:120
% text /Punkte [1-9]0/ | Nach der Leertaste fliegt der Ball und trifft Steine
% szene SPACE:5-8 LEFT:5-600 frames:900
% text /Leben 2/ | Fällt der Ball, kostet das ein Leben
% bild SPACE:5-8 RIGHT:20-34 frames:150
