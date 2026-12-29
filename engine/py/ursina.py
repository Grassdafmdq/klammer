"""ursina für Klammer: der wichtigste Teil der 3D-Bibliothek ursina, gezeichnet im Browser."""
import json as _json, math as _math, random, sys as _sys, time, types as _types, _kl
from math import sin, cos, tan, atan2, sqrt, pi, floor, ceil, radians, degrees, inf
time.dt = 1 / 60

class Vec3:
    __slots__ = ("x", "y", "z")
    def __init__(self, *a):
        if len(a) == 1: a = tuple(a[0]) if not isinstance(a[0], (int, float)) else (a[0],) * 3
        if len(a) == 2: a = (*a, 0)
        if not a: a = (0, 0, 0)
        self.x, self.y, self.z = (float(v) for v in a)
    def __iter__(self): return iter((self.x, self.y, self.z))
    def __getitem__(self, i): return (self.x, self.y, self.z)[i]
    def __len__(self): return 3
    def __repr__(self): return "Vec3(%g, %g, %g)" % (self.x, self.y, self.z)
    def _o(o): return (o,) * 3 if isinstance(o, (int, float)) else (tuple(o) + (0,))[:3]
    _o = staticmethod(_o)
    def __add__(self, o): o = Vec3._o(o); return Vec3(self.x + o[0], self.y + o[1], self.z + o[2])
    __radd__ = __add__
    def __sub__(self, o): o = Vec3._o(o); return Vec3(self.x - o[0], self.y - o[1], self.z - o[2])
    def __rsub__(self, o): return Vec3(o) - self
    def __mul__(self, o): o = Vec3._o(o); return Vec3(self.x * o[0], self.y * o[1], self.z * o[2])
    __rmul__ = __mul__
    def __truediv__(self, k): return self * (1 / k)
    def __neg__(self): return self * -1
    def __eq__(self, o): return o is not None and all(abs(a - b) < 1e-6 for a, b in zip(self, o))
    def length(self): return sqrt(self.x ** 2 + self.y ** 2 + self.z ** 2)
    def normalized(self): l = self.length(); return self / l if l else Vec3(0, 0, 0)
    def dot(self, o): return self.x * o[0] + self.y * o[1] + self.z * o[2]
    def cross(self, o): return Vec3(self.y * o[2] - self.z * o[1], self.z * o[0] - self.x * o[2], self.x * o[1] - self.y * o[0])
class Vec2(Vec3):
    __slots__ = ()
    def __repr__(self): return "Vec2(%g, %g)" % (self.x, self.y)

class Color(tuple):
    def __new__(cls, r, g, b, a=1): return tuple.__new__(cls, (r, g, b, a))
    r = property(lambda s: s[0]); g = property(lambda s: s[1]); b = property(lambda s: s[2]); a = property(lambda s: s[3])
    def tint(self, k): return Color(*(min(1, max(0, v + k)) for v in self[:3]), self[3])
def _hsv(h, s, v, a=1):
    import colorsys
    return Color(*colorsys.hsv_to_rgb((h % 360) / 360, s, v), a)
def _rgb32(r, g, b, a=255): return Color(r / 255, g / 255, b / 255, a / 255)
def _hexc(h): h = h.lstrip("#"); return Color(*(int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)))
color = _types.SimpleNamespace(Color=Color, hsv=_hsv, rgb=lambda r, g, b, a=1: Color(r, g, b, a) if max(r, g, b) <= 1 else _rgb32(r, g, b), rgba=lambda r, g, b, a: Color(r, g, b, a) if max(r, g, b) <= 1 else _rgb32(r, g, b, a), rgb32=_rgb32, rgba32=_rgb32, hex=_hexc, color=_hsv, random_color=lambda: Color(random.random(), random.random(), random.random()), white=_hsv(0, 0, 1), smoke=_hsv(0, 0, .96), light_gray=_hsv(0, 0, .75), gray=_hsv(0, 0, .5), dark_gray=_hsv(0, 0, .25), black=_hsv(0, 0, 0), red=_hsv(0, 1, 1), orange=_hsv(30, 1, 1), yellow=_hsv(60, 1, 1), lime=_hsv(90, 1, 1), green=_hsv(120, 1, 1), turquoise=_hsv(150, 1, 1), cyan=_hsv(180, 1, 1), azure=_hsv(210, 1, 1), blue=_hsv(240, 1, 1), violet=_hsv(270, 1, 1), magenta=_hsv(300, 1, 1), pink=_hsv(330, 1, 1), brown=_rgb32(165, 42, 42), olive=_rgb32(128, 128, 0), peach=_rgb32(255, 218, 185), gold=_rgb32(255, 215, 0), salmon=_rgb32(250, 128, 114), clear=Color(0, 0, 0, 0))
color.light_grey, color.grey, color.dark_grey = color.light_gray, color.gray, color.dark_gray
def _hex(c): return "#%02x%02x%02x" % tuple(int(max(0, min(1, v)) * 255) for v in c[:3])

