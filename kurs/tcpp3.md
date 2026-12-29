# Container
Welche Sammlung wofür? Die Standardbibliothek hat für alles eine.
## map
`map<Schlüssel, Wert>` ist ein Wörterbuch: nachschlagen unter einem Namen. Es hält sich **selbst sortiert** nach dem Schlüssel. Beim Durchlaufen bekommst du Paare, die du mit `[k, v]` auspackst.
```demo
map<string, int> punkte = {{"Mia", 90}, {"Ben", 75}};
punkte["Anna"] = 80;  //» Neu
punkte["Ben"] += 5;
for (const auto& [name, p] : punkte) {  //» Alphabetisch
    cout << name << " " << p << "\n";
}
```
?? In welcher Reihenfolge läuft man durch eine map?
+ Sortiert nach Schlüssel
- Wie eingefügt
- Zufällig
= Darum kommt Anna zuerst.
!! Lege `map<string, int> lager` mit Holz 5 und Stein 2 an, füge Eisen 9 hinzu, erhöhe Holz um 3 und gib alles als `Holz: 8` aus.
```loesung
map<string, int> lager = {{"Holz", 5}, {"Stein", 2}};
lager["Eisen"] = 9;
lager["Holz"] += 3;
for (const auto& [n, a] : lager) {
    cout << n << ": " << a << "\n";
}
```
% code /map</ | Benutze map
## Die Falle mit [ ]
`m["x"]` **legt x an**, wenn es fehlt, mit dem Wert 0 oder leer. Zum bloßen Nachsehen nimmst du `m.contains("x")` oder `m.count("x")`. `m.at("x")` bricht ab, wenn es fehlt.
```demo
map<string, int> m = {{"a", 1}};
cout << m["b"] << " " << m.size() << "\n";  //» 0, und jetzt sind es 2!
cout << boolalpha << m.contains("c") << " " << m.size() << "\n";
```
?? Wie prüfst du, ob es den Schlüssel gibt, ohne etwas zu ändern?
+ `m.contains("x")`
- `m["x"] != 0`
- `m["x"] == true`
= [ ] würde ihn nebenbei anlegen.
!! `map<string, string> hs = {{"Italien", "Rom"}};` Schreibe `suche(land)` oder direkt: Gib für Italien die Hauptstadt und für Peru `unbekannt` aus, ohne Peru anzulegen. Gib danach `hs.size()` aus.
```start
map<string, string> hs = {{"Italien", "Rom"}};
```
```loesung
map<string, string> hs = {{"Italien", "Rom"}};
for (string land : {"Italien", "Peru"}) {
    if (hs.contains(land)) cout << hs[land] << "\n";
    else cout << "unbekannt\n";
}
cout << hs.size() << "\n";
```
% code /contains\(|count\(|find\(/ | Prüfe mit contains
## unordered_map
Wie `map`, aber ohne Ordnung und dafür meist schneller beim Nachschlagen. Nimm es, wenn dir die Reihenfolge egal ist und es viele Einträge sind. Verlass dich nie darauf, in welcher Reihenfolge sie herauskommen.
```demo
unordered_map<char, int> z;
for (char c : string("mississippi")) z[c]++;  //» Zählen in einer Zeile
cout << z['s'] << " " << z['p'] << " " << z.size() << "\n";
```
?? Wann ist `map` besser als `unordered_map`?
+ Wenn du sortiert durchlaufen willst
- Wenn es schnell sein muss
- Bei Texten
= unordered heißt ungeordnet.
!! `vector<string> wahl = {"Rot", "Blau", "Rot"};` Zähle die Stimmen mit `unordered_map` und gib erst die von Rot, dann die von Blau aus.
```start
vector<string> wahl = {"Rot", "Blau", "Rot"};
```
```loesung
vector<string> wahl = {"Rot", "Blau", "Rot"};
unordered_map<string, int> z;
for (const auto& w : wahl) z[w]++;
cout << z["Rot"] << "\n" << z["Blau"] << "\n";
```
% code /unordered_map</ | Benutze unordered_map
## set
Ein `set` enthält jeden Wert nur einmal, sortiert. `insert` fügt ein, `erase` löscht, `contains` fragt. `unordered_set` ist die schnelle Fassung ohne Ordnung.
```demo
set<int> s = {5, 1, 5, 3};
s.insert(4);
s.insert(1);  //» Schon da, passiert nichts
for (int x : s) cout << x << " ";
cout << "\n" << s.size() << "\n";
```
?? Was kommt bei `set<int>{3, 1, 3}` beim Durchlaufen heraus?
+ 1 3
- 3 1 3
- 3 1
= Sortiert und ohne Doppelte.
!! `vector<string> gaeste = {"Mia", "Ben", "Mia", "Cem", "Ben"};` Gib alle verschiedenen Gäste sortiert mit Leerzeichen aus.
```start
vector<string> gaeste = {"Mia", "Ben", "Mia", "Cem", "Ben"};
```
```loesung
vector<string> gaeste = {"Mia", "Ben", "Mia", "Cem", "Ben"};
set<string> s(gaeste.begin(), gaeste.end());
for (const auto& g : s) cout << g << " ";
cout << "\n";
```
% code /\bset</ | Benutze set
## Mehrfach: multimap und multiset
`multiset` ist ein sortiertes set, das Doppelte **behält**. `multimap` erlaubt denselben Schlüssel mehrmals. Praktisch für sortierte Ranglisten mit gleichen Punkten.
```demo
multiset<int> wurf = {4, 6, 4, 2};
cout << wurf.count(4) << "\n";
for (int w : wurf) cout << w << " ";
cout << "\n";
multimap<int, string> rang = {{90, "Mia"}, {75, "Ben"}, {90, "Cem"}};
for (const auto& [p, n] : rang) cout << p << " " << n << "\n";
```
?? Wie viele Einträge hat `multiset<int>{1, 1, 1}`?
+ 3
- 1
- 0
= Doppelte bleiben erhalten.
!! Lies in ein `multiset` die Zahlen `7, 3, 7, 9, 3, 7` ein und gib sortiert alle aus, darunter, wie oft die 7 vorkommt.
```loesung
multiset<int> s = {7, 3, 7, 9, 3, 7};
for (int x : s) cout << x << " ";
cout << "\n" << s.count(7) << "\n";
```
% code /multiset</ | Benutze multiset
## stack
Ein **Stapel**: `push` legt oben auf, `top` schaut das Oberste an, `pop` nimmt es weg (ohne es zurückzugeben). Das Letzte kommt zuerst dran, wie bei Rückgängig.
```demo
stack<string> s;
s.push("Seite 1");
s.push("Seite 2");
cout << s.top() << "\n";
s.pop();  //» Zurück-Knopf
cout << s.top() << " " << s.size() << "\n";
```
?? Du legst A, B, C auf. Was ist nach einem `pop` oben?
+ B
- C
- A
= C ist weg, darunter liegt B.
!! Drehe mit einem `stack<char>` den Text `"Regal"` um und gib ihn aus.
```loesung
stack<char> s;
for (char c : string("Regal")) s.push(c);
while (!s.empty()) {
    cout << s.top();
    s.pop();
}
cout << "\n";
```
% code /stack</ | Benutze stack
## queue und deque
Eine **Schlange**: hinten anstellen (`push`), vorne drankommen (`front`, `pop`). `deque` kann an beiden Enden (`push_front`, `push_back`) und erlaubt auch `d[i]`.
```demo
queue<string> q;
q.push("Mia");
q.push("Ben");
cout << q.front() << "\n";  //» Mia war zuerst da
q.pop();
cout << q.front() << "\n";
deque<int> d = {2, 3};
d.push_front(1);
cout << d[0] << d[1] << d[2] << "\n";
```
?? Was ist der Unterschied zwischen stack und queue?
+ stack nimmt das Neueste, queue das Älteste
- queue ist sortiert
- Es gibt keinen
= Teller gegen Kasse im Supermarkt.
!! Drei Aufträge `A`, `B`, `C` kommen in eine `queue`. Bearbeite sie der Reihe nach: gib jeweils `Fertig: A` aus, bis die Schlange leer ist.
```loesung
queue<string> q;
for (string s : {"A", "B", "C"}) q.push(s);
while (!q.empty()) {
    cout << "Fertig: " << q.front() << "\n";
    q.pop();
}
```
% code /queue</ | Benutze queue
## priority_queue
Hier kommt immer das **Größte** zuerst dran, egal wann es kam. Für das Kleinste zuerst schreibt man `priority_queue<int, vector<int>, greater<int>>`. Damit arbeiten Wegsuche und Aufgabenplaner.
```demo
priority_queue<int> p;
for (int x : {3, 9, 5}) p.push(x);
while (!p.empty()) {
    cout << p.top() << " ";  //» Immer das Größte
    p.pop();
}
cout << "\n";
```
?? In einer Notaufnahme kommt der dringendste Fall zuerst dran. Welcher Container?
+ priority_queue
- queue
- stack
= Nicht wer zuerst kam, sondern wer am wichtigsten ist.
!! Gib die Zahlen `8, 2, 6, 4` mit einer priority_queue **aufsteigend** aus (greater).
```loesung
priority_queue<int, vector<int>, greater<int>> p;
for (int x : {8, 2, 6, 4}) p.push(x);
while (!p.empty()) {
    cout << p.top() << " ";
    p.pop();
}
cout << "\n";
```
% code /priority_queue</ | Benutze priority_queue
% code /greater/ | Dreh die Ordnung mit greater um
### Einkaufszettel
Zusammenzählen, was mehrfach vorkommt.
!! Lies Zeilen mit Ware und Menge, bis `ende` kommt. Gib am Ende alles alphabetisch als `Apfel 5` aus, gleiche Waren zusammengezählt, und danach `Verschiedene: n`.
```loesung
map<string, int> m;
string ware;
while (cin >> ware && ware != "ende") {
    int n;
    cin >> n;
    m[ware] += n;
}
for (const auto& [w, n] : m) cout << w << " " << n << "\n";
cout << "Verschiedene: " << m.size() << "\n";
```
~ Lies Wort für Wort, bis `ende`
~ Zähle in einer `map` zusammen
~ Durchlaufen ist schon alphabetisch
* `m[ware] += n` legt fehlende Waren gleich mit 0 an.
% ein Milch 2\nApfel 3\nMilch 1\nApfel 2\nende | Mit Doppelten
% ein ende | Leerer Zettel

# Algorithmen
Fertige Werkzeuge aus `<algorithm>`, statt alles selbst zu schreiben.
## sort
`sort(v.begin(), v.end())` sortiert aufsteigend, auch Texte. Mit einer eigenen Regel als drittem Argument sagst du, wer **vorne** stehen soll: `a > b` heißt absteigend.
```demo
vector<int> v = {4, 1, 3};
sort(v.begin(), v.end());
for (int x : v) cout << x << " ";
sort(v.begin(), v.end(), [](int a, int b) { return a > b; });  //» Größere nach vorn
for (int x : v) cout << x << " ";
cout << "\n";
```
?? Was tut die Regel `a.size() < b.size()`?
+ Kurze Texte kommen nach vorne
- Lange Texte kommen nach vorne
- Sie zählt die Texte
= a steht vor b, wenn die Regel wahr ist.
!! `vector<string> w = {"Banane", "Ei", "Apfel"};` Sortiere nach Länge und gib sie mit Leerzeichen aus.
```start
vector<string> w = {"Banane", "Ei", "Apfel"};
```
```loesung
vector<string> w = {"Banane", "Ei", "Apfel"};
sort(w.begin(), w.end(), [](const string& a, const string& b) { return a.size() < b.size(); });
for (const auto& s : w) cout << s << " ";
cout << "\n";
```
% code /sort\(/ | Benutze sort
## Kurz mit ranges
Seit C++20 darfst du `begin` und `end` weglassen: `ranges::sort(v)`. Mit einer zweiten Angabe sagst du, **wonach** sortiert wird, etwa nach einem Feld: `ranges::sort(leute, {}, &Person::alter)`.
```demo
struct Person { string name; int alter; };
---
vector<Person> p = {{"Mia", 12}, {"Ben", 9}, {"Cem", 15}};
ranges::sort(p, {}, &Person::alter);  //» Nach dem Alter
for (const auto& x : p) cout << x.name << " ";
cout << "\n";
```
?? Was ersetzt `ranges::sort(v)`?
+ `sort(v.begin(), v.end())`
- `v.sort()`
- `sort(v)`
= Kürzer und ohne Verwechslungsgefahr.
!! `vector<int> v = {9, 2, 7};` Sortiere mit `ranges::sort` und `greater{}` absteigend und gib v aus.
```start
vector<int> v = {9, 2, 7};
```
```loesung
vector<int> v = {9, 2, 7};
ranges::sort(v, greater{});
for (int x : v) cout << x << " ";
cout << "\n";
```
% code /ranges::sort\(/ | Benutze ranges::sort
## find und find_if
`find(v.begin(), v.end(), wert)` liefert einen **Zeiger auf die Stelle**, einen Iterator. Gibt es den Wert nicht, kommt `v.end()`. Mit `it - v.begin()` wird daraus eine Nummer, mit `*it` der Wert. `find_if` nimmt eine Regel.
```demo
vector<int> v = {5, 12, 8, 20};
auto it = find(v.begin(), v.end(), 8);
if (it != v.end()) cout << "Stelle " << it - v.begin() << "\n";
auto gross = find_if(v.begin(), v.end(), [](int x) { return x > 10; });
cout << *gross << "\n";  //» Der Wert an der Stelle
```
?? Was bedeutet `it == v.end()`?
+ Nichts gefunden
- Am letzten Eintrag gefunden
- Die Liste ist leer
= end liegt hinter dem letzten Eintrag.
!! `vector<string> n = {"Mia", "Ben", "Cem"};` Gib die Stelle von `Ben` aus, darunter `nein`, wenn `Zoe` nicht dabei ist.
```start
vector<string> n = {"Mia", "Ben", "Cem"};
```
```loesung
vector<string> n = {"Mia", "Ben", "Cem"};
cout << find(n.begin(), n.end(), "Ben") - n.begin() << "\n";
if (find(n.begin(), n.end(), "Zoe") == n.end()) cout << "nein\n";
```
% code /find\(/ | Benutze find
## count, all_of, any_of
`count` zählt einen Wert, `count_if` alle, für die eine Regel stimmt. `any_of`, `all_of` und `none_of` beantworten: irgendeiner, alle, keiner?
```demo
vector<int> noten = {2, 3, 5, 2};
cout << count(noten.begin(), noten.end(), 2) << "\n";
cout << count_if(noten.begin(), noten.end(), [](int n) { return n <= 3; }) << "\n";
cout << boolalpha << any_of(noten.begin(), noten.end(), [](int n) { return n == 5; }) << "\n";
```
?? Welche Funktion prüft „keiner ist negativ“?
+ none_of
- any_of
- count
= none heißt keiner.
!! `vector<int> alter = {12, 14, 9, 17};` Gib aus, wie viele mindestens 12 sind, darunter als Wort, ob alle mindestens 9 sind.
```start
vector<int> alter = {12, 14, 9, 17};
```
```loesung
vector<int> alter = {12, 14, 9, 17};
cout << count_if(alter.begin(), alter.end(), [](int a) { return a >= 12; }) << "\n";
cout << boolalpha << all_of(alter.begin(), alter.end(), [](int a) { return a >= 9; }) << "\n";
```
% code /count_if\(/ | Benutze count_if
% code /all_of\(/ | Benutze all_of
## Größtes, Kleinstes, Summe
`max_element` und `min_element` liefern eine **Stelle**, darum das `*` davor. `accumulate(anfang, ende, start)` aus `<numeric>` addiert alles. Der Startwert bestimmt den Typ: mit `0` rechnet es ganzzahlig, mit `0.0` in Kommazahlen!
```demo
vector<double> v = {1.5, 2.5, 4.0};
cout << *max_element(v.begin(), v.end()) << "\n";
cout << accumulate(v.begin(), v.end(), 0.0) << "\n";
cout << accumulate(v.begin(), v.end(), 0) << "\n";  //» Falle: 7, Komma abgeschnitten
```
?? Warum das Sternchen vor `max_element`?
+ Es kommt eine Stelle zurück, * holt den Wert
- Für mal
- Als Kommentar
= So bekommt man auf Wunsch auch die Position.
!! `vector<int> v = {30, 80, 55};` Gib den größten Wert, seine Stelle und die Summe aus, je eine Zeile.
```start
vector<int> v = {30, 80, 55};
```
```loesung
vector<int> v = {30, 80, 55};
auto it = max_element(v.begin(), v.end());
cout << *it << "\n" << it - v.begin() << "\n";
cout << accumulate(v.begin(), v.end(), 0) << "\n";
```
% code /max_element\(/ | Benutze max_element
% code /accumulate\(/ | Benutze accumulate
## transform und iota
`transform` wendet eine Funktion auf jeden Eintrag an und schreibt das Ergebnis irgendwohin, auch auf sich selbst. `iota` füllt mit aufsteigenden Zahlen.
```demo
vector<int> v(5);
iota(v.begin(), v.end(), 1);  //» 1 2 3 4 5
transform(v.begin(), v.end(), v.begin(), [](int x) { return x * x; });
for (int x : v) cout << x << " ";
cout << "\n";
```
?? Was steht in `v` nach `iota(v.begin(), v.end(), 10)` bei 3 Plätzen?
+ 10 11 12
- 10 10 10
- 0 1 2
= Startwert, dann immer eins mehr.
!! `string s = "leise";` Mach mit `transform` und `toupper` alles groß und gib s aus.
```start
string s = "leise";
```
```loesung
string s = "leise";
transform(s.begin(), s.end(), s.begin(), [](char c) { return toupper(c); });
cout << s << "\n";
```
% code /transform\(/ | Benutze transform
## unique, reverse, rotate
`unique` schiebt **benachbarte** Doppelte nach hinten, darum vorher sortieren und danach den Rest löschen. `reverse` dreht um, `rotate` schiebt im Kreis.
```demo
vector<int> v = {3, 1, 3, 2, 1};
sort(v.begin(), v.end());
v.erase(unique(v.begin(), v.end()), v.end());  //» Das übliche Dreigespann
for (int x : v) cout << x << " ";
rotate(v.begin(), v.begin() + 1, v.end());  //» Erster nach hinten
for (int x : v) cout << x << " ";
cout << "\n";
```
?? Warum sortiert man vor unique?
+ unique findet nur Doppelte, die direkt nebeneinander stehen
- Sonst stürzt es ab
- Damit es schöner aussieht
= Nach dem Sortieren stehen gleiche zusammen.
!! `vector<string> spieler = {"Mia", "Ben", "Cem"};` Nach jeder Runde rückt der erste nach hinten. Gib die Reihenfolge nach 2 Runden aus.
```start
vector<string> spieler = {"Mia", "Ben", "Cem"};
```
```loesung
vector<string> spieler = {"Mia", "Ben", "Cem"};
rotate(spieler.begin(), spieler.begin() + 2, spieler.end());
for (const auto& s : spieler) cout << s << " ";
cout << "\n";
```
% code /rotate\(/ | Benutze rotate
## binary_search und lower_bound
In einer **sortierten** Liste sucht `binary_search` blitzschnell durch Halbieren. `lower_bound` liefert die erste Stelle, an der der Wert nicht kleiner ist, also auch: wo würde er hingehören?
```demo
vector<int> v = {10, 20, 30, 40};
cout << boolalpha << binary_search(v.begin(), v.end(), 30) << "\n";
auto it = lower_bound(v.begin(), v.end(), 25);
cout << it - v.begin() << "\n";  //» 25 gehört vor die 30
v.insert(it, 25);  //» Bleibt sortiert
cout << v[2] << "\n";
```
?? Was passiert mit binary_search bei unsortierten Listen?
+ Das Ergebnis kann falsch sein, ohne Warnung
- Es sortiert zuerst
- Es dauert nur länger
= Halbieren klappt nur mit Ordnung.
!! `vector<int> stufen = {0, 100, 250, 500};` sind Punktegrenzen für Level 1 bis 4. Gib mit `upper_bound` aus, welches Level man bei 300 Punkten hat (Anzahl der Grenzen, die erreicht sind).
```start
vector<int> stufen = {0, 100, 250, 500};
```
```loesung
vector<int> stufen = {0, 100, 250, 500};
cout << upper_bound(stufen.begin(), stufen.end(), 300) - stufen.begin() << "\n";
```
% code /upper_bound\(|lower_bound\(/ | Benutze upper_bound
## Zufall richtig
Modernes C++ trennt die **Zufallsquelle** (`mt19937`) von der **Verteilung** (`uniform_int_distribution`). Mit fester Startzahl kommt immer dieselbe Folge. `shuffle` mischt damit.
```demo
mt19937 zufall(42);  //» Feste Startzahl zum Testen
uniform_int_distribution<int> wuerfel(1, 6);
int summe = 0;
for (int i = 0; i < 1000; i++) summe += wuerfel(zufall);
cout << boolalpha << (summe > 3200 && summe < 3800) << "\n";
vector<int> v = {1, 2, 3, 4};
shuffle(v.begin(), v.end(), zufall);
cout << v.size() << "\n";
```
?? Warum nicht `rand() % 6`?
+ Die Zahlen sind weniger gut verteilt
- rand gibt es nicht
- Es ist zu lang
= Für Spiele geht es, sauberer ist mt19937.
!! Würfle mit `mt19937 z(1)` 600-mal (1 bis 6), zähle in einem vector und gib als Wort aus, ob jede Zahl **mindestens 60-mal** vorkam.
```loesung
mt19937 z(1);
uniform_int_distribution<int> w(1, 6);
vector<int> n(7);
for (int i = 0; i < 600; i++) n[w(z)]++;
bool ok = true;
for (int i = 1; i <= 6; i++) if (n[i] < 60) ok = false;
cout << boolalpha << ok << "\n";
```
% code /uniform_int_distribution/ | Benutze uniform_int_distribution
### Klassenarbeit
Auswerten, sortieren, zusammenfassen.
!! `vector<pair<string, int>> k = {{"Mia", 48}, {"Ben", 31}, {"Cem", 48}, {"Dana", 12}};` Sortiere nach Punkten absteigend, bei Gleichstand nach Namen. Gib `1. Cem 48` und so weiter aus, dann `Schnitt: 34.75`, dann `Bestanden: 3` (ab 25 Punkten).
```start
vector<pair<string, int>> k = {{"Mia", 48}, {"Ben", 31}, {"Cem", 48}, {"Dana", 12}};
```
```loesung
vector<pair<string, int>> k = {{"Mia", 48}, {"Ben", 31}, {"Cem", 48}, {"Dana", 12}};
sort(k.begin(), k.end(), [](const auto& a, const auto& b) {
    if (a.second != b.second) return a.second > b.second;
    return a.first < b.first;
});
double summe = 0;
int bestanden = 0;
for (size_t i = 0; i < k.size(); i++) {
    cout << i + 1 << ". " << k[i].first << " " << k[i].second << "\n";
    summe += k[i].second;
    if (k[i].second >= 25) bestanden++;
}
cout << "Schnitt: " << summe / k.size() << "\n";
cout << "Bestanden: " << bestanden << "\n";
```
~ Die Regel vergleicht erst die Punkte, dann den Namen
~ Gib die Liste mit Platznummer aus
~ Rechne Schnitt und Bestandene aus
* Zwei Fälle in der Regel: verschiedene Punkte oder gleiche.
% code /sort\(/ | Sortiere mit sort

# Speicher und Zeiger
Was andere Sprachen verstecken, zeigt dir C++.
## Adressen
Jede Variable liegt an einer **Adresse** im Speicher, wie ein Haus an einer Straße. `&x` liefert sie. Ein **Zeiger** ist eine Variable, die eine Adresse speichert: `int* p = &x;`. Mit `*p` gehst du hin und liest oder änderst den Wert.
```demo
int x = 5;
int* p = &x;  //» p kennt die Adresse von x
cout << *p << "\n";
*p = 9;  //» Ändert x über die Adresse
cout << x << "\n";
```
?? Was ist `*p`, wenn `p = &x`?
+ Der Wert von x
- Die Adresse von x
- p mal irgendwas
= Der Stern folgt der Adresse.
!! `int gold = 10;` Lege einen Zeiger darauf an, erhöhe gold **über den Zeiger** um 15 und gib gold aus.
```start
int gold = 10;
```
```loesung
int gold = 10;
int* p = &gold;
*p += 15;
cout << gold << "\n";
```
% code /\*\s*\w+\s*=\s*&gold/ | Lege einen Zeiger auf gold an
## Referenz oder Zeiger?
Eine **Referenz** `int& r = x;` ist ein zweiter Name für x. Sie muss sofort festgelegt werden und zeigt immer auf dasselbe. Ein **Zeiger** kann umziehen und auch auf nichts zeigen (`nullptr`). Nimm Referenzen, wo es geht.
```demo
int a = 1, b = 2;
int& r = a;
r = b;  //» Ändert a, r zieht nicht um!
cout << a << "\n";
int* p = &a;
p = &b;  //» Der Zeiger zieht um
cout << *p << "\n";
```
?? Was kann ein Zeiger, eine Referenz aber nicht?
+ Auf nichts zeigen
- Werte ändern
- An Funktionen übergeben werden
= nullptr gibt es nur bei Zeigern.
!! `int x = 7;` Lege eine Referenz `r` auf x an, verdopple x über r und gib x aus.
```start
int x = 7;
```
```loesung
int x = 7;
int& r = x;
r *= 2;
cout << x << "\n";
```
% code /int\s*&\s*r/ | Lege eine Referenz an
## nullptr
`nullptr` heißt: zeigt auf nichts. Folgst du so einem Zeiger mit `*`, stürzt das Programm ab. Darum fragt man vorher `if (p)`. Funktionen liefern gern nullptr, wenn sie nichts gefunden haben.
```demo
int* suche(vector<int>& v, int ziel) {
    for (int& x : v) if (x == ziel) return &x;
    return nullptr;  //» Nicht gefunden
}
---
vector<int> v = {3, 8, 5};
if (int* p = suche(v, 8)) *p = 80;
if (!suche(v, 99)) cout << "99 fehlt\n";
cout << v[1] << "\n";
```
?? Was passiert bei `int* p = nullptr; cout << *p;`?
+ Das Programm stürzt ab
- Es gibt 0 aus
- Es gibt nichts aus
= Man darf nur Zeigern folgen, die auf etwas zeigen.
!! Schreibe `void heile(int* leben)`, die 20 dazuzählt, aber bei nullptr nichts tut. Rufe sie mit der Adresse von `int l = 50;` und mit nullptr auf und gib l aus.
```loesung
void heile(int* leben) {
    if (!leben) return;
    *leben += 20;
}
---
int l = 50;
heile(&l);
heile(nullptr);
cout << l << "\n";
```
% test ([]{ heile(nullptr); int a = 1; heile(&a); return a == 21; })() | nullptr wird abgefangen
## Zeiger und Arrays
Ein Array ist im Grunde ein Zeiger auf den ersten Platz. `p + 1` ist nicht die nächste Adresse, sondern der nächste **Eintrag**. Darum ist `a[2]` dasselbe wie `*(a + 2)`.
```demo
int a[] = {10, 20, 30};
int* p = a;  //» Zeigt auf a[0]
cout << *(p + 2) << "\n";
p++;  //» Einen Eintrag weiter
cout << *p << " " << p - a << "\n";
```
?? `int a[] = {4, 5, 6}; int* p = a + 1;` Was ist `p[1]`?
+ 6
- 5
- 4
= p zeigt auf die 5, p[1] ist einer weiter.
!! `int a[] = {2, 4, 6, 8};` Lauf mit einem Zeiger von `a` bis `a + 4` und gib jeden Wert mit Leerzeichen aus.
```start
int a[] = {2, 4, 6, 8};
```
```loesung
int a[] = {2, 4, 6, 8};
for (int* p = a; p != a + 4; p++) {
    cout << *p << " ";
}
cout << "\n";
```
% code /int\s*\*\s*\w+\s*=/ | Benutze einen Zeiger
## Stack und Heap
Normale Variablen liegen auf dem **Stack**: schnell, und sie verschwinden am Ende des Blocks von selbst. Mit `new` holst du Platz auf dem **Heap**: Er bleibt, bis du ihn mit `delete` freigibst. Vergisst du das, ist der Speicher verloren, ein **Leck**.
```demo
int* p = new int(42);  //» Auf dem Heap
cout << *p << "\n";
delete p;  //» Pflicht!
p = nullptr;  //» Damit niemand mehr hingreift
cout << (p == nullptr) << "\n";
```
?? Was ist ein Speicherleck?
+ Mit new geholter Platz, der nie freigegeben wird
- Ein Loch im Speicherchip
- Wenn delete zweimal kommt
= Das Programm braucht immer mehr Speicher.
!! Hol mit `new int[5]` ein Array, fülle es mit 10, 20, ... 50, gib die Summe aus und gib es mit `delete[]` frei.
```loesung
int* a = new int[5];
int summe = 0;
for (int i = 0; i < 5; i++) {
    a[i] = (i + 1) * 10;
    summe += a[i];
}
cout << summe << "\n";
delete[] a;
```
% code /new\s+int\s*\[/ | Benutze new int[5]
% code /delete\s*\[\s*\]/ | Gib es mit delete[] frei
## unique_ptr
Kluge Zeiger räumen selbst auf. `unique_ptr` gehört genau **einem** Besitzer. Verschwindet er, wird der Speicher frei. Darum schreibt man heute fast nie mehr new und delete, sondern `make_unique`.
```demo
struct Held {
    string name;
    ~Held() { cout << name << " aufgeräumt\n"; }  //» Läuft beim Löschen
};
---
{
    auto h = make_unique<Held>("Mia");
    cout << h->name << " kämpft\n";  //» Zugriff mit ->
}  //» Hier wird automatisch gelöscht
cout << "Ende\n";
```
?? Wann gibt ein unique_ptr den Speicher frei?
+ Wenn er selbst verschwindet
- Nie
- Wenn du delete schreibst
= Am Ende des Blocks passiert es von allein.
!! Lege mit `make_unique<int>(5)` eine Zahl an, verdopple sie über den Zeiger und gib sie aus.
```loesung
auto p = make_unique<int>(5);
*p *= 2;
cout << *p << "\n";
```
% code /make_unique<int>\(/ | Benutze make_unique
% nicht /\bnew\b|\bdelete\b/ | Ohne new und delete
## shared_ptr
Ein `shared_ptr` darf **mehrere** Besitzer haben. Er zählt mit, und erst wenn der letzte weg ist, wird aufgeräumt. `use_count()` zeigt die Zahl.
```demo
auto a = make_shared<string>("Schatzkarte");
cout << a.use_count() << "\n";
{
    auto b = a;  //» Zweiter Besitzer
    cout << a.use_count() << "\n";
}
cout << a.use_count() << " " << *a << "\n";
```
?? Wann wird das Ding eines shared_ptr gelöscht?
+ Wenn kein Besitzer mehr da ist
- Wenn der erste Besitzer geht
- Am Ende des Programms
= Der Zähler muss auf 0 fallen.
!! Lege `auto welt = make_shared<int>(1);` an und einen `vector<shared_ptr<int>>` mit drei Kopien davon. Gib `use_count` aus, leere den vector und gib ihn noch einmal aus.
```loesung
auto welt = make_shared<int>(1);
vector<shared_ptr<int>> v(3, welt);
cout << welt.use_count() << "\n";
v.clear();
cout << welt.use_count() << "\n";
```
% code /make_shared</ | Benutze make_shared
## Verschieben statt kopieren
Ein großer vector zu kopieren kostet Zeit. Brauchst du das Alte nicht mehr, **verschiebst** du ihn mit `std::move`: Der Inhalt zieht um, zurück bleibt eine leere Hülle. unique_ptr lassen sich nur verschieben, nie kopieren.
```demo
vector<int> a = {1, 2, 3};
vector<int> b = std::move(a);  //» Der Inhalt zieht um
cout << a.size() << " " << b.size() << "\n";
```
?? Was darfst du mit `a` nach dem move noch tun?
+ Ihm etwas Neues zuweisen
- Die alten Werte lesen
- Gar nichts, es ist gelöscht
= a ist leer, aber noch benutzbar.
!! Lege `unique_ptr<string> p` mit `"Schwert"` an, verschiebe ihn nach `q`, gib `*q` aus und darunter `leer`, wenn p jetzt nullptr ist.
```loesung
auto p = make_unique<string>("Schwert");
auto q = std::move(p);
cout << *q << "\n";
if (!p) cout << "leer\n";
```
% code /move\(/ | Benutze std::move
