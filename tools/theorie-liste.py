#!/usr/bin/env python3
"""Trägt die vorhandenen Theorie-Dateien (kurs/t*.md) in js/kurs.js und sw.js ein."""
import re, pathlib
w = pathlib.Path(__file__).parent.parent
d = {l: sorted(f.stem for f in (w / 'kurs').glob(f't{l}[0-9].md')) for l in ('py', 'cpp', 'lua', 'web')}
p = w / 'js/kurs.js'; s = p.read_text()
s = re.sub(r"export const THEORIE = \{.*?\};", 'export const THEORIE = { ' + ', '.join(f"{l}: [{', '.join(repr(x) for x in n)}]" for l, n in d.items()) + ' };', s); p.write_text(s)
p = w / 'sw.js'; s = p.read_text()
s = re.sub(r"'web2'[^\]]*\]\.map", "'web2'" + ''.join(f", '{x}'" for n in d.values() for x in n) + '].map', s); p.write_text(s)
