# Denken wie ein Profi
Nicht mehr Code, sondern bessere Ideen. Diese Verfahren stecken in fast jedem Spiel und jeder App.
## Rekursion
Eine Funktion darf sich **selbst** aufrufen. Das passt, wenn ein Problem aus kleineren Kopien von sich besteht. Zwei Dinge braucht sie: ein **Ende** und einen Schritt, der kleiner wird.
```demo
#include <iostream>
#include <string>
using namespace std;

long long fakultaet(int n) {
    if (n <= 1) return 1;  //» Das Ende
    return n * fakultaet(n - 1);  //» Dasselbe, eins kleiner
}

void kombis(string bisher, int n) {  //» Alle Folgen aus A und B
    if (n == 0) { cout << bisher << " "; return; }
    kombis(bisher + "A", n - 1);  //» Zwei Wege, jeder verzweigt sich weiter
    kombis(bisher + "B", n - 1);
}

int main() {
    cout << fakultaet(15) << "\n";
    kombis("", 3);
    cout << "\n";
}
```
?? Wie viele Folgen gibt `kombis("", 10)` aus?
- 10
- 20
+ 1024
= Jeder Schritt verdoppelt: 2 hoch 10.
!! Die Türme von Hanoi: Ein Stapel aus `n` Scheiben soll von A nach C, immer nur eine Scheibe, nie eine größere auf eine kleinere. Schreibe `hanoi(n, von, nach, ueber)`, gib jeden Zug als `A -> C` aus und zähle die Züge in `zuege`.
```start
#include <iostream>
using namespace std;

int zuege = 0;

void hanoi(int n, char von, char nach, char ueber) {

}

int main() {
    hanoi(3, 'A', 'C', 'B');
    cout << zuege << " Zuege\n";
}
```
```loesung
#include <iostream>
using namespace std;

int zuege = 0;

void hanoi(int n, char von, char nach, char ueber) {
    if (n == 0) return;
    hanoi(n - 1, von, ueber, nach);
    cout << von << " -> " << nach << "\n";
    zuege++;
    hanoi(n - 1, ueber, nach, von);
}

int main() {
    hanoi(3, 'A', 'C', 'B');
    cout << zuege << " Zuege\n";
}
```
* Erst `n - 1` Scheiben auf den Hilfsplatz, dann die größte ans Ziel, dann die `n - 1` hinterher.
* Bei `n == 0` ist nichts zu tun.
## Binäre Suche
In einer **sortierten** Liste schaust du in die Mitte und wirfst die falsche Hälfte weg. Eine Milliarde Einträge brauchen nur 30 Schritte. Das geht auch, wenn du die **beste Zahl** suchst, für die etwas noch klappt.
```demo
#include <iostream>
#include <vector>
#include <algorithm>
using namespace std;

int suche(const vector<int>& l, int ziel) {
    int links = 0, rechts = l.size() - 1;
    while (links <= rechts) {
        int mitte = links + (rechts - links) / 2;  //» So gibt es bei großen Zahlen keinen Überlauf
        if (l[mitte] == ziel) return mitte;
        if (l[mitte] < ziel) links = mitte + 1;
        else rechts = mitte - 1;
    }
    return -1;
}

int main() {
    vector<int> l = {3, 8, 15, 22, 40, 41, 77};
    cout << suche(l, 41) << " " << suche(l, 5) << "\n";
    auto p = lower_bound(l.begin(), l.end(), 20);  //» Fertig dabei: der erste Eintrag ab 20
    cout << *p << " an Platz " << p - l.begin() << "\n";
}
```
?? Eine Liste mit 1000 Einträgen. Wie viele Schritte höchstens?
+ Etwa 10
- 500
- 1000
= 2 hoch 10 ist 1024.
!! Du sägst Bretter der Längen `holz` in gleich lange Stücke und brauchst mindestens `anzahl` Stücke. Schreibe `maxLaenge(holz, anzahl)`: die größte ganze Länge, bei der es reicht, oder 0.
```start
#include <iostream>
#include <vector>
using namespace std;

int maxLaenge(const vector<int>& holz, int anzahl) {
    return 0;
}

int main() {
    cout << maxLaenge({9, 7, 5}, 4) << "\n";
    cout << maxLaenge({1000000000, 999999999}, 7) << "\n";
}
```
```loesung
#include <iostream>
#include <vector>
using namespace std;

int maxLaenge(const vector<int>& holz, int anzahl) {
    int links = 1, rechts = 1000000000, beste = 0;
    while (links <= rechts) {
        int mitte = links + (rechts - links) / 2;
        long long stuecke = 0;
        for (int h : holz) stuecke += h / mitte;
        if (stuecke >= anzahl) {
            beste = mitte;
            links = mitte + 1;
        } else {
            rechts = mitte - 1;
        }
    }
    return beste;
}

int main() {
    cout << maxLaenge({9, 7, 5}, 4) << "\n";
    cout << maxLaenge({1000000000, 999999999}, 7) << "\n";
}
```
* Rate eine Länge in der Mitte und zähle mit `h / mitte`, wie viele Stücke es gibt. Reicht es, versuche länger.
% test maxLaenge({1, 1}, 5) == 0 | Reicht das Holz nicht, kommt 0
% test maxLaenge({10}, 1) == 10 | Ein Stück aus einem Brett
## Schnell oder langsam
Gutes Programmieren heißt: vorher wissen, wie die Arbeit wächst. Schleife in Schleife über `n` Einträge macht `n * n` Schritte, bei 100 000 Einträgen sind das zehn Milliarden. Mit der richtigen Struktur reicht oft **ein** Durchgang. Ein `unordered_set` beantwortet „schon gesehen?“ in einem Schritt.
```demo
#include <iostream>
#include <unordered_set>
#include <vector>
using namespace std;

int main() {
    vector<int> l;
    for (int i = 0; i < 3000; i++) l.push_back(i * 7);
    l.push_back(700);  //» Eine Zahl kommt doppelt vor

    long long schritte = 0;
    for (size_t i = 0; i < l.size(); i++)
        for (size_t j = i + 1; j < l.size(); j++) schritte++;  //» Jeder mit jedem
    cout << "Langsam: " << schritte << " Vergleiche\n";

    unordered_set<int> gesehen;
    schritte = 0;
    for (int x : l) {
        schritte++;
        if (!gesehen.insert(x).second) {  //» second ist false, wenn x schon drin war
            cout << "Doppelt: " << x << " nach " << schritte << " Schritten\n";
            break;
        }
    }
}
```
?? 1000 Einträge brauchen 1 Sekunde bei `n * n`. Wie lange brauchen 10 000?
- 10 Sekunden
+ 100 Sekunden
- 1 Sekunde
= Zehnmal so viele Einträge, hundertmal so viele Schritte.
!! Finde zwei Zahlen, die zusammen `ziel` ergeben, in **einem** Durchgang. `paar(l, ziel)` gibt ihre beiden Plätze zurück, oder `{-1, -1}`. Merke dir in einer `unordered_map`, welche Zahl an welchem Platz stand.
```start
#include <iostream>
#include <unordered_map>
#include <vector>
using namespace std;

pair<int, int> paar(const vector<int>& l, int ziel) {
    return {-1, -1};
}

int main() {
    auto [a, b] = paar({4, 11, 2, 9, 30}, 13);
    cout << a << " " << b << "\n";
    vector<int> gross(200000, 1);
    gross.push_back(50);
    gross.push_back(60);
    auto [c, d] = paar(gross, 110);
    cout << c << " " << d << "\n";
}
```
```loesung
#include <iostream>
#include <unordered_map>
#include <vector>
using namespace std;

pair<int, int> paar(const vector<int>& l, int ziel) {
    unordered_map<int, int> platz;
    for (int i = 0; i < l.size(); i++) {
        auto p = platz.find(ziel - l[i]);
        if (p != platz.end()) return {p->second, i};
        platz[l[i]] = i;
    }
    return {-1, -1};
}

int main() {
    auto [a, b] = paar({4, 11, 2, 9, 30}, 13);
    cout << a << " " << b << "\n";
    vector<int> gross(200000, 1);
    gross.push_back(50);
    gross.push_back(60);
    auto [c, d] = paar(gross, 110);
    cout << c << " " << d << "\n";
}
```
* Für jede Zahl `x` fehlt `ziel - x`. War die schon da? Dann hast du das Paar.
% test paar({1, 2}, 50).first == -1 | Ohne Paar kommt -1
% test (paar({5, 5}, 10) == pair<int, int>{0, 1}) | Zwei gleiche Zahlen gehen auch
## Kürzester Weg
**Breitensuche** erkundet erst alle Felder in Entfernung 1, dann 2, dann 3. Kommst du am Ziel an, ist das der kürzeste Weg. Dafür brauchst du eine Warteschlange (`queue`): hinten anstellen, vorn drannehmen. So finden Gegner in Spielen ihren Weg.
```demo
#include <iostream>
#include <queue>
#include <string>
#include <vector>
using namespace std;

int main() {
    vector<string> karte = {".....", ".###.", ".#...", "...#."};
    vector<vector<int>> weit(4, vector<int>(5, -1));  //» -1 heißt: noch nicht besucht
    queue<pair<int, int>> q;
    q.push({0, 0});
    weit[0][0] = 0;
    while (!q.empty()) {
        auto [x, y] = q.front();  //» Vorn drannehmen
        q.pop();
        for (auto [dx, dy] : {pair{1, 0}, {-1, 0}, {0, 1}, {0, -1}}) {  //» Vier Nachbarn
            int nx = x + dx, ny = y + dy;
            if (nx < 0 || ny < 0 || nx >= 5 || ny >= 4) continue;
            if (karte[ny][nx] == '#' || weit[ny][nx] >= 0) continue;
            weit[ny][nx] = weit[y][x] + 1;  //» Ein Schritt weiter als hier
            q.push({nx, ny});
        }
    }
    for (auto& z : weit) { for (int w : z) cout << (w < 0 ? "#" : to_string(w)) << "\t"; cout << "\n"; }
}
```
?? Warum findet Breitensuche den **kürzesten** Weg?
+ Sie besucht nahe Felder immer vor fernen
- Sie probiert alle Wege aus
- Sie geht immer geradeaus
= Beim ersten Erreichen kann es keinen kürzeren geben.
!! Ein Springer beim Schach zieht zwei Felder in eine Richtung und eins zur Seite. Schreibe `zuege(x1, y1, x2, y2)`: Wie viele Züge braucht er mindestens auf dem Brett 8 mal 8?
```start
#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int zuege(int x1, int y1, int x2, int y2) {
    return -1;
}

int main() {
    cout << zuege(0, 0, 1, 2) << "\n";
    cout << zuege(0, 0, 7, 7) << "\n";
    cout << zuege(3, 3, 3, 4) << "\n";
}
```
```loesung
#include <iostream>
#include <queue>
#include <vector>
using namespace std;

int zuege(int x1, int y1, int x2, int y2) {
    vector<vector<int>> weit(8, vector<int>(8, -1));
    queue<pair<int, int>> q;
    q.push({x1, y1});
    weit[y1][x1] = 0;
    while (!q.empty()) {
        auto [x, y] = q.front();
        q.pop();
        if (x == x2 && y == y2) return weit[y][x];
        for (auto [dx, dy] : {pair{1, 2}, {2, 1}, {-1, 2}, {-2, 1}, {1, -2}, {2, -1}, {-1, -2}, {-2, -1}}) {
            int nx = x + dx, ny = y + dy;
            if (nx < 0 || ny < 0 || nx > 7 || ny > 7 || weit[ny][nx] >= 0) continue;
            weit[ny][nx] = weit[y][x] + 1;
            q.push({nx, ny});
        }
    }
    return -1;
}

int main() {
    cout << zuege(0, 0, 1, 2) << "\n";
    cout << zuege(0, 0, 7, 7) << "\n";
    cout << zuege(3, 3, 3, 4) << "\n";
}
```
* Es ist dieselbe Suche, nur mit acht Nachbarn statt vier.
% test zuege(4, 4, 4, 4) == 0 | Schon da: 0 Züge
% test zuege(0, 0, 1, 1) == 4 | In die Ecke daneben braucht es 4
## Teilergebnisse merken
Viele Probleme zerfallen in Teile, die immer wieder vorkommen. Fülle eine Tabelle von klein nach groß, dann ist jedes Teil nur einmal zu rechnen. Das heißt **dynamische Programmierung**.
```demo
#include <iostream>
#include <vector>
using namespace std;

int main() {
    vector<int> muenzen = {1, 7, 10};
    int betrag = 14;
    vector<int> wenigste(betrag + 1, 1e9);  //» wenigste[b]: so viele Münzen braucht Betrag b
    wenigste[0] = 0;
    for (int b = 1; b <= betrag; b++) {
        for (int m : muenzen) {
            if (m <= b) wenigste[b] = min(wenigste[b], wenigste[b - m] + 1);  //» Eine Münze mehr als ohne sie
        }
    }
    cout << wenigste[betrag] << " Münzen\n";  //» 7 + 7. Wer zuerst die 10 nimmt, braucht 5
}
```
?? Warum ist „immer die größte Münze zuerst“ hier falsch?
+ 10 + 1 + 1 + 1 + 1 sind fünf Münzen, 7 + 7 nur zwei
- Weil 10 zu groß ist
- Es ist richtig
= Das Naheliegende ist nicht immer das Beste.
!! Der Rucksack: Jedes Ding hat Gewicht und Wert, jedes gibt es **einmal**. Schreibe `bester(dinge, platz)`: der höchste Gesamtwert, der hineinpasst.
```start
#include <iostream>
#include <vector>
using namespace std;

struct Ding { int gewicht, wert; };

int bester(const vector<Ding>& dinge, int platz) {
    return 0;
}

int main() {
    vector<Ding> d = {{6, 30}, {3, 14}, {4, 16}, {2, 9}};
    cout << bester(d, 10) << "\n";
}
```
```loesung
#include <iostream>
#include <vector>
using namespace std;

struct Ding { int gewicht, wert; };

int bester(const vector<Ding>& dinge, int platz) {
    vector<int> wert(platz + 1, 0);
    for (const Ding& d : dinge) {
        for (int p = platz; p >= d.gewicht; p--) {
            wert[p] = max(wert[p], wert[p - d.gewicht] + d.wert);
        }
    }
    return wert[platz];
}

int main() {
    vector<Ding> d = {{6, 30}, {3, 14}, {4, 16}, {2, 9}};
    cout << bester(d, 10) << "\n";
}
```
* `wert[p]` ist der beste Wert bei Platz `p`. Für jedes Ding: mitnehmen oder nicht?
* Laufe die Plätze **rückwärts** durch, sonst nimmst du ein Ding mehrfach.
% test bester({{5, 100}}, 4) == 0 | Passt nichts, ist der Wert 0
% test bester({{1, 5}}, 10) == 5 | Jedes Ding zählt nur einmal
### Spiel des Lebens
!! Aus drei Regeln entsteht Leben. Auf einem Raster ist jede Zelle lebendig (`#`) oder tot (`.`). In jeder Runde gilt für alle **gleichzeitig**: Eine lebende Zelle überlebt mit 2 oder 3 lebenden Nachbarn. Eine tote wird mit genau 3 lebendig. Alle anderen sind tot.
~ `struct Welt` mit einem Raster aus `vector<string>`
~ `nachbarn(x, y)` zählt die acht Felder rundherum. Der Rand geht auf der anderen Seite weiter
~ `schritt()` baut die nächste Runde in einem **neuen** Raster
~ Gib den Gleiter am Anfang und nach 4 Runden aus, dann die Anzahl lebender Zellen nach 100 Runden, siehe Ziel
```start
#include <iostream>
#include <string>
#include <vector>
using namespace std;

struct Welt {
    vector<string> feld;

};

int main() {
    Welt w{{
        ".#......",
        "..#.....",
        "###.....",
        "........",
        "........",
        "........"}};
}
```
```loesung
#include <iostream>
#include <string>
#include <vector>
using namespace std;

struct Welt {
    vector<string> feld;

    int nachbarn(int x, int y) const {
        int h = feld.size(), b = feld[0].size(), n = 0;
        for (int dy = -1; dy <= 1; dy++) {
            for (int dx = -1; dx <= 1; dx++) {
                if (dx == 0 && dy == 0) continue;
                if (feld[(y + dy + h) % h][(x + dx + b) % b] == '#') n++;
            }
        }
        return n;
    }

    void schritt() {
        vector<string> neu = feld;
        for (int y = 0; y < feld.size(); y++) {
            for (int x = 0; x < feld[y].size(); x++) {
                int n = nachbarn(x, y);
                bool lebt = feld[y][x] == '#';
                neu[y][x] = (n == 3 || (lebt && n == 2)) ? '#' : '.';
            }
        }
        feld = neu;
    }

    void zeig() const {
        for (auto& z : feld) cout << z << "\n";
        cout << "\n";
    }

    int lebende() const {
        int n = 0;
        for (auto& z : feld) for (char c : z) if (c == '#') n++;
        return n;
    }
};

int main() {
    Welt w{{
        ".#......",
        "..#.....",
        "###.....",
        "........",
        "........",
        "........"}};
    w.zeig();
    for (int i = 0; i < 4; i++) w.schritt();
    w.zeig();
    for (int i = 4; i < 100; i++) w.schritt();
    cout << "Nach 100 Runden leben " << w.lebende() << " Zellen\n";
}
```
* Über den Rand: `(x + dx + breite) % breite`. Das `+ breite` verhindert negative Zahlen.
* Ändere nie das Raster, aus dem du gerade noch liest.
* Nach jedem Raster kommt eine Leerzeile.
% code /%/ | Der Rand geht auf der anderen Seite weiter