def _qm(a, b): x, y, z, w = a; X, Y, Z, W = b; return (w * X + x * W + y * Z - z * Y, w * Y - x * Z + y * W + z * X, w * Z + x * Y - y * X + z * W, w * W - x * X - y * Y - z * Z)
def _qv(q, v): x, y, z, w = q; tx, ty, tz = 2 * (y * v[2] - z * v[1]), 2 * (z * v[0] - x * v[2]), 2 * (x * v[1] - y * v[0]); return Vec3(v[0] + w * tx + y * tz - z * ty, v[1] + w * ty + z * tx - x * tz, v[2] + w * tz + x * ty - y * tx)
def _quat(r):
    a, b, c = (radians(v) / 2 for v in r); return _qm(_qm((0, sin(b), 0, cos(b)), (sin(a), 0, 0, cos(a))), (0, 0, sin(-c), cos(-c)))

_dinge, _uis, _plan = [], [], []
_shape = {"cube": 0, "sphere": 1, "cylinder": 2, "plane": 3, "cone": 4, "capsule": 5, "quad": 7, "diamond": 8, "circle": 9, "arrow": 4}
_id = [0]
class Entity:
    def __init__(self, add_to_scene_entities=True, **k):
        _id[0] += 1; d = self.__dict__; d.update(_id=_id[0], _pos=Vec3(0, 0, 0), _rot=Vec3(0, 0, 0), _sc=Vec3(1, 1, 1), parent=None, model=None, color=color.white, texture=None, texture_scale=(1, 1), collider=None, visible=True, enabled=True, name="entity", ignore=False, alpha=1, on_click=None, children=[], scripts=[], _welt=None, material=None, eternal=False)
        _dinge.append(self)
        for n, v in k.items(): setattr(self, n, v)
    def __setattr__(self, n, v):
        if n == "position": n, v = "_pos", Vec3(v)
        elif n == "rotation": n, v = "_rot", Vec3(v) if not isinstance(v, (int, float)) else Vec3(0, 0, v)
        elif n == "scale": n = "_sc"; v = Vec3(v, v, v) if isinstance(v, (int, float)) else (Vec3(v[0], v[1], 1) if len(v) == 2 else Vec3(v))
        elif n in ("x", "y", "z"): setattr(self._pos, n, float(v)); return
        elif n[:-1] == "rotation_": setattr(self._rot, n[-1], float(v)); return
        elif n[:-1] == "scale_": setattr(self._sc, n[-1], float(v)); return
        elif n == "world_position": n, v = "_pos", Vec3(v)
        elif n == "color" and v is not None and not isinstance(v, tuple): raise TypeError("color muss eine Farbe sein, zum Beispiel color.red")
        elif n == "parent" and v is not None and isinstance(v, Entity): v.children.append(self)
        elif n == "model" and isinstance(v, str) and v not in _shape: raise ValueError(f"missing model: '{v}'")
        self.__dict__[n] = v
    position = property(lambda s: s._pos); rotation = property(lambda s: s._rot); scale = property(lambda s: s._sc)
    x = property(lambda s: s._pos.x); y = property(lambda s: s._pos.y); z = property(lambda s: s._pos.z)
    rotation_x = property(lambda s: s._rot.x); rotation_y = property(lambda s: s._rot.y); rotation_z = property(lambda s: s._rot.z)
    scale_x = property(lambda s: s._sc.x); scale_y = property(lambda s: s._sc.y); scale_z = property(lambda s: s._sc.z)
    def _w(self):
        q = _quat(self._rot); p = self.parent
        if p is None or not isinstance(p, Entity): return self._pos, q, self._sc
        P, Q, S = p._w(); return P + _qv(Q, self._pos * S), _qm(Q, q), self._sc * S
    world_position = property(lambda s: s._w()[0]); world_scale = property(lambda s: s._w()[2]); X = property(lambda s: int(s.x)); Y = property(lambda s: int(s.y)); Z = property(lambda s: int(s.z))
    forward = property(lambda s: _qv(s._w()[1], (0, 0, 1))); back = property(lambda s: -s.forward); right = property(lambda s: _qv(s._w()[1], (1, 0, 0))); left = property(lambda s: -s.right); up = property(lambda s: _qv(s._w()[1], (0, 1, 0))); down = property(lambda s: -s.up)
    hovered = property(lambda s: mouse.hovered_entity is s)
    def _box(self):
        p, q, s = self._w(); h = [abs(v) / 2 for v in s]
        if self.model == "plane": h[1] = .001
        if self.model == "quad": h[2] = .001
        a = [abs(v) for c, v in ()]; X, Y, Z = _qv(q, (h[0], 0, 0)), _qv(q, (0, h[1], 0)), _qv(q, (0, 0, h[2])); e = [abs(X[i]) + abs(Y[i]) + abs(Z[i]) for i in range(3)]
        return [p[i] - e[i] for i in range(3)], [p[i] + e[i] for i in range(3)]
    def _fest(self): return self.enabled and self.collider and self.__dict__.get("_da", True)
    def intersects(self, other=None, ignore=(), **k):
        a0, a1 = self._box(); r = []
        for e in ([other] if other else _dinge):
            if e is self or not e._fest() or e in ignore: continue
            b0, b1 = e._box()
            if all(a0[i] < b1[i] and a1[i] > b0[i] for i in range(3)): r.append(e)
        return HitInfo(bool(r), r[0] if r else None, entities=r)
    def look_at(self, z, *a, **k):
        t = z._w()[0] if isinstance(z, Entity) else Vec3(z); d = t - self._w()[0]; self.rotation = Vec3(-degrees(atan2(d.y, sqrt(d.x ** 2 + d.z ** 2))), degrees(atan2(d.x, d.z)), 0)
    def look_at_2d(self, z, *a): t = z._w()[0] if isinstance(z, Entity) else Vec3(z); d = t - self._w()[0]; self.rotation_y = degrees(atan2(d.x, d.z))
    def animate(self, n, wert, duration=.1, delay=0, curve=None, loop=False, **k):
        st = [None]; t0 = _kl.ms() / 1000 + delay
        def f():
            t = _kl.ms() / 1000 - t0
            if t < 0: return True
            if st[0] is None: st[0] = getattr(self, n); st[0] = Vec3(*st[0]) if isinstance(st[0], Vec3) else st[0]
            u = min(1, t / duration) if duration else 1; u2 = curve(u) if curve else u * u * (3 - 2 * u); a = st[0]; z = Vec3(wert) if isinstance(a, Vec3) and not isinstance(wert, (int, float)) else wert
            setattr(self, n, Color(*(p + (q - p) * u2 for p, q in zip(a, z))) if isinstance(a, tuple) else (Vec3(a) + (Vec3(z) - Vec3(a)) * u2 if isinstance(a, Vec3) else a + (z - a) * u2)); return u < 1
        _plan.append(["a", f, self])
    def disable(self): self.enabled = False
    def enable(self): self.enabled = True
    def blink(self, c=None, duration=.1): a = self.color; self.color = c or color.white; invoke(setattr, self, "color", a, delay=duration)
    def shake(self, *a, **k): pass
    def fade_out(self, value=0, duration=.5, **k): self.animate("alpha", value, duration)
    def add_script(self, s): s.entity = self; self.scripts.append(s); return s
    def has_ancestor(self, o): return self.parent is o
    def on_destroy(self): pass
