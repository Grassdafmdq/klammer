# Erste Befehle
C++ wird vor dem Start komplett in Maschinensprache übersetzt. Darum ist es so schnell, und darum ist es so genau.
## Hallo Welt
Jedes C++-Programm hat eine Funktion `main`. Dort geht es los. Mit `std::cout <<` schickst du Text auf den Bildschirm, `\n` ist ein Zeilenumbruch. Jeder Befehl endet mit einem **Semikolon**.

`#include <iostream>` holt die Werkzeuge für Ein- und Ausgabe dazu.
```demo
#include <iostream>  //» Holt cout und cin dazu

int main() {  //» Hier beginnt jedes Programm
    std::cout << "Hallo Welt\n";  //» Text ausgeben, \n beendet die Zeile
    std::cout << "Ich lerne " << "C++" << "\n";  //» Mehrere Teile hintereinander
}
```
?? Was fehlt bei `std::cout << "Hi"` am Ende?
+ Ein Semikolon
- Ein Punkt
- Nichts
= In C++ endet jeder Befehl mit einem Semikolon.
!! Gib genau diese zwei Zeilen aus: `Hallo Klammer` und darunter `Los geht es!`
```start
#include <iostream>

int main() {
    std::cout << "Hallo ...\n";
}
```
```loesung
#include <iostream>

int main() {
    std::cout << "Hallo Klammer\n";
    std::cout << "Los geht es!\n";
}
```
* Du brauchst zwei Zeilen mit `std::cout`, jede mit Semikolon.
## Rechnen
Zahlen stehen ohne Anführungszeichen. Vorsicht: Teilst du zwei **ganze** Zahlen, wirft C++ den Rest weg. `7 / 2` ist 3. Mit einer Kommazahl dabei wird es genau: `7.0 / 2` ist 3.5. Den Rest liefert `%`.
```demo
#include <iostream>

int main() {
    std::cout << 7 + 5 << "\n";
    std::cout << 3 * (2 + 4) << "\n";
    std::cout << 7 / 2 << "\n";  //» Ganze Zahlen: der Rest fällt weg
    std::cout << 7.0 / 2 << "\n";  //» Mit Kommazahl: genau
    std::cout << 7 % 2 << "\n";  //» Was übrig bleibt
}
```
?? Was ergibt `9 / 4` in C++?
- 2.25
+ 2
- 1
= Beide Zahlen sind ganz, also fällt der Rest weg.
!! Lass ausrechnen, wie viele Sekunden ein Tag hat (24 mal 60 mal 60). In die zweite Zeile kommt der Rest von 1000 geteilt durch 7.
```start
#include <iostream>

int main() {

}
```
```loesung
#include <iostream>

int main() {
    std::cout << 24 * 60 * 60 << "\n";
    std::cout << 1000 % 7 << "\n";
}
```
* Den Rest gibt `1000 % 7`.
% code /24\s*\*/ | Rechne mit `*`
% code /1000\s*%\s*7/ | Nutze `%`
## Variablen haben einen Typ
In C++ sagst du bei jeder Variable, **was** hineinpasst. Das ist der Typ:

| Typ | Inhalt |
|---|---|
| `int` | ganze Zahl |
| `double` | Kommazahl |
| `bool` | `true` oder `false` |
| `char` | ein einzelnes Zeichen, `'A'` |
| `std::string` | Text, `"Hallo"` |

