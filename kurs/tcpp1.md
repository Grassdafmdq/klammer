# Aufbau und Ausgabe
Was jede Zeile in einem C++-Programm bedeutet.
## Das Gerüst
Jedes C++-Programm hat eine Funktion **main**: Dort geht es los. `#include <iostream>` holt die Werkzeuge für Ausgaben. Die geschweiften Klammern `{ }` zeigen, wo main beginnt und endet. Und jede Anweisung endet mit einem **Semikolon**.

Anders als Python wird C++ erst komplett **übersetzt** (kompiliert) und dann ausgeführt. Darum läuft es so schnell, und darum findet der Übersetzer viele Fehler schon vorher.
```demo
cout << "Hallo\n";  //» Ausgeben, Semikolon am Ende
cout << "Zweite Anweisung\n";
```
?? Wo beginnt jedes C++-Programm?
+ In der Funktion main
- In der ersten Zeile der Datei
- Bei cout
= Egal, was sonst noch da steht: main wird zuerst ausgeführt.
!! Gib `Programm läuft` aus.
```loesung
cout << "Programm läuft\n";
```
## cout
`cout` ist der Bildschirm, die Pfeile `<<` schieben etwas dorthin. Du darfst beliebig viel aneinanderhängen. Anders als bei Python kommt **kein** Leerzeichen dazwischen, das musst du selbst schreiben.
```demo
cout << "Punkte: " << 120 << "\n";  //» Text, Zahl, Umbruch
cout << 1 << 2 << 3 << "\n";  //» Ergibt 123, ohne Lücken
```
?? Was gibt `cout << "a" << "b";` aus?
+ `ab`
- `a b`
- `a` und `b` in zwei Zeilen
= cout fügt nichts von selbst ein.
!! Gib `Level 5 von 10` aus, mit den Zahlen 5 und 10 als Zahlen.
```loesung
cout << "Level " << 5 << " von " << 10 << "\n";
```
% code /<<\s*5\b/ | Schreibe die 5 als Zahl
## Neue Zeile: \n und endl
`"\n"` springt in die nächste Zeile. `endl` tut das auch, schickt aber zusätzlich alles sofort zum Bildschirm. Das ist bei vielen Ausgaben deutlich langsamer, darum nimmt man meist `"\n"`.
```demo
cout << "Eins\nZwei\n";  //» Zwei Zeilen in einem Text
cout << "Drei" << endl;
```
?? Warum ist `"\n"` meist besser als `endl`?
+ Es ist schneller
- endl ist falsch
- endl macht zwei Umbrüche
= endl leert jedes Mal den Ausgabespeicher.
!! Gib `Oben`, eine leere Zeile und `Unten` aus, mit nur einem `cout`.
```loesung
cout << "Oben\n\nUnten\n";
```
% nicht /cout[\s\S]*cout/ | Nur ein cout
## Sonderzeichen
Wie in Python macht der Backslash aus dem nächsten Zeichen etwas Besonderes: `\t` Tabulator, `\"` Anführungszeichen, `\\` ein einzelner Backslash. Willst du gar nichts Besonderes, nimm einen rohen Text: `R"(...)"`.
```demo
cout << "Name\tAlter\nMia\t12\n";
cout << "Sie sagt \"Hi\"\n";
cout << R"(C:\neu\test)" << "\n";  //» Roh, nichts wird umgewandelt
```
?? Wie gibst du ein Anführungszeichen aus?
+ `\"`
- `""`
- `'"`
= Ohne Backslash würde der Text dort enden.
!! Gib genau aus: `Pfad: "C:\Spiele"`
```loesung
cout << "Pfad: \"C:\\Spiele\"\n";
```
## Kommentare
`//` gilt bis zum Ende der Zeile. `/* ... */` geht über mehrere Zeilen. Der Übersetzer überspringt beides. Damit kannst du Code auch kurz abschalten.
```demo
// Schaden wird vom Schild halbiert
int schaden = 40 / 2;
cout << schaden << "\n";
/* Diese beiden Zeilen
   sieht nur der Mensch */
```
?? Was ist ein guter Kommentar?
+ Er erklärt, warum etwas so gemacht wird
- Er wiederholt den Code in Worten
- Er steht in jeder Zeile
= Was passiert, sieht man im Code selbst.
!! Schalte die mittlere Zeile mit `//` ab.
```start
cout << "A\n";
cout << "kaputt\n";
cout << "B\n";
```
```loesung
cout << "A\n";
// cout << "kaputt\n";
cout << "B\n";
```
## std:: und using namespace
Alles aus der Standardbibliothek lebt im Namensraum `std`. Eigentlich heißt es also `std::cout`. Mit `using namespace std;` sparst du dir das `std::`. In großen Projekten schreibt man es lieber aus, damit es keine Verwechslung gibt.
```demo
#include <iostream>

int main() {
    std::cout << "Ohne using\n";  //» Ausgeschrieben
    using std::cout;  //» Nur cout abkürzen
    cout << "Mit using\n";
}
```
?? Was bedeutet `std::`?
+ „Aus der Standardbibliothek“
- „Ausgabe“
- „Start“
= Der doppelte Doppelpunkt heißt: aus diesem Bereich.
!! Schreibe das Programm ohne `using`, mit `std::cout`, und gib `Pur` aus.
```start
#include <iostream>

int main() {

}
```
```loesung
#include <iostream>

int main() {
    std::cout << "Pur\n";
}
```
% code /std::cout/ | Benutze std::cout
% nicht /using/ | Ohne using
## Ausgabe formen
Mit `<iomanip>` bestimmst du, wie Zahlen aussehen: `fixed << setprecision(2)` heißt genau zwei Nachkommastellen. Das gilt ab dann für alle folgenden Kommazahlen.
```demo
double pi = 3.14159265;
cout << pi << "\n";  //» Normal: 6 Stellen insgesamt
cout << fixed << setprecision(2) << pi << "\n";
cout << 5.0 << "\n";  //» Gilt weiter: 5.00
```
?? Was gibt `cout << fixed << setprecision(1) << 2.25;` ungefähr aus?
+ Eine Stelle nach dem Punkt
- Eine Stelle insgesamt
- 2.25
= fixed zählt nur die Nachkommastellen.
!! `double preis = 4.5;` Gib `4.50 Euro` aus.
```start
double preis = 4.5;
```
```loesung
double preis = 4.5;
cout << fixed << setprecision(2) << preis << " Euro\n";
```
% code /setprecision\(\s*2\s*\)/ | Benutze setprecision(2)
## Spalten mit setw
`setw(8)` macht die **nächste** Ausgabe 8 Zeichen breit. Normal steht der Inhalt rechts, mit `left` links. `setfill('0')` füllt mit Nullen. Anders als setprecision gilt setw nur einmal.
```demo
cout << left << setw(8) << "Name" << right << setw(6) << "Punkte\n";
cout << left << setw(8) << "Mia" << right << setw(6) << 120 << "\n";
cout << setfill('0') << setw(3) << 7 << "\n";  //» 007
```
?? Wie lange gilt `setw(5)`?
+ Nur für die nächste Ausgabe
- Bis zum Ende des Programms
- Für die ganze Zeile
= Darum schreibt man es jedes Mal neu.
!! Gib 5, 50 und 500 untereinander aus, jeweils rechtsbündig mit Breite 6.
```loesung
cout << setw(6) << 5 << "\n";
cout << setw(6) << 50 << "\n";
cout << setw(6) << 500 << "\n";
```
% code /setw\(/ | Benutze setw

# Datentypen
In C++ hat jede Variable einen festen Typ. Hier lernst du alle wichtigen.
## int
Beim Anlegen nennst du zuerst den **Typ**, dann den Namen: `int leben = 3;`. Ab dann passt nur noch dieser Typ hinein. Ein `int` ist eine ganze Zahl von etwa minus 2 bis plus 2 Milliarden.
```demo
int leben = 3;
leben = 5;  //» Ändern: ohne int davor
int gold = leben * 10;
cout << leben << " " << gold << "\n";
```
?? Was ist falsch an `int x = 1; int x = 2;`?
+ x wird zweimal angelegt
- 2 ist zu groß
- Es fehlt ein Semikolon
= Beim zweiten Mal schreibt man nur x = 2.
!! Lege `breite` mit 12 und `hoehe` mit 8 als int an und gib die Fläche aus.
```loesung
int breite = 12;
int hoehe = 8;
cout << breite * hoehe << "\n";
```
% code /int\s+breite/ | Lege breite als int an
## double und float
Für Kommazahlen gibt es `double` (etwa 15 genaue Stellen) und `float` (etwa 7, halb so viel Speicher). Normal nimmst du `double`. Bei Spielen und Grafik ist `float` üblich, dort schreibt man ein f an die Zahl: `0.5f`.
```demo
double genau = 1.0 / 3.0;
float kurz = 1.0f / 3.0f;
cout << setprecision(12) << genau << "\n";
cout << kurz << "\n";  //» Ab der 8. Stelle ungenau
```
?? Was bedeutet das f in `2.5f`?
+ Die Zahl ist ein float
- Die Zahl ist fest
- Fehler
= Ohne f ist eine Kommazahl ein double.
!! Lege `double tempo = 12.5;` und `double zeit = 4;` an und gib die Strecke aus (Tempo mal Zeit).
```loesung
double tempo = 12.5;
double zeit = 4;
cout << tempo * zeit << "\n";
```
% code /double/ | Benutze double
## bool
`bool` kennt nur `true` und `false`. Beim Ausgeben zeigt C++ aber `1` und `0`. Mit `boolalpha` schreibt es die Wörter aus.
```demo
bool lebt = true;
cout << lebt << "\n";  //» 1
cout << boolalpha << lebt << "\n";  //» true
cout << (5 > 9) << "\n";  //» false, boolalpha gilt weiter
```
?? Was gibt `cout << false;` ohne boolalpha aus?
+ 0
- false
- Nichts
= false ist intern die 0, true die 1.
!! Lege `bool offen = 7 > 3;` an und gib es als Wort aus.
```loesung
bool offen = 7 > 3;
cout << boolalpha << offen << "\n";
```
% code /boolalpha/ | Benutze boolalpha
## char
`char` ist genau **ein** Zeichen und steht in **einfachen** Anführungszeichen: `'A'`. Dahinter steckt eine Zahl, `'A'` ist 65. Darum kann man mit Zeichen rechnen.
```demo
char note = 'A';
note = note + 1;  //» Der nächste Buchstabe
cout << note << "\n";
cout << int('A') << "\n";  //» Die Zahl dahinter
cout << char(100) << "\n";
```
?? Was ist der Unterschied zwischen `'A'` und `"A"`?
+ 'A' ist ein Zeichen, "A" ein Text
- Es gibt keinen
- 'A' ist ein Kommentar
= Einfach für ein Zeichen, doppelt für Texte.
!! Gib mit einer Schleife und `char` das Alphabet von A bis H ohne Leerzeichen aus.
```loesung
for (char c = 'A'; c <= 'H'; c++) {
    cout << c;
}
cout << "\n";
```
% code /char/ | Benutze char
## string
`string` ist ein Text beliebiger Länge. Er gehört nicht zur Sprache selbst, sondern kommt aus `<string>`. Mit `+` hängst du Texte aneinander, mit `+=` verlängerst du einen.
```demo
string name = "Mia";
string gruss = "Hallo " + name;
gruss += "!";
cout << gruss << " " << gruss.size() << "\n";  //» size ist die Länge
```
?? Welche Zeile ist richtig?
+ `string s = "Hi";`
- `string s = 'Hi';`
- `String s = "Hi";`
= Doppelte Anführungszeichen und klein geschrieben.
!! Lege `vor` mit `"Ben"` und `nach` mit `"Stark"` an. Baue daraus `voll` mit Leerzeichen und gib es aus.
```loesung
string vor = "Ben";
string nach = "Stark";
string voll = vor + " " + nach;
cout << voll << "\n";
```
% code /string\s+voll/ | Lege voll als string an
## Größere und kleinere Zahlen
Reicht `int` nicht, nimm `long long` (bis etwa 9 Trillionen). `unsigned` heißt ohne Minus. Wenn du die genaue Größe brauchst, gibt es `int8_t`, `uint8_t`, `int32_t`, `int64_t`. `sizeof` zeigt die Größe in Byte.
```demo
long long sterne = 200'000'000'000;  //» Striche machen es lesbar
cout << sterne << "\n";
cout << sizeof(int) << " " << sizeof(long long) << " " << sizeof(char) << "\n";
```
?? Welcher Typ passt für 8 Milliarden Menschen?
+ long long
- int
- char
= int endet bei etwa 2,1 Milliarden.
!! Gib aus, wie viele Sekunden 1000 Jahre haben (mal 365 mal 24 mal 3600). Benutze `long long`.
```loesung
long long s = 1000LL * 365 * 24 * 3600;
cout << s << "\n";
```
% code /long long|LL/ | Benutze long long
## Überlauf
Passt ein Ergebnis nicht in den Typ, läuft er über, wie ein Tacho nach 999999. Bei `unsigned` springt er auf 0. Bei `int` ist das Verhalten nicht einmal festgelegt, es kann alles passieren. C++ warnt dich dabei **nicht**.
```demo
unsigned char klein = 255;  //» Größter Wert für 1 Byte
klein++;
cout << int(klein) << "\n";  //» 0
cout << INT_MAX << "\n";  //» Größter int
unsigned int u = 0;
u--;
cout << u << "\n";  //» Riesig statt -1
```
?? `unsigned int gold = 5; gold -= 6;` Was passiert?
+ gold wird riesig groß
- gold wird -1
- Das Programm meldet einen Fehler
= Unter 0 geht es bei unsigned nicht, es springt ans andere Ende.
!! Der Code läuft über. Ändere den Typ von `ergebnis` und rechne so, dass das richtige Ergebnis `6000000000` kommt.
```start
int a = 3000000;
int b = 2000;
int ergebnis = a * b;
cout << ergebnis << "\n";
```
```loesung
long long a = 3000000;
int b = 2000;
long long ergebnis = a * b;
cout << ergebnis << "\n";
```
% code /long long|int64_t/ | Benutze einen größeren Typ
## auto
Mit `auto` findet der Übersetzer den Typ selbst heraus, aus dem Wert auf der rechten Seite. Der Typ steht danach trotzdem fest. Das ist praktisch bei langen Typnamen, bei einfachen Zahlen schreibst du ihn besser hin.
```demo
auto a = 5;  //» int
auto b = 5.0;  //» double
auto c = "Hi"s;  //» string, wegen dem s
cout << a / 2 << " " << b / 2 << " " << c.size() << "\n";
```
?? Welchen Typ hat `auto x = 3.0;`?
+ double
- int
- Er kann sich später ändern
= Der Punkt entscheidet.
!! Lege `auto` Variablen `n = 7` und `h = 0.5` an und gib ihr Produkt aus.
```loesung
auto n = 7;
auto h = 0.5;
cout << n * h << "\n";
```
% code /auto/ | Benutze auto
## const
`const` macht eine Variable unveränderlich. Versuchst du es doch, übersetzt C++ gar nicht erst. Für Werte, die schon beim Übersetzen feststehen, gibt es das strengere `constexpr`.
```demo
const int MAX_LEBEN = 3;
constexpr double G = 9.81;
// MAX_LEBEN = 5;   würde nicht übersetzt
cout << MAX_LEBEN << " " << G * 2 << "\n";
```
?? Wann merkst du, dass du ein `const` ändern willst?
+ Beim Übersetzen, bevor es läuft
- Erst wenn das Programm abstürzt
- Gar nicht
= Das ist der große Vorteil.
!! Lege `const int FELD = 32;` an und gib aus, wie viele Pixel 20 Felder breit sind.
```loesung
const int FELD = 32;
cout << 20 * FELD << "\n";
```
% code /const/ | Benutze const
## Typen umwandeln
Bei `int x = 3.9;` schneidet C++ still ab, x ist 3. Besser machst du es sichtbar: `static_cast<int>(3.9)` oder kurz `int(3.9)`. Mit geschweiften Klammern `int x{3.9}` verbietet C++ solche Verluste sogar.
```demo
double d = 7.9;
int i = static_cast<int>(d);  //» Abgeschnitten, nicht gerundet
cout << i << "\n";
cout << round(d) << "\n";
int summe = 7, anzahl = 2;
cout << double(summe) / anzahl << "\n";  //» 3.5 statt 3
```
?? Was ist `int(5.99)`?
+ 5
- 6
- Ein Fehler
= Es wird abgeschnitten.
!! `int punkte = 17, spiele = 4;` Gib den genauen Durchschnitt `4.25` aus.
```start
int punkte = 17, spiele = 4;
```
```loesung
int punkte = 17, spiele = 4;
cout << double(punkte) / spiele << "\n";
```
% code /static_cast<|double\(|\(double\)|1\.0/ | Wandle in double um
## Text und Zahl umwandeln
`to_string(42)` macht Text aus einer Zahl. `stoi("42")` macht eine ganze Zahl aus Text, `stod("2.5")` eine Kommazahl. Der Name kommt von *string to int*.
```demo
string s = to_string(42) + "!";
cout << s << "\n";
cout << stoi("15") + 5 << "\n";
cout << stod("2.5") * 2 << "\n";
```
?? Was ist `to_string(1) + to_string(2)`?
+ `12`
- `3`
- Ein Fehler
= Beide sind Texte und werden aneinandergehängt.
!! `string a = "19", b = "23";` Gib die Summe der beiden Zahlen aus.
```start
string a = "19", b = "23";
```
```loesung
string a = "19", b = "23";
cout << stoi(a) + stoi(b) << "\n";
```
% code /stoi\(/ | Benutze stoi
## Startwerte sind Pflicht
Legst du `int x;` ohne Wert an, steht darin **Müll**: was zufällig im Speicher lag. C++ setzt es nicht auf 0. Gewöhn dir an, immer einen Startwert zu geben. `int x{};` ergibt sicher 0.
```demo
int punkte{};  //» Sicher 0
double tempo = 0.0;
string name;  //» string ist von selbst leer
cout << punkte << " " << tempo << " [" << name << "]\n";
```
?? Was steht in `int x;` innerhalb von main?
+ Irgendein zufälliger Wert
- Immer 0
- Nichts, es gibt einen Fehler
= Solche Fehler sind schwer zu finden, weil es manchmal klappt.
!! In diesem Code fehlt ein Startwert. Ergänze ihn, sodass sicher `15` herauskommt.
```start
int summe;
for (int i = 1; i <= 5; i++) summe += i;
cout << summe << "\n";
```
```loesung
int summe = 0;
for (int i = 1; i <= 5; i++) summe += i;
cout << summe << "\n";
```
% code /int\s+summe\s*(=\s*0|\{\s*0?\s*\})/ | Gib summe den Startwert 0
### Steckbrief
Alle Typen in einem Programm.
!! Lege an: `string name = "Kiro"`, `int level = 12`, `double groesse = 1.75`, `char klasse = 'S'`, `bool boss = true`. Gib jede in einer eigenen Zeile aus, zum Beispiel `Name: Kiro`. Die Größe hat zwei Nachkommastellen, boss erscheint als Wort.
```loesung
string name = "Kiro";
int level = 12;
double groesse = 1.75;
char klasse = 'S';
bool boss = true;
cout << "Name: " << name << "\n";
cout << "Level: " << level << "\n";
cout << "Größe: " << fixed << setprecision(2) << groesse << "\n";
cout << "Klasse: " << klasse << "\n";
cout << "Boss: " << boolalpha << boss << "\n";
```
~ Lege alle fünf Variablen mit dem richtigen Typ an
~ Gib sie untereinander aus: Name, Level, Größe, Klasse, Boss
~ `boolalpha` macht aus 1 das Wort true
* Das Zeichen steht in einfachen Anführungszeichen.
% code /char/ | Benutze char
% code /bool/ | Benutze bool

# Rechnen
Operatoren, ihre Fallen und die Mathe-Funktionen.
## Ganze Zahlen teilen
Teilst du zwei **ganze** Zahlen, ist das Ergebnis auch ganz: `7 / 2` ist 3. Der Rest fällt weg. Erst wenn eine Seite eine Kommazahl ist, kommt 3.5 heraus. Das ist anders als in Python!
```demo
cout << 7 / 2 << "\n";  //» 3
cout << 7.0 / 2 << "\n";  //» 3.5
cout << 7 % 2 << "\n";  //» Der Rest: 1
```
?? Was ist `1 / 2 * 10` in C++?
+ 0
- 5
- 5.0
= Zuerst 1 / 2 = 0, dann mal 10.
!! Gib `9 / 4` einmal als ganze Zahl, darunter den Rest, darunter genau als Kommazahl aus.
```loesung
cout << 9 / 4 << "\n";
cout << 9 % 4 << "\n";
cout << 9.0 / 4 << "\n";
```
% code /%/ | Benutze % für den Rest
## Kurzformen
`x += 5` ist `x = x + 5`. Genauso `-=`, `*=`, `/=` und `%=`. Für plus 1 und minus 1 gibt es sogar `x++` und `x--`. Daher kommt der Name C++: C plus eins.
```demo
int x = 10;
x += 5;
x *= 2;
x--;
cout << x << "\n";  //» 29
```
?? Woher kommt der Name C++?
+ Aus dem Operator ++, also C und eins mehr
- Von den Noten
- Aus zwei Firmennamen
= Es war die Weiterentwicklung der Sprache C.
!! Starte mit `int n = 8;`, teile es mit `/=` durch 2, zähle mit `++` eins dazu und gib es aus.
```loesung
int n = 8;
n /= 2;
n++;
cout << n << "\n";
```
% code /\/=/ | Benutze /=
% code /\+\+/ | Benutze ++
## x++ oder ++x?
Beide erhöhen um 1. Der Unterschied zeigt sich nur, wenn du den Wert **sofort** benutzt: `x++` liefert den **alten** Wert, `++x` den **neuen**. Allein in einer Zeile ist es egal.
```demo
int a = 5;
cout << a++ << "\n";  //» 5, danach ist a 6
cout << a << "\n";
cout << ++a << "\n";  //» Erst erhöhen: 7
```
?? `int x = 1; int y = x++;` Was ist y?
+ 1
- 2
- 0
= y bekommt den alten Wert, danach wird x zu 2.
!! `int i = 3;` Gib mit `i++` die 3 aus und danach mit `++i` die 5, in zwei Zeilen.
```start
int i = 3;
```
```loesung
int i = 3;
cout << i++ << "\n";
cout << ++i << "\n";
```
% code /i\+\+/ | Benutze i++
% code /\+\+i/ | Benutze ++i
## Mathe-Funktionen
`<cmath>` bringt `sqrt` (Wurzel), `pow(a, b)` (a hoch b), `abs`, `hypot`, `sin`, `cos` und mehr. Es gibt in C++ kein `**`, und `^` bedeutet etwas völlig anderes (bitweises Entweder-oder)!
```demo
cout << sqrt(81) << "\n";
cout << pow(2, 10) << "\n";
cout << (2 ^ 10) << "\n";  //» 8, nicht 1024!
cout << hypot(3, 4) << "\n";
```
?? Wie rechnest du 5 hoch 3?
+ `pow(5, 3)`
- `5 ^ 3`
- `5 ** 3`
= Oder einfach 5 * 5 * 5.
!! Gib die Länge der Diagonale eines Bildschirms mit 1920 mal 1080 Pixeln aus, mit `hypot`, auf 1 Stelle nach dem Punkt.
```loesung
cout << fixed << setprecision(1) << hypot(1920, 1080) << "\n";
```
% code /hypot\(|sqrt\(/ | Benutze hypot
## Runden
`round` rundet normal, `floor` immer ab, `ceil` immer auf, `trunc` schneidet ab. Alle liefern ein `double`. Bei negativen Zahlen sind `floor` und `trunc` verschieden.
```demo
cout << round(2.5) << " " << floor(2.9) << " " << ceil(2.1) << "\n";
cout << floor(-2.5) << " " << trunc(-2.5) << "\n";  //» -3 und -2
```
?? Was ist `ceil(4.0)`?
+ 4
- 5
- 3
= Es ist schon glatt.
!! 100 Spieler, 8 passen in einen Server. Gib aus, wie viele Server nötig sind, mit `ceil`. Achte auf das Teilen!
```loesung
cout << ceil(100 / 8.0) << "\n";
```
% code /ceil\(/ | Benutze ceil
## min, max und clamp
`min(a, b)` und `max(a, b)` brauchen zwei Werte vom **gleichen** Typ. Mehr als zwei gehen in geschweiften Klammern. `clamp(x, unten, oben)` hält x in Grenzen, das brauchst du in jedem Spiel für Lebenspunkte und Bildschirmränder.
```demo
cout << max(3, 8) << " " << min({5, 2, 9}) << "\n";
cout << clamp(130, 0, 100) << "\n";  //» Nicht über 100
cout << clamp(-5, 0, 100) << "\n";  //» Nicht unter 0
```
?? Warum geht `max(3, 2.5)` nicht?
+ int und double sind verschiedene Typen
- 2.5 ist kleiner
- max gibt es nicht
= Mit max(3.0, 2.5) klappt es.
!! `int leben = 80;` Ein Heiltrank gibt 50, das Maximum ist 100. Gib das neue Leben mit `clamp` oder `min` aus.
```start
int leben = 80;
```
```loesung
int leben = 80;
leben = clamp(leben + 50, 0, 100);
cout << leben << "\n";
```
% code /clamp\(|min\(/ | Benutze clamp oder min
## Vergleichen
`==`, `!=`, `<`, `>`, `<=`, `>=` liefern ein `bool`. Achtung: `if (x = 5)` ist in C++ **erlaubt** und legt 5 in x ab, statt zu vergleichen. Und Ketten wie `0 < x < 10` tun nicht, was du denkst.
```demo
cout << boolalpha;
cout << (3 == 3) << " " << (3 != 3) << "\n";
int x = 50;
cout << (0 < x && x < 10) << "\n";  //» So prüft man einen Bereich
cout << ((0 < x) < 10) << "\n";  //» Falle: true ist 1, und 1 < 10
```
?? Wie prüfst du richtig, ob x zwischen 1 und 6 liegt?
+ `x >= 1 && x <= 6`
- `1 <= x <= 6`
- `x == 1..6`
= In C++ muss man beide Vergleiche ausschreiben.
!! `int alter = 15;` Gib als Wort aus, ob das Alter von 13 bis 19 geht.
```start
int alter = 15;
```
```loesung
int alter = 15;
cout << boolalpha << (alter >= 13 && alter <= 19) << "\n";
```
% code /&&/ | Benutze &&
## Und, oder, nicht
`&&` und, `||` oder, `!` nicht. C++ hört auf, sobald das Ergebnis feststeht: Bei `a && b` wird b nur geprüft, wenn a wahr ist. Das nutzt man als Schutz: `n != 0 && 10 / n > 2` teilt nie durch 0.
```demo
int n = 0;
if (n != 0 && 10 / n > 2) cout << "groß\n";  //» Rechts wird nie gerechnet
else cout << "sicher\n";
cout << boolalpha << (!true || true) << "\n";
```
?? Was ist `true || (1 / 0 > 5)`?
+ true, rechts wird nicht ausgewertet
- Ein Absturz
- false
= Bei oder reicht ein true.
!! `bool schluessel = false, dietrich = true, wache = false;` Gib als Wort aus, ob du reinkommst: Schlüssel **oder** Dietrich, und **keine** Wache.
```start
bool schluessel = false, dietrich = true, wache = false;
```
```loesung
bool schluessel = false, dietrich = true, wache = false;
cout << boolalpha << ((schluessel || dietrich) && !wache) << "\n";
```
% code /\|\|/ | Benutze ||
% code /!/ | Benutze !
## Bits
C++ kommt nah an die Maschine heran. `&`, `|`, `^`, `~` arbeiten auf einzelnen Bits, `<<` und `>>` schieben sie. Einmal nach links ist mal 2. Damit packt man viele Ja-Nein-Angaben in eine Zahl.
```demo
const int GIFT = 1, FEUER = 2, EIS = 4;  //» Je ein Bit
int status = GIFT | EIS;  //» Beide an
cout << status << "\n";
cout << ((status & FEUER) ? "brennt" : "brennt nicht") << "\n";
cout << (1 << 5) << "\n";  //» 32
```
?? Was ist `6 & 2` (110 und 010)?
+ 2
- 8
- 6
= Nur das Bit, das in beiden an ist.
!! Gib mit einer Schleife `1 << i` für i von 0 bis 7 aus, mit Leerzeichen dazwischen, in einer Zeile.
```loesung
for (int i = 0; i < 8; i++) {
    cout << (1 << i) << " ";
}
cout << "\n";
```
% code /1\s*<<\s*i/ | Schiebe mit 1 << i
### Uhr umrechnen
Aus Sekunden wird eine Uhrzeit wie auf der Digitaluhr.
!! `int sek = 45296;` Gib sie als `12:34:56` aus. Jede Zahl hat zwei Stellen, auch bei `09`. Danach dasselbe für `3723`.
```start
int sek = 45296;
```
```loesung
for (int sek : {45296, 3723}) {
    cout << setfill('0') << setw(2) << sek / 3600 << ":"
         << setw(2) << sek / 60 % 60 << ":"
         << setw(2) << sek % 60 << "\n";
}
```
~ Stunden: durch 3600 teilen
~ Minuten: durch 60 teilen, davon der Rest bei 60
~ Sekunden: Rest bei 60
~ `setfill('0')` und `setw(2)` für zwei Stellen
* Minuten sind `sek / 60 % 60`.
% code /setw\(\s*2\s*\)/ | Benutze setw(2)

# Entscheiden und Wiederholen
if, switch und alle Schleifen im Detail.
## if ohne Klammern
Nach `if` steht die Frage in runden Klammern. Ohne geschweifte Klammern gehört nur **eine** Anweisung dazu. Die Einrückung ist C++ egal, das führt zu gemeinen Fehlern. Darum: immer `{ }`.
```demo
int leben = 5;
if (leben <= 0)
    cout << "Tot\n";
    cout << "Game Over\n";  //» Falle: läuft immer, trotz Einrückung
if (leben > 0) {
    cout << "Weiter\n";
}
```
?? Wie viele Anweisungen gehören ohne { } zum if?
+ Genau eine
- Alle eingerückten
- Keine
= C++ schaut nicht auf Leerzeichen.
!! Repariere den Code: Bei `treffer = false` soll nichts vom Treffer erscheinen, nur `Ende`.
```start
bool treffer = false;
if (treffer)
    cout << "Bumm\n";
    cout << "Punkte +1\n";
cout << "Ende\n";
```
```loesung
bool treffer = false;
if (treffer) {
    cout << "Bumm\n";
    cout << "Punkte +1\n";
}
cout << "Ende\n";
```
% code /Punkte \+1/ | Lass beide Zeilen im Code
## else if
Mehrere Fälle verkettest du mit `else if`. Der erste, der stimmt, gewinnt, der Rest wird übersprungen. Das Strengste gehört nach oben.
```demo
int tempo = 62;
if (tempo > 100) {
    cout << "Rasend\n";
} else if (tempo > 50) {
    cout << "Schnell\n";
} else {
    cout << "Langsam\n";
}
```
?? Wie viele Zweige einer else-if-Kette laufen höchstens?
+ Einer
- Alle, die stimmen
- Zwei
= Nach dem ersten Treffer ist Schluss.
!! `int punkte = 74;` Ab 90 `Gold`, ab 70 `Silber`, ab 50 `Bronze`, sonst `Nichts`.
```start
int punkte = 74;
```
```loesung
int punkte = 74;
if (punkte >= 90) {
    cout << "Gold\n";
} else if (punkte >= 70) {
    cout << "Silber\n";
} else if (punkte >= 50) {
    cout << "Bronze\n";
} else {
    cout << "Nichts\n";
}
```
% code /else if/ | Benutze else if
## Der Fragezeichen-Operator
`frage ? ja : nein` ist ein if, das einen **Wert** liefert. Gut für kurze Entscheidungen mitten in einer Ausgabe. In `cout` brauchst du Klammern außen herum.
```demo
int n = 1;
cout << n << (n == 1 ? " Punkt" : " Punkte") << "\n";
int groesser = 7 > 4 ? 7 : 4;
cout << groesser << "\n";
```
?? Was ist `false ? 1 : 2`?
+ 2
- 1
- false
= Bei falsch gilt der Wert nach dem Doppelpunkt.
!! `int x = -8;` Gib mit `?` und `:` den Betrag aus (ohne abs).
```start
int x = -8;
```
```loesung
int x = -8;
cout << (x < 0 ? -x : x) << "\n";
```
% code /\?.*:/ | Benutze ? und :
## switch genau
`switch` vergleicht **eine** ganze Zahl oder ein Zeichen mit festen Werten. Jeder Fall braucht ein `break`, sonst läuft C++ einfach in den nächsten hinein. Das kann man auch absichtlich nutzen, um Fälle zusammenzufassen.
```demo
char taste = 'a';
switch (taste) {
    case 'a':
    case 'A':  //» Beide landen hier
        cout << "links\n";
        break;
    case 'd':
        cout << "rechts\n";
        break;
    default:
        cout << "nichts\n";
}
```
?? Was passiert ohne `break`?
+ Der nächste Fall läuft auch noch
- Ein Fehler beim Übersetzen
- switch beginnt von vorne
= Das heißt fallthrough, durchfallen.
!! `int tag = 6;` Mit `switch`: 6 und 7 geben `Wochenende` aus, 5 `Freitag`, alles andere `Schule`.
```start
int tag = 6;
```
```loesung
int tag = 6;
switch (tag) {
    case 6:
    case 7:
        cout << "Wochenende\n";
        break;
    case 5:
        cout << "Freitag\n";
        break;
    default:
        cout << "Schule\n";
}
```
% code /switch/ | Benutze switch
## for genau
`for (Start; Bedingung; Schritt)`: Der Start läuft einmal, die Bedingung wird **vor** jeder Runde geprüft, der Schritt läuft **nach** jeder Runde. Die Variable gibt es nur in der Schleife. Alle drei Teile dürfen auch fehlen.
```demo
for (int i = 0, j = 10; i < j; i += 3, j--) {  //» Zwei Variablen gehen auch
    cout << i << " " << j << "\n";
}
```
?? Wann wird die Bedingung geprüft?
+ Vor jeder Runde
- Nach jeder Runde
- Nur einmal am Anfang
= Ist sie gleich falsch, läuft die Schleife gar nicht.
!! Gib die Zahlen von 100 bis 0 in 25er-Schritten aus, jede in einer Zeile.
```loesung
for (int i = 100; i >= 0; i -= 25) {
    cout << i << "\n";
}
```
% code /for\s*\(/ | Benutze for
## do while
Bei `do { } while (frage);` läuft der Block **zuerst**, dann wird gefragt. Er läuft also mindestens einmal. Ideal für Menüs und Eingaben. Vergiss das Semikolon am Ende nicht.
```demo
int n = 100;
do {
    cout << "Einmal läuft es immer\n";
} while (n < 10);
```
?? Wie oft läuft ein do-while mindestens?
+ Einmal
- Keinmal
- Zweimal
= Erst tun, dann fragen.
!! Lies mit `cin` Zahlen ein und addiere sie, bis eine 0 kommt. Benutze `do while` und gib die Summe aus.
```loesung
int summe = 0, z;
do {
    cin >> z;
    summe += z;
} while (z != 0);
cout << summe << "\n";
```
% ein 5\n8\n0 | 5, 8, dann 0
% ein 0 | Gleich 0
% code /\bdo\b/ | Benutze do while
## break und continue
`break` verlässt die Schleife sofort, `continue` springt zur nächsten Runde. Bei verschachtelten Schleifen wirken beide nur auf die innere. Vorsicht: `break` in einem `switch` verlässt nur den switch, nicht die Schleife.
```demo
for (int i = 1; i <= 10; i++) {
    if (i % 2 == 0) continue;  //» Gerade überspringen
    if (i > 7) break;  //» Bei 9 ist Schluss
    cout << i << " ";
}
cout << "\n";
```
?? Was gibt das Beispiel aus?
+ 1 3 5 7
- 1 3 5 7 9
- 2 4 6
= Die 9 kommt zum break, bevor sie gedruckt wird.
!! Finde die erste Zahl ab 1000, die durch 37 teilbar ist, und gib sie aus. Benutze `break`.
```loesung
for (int i = 1000;; i++) {
    if (i % 37 == 0) {
        cout << i << "\n";
        break;
    }
}
```
% code /break/ | Benutze break
## Eingaben lesen
`cin >> x` liest bis zum nächsten Leerraum und wandelt gleich in den Typ um. Eine ganze Zeile mit Leerzeichen liest `getline(cin, text)`. Nach `cin >>` bleibt der Umbruch stehen, darum braucht es vor getline ein `cin >> ws`.
```demo
int alter;
string ort;
cin >> alter;
getline(cin >> ws, ort);  //» ws überspringt den Umbruch
cout << alter << " aus " << ort << "\n";
```
?? Was liest `cin >> name` bei der Eingabe `Mia Schmidt`?
+ Nur `Mia`
- `Mia Schmidt`
- Nichts
= Beim Leerzeichen ist Schluss.
!! Lies eine Zahl und danach eine ganze Zeile Text. Gib den Text so oft aus, wie die Zahl sagt, je eine Zeile.
```loesung
int n;
string text;
cin >> n;
getline(cin >> ws, text);
for (int i = 0; i < n; i++) {
    cout << text << "\n";
}
```
% ein 2\nHallo du da | 2 mal ein Satz
% code /getline/ | Benutze getline
## Lesen, bis nichts mehr kommt
`cin >> x` ist selbst eine Frage: wahr, wenn das Lesen geklappt hat. Damit liest du in einer `while`-Schleife, bis die Eingabe zu Ende ist oder Unsinn kommt.
```demo
stringstream quelle("4 8 15 stopp 16");  //» Tut so, als wäre es cin
int x, summe = 0;
while (quelle >> x) {  //» Bei "stopp" ist Schluss
    summe += x;
}
cout << summe << "\n";
```
?? Wann ist `cin >> zahl` falsch?
+ Wenn keine Zahl kommt oder die Eingabe zu Ende ist
- Wenn die Zahl 0 ist
- Nie
= Das macht die Schleife so praktisch.
!! `stringstream s("3 9 2 7");` Lies alle Zahlen und gib die größte aus.
```start
stringstream s("3 9 2 7");
```
```loesung
stringstream s("3 9 2 7");
int x, groesste = 0;
while (s >> x) {
    groesste = max(groesste, x);
}
cout << groesste << "\n";
```
% code /while\s*\(\s*s\s*>>/ | Lies in der while-Schleife
### Dreieck
Zeichen, Schleifen und Rechnen zusammen.
!! Lies eine Höhe `h` ein und gib eine Pyramide aus `*` aus. Bei 3: `  *`, ` ***`, `*****`. Rechts kommen keine Leerzeichen.
```loesung
int h;
cin >> h;
for (int z = 1; z <= h; z++) {
    cout << string(h - z, ' ') << string(2 * z - 1, '*') << "\n";
}
```
~ In Zeile z stehen h minus z Leerzeichen
~ Danach 2 mal z minus 1 Sterne
~ `string(5, '*')` ergibt fünf Sterne
* Mit Schleifen geht es auch, eine für Leerzeichen, eine für Sterne.
% ein 3 | Höhe 3
% ein 6 | Höhe 6
