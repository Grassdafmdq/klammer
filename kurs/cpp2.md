# Funktionen
Gib Code einen Namen und benutze ihn, so oft du willst.
## Eigene Funktionen
Vor dem Namen steht der Typ, den die Funktion **zurückgibt**. `void` heißt: nichts. In den Klammern stehen die Parameter, jeder mit Typ. Die Funktion muss **über** der Stelle stehen, an der du sie benutzt.
```demo
#include <iostream>
#include <string>
using namespace std;

int quadrat(int x) {  //» Bekommt ein int, gibt ein int zurück
    return x * x;
}

void gruss(string name) {  //» void: gibt nichts zurück
    cout << "Hallo " << name << "\n";
}

int main() {
    gruss("Mina");
    cout << quadrat(7) << "\n";
    cout << quadrat(3) + quadrat(4) << "\n";  //» Mit dem Ergebnis weiterrechnen
}
```
?? Was bedeutet `void`?
+ Die Funktion gibt keinen Wert zurück
- Die Funktion ist leer
- Die Funktion ist geheim
= Sie tut etwas, liefert aber kein Ergebnis.
!! Schreibe `groesser(a, b)`, die von zwei ganzen Zahlen die größere zurückgibt, und `istGerade(n)`, die ein `bool` zurückgibt.
```start
#include <iostream>
using namespace std;


int main() {
    cout << groesser(4, 9) << "\n";
    cout << boolalpha << istGerade(7) << "\n";
}
```
```loesung
#include <iostream>
using namespace std;

int groesser(int a, int b) {
    if (a > b) {
        return a;
    }
    return b;
}

bool istGerade(int n) {
    return n % 2 == 0;
}

int main() {
    cout << groesser(4, 9) << "\n";
    cout << boolalpha << istGerade(7) << "\n";
}
```
* `int groesser(int a, int b) { ... }`
* Ein Vergleich ist schon ein `bool`: `return n % 2 == 0;`
% test groesser(-3, -8) == -3 | `groesser(-3, -8)` ist -3
% test istGerade(10) && !istGerade(-1) | `istGerade` stimmt auch für 10 und -1
## Überladen und Standardwerte
Zwei Funktionen dürfen gleich heißen, wenn ihre Parameter verschieden sind. Der Compiler wählt die passende, das heißt **Überladen**. Mit `=` gibst du einem Parameter einen Standardwert, dann darf man ihn weglassen.
```demo
#include <iostream>
#include <string>
using namespace std;

void zeig(int x) { cout << "Zahl " << x << "\n"; }
void zeig(string s) { cout << "Text " << s << "\n"; }  //» Gleicher Name, anderer Typ

void linie(int laenge = 10, char zeichen = '-') {  //» Zwei Standardwerte
    for (int i = 0; i < laenge; i++) cout << zeichen;
    cout << "\n";
}

int main() {
    zeig(5);
    zeig("Hallo");
    linie();
    linie(5);
    linie(20, '=');
}
```
?? Woran erkennt der Compiler, welche überladene Funktion gemeint ist?
+ An Anzahl und Typ der Angaben
- An der Reihenfolge im Code
- Am Rückgabetyp
= Der Rückgabetyp allein reicht nicht.
!! Schreibe `flaeche` dreimal: für ein Quadrat (ein `int`), für ein Rechteck (zwei `int`) und für einen Kreis (ein `double`, Radius mal Radius mal 3.14).
```start
#include <iostream>
using namespace std;


int main() {
    cout << flaeche(5) << "\n";
    cout << flaeche(3, 4) << "\n";
    cout << flaeche(2.0) << "\n";
}
```
```loesung
#include <iostream>
using namespace std;

int flaeche(int a) { return a * a; }
int flaeche(int a, int b) { return a * b; }
double flaeche(double r) { return r * r * 3.14; }

int main() {
    cout << flaeche(5) << "\n";
    cout << flaeche(3, 4) << "\n";
    cout << flaeche(2.0) << "\n";
}
```
* `2.0` ist ein `double`, `5` ein `int`. Daran unterscheidet der Compiler.
% test flaeche(1.0) == 3.14 && flaeche(1) == 1 | Quadrat und Kreis werden unterschieden
## Referenzen
Normalerweise bekommt eine Funktion **Kopien**. Änderst du sie, merkt außen niemand etwas. Mit einem `&` hinter dem Typ bekommt sie das **Original**, einen zweiten Namen für dieselbe Variable.

