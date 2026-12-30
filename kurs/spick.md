# py
## Ausgeben und eingeben
```code
print("Hallo", name)
print(f"{name} hat {punkte} Punkte")
print("ohne Umbruch", end="")
alter = int(input("Alter? "))
```
## Werte
```code
ganz = 7            # int
komma = 2.5         # float
text = "Hi"         # str
wahr = True         # bool
nichts = None
int("5"), str(5), float("2.5")
```
## Rechnen
```code
7 + 2   7 - 2   7 * 2
7 / 2    # 3.5
7 // 2   # 3, ohne Rest
7 % 2    # 1, der Rest
2 ** 8   # 256
round(3.14159, 2)   abs(-4)   min(3, 1)   max(3, 1)
```
## Entscheiden
```code
if x > 10 and not muede:
    print("los")
elif x == 10 or x == 0:
    print("genau")
else:
    print("nein")

wort = "alt" if jahre > 60 else "jung"
```
## Schleifen
```code
for i in range(5):          # 0 bis 4
for i in range(1, 11, 2):   # 1, 3, 5, 7, 9
for name in namen:
for i, name in enumerate(namen):
while leben > 0:
    break       # raus aus der Schleife
    continue    # gleich zur nächsten Runde
```
## Listen
```code
a = [3, 1, 2]
a.append(9)   a.insert(0, 7)   a.pop()   a.remove(1)
a[0]   a[-1]   a[1:3]   len(a)   3 in a
sorted(a)   a.sort(reverse=True)   sum(a)
[x * 2 for x in a if x > 1]
```
## Texte
```code
s = "Hallo Welt"
s.upper()   s.lower()   s.strip()
s.split(" ")   ", ".join(liste)
s.replace("a", "o")   s.find("W")
s[0]   s[-1]   s[::-1]   len(s)
f"{3.14159:.2f}"   f"{7:03}"   # 3.14   007
```
## Dictionaries
```code
d = {"holz": 5}
d["stein"] = 2
d.get("gold", 0)
"holz" in d
for name, menge in d.items():
del d["holz"]
```
## Funktionen
```code
def flaeche(b, h=1):
    """Was sie tut"""
    return b * h

flaeche(3, h=4)
quadrat = lambda x: x * x
def alle(*werte, **namen): ...
```
## Klassen
```code
class Tier:
    def __init__(self, name):
        self.name = name
    def ruf(self):
        return f"{self.name} ruft"

class Hund(Tier):
    def ruf(self):
        return super().ruf() + ": Wau"
```
## Eingebaute Funktionen
```code
len(a)   sum(a)   min(a)   max(a)   sorted(a)
abs(-3)   round(3.14159, 2)   divmod(17, 5)   # (3, 2)
range(1, 10, 2)   enumerate(a, 1)   zip(a, b)
any(x > 5 for x in a)   all(x > 0 for x in a)
map(int, ["1", "2"])   filter(None, a)   reversed(a)
isinstance(5, int)   type(x)   ord("A")   chr(65)
```
## Mengen und Tupel
```code
m = {1, 2, 3}
m.add(4)   m.discard(1)   2 in m
a | b   a & b   a - b   a ^ b
set(liste)          # Doppelte weg
punkt = (3, 5)      # Tupel, unveränderlich
x, y = punkt
```
## Nützliche Module
```code
import math, random, time
from collections import Counter, defaultdict, deque
from datetime import date, timedelta
math.sqrt(9)   math.pi   math.ceil(2.1)
random.randint(1, 6)   random.choice(a)   random.shuffle(a)
Counter("hallo").most_common(1)
date.today() + timedelta(days=7)
```
## Fehler abfangen
```code
try:
    zahl = int(text)
except ValueError as f:
    print("Keine Zahl:", f)
finally:
    print("immer")
raise ValueError("Zu klein")
```
## Dateien und JSON
```code
with open("a.txt", "w") as f:
    f.write("Hallo")
with open("a.txt") as f:
    for zeile in f: ...
import json
json.dumps(daten)   json.loads(text)
```
## Pygame-Gerüst
```code
import pygame
pygame.init()
fenster = pygame.display.set_mode((800, 500))
uhr = pygame.time.Clock()
laeuft = True
while laeuft:
    for e in pygame.event.get():
        if e.type == pygame.QUIT: laeuft = False
    tasten = pygame.key.get_pressed()
    fenster.fill("black")
    pygame.display.flip()
    uhr.tick(60)
```
## Flask-Gerüst
```code
from flask import Flask, request, render_template_string
app = Flask(__name__)

@app.route("/")
def start():
    return "<h1>Hallo</h1>"

@app.route("/senden", methods=["POST"])
def senden():
    return request.form["name"]
app.run()
```
# cpp
## Grundgerüst
```code
#include <iostream>
#include <string>
using namespace std;

int main() {
    cout << "Hallo" << endl;
    return 0;
}
```
## Werte
```code
int zahl = 7;
double komma = 2.5;
bool wahr = true;
char zeichen = 'A';
string text = "Hi";
const int MAX = 10;
auto x = 3.5;        // Typ wird erraten
stoi("5")   to_string(5)   stod("2.5")
```
## Eingeben
```code
int n;
cin >> n;
string zeile;
getline(cin, zeile);
cin.ignore();   // nach >> vor getline
```
## Rechnen
```code
7 / 2      // 3, ganze Zahlen!
7 / 2.0    // 3.5
7 % 2      // 1
#include <cmath>
sqrt(9)   pow(2, 8)   abs(-4)   round(2.6)
x += 3;   x++;   --x;
```
## Entscheiden
```code
if (x > 10 && !muede) {
} else if (x == 10 || x == 0) {
} else {
}
string w = alter > 60 ? "alt" : "jung";
switch (n) {
    case 1: ...; break;
    default: ...;
}
```
## Schleifen
```code
for (int i = 0; i < 5; i++) { }
for (int x : liste) { }
for (auto& [name, wert] : karte) { }
while (leben > 0) { }
do { } while (nochmal);
break;   continue;
```
## vector
```code
#include <vector>
vector<int> a = {3, 1, 2};
a.push_back(9);   a.pop_back();
a[0]   a.at(0)   a.front()   a.back()
a.size()   a.empty()   a.clear()
a.erase(a.begin() + 1);
#include <algorithm>
sort(a.begin(), a.end());
```
## Texte
```code
string s = "Hallo Welt";
s.size()   s[0]   s.back()
s.substr(0, 5)   s.find("Welt")   // string::npos
s += "!";   s.replace(0, 5, "Hi");
toupper(c)   isdigit(c)   isalpha(c)
```
## map und set
```code
#include <map>
map<string, int> m;
m["holz"] = 5;
m.count("gold")   m.erase("holz")
#include <set>
set<int> s = {3, 1, 3};   // 1, 3
unordered_map   // schneller, ohne Ordnung
```
## Funktionen
```code
int flaeche(int b, int h = 1) { return b * h; }
void setze(int& x) { x = 5; }             // ändert das Original
void lies(const vector<int>& v) { }       // liest ohne Kopie
auto quadrat = [](int x) { return x * x; };
auto plus = [&summe](int x) { summe += x; };
```
## Algorithmen
```code
#include <algorithm>
#include <numeric>
max(a, b)   min(a, b)   clamp(x, 0, 100)
reverse(a.begin(), a.end());
find(a.begin(), a.end(), 5) != a.end()
count(a.begin(), a.end(), 3)
*max_element(a.begin(), a.end())
accumulate(a.begin(), a.end(), 0)
sort(a.begin(), a.end(), greater<int>());
any_of(a.begin(), a.end(), [](int x) { return x > 5; })
```
## stack, queue und mehr
```code
stack<int> s;   s.push(1);   s.top();   s.pop();
queue<int> q;   q.push(1);   q.front();   q.pop();
priority_queue<int> p;      // größter zuerst
pair<int, string> x = {1, "eins"};   x.first   x.second
auto [zahl, name] = x;
optional<int> o;   o.has_value()   o.value_or(0)
```
## Zeiger
```code
int x = 5;
int* p = &x;      // Adresse von x
*p = 7;           // x ist jetzt 7
nullptr           // zeigt auf nichts
#include <memory>
auto u = make_unique<Tier>("Rex");
auto s = make_shared<Tier>("Mia");
u->ruf();
```
## Klassen
```code
class Tier {
public:
    Tier(string n) : name(n) {}
    virtual ~Tier() = default;
    virtual string ruf() const { return name; }
private:
    string name;
};
class Hund : public Tier {
    using Tier::Tier;
    string ruf() const override { return "Wau"; }
};
```
## Templates
```code
template <typename T>
T groesser(T a, T b) { return a > b ? a : b; }

template <typename T>
struct Kiste { T inhalt; };
Kiste<int> k{5};
```
## raylib-Gerüst
```code
#include "raylib.h"
int main() {
    InitWindow(960, 540, "Titel");
    SetTargetFPS(60);
    while (!WindowShouldClose()) {
        float dt = GetFrameTime();
        if (IsKeyDown(KEY_RIGHT)) x += 200 * dt;
        BeginDrawing();
        ClearBackground(RAYWHITE);
        DrawCircle(x, 200, 20, RED);
        EndDrawing();
    }
    CloseWindow();
}
```
## Unreal-Stil (nur im Studio)
```code
#include "unreal.h"
class AMuenze : public AActor {
    void BeginPlay() override { }              // einmal am Anfang
    void Tick(float DeltaTime) override { }    // jedes Bild
    void NotifyActorBeginOverlap(AActor* Other) override { }
};
FVector P = GetActorLocation();                // in cm, Z ist oben
SetActorLocation(P + FVector(0, 0, 100));
AddActorLocalRotation(FRotator(0, 90 * DeltaTime, 0));
UE_LOG(LogTemp, Warning, TEXT("Punkte: %d"), Punkte);
Destroy();
```
# lua
## Ausgeben und Werte
```code
print("Hallo", name)
print(`{name} hat {punkte} Punkte`)
local zahl = 7
local text = "Hi"
local wahr = true
local nichts = nil
tonumber("5")   tostring(5)   typeof(x)
```
## Rechnen
```code
7 / 2    -- 3.5
7 // 2   -- 3
7 % 2    -- 1
2 ^ 8    -- 256
math.floor(2.7)   math.round(2.5)   math.max(1, 2)
math.random(1, 6)   math.clamp(x, 0, 10)
x += 3   text ..= "!"
```
## Entscheiden
```code
if x > 10 and not muede then
elseif x == 10 or x ~= 0 then
else
end
local w = if alter > 60 then "alt" else "jung"
```
## Schleifen
```code
for i = 1, 5 do end
for i = 10, 1, -2 do end
for i, wert in liste do end
for name, wert in tabelle do end
while leben > 0 do task.wait() end
repeat ... until fertig
break   continue
```
## Listen
```code
local a = {3, 1, 2}
a[1]          -- der ERSTE Eintrag!
#a            -- Anzahl
table.insert(a, 9)   table.remove(a, 1)
table.sort(a)   table.find(a, 2)
table.concat(a, ", ")   table.clone(a)
```
## Tabellen mit Namen
```code
local held = {name = "Mina", leben = 100}
held.leben -= 10
held["name"]
held.gold = 5
for name, wert in held do print(name, wert) end
```
## Texte
```code
#text   text .. "!"
text:upper()   text:lower()   text:sub(1, 3)
text:split(",")   text:find("a")   text:rep(3)
("%.2f"):format(3.14159)
text:match("%d+")   text:gsub("a", "o")
```
## Funktionen
```code
local function flaeche(b, h)
    h = h or 1
    return b * h
end
local function zwei() return 1, 2 end
local a, b = zwei()
```
## Mathe
```code
math.floor(2.7)   math.ceil(2.1)   math.round(2.5)
math.random(1, 6)   math.clamp(x, 0, 100)   math.abs(-3)
math.max(a, b)   math.min(a, b)   math.huge   math.pi
math.sqrt(9)   math.sin(w)   math.rad(90)   17 // 5   17 % 5
```
## Vektoren und CFrame
```code
local a, b = Vector3.new(0, 5, 0), Vector3.new(10, 5, 0)
(a - b).Magnitude     -- Abstand
(b - a).Unit          -- Richtung mit Länge 1
a:Lerp(b, 0.5)        -- die Mitte
CFrame.new(0, 5, 0) * CFrame.Angles(0, math.rad(90), 0)
CFrame.lookAt(a, b)   cf.LookVector   cf.Position
```
## Module und Fehler
```code
-- im ModuleScript
local M = {}
function M.hallo() return "Hallo" end
return M
-- im anderen Skript (geht im Studio)
local M = require(game.ReplicatedStorage.MeinModul)

local ok, fehler = pcall(function() error("Oh") end)
task.wait(1)   task.spawn(f)   task.delay(2, f)
```
## Teile bauen
```code
local p = Instance.new("Part")
p.Name = "Block"
p.Size = Vector3.new(4, 1, 2)
p.Position = Vector3.new(0, 5, -10)
p.Color = Color3.fromRGB(255, 120, 60)
p.Material = Enum.Material.Neon
p.Anchored = true
p.Parent = workspace
p:Destroy()   p:Clone()
```
## Finden und warten
```code
workspace.Tuer
workspace:FindFirstChild("Tuer")
workspace:WaitForChild("Tuer")
modell:GetChildren()   modell:GetDescendants()
teil:IsA("BasePart")
game:GetService("Players")
```
## Ereignisse
```code
teil.Touched:Connect(function(hit)
    local figur = hit.Parent
    local hum = figur:FindFirstChildOfClass("Humanoid")
    if hum then hum.Health = 0 end
end)
Players.PlayerAdded:Connect(function(spieler) end)
RunService.Heartbeat:Connect(function(dt) end)
task.wait(1)   task.spawn(f)   task.delay(2, f)
```
## leaderstats
```code
Players.PlayerAdded:Connect(function(spieler)
    local stats = Instance.new("Folder")
    stats.Name = "leaderstats"
    stats.Parent = spieler
    local gold = Instance.new("IntValue")
    gold.Name = "Gold"
    gold.Parent = stats
end)
```
## Weich bewegen
```code
local TweenService = game:GetService("TweenService")
local info = TweenInfo.new(1, Enum.EasingStyle.Quad)
TweenService:Create(teil, info, {
    Position = teil.Position + Vector3.new(0, 10, 0),
}):Play()
CFrame.lookAt(von, nach)
cf * CFrame.Angles(0, math.rad(90), 0)
```
## Client und Server
```code
-- LocalScript
remote:FireServer("kaufen", 3)
-- Script (Server)
remote.OnServerEvent:Connect(function(spieler, was, menge)
    -- alles prüfen, nie blind glauben!
end)
remote:FireClient(spieler, daten)
remote:FireAllClients(daten)
```
## Speichern
```code
local DSS = game:GetService("DataStoreService")
local store = DSS:GetDataStore("Gold")
local ok, wert = pcall(function()
    return store:GetAsync(spieler.UserId)
end)
pcall(function() store:SetAsync(spieler.UserId, 50) end)
```
# web
## Gerüst
```code
<!doctype html>
<html lang="de">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Titel</title>
  <style></style>
</head>
<body>
  <script></script>
</body>
</html>
```
## Wichtige Elemente
```code
<h1> bis <h6>   <p>   <strong>   <em>   <br>
<a href="...">   <img src="..." alt="...">
<ul><li>   <ol><li>
<header> <nav> <main> <section> <article> <footer>
<div>   <span>
<table> <tr> <th> <td>
```
## Formular
```code
<form>
  <label>Name <input name="name" required></label>
  <input type="number" min="1" max="9">
  <input type="email">  <input type="checkbox">
  <select name="x"><option>A</option></select>
  <textarea name="text"></textarea>
  <button>Senden</button>
</form>
```
## CSS auswählen
```code
h1 { }              /* alle h1 */
.karte { }          /* class="karte" */
#oben { }           /* id="oben" */
nav a { }           /* a in nav */
a:hover { }         /* Maus darüber */
li:nth-child(2) { }
.karte::before { content: ""; }
```
## Abstand und Rahmen
```code
* { box-sizing: border-box; }
padding: 10px 20px;     /* innen: oben/unten links/rechts */
margin: 0 auto;         /* außen, mittig */
border: 2px solid #222;
border-radius: 12px;
box-shadow: 0 4px 12px rgb(0 0 0 / .2);
```
## Flexbox und Grid
```code
display: flex;
gap: 16px;
justify-content: space-between;   /* in der Reihe */
align-items: center;              /* quer dazu */
flex: 1;                          /* Kind: Rest nehmen */

display: grid;
grid-template-columns: repeat(3, 1fr);
grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
grid-column: span 2;
```
## Handy und Bewegung
```code
font-size: clamp(24px, 6vw, 60px);
width: min(92%, 700px);
@media (min-width: 700px) { }
transition: transform .2s;
transform: translateY(-4px) rotate(3deg) scale(1.1);
@keyframes x { from { } to { } }
animation: x 2s infinite alternate;
```
## JavaScript: Seite
```code
const e = document.querySelector(".titel");
document.querySelectorAll("li")
e.textContent = "Neu";
e.style.color = "red";
e.classList.toggle("an");
e.addEventListener("click", () => { });
const n = document.createElement("li");
liste.append(n);
```
## JavaScript: Texte
```code
t.length   t[0]   t.at(-1)
t.toUpperCase()   t.trim()   t.includes("a")
t.slice(0, 3)   t.indexOf("x")   t.replaceAll("a", "o")
t.split(" ")   liste.join(", ")   "7".padStart(3, "0")
`Hallo ${name}`   Number("12")   (3.14159).toFixed(2)
```
## JavaScript: Daten
```code
const a = [3, 1, 2];
a.push(9)   a.length   a.includes(3)
a.map(x => x * 2)
a.filter(x => x > 1)
a.sort((x, y) => x - y)
a.find(x => x > 2)
a.reduce((s, x) => s + x, 0)
const { name, alter } = person;
const neu = { ...person, alter: 12 };
```
## JavaScript: mehr mit Listen
```code
a.some(x => x > 5)   a.every(x => x > 0)
[...a, 9]   [...new Set(a)]   a.toSorted((x, y) => x - y)
a.slice(1, 3)   a.splice(1, 2)   a.flat()   a.flatMap(f)
Object.keys(o)   Object.values(o)   Object.entries(o)
o?.team?.name ?? "kein Team"
```
## Merken und laden
```code
localStorage.setItem("x", JSON.stringify(daten));
JSON.parse(localStorage.getItem("x") ?? "[]");

async function lade() {
  const r = await fetch("daten.json");
  return await r.json();
}
```
## Leinwand
```code
const c = canvas.getContext("2d");
c.fillStyle = "tomato";
c.fillRect(x, y, breite, hoehe);
c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2); c.fill();
c.fillText("Hi", x, y);
requestAnimationFrame(schleife);
```
# vgl
## Text ausgeben
```py
name = "Mina"
print(f"Hallo {name}")
```
```cpp
string name = "Mina";
cout << "Hallo " << name << endl;
```
```lua
local name = "Mina"
print(`Hallo {name}`)
```
## Variablen
Python und Luau merken selbst, was drin ist. In C++ gehört der Typ davor, und er bleibt.
```py
leben = 100
leben = leben - 10
```
```cpp
int leben = 100;
leben = leben - 10;
```
```lua
local leben = 100
leben = leben - 10
```
## Entscheiden
Python zeigt Blöcke durch Einrücken, C++ durch geschweifte Klammern, Luau durch `then` und `end`.
```py
if punkte >= 50 and wach:
    print("geschafft")
elif punkte == 0:
    print("oh")
else:
    print("fast")
```
```cpp
if (punkte >= 50 && wach) {
    cout << "geschafft";
} else if (punkte == 0) {
    cout << "oh";
} else {
    cout << "fast";
}
```
```lua
if punkte >= 50 and wach then
    print("geschafft")
elseif punkte == 0 then
    print("oh")
else
    print("fast")
end
```
## Ungleich, und, oder, nicht
```py
a != b
a and b, a or b, not a
```
```cpp
a != b;
a && b;  a || b;  !a;
```
```lua
local x = a ~= b
local y = (a and b) or not c
```
## Zählen
Alle drei zählen hier von 1 bis 5. In Python ist das Ende nicht dabei.
```py
for i in range(1, 6):
    print(i)
```
```cpp
for (int i = 1; i <= 5; i++) {
    cout << i << endl;
}
```
```lua
for i = 1, 5 do
    print(i)
end
```
## Listen
Achtung: Python und C++ beginnen bei 0, Luau bei 1.
```py
a = ["x", "y"]
a.append("z")
print(a[0], len(a))
```
```cpp
vector<string> a = {"x", "y"};
a.push_back("z");
cout << a[0] << a.size();
```
```lua
local a = {"x", "y"}
table.insert(a, "z")
print(a[1], #a)
```
## Durch eine Liste gehen
```py
for wort in a:
    print(wort)
```
```cpp
for (const string& wort : a) {
    cout << wort << endl;
}
```
```lua
for i, wort in a do
    print(wort)
end
```
## Namen und Werte
```py
d = {"holz": 5}
d["stein"] = 2
for k, v in d.items():
    print(k, v)
```
```cpp
map<string, int> d = {{"holz", 5}};
d["stein"] = 2;
for (auto& [k, v] : d)
    cout << k << v;
```
```lua
local d = {holz = 5}
d.stein = 2
for k, v in d do
    print(k, v)
end
```
## Funktionen
```py
def plus(a, b=1):
    return a + b
```
```cpp
int plus(int a, int b = 1) {
    return a + b;
}
```
```lua
local function plus(a, b)
    return a + (b or 1)
end
```
## Zufall
```py
import random
w = random.randint(1, 6)
```
```cpp
#include <random>
mt19937 r(random_device{}());
int w = uniform_int_distribution<>(1, 6)(r);
```
```lua
local w = math.random(1, 6)
```
## Klassen
```py
class Hund:
    def __init__(self, name):
        self.name = name
    def ruf(self):
        print(self.name, "bellt")

Hund("Rex").ruf()
```
```cpp
class Hund {
    string name;
public:
    Hund(string n) : name(n) {}
    void ruf() { cout << name << " bellt"; }
};
Hund("Rex").ruf();
```
```lua
local Hund = {}
Hund.__index = Hund
function Hund.new(name)
    return setmetatable({name = name}, Hund)
end
function Hund:ruf()
    print(self.name, "bellt")
end
Hund.new("Rex"):ruf()
```
## Fehler abfangen
```py
try:
    n = int(text)
except ValueError:
    n = 0
```
```cpp
optional<int> n = lies(text);
int wert = n.value_or(0);
```
```lua
local ok, n = pcall(lies, text)
if not ok then n = 0 end
```
## Kommentare
```py
# eine Zeile
"""mehrere
Zeilen"""
```
```cpp
// eine Zeile
/* mehrere
   Zeilen */
```
```lua
-- eine Zeile
--[[ mehrere
Zeilen ]]
```
# wort
**Algorithmus** Ein genauer Plan in Schritten, der ein Problem löst. Ein Kochrezept ist einer.
**Argument** Ein Wert, den du einer Funktion beim Aufruf mitgibst: In `print("Hi")` ist `"Hi"` das Argument.
**Array** Eine Liste von Werten, die über Nummern erreichbar sind.
**Attribut** In HTML eine Zusatzinfo am Element, zum Beispiel `href`. In Klassen ein Wert, der zum Objekt gehört.
**Ausgabe** Alles, was dein Programm anzeigt.
**Bibliothek** Fertiger Code von anderen, den du mitbenutzt, zum Beispiel pygame oder raylib.
**Bool** Ein Wert, der nur wahr oder falsch sein kann.
**Bug** Ein Fehler im Programm. Ihn zu finden heißt Debuggen.
**Client** Das Gerät, vor dem jemand sitzt. Bei Roblox läuft dort das LocalScript.
**Compiler** Übersetzt deinen ganzen Code in Maschinensprache, bevor er läuft. C++ braucht einen.
**Datentyp** Die Art eines Werts: ganze Zahl, Kommazahl, Text, wahr oder falsch.
**Debuggen** Fehler suchen und beheben. Der beste Trick: Zwischenwerte ausgeben.
**Deklarieren** Einer Variable einen Namen geben, in C++ auch einen Typ.
**Delta-Zeit** Die Zeit seit dem letzten Bild, oft `dt`. Tempo mal `dt` macht Spiele auf jedem Gerät gleich schnell.
**Dictionary** Eine Sammlung aus Namen und Werten. In C++ heißt sie `map`, in Luau ist es eine Tabelle.
**Eigenschaft** Ein Wert, der zu einem Objekt gehört, zum Beispiel `part.Color`.
**Endlosschleife** Eine Schleife, die nie aufhört. In Spielen gewollt, sonst ein Fehler. In dieser App hilft der Stopp-Knopf.
**Ereignis** Etwas ist passiert: ein Klick, eine Berührung, eine Taste. Dein Code kann darauf hören.
**Frame** Ein einzelnes Bild eines Spiels. 60 pro Sekunde wirken flüssig.
**Funktion** Ein Stück Code mit einem Namen, das du immer wieder aufrufen kannst.
**Framework** Ein großes Gerüst, in das du deinen Code einfügst, zum Beispiel Flask.
**Global** Überall im Programm sichtbar. Sparsam benutzen.
**Hitbox** Der unsichtbare Kasten, mit dem ein Spiel prüft, ob sich etwas berührt.
**IDE** Ein Programm zum Programmieren mit Editor, Start-Knopf und Fehlersuche, zum Beispiel VS Code oder Roblox Studio.
**Index** Die Nummer eines Eintrags in einer Liste. Python und C++ beginnen bei 0, Luau bei 1.
**Instanz** Ein einzelnes Objekt, das aus einer Klasse gebaut wurde. In Roblox auch jedes Ding im Spiel.
**Interpreter** Liest Code Zeile für Zeile und führt ihn sofort aus. So arbeitet Python.
**JSON** Ein Textformat für Daten. Fast jede Website schickt damit Daten hin und her.
**Klasse** Der Bauplan für Objekte: welche Werte sie haben und was sie können.
**Kommentar** Text für Menschen, den der Computer überspringt.
**Konstante** Ein Wert, der sich nie ändert.
**Konstruktor** Die Funktion, die ein neues Objekt vorbereitet: `__init__` in Python, `Tier(...)` in C++, `.new` in Luau.
**Lokal** Nur im eigenen Block sichtbar.
**Methode** Eine Funktion, die zu einem Objekt gehört: `liste.append(3)`.
**Modulo** Der Rest beim Teilen, geschrieben als `%`. Ist `n % 2` gleich 0, ist `n` gerade.
**Objekt** Ein Ding im Programm mit Werten und Fähigkeiten.
**Operator** Ein Zeichen, das etwas mit Werten tut: `+`, `==`, `and`.
**Parameter** Der Name in der Funktion, unter dem ein mitgegebener Wert ankommt.
**Pseudocode** Ein Programm in normalen Worten, zum Planen.
**Raycast** Ein unsichtbarer Strahl, der meldet, was er zuerst trifft.
**Referenz** Ein Verweis auf etwas statt einer Kopie davon.
**Rekursion** Eine Funktion ruft sich selbst auf. Sie braucht immer eine Stelle, an der Schluss ist.
**Rückgabewert** Das Ergebnis einer Funktion, hinter `return`.
**Schleife** Code, der sich wiederholt.
**Server** Ein Computer, der Anfragen beantwortet. In Roblox entscheidet er, was wirklich gilt.
**String** Ein Text in Anführungszeichen.
**Syntax** Die Rechtschreibung einer Programmiersprache. Ein Syntaxfehler heißt: Der Computer versteht den Satz nicht.
**Variable** Ein Name für einen Wert. Du kannst sie dir als beschriftete Schachtel vorstellen.
**Vektor** Eine Richtung mit Länge, zum Beispiel für Tempo. In C++ heißt auch die Liste `vector`.
**Vererbung** Eine Klasse übernimmt alles von einer anderen und ergänzt nur das Neue.
**Versionsverwaltung** Merkt sich jeden Stand deines Codes. Das bekannteste Werkzeug heißt Git.
**Zeiger** In C++ eine Variable, die sagt, **wo** im Speicher etwas liegt.
