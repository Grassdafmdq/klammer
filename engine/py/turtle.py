"""turtle für Klammer: zeichnet wie das turtle-Modul von Python."""
import json as _json, math as _math, _kl
_B, _H = 600, 480
_N = None
def _farbe(c, d=None):
    if len(c) == 1: c = c[0]
    if isinstance(c, str): return c
    m = 255 if any(v > 1 for v in c) or _modus[0] == 255 else 1
    return "#%02x%02x%02x" % tuple(max(0, min(255, int(v * 255 / m))) for v in c)
_modus = [1]; _tempo = [6]; _ops = []; _alle = []; _titel = ["Turtle"]; _trace = [0 if _kl.test() else 1]; _tasten = {}; _uhr = []; _klick = []; _lauf = [False]
def _x(x): return _B / 2 + x
def _y(y): return _H / 2 - y
def _senden():
    cur = [[_x(t._p[0]), _y(t._p[1]), -t._w, t._stift, t._gr] for t in _alle if t._sicht]
    o = _ops[:]; _ops.clear(); o.append(["cur", cur]); r = _kl.frame(_json.dumps(o))
    if r == 0: raise SystemExit
class Turtle:
    def __init__(self, shape="classic", visible=True):
        self._p = [0.0, 0.0]; self._w = 0.0; self._an = True; self._stift = "black"; self._fuell = "black"; self._d = 1; self._sicht = visible; self._poly = None; self._gr = 1; self._sp = None; self._neu(); _alle.append(self)
    def _neu(self):
        if not _ops and not _alle: _ops.extend([["w", _B, _H, _titel[0]], ["c", "#ffffff"]])
    def _tempo(self): return self._sp if self._sp is not None else _tempo[0]
    def _gehe(self, x, y):
        a = self._p[:]; s = self._tempo(); d = _math.hypot(x - a[0], y - a[1]); n = 1
        if s and _trace[0]: n = max(1, int(d / (s * 1.6)))
        for i in range(1, n + 1):
            q = [a[0] + (x - a[0]) * i / n, a[1] + (y - a[1]) * i / n]
            if self._an: _ops.append(["l", _x(self._p[0]), _y(self._p[1]), _x(q[0]), _y(q[1]), self._stift, self._d, 1])
            self._p = q
            if s and _trace[0]: _senden()
        if self._poly is not None: self._poly.append((x, y))
    def forward(self, d): a = _math.radians(self._w); self._gehe(self._p[0] + d * _math.cos(a), self._p[1] + d * _math.sin(a))
    fd = forward
    def backward(self, d): self.forward(-d)
    back = bk = backward
    def left(self, w):
        s = self._tempo(); n = max(1, int(abs(w) / (s * 4))) if s and _trace[0] else 1
        for i in range(n):
            self._w += w / n
            if s and _trace[0]: _senden()
    lt = left
    def right(self, w): self.left(-w)
    rt = right
    def goto(self, x, y=None):
        if y is None: x, y = x
        self._gehe(x, y)
    setpos = setposition = goto
    def setx(self, x): self._gehe(x, self._p[1])
    def sety(self, y): self._gehe(self._p[0], y)
    def home(self): self.goto(0, 0); self._w = 0
    def setheading(self, w): self._w = w
    seth = setheading
    def circle(self, r, extent=360, steps=None):
        n = steps or max(8, int(min(abs(r), 80) * abs(extent) / 360 * 1.2) + 4); w = extent / n; l = 2 * r * _math.sin(_math.radians(abs(w) / 2)) if r else 0; s = self._sp; self._sp = s if s == 0 else (self._tempo() and 10); self._w += (w if r > 0 else -w) / 2
        for i in range(n):
            self.forward(abs(l)); self._w += w if r > 0 else -w
        self._w -= (w if r > 0 else -w) / 2; self._sp = s
    def dot(self, size=None, *c): _ops.append(["e", _x(self._p[0]), _y(self._p[1]), (size or 5) / 2, (size or 5) / 2, _farbe(c) if c else self._stift, 0])
    def penup(self): self._an = False
    pu = up = penup
    def pendown(self): self._an = True
    pd = down = pendown
    def isdown(self): return self._an
    def pensize(self, d=None):
        if d is None: return self._d
        self._d = d
    width = pensize
    def pencolor(self, *c):
        if not c: return self._stift
        self._stift = _farbe(c)
    def fillcolor(self, *c):
        if not c: return self._fuell
        self._fuell = _farbe(c)
    def color(self, *c):
        if len(c) == 2: self._stift, self._fuell = _farbe(c[:1]), _farbe(c[1:])
        elif c: self._stift = self._fuell = _farbe(c)
        else: return self._stift, self._fuell
    def begin_fill(self): self._poly = [tuple(self._p)]
    def end_fill(self):
        if self._poly and len(self._poly) > 2:
            p = [v for q in self._poly for v in (_x(q[0]), _y(q[1]))]; _ops.append(["p", p, self._fuell, 0, 1])
            if self._an: _ops.append(["p", p, self._stift, self._d, 0])
        self._poly = None
    def speed(self, s=None):
        if s is None: return self._tempo()
        self._sp = {"fastest": 0, "fast": 10, "normal": 6, "slow": 3, "slowest": 1}.get(s, s); self._sp = 0 if self._sp > 10 else self._sp
    def hideturtle(self): self._sicht = False
    ht = hideturtle
    def showturtle(self): self._sicht = True
    st = showturtle
    def shape(self, *a): pass
    def shapesize(self, a=1, *b): self._gr = a
    def position(self): return tuple(round(v, 10) for v in self._p)
    pos = position
    def xcor(self): return self._p[0]
    def ycor(self): return self._p[1]
    def heading(self): return self._w % 360
    def distance(self, x, y=None):
        if isinstance(x, Turtle): x, y = x._p
        elif y is None: x, y = x
        return _math.hypot(self._p[0] - x, self._p[1] - y)
    def towards(self, x, y=None):
        if isinstance(x, Turtle): x, y = x._p
        elif y is None: x, y = x
        return _math.degrees(_math.atan2(y - self._p[1], x - self._p[0])) % 360
    def write(self, t, move=False, align="left", font=("Arial", 8, "normal")): _ops.append(["t", str(t), _x(self._p[0]), _y(self._p[1]) - font[1] * 1.6, font[1] * 1.35, self._stift, {"left": 0, "center": 1, "right": 2}[align], "sans", int(len(font) > 2 and "bold" in font[2])])
    def clear(self): _ops.append(["c", _hg[0]])
    def reset(self): self.clear(); self.__dict__.update(_p=[0.0, 0.0], _w=0.0)
    def getscreen(self): return Screen()
    screen = property(getscreen)