`const string&` heißt: Original, aber nur zum Lesen. So sparst du das Kopieren großer Dinge.
```demo
#include <iostream>
#include <string>
using namespace std;

void kopie(int x) { x = 99; }  //» Ändert nur die Kopie
void original(int& x) { x = 99; }  //» Ändert die Variable selbst

int laenge(const string& s) { return s.size(); }  //» Ohne Kopie, nur lesen

int main() {
    int a = 1;
    kopie(a);
    cout << a << "\n";
    original(a);
    cout << a << "\n";
    cout << laenge("Klammer") << "\n";
}
```
?? Wann nimmst du `const string&` statt `string`?
+ Wenn die Funktion nur liest und nicht kopieren soll
- Wenn die Funktion den Text ändert
- Nie
= Bei großen Texten oder Listen macht das einen riesigen Unterschied.
!! Schreibe `tausche(a, b)`, die zwei `int` vertauscht, und `heile(leben, menge)`, die `leben` erhöht, aber nie über 100.
```start
#include <iostream>
using namespace std;


int main() {
    int x = 3, y = 8;
    tausche(x, y);
    cout << x << " " << y << "\n";
    int leben = 80;
    heile(leben, 50);
    cout << leben << "\n";
}
```
```loesung
#include <iostream>
using namespace std;

void tausche(int& a, int& b) {
    int merke = a;
    a = b;
    b = merke;
}

void heile(int& leben, int menge) {
    leben += menge;
    if (leben > 100) {
        leben = 100;
    }
}

int main() {
    int x = 3, y = 8;
    tausche(x, y);
    cout << x << " " << y << "\n";
    int leben = 80;
    heile(leben, 50);
    cout << leben << "\n";
}
```
* Zum Tauschen brauchst du eine dritte Variable, die einen Wert kurz festhält.
% test ([]{ int l = 10; heile(l, 5); return l == 15; })() | Kleine Heilung: 10 + 5 = 15
% code /int\s*&/ | Nutze Referenzen
## const und Gültigkeit
`const` macht eine Variable unveränderlich. Der Compiler passt dann auf dich auf. Eine Variable lebt nur in dem Block `{ }`, in dem sie angelegt wurde. `static` in einer Funktion überlebt dagegen zwischen den Aufrufen.
```demo
#include <iostream>
using namespace std;

const int MAX_LEBEN = 3;  //» Kann nie mehr geändert werden

int naechsteNummer() {
    static int n = 0;  //» Wird nur einmal angelegt und bleibt erhalten
    n++;
    return n;
}

int main() {
    if (true) {
        int innen = 5;  //» Lebt nur bis zur schließenden Klammer
        cout << innen << "\n";
    }
    naechsteNummer();
    naechsteNummer();
    cout << naechsteNummer() << " von " << MAX_LEBEN << "\n";
}
```
?? Was passiert bei `const int x = 5; x = 6;`?
+ Der Compiler meldet einen Fehler
- x ist 6
- x ist 5, ohne Meldung
= Genau dafür ist const da: Fehler früh finden.
!! Schreibe `wuerfel()`, einen berechenbaren Zufallsgenerator: Er merkt sich einen `static` Zustand (Start 7), rechnet `zustand = (zustand * 5 + 3) % 16` und gibt `zustand % 6 + 1` zurück. Gib fünf Würfe in einer Zeile aus.
```start
#include <iostream>
using namespace std;

int wuerfel() {

}

int main() {
    for (int i = 0; i < 5; i++) cout << wuerfel() << " ";
    cout << "\n";
}
```
```loesung
#include <iostream>
using namespace std;

int wuerfel() {
    static int zustand = 7;
    zustand = (zustand * 5 + 3) % 16;
    return zustand % 6 + 1;
}

int main() {
    for (int i = 0; i < 5; i++) cout << wuerfel() << " ";
    cout << "\n";
}
```
* `static int zustand = 7;` wird nur beim ersten Aufruf ausgeführt.
% code /static\s+int/ | Nutze `static`
### Zahlenanalyse
!! Lies eine Zahl und untersuche sie von allen Seiten. Jede Frage beantwortet eine eigene Funktion.
~ `quersumme(n)`: 1234 ergibt 10
~ `umgedreht(n)`: 1234 ergibt 4321
~ `istPrim(n)` gibt ein `bool` zurück
~ `ggt(a, b)`: größter gemeinsamer Teiler. Solange `b` nicht 0 ist: neues a ist b, neues b ist a % b
~ Gib alles aus wie im Ziel, `ggt` mit der umgedrehten Zahl
```start
#include <iostream>
using namespace std;

int quersumme(int n) {
    return 0;
}

int main() {
    int n;
    cin >> n;
    cout << "Quersumme: " << quersumme(n) << "\n";
}
```
```loesung
#include <iostream>
using namespace std;

int quersumme(int n) {
    int summe = 0;
    while (n > 0) {
        summe += n % 10;
        n /= 10;
    }
    return summe;
}

int umgedreht(int n) {
    int ergebnis = 0;
    while (n > 0) {
        ergebnis = ergebnis * 10 + n % 10;
        n /= 10;
    }
    return ergebnis;
}

bool istPrim(int n) {
    if (n < 2) return false;
    for (int i = 2; i * i <= n; i++) {
        if (n % i == 0) return false;
    }
    return true;
}

int ggt(int a, int b) {
    while (b != 0) {
        int rest = a % b;
        a = b;
        b = rest;
    }
    return a;
}

int main() {
    int n;
    cin >> n;
    cout << "Quersumme: " << quersumme(n) << "\n";
    cout << "Umgedreht: " << umgedreht(n) << "\n";
    cout << "Prim: " << (istPrim(n) ? "ja" : "nein") << "\n";
    cout << "ggT: " << ggt(n, umgedreht(n)) << "\n";
}
```
* Die letzte Ziffer ist `n % 10`, abschneiden kannst du sie mit `n /= 10`.
% ein 1234
% ein 97
% ein 840
% test ggt(48, 18) == 6 | `ggt(48, 18)` ist 6
% test !istPrim(1) && istPrim(2) | 1 ist nicht prim, 2 schon

