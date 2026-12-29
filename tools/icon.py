"""Baut das Icon aus den unveränderten Zeichen { ; } von JetBrains Mono ExtraBold (OFL). Aufruf: python3 tools/icon.py"""
import os
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.boundsPen import BoundsPen
D = os.path.join(os.path.dirname(__file__), '..')
f = instantiateVariableFont(TTFont(D + '/vendor/fonts/jbmono.woff2'), {'wght': 800}); gs, cm = f.getGlyphSet(), f.getBestCmap()
g = []
for c in '{;}':
    b = BoundsPen(gs); gs[cm[ord(c)]].draw(b); p = SVGPathPen(gs, lambda v: f'{v:.0f}'); gs[cm[ord(c)]].draw(p); g.append((p.getCommands(), b.bounds))
def svg(rand, k):
    luft = 34; w = sum(b[2] - b[0] for _, b in g) + 2 * luft; lo, hi = min(b[1] for _, b in g), max(b[3] for _, b in g); s = k * 1024 / w; x = (1024 - w * s) / 2; y = 512 + (hi + lo) / 2 * s; o = ''
    for i, (d, b) in enumerate(g):
        o += f'<path transform="translate({x - b[0] * s:.1f} {y:.1f}) scale({s:.4f} {-s:.4f})" fill="{"#e2332a" if i == 1 else "#17150c"}" d="{d}"/>'; x += (b[2] - b[0] + luft) * s
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1024 1024"><rect width="1024" height="1024" rx="{rand}" fill="#ffd43b"/>{o}</svg>'
open(D + '/icon.svg', 'w').write(svg(0, .72)); open('/tmp/icon-mask.svg', 'w').write(svg(0, .56))
