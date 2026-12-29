"""pygame für Klammer: der Teil von pygame, den man für 2D-Spiele braucht. Der Code läuft unverändert mit dem echten pygame."""
import json as _json, math as _math, sys as _sys, types as _types, _kl

QUIT, KEYDOWN, KEYUP, MOUSEMOTION, MOUSEBUTTONDOWN, MOUSEBUTTONUP, USEREVENT = 256, 768, 769, 1024, 1025, 1026, 32768
SRCALPHA, RESIZABLE, SCALED, FULLSCREEN = 65536, 16, 512, 1 << 31
_K = {"SPACE": 32, "RETURN": 257, "ESCAPE": 256, "TAB": 258, "BACKSPACE": 259, "RIGHT": 262, "LEFT": 263, "DOWN": 264, "UP": 265, "LSHIFT": 340, "RSHIFT": 340, "LCTRL": 341, "LALT": 342}
_code, _name, _rev = {}, {}, {}
for _i, (_n, _c) in enumerate(_K.items()):
    globals()["K_" + _n] = 1073741900 + _i if _n not in ("SPACE", "RETURN", "ESCAPE", "TAB", "BACKSPACE") else {"SPACE": 32, "RETURN": 13, "ESCAPE": 27, "TAB": 9, "BACKSPACE": 8}[_n]
    _code[globals()["K_" + _n]] = _c; _name[globals()["K_" + _n]] = _n.lower(); _rev.setdefault(_c, globals()["K_" + _n])
for _n in "abcdefghijklmnopqrstuvwxyz0123456789":
    globals()["K_" + _n] = ord(_n); _code[ord(_n)] = ord(_n.upper()); _name[ord(_n)] = _n; _rev[ord(_n.upper())] = ord(_n)

class error(RuntimeError): pass
_NAMEN = {"black": (0, 0, 0), "white": (255, 255, 255), "red": (255, 0, 0), "green": (0, 255, 0), "blue": (0, 0, 255), "yellow": (255, 255, 0), "orange": (255, 165, 0), "purple": (160, 32, 240), "pink": (255, 192, 203), "gray": (190, 190, 190), "grey": (190, 190, 190), "cyan": (0, 255, 255), "magenta": (255, 0, 255), "brown": (165, 42, 42), "gold": (255, 215, 0), "skyblue": (135, 206, 235), "darkgreen": (0, 100, 0), "navy": (0, 0, 128), "tomato": (255, 99, 71), "lightblue": (173, 216, 230), "darkblue": (0, 0, 139), "lime": (0, 255, 0), "turquoise": (64, 224, 208), "violet": (238, 130, 238), "darkgray": (169, 169, 169), "lightgray": (211, 211, 211), "darkred": (139, 0, 0), "crimson": (220, 20, 60), "salmon": (250, 128, 114), "khaki": (240, 230, 140), "forestgreen": (34, 139, 34), "royalblue": (65, 105, 225)}

class Color(tuple):
    def __new__(cls, *a):
        if len(a) == 1: a = a[0]
        if isinstance(a, str):
            if a.startswith("#"): a = tuple(int(a[i:i + 2], 16) for i in range(1, len(a), 2))
            elif a.lower() in _NAMEN: a = _NAMEN[a.lower()]
            else: raise ValueError("invalid color name")
        a = tuple(a)
        if len(a) == 3: a += (255,)
        for v in a:
            if not 0 <= v <= 255: raise ValueError("invalid color argument")
        return tuple.__new__(cls, (int(v) for v in a))
    r = property(lambda s: s[0]); g = property(lambda s: s[1]); b = property(lambda s: s[2]); a = property(lambda s: s[3])
    def lerp(self, o, t): o = Color(o); return Color(*(int(x + (y - x) * t) for x, y in zip(self, o)))
def _hex(c):
    c = Color(c); return "#%02x%02x%02x" % c[:3] + ("" if c[3] == 255 else "%02x" % c[3])