Der Typ bleibt für immer. In ein `int` passt kein Text.
```demo
#include <iostream>
#include <string>  //» Für std::string

int main() {
    int leben = 3;  //» Typ, Name, Startwert
    double tempo = 4.5;
    std::string name = "Mina";
    leben = leben - 1;  //» Ändern ohne Typ, der steht schon fest
    leben += 5;  //» Kurz für leben = leben + 5
    leben++;  //» Kurz für plus 1
    std::cout << name << " hat " << leben << " Leben, Tempo " << tempo << "\n";
}
```
?? Welcher Typ passt für 3.99?
- int
+ double
- std::string
= In ein int passt nur die 3, der Rest geht verloren.
!! Lege `punkte` mit 10 an. Verdopple den Wert, zieh dann 1 ab. Gib nach jedem Schritt aus, also drei Zeilen: 10, 20, 19.
```start
#include <iostream>

int main() {
    int punkte = 10;
}
```
```loesung
#include <iostream>

int main() {
    int punkte = 10;
    std::cout << punkte << "\n";
    punkte *= 2;
    std::cout << punkte << "\n";
    punkte--;
    std::cout << punkte << "\n";
}
```
* `punkte *= 2;` verdoppelt, `punkte--;` zieht 1 ab.
% code /punkte\s*(\*=|=\s*punkte\s*\*|=\s*2\s*\*|\+=\s*punkte|=\s*punkte\s*\+\s*punkte)/ | Verdopple die Variable selbst
## using namespace std
Das `std::` vor vielen Namen heißt: aus der **Standardbibliothek**. Schreibst du oben `using namespace std;`, darfst du es weglassen. In kleinen Programmen ist das praktisch, in großen lässt man das `std::` lieber stehen, damit keine Namen zusammenstoßen. Ab hier nutzen wir die kurze Form.
```demo
#include <iostream>
#include <string>
using namespace std;  //» Ab jetzt ohne std::

int main() {
    string stadt = "Köln";
    cout << "Gruß aus " << stadt << endl;  //» endl beendet die Zeile, wie \n
}
```
?? Was bedeutet `std::`?
+ Der Name kommt aus der Standardbibliothek
- Der Name ist standardmäßig 0
- Das Programm ist fertig
= std steht für standard.
!! Schreibe das Programm so um, dass kein `std::` mehr vorkommt. Die Ausgabe bleibt gleich.
```start
#include <iostream>
#include <string>

int main() {
    std::string tier = "Fuchs";
    std::cout << "Der " << tier << " schleicht." << std::endl;
}
```
```loesung
#include <iostream>
#include <string>
using namespace std;

int main() {
    string tier = "Fuchs";
    cout << "Der " << tier << " schleicht." << endl;
}
```
* `using namespace std;` kommt unter die includes.
% nicht /std::/ | Kein `std::` mehr
% code /using\s+namespace\s+std\s*;/ | `using namespace std;` steht oben
## Eingaben
`cin >>` liest eine Eingabe in eine Variable. Die Pfeile zeigen, wohin die Daten fließen: bei `cout <<` zum Bildschirm, bei `cin >>` in die Variable. Der Typ der Variable bestimmt, ob eine Zahl oder Text gelesen wird. Ganze Zeilen mit Leerzeichen liest `getline`.
```demo
#include <iostream>
#include <string>
using namespace std;

int main() {
    int alter;  //» Noch ohne Wert, der kommt gleich
    cout << "Wie alt bist du? ";
    cin >> alter;  //» Wartet auf eine Zahl
    cout << "In 10 Jahren bist du " << alter + 10 << "\n";
}
```
?? Wohin zeigen die Pfeile bei der Eingabe?
+ cin >> x
- cin << x
- cin = x
= Von der Eingabe in die Variable.
!! Frag mit `Breite: ` und `Hoehe: ` nach zwei ganzen Zahlen und gib `Flaeche: 12` aus.
```start
#include <iostream>
using namespace std;

int main() {
    int breite, hoehe;
    cout << "Breite: ";
}
```
```loesung
#include <iostream>
using namespace std;

int main() {
    int breite, hoehe;
    cout << "Breite: ";
    cin >> breite;
    cout << "Hoehe: ";
    cin >> hoehe;
    cout << "Flaeche: " << breite * hoehe << "\n";
}
```
* Nach jeder Frage kommt ein `cin >>`.
% ein 3\n4
% ein 12\n5
## Zahlen umwandeln
`int` durch `int` bleibt `int`, auch wenn du das Ergebnis in ein `double` speicherst. Willst du es genau, wandle vorher um: `(double)a / b`. Umgekehrt schneidet `(int)3.9` ab, ohne zu runden. Mit `fixed` und `setprecision(2)` legst du die Nachkommastellen fest.
```demo
#include <iostream>
#include <iomanip>  //» Für setprecision
using namespace std;

int main() {
    int punkte = 17, spiele = 4;
    double falsch = punkte / spiele;  //» Zu spät: 17 / 4 war schon 4
    double richtig = (double)punkte / spiele;  //» Erst umwandeln, dann teilen
    cout << falsch << " " << richtig << "\n";
    cout << fixed << setprecision(1) << richtig << "\n";  //» Genau eine Stelle
    cout << (int)3.9 << "\n";  //» Schneidet ab
}
```
?? Was ist `(int)7.99`?
- 8
+ 7
- 7.99
= Es wird abgeschnitten, nicht gerundet.
!! Lies drei ganze Noten (eine nach der anderen, ohne Frage-Text) und gib den Durchschnitt mit zwei Nachkommastellen aus.
```start
#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    int a, b, c;
    cin >> a >> b >> c;
}
```
```loesung
#include <iostream>
#include <iomanip>
using namespace std;

int main() {
    int a, b, c;
    cin >> a >> b >> c;
    double schnitt = (a + b + c) / 3.0;
    cout << fixed << setprecision(2) << schnitt << "\n";
}
```
* Teile durch `3.0`, dann ist eine Kommazahl dabei.
% ein 2\n3\n3
% ein 1\n1\n2
## Fehlermeldungen lesen
Der **Compiler** übersetzt dein Programm und meckert vorher bei jedem Fehler. Das ist gut: Vieles fällt auf, bevor etwas schiefgeht. Lies immer die **erste** Meldung, die anderen sind oft nur Folgen davon.

