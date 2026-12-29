# Texte
Alles, was `string` kann.
## Zeichen holen und ändern
Wie in Python zählt C++ ab 0: `s[0]` ist das erste Zeichen. Anders als in Python darfst du es **ändern**. `s.front()` und `s.back()` sind das erste und letzte. Negative Nummern gibt es nicht!
```demo
string wort = "Haus";
wort[0] = 'M';  //» Ändern erlaubt, einfache Anführungszeichen
cout << wort << " " << wort.back() << "\n";
cout << wort[wort.size() - 1] << "\n";  //» Das letzte, von Hand
```
?? Was passiert bei `s[100]`, wenn der Text kürzer ist?
+ C++ liest irgendwo im Speicher, ohne zu warnen
- Du bekommst das letzte Zeichen
- Ein leeres Zeichen
= Sicherer ist s.at(100), das bricht das Programm ab.
!! `string s = "Tisch";` Mach daraus `Fisch` und gib ihn und sein letztes Zeichen in zwei Zeilen aus.
```start
string s = "Tisch";
```
```loesung
string s = "Tisch";
s[0] = 'F';
cout << s << "\n" << s.back() << "\n";
```
% code /s\[0\]\s*=/ | Ändere das Zeichen an Stelle 0
## Länge und leer
`s.size()` und `s.length()` sind dasselbe. `s.empty()` fragt, ob der Text leer ist. Achtung: Umlaute wie ä zählen in C++ meist als **zwei**, weil size die Bytes zählt, nicht die Buchstaben.
```demo
string a = "Hallo", b = "";
cout << a.size() << " " << b.empty() << "\n";
cout << string("ä").size() << "\n";  //» 2 Bytes
```
?? Was liefert `string("abc").size()`?
+ 3
- 2
- 4
= Drei Zeichen, drei Bytes.
!! `string pw = "geheim";` Gib `zu kurz` aus, wenn es weniger als 8 Zeichen hat, sonst `ok`.
```start
string pw = "geheim";
```
```loesung
string pw = "geheim";
if (pw.size() < 8) {
    cout << "zu kurz\n";
} else {
    cout << "ok\n";
}
```
% code /\.(size|length)\(\)/ | Benutze size
## substr: Stück ausschneiden
`s.substr(start, länge)` schneidet ein Stück aus. Die zweite Zahl ist die **Länge**, nicht das Ende wie in Python. Ohne sie geht es bis zum Schluss.
```demo
string datum = "2026-12-24";
cout << datum.substr(0, 4) << "\n";  //» 4 Zeichen ab Stelle 0
cout << datum.substr(5, 2) << "\n";
cout << datum.substr(8) << "\n";  //» Bis zum Ende
```
?? Was ist `string("abcdef").substr(2, 3)`?
+ `cde`
- `c`
- `cd`
= Ab Stelle 2 drei Zeichen.
!! `string code = "DE-4711-X";` Gib nur die vier Ziffern aus.
```start
string code = "DE-4711-X";
```
```loesung
string code = "DE-4711-X";
cout << code.substr(3, 4) << "\n";
```
% code /substr\(/ | Benutze substr
## find
`s.find("x")` liefert die Stelle des ersten Treffers. Gibt es keinen, kommt `string::npos`, eine riesige Zahl. Darum vergleichst du immer damit, nicht mit -1 oder 0.
```demo
string mail = "mia@web.de";
size_t p = mail.find('@');
if (p != string::npos) {  //» Gefunden?
    cout << mail.substr(0, p) << "\n";
}
cout << boolalpha << (mail.find("xyz") == string::npos) << "\n";
```
?? Was bedeutet `string::npos`?
+ Nicht gefunden
- An erster Stelle
- Das letzte Zeichen
= Kurz für „no position“.
!! `string satz = "Ich mag C++ sehr";` Gib die Stelle aus, an der `C++` beginnt.
```start
string satz = "Ich mag C++ sehr";
```
```loesung
string satz = "Ich mag C++ sehr";
cout << satz.find("C++") << "\n";
```
% code /\.find\(/ | Benutze find
## replace, insert, erase
`replace(stelle, länge, neu)` tauscht ein Stück, `insert(stelle, text)` schiebt ein, `erase(stelle, länge)` löscht. Alle ändern den Text selbst.
```demo
string s = "Ich mag Tee";
s.replace(8, 3, "Kakao");
cout << s << "\n";
s.insert(4, "wirklich ");
cout << s << "\n";
s.erase(0, 4);
cout << s << "\n";
```
?? Was wird aus `string t = "abcd"` nach `t.erase(1, 2)`?
+ `ad`
- `bc`
- `acd`
= Ab Stelle 1 verschwinden zwei Zeichen.
!! `string s = "Level 1";` Ersetze die 1 durch `99` und gib den Text aus.
```start
string s = "Level 1";
```
```loesung
string s = "Level 1";
s.replace(6, 1, "99");
cout << s << "\n";
```
% code /\.(replace|erase|insert)\(/ | Benutze replace
## Durch einen Text laufen
`for (char c : s)` holt jedes Zeichen als **Kopie**. Mit `char& c` bekommst du das Original und kannst es ändern. Das kleine `&` macht den ganzen Unterschied.
```demo
string s = "banane";
int a = 0;
for (char c : s) {
    if (c == 'a') a++;
}
cout << a << "\n";
for (char& c : s) {  //» & heißt: das Original
    if (c == 'a') c = 'o';
}
cout << s << "\n";
```
?? Was ändert `for (char c : s) c = 'x';` an s?
+ Nichts, c ist nur eine Kopie
- Alle Zeichen werden x
- Nur das erste
= Erst mit char& änderst du s.
!! `string s = "geheim";` Ersetze mit einer Schleife jedes `e` durch `*` und gib s aus.
```start
string s = "geheim";
```
```loesung
string s = "geheim";
for (char& c : s) {
    if (c == 'e') c = '*';
}
cout << s << "\n";
```
% code /for\s*\(/ | Benutze eine Schleife
## Groß und klein
C++ hat kein `upper()` für ganze Texte. Du gehst Zeichen für Zeichen mit `toupper` oder `tolower` durch. Prüfen kannst du mit `isdigit`, `isalpha`, `isupper` und `isspace`.
```demo
string s = "Mia 42";
for (char& c : s) c = toupper(c);
cout << s << "\n";
int ziffern = 0;
for (char c : s) if (isdigit(c)) ziffern++;
cout << ziffern << "\n";
```
?? Was ist `char(tolower('G'))`?
+ g
- G
- 103 als Text
= Ohne char() käme die Zahl dahinter heraus.
!! `string s = "HaLLo";` Mach alles klein und gib es aus.
```start
string s = "HaLLo";
```
```loesung
string s = "HaLLo";
for (char& c : s) c = tolower(c);
cout << s << "\n";
```
% code /tolower\(/ | Benutze tolower
## Text zerlegen
Ein fertiges `split` fehlt. Man nimmt `stringstream` und `getline` mit einem Trennzeichen als drittem Argument.
```demo
stringstream s("rot;grün;blau");
string teil;
while (getline(s, teil, ';')) {  //» Bis zum nächsten ;
    cout << "[" << teil << "]";
}
cout << "\n";
```
?? Was ist das dritte Argument bei getline?
+ Das Trennzeichen
- Die Länge
- Der Ersatz bei Fehlern
= Ohne es liest getline bis zum Zeilenende.
!! `stringstream s("5,10,15");` Zerlege am Komma, wandle mit `stoi` um und gib die Summe aus.
```start
stringstream s("5,10,15");
```
```loesung
stringstream s("5,10,15");
string teil;
int summe = 0;
while (getline(s, teil, ',')) {
    summe += stoi(teil);
}
cout << summe << "\n";
```
% code /getline\(/ | Benutze getline
## Text bauen mit stringstream
Willst du viel zusammensetzen, schreib es in einen `ostringstream` wie in cout und hol dir am Ende mit `.str()` den Text. So kannst du auch `setw` und `setprecision` für Texte nutzen.
```demo
ostringstream o;
o << "Zeit: " << fixed << setprecision(1) << 12.345 << " s";
string text = o.str();  //» Der fertige Text
cout << text << " (" << text.size() << ")\n";
```
?? Wie kommst du an den fertigen Text?
+ `o.str()`
- `o.text()`
- `string(o)`
= str steht für string.
!! Baue mit `ostringstream` den Text `1-2-3-4-5-` in einer Schleife und gib ihn mit cout aus.
```loesung
ostringstream o;
for (int i = 1; i <= 5; i++) {
    o << i << "-";
}
cout << o.str() << "\n";
```
% code /\.str\(\)/ | Hol den Text mit str()
## Vergleichen und umdrehen
Texte vergleichst du mit `==` und `<` (nach Zeichennummer, Großbuchstaben zuerst). `reverse(s.begin(), s.end())` dreht um. `s.begin()` und `s.end()` markieren Anfang und Ende, das wirst du noch oft sehen.
```demo
string a = "Lager";
cout << boolalpha << ("Apfel" < "Birne") << "\n";
reverse(a.begin(), a.end());
cout << a << "\n";
```
?? Was markiert `s.end()`?
+ Die Stelle hinter dem letzten Zeichen
- Das letzte Zeichen
- Die Länge
= Darum passt es zu Schleifen, die vor dem Ende aufhören.
!! `string w = "rentner";` Gib als Wort aus, ob es rückwärts gleich ist.
```start
string w = "rentner";
```
```loesung
string w = "rentner";
string r = w;
reverse(r.begin(), r.end());
cout << boolalpha << (w == r) << "\n";
```
% code /reverse\(|rbegin/ | Benutze reverse
### Wörter zählen
Werte einen Text aus.
!! `string text = "Der Hund und die Katze und die Maus";` Gib aus: `Wörter: 8`, `Zeichen: 35`, `Längstes: Katze`. Alles berechnet.
```start
string text = "Der Hund und die Katze und die Maus";
```
```loesung
string text = "Der Hund und die Katze und die Maus";
stringstream s(text);
string w, laengstes;
int n = 0;
while (s >> w) {
    n++;
    if (w.size() > laengstes.size()) laengstes = w;
}
cout << "Wörter: " << n << "\n";
cout << "Zeichen: " << text.size() << "\n";
cout << "Längstes: " << laengstes << "\n";
```
~ `stringstream` und `>>` holen Wort für Wort
~ Zähle mit und merke dir das längste
~ Gib alles aus
* `while (s >> w)` läuft einmal pro Wort.
% code /stringstream|find|for|while/ | Rechne mit Code

# Arrays und vector
Viele Werte hintereinander im Speicher.
## Einfache Arrays
`int a[4]` reserviert vier Plätze hintereinander. Die Größe steht fest und kann nicht wachsen. Fehlende Startwerte werden 0, wenn du überhaupt `{ }` schreibst. C++ prüft **nicht**, ob du über das Ende hinausgreifst.
```demo
int a[4] = {5, 8, 2};  //» Der vierte wird 0
a[3] = 9;
for (int i = 0; i < 4; i++) cout << a[i] << " ";
cout << "\n";
cout << size(a) << "\n";  //» Anzahl der Plätze
```
?? Welcher ist der letzte gültige Index bei `int a[10]`?
+ 9
- 10
- 11
= a[10] liest fremden Speicher.
!! Lege ein Array mit `3, 6, 9, 12, 15` an und gib es rückwärts mit Leerzeichen aus.
```loesung
int a[] = {3, 6, 9, 12, 15};
for (int i = 4; i >= 0; i--) {
    cout << a[i] << " ";
}
cout << "\n";
```
% code /\w+\[\d*\]\s*=?\s*\{/ | Lege ein Array an
## std::array
`array<int, 4>` ist das moderne Array: gleiche feste Größe, aber es kennt sie selbst (`.size()`), lässt sich kopieren und mit `==` vergleichen.
```demo
array<int, 3> a = {3, 1, 2};
array<int, 3> b = a;  //» Echte Kopie
b[0] = 99;
cout << a[0] << " " << b[0] << " " << a.size() << "\n";
cout << boolalpha << (a == b) << "\n";
```
?? Wann nimmst du array statt vector?
+ Wenn die Anzahl fest und bekannt ist
- Immer
- Wenn es Texte sind
= Zum Beispiel für die 12 Monate oder ein Schachbrett.
!! Lege `array<string, 3>` mit `Rot`, `Gelb`, `Grün` an und gib alle mit einer Schleife untereinander aus.
```loesung
array<string, 3> ampel = {"Rot", "Gelb", "Grün"};
for (const string& f : ampel) {
    cout << f << "\n";
}
```
% code /array</ | Benutze array
## vector: wächst mit
`vector` ist die Liste, die du fast immer nimmst. In spitzen Klammern steht der Typ der Einträge. `push_back` hängt an, `pop_back` nimmt den letzten weg, `size` zählt.
```demo
vector<int> v = {4, 7};
v.push_back(9);
v.push_back(1);
v.pop_back();  //» Die 1 ist wieder weg
cout << v.size() << " " << v.back() << "\n";
```
?? Was liefert `v.pop_back()` zurück?
+ Nichts, hol dir vorher `v.back()`
- Den letzten Wert
- Die neue Größe
= Das ist anders als pop in Python.
!! Lege einen leeren `vector<int>` an, füge mit einer Schleife die Quadrate von 1 bis 6 ein und gib sie mit Leerzeichen aus.
```loesung
vector<int> v;
for (int i = 1; i <= 6; i++) {
    v.push_back(i * i);
}
for (int x : v) cout << x << " ";
cout << "\n";
```
% code /push_back\(/ | Benutze push_back
## vector anlegen
Vier Wege: leer, mit Werten `{1, 2}`, mit Anzahl `(5)` (alles 0), mit Anzahl und Wert `(5, 7)`. Runde und geschweifte Klammern sind hier **verschieden**!
```demo
vector<int> a(3);  //» 0 0 0
vector<int> b(3, 7);  //» 7 7 7
vector<int> c{3, 7};  //» Nur zwei Einträge: 3 und 7
cout << a.size() << b.size() << c.size() << " " << b[2] << "\n";
```
?? Was enthält `vector<int> v(2, 5)`?
+ 5, 5
- 2, 5
- 5 mal die 2
= Runde Klammern: Anzahl, Wert.
!! Lege einen vector mit 5 Texten `"leer"` an, ändere den dritten zu `"Schatz"` und gib alle mit Leerzeichen aus.
```loesung
vector<string> v(5, "leer");
v[2] = "Schatz";
for (const string& s : v) cout << s << " ";
cout << "\n";
```
% code /\(\s*5\s*,\s*"leer"\s*\)/ | Lege ihn mit (5, "leer") an
## at und die Grenzen
`v[i]` prüft nichts: Ein falscher Index liest Müll oder stürzt später ab. `v.at(i)` prüft und stoppt sofort. Am besten prüfst du selbst mit `size()`. Achtung: size ist ohne Vorzeichen, `v.size() - 1` ist bei einem leeren vector riesig.
```demo
vector<int> v = {10, 20, 30};
size_t i = 7;
if (i < v.size()) {
    cout << v[i] << "\n";
} else {
    cout << "Gibt es nicht\n";
}
cout << v.at(1) << "\n";
```
?? Warum ist `v[7]` bei 3 Einträgen gefährlich?
+ Es passiert irgendetwas, ohne Meldung
- Du bekommst immer 0
- Der vector wird größer
= Man nennt es undefiniertes Verhalten.
!! Schreibe `hole(v, i)`, die `v[i]` liefert oder -1, wenn es i nicht gibt. Gib `hole({5, 6}, 1)` und `hole({5, 6}, 9)` aus.
```loesung
int hole(const vector<int>& v, int i) {
    if (i < 0 || i >= (int)v.size()) return -1;
    return v[i];
}
---
cout << hole({5, 6}, 1) << "\n";
cout << hole({5, 6}, 9) << "\n";
```
% test hole({}, 0) == -1 | Leerer vector liefert -1
## Die Schleife für alle Einträge
`for (int x : v)` geht durch alle. Bei großen Einträgen (Texte, Objekte) schreibst du `const auto& x`: Das & spart die Kopie, const verspricht, nichts zu ändern. Zum Ändern nimmst du `auto& x`.
```demo
vector<string> namen = {"Mia", "Ben"};
for (const auto& n : namen) cout << n << " ";  //» Lesen ohne Kopie
cout << "\n";
vector<int> v = {1, 2, 3};
for (auto& x : v) x *= 10;  //» Ändert den vector
cout << v[0] << " " << v[2] << "\n";
```
?? Was ist die beste Wahl zum reinen Lesen von Texten?
+ `const auto& s`
- `auto s`
- `string* s`
= Keine Kopie und kein Ändern aus Versehen.
!! `vector<double> preise = {10, 25, 40};` Erhöhe alle um 10 Prozent (im vector) und gib sie mit Leerzeichen aus.
```start
vector<double> preise = {10, 25, 40};
```
```loesung
vector<double> preise = {10, 25, 40};
for (auto& p : preise) p *= 1.1;
for (auto p : preise) cout << p << " ";
cout << "\n";
```
% code /&\s*\w+\s*:/ | Ändere über eine Referenz mit &
## insert und erase
Einfügen und Löschen in der Mitte brauchen eine Position: `v.begin() + 2` ist die dritte Stelle. Alles dahinter rutscht, bei riesigen Listen dauert das. `clear()` leert alles.
```demo
vector<int> v = {1, 2, 4};
v.insert(v.begin() + 2, 3);  //» Vor Stelle 2
v.erase(v.begin());  //» Den ersten löschen
for (int x : v) cout << x << " ";
cout << "\n";
v.clear();
cout << v.size() << "\n";
```
?? Wie löschst du den zweiten Eintrag?
+ `v.erase(v.begin() + 1)`
- `v.erase(1)`
- `v.remove(2)`
= erase will eine Position, keine Zahl.
!! `vector<string> tage = {"Mo", "Mi", "Do", "Do"};` Füge `Di` richtig ein, lösche ein `Do` und gib alle mit Leerzeichen aus.
```start
vector<string> tage = {"Mo", "Mi", "Do", "Do"};
```
```loesung
vector<string> tage = {"Mo", "Mi", "Do", "Do"};
tage.insert(tage.begin() + 1, "Di");
tage.erase(tage.begin() + 4);
for (const auto& t : tage) cout << t << " ";
cout << "\n";
```
% code /\.insert\(/ | Benutze insert
% code /\.erase\(|pop_back/ | Benutze erase
## Alle passenden löschen
Seit C++20 löscht `erase_if(v, regel)` alles, wofür die Regel wahr ist. Die Regel ist eine kleine Funktion ohne Namen, ein **Lambda**: `[](int x) { return x < 0; }`. `erase(v, wert)` löscht einen bestimmten Wert überall.
```demo
vector<int> v = {5, -1, 8, -3, 5};
erase_if(v, [](int x) { return x < 0; });
erase(v, 5);  //» Alle Fünfen
for (int x : v) cout << x << " ";
cout << "\n";
```
?? Was tut `[](int x) { return x > 9; }`?
+ Es fragt, ob x größer als 9 ist
- Es löscht x
- Es legt einen vector an
= Eine Funktion ohne Namen, die ja oder nein liefert.
!! `vector<int> gegner = {30, 0, 12, 0, 7};` Lösche alle mit 0 Leben und gib den Rest mit Leerzeichen aus.
```start
vector<int> gegner = {30, 0, 12, 0, 7};
```
```loesung
vector<int> gegner = {30, 0, 12, 0, 7};
erase_if(gegner, [](int l) { return l <= 0; });
for (int l : gegner) cout << l << " ";
cout << "\n";
```
% code /erase/ | Benutze erase_if oder erase
## Tabellen: vector im vector
`vector<vector<int>> feld(3, vector<int>(4, 0))` ist ein Feld mit 3 Zeilen und 4 Spalten voller Nullen. Zugriff: erst Zeile, dann Spalte. So speichert man Karten und Spielbretter.
```demo
vector<vector<char>> karte(3, vector<char>(5, '.'));
karte[1][2] = '#';
for (const auto& zeile : karte) {
    for (char c : zeile) cout << c;
    cout << "\n";
}
```
?? Was ist `feld.size()` und `feld[0].size()`?
+ Anzahl der Zeilen und der Spalten
- Beides die Anzahl aller Felder
- Spalten und Zeilen
= Der äußere vector enthält die Zeilen.
!! Baue ein Einmaleins: 4 Zeilen, 4 Spalten, Eintrag ist (Zeile+1) mal (Spalte+1). Gib es aus, Zahlen mit `setw(3)`.
```loesung
vector<vector<int>> m(4, vector<int>(4));
for (int y = 0; y < 4; y++) {
    for (int x = 0; x < 4; x++) {
        m[y][x] = (y + 1) * (x + 1);
        cout << setw(3) << m[y][x];
    }
    cout << "\n";
}
```
% code /vector<vector<|\w+\[\d\]\[\d\]/ | Benutze eine Tabelle
### Bestenliste
Zahlen sammeln, ordnen, auswerten.
!! Lies Zahlen, bis `-1` kommt. Gib danach aus: `Anzahl: n`, `Beste: x`, `Schnitt: y` mit einer Nachkommastelle. Kommt sofort -1, gib nur `Keine Werte` aus.
```loesung
vector<int> v;
int x;
while (cin >> x && x != -1) v.push_back(x);
if (v.empty()) {
    cout << "Keine Werte\n";
    return 0;
}
int beste = v[0];
double summe = 0;
for (int p : v) {
    beste = max(beste, p);
    summe += p;
}
cout << "Anzahl: " << v.size() << "\n";
cout << "Beste: " << beste << "\n";
cout << "Schnitt: " << fixed << setprecision(1) << summe / v.size() << "\n";
```
~ Lies in einer Schleife in einen `vector`
~ Fang den leeren Fall zuerst ab
~ Rechne Beste und Summe in einer Schleife aus
~ Denk beim Schnitt an die Kommazahl
* `while (cin >> x && x != -1)`
% ein 40\n95\n60\n-1 | Drei Werte
% ein -1 | Keine Werte
% ein 7\n8\n-1 | Schnitt mit Komma

# Funktionen
Vom ersten eigenen Befehl bis zu Funktionen als Werte.
## Aufbau einer Funktion
Vorne steht der **Rückgabetyp**, dann der Name, dann die Parameter **mit Typ**. `void` heißt: gibt nichts zurück. Die Funktion muss über `main` stehen, weil C++ von oben nach unten liest.
```demo
int quadrat(int x) {
    return x * x;
}
void linie() {  //» Liefert nichts
    cout << "-----\n";
}
---
linie();
cout << quadrat(7) << "\n";
linie();
```
?? Was bedeutet `void`?
+ Die Funktion gibt nichts zurück
- Die Funktion ist leer
- Die Funktion hat keine Parameter
= Darum steht in ihr auch kein return mit Wert.
!! Schreibe `int summe3(int a, int b, int c)` und gib `summe3(4, 5, 6)` aus.
```loesung
int summe3(int a, int b, int c) {
    return a + b + c;
}
---
cout << summe3(4, 5, 6) << "\n";
```
% test summe3(1, 1, 1) == 3 | summe3 addiert drei Zahlen
## Ankündigen: Prototypen
Willst du die Funktion unter main schreiben, kündige sie oben an: nur die Kopfzeile mit **Semikolon**. Das ist ein Prototyp. In großen Projekten stehen sie in eigenen Dateien, den Headern (`.h`).
```demo
#include <iostream>
using namespace std;

int verdopple(int x);  //» Nur angekündigt

int main() {
    cout << verdopple(21) << "\n";
}

int verdopple(int x) {  //» Hier steht sie wirklich
    return x * 2;
}
```
?? Was fehlt einem Prototyp gegenüber der echten Funktion?
+ Der Block mit dem Code
- Der Name
- Der Rückgabetyp
= Er endet mit einem Semikolon.
!! Der Code übersetzt nicht, weil `hallo` erst unten steht. Ergänze den Prototyp.
```start
#include <iostream>
using namespace std;

int main() {
    hallo("Mia");
}

void hallo(string name) {
    cout << "Hallo " << name << "\n";
}
```
```loesung
#include <iostream>
using namespace std;

void hallo(string name);

int main() {
    hallo("Mia");
}

void hallo(string name) {
    cout << "Hallo " << name << "\n";
}
```
% code /void hallo\([^)]*\)\s*;/ | Kündige hallo oben an
## Kopie oder Original?
Normal bekommt eine Funktion **Kopien**. Änderungen bleiben drinnen. Mit `&` hinter dem Typ (Referenz) bekommt sie das **Original**. Und mit `const &` das Original, aber nur zum Lesen, das spart Zeit bei großen Dingen.
```demo
void kopie(int x) { x = 99; }
void original(int& x) { x = 99; }
int laenge(const string& s) { return s.size(); }  //» Lesen ohne Kopie
---
int a = 1, b = 1;
kopie(a);
original(b);
cout << a << " " << b << " " << laenge("Hallo") << "\n";
```
?? Welcher Parameter ist für einen großen vector am besten, wenn du nur liest?
+ `const vector<int>& v`
- `vector<int> v`
- `vector<int>& v`
= Keine Kopie und kein versehentliches Ändern.
!! Schreibe `void tausche(int& a, int& b)`, die beide vertauscht. Tausche 3 und 8 und gib sie aus.
```loesung
void tausche(int& a, int& b) {
    int alt = a;
    a = b;
    b = alt;
}
---
int x = 3, y = 8;
tausche(x, y);
cout << x << " " << y << "\n";
```
% code /tausche\(\s*int\s*&/ | Benutze Referenzen
## Vorgabewerte
Parameter mit `=` dürfen beim Aufruf fehlen. Sie stehen immer hinten. Benannte Argumente wie in Python gibt es in C++ nicht, es zählt nur die Reihenfolge.
```demo
void zeige(string text, int mal = 1, char ende = '!') {
    for (int i = 0; i < mal; i++) cout << text;
    cout << ende << "\n";
}
---
zeige("Hi");
zeige("Ha", 3);
zeige("Oh", 2, '?');
```
?? Wie änderst du bei `zeige` nur das letzte Argument?
+ Du musst mal trotzdem mit angeben
- `zeige("x", ende='?')`
- `zeige("x", , '?')`
= Man kann nichts überspringen.
!! Schreibe `double rabatt(double preis, int prozent = 10)`. Gib `rabatt(200)` und `rabatt(200, 25)` aus.
```loesung
double rabatt(double preis, int prozent = 10) {
    return preis * (100 - prozent) / 100;
}
---
cout << rabatt(200) << "\n";
cout << rabatt(200, 25) << "\n";
```
% test rabatt(100) == 90 | Vorgabe ist 10 Prozent
## Überladen
Mehrere Funktionen dürfen gleich heißen, wenn ihre **Parameter** verschieden sind. C++ sucht die passende aus. Nur der Rückgabetyp reicht zum Unterscheiden nicht.
```demo
void art(int) { cout << "ganze Zahl\n"; }
void art(double) { cout << "Kommazahl\n"; }
void art(const string&) { cout << "Text\n"; }
---
art(5);
art(5.0);
art("fünf"s);
```
?? Woran unterscheidet C++ überladene Funktionen?
+ An Anzahl und Typ der Parameter
- Am Rückgabetyp
- An der Reihenfolge im Code
= Der Rückgabetyp zählt nicht.
!! Schreibe zwei Funktionen `groesser`: eine für zwei `int`, eine für zwei `string` (die den **längeren** liefert). Gib `groesser(4, 9)` und `groesser("Maus"s, "Elefant"s)` aus.
```loesung
int groesser(int a, int b) { return a > b ? a : b; }
string groesser(string a, string b) { return a.size() > b.size() ? a : b; }
---
cout << groesser(4, 9) << "\n";
cout << groesser("Maus"s, "Elefant"s) << "\n";
```
% test groesser(-1, -5) == -1 | Zahlen klappen
## Mehrere Werte zurückgeben
Eine Funktion gibt nur einen Wert zurück, aber der darf ein `pair`, `tuple` oder eigener Typ sein. Mit `auto [a, b] = f();` packst du ihn gleich aus.
```demo
pair<int, int> teile(int a, int b) {
    return {a / b, a % b};
}
---
auto [ganz, rest] = teile(17, 5);  //» Auspacken
cout << ganz << " Rest " << rest << "\n";
```
?? Wie heißt der erste Teil eines `pair p` ohne Auspacken?
+ `p.first`
- `p[0]`
- `p.erste`
= Der zweite heißt p.second.
!! Schreibe `grenzen(const vector<int>& v)`, die kleinsten und größten Wert als pair liefert. Gib für `{4, 9, 1, 7}` beide in einer Zeile aus.
```loesung
pair<int, int> grenzen(const vector<int>& v) {
    int kl = v[0], gr = v[0];
    for (int x : v) {
        kl = min(kl, x);
        gr = max(gr, x);
    }
    return {kl, gr};
}
---
auto [kl, gr] = grenzen({4, 9, 1, 7});
cout << kl << " " << gr << "\n";
```
% test grenzen({5}).first == 5 && grenzen({-2, 3}).second == 3 | Auch mit einem Wert und Minus
## Lokale und statische Variablen
Variablen in einer Funktion verschwinden am Ende. Mit `static` bleibt sie **erhalten** und wird nur beim ersten Mal angelegt. So kann eine Funktion mitzählen, ohne globale Variable.
```demo
int naechste() {
    static int n = 0;  //» Nur einmal auf 0 gesetzt
    n++;
    return n;
}
---
naechste();
naechste();
cout << naechste() << "\n";
```
?? Was käme ohne static heraus?
+ Immer 1
- Immer 0
- Auch 3
= n würde bei jedem Aufruf neu mit 0 starten.
!! Schreibe `string ticket()`, die bei jedem Aufruf `T1`, `T2`, `T3` liefert. Gib drei davon in einer Zeile mit Leerzeichen aus.
```loesung
string ticket() {
    static int n = 0;
    n++;
    return "T" + to_string(n);
}
---
for (int i = 0; i < 3; i++) cout << ticket() << " ";
cout << "\n";
```
% code /static/ | Benutze static
## Lambdas
Ein **Lambda** ist eine Funktion ohne Namen, direkt an Ort und Stelle: `[](int x) { return x * 2; }`. In den eckigen Klammern steht, welche Variablen von außen es benutzen darf: `[&]` alle als Original, `[=]` alle als Kopie.
```demo
auto doppelt = [](int x) { return x * 2; };
cout << doppelt(21) << "\n";
int summe = 0;
auto dazu = [&](int x) { summe += x; };  //» & greift auf summe zu
dazu(5);
dazu(8);
cout << summe << "\n";
```
?? Was bedeutet `[&]`?
+ Das Lambda darf die Variablen außen benutzen und ändern
- Das Lambda hat keine Parameter
- Es liefert eine Adresse
= Ohne etwas in den Klammern sieht es außen nichts.
!! `int grenze = 10;` Lege ein Lambda `gross` an, das prüft, ob x größer als `grenze` ist. Gib `gross(4)` und `gross(15)` als Wörter aus.
```start
int grenze = 10;
```
```loesung
int grenze = 10;
auto gross = [&](int x) { return x > grenze; };
cout << boolalpha << gross(4) << "\n" << gross(15) << "\n";
```
% code /\[\s*[&=]?\s*(grenze)?\s*\]\s*\(/ | Benutze ein Lambda
## Funktionen übergeben
Mit `function<int(int)>` beschreibst du „eine Funktion, die ein int nimmt und ein int liefert“. Damit kannst du Funktionen in Variablen legen, in Listen sammeln und an andere übergeben.
```demo
int wende_an(int x, const function<int(int)>& f) {
    return f(f(x));  //» Zweimal
}
---
cout << wende_an(3, [](int x) { return x + 10; }) << "\n";
cout << wende_an(3, [](int x) { return x * x; }) << "\n";
```
?? Was beschreibt `function<bool(string)>`?
+ Eine Funktion, die einen Text bekommt und ja oder nein liefert
- Eine Funktion, die Text liefert
- Einen Text mit bool
= Vor der Klammer steht der Rückgabetyp.
!! Schreibe `int zaehle(const vector<int>& v, const function<bool(int)>& regel)`, die zählt, für wie viele die Regel stimmt. Gib aus, wie viele in `{1, 2, 3, 4, 6}` gerade sind.
```loesung
int zaehle(const vector<int>& v, const function<bool(int)>& regel) {
    int n = 0;
    for (int x : v) if (regel(x)) n++;
    return n;
}
---
cout << zaehle({1, 2, 3, 4, 6}, [](int x) { return x % 2 == 0; }) << "\n";
```
% test zaehle({5, 6}, [](int) { return true; }) == 2 | Funktioniert mit jeder Regel
## Rekursion
Eine Funktion, die sich selbst aufruft. Sie braucht einen Fall, bei dem **Schluss** ist, und einen Schritt zu etwas Kleinerem. Ohne Schluss läuft der Stapelspeicher über (stack overflow), und das Programm stürzt ab.
```demo
int ggt(int a, int b) {
    if (b == 0) return a;  //» Schluss
    return ggt(b, a % b);  //» Kleinere Aufgabe
}
---
cout << ggt(48, 36) << "\n";
```
?? Was ist `ggt(10, 0)`?
+ 10
- 0
- Ein Absturz
= Der Schlussfall greift sofort.
!! Schreibe rekursiv `long long hoch(int b, int e)` für b hoch e (`e = 0` ergibt 1). Gib `hoch(2, 40)` aus.
```loesung
long long hoch(int b, int e) {
    if (e == 0) return 1;
    return b * hoch(b, e - 1);
}
---
cout << hoch(2, 40) << "\n";
```
% test hoch(3, 4) == 81 | hoch(3, 4) ist 81
% code /return[^;]*hoch\(/ | Rufe die Funktion in sich selbst auf
### Zahlenrater
Der Computer rät deine Zahl.
!! Schreibe `int rate(int geheim, int lo, int hi)`, die durch Halbieren zählt, wie viele Versuche nötig sind (Mitte ist `(lo + hi) / 2`). Schreibe das rekursiv. Gib für die Zahlen 1, 50 und 77 im Bereich 1 bis 100 je eine Zeile `50: 1` aus.
```loesung
int rate(int geheim, int lo, int hi) {
    int m = (lo + hi) / 2;
    if (m == geheim) return 1;
    if (geheim < m) return 1 + rate(geheim, lo, m - 1);
    return 1 + rate(geheim, m + 1, hi);
}
---
for (int g : {1, 50, 77}) {
    cout << g << ": " << rate(g, 1, 100) << "\n";
}
```
~ Rechne die Mitte aus
~ Ist es die Zahl, war es ein Versuch
~ Sonst 1 plus die Versuche in der richtigen Hälfte
* Links geht es mit `m - 1` weiter, rechts mit `m + 1`.
% test rate(3, 1, 5) == 1 && rate(100, 1, 100) == 7 | Andere Bereiche stimmen auch