for _n in ("position", "rotation", "scale", "x", "y", "z", "rotation_x", "rotation_y", "rotation_z", "scale_x", "scale_y", "scale_z", "color"):
    setattr(Entity, "animate_" + _n, (lambda n: lambda self, v, duration=.1, **k: self.animate(n, v, duration, **k))(_n))
def _da(e): return e.enabled and (e.parent is None or not isinstance(e.parent, Entity) or _da(e.parent))
class HitInfo:
    def __init__(self, hit=False, entity=None, distance=9999, point=None, normal=None, entities=()): self.hit = hit; self.entity = entity; self.distance = distance; self.world_point = self.point = point; self.world_normal = self.normal = normal; self.entities = list(entities)
    def __bool__(self): return self.hit
def raycast(origin, direction=(0, 0, 1), distance=9999, ignore=(), debug=False, **k):
    d = Vec3(direction).normalized(); b = None; o = Vec3(origin)
    for e in _dinge:
        if not e._fest() or e in ignore: continue
        lo, hi = e._box(); t0, t1, ax = 0, distance, 0
        for i in range(3):
            if abs(d[i]) < 1e-9:
                if o[i] < lo[i] or o[i] > hi[i]: t0 = 1e9; break
                continue
            a, c = sorted(((lo[i] - o[i]) / d[i], (hi[i] - o[i]) / d[i]))
            if a > t0: t0, ax = a, i
            t1 = min(t1, c)
        if t0 <= t1 and (b is None or t0 < b[0]): b = (t0, e, ax)
    if not b: return HitInfo()
    n = [0, 0, 0]; n[b[2]] = -1 if d[b[2]] > 0 else 1; return HitInfo(True, b[1], b[0], o + d * b[0], Vec3(*n), [b[1]])