# Listen und Texte
Viele Werte auf einmal, sauber geordnet.
## vector
Ein `vector` ist eine Liste, die wachsen kann. In spitzen Klammern steht, was hineinkommt: `vector<int>`. Der erste Platz hat die Nummer **0**. Greifst du daneben, ist das Verhalten in C++ nicht festgelegt. Hier meldet es Klammer als Fehler.
```demo
#include <iostream>
#include <vector>
#include <string>
using namespace std;

int main() {
    vector<string> tiere = {"Hund", "Katze", "Fuchs"};
    cout << tiere[0] << "\n";  //» Erster Platz
    tiere[1] = "Tiger";
    tiere.push_back("Eule");  //» Hinten anfügen
    cout << tiere.size() << " Tiere\n";
    cout << tiere.back() << "\n";  //» Der letzte
    tiere.pop_back();  //» Den letzten entfernen
    for (int i = 0; i < tiere.size(); i++) {
        cout << i << ": " << tiere[i] << "\n";
    }
}
```
?? Eine Liste hat 5 Einträge. Welche Nummer hat der letzte?
- 5
+ 4
- 0
= Gezählt wird ab 0, also 0 bis 4.
!! Lies fünf Zahlen in einen `vector` und gib sie in umgekehrter Reihenfolge aus, durch Leerzeichen getrennt.
```start
#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> zahlen;
}
```
```loesung
#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> zahlen;
    for (int i = 0; i < 5; i++) {
        int z;
        cin >> z;
        zahlen.push_back(z);
    }
    for (int i = 4; i >= 0; i--) {
        cout << zahlen[i] << " ";
    }
    cout << "\n";
}
```
* Rückwärts: `for (int i = 4; i >= 0; i--)`
% ein 1\n2\n3\n4\n5
% ein 10\n-1\n0\n7\n7
## Für jeden Eintrag
Die kurze `for`-Schleife läuft direkt durch alle Einträge: `for (int z : zahlen)`. Mit `auto` errät der Compiler den Typ. Willst du die Einträge **ändern**, brauchst du eine Referenz: `for (int& z : zahlen)`.
```demo
#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> zahlen = {3, 8, 5};
    for (int& z : zahlen) {  //» Mit & änderst du das Original
        z *= 2;
    }
    int summe = 0;
    for (auto z : zahlen) {  //» auto: Der Compiler weiß, dass es int ist
        cout << z << " ";
        summe += z;
    }
    cout << "= " << summe << "\n";
}
```
?? Was passiert ohne `&` in `for (int z : zahlen) z = 0;`?
+ Die Liste bleibt, wie sie ist
- Alle Einträge werden 0
- Es gibt einen Fehler
= Ohne & ist z nur eine Kopie.
!! Schreibe `groesste(liste)`, die den größten Wert zurückgibt, und `verdopple(liste)`, die alle Einträge im Original verdoppelt.
```start
#include <iostream>
#include <vector>
using namespace std;


int main() {
    vector<int> a = {4, 19, 7};
    cout << groesste(a) << "\n";
    verdopple(a);
    for (int x : a) cout << x << " ";
    cout << "\n";
}
```
```loesung
#include <iostream>
#include <vector>
using namespace std;

int groesste(const vector<int>& liste) {
    int max = liste[0];
    for (int x : liste) {
        if (x > max) max = x;
    }
    return max;
}

void verdopple(vector<int>& liste) {
    for (int& x : liste) x *= 2;
}

int main() {
    vector<int> a = {4, 19, 7};
    cout << groesste(a) << "\n";
    verdopple(a);
    for (int x : a) cout << x << " ";
    cout << "\n";
}
```
* `groesste` bekommt `const vector<int>&`, `verdopple` bekommt `vector<int>&`.
* Fang mit `liste[0]` an, nicht mit 0, sonst klappt es bei negativen Zahlen nicht.
% test groesste({-5, -2, -9}) == -2 | Auch bei negativen Zahlen
## Texte zerlegen
Ein `string` verhält sich wie eine Liste von Zeichen. Du kannst durchlaufen, einzelne Zeichen ändern und Stücke herausschneiden.

