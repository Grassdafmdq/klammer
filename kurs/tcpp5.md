# Fehler finden
Kaputter Code zum Reparieren. So lernst du, was der Compiler dir sagen will.
## Was der Compiler meint
Der Compiler zählt oft viele Fehler auf, obwohl nur einer da ist. **Behebe immer den ersten** und übersetze neu. Die Zeile stimmt meistens, aber ein fehlendes Semikolon meldet er oft eine Zeile zu spät.
```demo
int punkte = 5;  //» Jede Anweisung endet mit ;
if (punkte > 3) {  //» Hinter if ( ) kommt kein ;
    cout << "Geschafft\n";
}
```
?? Der Compiler meldet 14 Fehler. Was tust du?
+ Den ersten beheben und neu übersetzen
- Von unten nach oben arbeiten
- Alles löschen
= Die anderen sind oft nur Folgefehler.
!! Hier fehlen drei Zeichen. Repariere das Programm.
```start
int alter = 13
if (alter >= 12 {
    cout << "Du darfst rein\n;
}
```
```loesung
int alter = 13;
if (alter >= 12) {
    cout << "Du darfst rein\n";
}
```
* Semikolon, runde Klammer, Anführungszeichen.
## Das falsche Semikolon
`if (x > 5);` ist erlaubt, aber fast immer ein Fehler. Das Semikolon ist eine leere Anweisung, und der Block danach läuft **immer**. Dasselbe passiert bei `for` und `while`.
```demo
int x = 1;
if (x > 5) {  //» Richtig: kein Semikolon
    cout << "groß\n";
}
cout << "weiter\n";
```
?? Was macht `while (true);`?
+ Es läuft endlos und tut nichts
- Es läuft einmal
- Der Compiler verbietet es
= Die leere Anweisung wird für immer wiederholt.
!! Das Wort „Hallo“ soll dreimal erscheinen, kommt aber nur einmal. Repariere die Schleife.
```start
for (int i = 0; i < 3; i++);
{
    cout << "Hallo\n";
}
```
```loesung
for (int i = 0; i < 3; i++) {
    cout << "Hallo\n";
}
```
% code /for\s*\(/ | Behalte die Schleife
## Ein Gleichzeichen zu wenig
`if (leben = 0)` vergleicht nicht. Es **setzt** leben auf 0 und prüft dann die 0, die als falsch zählt. Der Compiler warnt nur, er verbietet es nicht. Zum Vergleichen brauchst du `==`.
```demo
int leben = 3;
if (leben == 0) {  //» Vergleichen
    cout << "Game over\n";
}
cout << leben << "\n";  //» Immer noch 3
```
?? Was ist der Wert von `(x = 5)`?
+ 5
- Wahr oder falsch, je nach x
- Der alte Wert von x
= Eine Zuweisung liefert den neuen Wert, und 5 zählt als wahr.
!! Das Programm sagt immer „Gewonnen“ und verändert auch noch die Punkte. Repariere es.
```start
int punkte = 40;
if (punkte = 100) {
    cout << "Gewonnen\n";
} else {
    cout << "Noch nicht\n";
}
cout << punkte << "\n";
```
```loesung
int punkte = 40;
if (punkte == 100) {
    cout << "Gewonnen\n";
} else {
    cout << "Noch nicht\n";
}
cout << punkte << "\n";
```
## Die Kommastellen sind weg
Teilst du zwei ganze Zahlen, schneidet C++ alles hinter dem Komma ab, auch wenn das Ergebnis in ein `double` geht. Es reicht, **eine** Zahl zur Kommazahl zu machen.
```demo
int summe = 7, anzahl = 2;
double falsch = summe / anzahl;  //» Erst abgeschnitten, dann gespeichert
double richtig = double(summe) / anzahl;  //» 3.5
cout << falsch << " " << richtig << "\n";
```
?? Was ist `1 / 2 * 10.0`?
+ 0
- 5
- 10
= Zuerst wird 1 / 2 gerechnet, und das ist ganzzahlig 0.
!! Der Notenschnitt soll 2.25 sein. Repariere die Rechnung.
```start
vector<int> noten = {2, 3, 1, 3};
int summe = 0;
for (int n : noten) summe += n;
double schnitt = summe / 4;
cout << schnitt << "\n";
```
```loesung
vector<int> noten = {2, 3, 1, 3};
int summe = 0;
for (int n : noten) summe += n;
double schnitt = summe / 4.0;
cout << schnitt << "\n";
```
## Einen Platz zu weit
Ein `vector` mit 3 Einträgen hat die Plätze 0, 1 und 2. `i <= v.size()` greift auf Platz 3 zu, den es nicht gibt. In C++ kann dann alles passieren: Absturz, falsche Werte oder scheinbar gar nichts.
```demo
vector<int> v = {5, 6, 7};
for (size_t i = 0; i < v.size(); i++) {  //» Kleiner, nicht kleiner gleich
    cout << v[i] << " ";
}
cout << v[v.size() - 1] << "\n";  //» Der Letzte
```
?? Wie vermeidest du diesen Fehler ganz?
+ Mit `for (int x : v)`
- Mit einem größeren vector
- Mit `while` statt `for`
= Ohne Platznummern kann man sich nicht verzählen.
!! Das Programm greift daneben. Repariere die Schleife, sodass alle Punkte addiert werden.
```start
vector<int> punkte = {10, 20, 30};
int summe = 0;
for (int i = 1; i <= 3; i++) {
    summe += punkte[i];
}
cout << summe << "\n";
```
```loesung
vector<int> punkte = {10, 20, 30};
int summe = 0;
for (int p : punkte) {
    summe += p;
}
cout << summe << "\n";
```
## Die Kopie, die niemand sieht
Übergibst du etwas ohne `&`, bekommt die Funktion eine **Kopie**. Was sie daran ändert, ist danach weg. Soll sie das Original ändern, braucht der Parameter ein `&`.
```demo
void heile(int& leben) {  //» & bedeutet: das Original
    leben += 20;
}
---
int leben = 50;
heile(leben);
cout << leben << "\n";
```
?? Deine Funktion ändert einen vector, aber draußen bleibt er gleich. Was fehlt?
+ Ein `&` beim Parameter
- Ein `return 0`
- Ein `const`
= Ohne & arbeitet sie auf einer Kopie.
!! `leeren` soll den Rucksack wirklich leeren. Repariere die Funktion.
```start
#include <iostream>
#include <vector>
#include <string>
using namespace std;

void leeren(vector<string> r) {
    r.clear();
}

int main() {
    vector<string> rucksack = {"Seil", "Karte"};
    leeren(rucksack);
    cout << rucksack.size() << "\n";
}
```
```loesung
#include <iostream>
#include <vector>
#include <string>
using namespace std;

void leeren(vector<string>& r) {
    r.clear();
}

int main() {
    vector<string> rucksack = {"Seil", "Karte"};
    leeren(rucksack);
    cout << rucksack.size() << "\n";
}
```
% code /leeren\(rucksack\)/ | Rufe die Funktion auf
## Vergessenes break
In einem `switch` läuft C++ nach einem Treffer einfach in den nächsten `case` weiter, bis ein `break` kommt. Fehlt es, werden mehrere Fälle ausgeführt.
```demo
int wahl = 1;
switch (wahl) {
    case 1: cout << "Start\n"; break;  //» Hier ist Schluss
    case 2: cout << "Laden\n"; break;
    default: cout << "Unbekannt\n";
}
```
?? `case 1` und `case 2` sollen dasselbe tun. Wie schreibst du das?
+ `case 1: case 2: ... break;`
- `case 1 or 2:`
- Das geht nicht
= Hier nutzt man das Weiterlaufen mit Absicht.
!! Bei Wahl 2 soll nur „Pizza“ erscheinen. Repariere den switch.
```start
int wahl = 2;
switch (wahl) {
    case 1: cout << "Nudeln\n";
    case 2: cout << "Pizza\n";
    case 3: cout << "Salat\n";
    default: cout << "Gibt es nicht\n";
}
```
```loesung
int wahl = 2;
switch (wahl) {
    case 1: cout << "Nudeln\n"; break;
    case 2: cout << "Pizza\n"; break;
    case 3: cout << "Salat\n"; break;
    default: cout << "Gibt es nicht\n";
}
```
% code /switch/ | Behalte den switch
## Zahlen ohne Minus
`size()` liefert eine Zahl **ohne Vorzeichen**. Ziehst du von 0 noch 1 ab, wird daraus keine -1, sondern eine riesige Zahl. Wandle in `int` um, bevor du abziehst.
```demo
vector<int> leer;
cout << (leer.size() - 1 > 1000) << "\n";  //» 1, also wahr!
cout << int(leer.size()) - 1 << "\n";  //» -1
```
?? Warum läuft `for (size_t i = 5; i >= 0; i--)` endlos?
+ Weil size_t nie kleiner als 0 wird
- Weil 5 zu klein ist
- Weil i-- verboten ist
= Nach der 0 kommt die größte Zahl, und die ist auch größer gleich 0.
!! Das Programm soll die Liste rückwärts ausgeben, hört aber nie auf. Repariere die Schleife.
```start
vector<int> v = {1, 2, 3};
for (int i = int(v.size()) - 1; i < 100; i--) {
    cout << v[i] << "\n";
}
```
```loesung
vector<int> v = {1, 2, 3};
for (int i = int(v.size()) - 1; i >= 0; i--) {
    cout << v[i] << "\n";
}
```
% code /for|while/ | Behalte eine Schleife
## Vergessener Rückgabewert
Eine Funktion mit Rückgabetyp muss auf **jedem Weg** etwas zurückgeben. Fehlt ein `return`, warnt der Compiler nur, und das Programm stürzt ab oder liefert Unsinn. Solche Warnungen solltest du immer ernst nehmen.
```demo
int groesser(int a, int b) {
    if (a > b) return a;
    return b;  //» Auch für den anderen Fall
}
---
cout << groesser(3, 9) << "\n";
```
?? Was bedeutet „non-void function does not return a value in all control paths“?
+ Auf einem Weg durch die Funktion fehlt das return
- Die Funktion ist zu lang
- void ist falsch geschrieben
= control path heißt: ein möglicher Weg durch die ifs.
!! `vorzeichen` soll 1, 0 oder -1 liefern. Für einen Fall fehlt das return. Repariere sie.
```start
#include <iostream>
using namespace std;

int vorzeichen(int x) {
    if (x > 0) return 1;
    if (x < 0) return -1;
}

int main() {
    cout << vorzeichen(8) << vorzeichen(0) << vorzeichen(-3) << "\n";
}
```
```loesung
#include <iostream>
using namespace std;

int vorzeichen(int x) {
    if (x > 0) return 1;
    if (x < 0) return -1;
    return 0;
}

int main() {
    cout << vorzeichen(8) << vorzeichen(0) << vorzeichen(-3) << "\n";
}
```
### Kaputte Arena
Fünf Fehler stecken in diesem Kampf. Nur zwei davon meldet der Compiler.
!! Der Held hat 100 Leben, das Monster 60. Der Held schlägt mit 25, das Monster mit 10. Nach drei Runden ist das Monster besiegt, der Held hat dann noch 80. Repariere das Programm. Erwartet: `Runden: 3` und `Held: 80`.
```start
#include <iostream>
using namespace std;

struct Kaempfer {
    int leben;
    int kraft;
}

void schlage(Kaempfer von, Kaempfer auf) {
    auf.leben -= von.kraft
}

int main() {
    Kaempfer held{100, 25}, monster{60, 10};
    int runden = 0;
    while (monster.leben >= 0) {
        schlage(held, monster);
        if (monster.leben > 0);
            schlage(monster, held);
        runden++;
    }
    cout << "Runden: " << runden << "\n";
    cout << "Held: " << held.leben << "\n";
}
```
```loesung
#include <iostream>
using namespace std;

struct Kaempfer {
    int leben;
    int kraft;
};

void schlage(const Kaempfer& von, Kaempfer& auf) {
    auf.leben -= von.kraft;
}

int main() {
    Kaempfer held{100, 25}, monster{60, 10};
    int runden = 0;
    while (monster.leben > 0) {
        schlage(held, monster);
        if (monster.leben > 0)
            schlage(monster, held);
        runden++;
    }
    cout << "Runden: " << runden << "\n";
    cout << "Held: " << held.leben << "\n";
}
```
~ Behebe zuerst, was der Compiler meldet
~ Sorge dafür, dass `schlage` das Original ändert
~ Prüfe jede Bedingung und jedes Semikolon
* Nach einem `struct { }` gehört ein Semikolon, nach `if ( )` nicht.
% code /&\s*auf/ | schlage ändert das Original
% nicht /if\s*\([^\n]*\)\s*;/ | Kein Semikolon nach dem if

# Denkaufgaben
Kleine Rätsel, bei denen es auf die Idee ankommt.
## Ist das eine Primzahl?
Eine Primzahl lässt sich nur durch 1 und sich selbst teilen. Du musst nicht alle Zahlen testen: Es reicht bis zur **Wurzel**. Hat 36 einen Teiler über 6, dann hat sie auch einen unter 6.
```demo
int n = 91;
for (int t = 2; t * t <= n; t++) {  //» Nur bis zur Wurzel
    if (n % t == 0) {
        cout << n << " = " << t << " * " << n / t << "\n";
        break;
    }
}
```
?? Wie weit musst du bei 101 prüfen?
+ Bis 10
- Bis 100
- Bis 50
= 11 mal 11 ist schon 121.
!! Schreibe `bool prim(int n)`. Zähle damit, wie viele Primzahlen es bis 100 gibt, und gib die Zahl aus.
```loesung
#include <iostream>
using namespace std;

bool prim(int n) {
    if (n < 2) return false;
    for (int t = 2; t * t <= n; t++) {
        if (n % t == 0) return false;
    }
    return true;
}

int main() {
    int anzahl = 0;
    for (int i = 1; i <= 100; i++) {
        if (prim(i)) anzahl++;
    }
    cout << anzahl << "\n";
}
```
% code /bool\s+prim\s*\(/ | Schreibe die Funktion prim
% test !prim(1) && prim(2) && prim(97) && !prim(91) | prim erkennt 1, 2, 91 und 97 richtig
## Das Sieb
Willst du **viele** Primzahlen, streichst du besser: Schreibe alle Zahlen auf und streiche die Vielfachen von 2, dann von 3, dann von 5. Was übrig bleibt, ist prim. Das Sieb ist über 2000 Jahre alt.
```demo
vector<bool> weg(11, false);  //» 0 bis 10
for (int v = 4; v <= 10; v += 2) weg[v] = true;  //» Vielfache von 2
for (int i = 2; i <= 10; i++) {
    if (!weg[i]) cout << i << " ";
}
```
?? Warum startet man beim Streichen für 5 erst bei 25?
+ 10, 15 und 20 sind schon gestrichen
- Weil 25 eine Primzahl ist
- Weil 5 selbst gestrichen werden muss
= Kleinere Vielfache haben einen kleineren Teiler.
!! Siebe alle Primzahlen bis 1000 und gib aus, wie viele es sind.
```loesung
vector<bool> weg(1001, false);
int anzahl = 0;
for (int i = 2; i <= 1000; i++) {
    if (weg[i]) continue;
    anzahl++;
    for (int v = i * i; v <= 1000; v += i) weg[v] = true;
}
cout << anzahl << "\n";
```
* Ist eine Zahl nicht gestrichen, zähle sie und streiche ihre Vielfachen.
% code /vector\s*<|bool\s+\w+\s*\[|bitset/ | Merke dir, was gestrichen ist
## Ziffern umdrehen
Letzte Ziffer mit `% 10` holen, abschneiden mit `/ 10`. Baust du daraus eine neue Zahl mit `neu = neu * 10 + ziffer`, ist sie umgedreht.
```demo
int n = 372, neu = 0;
while (n > 0) {
    neu = neu * 10 + n % 10;  //» Alles rückt nach links
    n /= 10;
    cout << neu << "\n";
}
```
?? Was ist 120 umgedreht mit dieser Methode?
+ 21
- 021
- 120
= Eine Zahl kennt keine führende 0.
!! Schreibe `bool spiegel(int n)`, die prüft, ob eine Zahl vorwärts wie rückwärts gleich ist. Gib alle Spiegelzahlen von 100 bis 150 aus, jede in einer Zeile.
```loesung
#include <iostream>
using namespace std;

bool spiegel(int n) {
    int alt = n, neu = 0;
    while (n > 0) {
        neu = neu * 10 + n % 10;
        n /= 10;
    }
    return alt == neu;
}

int main() {
    for (int i = 100; i <= 150; i++) {
        if (spiegel(i)) cout << i << "\n";
    }
}
```
% test spiegel(7) && spiegel(1221) && !spiegel(123) | 7 und 1221 sind Spiegelzahlen, 123 nicht
## Klammern prüfen
Dein Editor weiß immer, welche Klammer noch offen ist. Er benutzt einen **Stapel**: Jede offene Klammer kommt darauf, jede schließende muss zur obersten passen.
```demo
stack<char> s;
for (char c : string("([)]")) {
    if (c == '(' || c == '[') s.push(c);  //» Offene merken
    else {
        cout << "oben liegt " << s.top() << ", es kommt " << c << "\n";
        s.pop();
    }
}
```
?? Warum reicht es nicht, die Klammern nur zu zählen?
+ Bei `([)]` stimmt die Anzahl, aber die Reihenfolge ist falsch
- Zählen ist zu langsam
- Es gibt zu viele Arten
= Der Stapel merkt sich die Reihenfolge.
!! Schreibe `bool passt(string t)` für `()`, `[]` und `{}`. Gib für `"{[()]}"`, `"([)]"` und `"(("` jeweils `ja` oder `nein` aus.
```loesung
#include <iostream>
#include <stack>
#include <string>
using namespace std;

bool passt(string t) {
    stack<char> s;
    for (char c : t) {
        if (c == '(') s.push(')');
        else if (c == '[') s.push(']');
        else if (c == '{') s.push('}');
        else {
            if (s.empty() || s.top() != c) return false;
            s.pop();
        }
    }
    return s.empty();
}

int main() {
    for (string t : {"{[()]}", "([)]", "(("}) {
        cout << (passt(t) ? "ja" : "nein") << "\n";
    }
}
```
* Lege gleich die passende **schließende** Klammer auf den Stapel, dann musst du nur vergleichen.
% test passt("") && !passt(")") && passt("()[]") | Auch Sonderfälle stimmen
## Zwei Zahlen, eine Summe
Finde zwei Zahlen, die zusammen ein Ziel ergeben. Der einfache Weg probiert alle Paare. Schlauer: Merke dir jede Zahl und frage bei der nächsten, ob ihr **fehlender Partner** schon da war.
```demo
int ziel = 10;
unordered_set<int> gesehen;
for (int x : {3, 8, 7}) {
    if (gesehen.count(ziel - x)) cout << ziel - x << " + " << x << "\n";  //» Partner war schon da
    gesehen.insert(x);
}
```
?? Wie viele Paare müsste der einfache Weg bei 1000 Zahlen etwa prüfen?
+ Fast 500 000
- 1000
- 2000
= 1000 mal 999 geteilt durch 2. Der schlaue Weg braucht nur 1000 Schritte.
!! Gib das erste Paar aus, das zusammen 50 ergibt, als `17 + 33`.
```start
vector<int> v = {4, 17, 25, 9, 33, 41};
```
```loesung
vector<int> v = {4, 17, 25, 9, 33, 41};
unordered_set<int> gesehen;
for (int x : v) {
    if (gesehen.count(50 - x)) {
        cout << 50 - x << " + " << x << "\n";
        break;
    }
    gesehen.insert(x);
}
```
## Text zusammendrücken
Aus `aaabbc` wird `3a2b1c`. Das heißt **Lauflängenkodierung** und wird bei einfachen Bildern wirklich benutzt. Laufe durch den Text und zähle, wie lange dasselbe Zeichen kommt.
```demo
string t = "aaab";
size_t i = 0;
while (i < t.size()) {
    size_t j = i;
    while (j < t.size() && t[j] == t[i]) j++;  //» Bis ein anderes Zeichen kommt
    cout << j - i << t[i];
    i = j;  //» Dort weitermachen
}
```
?? Wann macht dieses Verfahren einen Text **länger**?
+ Wenn sich kaum etwas wiederholt
- Bei sehr langen Texten
- Nie
= Aus `abc` wird `1a1b1c`.
!! Schreibe `string druecke(string t)` und gib das Ergebnis für `"wwwwbbbw"` aus.
```loesung
#include <iostream>
#include <string>
using namespace std;

string druecke(string t) {
    string neu;
    size_t i = 0;
    while (i < t.size()) {
        size_t j = i;
        while (j < t.size() && t[j] == t[i]) j++;
        neu += to_string(j - i) + t[i];
        i = j;
    }
    return neu;
}

int main() {
    cout << druecke("wwwwbbbw") << "\n";
}
```
% test druecke("a") == "1a" && druecke("") == "" | Auch kurze und leere Texte klappen
## Türme von Hanoi
Drei Stäbe, ein Turm aus Scheiben. Du darfst immer nur eine bewegen und nie eine große auf eine kleine legen. Die Lösung ist rekursiv: **Alle bis auf die unterste** zur Seite, die große ans Ziel, den Rest obendrauf.
```demo
void hanoi(int n, char von, char nach, char ueber) {
    if (n == 0) return;
    hanoi(n - 1, von, ueber, nach);  //» Den Rest zur Seite
    cout << von << " nach " << nach << "\n";  //» Die große
    hanoi(n - 1, ueber, nach, von);  //» Den Rest obendrauf
}
---
hanoi(2, 'A', 'C', 'B');
```
?? Wie viele Züge braucht man für 10 Scheiben?
+ 1023
- 20
- 100
= Immer 2 hoch n minus 1. Eine Scheibe mehr verdoppelt fast alles.
!! Schreibe `long long zuege(int n)`, die die Anzahl rekursiv ausrechnet: zweimal der kleinere Turm und ein Zug. Gib `zuege(20)` aus.
```loesung
#include <iostream>
using namespace std;

long long zuege(int n) {
    if (n == 0) return 0;
    return 2 * zuege(n - 1) + 1;
}

int main() {
    cout << zuege(20) << "\n";
}
```
% test zuege(3) == 7 | Drei Scheiben brauchen 7 Züge
% code /return[^;]*zuege\(/ | Rufe die Funktion in sich selbst auf
## Hoch, aber schnell
2 hoch 30 mit 30 Malnehmen geht. Schneller ist: `2^30 = (2^15)^2`. Du halbierst die Hochzahl jedes Mal. Für 2 hoch 1 000 000 sind es dann nur etwa 20 Schritte.
```demo
long long basis = 3, ergebnis = 1;
int hoch = 5;
while (hoch > 0) {
    if (hoch % 2 == 1) ergebnis *= basis;  //» Ungerade: einmal mitnehmen
    basis *= basis;  //» Quadrieren
    hoch /= 2;  //» Halbieren
}
cout << ergebnis << "\n";
```
?? Welche Idee steckt dahinter?
+ Das Problem bei jedem Schritt halbieren
- Runden
- Alles vorher ausrechnen
= Halbieren steckt auch in der binären Suche.
!! Schreibe `long long hoch(long long b, int n, long long m)`, die b hoch n **modulo m** schnell ausrechnet (nach jedem Malnehmen `% m`). Gib `hoch(7, 1000000, 1000)` aus.
```loesung
#include <iostream>
using namespace std;

long long hoch(long long b, int n, long long m) {
    long long erg = 1;
    b %= m;
    while (n > 0) {
        if (n % 2 == 1) erg = erg * b % m;
        b = b * b % m;
        n /= 2;
    }
    return erg;
}

int main() {
    cout << hoch(7, 1000000, 1000) << "\n";
}
```
% test hoch(2, 10, 10000) == 1024 | 2 hoch 10 ist 1024
% code /\/=\s*2|\/\s*2|>>=?\s*1/ | Halbiere die Hochzahl
## Das leichteste Stück Weg
Du darfst in einem Raster nur nach rechts oder unten gehen. Welcher Weg kostet am wenigsten? Rechne für **jedes Feld** aus, was es bis dahin kostet: eigener Preis plus der billigere Weg von oben oder links. Das heißt dynamische Programmierung.
```demo
vector<int> k = {1, 5, 2, 4};  //» Eine Reihe
for (size_t i = 1; i < k.size(); i++) k[i] += k[i - 1];  //» Kosten bis hierher
for (int x : k) cout << x << " ";
```
?? Warum ist das besser, als alle Wege auszuprobieren?
+ Jedes Feld wird nur einmal gerechnet
- Es findet mehr Wege
- Es braucht keinen Speicher
= Bei 20 mal 20 Feldern gäbe es über 35 Milliarden Wege.
!! Gib die kleinsten Kosten von links oben nach rechts unten aus.
```start
vector<vector<int>> k = {{1, 3, 1},
                         {1, 5, 1},
                         {4, 2, 1}};
```
```loesung
vector<vector<int>> k = {{1, 3, 1},
                         {1, 5, 1},
                         {4, 2, 1}};
for (int y = 0; y < 3; y++) {
    for (int x = 0; x < 3; x++) {
        if (x == 0 && y == 0) continue;
        int best = 1000000;
        if (x > 0) best = min(best, k[y][x - 1]);
        if (y > 0) best = min(best, k[y - 1][x]);
        k[y][x] += best;
    }
}
cout << k[2][2] << "\n";
```
* Laufe zeilenweise durch. Am Rand gibt es nur einen Weg.
% code /for[\s\S]*for/ | Laufe mit zwei Schleifen durch das Raster
### Spiel des Lebens
Ein berühmtes Programm aus dem Jahr 1970: Zellen leben und sterben nach drei einfachen Regeln, und trotzdem entstehen wandernde Muster.
!! Eine lebende Zelle (`#`) überlebt mit 2 oder 3 lebenden Nachbarn. Eine tote (`.`) wird mit genau 3 lebendig. Alles andere ist tot. Schreibe `vector<string> schritt(vector<string> f)` und gib das Feld nach **einem** und nach **zwei** Schritten aus, mit einer Leerzeile dazwischen.
```start
#include <iostream>
#include <string>
#include <vector>
using namespace std;

vector<string> start = {".....",
                        "..#..",
                        "..#..",
                        "..#..",
                        "....."};
```
```loesung
#include <iostream>
#include <string>
#include <vector>
using namespace std;

vector<string> start = {".....",
                        "..#..",
                        "..#..",
                        "..#..",
                        "....."};

vector<string> schritt(vector<string> f) {
    vector<string> neu = f;
    int h = f.size(), b = f[0].size();
    for (int y = 0; y < h; y++) {
        for (int x = 0; x < b; x++) {
            int n = 0;
            for (int dy = -1; dy <= 1; dy++) {
                for (int dx = -1; dx <= 1; dx++) {
                    if (dx == 0 && dy == 0) continue;
                    int yy = y + dy, xx = x + dx;
                    if (yy >= 0 && yy < h && xx >= 0 && xx < b && f[yy][xx] == '#') n++;
                }
            }
            neu[y][x] = n == 3 || (n == 2 && f[y][x] == '#') ? '#' : '.';
        }
    }
    return neu;
}

void zeige(const vector<string>& f) {
    for (const string& z : f) cout << z << "\n";
}

int main() {
    auto a = schritt(start);
    zeige(a);
    cout << "\n";
    zeige(schritt(a));
}
```
~ Lege ein neues Feld an, ändere nie das alte beim Zählen
~ Zähle für jede Zelle die acht Nachbarn und achte auf den Rand
~ Wende die Regeln an
~ Gib beide Schritte aus
* Die Nachbarn findest du mit zwei Schleifen von -1 bis 1.
% test schritt({"##", "##"}) == vector<string>({"##", "##"}) | Ein Block bleibt, wie er ist
% test schritt({"#"}) == vector<string>({"."}) | Eine einzelne Zelle stirbt

# Hinter den Kulissen
Was C++ aus deinem Code macht und wie große Programme aufgebaut sind.
## Vom Text zum Programm
C++ geht drei Schritte: Der **Präprozessor** ersetzt alles mit `#`. Der **Compiler** übersetzt jede Datei. Der **Linker** fügt die Teile zusammen. `#define` ist eine reine Textersetzung und kennt keine Typen. Nimm für Werte lieber `constexpr`.
```demo
#define DOPPELT(x) x * 2
constexpr int doppelt(int x) { return x * 2; }
---
cout << DOPPELT(1 + 3) << "\n";  //» Wird zu 1 + 3 * 2
cout << doppelt(1 + 3) << "\n";  //» Richtig: 8
```
?? Der Linker meldet „undefined symbol: start“. Was fehlt?
+ Die Funktion ist angekündigt, aber nirgends geschrieben
- Ein Semikolon
- Ein #include für cout
= Übersetzt hat es schon, erst beim Zusammenfügen fehlt das Stück.
!! Das Makro `QUADRAT(1 + 2)` liefert 5 statt 9. Ersetze es durch eine `constexpr`-Funktion `quadrat` und gib `quadrat(1 + 2)` aus.
```start
#include <iostream>
using namespace std;

#define QUADRAT(x) x * x

int main() {
    cout << QUADRAT(1 + 2) << "\n";
}
```
```loesung
#include <iostream>
using namespace std;

constexpr int quadrat(int x) { return x * x; }

int main() {
    cout << quadrat(1 + 2) << "\n";
}
```
% code /constexpr\s+\w+\s+quadrat/ | Eine constexpr-Funktion
% nicht /#define/ | Kein Makro mehr
## Header und Quelldateien
Große Programme bestehen aus vielen Dateien. In der **Header-Datei** (`.h`) steht, was es gibt, in der `.cpp`, wie es geht. `#pragma once` sorgt dafür, dass ein Header nur einmal eingefügt wird. Hier üben wir die Trennung in einer Datei.
```demo
struct Konto {  //» Das stünde in konto.h
    void zahle_ein(int n);
    int stand = 0;
};
void Konto::zahle_ein(int n) { stand += n; }  //» Das stünde in konto.cpp
---
Konto k;
k.zahle_ein(50);
cout << k.stand << "\n";
```
?? Was bedeutet `Konto::zahle_ein`?
+ Die Funktion zahle_ein gehört zu Konto
- Konto ruft zahle_ein auf
- Ein neues Konto
= :: zeigt, wo etwas zu Hause ist.
!! `Lampe` ist nur angekündigt. Schreibe die beiden Funktionen **außerhalb** des struct: `schalte` dreht `an` um, `text` liefert `"an"` oder `"aus"`.
```start
#include <iostream>
#include <string>
using namespace std;

struct Lampe {
    bool an = false;
    void schalte();
    string text() const;
};

int main() {
    Lampe l;
    cout << l.text() << "\n";
    l.schalte();
    cout << l.text() << "\n";
}
```
```loesung
#include <iostream>
#include <string>
using namespace std;

struct Lampe {
    bool an = false;
    void schalte();
    string text() const;
};

void Lampe::schalte() { an = !an; }
string Lampe::text() const { return an ? "an" : "aus"; }

int main() {
    Lampe l;
    cout << l.text() << "\n";
    l.schalte();
    cout << l.text() << "\n";
}
```
* Das `const` gehört auch außen dazu.
% code /Lampe::schalte/ | schalte steht außerhalb
% code /Lampe::text/ | text steht außerhalb
## Eigene Namensräume
`std::` ist ein **Namensraum**: ein Nachname für Funktionen. Mit `namespace` baust du eigene. So können zwei Funktionen gleich heißen, ohne sich zu stören.
```demo
namespace hund { string laut() { return "Wuff"; } }
namespace katze { string laut() { return "Miau"; } }  //» Gleicher Name, kein Problem
---
cout << hund::laut() << " " << katze::laut() << "\n";
```
?? Warum steht `using namespace std;` nicht in Header-Dateien?
+ Weil dann jede Datei, die ihn benutzt, alle std-Namen bekommt
- Weil es dort verboten ist
- Weil es langsam ist
= In kleinen Programmen ist es in Ordnung.
!! Lege die Namensräume `kreis` und `quadrat` an, jeder mit einer Funktion `double flaeche(double x)`. Rechne beim Kreis mit 3.14. Gib beide Flächen für 2 aus, erst den Kreis.
```loesung
#include <iostream>
using namespace std;

namespace kreis { double flaeche(double x) { return 3.14 * x * x; } }
namespace quadrat { double flaeche(double x) { return x * x; } }

int main() {
    cout << kreis::flaeche(2) << "\n" << quadrat::flaeche(2) << "\n";
}
```
% code /namespace\s+kreis/ | Namensraum kreis
% code /namespace\s+quadrat/ | Namensraum quadrat
## Wie viel Platz braucht das?
`sizeof` sagt, wie viele Bytes etwas belegt. In einem struct entstehen manchmal Lücken, weil der Prozessor eine `int` gern an einer durch 4 teilbaren Stelle liest. Sortierst du von groß nach klein, sparst du Platz.
```demo
struct A { char a; int b; char c; };  //» 1 + Lücke + 4 + 1 + Lücke
struct B { int b; char a; char c; };  //» 4 + 1 + 1 + Lücke
---
cout << sizeof(char) << " " << sizeof(int) << " " << sizeof(double) << "\n";
cout << sizeof(A) << " " << sizeof(B) << "\n";
```
?? Wann lohnt sich dieser Gedanke?
+ Bei Millionen gleicher Objekte
- Bei jeder einzelnen Variable
- Nie
= Bei einer Million Teilchen sind 4 Byte schon 4 MB.
!! Ordne die Felder von `Teilchen` so um, dass `sizeof(Teilchen)` nur noch 16 statt 24 ist, und gib die Größe aus. Lösche kein Feld.
```start
#include <iostream>
using namespace std;

struct Teilchen {
    bool lebt;
    double x;
    int farbe;
};

int main() {
    cout << sizeof(Teilchen) << "\n";
}
```
```loesung
#include <iostream>
using namespace std;

struct Teilchen {
    double x;
    int farbe;
    bool lebt;
};

int main() {
    cout << sizeof(Teilchen) << "\n";
}
```
% code /bool\s+lebt/ | lebt ist noch da
% code /double\s+x/ | x ist noch da
% code /sizeof\s*\(\s*Teilchen/ | Gib sizeof aus
## Undefiniertes Verhalten
Manche Dinge verbietet C++ nicht, garantiert aber auch nichts: **undefiniertes Verhalten**. Dazu gehören Zugriffe neben das Array, Variablen ohne Startwert und der Überlauf von `int`. Es kann heute klappen und morgen abstürzen.
```demo
int x{};  //» {} setzt auf 0
cout << x << "\n";
vector<int> v = {1, 2, 3};
size_t i = 7;
if (i < v.size()) cout << v[i] << "\n";  //» Erst prüfen, dann zugreifen
else cout << "Diesen Platz gibt es nicht\n";
```
?? Dein Programm klappt bei dir, stürzt aber beim Freund ab. Was ist ein häufiger Grund?
+ Undefiniertes Verhalten
- Der Freund hat ein anderes Hintergrundbild
- C++ ist zufällig
= Darum immer Startwerte setzen und Grenzen prüfen.
!! `sicher(v, i)` soll den Wert liefern oder -1, wenn es den Platz nicht gibt, auch bei negativem i. Gib die Ergebnisse für die Plätze 1, 9 und -4 aus.
```start
#include <iostream>
#include <vector>
using namespace std;

int sicher(const vector<int>& v, int i) {
    return v[i];
}

int main() {
    vector<int> v = {10, 20, 30};
    cout << sicher(v, 1) << "\n";
}
```
```loesung
#include <iostream>
#include <vector>
using namespace std;

int sicher(const vector<int>& v, int i) {
    if (i < 0 || i >= int(v.size())) return -1;
    return v[i];
}

int main() {
    vector<int> v = {10, 20, 30};
    cout << sicher(v, 1) << "\n";
    cout << sicher(v, 9) << "\n";
    cout << sicher(v, -4) << "\n";
}
```
% test sicher({}, 0) == -1 && sicher({5}, 0) == 5 | Auch leere Listen klappen
## Aufräumen von allein
Was im **Konstruktor** geholt wird, gibt der **Destruktor** zurück. Dieses Prinzip heißt RAII. `unique_ptr`, `vector` und Dateien arbeiten so: Endet der Block, wird aufgeräumt, auch bei einem frühen return.
```demo
struct Tuer {
    Tuer() { cout << "auf\n"; }
    ~Tuer() { cout << "zu\n"; }  //» Läuft am Ende des Blocks von allein
};
---
{
    Tuer t;
    cout << "drin\n";
}
cout << "weiter\n";
```
?? In welcher Reihenfolge werden zwei Objekte in einem Block aufgeräumt?
+ Das zuletzt angelegte zuerst
- Das zuerst angelegte zuerst
- Zufällig
= Wie bei einem Stapel Teller.
!! Baue `struct Merker`, der eine `int&` bekommt, sich den alten Wert merkt und ihn im Destruktor **wiederherstellt**. Das Programm soll 1, 99 und wieder 1 ausgeben.
```start
#include <iostream>
using namespace std;

// Hier kommt Merker hin

int main() {
    int tempo = 1;
    cout << tempo << "\n";
    {
        Merker m(tempo);
        tempo = 99;
        cout << tempo << "\n";
    }
    cout << tempo << "\n";
}
```
```loesung
#include <iostream>
using namespace std;

struct Merker {
    int& ziel;
    int alt;
    Merker(int& z) : ziel(z), alt(z) {}
    ~Merker() { ziel = alt; }
};

int main() {
    int tempo = 1;
    cout << tempo << "\n";
    {
        Merker m(tempo);
        tempo = 99;
        cout << tempo << "\n";
    }
    cout << tempo << "\n";
}
```
* Speichere eine Referenz und den alten Wert.
% code /~\s*Merker/ | Mit Destruktor
## Anschauen statt kopieren
Ein `string_view` ist ein **Fenster** auf einen Text, ein `span` ein Fenster auf eine Liste. Beide kopieren nichts und sind darum sehr schnell. Das Original muss aber noch da sein.
```demo
int summe(span<const int> s) { int r = 0; for (int x : s) r += x; return r; }
---
vector<int> v = {1, 2, 3, 4, 5};
cout << summe(v) << "\n";
cout << summe(span(v).subspan(1, 3)) << "\n";  //» Nur 2, 3, 4, ohne Kopie
string_view t = "Hallo Welt";
cout << t.substr(6) << "\n";
```
?? Worauf musst du bei einem Fenster achten?
+ Das Original darf nicht vorher verschwinden
- Es darf nur einmal benutzt werden
- Es braucht ein delete
= Sonst schaut es auf Speicher, der jemand anderem gehört.
!! Schreibe `int groesster(span<const int> s)` und gib den größten Wert der ersten drei und der letzten drei Einträge aus.
```start
#include <iostream>
#include <span>
#include <vector>
using namespace std;

vector<int> v = {4, 9, 2, 7, 1, 6};
```
```loesung
#include <iostream>
#include <span>
#include <vector>
using namespace std;

vector<int> v = {4, 9, 2, 7, 1, 6};

int groesster(span<const int> s) {
    int g = s[0];
    for (int x : s) g = max(g, x);
    return g;
}

int main() {
    cout << groesster(span(v).first(3)) << "\n";
    cout << groesster(span(v).last(3)) << "\n";
}
```
* `first(3)` und `last(3)` schneiden Fenster.
% code /span\s*<\s*const\s+int\s*>/ | Nimm ein span entgegen
% nicht /\{\s*4,\s*9,\s*2\s*\}/ | Kopiere nichts
### Eigener Speicherzähler
Zum Schluss baust du einen eigenen kleinen `shared_ptr`: einen Zeiger, der mitzählt, wie viele ihn benutzen.
!! Baue die Klasse `Teil` mit einem `int* wert` und einem `int* zahl`. `Teil(int w)` legt beide an, beim Kopieren steigt die Zahl, der Destruktor senkt sie und löscht bei 0 beide und gibt `gelöscht` aus. `nutzer()` liefert die Zahl. Kopieren mit `=` verbietest du mit `= delete`.
```start
#include <iostream>
using namespace std;

// Hier kommt Teil hin

int main() {
    Teil a(42);
    cout << a.nutzer() << "\n";
    {
        Teil b = a;
        cout << a.nutzer() << " " << *b.wert << "\n";
    }
    cout << a.nutzer() << "\n";
}
```
```loesung
#include <iostream>
using namespace std;

class Teil {
public:
    int* wert;
    int* zahl;
    Teil(int w) : wert(new int(w)), zahl(new int(1)) {}
    Teil(const Teil& o) : wert(o.wert), zahl(o.zahl) { ++*zahl; }
    Teil& operator=(const Teil&) = delete;
    ~Teil() {
        if (--*zahl == 0) {
            delete wert;
            delete zahl;
            cout << "gelöscht\n";
        }
    }
    int nutzer() const { return *zahl; }
};

int main() {
    Teil a(42);
    cout << a.nutzer() << "\n";
    {
        Teil b = a;
        cout << a.nutzer() << " " << *b.wert << "\n";
    }
    cout << a.nutzer() << "\n";
}
```
~ Der Konstruktor legt Wert und Zähler mit new an
~ Der Kopierkonstruktor übernimmt beide Zeiger und zählt hoch
~ Der Destruktor zählt herunter und löscht beim Letzten
* `++*zahl` erhöht die Zahl, auf die der Zeiger zeigt.
% code /delete\s+\w+\s*;/ | Räume mit delete auf
% code /operator=[^;]*=\s*delete/ | Verbiete die Zuweisung
