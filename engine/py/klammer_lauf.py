"""Startet den Code der Lernenden, fängt Ausgaben und Fehler ab, zeichnet auf Wunsch jeden Schritt auf."""
import sys, json, io, builtins, traceback, random, time, types, linecache, _kl

class Aus(io.TextIOBase):
    def __init__(self, f): self.f = f
    def writable(self): return True
    def write(self, s):
        if not self.f(s): raise SystemExit
        return len(s)

def eingabe(prompt=""):
    r = _kl.inp(str(prompt))
    if r is None: raise EOFError("Es wurde keine Eingabe gegeben")
    return str(r)

ORIG = {"sleep": time.sleep, "time": time.time, "perf": time.perf_counter, "mono": time.monotonic}
KEEP = None
APP = None

def kurz(v):
    try: r = repr(v)
    except Exception: r = "<" + type(v).__name__ + ">"
    return r if len(r) < 90 else r[:86] + " ..."

def fehler(e):
    line = None
    if isinstance(e, SyntaxError):
        line = e.lineno; return type(e).__name__ + ": " + str(e.msg), line
    tb = e.__traceback__
    while tb:
        if tb.tb_frame.f_code.co_filename == "main.py": line = tb.tb_lineno
        tb = tb.tb_next
    return type(e).__name__ + (": " + str(e) if str(e) else ""), line

def lauf(src, opt):
    global KEEP, APP
    opt = json.loads(opt); APP = None
    if KEEP is None: KEEP = set(sys.modules)
    for m in list(sys.modules):
        if m in ("pygame", "turtle", "ursina") or m.startswith(("pygame.", "ursina.")): del sys.modules[m]
    sys.stdout, sys.stderr, builtins.input = Aus(_kl.out), Aus(_kl.err), eingabe
    time.sleep = lambda s: _kl.sleep(s * 1000)
    if opt["test"]:
        random.seed(1); t = lambda: _kl.date() / 1000; time.time = t; time.perf_counter = lambda: _kl.ms() / 1000; time.monotonic = time.perf_counter
    else: time.time, time.perf_counter, time.monotonic = ORIG["time"], ORIG["perf"], ORIG["mono"]
    main = types.ModuleType("__main__"); sys.modules["__main__"] = main; ns = main.__dict__; ns["__name__"] = "__main__"
    res = {"err": None, "line": None, "asserts": [], "trace": None, "seiten": []}; trace = []
    linecache.cache["main.py"] = (len(src), None, [l + "\n" for l in src.split("\n")], "main.py")
    if "flask" in src:
        import flask
        def run(self, *a, **k):
            global APP
            APP = self; print(" * Server läuft auf http://127.0.0.1:5000")
        flask.Flask.run = run
    def tracer(frame, event, arg):
        if frame.f_code.co_filename != "main.py": return None
        if len(trace) >= 1500: raise SystemExit
        if event in ("line", "return"):
            vs = {n: kurz(v) for n, v in frame.f_locals.items() if not n.startswith("__") and not isinstance(v, (types.ModuleType, types.FunctionType, type)) and not isinstance(v, types.BuiltinFunctionType)}
            trace.append([frame.f_lineno, frame.f_code.co_name if frame.f_code.co_name != "<module>" else "", vs, _kl_len[0], event == "return"])
        return tracer
    _kl_len = [0]
    if opt["schritte"]:
        def w(s): _kl_len[0] += len(s); return _kl.out(s)
        sys.stdout = Aus(w)
    try:
        code = compile(src, "main.py", "exec", dont_inherit=True)
        if opt["schritte"]: sys.settrace(tracer)
        try: exec(code, ns)
        finally: sys.settrace(None)
        for mod in ("pygame", "turtle", "ursina"):
            if mod in sys.modules and hasattr(sys.modules[mod], "_ende"): sys.modules[mod]._ende()
    except SystemExit:
        try:
            if "turtle" in sys.modules: sys.modules["turtle"]._ende()
        except SystemExit: pass
    except KeyboardInterrupt: res["err"] = "Gestoppt"
    except BaseException as e: res["err"], res["line"] = fehler(e)
    if res["err"] is None:
        for a in opt["asserts"]:
            try: ok = bool(eval(a, ns)); info = ""
            except BaseException as e: ok, info = False, fehler(e)[0]
            if not ok and not info and "==" in a:
                try: info = kurz(eval(a.split("==")[0], ns))
                except BaseException: pass
            res["asserts"].append([a, ok, info])
        if "flask" in src and APP is None:
            for v in ns.values():
                if type(v).__name__ == "Flask": APP = v
        if APP is not None:
            neu()
            for q in opt["anfragen"]: res["seiten"].append(json.loads(anfrage(json.dumps(q))))
            if not opt["test"]: _kl.seite()
    if opt["schritte"]: res["trace"] = trace
    return json.dumps(res)

CLIENT = None
def neu():
    global CLIENT
    CLIENT = APP.test_client()

def anfrage(q):
    q = json.loads(q); alt = APP.config.get("PROPAGATE_EXCEPTIONS"); APP.config["PROPAGATE_EXCEPTIONS"] = True
    try:
        r = CLIENT.open(q["url"], method=q.get("method", "GET"), data=q.get("form") or None, follow_redirects=True)
        return json.dumps({"status": r.status_code, "html": r.get_data(as_text=True), "url": r.request.path, "art": r.content_type})
    except Exception as e:
        f, z = fehler(e); return json.dumps({"status": 500, "html": "<h1>500: Fehler in deinem Code</h1><p>" + f.replace("<", "&lt;") + "</p><p>Zeile " + str(z) + "</p>", "url": q["url"], "err": f, "line": z})
    finally: APP.config["PROPAGATE_EXCEPTIONS"] = alt