| Befehl | Wirkung |
|---|---|
| `s.size()` | Länge |
| `s.substr(2, 3)` | ab Platz 2 drei Zeichen |
| `s.find("x")` | Platz des ersten x, sonst `string::npos` |
| `toupper(c)` | Großbuchstabe |
| `stoi(s)` `to_string(n)` | Text zu Zahl, Zahl zu Text |
```demo
#include <iostream>
#include <string>
#include <cctype>  //» toupper, isdigit, isalpha
using namespace std;

int main() {
    string s = "Klammer";
    cout << s.substr(0, 4) << "\n";
    s[0] = 'J';  //» Einzelnes Zeichen ändern
    for (char& c : s) c = toupper(c);
    cout << s << "\n";
    if (s.find("MM") != string::npos) cout << "MM gefunden\n";
    cout << stoi("40") + 2 << to_string(5) + "!" << "\n";
    cout << char('A' + 2) << "\n";  //» Zeichen sind Zahlen, damit kann man rechnen
}
```
?? Was ist `'A' + 1`, wenn man es als `char` ausgibt?
+ B
- A1
- 2
= Buchstaben liegen als Zahlen hintereinander.
!! Die Cäsar-Verschlüsselung verschiebt jeden Kleinbuchstaben um `n` Plätze, nach `z` geht es bei `a` weiter. Lies ein Wort und eine Zahl und gib das Ergebnis aus.
```start
#include <iostream>
#include <string>
using namespace std;

int main() {
    string wort;
    int n;
    cin >> wort >> n;
}
```
```loesung
#include <iostream>
#include <string>
using namespace std;

int main() {
    string wort;
    int n;
    cin >> wort >> n;
    for (char& c : wort) {
        c = 'a' + (c - 'a' + n) % 26;
    }
    cout << wort << "\n";
}
```
* `c - 'a'` ist die Nummer des Buchstabens von 0 bis 25. Verschieben, `% 26`, wieder `'a'` dazu.
% ein hallo\n3
% ein xyz\n5
% ein kdoor\n23
## struct
Ein `struct` fasst Zusammengehöriges zu einem eigenen Typ zusammen. Danach kannst du `Spieler` benutzen wie `int`, auch in einem `vector`. Hinter der letzten Klammer steht ein **Semikolon**.
```demo
#include <iostream>
#include <string>
#include <vector>
using namespace std;

struct Spieler {
    string name;
    int punkte = 0;  //» Startwert, falls nichts angegeben wird
};  //» Dieses Semikolon vergisst jeder mal

int main() {
    Spieler a = {"Mina", 120};
    Spieler b;
    b.name = "Leo";  //» Zugriff mit Punkt
    vector<Spieler> team = {a, b, {"Ada", 90}};
    team[1].punkte += 30;
    for (const Spieler& s : team) {
        cout << s.name << ": " << s.punkte << "\n";
    }
}
```
?? Wozu dient ein `struct`?
+ Mehrere Werte zu einem eigenen Typ zusammenfassen
- Schleifen schneller machen
- Text ausgeben
= Alles über einen Spieler steckt dann in einer Variable.
!! Baue `Punkt` mit `double x, y` und die Funktion `abstand(a, b)`. Formel: Wurzel aus `dx*dx + dy*dy`, mit `sqrt` aus `<cmath>`.
```start
#include <iostream>
#include <cmath>
using namespace std;


int main() {
    Punkt a = {0, 0};
    Punkt b = {3, 4};
    cout << abstand(a, b) << "\n";
}
```
```loesung
#include <iostream>
#include <cmath>
using namespace std;

struct Punkt {
    double x, y;
};

double abstand(Punkt a, Punkt b) {
    double dx = a.x - b.x;
    double dy = a.y - b.y;
    return sqrt(dx * dx + dy * dy);
}

int main() {
    Punkt a = {0, 0};
    Punkt b = {3, 4};
    cout << abstand(a, b) << "\n";
}
```
* Erst `struct Punkt { double x, y; };`, dann die Funktion darunter.
% test abstand({1, 1}, {1, 1}) == 0 | Gleiche Punkte haben Abstand 0
% test abstand({0, 0}, {-6, 8}) == 10 | Auch mit negativen Zahlen
## map
Eine `map` ordnet jedem **Schlüssel** einen **Wert** zu, sortiert nach Schlüssel. Sprichst du einen Schlüssel an, den es nicht gibt, wird er mit 0 oder leerem Text angelegt. Das ist perfekt zum Zählen.
```demo
#include <iostream>
#include <map>
#include <string>
using namespace std;

int main() {
    map<string, int> alter = {{"Mina", 13}, {"Leo", 15}};
    alter["Ada"] = 12;  //» Neuer Eintrag
    cout << alter["Leo"] << "\n";
    if (alter.count("Tom") == 0) cout << "Tom kenne ich nicht\n";  //» Fragen, ohne anzulegen
    for (auto& [name, a] : alter) {  //» Schlüssel und Wert auf einmal
        cout << name << " " << a << "\n";
    }

    map<char, int> anzahl;
    for (char c : string("banane")) anzahl[c]++;  //» Zählt ab 0 hoch
    cout << anzahl['a'] << "\n";
}
```
?? In welcher Reihenfolge läuft man durch eine `map`?
+ Sortiert nach Schlüssel
- Wie eingefügt
- Zufällig
= Wer es schneller, aber unsortiert will, nimmt unordered_map.
!! Lies Wörter, bis `ende` kommt. Gib dann jedes Wort mit seiner Anzahl aus, alphabetisch: `apfel 2`.
```start
#include <iostream>
#include <map>
#include <string>
using namespace std;

int main() {
    map<string, int> anzahl;
    string wort;
}
```
```loesung
#include <iostream>
#include <map>
#include <string>
using namespace std;

int main() {
    map<string, int> anzahl;
    string wort;
    while (cin >> wort && wort != "ende") {
        anzahl[wort]++;
    }
    for (auto& [w, n] : anzahl) {
        cout << w << " " << n << "\n";
    }
}
```
* `while (cin >> wort && wort != "ende")` liest und prüft in einem Schritt.
% ein birne\napfel\nbirne\nende
% ein a\nb\na\na\nende
## Sortieren mit eigener Regel
`sort` aus `<algorithm>` sortiert von `begin()` bis `end()`. Wonach, sagst du mit einem **Lambda**, einer kleinen Funktion ohne Namen: `[](int a, int b) { return a > b; }`. Sie antwortet: Soll a vor b stehen?
```demo
#include <iostream>
#include <vector>
#include <algorithm>  //» sort, max_element, count, reverse
#include <string>
using namespace std;

int main() {
    vector<int> z = {5, 2, 9, 1};
    sort(z.begin(), z.end());  //» Aufsteigend
    for (int x : z) cout << x << " ";
    sort(z.begin(), z.end(), [](int a, int b) { return a > b; });  //» Größere zuerst
    for (int x : z) cout << x << " ";
    cout << "\n";

    vector<string> w = {"Kirsche", "Ei", "Apfel"};
    sort(w.begin(), w.end(), [](const string& a, const string& b) { return a.size() < b.size(); });  //» Nach Länge
    for (auto& s : w) cout << s << " ";
    cout << "\n";
}
```
?? Was beantwortet das Lambda bei `sort`?
+ Ob a vor b stehen soll
- Ob a gleich b ist
- Wie groß a ist
= Mehr braucht sort nicht zu wissen.
!! Sortiere die Spieler nach Punkten, die meisten zuerst. Bei Gleichstand nach Name von A bis Z. Gib `Name Punkte` aus.
```start
#include <iostream>
#include <vector>
#include <algorithm>
#include <string>
using namespace std;

struct Spieler {
    string name;
    int punkte;
};

int main() {
    vector<Spieler> team = {{"Mina", 80}, {"Zoe", 120}, {"Ada", 80}, {"Leo", 45}};
}
```
```loesung
#include <iostream>
#include <vector>
#include <algorithm>
#include <string>
using namespace std;

struct Spieler {
    string name;
    int punkte;
};

int main() {
    vector<Spieler> team = {{"Mina", 80}, {"Zoe", 120}, {"Ada", 80}, {"Leo", 45}};
    sort(team.begin(), team.end(), [](const Spieler& a, const Spieler& b) {
        if (a.punkte != b.punkte) return a.punkte > b.punkte;
        return a.name < b.name;
    });
    for (auto& s : team) {
        cout << s.name << " " << s.punkte << "\n";
    }
}
```
* Im Lambda: Sind die Punkte verschieden, entscheiden die Punkte. Sonst `a.name < b.name`.
% code /sort\s*\(/ | Nutze `sort`
### Bestenliste
!! Ein Programm für den Spielabend, gesteuert mit Befehlen, bis `ende` kommt.
~ `punkt Mina 30` zählt Punkte dazu und meldet `Mina: 30`
~ `liste` zeigt die Rangliste, beste zuerst, bei Gleichstand nach Name
~ `weg Leo` entfernt jemanden: `Leo ist raus`. Gibt es ihn nicht: `Wer ist Leo?`
~ `schnitt` zeigt den Durchschnitt mit einer Nachkommastelle, ohne Spieler `0.0`
```start
#include <iostream>
#include <map>
#include <vector>
#include <string>
#include <algorithm>
#include <iomanip>
using namespace std;

int main() {
    map<string, int> punkte;
    string befehl;
    while (cin >> befehl && befehl != "ende") {

    }
}
```
```loesung
#include <iostream>
#include <map>
#include <vector>
#include <string>
#include <algorithm>
#include <iomanip>
using namespace std;

int main() {
    map<string, int> punkte;
    string befehl;
    while (cin >> befehl && befehl != "ende") {
        if (befehl == "punkt") {
            string name;
            int n;
            cin >> name >> n;
            punkte[name] += n;
            cout << name << ": " << punkte[name] << "\n";
        } else if (befehl == "liste") {
            vector<pair<string, int>> l(punkte.begin(), punkte.end());
            sort(l.begin(), l.end(), [](auto& a, auto& b) {
                if (a.second != b.second) return a.second > b.second;
                return a.first < b.first;
            });
            for (int i = 0; i < l.size(); i++) {
                cout << i + 1 << ". " << l[i].first << " " << l[i].second << "\n";
            }
        } else if (befehl == "weg") {
            string name;
            cin >> name;
            if (punkte.erase(name)) {
                cout << name << " ist raus\n";
            } else {
                cout << "Wer ist " << name << "?\n";
            }
        } else if (befehl == "schnitt") {
            double summe = 0;
            for (auto& [name, n] : punkte) summe += n;
            cout << fixed << setprecision(1) << (punkte.empty() ? 0 : summe / punkte.size()) << "\n";
        }
    }
}
```
* Eine `map` lässt sich nicht nach Werten sortieren. Kopiere sie in einen `vector<pair<string, int>>`. Ein Paar hat `first` und `second`.
* `punkte.erase(name)` gibt 1 zurück, wenn etwas gelöscht wurde, sonst 0.
% ein punkt Mina 30\npunkt Leo 50\npunkt Mina 40\nliste\nende
% ein schnitt\npunkt A 3\npunkt B 4\nschnitt\nweg A\nweg C\nliste\nende

# Webseiten aus C++ | art html
C++ kann alles erzeugen, was aus Text besteht. Auch Webseiten.
## HTML schreiben
Eine Webseite ist Text in der Sprache **HTML**. Sie besteht aus Tags: `<h1>` ist eine große Überschrift, `<p>` ein Absatz, `</p>` beendet ihn. Gibt dein Programm HTML aus, zeigt Klammer es als Seite.

Für langen Text mit Anführungszeichen gibt es den **rohen String**: `R"( ... )"`. Darin zählt alles genau so, wie es da steht.
```demo
#include <iostream>
using namespace std;

int main() {
    cout << "<h1>Hallo aus C++</h1>\n";  //» Große Überschrift
    cout << "<p>Diese Seite hat ein <b>Programm</b> geschrieben.</p>\n";  //» b macht fett
    cout << R"(
<p style="color: crimson">Und dieser Text ist rot.</p>
)";  //» Roher String, Anführungszeichen sind kein Problem
}
```
?? Was macht `</p>`?
+ Es beendet den Absatz
- Es beginnt einen neuen Absatz
- Es macht den Text klein
= Der Schrägstrich steht für das Ende.
!! Gib eine Seite aus mit der Überschrift `Mein Tier` und einer Liste (`<ul>`) mit drei Einträgen (`<li>`).
```start
#include <iostream>
using namespace std;

int main() {
    cout << "<h1>...</h1>\n";
}
```
```loesung
#include <iostream>
using namespace std;

int main() {
    cout << "<h1>Mein Tier</h1>\n";
    cout << "<ul>\n";
    cout << "<li>Heißt Rex</li>\n";
    cout << "<li>Mag Käse</li>\n";
    cout << "<li>Schläft viel</li>\n";
    cout << "</ul>\n";
}
```
* `<ul>` umschließt die Liste, jeder Eintrag steht in `<li>...</li>`.
% egal
% js $('h1')?.textContent.trim() === 'Mein Tier' | Die Überschrift ist `Mein Tier`
% anzahl ul li >=3 | Drei Einträge in der Liste
## Seiten aus Daten bauen
Der Witz am Erzeugen: Eine Schleife schreibt hundert Zeilen HTML. Bau dir kleine Funktionen, die ein Stück HTML als `string` zurückgeben. Das Aussehen steht in `<style>`, das ist **CSS**.
```demo
#include <iostream>
#include <string>
#include <vector>
using namespace std;

string balken(string name, int wert) {  //» Ein Stück HTML als Text
    return "<div class='zeile'>" + name + "<i style='width:" + to_string(wert) + "%'></i></div>\n";
}

int main() {
    cout << R"(<style>
  body { font-family: sans-serif; padding: 24px }
  .zeile { margin: 10px 0 }
  i { display: block; height: 22px; background: teal }
</style>
<h1>Lieblingsfächer</h1>
)";
    vector<pair<string, int>> daten = {{"Sport", 90}, {"Kunst", 70}, {"Mathe", 45}};
    for (auto& [name, wert] : daten) cout << balken(name, wert);  //» Eine Zeile Code, beliebig viele Balken
}
```
?? Warum lohnt sich eine Funktion wie `balken`?
+ Die Form steht nur einmal da, die Daten sind beliebig
- HTML wird dadurch kürzer übertragen
- Ohne Funktion geht es nicht
= Änderst du das Aussehen, dann nur an einer Stelle.
!! Erzeuge eine Einmaleins-Tabelle von 1 bis 10. `<table>` ist die Tabelle, `<tr>` eine Zeile, `<td>` eine Zelle. Quadratzahlen (1, 4, 9 ...) auf der Diagonale bekommen die Klasse `quadrat`.
```start
#include <iostream>
using namespace std;

int main() {
    cout << R"(<style>
  td { width: 44px; height: 34px; text-align: center; background: #e8eef5; font-family: sans-serif }
  .quadrat { background: #f2b134; font-weight: bold }
</style>
)";
    cout << "<table>\n";

    cout << "</table>\n";
}
```
```loesung
#include <iostream>
using namespace std;

int main() {
    cout << R"(<style>
  td { width: 44px; height: 34px; text-align: center; background: #e8eef5; font-family: sans-serif }
  .quadrat { background: #f2b134; font-weight: bold }
</style>
)";
    cout << "<table>\n";
    for (int y = 1; y <= 10; y++) {
        cout << "<tr>";
        for (int x = 1; x <= 10; x++) {
            cout << (x == y ? "<td class='quadrat'>" : "<td>") << x * y << "</td>";
        }
        cout << "</tr>\n";
    }
    cout << "</table>\n";
}
```
* Außen `<tr>` für jede Zeile, innen `<td>` für jede Zelle.
% egal
% anzahl tr =10 | Zehn Zeilen
% anzahl td =100 | Hundert Zellen
% anzahl td.quadrat =10 | Zehn Quadratzahlen sind markiert
% js $$('td')[99].textContent.trim() === '100' | Unten rechts steht 100
### Steckbrief-Karte
!! Baue einen Teil einer Website: eine Steckbrief-Karte für ein Tier oder eine Figur. Sie wird aus einem `struct` erzeugt, das Aussehen bestimmst du. Das Zielbild ist ein Vorschlag.
~ `struct Figur` mit Name, Beschreibung, einer Liste von Werten (Name und Zahl bis 100) und einer Farbe
~ Eine Funktion `karte(const Figur&)`, die das HTML als `string` zurückgibt
~ Die Karte ist ein Element mit der Klasse `karte`, darin `h2` und mindestens 3 Balken mit der Klasse `wert`
~ Gib **zwei** verschiedene Karten nebeneinander aus
~ Runde Ecken, Abstand nach innen und eine Hintergrundfarbe gehören dazu
```start
#include <iostream>
#include <string>
#include <vector>
using namespace std;

struct Figur {
    string name, text, farbe;
    vector<pair<string, int>> werte;
};

string karte(const Figur& f) {
    return "";
}

int main() {
    cout << R"(<style>
  body { font-family: sans-serif }
</style>
)";
}
```
```loesung
#include <iostream>
#include <string>
#include <vector>
using namespace std;

struct Figur {
    string name, text, farbe;
    vector<pair<string, int>> werte;
};

string karte(const Figur& f) {
    string h = "<article class='karte' style='--f:" + f.farbe + "'>\n";
    h += "<h2>" + f.name + "</h2><p>" + f.text + "</p>\n";
    for (auto& [name, zahl] : f.werte) {
        h += "<div class='wert'><span>" + name + "</span><b>" + to_string(zahl) + "</b><i style='width:" + to_string(zahl) + "%'></i></div>\n";
    }
    return h + "</article>\n";
}

int main() {
    cout << R"(<!doctype html>
<meta name="viewport" content="width=device-width">
<style>
  body { font-family: "Trebuchet MS", sans-serif; background: #efe9dc; color: #1d2a2f; margin: 0; padding: 40px; display: flex; flex-wrap: wrap; gap: 28px; justify-content: center }
  .karte { background: #fff; border-radius: 14px; width: 330px; padding: 28px; box-sizing: border-box; border-top: 120px solid var(--f) }
  h2 { margin: 0; font-size: 38px }
  p { line-height: 1.5; margin: 8px 0 20px }
  .wert { display: grid; grid-template-columns: 1fr auto; margin: 12px 0; gap: 4px }
  .wert i { grid-column: 1 / 3; height: 10px; background: var(--f); border-radius: 5px }
</style>
)";
    cout << karte({"Fennek", "Der kleinste Fuchs der Welt. Hört Käfer unter dem Sand laufen.", "#e39a3b", {{"Ohren", 98}, {"Tempo", 64}, {"Mut", 41}}});
    cout << karte({"Oktopus", "Drei Herzen, acht Arme und ein sehr guter Plan.", "#a23e6b", {{"Tarnung", 95}, {"Köpfchen", 88}, {"Tempo", 52}}});
}
```
* Baue den Text mit `h += ...` Stück für Stück zusammen.
* Nebeneinander: `body { display: flex; gap: 28px }`
% egal
% code /string\s+karte\s*\(\s*const\s+Figur\s*&/ | Es gibt die Funktion `karte(const Figur&)`
% anzahl .karte >=2 | Zwei Karten
% js $$('.karte').every(k => k.querySelector('h2') && k.querySelectorAll('.wert').length >= 3) | Jede Karte hat eine Überschrift und 3 Werte
% js Math.abs($$('.karte')[0].getBoundingClientRect().top - $$('.karte')[1].getBoundingClientRect().top) < 5 | Die Karten stehen nebeneinander
% js parseFloat(stil('.karte','border-top-left-radius')) > 0 || parseFloat(stil('.karte','border-bottom-left-radius')) > 0 | Runde Ecken
% js parseFloat(stil('.karte','padding-left')) >= 8 | Abstand nach innen