- `expected ';'`: Semikolon vergessen, meist in der Zeile **davor**
- `use of undeclared identifier`: Name unbekannt, Tippfehler oder Typ vergessen
- `no matching function`: falsche Angaben in den Klammern
```demo
#include <iostream>
using namespace std;

int main() {
    // Alles hinter zwei Schrägstrichen ist ein Kommentar
    int zahl = 5;  // auch am Ende einer Zeile
    /* So gehen
       mehrere Zeilen */
    cout << zahl << "\n";  //» Lösch mal das Semikolon hier und starte
}
```
?? Der Fehler steht in Zeile 8, `expected ';'`. Wo schaust du zuerst?
+ Am Ende von Zeile 7
- Ganz oben
- In Zeile 80
= Der Compiler merkt erst in der nächsten Zeile, dass etwas fehlt.
!! In diesem Programm stecken vier Fehler. Heraus soll kommen: `Leo hat 12 Punkte`
```start
#include <iostream>
#include <string>
using namespace std

int main() {
    string name = "Leo;
    punkte = 5 + 7;
    cout << name << " hat " << punkt << " Punkte\n";
}
```
```loesung
#include <iostream>
#include <string>
using namespace std;

int main() {
    string name = "Leo";
    int punkte = 5 + 7;
    cout << name << " hat " << punkte << " Punkte\n";
}
```
* Ein Semikolon, ein Anführungszeichen, ein Typ und ein Buchstabe fehlen.
### Kassenbon
!! Eine Eisdiele braucht ein Programm. Eine Kugel kostet 1.50 Euro, die Waffel 0.80 Euro extra. Drucke den Bon genau wie im Zielbild.
~ Frag mit `Kugeln: ` nach einer ganzen Zahl
~ Frag mit `Name: ` nach dem Namen
~ Berechne den Preis als `double`
~ Drucke die vier Zeilen, den Preis mit zwei Nachkommastellen
```start
#include <iostream>
#include <string>
#include <iomanip>
using namespace std;

int main() {

}
```
```loesung
#include <iostream>
#include <string>
#include <iomanip>
using namespace std;

int main() {
    int kugeln;
    string name;
    cout << "Kugeln: ";
    cin >> kugeln;
    cout << "Name: ";
    cin >> name;
    double preis = kugeln * 1.5 + 0.8;
    cout << "--- Eisdiele ---\n";
    cout << "Fuer: " << name << "\n";
    cout << kugeln << " Kugeln + Waffel\n";
    cout << fixed << setprecision(2) << "Summe: " << preis << " Euro\n";
}
```
* `cout << fixed << setprecision(2)` vor dem Preis.
% ein 3\nMina
% ein 5\nLeo