class Rect:
    def __init__(self, *a):
        if len(a) == 1: a = a[0]
        if isinstance(a, Rect): a = (a.x, a.y, a.w, a.h)
        if len(a) == 2: a = (*a[0], *a[1])
        self.x, self.y, self.w, self.h = a
    def __setattr__(self, n, v):
        if n in "xywh" and len(n) == 1: v = self._z(v)
        object.__setattr__(self, n, v)
    @staticmethod
    def _z(v): return int(v)
    def __repr__(self): return "<%s(%s, %s, %s, %s)>" % (type(self).__name__.lower(), self.x, self.y, self.w, self.h)
    def __iter__(self): return iter((self.x, self.y, self.w, self.h))
    def __getitem__(self, i): return (self.x, self.y, self.w, self.h)[i]
    def __len__(self): return 4
    def __eq__(self, o):
        try: return tuple(self) == tuple(o)
        except TypeError: return False
    def _p(fx=None, fy=None):
        def g(s):
            r = []
            if fx is not None: r.append(s.x + s._z(s.w * fx))
            if fy is not None: r.append(s.y + s._z(s.h * fy))
            return r[0] if len(r) == 1 else tuple(r)
        def t(s, v):
            v = [v] if fx is None or fy is None else list(v)
            if fx is not None: s.x = v.pop(0) - s._z(s.w * fx)
            if fy is not None: s.y = v.pop(0) - s._z(s.h * fy)
        return property(g, t)
    left = _p(0); right = _p(1); centerx = _p(.5); top = _p(None, 0); bottom = _p(None, 1); centery = _p(None, .5)
    topleft = _p(0, 0); topright = _p(1, 0); bottomleft = _p(0, 1); bottomright = _p(1, 1); center = _p(.5, .5); midtop = _p(.5, 0); midbottom = _p(.5, 1); midleft = _p(0, .5); midright = _p(1, .5)
    del _p
    width = property(lambda s: s.w, lambda s, v: setattr(s, "w", v)); height = property(lambda s: s.h, lambda s, v: setattr(s, "h", v)); size = property(lambda s: (s.w, s.h), lambda s, v: (setattr(s, "w", v[0]), setattr(s, "h", v[1])))
    def copy(self): return type(self)(self.x, self.y, self.w, self.h)
    def move(self, x, y=None):
        if y is None: x, y = x
        return type(self)(self.x + x, self.y + y, self.w, self.h)
    def move_ip(self, x, y=None):
        if y is None: x, y = x
        self.x += x; self.y += y
    def inflate(self, x, y): return type(self)(self.x - x // 2, self.y - y // 2, self.w + x, self.h + y)
    def clamp(self, o): r = self.copy(); r.clamp_ip(o); return r
    def clamp_ip(self, o):
        o = Rect(o); self.x = max(o.x, min(self.x, o.x + o.w - self.w)); self.y = max(o.y, min(self.y, o.y + o.h - self.h))
    def colliderect(self, *o):
        o = type(self)(*o); return self.x < o.x + o.w and self.x + self.w > o.x and self.y < o.y + o.h and self.y + self.h > o.y
    def collidepoint(self, x, y=None):
        if y is None: x, y = x
        return self.x <= x < self.x + self.w and self.y <= y < self.y + self.h
    def contains(self, o): o = Rect(o); return self.x <= o.x and self.y <= o.y and self.x + self.w >= o.x + o.w and self.y + self.h >= o.y + o.h
    def collidelist(self, l): return next((i for i, r in enumerate(l) if self.colliderect(r)), -1)
    def collidelistall(self, l): return [i for i, r in enumerate(l) if self.colliderect(r)]
    def union(self, o): x, y = min(self.x, o.x), min(self.y, o.y); return type(self)(x, y, max(self.right, o.right) - x, max(self.bottom, o.bottom) - y)
class FRect(Rect):
    @staticmethod
    def _z(v): return float(v)

class Surface:
    def __init__(self, size, flags=0, *a): self._s = (int(size[0]), int(size[1])); self._o = []; self._a = 1; self._basis = bool(flags & SRCALPHA)
    def get_width(self): return self._s[0]
    def get_height(self): return self._s[1]
    def get_size(self): return self._s
    def get_rect(self, **k):
        r = Rect(0, 0, *self._s)
        for n, v in k.items(): setattr(r, n, v)
        return r
    width = property(get_width); height = property(get_height); size = property(get_size)
    def fill(self, c, rect=None):
        if rect is not None: self._o.append(["r", *Rect(rect), _hex(c), 0, 0]); return
        if self is _screen: self._o[:] = [o for o in self._o if o[0] == "w"]; self._o.append(["c", _hex(c)])
        else: self._o = [["r", 0, 0, *self._s, _hex(c), 0, 0]]
    def blit(self, s, pos, *a):
        if not isinstance(s, Surface): raise TypeError("argument 1 must be pygame.surface.Surface, not " + type(s).__name__)
        x, y = tuple(pos)[:2]; self._o.append(["s", x, y, s._s[0], s._s[1], s._a, getattr(s, "_t", None), list(s._o)]); return Rect(x, y, *s._s)
    def set_alpha(self, a): self._a = 1 if a is None else a / 255
    def set_colorkey(self, *a): pass
    def convert(self, *a): return self
    convert_alpha = convert
    def copy(self): s = Surface(self._s); s._o = list(self._o); s._a = self._a; return s
    def subsurface(self, *a): return self

_screen = None; _titel = "pygame window"; _offen = True; _start = 0; _mpos = (0, 0)
def init(): return (5, 0)
def quit(): global _offen; _offen = False
def get_init(): return True
def _mod(n, **k): m = _types.ModuleType("pygame." + n); m.__dict__.update(k); _sys.modules["pygame." + n] = m; return m

def _flip(*a):
    global _offen
    if _screen is None: raise error("video system not initialized")
    ops = _screen._o[:]; _screen._o.clear(); r = _kl.frame(_json.dumps(ops))
    _tick[0] = r * 1000; _sammeln()
    if r == 0: raise SystemExit
def _set_mode(size=(800, 600), *a, **k):
    global _screen
    _screen = Surface(size); _screen._o = [["w", *_screen._s, _titel], ["c", "#000000"]]; return _screen
def _caption(t, *a):
    global _titel
    _titel = str(t)
    if _screen: _screen._o.append(["w", *_screen._s, _titel])
display = _mod("display", set_mode=_set_mode, set_caption=_caption, flip=_flip, update=_flip, get_surface=lambda: _screen, set_icon=lambda *a: None, init=lambda: None)
_tick = [16]; _q = []
class Event:
    def __init__(self, type, d=None, **k): self.type = type; self.__dict__.update(d or {}); self.__dict__.update(k)
    def __repr__(self): return "<Event(%s)>" % self.__dict__
def _sammeln():
    global _mpos
    p = (int(_kl.mx()), int(_kl.my()))
    for c in _kl.edges():
        if c in _rev: _q.append(Event(KEYDOWN, key=_rev[c], unicode=chr(c).lower() if c < 128 else "", mod=0))
    for c in _kl.ups():
        if c in _rev: _q.append(Event(KEYUP, key=_rev[c], mod=0))
    if p != _mpos: _q.append(Event(MOUSEMOTION, pos=p, rel=(p[0] - _mpos[0], p[1] - _mpos[1]), buttons=(int(_kl.mdown(0)), 0, 0))); _mpos = p
    for b, n in ((0, 1), (1, 3)):
        for _ in range(_kl.clicked(b)): _q.append(Event(MOUSEBUTTONDOWN, pos=p, button=n))
    if _druck[0] and not _kl.mdown(0): _q.append(Event(MOUSEBUTTONUP, pos=p, button=1))
    _druck[0] = _kl.mdown(0)
    t = _kl.ms()
    for e in _uhren.values():
        while t >= e[1]: _q.append(Event(e[2])); e[1] += e[0]
_druck = [False]; _uhren = {}
def _get(*a): r = _q[:]; _q.clear(); return r
event = _mod("event", get=_get, pump=lambda: None, Event=Event, post=_q.append, poll=lambda: _q.pop(0) if _q else Event(0), clear=_q.clear)
class _Tasten:
    def __getitem__(self, c): return bool(_kl.held(_code.get(c, 0)))
key = _mod("key", get_pressed=lambda: _Tasten(), name=lambda c: _name.get(c, "?"), set_repeat=lambda *a: None)
mouse = _mod("mouse", get_pos=lambda: (int(_kl.mx()), int(_kl.my())), get_pressed=lambda *a: (_kl.mdown(0), False, _kl.mdown(1)), set_visible=lambda *a: None, set_pos=lambda *a: None, get_rel=lambda: (_kl.lookx(), _kl.looky()))
class Clock:
    def __init__(self): self._l = _kl.ms(); self._d = 16
    def tick(self, fps=0):
        if fps: _kl.fps(fps)
        t = _kl.ms(); self._d = max(1, round(t - self._l)); self._l = t; return self._d
    def get_fps(self): return 1000 / self._d
    def get_time(self): return self._d
def _timer(e, ms, loops=0):
    if ms: _uhren[getattr(e, "type", e)] = [ms, _kl.ms() + ms, getattr(e, "type", e)]
    else: _uhren.pop(getattr(e, "type", e), None)
time = _mod("time", Clock=Clock, get_ticks=lambda: int(_kl.ms()), wait=lambda ms: _kl.sleep(ms), delay=lambda ms: _kl.sleep(ms), set_timer=_timer)

def _pt(p): return [float(p[0]), float(p[1])]
def _ziel(s):
    if not isinstance(s, Surface): raise TypeError("argument 1 must be pygame.surface.Surface, not " + type(s).__name__)
    return s._o
def _rect(s, c, r, width=0, border_radius=0, **k): r = FRect(r); _ziel(s).append(["r", *r, _hex(c), width, max(0, border_radius)]); return Rect(r)
def _circle(s, c, m, r, width=0, **k): m = _pt(m); _ziel(s).append(["e", *m, r, r, _hex(c), width]); return Rect(m[0] - r, m[1] - r, 2 * r, 2 * r)
def _ellipse(s, c, r, width=0): r = Rect(r); _ziel(s).append(["e", r.x + r.w / 2, r.y + r.h / 2, r.w / 2, r.h / 2, _hex(c), width]); return r
def _line(s, c, a, b, width=1): _ziel(s).append(["l", *_pt(a), *_pt(b), _hex(c), width])
def _poly(s, c, p, width=0): _ziel(s).append(["p", [v for q in p for v in _pt(q)], _hex(c), width, 1])
def _lines(s, c, closed, p, width=1): _ziel(s).append(["p", [v for q in p for v in _pt(q)], _hex(c), width, int(bool(closed))])
def _arc(s, c, r, a, b, width=1): r = Rect(r); _ziel(s).append(["a", r.x + r.w / 2, r.y + r.h / 2, r.w / 2, r.h / 2, -b, -a, _hex(c), width])
draw = _mod("draw", rect=_rect, circle=_circle, ellipse=_ellipse, line=_line, aaline=lambda s, c, a, b, *k: _line(s, c, a, b), polygon=_poly, lines=_lines, arc=_arc)
class Font:
    def __init__(self, name=None, size=24, bold=False, italic=False): self._g = int(size * (.72 if name is None else .9)); self._h = int(size * 1.15); self._b = bool(bold)
    def set_bold(self, b): self._b = bool(b)
    def size(self, t): return (int(_kl.breite(t, self._g, self._b)) + 1, self._h)
    def get_height(self): return self._h
    get_linesize = get_height
    def render(self, text, aa=True, color=(255, 255, 255), background=None):
        if not isinstance(text, str): raise TypeError("text must be a unicode or bytes")
        s = Surface(self.size(text)); s._o = ([["r", 0, 0, *s._s, _hex(background), 0, 0]] if background else []) + [["t", text, 0, (self._h - self._g) * .5, self._g, _hex(color), 0, "sans", int(self._b)]]; return s
font = _mod("font", init=lambda: None, Font=Font, SysFont=Font, get_init=lambda: True)
def _load(p): raise FileNotFoundError("No file '%s' found in working directory. In Klammer gibt es keine Bilddateien, zeichne mit pygame.draw." % p)
image = _mod("image", load=_load)
class Sound:
    def __init__(self, *a): pass
    def play(self, *a): pass
    def set_volume(self, v): pass
mixer = _mod("mixer", init=lambda *a: None, Sound=Sound, music=_types.SimpleNamespace(load=lambda *a: None, play=lambda *a: None, stop=lambda: None, set_volume=lambda *a: None))
def _dreh(s, w):
    a = _math.radians(w); b, h = s._s; n = Surface((abs(b * _math.cos(a)) + abs(h * _math.sin(a)), abs(b * _math.sin(a)) + abs(h * _math.cos(a)))); n._o = [["s", (n._s[0] - b) / 2, (n._s[1] - h) / 2, b, h, 1, [-a, 1, 1], list(s._o)]]; return n
def _skal(s, g): n = Surface(g); n._o = [["s", 0, 0, *s._s, 1, [0, g[0] / s._s[0], g[1] / s._s[1]], list(s._o)]]; return n
transform = _mod("transform", rotate=_dreh, scale=_skal, smoothscale=_skal, flip=lambda s, x, y: s)

class Vector2:
    def __init__(self, x=0, y=None):
        if y is None: x, y = (x, x) if isinstance(x, (int, float)) else (x[0], x[1])
        self.x, self.y = float(x), float(y)
    def __iter__(self): return iter((self.x, self.y))
    def __getitem__(self, i): return (self.x, self.y)[i]
    def __len__(self): return 2
    def __repr__(self): return "<Vector2(%g, %g)>" % (self.x, self.y)
    def __add__(self, o): return Vector2(self.x + o[0], self.y + o[1])
    __radd__ = __add__
    def __sub__(self, o): return Vector2(self.x - o[0], self.y - o[1])
    def __mul__(self, k): return Vector2(self.x * k, self.y * k) if isinstance(k, (int, float)) else self.x * k[0] + self.y * k[1]
    __rmul__ = __mul__
    def __truediv__(self, k): return Vector2(self.x / k, self.y / k)
    def __neg__(self): return Vector2(-self.x, -self.y)
    def __eq__(self, o): return abs(self.x - o[0]) < 1e-9 and abs(self.y - o[1]) < 1e-9
    def __bool__(self): return bool(self.x or self.y)
    def length(self): return _math.hypot(self.x, self.y)
    magnitude = length
    def length_squared(self): return self.x ** 2 + self.y ** 2
    def normalize(self):
        l = self.length()
        if l == 0: raise ValueError("Can't normalize Vector of length zero")
        return self / l
    def distance_to(self, o): return _math.hypot(self.x - o[0], self.y - o[1])
    def dot(self, o): return self.x * o[0] + self.y * o[1]
    def rotate(self, w): a = _math.radians(w); return Vector2(self.x * _math.cos(a) - self.y * _math.sin(a), self.x * _math.sin(a) + self.y * _math.cos(a))
    def lerp(self, o, t): return Vector2(self.x + (o[0] - self.x) * t, self.y + (o[1] - self.y) * t)
    def reflect(self, n): n = Vector2(n).normalize(); return self - n * (2 * self.dot(n))
    def copy(self): return Vector2(self.x, self.y)
    def as_polar(self): return (self.length(), _math.degrees(_math.atan2(self.y, self.x)))
    def angle_to(self, o): return _math.degrees(_math.atan2(o[1], o[0]) - _math.atan2(self.y, self.x))
math = _mod("math", Vector2=Vector2)

class Group:
    def __init__(self, *s): self._l = []; self.add(*s)
    def add(self, *s):
        for x in s:
            if x not in self._l: self._l.append(x); x._g.append(self)
    def remove(self, *s):
        for x in s:
            if x in self._l: self._l.remove(x); x._g.remove(self)
    def sprites(self): return list(self._l)
    def __iter__(self): return iter(self.sprites())
    def __len__(self): return len(self._l)
    def __contains__(self, s): return s in self._l
    def empty(self): self.remove(*self.sprites())
    def update(self, *a, **k):
        for s in self.sprites(): s.update(*a, **k)
    def draw(self, surf):
        for s in self._l: surf.blit(s.image, s.rect)
class Sprite:
    def __init__(self, *g):
        self._g = []
        for x in g: x.add(self)
    def add(self, *g):
        for x in g: x.add(self)
    def kill(self):
        for x in list(self._g): x.remove(self)
    def alive(self): return bool(self._g)
    def update(self, *a, **k): pass
    def groups(self): return list(self._g)
def _spritecollide(s, g, dokill, collided=None):
    r = [x for x in g if (collided(s, x) if collided else s.rect.colliderect(x.rect))]
    if dokill:
        for x in r: x.kill()
    return r
def _groupcollide(a, b, ka, kb):
    r = {}
    for s in a:
        t = _spritecollide(s, b, kb)
        if t:
            r[s] = t
            if ka: s.kill()
    return r
sprite = _mod("sprite", Sprite=Sprite, Group=Group, spritecollide=_spritecollide, groupcollide=_groupcollide, collide_rect=lambda a, b: a.rect.colliderect(b.rect), spritecollideany=lambda s, g: next(iter(_spritecollide(s, g, False)), None))
locals_ = _mod("locals", **{n: v for n, v in list(globals().items()) if n.startswith("K_") or n in ("QUIT", "KEYDOWN", "KEYUP", "MOUSEBUTTONDOWN", "MOUSEBUTTONUP", "MOUSEMOTION", "Rect", "Color")})
globals()["locals"] = locals_