# Modernes C++
C++ ist über vierzig Jahre alt und wird ständig erneuert. So schreibt man es heute.
## Funktionen speichern
Ein **Lambda** kann sich Dinge aus seiner Umgebung merken. Was, steht in den eckigen Klammern: `[x]` als Kopie, `[&x]` das Original, `[&]` alles, was gebraucht wird. In `std::function` kannst du Funktionen aufheben, etwa für Knöpfe und Ereignisse.
```demo
#include <functional>  //» Für function
#include <iostream>
#include <map>
#include <string>
using namespace std;

function<int()> zaehler(int start) {
    return [start]() mutable { return start++; };  //» Merkt sich seine eigene Kopie von start
}

int main() {
    auto a = zaehler(10);
    a(); a();
    cout << a() << "\n";

    int leben = 3;
    map<string, function<void()>> befehle = {  //» Zu jedem Wort eine Handlung
        {"treffer", [&leben] { leben--; }},  //» & ändert das Original
        {"heilen", [&leben] { leben = 3; }},
    };
    for (string b : {"treffer", "treffer"}) befehle[b]();
    cout << leben << "\n";
}
```
?? Was bedeutet `[&]`?
+ Das Lambda greift auf die Originale von draußen zu
- Es bekommt keine Werte
- Es kopiert alles
= Vorsicht: Die Originale müssen noch leben, wenn das Lambda läuft.
!! Baue `Knopf` mit `beiKlick(f)`, das beliebig viele Funktionen anmeldet, und `klick()`, das alle nacheinander aufruft.
```start
#include <functional>
#include <iostream>
#include <vector>
using namespace std;

class Knopf {

};

int main() {
    Knopf k;
    int klicks = 0;
    k.beiKlick([&] { klicks++; });
    k.beiKlick([&] { cout << "Klick Nummer " << klicks << "\n"; });
    k.klick();
    k.klick();
}
```
```loesung
#include <functional>
#include <iostream>
#include <vector>
using namespace std;

class Knopf {
    vector<function<void()>> hoerer;
public:
    void beiKlick(function<void()> f) { hoerer.push_back(f); }
    void klick() {
        for (auto& f : hoerer) f();
    }
};

int main() {
    Knopf k;
    int klicks = 0;
    k.beiKlick([&] { klicks++; });
    k.beiKlick([&] { cout << "Klick Nummer " << klicks << "\n"; });
    k.klick();
    k.klick();
}
```
* Speichere sie in `vector<function<void()>>`.
% test ([]{ Knopf k; k.klick(); int n = 0; k.beiKlick([&]{ n += 5; }); k.klick(); return n == 5; })() | Ein Knopf ohne Funktionen macht nichts kaputt
## Vielleicht ein Wert
Was gibt eine Suche zurück, die nichts findet? Früher -1 und Verwirrung. Heute `optional<T>`: entweder ein Wert oder nichts. Ein `variant<A, B>` hält genau **eines** von mehreren Dingen und weiß, welches.
```demo
#include <iostream>
#include <optional>
#include <string>
#include <variant>
#include <vector>
using namespace std;

optional<int> finde(const vector<string>& l, const string& s) {
    for (int i = 0; i < l.size(); i++) if (l[i] == s) return i;
    return nullopt;  //» Nichts gefunden
}

int main() {
    vector<string> l = {"Seil", "Karte"};
    if (auto p = finde(l, "Karte")) cout << "Platz " << *p << "\n";  //» Nur wenn etwas da ist
    cout << finde(l, "Brot").value_or(-1) << "\n";  //» Ersatzwert

    variant<int, string> v = 5;
    v = string("jetzt Text");  //» Anderer Typ, gleiche Variable
    if (holds_alternative<string>(v)) cout << get<string>(v) << "\n";
}
```
?? Was ist besser an `optional` als an `-1`?
+ Man sieht am Typ, dass nichts herauskommen kann
- Es ist kürzer
- Es braucht keinen Speicher
= Niemand kann es aus Versehen übersehen.
!! Schreibe `teile(a, b)`, das ein `optional<int>` liefert (nichts bei `b == 0`), und `zahl(text)`: Sie wandelt Text in eine Zahl um, aber nur, wenn er ganz aus Ziffern besteht und nicht leer ist.
```start
#include <cctype>
#include <iostream>
#include <optional>
#include <string>
using namespace std;


int main() {
    cout << teile(20, 4).value_or(-1) << " " << teile(1, 0).value_or(-1) << "\n";
    for (string s : {"42", "4x", ""}) {
        if (auto z = zahl(s)) cout << *z + 1 << "\n";
        else cout << "keine Zahl\n";
    }
}
```
```loesung
#include <cctype>
#include <iostream>
#include <optional>
#include <string>
using namespace std;

optional<int> teile(int a, int b) {
    if (b == 0) return nullopt;
    return a / b;
}

optional<int> zahl(const string& text) {
    if (text.empty()) return nullopt;
    int n = 0;
    for (char c : text) {
        if (!isdigit(c)) return nullopt;
        n = n * 10 + (c - '0');
    }
    return n;
}

int main() {
    cout << teile(20, 4).value_or(-1) << " " << teile(1, 0).value_or(-1) << "\n";
    for (string s : {"42", "4x", ""}) {
        if (auto z = zahl(s)) cout << *z + 1 << "\n";
        else cout << "keine Zahl\n";
    }
}
```
* Ziffer für Ziffer: `n = n * 10 + (c - '0')`
% test zahl("007") == 7 && !zahl("-5") | `007` ist 7, `-5` ist nicht nur Ziffern
## Bewegen statt kopieren
Einen Text mit einer Million Zeichen zu kopieren dauert. **Bewegen** heißt: Der neue Besitzer übernimmt einfach den Speicher, der alte ist danach leer. Der Compiler macht das bei Rückgaben von selbst. Mit `std::move` sagst du ausdrücklich: Das brauche ich nicht mehr. `Typ&&` ist der Parameter dafür.
```demo
#include <iostream>
#include <string>
#include <utility>
#include <vector>
using namespace std;

struct Bild {
    vector<int> pixel;
    Bild(int n) : pixel(n) {}
    Bild(const Bild& o) : pixel(o.pixel) { cout << "kopiert " << pixel.size() << "\n"; }
    Bild(Bild&& o) noexcept : pixel(std::move(o.pixel)) { cout << "bewegt\n"; }  //» Übernimmt nur den Speicher
};

int main() {
    Bild a(1000000);
    Bild b = a;  //» a wird noch gebraucht: Kopie
    Bild c = std::move(a);  //» a wird nicht mehr gebraucht: bewegen
    cout << a.pixel.size() << " " << c.pixel.size() << "\n";  //» a ist jetzt leer
}
```
?? Darfst du `a` nach `std::move(a)` noch benutzen?
+ Nur neu befüllen, auf den alten Inhalt ist kein Verlass
- Ja, wie vorher
- Nein, das Programm stürzt sofort ab
= Der Inhalt gehört jetzt jemand anderem.
!! `Datei` darf **nicht** kopiert werden, aber bewegt. Verbiete das Kopieren mit `= delete` und schreibe den Bewegungs-Konstruktor. Nach dem Bewegen ist `offen` beim alten `false`, und nur der Besitzer schließt.
```start
#include <iostream>
#include <string>
#include <utility>
using namespace std;

class Datei {
    string name;
    bool offen;
public:
    Datei(string n) : name(n), offen(true) { cout << "auf " << name << "\n"; }

    ~Datei() { cout << "zu " << name << "\n"; }
    bool istOffen() const { return offen; }
};

int main() {
    Datei a("log.txt");
    Datei b = std::move(a);
    cout << boolalpha << a.istOffen() << " " << b.istOffen() << "\n";
}
```
```loesung
#include <iostream>
#include <string>
#include <utility>
using namespace std;

class Datei {
    string name;
    bool offen;
public:
    Datei(string n) : name(n), offen(true) { cout << "auf " << name << "\n"; }
    Datei(const Datei&) = delete;
    Datei& operator=(const Datei&) = delete;
    Datei(Datei&& o) noexcept : name(std::move(o.name)), offen(o.offen) { o.offen = false; }

    ~Datei() { if (offen) cout << "zu " << name << "\n"; }
    bool istOffen() const { return offen; }
};

int main() {
    Datei a("log.txt");
    Datei b = std::move(a);
    cout << boolalpha << a.istOffen() << " " << b.istOffen() << "\n";
}
```
* `Datei(const Datei&) = delete;` verbietet das Kopieren.
* Im Bewegungs-Konstruktor: Werte übernehmen, dann `o.offen = false;`. Der Destruktor fragt `if (offen)`.
% code /=\s*delete/ | Kopieren ist verboten
% code /Datei\s*\(\s*Datei\s*&&/ | Es gibt einen Bewegungs-Konstruktor
## Rechnen beim Übersetzen
Mit `constexpr` rechnet schon der **Compiler**. Zur Laufzeit steht nur noch das Ergebnis da. `static_assert` prüft beim Übersetzen und lässt falschen Code gar nicht erst durch. **Concepts** beschreiben, was ein Template-Typ können muss.
```demo
#include <array>
#include <concepts>
#include <iostream>
using namespace std;

constexpr int hoch(int b, int e) { return e == 0 ? 1 : b * hoch(b, e - 1); }
static_assert(hoch(2, 10) == 1024);  //» Schon beim Übersetzen geprüft

constexpr auto quadrate = [] {  //» Eine fertige Tabelle im Programm
    array<int, 10> a{};
    for (int i = 0; i < 10; i++) a[i] = i * i;
    return a;
}();

template <typename T>
concept Zahl = integral<T> || floating_point<T>;  //» Eigene Regel für Typen

template <Zahl T>  //» Nur Zahlen sind erlaubt
T halb(T x) { return x / 2; }

int main() {
    cout << quadrate[7] << " " << halb(9) << " " << halb(9.0) << "\n";
    // halb("Text");  //» Das würde der Compiler mit klarer Meldung ablehnen
}
```
?? Wann wird `static_assert` geprüft?
+ Beim Übersetzen
- Beim Start
- Nur wenn main es aufruft
= Ist es falsch, entsteht gar kein Programm.
!! Schreibe `constexpr bool prim(int n)` und eine `constexpr`-Funktion `anzahlPrim(int bis)`, die Primzahlen bis einschließlich `bis` zählt. Sichere mit `static_assert` ab, dass es bis 100 genau 25 sind.
```start
#include <iostream>
using namespace std;


int main() {
    constexpr int n = anzahlPrim(1000);
    cout << n << "\n";
}
```
```loesung
#include <iostream>
using namespace std;

constexpr bool prim(int n) {
    if (n < 2) return false;
    for (int i = 2; i * i <= n; i++) {
        if (n % i == 0) return false;
    }
    return true;
}

constexpr int anzahlPrim(int bis) {
    int n = 0;
    for (int i = 2; i <= bis; i++) n += prim(i);
    return n;
}

static_assert(anzahlPrim(100) == 25);

int main() {
    constexpr int n = anzahlPrim(1000);
    cout << n << "\n";
}
```
* Schreib beide Funktionen wie immer und setze `constexpr` davor.
% code /static_assert\s*\(\s*anzahlPrim\s*\(\s*100\s*\)\s*==\s*25/ | `static_assert` prüft die 25
% test prim(97) && !prim(1) | `prim` stimmt
## Ketten aus Daten
Mit **Ranges** (C++20) beschreibst du, **was** du willst, und verbindest Schritte mit `|`: filtern, umformen, begrenzen. Nichts wird kopiert, jeder Wert läuft einmal durch die ganze Kette.
```demo
#include <iostream>
#include <ranges>
#include <vector>
using namespace std;
namespace v = std::views;  //» Kurzer Name für die Bausteine

int main() {
    vector<int> l = {5, 12, 7, 20, 3, 18, 9};
    for (int x : l | v::filter([](int x) { return x % 2 == 0; })  //» Nur gerade
                   | v::transform([](int x) { return x * x; })) {  //» Davon das Quadrat
        cout << x << " ";
    }
    cout << "\n";
    for (int x : v::iota(1) | v::filter([](int x) { return x % 7 == 0; }) | v::take(4)) cout << x << " ";  //» Aus unendlich vielen Zahlen die ersten vier
    cout << "\n";
    ranges::sort(l, greater{});  //» Sortieren ohne begin und end
    cout << l.front() << "\n";
}
```
?? Was macht `views::take(4)`?
+ Es lässt nur die ersten vier durch
- Es überspringt vier
- Es wiederholt viermal
= So kann man sogar unendliche Folgen benutzen.
!! Gib die Namen aller Spieler ab Level 10 aus, sortiert nach Level absteigend, höchstens drei. Benutze `ranges::sort` und eine Kette aus `filter`, `transform` und `take`.
```start
#include <iostream>
#include <ranges>
#include <string>
#include <vector>
using namespace std;

struct Spieler {
    string name;
    int level;
};

int main() {
    vector<Spieler> alle = {{"Mina", 12}, {"Leo", 4}, {"Ada", 31}, {"Zoe", 10}, {"Tom", 18}, {"Kim", 9}};
}
```
```loesung
#include <iostream>
#include <algorithm>
#include <ranges>
#include <string>
#include <vector>
using namespace std;

struct Spieler {
    string name;
    int level;
};

int main() {
    vector<Spieler> alle = {{"Mina", 12}, {"Leo", 4}, {"Ada", 31}, {"Zoe", 10}, {"Tom", 18}, {"Kim", 9}};
    ranges::sort(alle, greater{}, &Spieler::level);
    for (const string& name : alle
             | views::filter([](const Spieler& s) { return s.level >= 10; })
             | views::transform(&Spieler::name)
             | views::take(3)) {
        cout << name << "\n";
    }
}
```
* `ranges::sort(alle, greater{}, &Spieler::level);` sortiert nach dem Level.
% code /views::filter/ | Nutze `filter`
% code /views::take/ | Nutze `take`
### Dein eigener Prozessor
!! Bau einen kleinen Computer, der Befehle ausführt. Genau so arbeiten virtuelle Maschinen, etwa in Spielen oder Browsern. Er rechnet auf einem **Stapel**: `PUSH 3`, `PUSH 4`, `ADD` lässt 7 oben liegen.
~ `enum class Op` und `struct Befehl { Op op; int wert; }`
~ Rechnen: `PUSH n`, `ADD`, `SUB`, `MUL`. Bei `SUB` ist es: das Untere minus das Obere
~ Speicher mit Namen: `LOAD x` legt den Wert oben auf, `STORE x` nimmt ihn herunter
~ Springen: `JMP zeile`, `JZ zeile` springt, wenn oben eine 0 liegt (und nimmt sie weg)
~ `PRINT` gibt den obersten Wert aus und nimmt ihn weg, `HALT` beendet
~ Lies das Programm Zeile für Zeile bis `RUN`, dann führe es aus. Zeilen zählen ab 0
```start
#include <iostream>
#include <map>
#include <string>
#include <vector>
using namespace std;

struct Befehl {
    string op;
    string wert;
};

int main() {
    vector<Befehl> programm;
    string op;
    while (cin >> op && op != "RUN") {

    }
}
```
```loesung
#include <iostream>
#include <map>
#include <string>
#include <vector>
using namespace std;

enum class Op { PUSH, ADD, SUB, MUL, LOAD, STORE, JMP, JZ, PRINT, HALT };

struct Befehl {
    Op op;
    int wert = 0;
    string name = "";
};

const map<string, Op> NAMEN = {
    {"PUSH", Op::PUSH}, {"ADD", Op::ADD}, {"SUB", Op::SUB}, {"MUL", Op::MUL}, {"LOAD", Op::LOAD},
    {"STORE", Op::STORE}, {"JMP", Op::JMP}, {"JZ", Op::JZ}, {"PRINT", Op::PRINT}, {"HALT", Op::HALT}};

class Prozessor {
    vector<int> stapel;
    map<string, int> speicher;

    int nimm() {
        int x = stapel.back();
        stapel.pop_back();
        return x;
    }

public:
    void starte(const vector<Befehl>& programm) {
        size_t zeile = 0;
        while (zeile < programm.size()) {
            const Befehl& b = programm[zeile++];
            switch (b.op) {
                case Op::PUSH: stapel.push_back(b.wert); break;
                case Op::ADD: { int r = nimm(), l = nimm(); stapel.push_back(l + r); break; }
                case Op::SUB: { int r = nimm(), l = nimm(); stapel.push_back(l - r); break; }
                case Op::MUL: { int r = nimm(), l = nimm(); stapel.push_back(l * r); break; }
                case Op::LOAD: stapel.push_back(speicher[b.name]); break;
                case Op::STORE: speicher[b.name] = nimm(); break;
                case Op::JMP: zeile = b.wert; break;
                case Op::JZ: if (nimm() == 0) zeile = b.wert; break;
                case Op::PRINT: cout << nimm() << "\n"; break;
                case Op::HALT: return;
            }
        }
    }
};

int main() {
    vector<Befehl> programm;
    string wort;
    while (cin >> wort && wort != "RUN") {
        Befehl b{NAMEN.at(wort)};
        if (b.op == Op::PUSH || b.op == Op::JMP || b.op == Op::JZ) cin >> b.wert;
        if (b.op == Op::LOAD || b.op == Op::STORE) cin >> b.name;
        programm.push_back(b);
    }
    Prozessor p;
    p.starte(programm);
}
```
* Ein Zähler sagt, welche Zeile dran ist. Springen heißt: Den Zähler neu setzen.
* Nimm bei `SUB` erst das Rechte, dann das Linke vom Stapel, denn das Rechte liegt oben.
% ein PUSH 3\nPUSH 4\nADD\nPUSH 10\nMUL\nPRINT\nRUN
% ein PUSH 9\nPUSH 5\nSUB\nPRINT\nHALT\nPUSH 1\nPRINT\nRUN
% ein PUSH 5\nSTORE n\nLOAD n\nJZ 11\nLOAD n\nPRINT\nLOAD n\nPUSH 1\nSUB\nSTORE n\nJMP 2\nHALT\nRUN

# Bilder berechnen | art bild
Ein Raytracer von null: Du verfolgst Lichtstrahlen, bis ein Bild entsteht, das fast wie ein Foto aussieht.
## Ein Bild aus Zahlen
Das einfachste Bildformat der Welt heißt **PPM**. Es ist Text: `P3`, Breite, Höhe, größter Wert, und dann für jeden Bildpunkt drei Zahlen für Rot, Grün und Blau. Klammer erkennt es und zeigt das Bild. Der erste Punkt ist oben links.
```demo
#include <iostream>
using namespace std;

int main() {
    int b = 160, h = 90;
    cout << "P3\n" << b << " " << h << "\n255\n";  //» Der Kopf des Bildes
    for (int y = 0; y < h; y++) {
        for (int x = 0; x < b; x++) {
            int rot = 255 * x / b;  //» Wird nach rechts stärker
            int gruen = 255 * y / h;  //» Wird nach unten stärker
            cout << rot << " " << gruen << " 120\n";  //» Ein Bildpunkt
        }
    }
}
```
?? Welche Farbe ist `255 255 0`?
+ Gelb
- Lila
- Schwarz
= Rotes und grünes Licht zusammen ergeben Gelb.
!! Zeichne die Flagge Japans: 180 mal 120 Punkte, weiß, mit einem roten Kreis (`190 0 45`) in der Mitte, Radius 36. Ein Punkt liegt im Kreis, wenn `dx*dx + dy*dy < r*r`.
```start
#include <iostream>
using namespace std;

int main() {
    int b = 180, h = 120;
    cout << "P3\n" << b << " " << h << "\n255\n";
}
```
```loesung
#include <iostream>
using namespace std;

int main() {
    int b = 180, h = 120;
    cout << "P3\n" << b << " " << h << "\n255\n";
    for (int y = 0; y < h; y++) {
        for (int x = 0; x < b; x++) {
            int dx = x - b / 2, dy = y - h / 2;
            if (dx * dx + dy * dy < 36 * 36) {
                cout << "190 0 45\n";
            } else {
                cout << "255 255 255\n";
            }
        }
    }
}
```
* `dx` ist der Abstand zur Mitte: `x - b / 2`.
% groesse 180,120
% pixel 0.5,0.5 r>150 g<60 b<90 | In der Mitte ist es rot
% pixel 0.05,0.05 r>240 g>240 b>240 | Am Rand ist es weiß
% pixel 0.5,0.92 r>240 g>240 | Der Kreis hat die richtige Größe
## Strahlen und Himmel
Für jeden Bildpunkt schicken wir einen **Strahl** vom Auge durch den Punkt in die Welt. Ein Strahl hat Start und Richtung. Trifft er nichts, sieht man Himmel. Alles rechnen wir mit einem kleinen `Vec`, der Orte, Richtungen **und** Farben speichert.
```demo
#include <cmath>
#include <iostream>
using namespace std;

struct Vec {
    double x = 0, y = 0, z = 0;
    Vec operator+(Vec o) const { return {x + o.x, y + o.y, z + o.z}; }
    Vec operator-(Vec o) const { return {x - o.x, y - o.y, z - o.z}; }
    Vec operator*(double k) const { return {x * k, y * k, z * k}; }
};
double punkt(Vec a, Vec b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
Vec norm(Vec v) { return v * (1 / sqrt(punkt(v, v))); }  //» Auf Länge 1 bringen

Vec himmel(Vec r) {
    double t = 0.5 * (r.y + 1);  //» 0 unten, 1 oben
    return Vec{1, 1, 1} * (1 - t) + Vec{0.35, 0.6, 1} * t;  //» Weiß und Blau mischen
}

int main() {
    int b = 240, h = 135;
    cout << "P3\n" << b << " " << h << "\n255\n";
    for (int y = 0; y < h; y++) {
        for (int x = 0; x < b; x++) {
            double u = (x + 0.5) / b * 2 - 1, v = 1 - (y + 0.5) / h * 2;  //» Bildpunkt als -1 bis 1
            Vec r = norm({u * b / h, v, -1.5});  //» Richtung in die Szene, -z ist vorn
            Vec f = himmel(r);
            cout << int(f.x * 255) << " " << int(f.y * 255) << " " << int(f.z * 255) << "\n";
        }
    }
}
```
?? Warum bringt `norm` den Strahl auf Länge 1?
+ Dann hängt die Rechnung nur von der Richtung ab
- Damit er schneller fliegt
- Damit er kürzer wird
= Mit Länge 1 ist der Abstand entlang des Strahls eine echte Entfernung.
!! Mach einen Sonnenuntergang: oben dunkelblau (`0.1, 0.12, 0.35`), am Horizont orange (`1, 0.55, 0.25`). Dazu eine Sonne: Zeigt der Strahl fast genau in Richtung `{0, 0, -1}` (`punkt(r, sonne) > 0.985`), ist die Farbe `1, 0.95, 0.7`.
```start
#include <cmath>
#include <iostream>
using namespace std;

struct Vec {
    double x = 0, y = 0, z = 0;
    Vec operator+(Vec o) const { return {x + o.x, y + o.y, z + o.z}; }
    Vec operator-(Vec o) const { return {x - o.x, y - o.y, z - o.z}; }
    Vec operator*(double k) const { return {x * k, y * k, z * k}; }
};
double punkt(Vec a, Vec b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
Vec norm(Vec v) { return v * (1 / sqrt(punkt(v, v))); }

Vec himmel(Vec r) {
    return {0, 0, 0};
}

int main() {
    int b = 240, h = 135;
    cout << "P3\n" << b << " " << h << "\n255\n";
    for (int y = 0; y < h; y++) {
        for (int x = 0; x < b; x++) {
            double u = (x + 0.5) / b * 2 - 1, v = 1 - (y + 0.5) / h * 2;
            Vec f = himmel(norm({u * b / h, v, -1.5}));
            cout << int(f.x * 255) << " " << int(f.y * 255) << " " << int(f.z * 255) << "\n";
        }
    }
}
```
```loesung
#include <algorithm>
#include <cmath>
#include <iostream>
using namespace std;

struct Vec {
    double x = 0, y = 0, z = 0;
    Vec operator+(Vec o) const { return {x + o.x, y + o.y, z + o.z}; }
    Vec operator-(Vec o) const { return {x - o.x, y - o.y, z - o.z}; }
    Vec operator*(double k) const { return {x * k, y * k, z * k}; }
};
double punkt(Vec a, Vec b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
Vec norm(Vec v) { return v * (1 / sqrt(punkt(v, v))); }

Vec himmel(Vec r) {
    Vec sonne = {0, 0, -1};
    if (punkt(r, sonne) > 0.985) return {1, 0.95, 0.7};
    double t = min(1.0, abs(r.y) * 2);
    return Vec{1, 0.55, 0.25} * (1 - t) + Vec{0.1, 0.12, 0.35} * t;
}

int main() {
    int b = 240, h = 135;
    cout << "P3\n" << b << " " << h << "\n255\n";
    for (int y = 0; y < h; y++) {
        for (int x = 0; x < b; x++) {
            double u = (x + 0.5) / b * 2 - 1, v = 1 - (y + 0.5) / h * 2;
            Vec f = himmel(norm({u * b / h, v, -1.5}));
            cout << int(f.x * 255) << " " << int(f.y * 255) << " " << int(f.z * 255) << "\n";
        }
    }
}
```
* `double t = min(1.0, abs(r.y) * 2);` ist 0 am Horizont und 1 oben. Damit mischst du die beiden Farben.
% groesse 240,135
% pixel 0.5,0.5 r>240 g>220 | In der Mitte steht die Sonne
% pixel 0.02,0.5 r>200 g>100 b<110 | Am Horizont ist es orange
% pixel 0.5,0.01 r<110 b>70 | Oben ist es dunkelblau
## Eine Kugel treffen
Wo trifft ein Strahl eine Kugel? Punkte auf der Kugel haben alle den Abstand `r` zur Mitte. Setzt man den Strahl ein, entsteht eine quadratische Gleichung. Ist das unter der Wurzel negativ, geht der Strahl vorbei. Sonst ist der **kleinere** Wert die Vorderseite.

Die **Normale** ist der Pfeil, der senkrecht aus der Oberfläche zeigt. Bei der Kugel: vom Mittelpunkt zum Treffer.
```demo
#include <cmath>
#include <iostream>
using namespace std;

struct Vec {
    double x = 0, y = 0, z = 0;
    Vec operator+(Vec o) const { return {x + o.x, y + o.y, z + o.z}; }
    Vec operator-(Vec o) const { return {x - o.x, y - o.y, z - o.z}; }
    Vec operator*(double k) const { return {x * k, y * k, z * k}; }
};
double punkt(Vec a, Vec b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
Vec norm(Vec v) { return v * (1 / sqrt(punkt(v, v))); }

double treffer(Vec start, Vec richtung, Vec mitte, double r) {
    Vec d = start - mitte;
    double b = punkt(d, richtung), c = punkt(d, d) - r * r;
    double w = b * b - c;  //» Das unter der Wurzel
    if (w < 0) return -1;  //» Vorbei
    return -b - sqrt(w);  //» Entfernung bis zur Vorderseite
}

int main() {
    int b = 240, h = 135;
    cout << "P3\n" << b << " " << h << "\n255\n";
    for (int y = 0; y < h; y++) {
        for (int x = 0; x < b; x++) {
            Vec r = norm({((x + 0.5) / b * 2 - 1) * b / h, 1 - (y + 0.5) / h * 2, -1.5});
            Vec f = {0.75, 0.85, 1};
            double t = treffer({0, 0, 0}, r, {0, 0, -3}, 1);
            if (t > 0) {
                Vec n = norm(r * t - Vec{0, 0, -3});  //» Normale: von der Mitte zum Treffer
                f = (n + Vec{1, 1, 1}) * 0.5;  //» Richtung als Farbe zeigen
            }
            cout << int(f.x * 255) << " " << int(f.y * 255) << " " << int(f.z * 255) << "\n";
        }
    }
}
```
?? Was bedeutet ein negativer Wert unter der Wurzel?
+ Der Strahl verfehlt die Kugel
- Die Kugel ist zu groß
- Der Strahl ist in der Kugel
= Aus einer negativen Zahl gibt es keine Wurzel, also keinen Treffer.
!! Zeichne **drei** Kugeln aus einem `vector`, jede mit eigener Farbe. Sichtbar ist immer die **nächste** (kleinstes `t` über 0). Mittelpunkte und Farben stehen schon da.
```start
#include <cmath>
#include <iostream>
#include <vector>
using namespace std;

struct Vec {
    double x = 0, y = 0, z = 0;
    Vec operator+(Vec o) const { return {x + o.x, y + o.y, z + o.z}; }
    Vec operator-(Vec o) const { return {x - o.x, y - o.y, z - o.z}; }
    Vec operator*(double k) const { return {x * k, y * k, z * k}; }
};
double punkt(Vec a, Vec b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
Vec norm(Vec v) { return v * (1 / sqrt(punkt(v, v))); }

struct Kugel {
    Vec mitte;
    double r;
    Vec farbe;
};

double treffer(Vec start, Vec richtung, const Kugel& k) {
    Vec d = start - k.mitte;
    double b = punkt(d, richtung), c = punkt(d, d) - k.r * k.r;
    double w = b * b - c;
    if (w < 0) return -1;
    return -b - sqrt(w);
}

int main() {
    vector<Kugel> kugeln = {
        {{0, 0, -4}, 1, {0.9, 0.25, 0.2}},
        {{-1.2, 0.2, -5}, 1, {0.2, 0.65, 0.35}},
        {{0.7, -0.3, -3}, 0.5, {0.2, 0.35, 0.85}}};
    int b = 240, h = 135;
    cout << "P3\n" << b << " " << h << "\n255\n";
    for (int y = 0; y < h; y++) {
        for (int x = 0; x < b; x++) {
            Vec r = norm({((x + 0.5) / b * 2 - 1) * b / h, 1 - (y + 0.5) / h * 2, -1.5});
            Vec f = {0.85, 0.9, 0.95};

            cout << int(f.x * 255) << " " << int(f.y * 255) << " " << int(f.z * 255) << "\n";
        }
    }
}
```
```loesung
#include <cmath>
#include <iostream>
#include <vector>
using namespace std;

struct Vec {
    double x = 0, y = 0, z = 0;
    Vec operator+(Vec o) const { return {x + o.x, y + o.y, z + o.z}; }
    Vec operator-(Vec o) const { return {x - o.x, y - o.y, z - o.z}; }
    Vec operator*(double k) const { return {x * k, y * k, z * k}; }
};
double punkt(Vec a, Vec b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
Vec norm(Vec v) { return v * (1 / sqrt(punkt(v, v))); }

struct Kugel {
    Vec mitte;
    double r;
    Vec farbe;
};

double treffer(Vec start, Vec richtung, const Kugel& k) {
    Vec d = start - k.mitte;
    double b = punkt(d, richtung), c = punkt(d, d) - k.r * k.r;
    double w = b * b - c;
    if (w < 0) return -1;
    return -b - sqrt(w);
}

int main() {
    vector<Kugel> kugeln = {
        {{0, 0, -4}, 1, {0.9, 0.25, 0.2}},
        {{-1.2, 0.2, -5}, 1, {0.2, 0.65, 0.35}},
        {{0.7, -0.3, -3}, 0.5, {0.2, 0.35, 0.85}}};
    int b = 240, h = 135;
    cout << "P3\n" << b << " " << h << "\n255\n";
    for (int y = 0; y < h; y++) {
        for (int x = 0; x < b; x++) {
            Vec r = norm({((x + 0.5) / b * 2 - 1) * b / h, 1 - (y + 0.5) / h * 2, -1.5});
            Vec f = {0.85, 0.9, 0.95};
            double nah = 1e9;
            for (const Kugel& k : kugeln) {
                double t = treffer({0, 0, 0}, r, k);
                if (t > 0 && t < nah) {
                    nah = t;
                    f = k.farbe;
                }
            }
            cout << int(f.x * 255) << " " << int(f.y * 255) << " " << int(f.z * 255) << "\n";
        }
    }
}
```
* Merke dir `double nah = 1e9;` und nimm eine Kugel nur, wenn ihr `t` kleiner ist.
% groesse 240,135
% pixel 0.5,0.4 r>200 g<100 | Die rote Kugel ist in der Mitte
% pixel 0.57,0.575 b>180 r<90 | Die blaue liegt vor der roten
% pixel 0.34,0.47 g>140 r<90 | Links ist die grüne
% pixel 0.03,0.05 r>200 g>200 | Der Hintergrund ist hell
## Licht und Schatten
Eine Fläche ist hell, wenn sie zum Licht zeigt. Das misst das **Punktprodukt** aus Normale und Lichtrichtung: 1 heißt genau hin, 0 heißt seitlich. Für Schatten schickst du vom Treffer einen zweiten Strahl zum Licht. Trifft er etwas, liegt die Stelle im Schatten. Starte ihn ein winziges Stück über der Fläche, sonst trifft er sie selbst.
```demo
#include <algorithm>
#include <cmath>
#include <iostream>
using namespace std;

struct Vec {
    double x = 0, y = 0, z = 0;
    Vec operator+(Vec o) const { return {x + o.x, y + o.y, z + o.z}; }
    Vec operator-(Vec o) const { return {x - o.x, y - o.y, z - o.z}; }
    Vec operator*(double k) const { return {x * k, y * k, z * k}; }
};
double punkt(Vec a, Vec b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
Vec norm(Vec v) { return v * (1 / sqrt(punkt(v, v))); }
double treffer(Vec s, Vec r, Vec m, double rad) {
    Vec d = s - m; double b = punkt(d, r), w = b * b - punkt(d, d) + rad * rad;
    return w < 0 ? -1 : -b - sqrt(w);
}

int main() {
    Vec licht = norm({1, 1, 0.7});  //» Richtung zur Sonne
    int b = 240, h = 135;
    cout << "P3\n" << b << " " << h << "\n255\n";
    for (int y = 0; y < h; y++) {
        for (int x = 0; x < b; x++) {
            Vec r = norm({((x + 0.5) / b * 2 - 1) * b / h, 1 - (y + 0.5) / h * 2, -1.5});
            Vec f = {0.1, 0.12, 0.18};
            double t = treffer({0, 0, 0}, r, {0, 0, -3}, 1);
            if (t > 0) {
                Vec n = norm(r * t - Vec{0, 0, -3});
                double hell = max(0.0, punkt(n, licht));  //» Zeigt die Fläche zum Licht?
                f = Vec{0.95, 0.6, 0.25} * (0.12 + 0.88 * hell);  //» Ein bisschen Grundlicht bleibt immer
            }
            cout << int(f.x * 255) << " " << int(f.y * 255) << " " << int(f.z * 255) << "\n";
        }
    }
}
```
?? Die Fläche zeigt vom Licht weg. Was macht `max(0.0, ...)`?
+ Es verhindert negatives Licht, dort ist es einfach dunkel
- Es macht sie weiß
- Es dreht die Fläche um
= Das Punktprodukt wäre dort kleiner als 0.
!! Stelle die Kugel auf einen Boden bei `y = -1` und gib ihr einen Schatten. Boden treffen: `t = (-1 - start.y) / r.y`, gültig wenn `r.y < 0`. Der Boden ist hellgrau (0.8), im Schatten mal 0.35.
```start
#include <algorithm>
#include <cmath>
#include <iostream>
using namespace std;

struct Vec {
    double x = 0, y = 0, z = 0;
    Vec operator+(Vec o) const { return {x + o.x, y + o.y, z + o.z}; }
    Vec operator-(Vec o) const { return {x - o.x, y - o.y, z - o.z}; }
    Vec operator*(double k) const { return {x * k, y * k, z * k}; }
};
double punkt(Vec a, Vec b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
Vec norm(Vec v) { return v * (1 / sqrt(punkt(v, v))); }
double treffer(Vec s, Vec r, Vec m, double rad) {
    Vec d = s - m; double b = punkt(d, r), w = b * b - punkt(d, d) + rad * rad;
    return w < 0 ? -1 : -b - sqrt(w);
}

const Vec MITTE = {-0.4, 0, -4};
const Vec LICHT = norm({-1, 1.4, 0.6});

Vec farbe(Vec start, Vec r) {
    double t = treffer(start, r, MITTE, 1);
    if (t > 0) {
        Vec n = norm(start + r * t - MITTE);
        return Vec{0.9, 0.3, 0.25} * (0.15 + 0.85 * max(0.0, punkt(n, LICHT)));
    }

    return {0.6, 0.78, 0.95};
}

int main() {
    int b = 240, h = 135;
    cout << "P3\n" << b << " " << h << "\n255\n";
    for (int y = 0; y < h; y++) {
        for (int x = 0; x < b; x++) {
            Vec f = farbe({0, 0.5, 0}, norm({((x + 0.5) / b * 2 - 1) * b / h, 0.8 - (y + 0.5) / h * 2, -1.8}));
            cout << int(f.x * 255) << " " << int(f.y * 255) << " " << int(f.z * 255) << "\n";
        }
    }
}
```
```loesung
#include <algorithm>
#include <cmath>
#include <iostream>
using namespace std;

struct Vec {
    double x = 0, y = 0, z = 0;
    Vec operator+(Vec o) const { return {x + o.x, y + o.y, z + o.z}; }
    Vec operator-(Vec o) const { return {x - o.x, y - o.y, z - o.z}; }
    Vec operator*(double k) const { return {x * k, y * k, z * k}; }
};
double punkt(Vec a, Vec b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
Vec norm(Vec v) { return v * (1 / sqrt(punkt(v, v))); }
double treffer(Vec s, Vec r, Vec m, double rad) {
    Vec d = s - m; double b = punkt(d, r), w = b * b - punkt(d, d) + rad * rad;
    return w < 0 ? -1 : -b - sqrt(w);
}

const Vec MITTE = {-0.4, 0, -4};
const Vec LICHT = norm({-1, 1.4, 0.6});

Vec farbe(Vec start, Vec r) {
    double t = treffer(start, r, MITTE, 1);
    if (t > 0) {
        Vec n = norm(start + r * t - MITTE);
        return Vec{0.9, 0.3, 0.25} * (0.15 + 0.85 * max(0.0, punkt(n, LICHT)));
    }
    if (r.y < 0) {
        Vec p = start + r * ((-1 - start.y) / r.y);
        bool schatten = treffer(p + Vec{0, 0.001, 0}, LICHT, MITTE, 1) > 0;
        double hell = schatten ? 0.8 * 0.35 : 0.8;
        return {hell, hell, hell};
    }
    return {0.6, 0.78, 0.95};
}

int main() {
    int b = 240, h = 135;
    cout << "P3\n" << b << " " << h << "\n255\n";
    for (int y = 0; y < h; y++) {
        for (int x = 0; x < b; x++) {
            Vec f = farbe({0, 0.5, 0}, norm({((x + 0.5) / b * 2 - 1) * b / h, 0.8 - (y + 0.5) / h * 2, -1.8}));
            cout << int(f.x * 255) << " " << int(f.y * 255) << " " << int(f.z * 255) << "\n";
        }
    }
}
```
* Treffpunkt: `Vec p = start + r * ((-1 - start.y) / r.y);`
* Schatten: `treffer(p + Vec{0, 0.001, 0}, LICHT, MITTE, 1) > 0`
% groesse 240,135
% pixel 0.05,0.95 r>190 g>190 b>190 | Der Boden ist hell
% pixel 0.63,0.76 r<90 g<90 | Rechts neben der Kugel liegt ihr Schatten
% pixel 0.42,0.45 r>150 g<120 | Die Kugel leuchtet rot
% pixel 0.95,0.05 b>200 r<190 | Oben ist Himmel
## Spiegel
Ein Spiegel ist ein Strahl, der abprallt: Die Richtung wird an der Normale umgeklappt, `r - n * 2 * punkt(r, n)`. Dann fragst du dieselbe Funktion nach der Farbe, die der neue Strahl sieht. Das ist **Rekursion**. Damit zwei Spiegel sich nicht ewig ansehen, zählst du die Tiefe mit.
```demo
#include <cmath>
#include <iostream>
using namespace std;

struct Vec {
    double x = 0, y = 0, z = 0;
    Vec operator+(Vec o) const { return {x + o.x, y + o.y, z + o.z}; }
    Vec operator-(Vec o) const { return {x - o.x, y - o.y, z - o.z}; }
    Vec operator*(double k) const { return {x * k, y * k, z * k}; }
};
double punkt(Vec a, Vec b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
Vec norm(Vec v) { return v * (1 / sqrt(punkt(v, v))); }
double treffer(Vec s, Vec r, Vec m, double rad) {
    Vec d = s - m; double b = punkt(d, r), w = b * b - punkt(d, d) + rad * rad;
    return w < 0 ? -1 : -b - sqrt(w);
}

Vec farbe(Vec s, Vec r, int tiefe) {
    double t = treffer(s, r, {0, 0, -3}, 1);
    if (t > 0.001 && tiefe > 0) {
        Vec p = s + r * t, n = norm(p - Vec{0, 0, -3});
        Vec ab = r - n * (2 * punkt(r, n));  //» Abgeprallter Strahl
        return farbe(p, ab, tiefe - 1) * 0.9;  //» Was sieht der neue Strahl?
    }
    if (r.y < 0) {
        Vec p = s + r * ((-1 - s.y) / r.y);
        bool dunkel = (int(floor(p.x)) + int(floor(p.z))) & 1;  //» Schachbrett
        return dunkel ? Vec{0.15, 0.3, 0.35} : Vec{0.95, 0.9, 0.8};
    }
    return Vec{1, 0.85, 0.7} * (1 - r.y) + Vec{0.3, 0.5, 0.85} * r.y;
}

int main() {
    int b = 320, h = 180;
    cout << "P3\n" << b << " " << h << "\n255\n";
    for (int y = 0; y < h; y++) {
        for (int x = 0; x < b; x++) {
            Vec f = farbe({0, 0.2, 0}, norm({((x + 0.5) / b * 2 - 1) * b / h, 1 - (y + 0.5) / h * 2, -1.5}), 4);
            cout << int(f.x * 255) << " " << int(f.y * 255) << " " << int(f.z * 255) << "\n";
        }
    }
}
```
?? Wozu dient `tiefe`?
+ Es begrenzt, wie oft ein Strahl abprallt
- Es macht das Bild schärfer
- Es ist die Entfernung zur Kugel
= Zwei Spiegel gegenüber würden sonst nie fertig.
!! Mische: Die Kugel soll zu 60 Prozent spiegeln und zu 40 Prozent ihre eigene, beleuchtete Farbe zeigen (Gold: `1, 0.75, 0.3`). Das Licht ist `LICHT`.
```start
#include <algorithm>
#include <cmath>
#include <iostream>
using namespace std;

struct Vec {
    double x = 0, y = 0, z = 0;
    Vec operator+(Vec o) const { return {x + o.x, y + o.y, z + o.z}; }
    Vec operator-(Vec o) const { return {x - o.x, y - o.y, z - o.z}; }
    Vec operator*(double k) const { return {x * k, y * k, z * k}; }
};
double punkt(Vec a, Vec b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
Vec norm(Vec v) { return v * (1 / sqrt(punkt(v, v))); }
double treffer(Vec s, Vec r, Vec m, double rad) {
    Vec d = s - m; double b = punkt(d, r), w = b * b - punkt(d, d) + rad * rad;
    return w < 0 ? -1 : -b - sqrt(w);
}
const Vec LICHT = norm({-1, 1, 0.8});

Vec farbe(Vec s, Vec r, int tiefe) {
    double t = treffer(s, r, {0, 0, -3}, 1);
    if (t > 0.001 && tiefe > 0) {
        Vec p = s + r * t, n = norm(p - Vec{0, 0, -3});
        return {0, 0, 0};
    }
    if (r.y < 0) {
        Vec p = s + r * ((-1 - s.y) / r.y);
        bool dunkel = (int(floor(p.x)) + int(floor(p.z))) & 1;
        return dunkel ? Vec{0.2, 0.2, 0.25} : Vec{0.9, 0.9, 0.9};
    }
    return Vec{1, 1, 1} * (1 - r.y) + Vec{0.3, 0.55, 0.9} * r.y;
}

int main() {
    int b = 320, h = 180;
    cout << "P3\n" << b << " " << h << "\n255\n";
    for (int y = 0; y < h; y++) {
        for (int x = 0; x < b; x++) {
            Vec f = farbe({0, 0.2, 0}, norm({((x + 0.5) / b * 2 - 1) * b / h, 1 - (y + 0.5) / h * 2, -1.5}), 4);
            cout << int(f.x * 255) << " " << int(f.y * 255) << " " << int(f.z * 255) << "\n";
        }
    }
}
```
```loesung
#include <algorithm>
#include <cmath>
#include <iostream>
using namespace std;

struct Vec {
    double x = 0, y = 0, z = 0;
    Vec operator+(Vec o) const { return {x + o.x, y + o.y, z + o.z}; }
    Vec operator-(Vec o) const { return {x - o.x, y - o.y, z - o.z}; }
    Vec operator*(double k) const { return {x * k, y * k, z * k}; }
};
double punkt(Vec a, Vec b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
Vec norm(Vec v) { return v * (1 / sqrt(punkt(v, v))); }
double treffer(Vec s, Vec r, Vec m, double rad) {
    Vec d = s - m; double b = punkt(d, r), w = b * b - punkt(d, d) + rad * rad;
    return w < 0 ? -1 : -b - sqrt(w);
}
const Vec LICHT = norm({-1, 1, 0.8});

Vec farbe(Vec s, Vec r, int tiefe) {
    double t = treffer(s, r, {0, 0, -3}, 1);
    if (t > 0.001 && tiefe > 0) {
        Vec p = s + r * t, n = norm(p - Vec{0, 0, -3});
        Vec spiegel = farbe(p, r - n * (2 * punkt(r, n)), tiefe - 1);
        Vec eigen = Vec{1, 0.75, 0.3} * (0.15 + 0.85 * max(0.0, punkt(n, LICHT)));
        return spiegel * 0.6 + eigen * 0.4;
    }
    if (r.y < 0) {
        Vec p = s + r * ((-1 - s.y) / r.y);
        bool dunkel = (int(floor(p.x)) + int(floor(p.z))) & 1;
        return dunkel ? Vec{0.2, 0.2, 0.25} : Vec{0.9, 0.9, 0.9};
    }
    return Vec{1, 1, 1} * (1 - r.y) + Vec{0.3, 0.55, 0.9} * r.y;
}

int main() {
    int b = 320, h = 180;
    cout << "P3\n" << b << " " << h << "\n255\n";
    for (int y = 0; y < h; y++) {
        for (int x = 0; x < b; x++) {
            Vec f = farbe({0, 0.2, 0}, norm({((x + 0.5) / b * 2 - 1) * b / h, 1 - (y + 0.5) / h * 2, -1.5}), 4);
            cout << int(f.x * 255) << " " << int(f.y * 255) << " " << int(f.z * 255) << "\n";
        }
    }
}
```
* Berechne `spiegel` und `eigen` getrennt und gib `spiegel * 0.6 + eigen * 0.4` zurück.
% groesse 320,180
% pixel 0.45,0.35 r>150 g>130 | Oben auf der Kugel spiegelt sich der Himmel
% pixel 0.6,0.8 r>20 r<215 b<200 | Unten mischt sich der Boden mit Gold
% code /farbe\s*\([^;]*tiefe\s*-\s*1/ | Der gespiegelte Strahl ruft `farbe` mit `tiefe - 1` auf
### Der Raytracer | gross
!! Das Meisterstück: ein Raytracer, dessen Bild fast wie ein Foto aussieht. Er benutzt **Path Tracing**: Matte Flächen werfen den Strahl in eine zufällige Richtung zurück, und du mittelst viele Strahlen pro Bildpunkt. Weiche Schatten und farbiges Licht entstehen dabei von selbst.
~ Bild 320 mal 180, mindestens 5 Kugeln auf einem Boden (eine riesige Kugel reicht als Boden)
~ Drei Materialien: matt, Metall (spiegelt, etwas rau) und Glas (bricht das Licht)
~ Himmel mit Sonne als Lichtquelle
~ Mindestens 24 Strahlen pro Bildpunkt, leicht versetzt. Das glättet auch die Kanten
~ Höchstens 8 Abpraller. Am Ende die Wurzel aus jedem Farbwert ziehen (Gamma), sonst ist es zu dunkel
~ Rechnen dauert ein paar Sekunden, das ist normal
```start
#include <algorithm>
#include <cmath>
#include <iostream>
#include <vector>
using namespace std;

struct Vec {
    double x = 0, y = 0, z = 0;
    Vec operator+(Vec o) const { return {x + o.x, y + o.y, z + o.z}; }
    Vec operator-(Vec o) const { return {x - o.x, y - o.y, z - o.z}; }
    Vec operator*(double k) const { return {x * k, y * k, z * k}; }
    Vec operator*(Vec o) const { return {x * o.x, y * o.y, z * o.z}; }  // Farbe mal Farbe
};
double punkt(Vec a, Vec b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
Vec norm(Vec v) { return v * (1 / sqrt(punkt(v, v))); }

// schneller Zufall von 0 bis 1
unsigned saat = 12345;
double zufall() {
    saat ^= saat << 13; saat ^= saat >> 17; saat ^= saat << 5;
    return saat / 4294967296.0;
}

enum Material { MATT, METALL, GLAS };
struct Kugel {
    Vec mitte;
    double r;
    Vec farbe;
    Material material;
};

int main() {
    int b = 320, h = 180;
    cout << "P3\n" << b << " " << h << "\n255\n";
}
```
```loesung
#include <algorithm>
#include <cmath>
#include <iostream>
#include <vector>
using namespace std;

struct Vec {
    double x = 0, y = 0, z = 0;
    Vec operator+(Vec o) const { return {x + o.x, y + o.y, z + o.z}; }
    Vec operator-(Vec o) const { return {x - o.x, y - o.y, z - o.z}; }
    Vec operator*(double k) const { return {x * k, y * k, z * k}; }
    Vec operator*(Vec o) const { return {x * o.x, y * o.y, z * o.z}; }  // Farbe mal Farbe
};
double punkt(Vec a, Vec b) { return a.x * b.x + a.y * b.y + a.z * b.z; }
Vec norm(Vec v) { return v * (1 / sqrt(punkt(v, v))); }
Vec kreuz(Vec a, Vec b) { return {a.y * b.z - a.z * b.y, a.z * b.x - a.x * b.z, a.x * b.y - a.y * b.x}; }

// schneller Zufall von 0 bis 1
unsigned saat = 12345;
double zufall() {
    saat ^= saat << 13; saat ^= saat >> 17; saat ^= saat << 5;
    return saat / 4294967296.0;
}
Vec zufallsrichtung() {
    while (true) {
        Vec v = {zufall() * 2 - 1, zufall() * 2 - 1, zufall() * 2 - 1};
        double l = punkt(v, v);
        if (l < 1 && l > 0.001) return v * (1 / sqrt(l));
    }
}

enum Material { MATT, METALL, GLAS };
struct Kugel {
    Vec mitte;
    double r;
    Vec farbe;
    Material material;
    double rau = 0;
};

const vector<Kugel> SZENE = {
    {{0, -1000, 0}, 1000, {0.55, 0.52, 0.47}, MATT},
    {{0, 1, 0}, 1, {1, 1, 1}, GLAS},
    {{-2.3, 1, -0.6}, 1, {0.75, 0.24, 0.16}, MATT},
    {{2.2, 1, -0.4}, 1, {0.95, 0.78, 0.5}, METALL, 0.04},
    {{0.95, 0.35, 1.5}, 0.35, {0.12, 0.35, 0.62}, MATT},
    {{-0.9, 0.3, 1.7}, 0.3, {0.9, 0.9, 0.92}, METALL, 0.25},
    {{-3.2, 0.4, 1.3}, 0.4, {0.95, 0.72, 0.2}, MATT},
    {{0.1, 0.22, 2.2}, 0.22, {0.2, 0.55, 0.32}, MATT},
    {{3.3, 0.3, 1.4}, 0.3, {0.9, 0.5, 0.55}, METALL, 0.1},
    {{-1.1, 0.75, -2.9}, 0.75, {0.3, 0.6, 0.65}, MATT}};
const Vec SONNE = norm({-0.7, 0.75, 0.5});

Vec himmel(Vec r) {
    double t = max(0.0, r.y);
    Vec f = Vec{0.92, 0.9, 0.86} * (1 - t) + Vec{0.25, 0.45, 0.8} * t;
    double s = punkt(r, SONNE);
    if (s > 0.92) f = f + Vec{1, 0.82, 0.6} * 3.6;  // die Sonne selbst, sehr hell
    return f;
}

Vec verfolge(Vec start, Vec r) {
    Vec licht = {1, 1, 1};  // wie viel Farbe unterwegs übrig bleibt
    for (int tiefe = 0; tiefe < 8; tiefe++) {
        const Kugel* k = nullptr;
        double nah = 1e9;
        for (const Kugel& q : SZENE) {
            Vec d = start - q.mitte;
            double b = punkt(d, r), w = b * b - punkt(d, d) + q.r * q.r;
            if (w < 0) continue;
            double t = -b - sqrt(w);
            if (t < 0.001) t = -b + sqrt(w);  // von innen, wichtig für Glas
            if (t > 0.001 && t < nah) { nah = t; k = &q; }
        }
        if (!k) return licht * himmel(r);

        Vec p = start + r * nah;
        Vec n = (p - k->mitte) * (1 / k->r);
        licht = licht * k->farbe;
        if (k->material == MATT) {
            r = norm(n + zufallsrichtung() * 0.999);
        } else if (k->material == METALL) {
            r = norm(r - n * (2 * punkt(r, n)) + zufallsrichtung() * k->rau);
            if (punkt(r, n) < 0) return {0, 0, 0};
        } else {
            bool hinein = punkt(r, n) < 0;
            if (!hinein) n = n * -1;
            double eta = hinein ? 1 / 1.5 : 1.5;
            double c = -punkt(r, n), s2 = eta * eta * (1 - c * c);
            double r0 = 0.04, spiegelt = r0 + (1 - r0) * pow(1 - c, 5);  // flach gesehen spiegelt Glas stärker
            if (s2 > 1 || zufall() < spiegelt) r = r + n * (2 * c);
            else r = norm(r * eta + n * (eta * c - sqrt(1 - s2)));
        }
        start = p;
    }
    return {0, 0, 0};
}

int main() {
    int b = 320, h = 180, strahlen = 64;
    Vec auge = {0.6, 1.7, 7.2}, ziel = {0, 0.75, 0};
    Vec vor = norm(ziel - auge), rechts = norm(kreuz(vor, {0, 1, 0})), hoch = kreuz(rechts, vor);
    cout << "P3\n" << b << " " << h << "\n255\n";
    for (int y = 0; y < h; y++) {
        for (int x = 0; x < b; x++) {
            Vec f;
            for (int i = 0; i < strahlen; i++) {
                double u = ((x + zufall()) / b * 2 - 1) * b / h, v = 1 - (y + zufall()) / h * 2;
                f = f + verfolge(auge, norm(vor * 2.6 + rechts * u + hoch * v));
            }
            f = f * (1.0 / strahlen);
            auto gamma = [](double c) { return int(255 * sqrt(clamp(c, 0.0, 1.0))); };
            cout << gamma(f.x) << " " << gamma(f.y) << " " << gamma(f.z) << "\n";
        }
    }
}
```
* Geh in Schritten vor: erst nur matte Kugeln mit einem Strahl, dann viele Strahlen, dann Metall, zum Schluss Glas.
* Matt: neue Richtung ist `norm(n + zufallsrichtung())`. Metall: abprallen plus etwas Zufall mal Rauheit.
* Glas: Fällt der Strahl flach ein, spiegelt es stärker. Das berechnet `r0 + (1 - r0) * pow(1 - c, 5)`.
% groesse 320,180
% code /METALL[\s\S]*GLAS/ | Drei Materialien
% code /zufall/ | Zufall für weiches Licht
% code /sqrt\s*\(|pow\s*\(/ | Gamma-Korrektur
% pixel 0.5,0.02 b>120 | Oben ist Himmel
% pixel 0.5,0.97 r>40 | Unten ist Boden mit Licht

# Welten in 3D | art 3d
Mit raylib durch eigene Räume laufen, rollen und fahren.
## Kamera ab
In 3D hat alles drei Zahlen: `x` nach rechts, `y` nach **oben**, `z` zu dir hin. Eine `Camera3D` sagt, von wo du schaust (`position`) und wohin (`target`). Alles zwischen `BeginMode3D` und `EndMode3D` steht in der Welt, alles danach liegt flach davor.
```demo
#include "raylib.h"

int main() {
    InitWindow(800, 450, "Erste Welt");
    SetTargetFPS(60);
    Camera3D kamera = {{0, 5, 11}, {0, 1, 0}, {0, 1, 0}, 45, CAMERA_PERSPECTIVE};  //» Ort, Blickziel, oben, Blickwinkel
    while (!WindowShouldClose()) {
        UpdateCamera(&kamera, CAMERA_ORBITAL);  //» Kreist um das Ziel
        BeginDrawing();
        ClearBackground(SKYBLUE);
        BeginMode3D(kamera);
        DrawPlane({0, 0, 0}, {30, 30}, GREEN);  //» Boden: Mitte und Größe
        DrawCube({-2.5, 1, 0}, 2, 2, 2, ORANGE);  //» Mitte, Breite, Höhe, Tiefe
        DrawSphere({0.5, 1, 0}, 1, RED);
        DrawCylinder({3.5, 0, 0}, 0.7, 0.7, 2.5, 24, PURPLE);  //» Ort ist hier die Unterseite
        EndMode3D();
        DrawText("3D in C++", 20, 20, 30, WHITE);  //» Liegt flach vor der Welt
        EndDrawing();
    }
    CloseWindow();
}
```
?? Ein Würfel ist 2 hoch und soll auf dem Boden stehen. Welches `y` hat er?
- 0
+ 1
- 2
= Der Ort ist die Mitte, also die halbe Höhe.
!! Baue ein Haus mit Dach und mindestens drei Bäumen auf einer Wiese. Ein Dach ist zum Beispiel ein Zylinder, der oben Radius 0 hat.
```start
#include "raylib.h"

void baum(float x, float z) {

}

int main() {
    InitWindow(800, 450, "Haus");
    SetTargetFPS(60);
    Camera3D kamera = {{7, 6, 13}, {0, 1.5, 0}, {0, 1, 0}, 45, CAMERA_PERSPECTIVE};
    while (!WindowShouldClose()) {
        BeginDrawing();
        ClearBackground(SKYBLUE);
        BeginMode3D(kamera);
        DrawPlane({0, 0, 0}, {60, 60}, {96, 150, 78, 255});

        EndMode3D();
        EndDrawing();
    }
    CloseWindow();
}
```
```loesung
#include "raylib.h"

void baum(float x, float z) {
    DrawCylinder({x, 0, z}, 0.22, 0.28, 1.4, 12, {110, 78, 52, 255});
    DrawCylinder({x, 1.1, z}, 0, 1.2, 1.7, 16, {46, 98, 62, 255});
    DrawCylinder({x, 2.0, z}, 0, 0.9, 1.5, 16, {58, 118, 72, 255});
}

int main() {
    InitWindow(800, 450, "Haus");
    SetTargetFPS(60);
    Camera3D kamera = {{7, 6, 13}, {0, 1.5, 0}, {0, 1, 0}, 45, CAMERA_PERSPECTIVE};
    while (!WindowShouldClose()) {
        BeginDrawing();
        ClearBackground(SKYBLUE);
        BeginMode3D(kamera);
        DrawPlane({0, 0, 0}, {60, 60}, {96, 150, 78, 255});
        DrawCube({0, 1.4, 0}, 4.4, 2.8, 3.6, {238, 224, 196, 255});
        DrawCylinder({0, 2.8, 0}, 0, 3.6, 2.2, 4, {176, 66, 52, 255});
        DrawCube({0, 0.9, 1.82}, 0.9, 1.8, 0.1, {112, 72, 48, 255});
        DrawCube({-1.4, 1.6, 1.82}, 0.8, 0.8, 0.1, {150, 200, 226, 255});
        DrawCube({1.4, 1.6, 1.82}, 0.8, 0.8, 0.1, {150, 200, 226, 255});
        DrawCube({1.5, 4.1, -0.4}, 0.5, 1.6, 0.5, {140, 84, 70, 255});
        baum(-4.5, 1);
        baum(-5.6, -2.4);
        baum(4.8, -2.6);
        baum(-3.2, -4);
        baum(6.4, 0.6);
        EndMode3D();
        EndDrawing();
    }
    CloseWindow();
}
```
* Schreib das Zeichnen eines Baums einmal in `baum(x, z)` und rufe es mehrmals auf.
% form objekt>=9 | Haus und Bäume sind da
% code /baum\s*\([^)]*\)\s*;[\s\S]*baum\s*\([^)]*\)\s*;[\s\S]*baum\s*\([^)]*\)\s*;/ | Mindestens drei Bäume
## Eine Kamera, die folgt
Für ein Spiel folgt die Kamera der Figur mit festem Abstand. Schön weich wird es, wenn sie in jedem Bild nur einen **Teil** des Weges aufholt: `Lerp(a, b, 0.1)` geht 10 Prozent von a nach b.
```demo
#include "raylib.h"
#include "raymath.h"

int main() {
    InitWindow(800, 450, "Verfolger");
    SetTargetFPS(60);
    Vector3 ort = {0, 0.5, 0};
    Camera3D kamera = {{0, 6, 10}, ort, {0, 1, 0}, 50, CAMERA_PERSPECTIVE};
    while (!WindowShouldClose()) {
        float s = 7 * GetFrameTime();
        if (IsKeyDown(KEY_W)) ort.z -= s;  //» Von der Kamera weg ist minus z
        if (IsKeyDown(KEY_S)) ort.z += s;
        if (IsKeyDown(KEY_A)) ort.x -= s;
        if (IsKeyDown(KEY_D)) ort.x += s;
        kamera.target = Vector3Lerp(kamera.target, ort, 0.12f);  //» Weich hinterher
        kamera.position = Vector3Add(kamera.target, {0, 6, 10});  //» Immer gleicher Abstand
        BeginDrawing();
        ClearBackground(SKYBLUE);
        BeginMode3D(kamera);
        DrawPlane({0, 0, 0}, {80, 80}, BEIGE);
        for (int i = -4; i <= 4; i++) DrawCube({i * 6.0f, 1, -8}, 1, 2, 1, BROWN);
        DrawSphere(ort, 0.5, RED);
        EndMode3D();
        EndDrawing();
    }
    CloseWindow();
}
```
?? Was bewirkt ein kleinerer Wert bei `Lerp`, etwa 0.02?
+ Die Kamera folgt träger
- Die Kamera folgt schneller
- Das Bild wird kleiner
= Pro Bild holt sie nur 2 Prozent auf.
!! Lass die Figur mit der Leertaste springen (`vy = 8`, Schwerkraft 20, Boden bei `y = 0.5`), aber nur vom Boden aus. Zeig die Höhe als Text.
```start
#include "raylib.h"
#include "raymath.h"

int main() {
    InitWindow(800, 450, "Springer");
    SetTargetFPS(60);
    Vector3 ort = {0, 0.5, 0};
    float vy = 0;
    Camera3D kamera = {{0, 5, 9}, ort, {0, 1, 0}, 50, CAMERA_PERSPECTIVE};
    while (!WindowShouldClose()) {
        float dt = GetFrameTime();
        if (IsKeyDown(KEY_A)) ort.x -= 6 * dt;
        if (IsKeyDown(KEY_D)) ort.x += 6 * dt;

        BeginDrawing();
        ClearBackground(SKYBLUE);
        BeginMode3D(kamera);
        DrawPlane({0, 0, 0}, {60, 60}, {190, 200, 150, 255});
        DrawCube(ort, 1, 1, 1, MAROON);
        EndMode3D();
        DrawText(TextFormat("Hoehe %.1f", ort.y - 0.5f), 20, 20, 30, DARKGRAY);
        EndDrawing();
    }
    CloseWindow();
}
```
```loesung
#include "raylib.h"
#include "raymath.h"

int main() {
    InitWindow(800, 450, "Springer");
    SetTargetFPS(60);
    Vector3 ort = {0, 0.5, 0};
    float vy = 0;
    Camera3D kamera = {{0, 5, 9}, ort, {0, 1, 0}, 50, CAMERA_PERSPECTIVE};
    while (!WindowShouldClose()) {
        float dt = GetFrameTime();
        if (IsKeyDown(KEY_A)) ort.x -= 6 * dt;
        if (IsKeyDown(KEY_D)) ort.x += 6 * dt;
        if (IsKeyPressed(KEY_SPACE) && ort.y <= 0.5f) vy = 8;
        vy -= 20 * dt;
        ort.y += vy * dt;
        if (ort.y < 0.5f) {
            ort.y = 0.5f;
            vy = 0;
        }
        kamera.target = Vector3Lerp(kamera.target, ort, 0.1f);
        kamera.position = Vector3Add(kamera.target, {0, 5, 9});
        BeginDrawing();
        ClearBackground(SKYBLUE);
        BeginMode3D(kamera);
        DrawPlane({0, 0, 0}, {60, 60}, {190, 200, 150, 255});
        DrawCube(ort, 1, 1, 1, MAROON);
        EndMode3D();
        DrawText(TextFormat("Hoehe %.1f", ort.y - 0.5f), 20, 20, 30, DARKGRAY);
        EndDrawing();
    }
    CloseWindow();
}
```
* `if (IsKeyPressed(KEY_SPACE) && ort.y <= 0.5f) vy = 8;`
* Danach `vy -= 20 * dt; ort.y += vy * dt;` und den Boden prüfen.
% text /Hoehe 0\.0/ | Am Anfang steht sie auf dem Boden
% szene SPACE:10-13 frames:32
% text /Hoehe 1\.[3-7]/ | Die Leertaste lässt sie springen
% szene SPACE:10-13 frames:90
% text /Hoehe 0\.0\n?$/ | Sie landet wieder
% bild SPACE:10-13 frames:30
## Wände in 3D
Für Zusammenstöße packst du jedes Ding in eine unsichtbare Kiste, eine `BoundingBox` mit kleinster und größter Ecke. `CheckCollisionBoxes` sagt, ob sich zwei berühren. Der Trick gegen Festkleben: Bewege **erst x, dann z** und nimm jeden Schritt einzeln zurück, wenn er in eine Wand führt. So gleitet man an Wänden entlang.
```demo
#include "raylib.h"
#include <vector>
using namespace std;

BoundingBox kiste(Vector3 m, Vector3 g) {  //» Aus Mitte und Größe
    return {{m.x - g.x / 2, m.y - g.y / 2, m.z - g.z / 2}, {m.x + g.x / 2, m.y + g.y / 2, m.z + g.z / 2}};
}

int main() {
    InitWindow(800, 450, "Wand");
    SetTargetFPS(60);
    Vector3 ich = {-6, 0.5, 0}, wand = {2, 1, 0};
    Camera3D kamera = {{0, 9, 11}, {0, 0, 0}, {0, 1, 0}, 45, CAMERA_PERSPECTIVE};
    while (!WindowShouldClose()) {
        Vector3 neu = ich;
        neu.x += 3 * GetFrameTime();
        bool fest = CheckCollisionBoxes(kiste(neu, {1, 1, 1}), kiste(wand, {1, 2, 6}));
        if (!fest) ich = neu;  //» Nur gehen, wenn dort nichts ist
        BeginDrawing();
        ClearBackground(SKYBLUE);
        BeginMode3D(kamera);
        DrawPlane({0, 0, 0}, {24, 16}, LIGHTGRAY);
        DrawCube(wand, 1, 2, 6, fest ? RED : DARKGRAY);
        DrawCube(ich, 1, 1, 1, BLUE);
        EndMode3D();
        EndDrawing();
    }
    CloseWindow();
}
```
?? Warum bewegt man erst x und dann z?
+ Dann bleibt an einer Wand die andere Richtung frei
- Weil x wichtiger ist
- Damit es schneller läuft
= Schräg gegen eine Wand laufen heißt dann gleiten statt festkleben.
!! Schreibe `frei(ort)`, die prüft, ob die Figur dort keine der Wände berührt, und bewege sie mit WASD so, dass sie an Wänden entlanggleitet.
```start
#include "raylib.h"
#include <vector>
using namespace std;

BoundingBox kiste(Vector3 m, Vector3 g) {
    return {{m.x - g.x / 2, m.y - g.y / 2, m.z - g.z / 2}, {m.x + g.x / 2, m.y + g.y / 2, m.z + g.z / 2}};
}

struct Wand { Vector3 ort, groesse; };
vector<Wand> waende = {{{0, 1, -5}, {12, 2, 1}}, {{0, 1, 5}, {12, 2, 1}}, {{-6, 1, 0}, {1, 2, 11}}, {{6, 1, 0}, {1, 2, 11}}, {{2, 1, 0}, {1, 2, 5}}};

bool frei(Vector3 ort) {
    return true;
}

int main() {
    InitWindow(800, 450, "Raum");
    SetTargetFPS(60);
    Vector3 ich = {-3, 0.5, 0};
    Camera3D kamera = {{0, 14, 10}, {0, 0, 0}, {0, 1, 0}, 45, CAMERA_PERSPECTIVE};
    while (!WindowShouldClose()) {
        float s = 5 * GetFrameTime();

        BeginDrawing();
        ClearBackground({28, 32, 44, 255});
        BeginMode3D(kamera);
        DrawPlane({0, 0, 0}, {13, 11}, {120, 110, 100, 255});
        for (auto& w : waende) DrawCubeV(w.ort, w.groesse, {180, 170, 150, 255});
        DrawCube(ich, 1, 1, 1, ORANGE);
        EndMode3D();
        DrawText(TextFormat("x %.1f z %.1f", ich.x, ich.z), 20, 20, 24, WHITE);
        EndDrawing();
    }
    CloseWindow();
}
```
```loesung
#include "raylib.h"
#include <vector>
using namespace std;

BoundingBox kiste(Vector3 m, Vector3 g) {
    return {{m.x - g.x / 2, m.y - g.y / 2, m.z - g.z / 2}, {m.x + g.x / 2, m.y + g.y / 2, m.z + g.z / 2}};
}

struct Wand { Vector3 ort, groesse; };
vector<Wand> waende = {{{0, 1, -5}, {12, 2, 1}}, {{0, 1, 5}, {12, 2, 1}}, {{-6, 1, 0}, {1, 2, 11}}, {{6, 1, 0}, {1, 2, 11}}, {{2, 1, 0}, {1, 2, 5}}};

bool frei(Vector3 ort) {
    for (auto& w : waende) {
        if (CheckCollisionBoxes(kiste(ort, {1, 1, 1}), kiste(w.ort, w.groesse))) return false;
    }
    return true;
}

int main() {
    InitWindow(800, 450, "Raum");
    SetTargetFPS(60);
    Vector3 ich = {-3, 0.5, 0};
    Camera3D kamera = {{0, 14, 10}, {0, 0, 0}, {0, 1, 0}, 45, CAMERA_PERSPECTIVE};
    while (!WindowShouldClose()) {
        float s = 5 * GetFrameTime();
        Vector3 neu = ich;
        neu.x += (IsKeyDown(KEY_D) - IsKeyDown(KEY_A)) * s;
        if (frei(neu)) ich = neu;
        neu = ich;
        neu.z += (IsKeyDown(KEY_S) - IsKeyDown(KEY_W)) * s;
        if (frei(neu)) ich = neu;

        BeginDrawing();
        ClearBackground({28, 32, 44, 255});
        BeginMode3D(kamera);
        DrawPlane({0, 0, 0}, {13, 11}, {120, 110, 100, 255});
        for (auto& w : waende) DrawCubeV(w.ort, w.groesse, {180, 170, 150, 255});
        DrawCube(ich, 1, 1, 1, ORANGE);
        EndMode3D();
        DrawText(TextFormat("x %.1f z %.1f", ich.x, ich.z), 20, 20, 24, WHITE);
        EndDrawing();
    }
    CloseWindow();
}
```
* `frei` geht alle Wände durch und gibt `false` zurück, sobald eine berührt wird.
* Erst `neu.x` ändern und prüfen, dann mit `neu = ich` von vorn für z.
% taste W,A,S,D
% szene D:1-200 frames:200
% text /x 1\.0 z/ | Die Wand in der Mitte hält auf
% szene D:1-300 W:1-300 frames:300
% text /x [3-5]\.\d z -/ | Schräg gleitet man an der Wand vorbei
## Mit eigenen Augen
`UpdateCamera` mit `CAMERA_FIRST_PERSON` macht aus der Kamera einen Kopf: WASD läuft, die Maus dreht. `DisableCursor` hält die Maus im Fenster. Was hinter der Kamera passiert, siehst du nicht, also reicht es, vorn schön zu sein.
```demo
#include "raylib.h"

int main() {
    InitWindow(800, 450, "Ich-Sicht");
    SetTargetFPS(60);
    DisableCursor();  //» Maus gehört jetzt dem Spiel
    Camera3D kamera = {{0, 1.7, 8}, {0, 1.7, 0}, {0, 1, 0}, 60, CAMERA_PERSPECTIVE};  //» Augen auf 1.7 Meter
    while (!WindowShouldClose()) {
        UpdateCamera(&kamera, CAMERA_FIRST_PERSON);  //» WASD und Maus
        BeginDrawing();
        ClearBackground(SKYBLUE);
        BeginMode3D(kamera);
        DrawPlane({0, 0, 0}, {80, 80}, {150, 170, 120, 255});
        for (int i = 0; i < 6; i++) {
            DrawCylinder({-3, 0, -i * 5.0f}, 0.4, 0.5, 4, 20, RAYWHITE);  //» Zwei Reihen Säulen
            DrawCylinder({3, 0, -i * 5.0f}, 0.4, 0.5, 4, 20, RAYWHITE);
        }
        EndMode3D();
        EndDrawing();
    }
    CloseWindow();
}
```
?? Warum steht die Kamera bei `y = 1.7`?
+ Das ist ungefähr Augenhöhe
- Weil 0 verboten ist
- Damit sie schneller läuft
= So wirkt alles in der richtigen Größe.
!! Zielschießen: Links stehen Kugeln in einem `vector`. Die Leertaste schickt einen Strahl aus der Kamera, getroffene Kugeln verschwinden. `GetRayCollisionSphere(strahl, mitte, radius).hit` sagt, ob er trifft. Zeige `Ziele 5`.
```start
#include "raylib.h"
#include "raymath.h"
#include <vector>
using namespace std;

int main() {
    InitWindow(800, 450, "Schiessstand");
    SetTargetFPS(60);
    DisableCursor();
    Camera3D kamera = {{0, 1.7, 8}, {0, 1.7, 0}, {0, 1, 0}, 60, CAMERA_PERSPECTIVE};
    vector<Vector3> ziele = {{-6, 1.7, -6}, {-3, 2.6, -8}, {0, 1.7, -7}, {3, 2.4, -8}, {6, 1.7, -6}};
    while (!WindowShouldClose()) {
        UpdateCamera(&kamera, CAMERA_FIRST_PERSON);
        Ray strahl = {kamera.position, Vector3Normalize(Vector3Subtract(kamera.target, kamera.position))};

        BeginDrawing();
        ClearBackground(SKYBLUE);
        BeginMode3D(kamera);
        DrawPlane({0, 0, 0}, {60, 60}, {196, 178, 140, 255});
        DrawCube({0, 2, -12}, 24, 4, 0.5, {140, 100, 80, 255});
        for (auto& z : ziele) DrawSphere(z, 0.7, RED);
        EndMode3D();
        DrawCircle(400, 225, 4, WHITE);

        EndDrawing();
    }
    CloseWindow();
}
```
```loesung
#include "raylib.h"
#include "raymath.h"
#include <vector>
using namespace std;

int main() {
    InitWindow(800, 450, "Schiessstand");
    SetTargetFPS(60);
    DisableCursor();
    Camera3D kamera = {{0, 1.7, 8}, {0, 1.7, 0}, {0, 1, 0}, 60, CAMERA_PERSPECTIVE};
    vector<Vector3> ziele = {{-6, 1.7, -6}, {-3, 2.6, -8}, {0, 1.7, -7}, {3, 2.4, -8}, {6, 1.7, -6}};
    while (!WindowShouldClose()) {
        UpdateCamera(&kamera, CAMERA_FIRST_PERSON);
        Ray strahl = {kamera.position, Vector3Normalize(Vector3Subtract(kamera.target, kamera.position))};
        if (IsKeyPressed(KEY_SPACE)) {
            erase_if(ziele, [&](Vector3 z) { return GetRayCollisionSphere(strahl, z, 0.7f).hit; });
        }
        BeginDrawing();
        ClearBackground(SKYBLUE);
        BeginMode3D(kamera);
        DrawPlane({0, 0, 0}, {60, 60}, {196, 178, 140, 255});
        DrawCube({0, 2, -12}, 24, 4, 0.5, {140, 100, 80, 255});
        for (auto& z : ziele) DrawSphere(z, 0.7, RED);
        EndMode3D();
        DrawCircle(400, 225, 4, WHITE);
        DrawText(TextFormat("Ziele %i", (int)ziele.size()), 20, 20, 30, WHITE);
        EndDrawing();
    }
    CloseWindow();
}
```
* `erase_if` mit einem Lambda, das `strahl` kennt: `[&](Vector3 z) { ... }`
% text /Ziele 5/ | Am Anfang sind es 5
% szene SPACE:10-13 frames:30
% text /Ziele 4/ | Der Schuss trifft die mittlere Kugel
% szene D:5-60 SPACE:80-83 frames:100
% text /Ziele 5\n?$/ | Daneben trifft nichts
### Rollende Kugel
!! Eine Kugel mit Schwung auf schwebenden Platten. Roll über die Lücken zum Ziel, ohne herunterzufallen.
~ Tasten beschleunigen die Kugel, Reibung bremst sie. Sie hat also Geschwindigkeit, nicht nur einen Ort
~ Mindestens 8 Platten in einem `vector`. Unter der Kugel eine Platte: Sie wird getragen. Sonst fällt sie
~ Leertaste: springen, nur vom Boden aus
~ Herunterfallen setzt sie an den Start zurück und zählt `Versuch 1` hoch
~ Auf der goldenen Platte steht `Geschafft`
~ Die Kamera folgt weich
```start
#include "raylib.h"
#include "raymath.h"
#include <vector>
using namespace std;

struct Platte {
    Vector3 ort;     // Mitte der Oberseite
    float breite, tiefe;
};

int main() {
    InitWindow(800, 450, "Rollende Kugel");
    SetTargetFPS(60);
    vector<Platte> platten = {{{0, 0, 0}, 5, 5}, {{0, 0, -7}, 3, 7}};
    Vector3 ort = {0, 0.5, 0}, tempo = {0, 0, 0};
    int versuch = 1;
    Camera3D kamera = {{0, 6, 9}, ort, {0, 1, 0}, 50, CAMERA_PERSPECTIVE};
    while (!WindowShouldClose()) {
        float dt = GetFrameTime();

        BeginDrawing();
        ClearBackground(SKYBLUE);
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

struct Platte {
    Vector3 ort;     // Mitte der Oberseite
    float breite, tiefe;
    Color farbe;
};

int main() {
    InitWindow(800, 450, "Rollende Kugel");
    SetTargetFPS(60);
    Color a = {232, 224, 208, 255}, b = {214, 118, 92, 255}, c = {92, 146, 158, 255};
    vector<Platte> platten = {
        {{0, 0, 0}, 5, 5, a}, {{0, 0, -7}, 2.4, 7, b}, {{4, 0, -10}, 4, 2.4, a}, {{8, 0.6, -10}, 2.6, 2.6, c},
        {{8, 1.2, -14}, 2.6, 2.6, b}, {{8, 1.2, -19}, 1.8, 5, a}, {{4, 0.6, -21}, 4, 2, c}, {{-1, 0.6, -21}, 3, 3, b},
        {{-1, 0, -26}, 2, 5, a}, {{-1, 0, -32}, 5, 5, GOLD}};
    Vector3 ort = {0, 0.5, 0}, tempo = {0, 0, 0};
    float dreh = 0;
    int versuch = 1;
    bool geschafft = false;
    Camera3D kamera = {{0, 6, 9}, ort, {0, 1, 0}, 50, CAMERA_PERSPECTIVE};
    while (!WindowShouldClose()) {
        float dt = GetFrameTime();
        Vector3 kraft = {0, 0, 0};
        if (!geschafft) {
            kraft.x = (IsKeyDown(KEY_D) || IsKeyDown(KEY_RIGHT)) - (IsKeyDown(KEY_A) || IsKeyDown(KEY_LEFT));
            kraft.z = (IsKeyDown(KEY_S) || IsKeyDown(KEY_DOWN)) - (IsKeyDown(KEY_W) || IsKeyDown(KEY_UP));
        }
        tempo.x += kraft.x * 14 * dt;
        tempo.z += kraft.z * 14 * dt;
        float bremse = 1 - 1.6f * dt;
        tempo.x *= bremse;
        tempo.z *= bremse;
        tempo.y -= 18 * dt;
        ort = Vector3Add(ort, Vector3Scale(tempo, dt));
        dreh += Vector2Length({tempo.x, tempo.z}) * dt;

        for (auto& p : platten) {
            bool drueber = fabsf(ort.x - p.ort.x) < p.breite / 2 + 0.15f && fabsf(ort.z - p.ort.z) < p.tiefe / 2 + 0.15f;
            float hoehe = ort.y - 0.5f - p.ort.y;
            if (drueber && hoehe < 0 && hoehe > -0.5f && tempo.y <= 0) {
                ort.y = p.ort.y + 0.5f;
                tempo.y = 0;
                if (IsKeyPressed(KEY_SPACE) && !geschafft) tempo.y = 7;
                if (&p == &platten.back()) geschafft = true;
            }
        }
        if (ort.y < -8) {
            ort = {0, 0.5, 0};
            tempo = {0, 0, 0};
            versuch++;
        }
        kamera.target = Vector3Lerp(kamera.target, ort, 0.1f);
        kamera.position = Vector3Add(kamera.target, {0, 6, 9});

        BeginDrawing();
        ClearBackground(SKYBLUE);
        BeginMode3D(kamera);
        for (auto& p : platten) {
            DrawCube({p.ort.x, p.ort.y - 0.25f, p.ort.z}, p.breite, 0.5, p.tiefe, p.farbe);
            DrawCylinder({p.ort.x, p.ort.y - 14, p.ort.z}, 0.3, 0.5, 13.5, 16, {150, 160, 170, 255});
        }
        DrawSphere(ort, 0.5, {200, 40, 60, 255});
        for (int i = 0; i < 4; i++) {
            float w = -dreh * 2 + i * PI / 2;
            Vector3 vor = Vector3Normalize({tempo.x, 0, tempo.z - 0.001f});
            DrawSphere({ort.x + vor.x * cosf(w) * 0.42f, ort.y + sinf(w) * 0.42f, ort.z + vor.z * cosf(w) * 0.42f}, 0.13, RAYWHITE);
        }
        EndMode3D();
        DrawText(TextFormat("Versuch %i", versuch), 20, 18, 30, DARKBLUE);
        if (geschafft) DrawText("Geschafft", 400 - MeasureText("Geschafft", 90) / 2, 150, 90, WHITE);
        EndDrawing();
    }
    CloseWindow();
}
```
* Beschleunigen statt verschieben: `tempo.x += kraft * dt`, dann `ort += tempo * dt`.
* Steht die Kugel auf einer Platte? x und z liegen innerhalb, und die Höhe ist knapp darunter.
% form wuerfel>=8 | Mindestens 8 Platten
% form kugel>=1 | Die Kugel ist da
% text /Versuch 1/ | Es beginnt mit `Versuch 1`
% taste W,D,SPACE
% szene A:1-200 frames:300
% text /Versuch 2/ | Herunterfallen zählt einen neuen Versuch
% bild W:5-40 frames:60
### Nachtfahrt | gross
!! Dein großes 3D-Spiel in C++: eine endlose Straße bei Nacht, Verkehr, Tempo, Licht. Die Welt bewegt sich auf dich zu, und nur, was in der Nähe ist, wird gebaut.
~ Dein Auto wechselt mit links und rechts die Spur, weich und ohne die Straße zu verlassen
~ Straße mit Mittelstreifen, Laternen oder Häusern am Rand, die sich bewegen und immer neu entstehen
~ Andere Autos in einem `vector`, die du überholen musst. Zusammenstoß: `Unfall`
~ Das Tempo steigt langsam. Oben stehen `120 km/h` und die gefahrenen `Meter`
~ Nach einem Unfall startet die Leertaste neu
~ Lass es nach Nacht aussehen: dunkler Himmel, leuchtende Fenster, Scheinwerfer und Rücklichter
```start
#include "raylib.h"
#include "raymath.h"
#include <vector>
using namespace std;

struct Auto {
    float x, z, tempo;
    Color farbe;
};

int main() {
    InitWindow(960, 540, "Nachtfahrt");
    SetTargetFPS(60);
    float x = 0, tempo = 25, meter = 0;
    bool unfall = false;
    vector<Auto> verkehr;
    Camera3D kamera = {{0, 4, 9}, {0, 1, -10}, {0, 1, 0}, 55, CAMERA_PERSPECTIVE};
    while (!WindowShouldClose()) {
        float dt = GetFrameTime();

        BeginDrawing();
        ClearBackground({12, 14, 30, 255});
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

struct Auto {
    float x, z, tempo;
    Color farbe;
};

// immer dieselbe Zufallszahl für dieselbe Nummer: So sieht ein Haus bei jedem Bild gleich aus
float streu(int n) {
    float s = sinf(n * 127.1f) * 43758.5f;
    return s - floorf(s);
}

void zeichneAuto(float x, float z, Color farbe, float schraeg, bool vonHinten) {
    DrawCube({x, 0.62f, z}, 1.8, 0.62, 4, farbe);
    DrawCube({x + schraeg * 0.06f, 1.14f, z + 0.25f}, 1.5, 0.5, 2, {24, 28, 40, 255});
    for (float s : {-0.9f, 0.9f}) {
        for (float r : {-1.25f, 1.25f}) DrawCube({x + s, 0.34f, z + r}, 0.24, 0.66, 0.7, {16, 16, 20, 255});
        DrawCube({x + s * 0.68f, 0.72f, z + 2.0f}, 0.44, 0.16, 0.06, vonHinten ? Color{255, 50, 50, 255} : Color{255, 245, 210, 255});
        DrawCube({x + s * 0.68f, 0.68f, z - 2.0f}, 0.44, 0.18, 0.06, vonHinten ? Color{255, 245, 210, 255} : Color{255, 50, 50, 255});
    }
}

int main() {
    InitWindow(960, 540, "Nachtfahrt");
    SetTargetFPS(60);
    float x = 0, ziel = 0, tempo = 25, meter = 0, naechstes = 30, rekord = 0;
    bool unfall = false;
    vector<Auto> verkehr;
    Color farben[] = {{206, 62, 56, 255}, {230, 180, 60, 255}, {90, 150, 200, 255}, {216, 216, 220, 255}, {90, 160, 110, 255}};
    Camera3D kamera = {{0, 4, 9}, {0, 1, -10}, {0, 1, 0}, 55, CAMERA_PERSPECTIVE};

    while (!WindowShouldClose()) {
        float dt = GetFrameTime();
        if (!unfall) {
            if (IsKeyDown(KEY_LEFT) || IsKeyDown(KEY_A)) ziel -= 11 * dt;
            if (IsKeyDown(KEY_RIGHT) || IsKeyDown(KEY_D)) ziel += 11 * dt;
            ziel = Clamp(ziel, -4.9f, 4.9f);
            x = Lerp(x, ziel, 0.16f);
            tempo += 0.55f * dt;
            meter += tempo * dt;

            if (meter > naechstes) {
                naechstes = meter + GetRandomValue(18, 34);
                int spur = GetRandomValue(0, 2);
                verkehr.push_back({-4.0f + spur * 4, -130, tempo * GetRandomValue(35, 60) / 100.0f, farben[GetRandomValue(0, 4)]});
            }
            for (Auto& a : verkehr) {
                a.z += (tempo - a.tempo) * dt;
                if (fabsf(a.x - x) < 1.75f && fabsf(a.z) < 3.9f) {
                    unfall = true;
                    rekord = fmaxf(rekord, meter);
                }
            }
            erase_if(verkehr, [](const Auto& a) { return a.z > 20; });
        } else if (IsKeyPressed(KEY_SPACE)) {
            verkehr.clear();
            tempo = 25;
            meter = 0;
            naechstes = 30;
            x = ziel = 0;
            unfall = false;
        }
        kamera.position = {x * 0.75f, 3.5f, 8.6f};
        kamera.target = {x * 0.6f, 1.3f, -12};
        kamera.fovy = 50 + tempo * 0.18f;

        BeginDrawing();
        ClearBackground({14, 16, 34, 255});
        BeginMode3D(kamera);
        DrawPlane({0, -0.02f, -70}, {240, 220}, {22, 28, 34, 255});
        DrawPlane({0, 0, -70}, {14, 220}, {44, 46, 54, 255});
        DrawCube({-6.9f, 0.05f, -70}, 0.2, 0.1, 220, {200, 200, 190, 255});
        DrawCube({6.9f, 0.05f, -70}, 0.2, 0.1, 220, {200, 200, 190, 255});

        // alles am Rand ist durchnummeriert, damit es vorbeizieht und trotzdem gleich bleibt
        int erster = (int)(meter / 8);
        for (int i = erster - 2; i < erster + 17; i++) {
            float z = meter - i * 8;
            DrawCube({-2, 0.02f, z}, 0.16, 0.03, 3.4, {220, 220, 210, 255});
            DrawCube({2, 0.02f, z}, 0.16, 0.03, 3.4, {220, 220, 210, 255});
        }
        int haus = (int)(meter / 13);
        for (int i = haus - 1; i < haus + 11; i++) {
            float z = meter - i * 13;
            for (int s : {-1, 1}) {
                int n = i * 2 + (s > 0);
                float h = 7 + streu(n) * 20, b = 7 + streu(n + 500) * 3;
                float hx = s * (16 + streu(n + 90) * 4);
                DrawCube({hx, h / 2, z}, b, h, 10, {(unsigned char)(34 + streu(n + 7) * 26), 36, 58, 255});
                for (int e = 0; e * 3 + 3 < h && e < 6; e++) {
                    for (int f = 0; f < 3; f++) {
                        if (streu(n * 31 + e * 7 + f) < 0.45f) continue;
                        DrawCube({hx - s * (b / 2 + 0.03f), 2.2f + e * 3, z - 3 + f * 3}, 0.06, 1.3, 1.1, {255, 206, 120, 255});
                    }
                }
            }
            if (i % 2 == 0) {
                for (int s : {-1, 1}) {
                    DrawCylinder({s * 8.2f, 0, z}, 0.08, 0.12, 6, 8, {90, 96, 110, 255});
                    DrawCube({s * 7.3f, 6, z}, 2, 0.12, 0.3, {90, 96, 110, 255});
                    DrawSphere({s * 6.6f, 5.85f, z}, 0.24, {255, 236, 190, 255});
                }
            }
        }
        for (const Auto& a : verkehr) zeichneAuto(a.x, a.z, a.farbe, 0, true);
        zeichneAuto(x, 0, {225, 228, 235, 255}, ziel - x, true);
        EndMode3D();

        DrawText(TextFormat("%i km/h", (int)(tempo * 3.6f)), 28, 22, 44, RAYWHITE);
        DrawText(TextFormat("%i Meter", (int)meter), 28, 72, 26, {190, 196, 215, 255});
        if (rekord > 0) DrawText(TextFormat("Rekord %i", (int)rekord), 28, 104, 20, {255, 206, 120, 255});
        if (unfall) {
            DrawRectangle(0, 180, 960, 170, Fade(BLACK, 0.6f));
            DrawText("Unfall", 480 - MeasureText("Unfall", 90) / 2, 196, 90, {255, 90, 80, 255});
            DrawText("Leertaste: nochmal", 480 - MeasureText("Leertaste: nochmal", 30) / 2, 298, 30, RAYWHITE);
        }
        EndDrawing();
    }
    CloseWindow();
}
```
* Nicht das Auto fährt, sondern die Welt kommt näher. Nummeriere die Streifen: Streifen `i` liegt bei `z = meter - i * 8`. Zeichne nur die Nummern in der Nähe.
* Weicher Spurwechsel: Die Tasten ändern `ziel`, und `x = Lerp(x, ziel, 0.16f)` zieht hinterher.
* Zusammenstoß: Der Abstand in x ist kleiner als eine Autobreite **und** der in z kleiner als eine Autolänge.
% form wuerfel>=40 | Straße, Häuser und Autos sind da
% text /\d+ km\/h/ | Das Tempo steht da
% text /\d+ Meter/ | Die Strecke steht da
% bewegt | Die Straße bewegt sich
% taste LEFT,RIGHT
% szene frames:240
% text /([5-9]\d|1\d\d) Meter/ | Nach vier Sekunden ist man über 50 Meter weit
% szene frames:3000
% text /Unfall/ | Wer nicht ausweicht, baut einen Unfall
% bild LEFT:10-22 frames:330