def boxcast(origin, direction=(0, 0, 1), distance=9999, thickness=1, **k): return raycast(origin, direction, distance, k.get("ignore", ()))
def distance(a, b): a = a._w()[0] if isinstance(a, Entity) else Vec3(a); b = b._w()[0] if isinstance(b, Entity) else Vec3(b); return (a - b).length()
def distance_xz(a, b): a = a._w()[0] if isinstance(a, Entity) else Vec3(a); b = b._w()[0] if isinstance(b, Entity) else Vec3(b); return sqrt((a.x - b.x) ** 2 + (a.z - b.z) ** 2)
def lerp(a, b, t): return a + (b - a) * t
def clamp(v, a, b): return max(a, min(b, v))
def destroy(e, delay=0):
    if delay: invoke(destroy, e, delay=delay); return
    if e is None: return
    for c in list(e.children): destroy(c)
    if e in _dinge: _dinge.remove(e)
    if e in _uis: _uis.remove(e)
    if e.parent is not None and isinstance(e.parent, Entity) and e in e.parent.children: e.parent.children.remove(e)
    e.__dict__["enabled"] = False; e.on_destroy()
def invoke(f, *a, delay=0, **k): _plan.append([_kl.ms() / 1000 + delay, lambda: f(*a, **k), None])

class _Kamera(Entity):
    def __init__(self): super().__init__(); _dinge.remove(self); self.__dict__.update(fov=40, orthographic=False, ui=Entity(), _pos=Vec3(0, 0, -20)); _dinge.remove(self.ui); self.ui.__dict__["_ui"] = True
class _Maus:
    x = y = 0; position = Vec3(0, 0, 0); velocity = Vec3(0, 0, 0); locked = False; hovered_entity = None; left = right = visible = True; world_point = None
class _Fenster:
    aspect_ratio = 16 / 9
    def __init__(self): self.__dict__.update(color=color.dark_gray, title="ursina", borderless=False, fullscreen=False, vsync=True, size=Vec2(960, 540), exit_button=_types.SimpleNamespace(visible=False), fps_counter=_types.SimpleNamespace(enabled=False))
camera, mouse, window = _Kamera(), _Maus(), _Fenster()
mouse.left = mouse.right = False
class _Tasten(dict):
    def __missing__(self, k): return 0
held_keys = _Tasten(); scene = _types.SimpleNamespace(entities=_dinge, fog_color=color.white, fog_density=0, clear=lambda: [destroy(e) for e in list(_dinge)])
_T = {"space": 32, "escape": 256, "enter": 257, "tab": 258, "backspace": 259, "right arrow": 262, "left arrow": 263, "down arrow": 264, "up arrow": 265, "shift": 340, "left shift": 340, "control": 341, "left control": 341, "alt": 342, **{c: ord(c.upper()) for c in "abcdefghijklmnopqrstuvwxyz0123456789"}}
_himmel = [None]; _licht = [None]
class Sky(Entity):
    def __init__(self, **k): super().__init__(**k); _dinge.remove(self); _himmel[0] = self