# Entscheidungen
Bisher lief jede Zeile. Jetzt entscheidet dein Programm selbst.
## if und else
`if` heißt wenn. In runden Klammern steht die Frage, in geschweiften Klammern, was dann passiert. `else` heißt sonst. Verglichen wird mit `==`, `!=`, `<`, `>`, `<=`, `>=`.
```demo
#include <iostream>
using namespace std;

int main() {
    int temperatur = 31;
    if (temperatur > 28) {  //» Die Frage steht in runden Klammern
        cout << "Freibad!\n";
    } else {
        cout << "Lieber Kino\n";
    }
    bool warm = temperatur > 20;  //» Das Ergebnis eines Vergleichs ist ein bool
    cout << boolalpha << warm << "\n";  //» boolalpha zeigt true statt 1
}
```
?? Was macht `if (leben = 0)`?
+ Es setzt leben auf 0, ein typischer Fehler
- Es fragt, ob leben 0 ist
- Es stürzt ab
= Zum Fragen brauchst du zwei Gleichheitszeichen.
!! Lies eine Zahl ein und gib `gerade` oder `ungerade` aus.
```start
#include <iostream>
using namespace std;

int main() {
    int zahl;
    cin >> zahl;
}
```
```loesung
#include <iostream>
using namespace std;

int main() {
    int zahl;
    cin >> zahl;
    if (zahl % 2 == 0) {
        cout << "gerade\n";
    } else {
        cout << "ungerade\n";
    }
}
```
* Gerade heißt: Beim Teilen durch 2 bleibt 0 übrig.
% ein 8
% ein 13
% ein 0
## Mehrere Fälle
Mit `else if` hängst du weitere Fragen an. Geprüft wird von oben nach unten, der **erste** Treffer gewinnt. Fragen verbindest du mit `&&` (und) sowie `||` (oder), `!` dreht um.
```demo
#include <iostream>
using namespace std;

int main() {
    int alter = 13;
    bool ticket = true;
    if (alter >= 18) {
        cout << "Darf alles sehen\n";
    } else if (alter >= 12 && ticket) {  //» Beides muss stimmen
        cout << "Darf den Film sehen\n";
    } else if (!ticket) {  //» Wenn kein Ticket da ist
        cout << "Erst Ticket kaufen\n";
    } else {
        cout << "Noch zu jung\n";
    }
}
```
?? Wann ist `a || b` wahr?
+ Wenn mindestens eins wahr ist
- Nur wenn beide wahr sind
- Nie
= Zwei Striche heißen oder.
!! Lies den Akkustand. Unter 20: `Bitte laden`. Unter 80: `Reicht noch`. Sonst: `Voll genug`. Bei Werten unter 0 oder über 100: `Kaputt`.
```start
#include <iostream>
using namespace std;

int main() {
    int akku;
    cin >> akku;
}
```
```loesung
#include <iostream>
using namespace std;

int main() {
    int akku;
    cin >> akku;
    if (akku < 0 || akku > 100) {
        cout << "Kaputt\n";
    } else if (akku < 20) {
        cout << "Bitte laden\n";
    } else if (akku < 80) {
        cout << "Reicht noch\n";
    } else {
        cout << "Voll genug\n";
    }
}
```
* Prüfe zuerst auf unmögliche Werte: `if (akku < 0 || akku > 100)`
% ein 10
% ein 50
% ein 80
% ein 130
% ein -4
## switch
Fragst du immer dieselbe Variable nach festen Werten, ist `switch` übersichtlicher. Jeder Fall endet mit `break`, sonst läuft das Programm in den nächsten Fall hinein. `default` fängt den Rest auf.
```demo
#include <iostream>
using namespace std;

int main() {
    char richtung = 'n';  //» Ein Zeichen steht in einfachen Anführungszeichen
    switch (richtung) {
        case 'n':
            cout << "Nach Norden\n";
            break;  //» Ohne break ginge es bei 's' weiter
        case 's':
            cout << "Nach Süden\n";
            break;
        case 'o': case 'w':  //» Zwei Fälle, eine Antwort
            cout << "Seitwärts\n";
            break;
        default:
            cout << "Bleib stehen\n";
    }
}
```
?? Was passiert ohne `break`?
+ Auch der nächste Fall wird ausgeführt
- Das Programm stoppt
- Nichts
= Das nennt man Durchfallen und ist meistens ein Versehen.
!! Lies eine Zahl von 1 bis 7 und gib `Werktag` (1 bis 5) oder `Wochenende` (6, 7) aus, sonst `Gibt es nicht`. Benutze `switch`.
```start
#include <iostream>
using namespace std;

int main() {
    int tag;
    cin >> tag;
}
```
```loesung
#include <iostream>
using namespace std;

int main() {
    int tag;
    cin >> tag;
    switch (tag) {
        case 1: case 2: case 3: case 4: case 5:
            cout << "Werktag\n";
            break;
        case 6: case 7:
            cout << "Wochenende\n";
            break;
        default:
            cout << "Gibt es nicht\n";
    }
}
```
* Mehrere `case` dürfen hintereinander stehen.
% code /switch\s*\(/ | Nutze `switch`
% ein 3
% ein 7
% ein 9
## Zufall
`rand()` liefert eine zufällige große Zahl. Mit `% 6` wird daraus 0 bis 5, plus 1 ergibt einen Würfel. Damit nicht jedes Mal dieselben Zahlen kommen, gibst du mit `srand(time(nullptr))` einmal am Anfang einen Startwert vor.
```demo
#include <iostream>
#include <cstdlib>  //» rand und srand
#include <ctime>  //» time
using namespace std;

int main() {
    srand(time(nullptr));  //» Startwert aus der Uhrzeit, nur einmal
    int wurf = rand() % 6 + 1;  //» 0 bis 5, plus 1
    cout << "Gewürfelt: " << wurf << "\n";
    cout << (rand() % 2 == 0 ? "Kopf" : "Zahl") << "\n";  //» Frage ? wenn ja : wenn nein
}
```
?? Welche Zahlen liefert `rand() % 10`?
+ 0 bis 9
- 1 bis 10
- 0 bis 10
= Der Rest beim Teilen durch 10 ist höchstens 9.
!! Würfle mit zwei Würfeln `a` und `b` und gib `Summe: 9` aus. Bei zwei gleichen Zahlen kommt zusätzlich `Pasch!`.
```start
#include <iostream>
#include <cstdlib>
#include <ctime>
using namespace std;

int main() {
    srand(time(nullptr));
}
```
```loesung
#include <iostream>
#include <cstdlib>
#include <ctime>
using namespace std;

int main() {
    srand(time(nullptr));
    int a = rand() % 6 + 1;
    int b = rand() % 6 + 1;
    cout << "Summe: " << a + b << "\n";
    if (a == b) {
        cout << "Pasch!\n";
    }
}
```
* Zweimal `rand() % 6 + 1`.
% egal
% code /rand\(\)\s*%\s*6\s*\+\s*1[\s\S]*rand\(\)\s*%\s*6\s*\+\s*1/ | Zwei Würfe mit `rand() % 6 + 1`
% enthaelt /^Summe: ([2-9]|1[0-2])$/ | Die Summe liegt zwischen 2 und 12
% code /if\s*\(\s*(a\s*==\s*b|b\s*==\s*a)\s*\)/ | Prüfe auf einen Pasch
### Taschenrechner
!! Lies eine Rechnung wie `12 * 4` und gib das Ergebnis aus. Zahl, Zeichen und Zahl sind durch Leerzeichen getrennt, `cin` trennt sie von selbst.
~ Lies `double`, `char`, `double` mit einem einzigen `cin`
~ Unterstütze `+`, `-`, `*`, `/` mit `switch`
~ Teilen durch 0 ergibt `Geht nicht`
~ Unbekannte Zeichen ergeben `Kenne ich nicht`
```start
#include <iostream>
using namespace std;

int main() {
    double a, b;
    char zeichen;
    cin >> a >> zeichen >> b;
}
```
```loesung
#include <iostream>
using namespace std;

int main() {
    double a, b;
    char zeichen;
    cin >> a >> zeichen >> b;
    switch (zeichen) {
        case '+':
            cout << a + b << "\n";
            break;
        case '-':
            cout << a - b << "\n";
            break;
        case '*':
            cout << a * b << "\n";
            break;
        case '/':
            if (b == 0) {
                cout << "Geht nicht\n";
            } else {
                cout << a / b << "\n";
            }
            break;
        default:
            cout << "Kenne ich nicht\n";
    }
}
```
* Einzelne Zeichen stehen in einfachen Anführungszeichen: `case '+':`
% ein 12 * 4
% ein 7 / 2
% ein 5 / 0
% ein 1.5 + 2
% ein 3 - 10
% ein 2 ^ 3

# Schleifen
Wiederholen, ohne zu tippen. Eine Milliarde Runden schafft C++ in etwa einer Sekunde.
## for
Die `for`-Schleife hat drei Teile: **Start**, **Bedingung**, **Schritt**. `for (int i = 0; i < 5; i++)` heißt: Fang bei 0 an, mach weiter, solange i kleiner als 5 ist, und zähle nach jeder Runde 1 dazu.
```demo
#include <iostream>
using namespace std;

int main() {
    for (int i = 0; i < 5; i++) {  //» Start; solange; nach jeder Runde
        cout << "Runde " << i << "\n";
    }
    for (int i = 10; i >= 0; i -= 5) {  //» Rückwärts in Fünferschritten
        cout << i << " ";
    }
    cout << "\n";
}
```
?? Wie oft läuft `for (int i = 0; i < 8; i++)`?
+ 8-mal
- 7-mal
- 9-mal
= Von 0 bis 7, das sind acht Zahlen.
!! Gib die Dreierreihe aus: `1 x 3 = 3` bis `10 x 3 = 30`.
```start
#include <iostream>
using namespace std;

int main() {

}
```
```loesung
#include <iostream>
using namespace std;

int main() {
    for (int i = 1; i <= 10; i++) {
        cout << i << " x 3 = " << i * 3 << "\n";
    }
}
```
* Start bei 1, Bedingung `i <= 10`.
% code /for\s*\(/ | Nutze `for`
## while
`while` wiederholt, solange die Bedingung stimmt. Gut, wenn du nicht vorher weißt, wie oft. `do { } while ( );` prüft erst am Ende, läuft also mindestens einmal. Ändert sich nichts, läuft die Schleife ewig, dann hilft der Stopp-Knopf.
```demo
#include <iostream>
using namespace std;

int main() {
    int sparen = 0, woche = 0;
    while (sparen < 50) {  //» Solange noch keine 50 da sind
        sparen += 15;
        woche++;
    }
    cout << "Nach " << woche << " Wochen: " << sparen << " Euro\n";

    int zahl = 1;
    do {  //» Mindestens eine Runde
        zahl *= 2;
    } while (zahl < 1000);
    cout << zahl << "\n";
}
```
?? Was unterscheidet `do while` von `while`?
+ Es läuft mindestens einmal
- Es ist schneller
- Es läuft rückwärts
= Die Bedingung wird erst nach der ersten Runde geprüft.
!! Lies Zahlen, bis eine 0 kommt, und gib dann ihre Summe aus.
```start
#include <iostream>
using namespace std;

int main() {
    int summe = 0;
    int zahl;
}
```
```loesung
#include <iostream>
using namespace std;

int main() {
    int summe = 0;
    int zahl;
    cin >> zahl;
    while (zahl != 0) {
        summe += zahl;
        cin >> zahl;
    }
    cout << summe << "\n";
}
```
* Lies einmal vor der Schleife und am Ende jeder Runde.
% ein 5\n7\n0
% ein 0
% ein 10\n-4\n1\n0
## break und continue
`break` verlässt die Schleife sofort, `continue` springt in die nächste Runde. `while (true)` läuft endlos und endet nur durch `break`.
```demo
#include <iostream>
using namespace std;

int main() {
    for (int i = 1; i < 10; i++) {
        if (i == 3) continue;  //» Bei nur einem Befehl darf { } fehlen
        if (i == 6) break;
        cout << i << " ";
    }
    cout << "\n";
}
```
?? Was gibt das Beispiel aus?
+ 1 2 4 5
- 1 2 3 4 5
- 1 2 4 5 6
= Die 3 wird übersprungen, bei 6 ist Schluss.
!! Lies eine Zahl und gib aus, ob sie eine Primzahl ist: `prim` oder den kleinsten Teiler, etwa `teilbar durch 3`. Alle Zahlen sind mindestens 2.
```start
#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
}
```
```loesung
#include <iostream>
using namespace std;

int main() {
    int n;
    cin >> n;
    int teiler = 0;
    for (int i = 2; i * i <= n; i++) {
        if (n % i == 0) {
            teiler = i;
            break;
        }
    }
    if (teiler == 0) {
        cout << "prim\n";
    } else {
        cout << "teilbar durch " << teiler << "\n";
    }
}
```
* Probiere `i` ab 2. Bei `n % i == 0` merkst du dir `i` und brichst ab.
* Es reicht, bis `i * i <= n` zu testen.
% ein 29
% ein 91
% ein 2
% ein 1000003
## Schleife in der Schleife
Für jede Runde außen läuft die innere Schleife ganz durch. So entstehen Raster: außen Zeilen, innen Spalten.
```demo
#include <iostream>
using namespace std;

int main() {
    for (int y = 0; y < 4; y++) {  //» Zeilen
        for (int x = 0; x < 8; x++) {  //» Spalten
            cout << ((x + y) % 2 == 0 ? "#" : ".");  //» Schachbrett
        }
        cout << "\n";  //» Zeile zu Ende
    }
}
```
?? Außen 3 Runden, innen 5. Wie oft läuft der innere Block?
- 8-mal
+ 15-mal
- 5-mal
= 3 mal 5.
!! Gib einen hohlen Kasten aus `#` aus, 10 breit und 5 hoch. Innen sind Leerzeichen.
```start
#include <iostream>
using namespace std;

int main() {
    int breite = 10, hoehe = 5;
}
```
```loesung
#include <iostream>
using namespace std;

int main() {
    int breite = 10, hoehe = 5;
    for (int y = 0; y < hoehe; y++) {
        for (int x = 0; x < breite; x++) {
            bool rand = x == 0 || y == 0 || x == breite - 1 || y == hoehe - 1;
            cout << (rand ? "#" : " ");
        }
        cout << "\n";
    }
}
```
* Rand heißt: erste oder letzte Zeile, erste oder letzte Spalte. Verbinde vier Fragen mit `||`.
% code /for[\s\S]*for/ | Zwei Schleifen ineinander
### Der Tannenbaum
!! Lies eine Höhe und male einen Tannenbaum aus Sternen mit Stamm. Jede Zeile ist genau eingerückt, siehe Ziel.
~ Zeile `i` (ab 0) hat `hoehe - 1 - i` Leerzeichen und dann `2 * i + 1` Sterne
~ Keine Leerzeichen hinter den Sternen
~ Darunter der Stamm: ein `|` genau in der Mitte, zwei Zeilen hoch
~ Ist die Höhe kleiner als 1, kommt nur `Kein Baum`
```start
#include <iostream>
using namespace std;

int main() {
    int hoehe;
    cin >> hoehe;
}
```
```loesung
#include <iostream>
using namespace std;

int main() {
    int hoehe;
    cin >> hoehe;
    if (hoehe < 1) {
        cout << "Kein Baum\n";
        return 0;
    }
    for (int i = 0; i < hoehe; i++) {
        for (int j = 0; j < hoehe - 1 - i; j++) cout << " ";
        for (int j = 0; j < 2 * i + 1; j++) cout << "*";
        cout << "\n";
    }
    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < hoehe - 1; j++) cout << " ";
        cout << "|\n";
    }
}
```
* In jeder Zeile laufen zwei Schleifen nacheinander: erst Leerzeichen, dann Sterne.
* `return 0;` beendet `main` sofort.
% ein 5
% ein 1
% ein 0
% ein 8