_hg = ["#ffffff"]
class _Screen:
    def setup(self, width=600, height=480, *a):
        global _B, _H
        _B, _H = int(width), int(height); _ops.extend([["w", _B, _H, _titel[0]], ["c", _hg[0]]])
    def bgcolor(self, *c):
        if not c: return _hg[0]
        _hg[0] = _farbe(c); _ops.append(["c", _hg[0]])
    def title(self, t): _titel[0] = str(t); _ops.append(["w", _B, _H, _titel[0]])
    def tracer(self, n=1, d=0): _trace[0] = n
    def update(self): _senden()
    def colormode(self, m=None): _modus[0] = m or _modus[0]
    def onkey(self, f, k): _tasten[k] = f
    onkeypress = onkeyrelease = onkey
    def onclick(self, f, *a): _klick.append(f)
    onscreenclick = onclick
    def ontimer(self, f, t=0): _uhr.append([_kl.ms() + t, f])
    def listen(self, *a): pass
    def window_width(self): return _B
    def window_height(self): return _H
    def exitonclick(self): mainloop()
    def mainloop(self): mainloop()
    def bye(self): raise SystemExit
def _turtle_da():
    global _N
    if _N is None: _N = Turtle()
    return _N
_S = _Screen()
def Screen(): return _S
getscreen = Screen
Pen = RawTurtle = Turtle
_C = {"Up": 265, "Down": 264, "Left": 263, "Right": 262, "space": 32, "Return": 257, "Escape": 256}
def mainloop():
    if _lauf[0]: return
    _lauf[0] = True
    while True:
        _senden(); t = _kl.ms(); e = list(_kl.edges())
        for k, f in list(_tasten.items()):
            if _C.get(k, ord(k[0].upper())) in e and f: f()
        if _kl.clicked(0):
            for f in _klick: f(_kl.mx() - _B / 2, _H / 2 - _kl.my())
        for u in [u for u in _uhr if u[0] <= t]: _uhr.remove(u); u[1]()
done = mainloop
def _ende():
    if _alle or _ops: _ops.append(["cur", [[_x(t._p[0]), _y(t._p[1]), -t._w, t._stift, t._gr] for t in _alle if t._sicht]]); _kl.still(_json.dumps(_ops)); _ops.clear()
for _n in dir(Turtle):
    if not _n.startswith("_") and _n not in ("screen", "getscreen"): globals()[_n] = (lambda n: lambda *a, **k: getattr(_turtle_da(), n)(*a, **k))(_n)
for _n in dir(_Screen):
    if not _n.startswith("_") and _n != "mainloop": globals()[_n] = getattr(_S, _n)