class DirectionalLight(Entity):
    def __init__(self, shadows=True, **k): super().__init__(**k); _licht[0] = self
class AmbientLight(Entity): pass
class PointLight(Entity): pass
class EditorCamera(Entity):
    def __init__(self, **k): super().__init__(**k); self._d = -camera._pos.z or 20; camera.parent = self; camera.position = (0, 0, -self._d)
    def update(self):
        if mouse.left or mouse.right: self.rotation_y += _kl.lookx() * .3; self.rotation_x = clamp(self.rotation_x + _kl.looky() * .3, -89, 89)
        if _kl.wheel(): self._d = clamp(self._d * (1 + _kl.wheel() * .001), 2, 200); camera.position = (0, 0, -self._d)
class Text(Entity):
    size = .025; default_resolution = 1080
    def __init__(self, text="", **k): super().__init__(); _dinge.remove(self); _uis.append(self); self.__dict__.update(text=str(text), origin=(-.5, .5), background=False); [setattr(self, n, v) for n, v in k.items()]
    def appear(self, **k): pass
class Button(Entity):
    def __init__(self, text="", **k):
        super().__init__(); self.__dict__.update(text=str(text), color=color.rgb32(40, 44, 52), text_color=color.white, _ui3=False, highlight_color=None, radius=.1); p = k.get("parent")
        if p is not None and p is not camera.ui: self.model = "cube"; self.collider = "box"; self._ui3 = True
        else: _dinge.remove(self); _uis.append(self)
        for n, v in k.items(): setattr(self, n, v)
class Audio:
    def __init__(self, *a, **k): pass
    def play(self): pass
class WindowPanel(Entity): pass
def Func(f, *a, **k): return lambda: f(*a, **k)
class curve: linear = staticmethod(lambda t: t); in_out_quad = staticmethod(lambda t: 2 * t * t if t < .5 else 1 - (-2 * t + 2) ** 2 / 2); out_bounce = out_expo = staticmethod(lambda t: 1 - 2 ** (-10 * t)); in_expo = staticmethod(lambda t: 2 ** (10 * t - 10))
class Sequence:
    def __init__(self, *a, loop=False): self.a = a; self.loop = loop
    def start(self):
        t = 0
        for s in self.a:
            if isinstance(s, (int, float)): t += s
            else: invoke(s, delay=t)
        if self.loop: invoke(self.start, delay=t)
Wait = float
def load_texture(n, *a): return n

class FirstPersonController(Entity):
    def __init__(self, **k):
        super().__init__(); self.__dict__.update(speed=5, height=2, jump_height=2, gravity=1, grounded=False, _vy=0.0, mouse_sensitivity=Vec2(40, 40), camera_pivot=None, cursor=Entity(), jumping=False); _dinge.remove(self.cursor)
        self.camera_pivot = Entity(parent=self, y=self.height); camera.parent = self.camera_pivot; camera.position = (0, 0, 0); camera.rotation = (0, 0, 0); camera.fov = 90; mouse.locked = True
        for n, v in k.items(): setattr(self, n, v)
    def _frei(self, p):
        for e in _dinge:
            if e is self or not e._fest(): continue
            lo, hi = e._box()
            if lo[0] - .35 < p.x < hi[0] + .35 and lo[2] - .35 < p.z < hi[2] + .35 and hi[1] > p.y + .4 and lo[1] < p.y + self.height: return False
        return True
    def jump(self):
        if self.grounded: self._vy = sqrt(2 * 22 * self.gravity * self.jump_height); self.grounded = False
    def input(self, key):
        if key == "space": self.jump()
    def update(self):
        self.rotation_y += _kl.lookx() * .18 * self.mouse_sensitivity.x / 40; self.camera_pivot.rotation_x = clamp(self.camera_pivot.rotation_x + _kl.looky() * .18 * self.mouse_sensitivity.y / 40, -90, 90)
        d = (self.forward * (held_keys["w"] - held_keys["s"]) + self.right * (held_keys["d"] - held_keys["a"])).normalized() * self.speed * time.dt
        for v in (Vec3(d.x, 0, 0), Vec3(0, 0, d.z)):
            if self._frei(self._pos + v): self.position = self._pos + v
        if self.gravity:
            self._vy -= 22 * self.gravity * time.dt; n = self._pos.y + self._vy * time.dt; b = -inf
            for e in _dinge:
                if e is self or not e._fest(): continue
                lo, hi = e._box()
                if lo[0] - .3 < self.x < hi[0] + .3 and lo[2] - .3 < self.z < hi[2] + .3 and hi[1] <= self._pos.y + .45: b = max(b, hi[1])
            self.grounded = n <= b
            if self.grounded: n, self._vy = b, 0.0
            self.y = n

class _App:
    def quit(self): raise SystemExit
application = _types.SimpleNamespace(quit=lambda: (_ for _ in ()).throw(SystemExit), paused=False, development_mode=False, time_scale=1)
def Ursina(**k):
    window.title = k.get("title", window.title); a = _App(); a.run = _run; a.step = lambda: _bild(); return a
_alt = {}; _druck = [False, False]
def _ops():
    W, H = 960, 540; o = [["w", W, H, window.title]]
    P, Q, _ = camera._w(); f = _qv(Q, (0, 0, 1)); u = _qv(Q, (0, 1, 0)); o.append(["c", _hex(window.color)]); o.append(["env", "himmel", 1 if _himmel[0] else 0, _hex(_himmel[0].color) if _himmel[0] else 0, 0])
    if _licht[0]: r = _licht[0]; o.append(["env", "sonne", *(lambda v: (-v.x, -v.y, v.z))(r.forward if r._rot != (0, 0, 0) else Vec3(-.5, -1, .4))])
    if scene.fog_density: o.append(["env", "nebel", _hex(scene.fog_color), scene.fog_density if isinstance(scene.fog_density, (int, float)) else 1 / scene.fog_density[1], 0])
    t = f + P; o.append(["3", P.x, P.y, -P.z, t.x, t.y, -t.z, u.x, u.y, -u.z, camera.fov * (.62 if not camera.orthographic else 1), int(camera.orthographic)]); da = {}
    for e in _dinge:
        if e.model is None or not e.visible or not _da(e): continue
        p, q, s = e._w(); a = e.alpha * e.color[3]
        v = ["o", e._id, _shape[e.model], round(p.x, 4), round(p.y, 4), round(-p.z, 4), round(-q[0], 5), round(-q[1], 5), round(q[2], 5), round(q[3], 5), s.x, s.y, s.z, _hex(e.color), a, _MAT.get(e.texture if isinstance(e.texture, str) else None, e.material or 0), 0, *([e.texture_scale[0], e.texture_scale[1]] if e.texture else [])]
        da[e._id] = v
        if _alt.get(e._id) != v: o.append(v)
    for i in _alt:
        if i not in da: o.append(["x", i])
    _alt.clear(); _alt.update(da); o.append(["3e"])
    for e in _uis:
        if not e.visible or not e.enabled: continue
        x, y = W / 2 + e._pos.x * H, H / 2 - e._pos.y * H
        if isinstance(e, Text):
            g = 25 * .54 * e._sc.x; ox, oy = e.origin[0], e.origin[1]
            for i, z in enumerate(str(e.text).split("\n")): o.append(["t", z, x, y + i * g * 1.25 - (g * .1 if oy > 0 else g * .6 if oy == 0 else g * 1.1), g, _hex(e.color), 0 if ox < 0 else 1 if ox == 0 else 2, "sans", 0])
        else:
            w, h = e._sc.x * H, e._sc.y * H; o.append(["r", x - w / 2, y - h / 2, w, h, _hex(e.color if not e.__dict__.get("_h") else e.color.tint(.12)), 0, 6]); g = min(22, h * .5); o.append(["t", e.text, x, y - g * .55, g, _hex(e.text_color), 1, "sans", 0])
    if mouse.locked: o.append(["lock", 1]); o.append(["e", W / 2, H / 2, 3, 3, "#ffffffcc", 0])
    else: o.append(["lock", 0])
    return o
_MAT = {None: 0, "white_cube": 20, "grass": 21, "brick": 22, "wood": 23, "stone": 24, "sand": 25, "water": 26, "metal": 27, "glass": 28, "neon": 29, "noise": 24, "shore": 25, "sky_default": 0, "ice": 28, "lava": 30, "snow": 31}
def _rufe(n, *a):
    m = _sys.modules["__main__"].__dict__.get(n)
    if callable(m) and getattr(m, "__module__", "") == "__main__": m(*a)
    for e in list(_dinge) + list(_uis):
        if not _da(e) or application.paused: continue
        g = getattr(e, n, None)
        if callable(g): g(*a)
        for s in e.scripts:
            if hasattr(s, n): getattr(s, n)(*a)
def _taste(k): _rufe("input", k)
def _bild():
    r = _kl.frame(_json.dumps(_ops()))
    if r == 0: raise SystemExit
    time.dt = r * application.time_scale; time.dt_unscaled = r
    for n, c in _T.items(): held_keys[n] = int(_kl.held(c))
    mx, my = _kl.mx(), _kl.my(); mouse.x, mouse.y = (mx - 480) / 540, (270 - my) / 540; mouse.position = Vec3(mouse.x, mouse.y, 0); mouse.velocity = Vec3(_kl.lookx() / 540, -_kl.looky() / 540, 0); mouse.left, mouse.right = bool(_kl.mdown(0)), bool(_kl.mdown(1)); held_keys["left mouse"], held_keys["right mouse"] = int(mouse.left), int(mouse.right)
    if mouse.locked: h = raycast(camera.world_position, camera.forward, 200, [e for e in _dinge if isinstance(e, FirstPersonController)]); mouse.hovered_entity = h.entity; mouse.world_point = h.world_point; mouse.normal = h.normal
    else: hid = _kl.hover(); mouse.hovered_entity = next((e for e in _dinge if e._id == hid and e.collider), None)
    for e in _uis:
        if isinstance(e, Button): e.__dict__["_h"] = abs(mouse.x - e._pos.x) < e._sc.x / 2 and abs(mouse.y - e._pos.y) < e._sc.y / 2
    ed = _kl.edges()
    for n, c in _T.items():
        if c in ed and n not in ("left shift", "left control"): _taste(n)
    for c in _kl.ups():
        for n, d in _T.items():
            if d == c and n not in ("left shift", "left control"): _taste(n + " up")
    for i in range(int(_kl.clicked(0))):
        b = next((e for e in reversed(_uis) if isinstance(e, Button) and e.enabled and e.__dict__.get("_h")), None)
        if b and b.on_click: b.on_click()
        elif not b:
            h = mouse.hovered_entity
            _taste("left mouse down")
            if h is not None and h.on_click and h in _dinge: h.on_click()
    for i in range(int(_kl.clicked(1))): _taste("right mouse down")
    for a, i, t in _kl.events():
        e = next((e for e in _dinge if e._id == i), None)
        if a == 2 and e is not None and not mouse.locked and _kl.test():
            mouse.hovered_entity = e; _taste("left mouse down")
            if e.on_click: e.on_click()
    if _druck[0] and not mouse.left: _taste("left mouse up")
    _druck[0] = mouse.left; now = _kl.ms() / 1000
    for p in list(_plan):
        if p[0] == "a":
            if (p[2] not in _dinge and p[2] not in _uis and p[2] is not camera) or not p[1]():
                if p in _plan: _plan.remove(p)
        elif p[0] <= now: _plan.remove(p); p[1]()
    _rufe("update")
def _run(*a):
    try:
        while True: _bild()
    except SystemExit: raise
def _mod(n, **k): m = _types.ModuleType("ursina." + n); m.__dict__.update(k); m.__path__ = []; _sys.modules["ursina." + n] = m; return m
prefabs = _mod("prefabs"); _mod("prefabs.first_person_controller", FirstPersonController=FirstPersonController); _mod("prefabs.sky", Sky=Sky); _mod("shaders", lit_with_shadows_shader=None, basic_lighting_shader=None); __path__ = []
__all__ = [n for n in list(globals()) if not n.startswith("_") and n not in ("prefabs",)]
