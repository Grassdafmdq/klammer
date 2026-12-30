# Fremde Bausteine und ihre Lizenzen

Fast alles in diesem Ordner stammt von anderen und behält seine Lizenz. Der übrige Code von Klammer (Oberfläche, Kurse, Nachbauten von pygame, turtle, ursina, raylib, der Roblox-Welt und des Unreal-Stils) ist eigener Code und enthält nichts aus den Originalen.

| Datei | Was | Version | Lizenz |
|---|---|---|---|
| `codemirror.js` | [CodeMirror](https://codemirror.net) und Lezer, zusammengepackt aus `tools/codemirror.entry.js` | 6 | MIT, Marijn Haverbeke und andere |
| `three.js` | [three.js](https://threejs.org), verkleinert aus `tools/three.entry.js` | 0.188 | MIT, three.js authors |
| `studio3d.js` | three.js mit Zusätzen und [meshoptimizer](https://github.com/zeux/meshoptimizer) 1.3.0, zusammengepackt aus `tools/studio3d.entry.js` | 0.188 | MIT, three.js authors, Arseny Kapoulkine, Arjun Barrett (fflate) |
| `rapier.js`, `rapier.wasm` | [Rapier](https://rapier.rs), die Physik im Studio | 0.21.0 | Apache 2.0, Dimforge (Text: `APACHE-2.0.txt`) |
| `fzstd.js` | [fzstd](https://github.com/101arrowz/fzstd), entpackt `.blend`-Dateien | 0.1.1 | MIT, Arjun Barrett |
| `cpp/motor.o.gz` | eigener Code aus `engine/ue/`, übersetzt mit `tools/motor-bauen.mjs` | | gehört zu Klammer |
| `luau.js`, `luau-web.js` | [Luau](https://luau.org) als WebAssembly aus [luau-web](https://github.com/xNasuni/luau-web) | 1.5.1 | MIT, Roblox Corporation, Lua.org (PUC-Rio), xNasuni |
| `py/pyodide*`, `py/python_stdlib.zip` | [Pyodide](https://pyodide.org) mit CPython | 314.0.8 | MPL 2.0, CPython: PSF-Lizenz |
| `py/flask.zip` | [Flask](https://flask.palletsprojects.com) 3.1.3, Werkzeug 3.1.9, Jinja2 3.1.6, Click 8.5.1, ItsDangerous 2.2.0, MarkupSafe 3.0.4 | | BSD 3-Clause, Pallets |
| | Blinker 1.9.0 (in derselben Datei) | | MIT, Jason Kirtland |
| `cpp/clang*`, `cpp/lld*` | [Clang und LLD](https://llvm.org) 20 als WebAssembly aus [browsercc](https://github.com/BertalanD/browsercc) | 0.1.1 | Apache 2.0 mit LLVM-Ausnahme, Baupaket MIT (Daniel Bertalan) |
| `cpp/sysroot.tar.gz` | C- und C++-Bibliotheken aus dem [WASI SDK](https://github.com/WebAssembly/wasi-sdk) (libc++, wasi-libc, musl), gekürzt | | Apache 2.0 mit LLVM-Ausnahme, MIT |
| `fonts/archivo*` | [Archivo](https://github.com/Omnibus-Type/Archivo), Omnibus-Type | | SIL Open Font License 1.1 |
| `fonts/jbmono*` | [JetBrains Mono](https://github.com/JetBrains/JetBrainsMono) | | SIL Open Font License 1.1 |

Die Quelltexte der MPL-Teile liegen unverändert bei [github.com/pyodide/pyodide](https://github.com/pyodide/pyodide). Die Lizenztexte der Flask-Pakete liegen in `py/flask.zip`.

Die Fotos in `foto/` und die Vorschaubilder in `bild/` hat Klammer selbst erzeugt: Sie sind Bildschirmfotos der eigenen 3D-Welt und der Musterlösungen. Das Icon besteht aus den unveränderten Zeichen `{;}` von JetBrains Mono (`tools/icon.py`).

Roblox, Unreal Engine, Nanite, Lumen, Blender, raylib, pygame und ursina sind Namen ihrer jeweiligen Eigentümer. Klammer gehört zu keinem davon.

## MIT-Lizenz

Copyright (C) 2018-2021 Marijn Haverbeke und andere (CodeMirror), Copyright © 2010-2026 three.js authors, Copyright (c) 2016-2026 Arseny Kapoulkine (meshoptimizer), Copyright (c) 2020 Arjun Barrett (fzstd, fflate), Copyright (c) 2019-2026 Roblox Corporation und Copyright (c) 1994-2019 Lua.org, PUC-Rio (Luau), Copyright (c) 2026 xNasuni (luau-web), Daniel Bertalan (browsercc), Copyright 2010 Jason Kirtland (Blinker), Copyright © 2005-2020 Rich Felker und andere (musl)

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.

## SIL Open Font License

Copyright 2020 The Archivo Project Authors (https://github.com/Omnibus-Type/Archivo)

Copyright 2020 The JetBrains Mono Project Authors (https://github.com/JetBrains/JetBrainsMono)

This Font Software is licensed under the SIL Open Font License, Version 1.1.

This license is copied below, and is also available with a FAQ at: https://scripts.sil.org/OFL


-----------------------------------------------------------
SIL OPEN FONT LICENSE Version 1.1 - 26 February 2007
-----------------------------------------------------------

PREAMBLE
The goals of the Open Font License (OFL) are to stimulate worldwide
development of collaborative font projects, to support the font creation
efforts of academic and linguistic communities, and to provide a free and
open framework in which fonts may be shared and improved in partnership
with others.

The OFL allows the licensed fonts to be used, studied, modified and
redistributed freely as long as they are not sold by themselves. The
fonts, including any derivative works, can be bundled, embedded,
redistributed and/or sold with any software provided that any reserved
names are not used by derivative works. The fonts and derivatives,
however, cannot be released under any other type of license. The
requirement for fonts to remain under this license does not apply
to any document created using the fonts or their derivatives.

DEFINITIONS
"Font Software" refers to the set of files released by the Copyright
Holder(s) under this license and clearly marked as such. This may
include source files, build scripts and documentation.

"Reserved Font Name" refers to any names specified as such after the
copyright statement(s).

"Original Version" refers to the collection of Font Software components as
distributed by the Copyright Holder(s).

"Modified Version" refers to any derivative made by adding to, deleting,
or substituting -- in part or in whole -- any of the components of the
Original Version, by changing formats or by porting the Font Software to a
new environment.

"Author" refers to any designer, engineer, programmer, technical
writer or other person who contributed to the Font Software.

PERMISSION & CONDITIONS
Permission is hereby granted, free of charge, to any person obtaining
a copy of the Font Software, to use, study, copy, merge, embed, modify,
redistribute, and sell modified and unmodified copies of the Font
Software, subject to the following conditions:

1) Neither the Font Software nor any of its individual components,
in Original or Modified Versions, may be sold by itself.

2) Original or Modified Versions of the Font Software may be bundled,
redistributed and/or sold with any software, provided that each copy
contains the above copyright notice and this license. These can be
included either as stand-alone text files, human-readable headers or
in the appropriate machine-readable metadata fields within text or
binary files as long as those fields can be easily viewed by the user.

3) No Modified Version of the Font Software may use the Reserved Font
Name(s) unless explicit written permission is granted by the corresponding
Copyright Holder. This restriction only applies to the primary font name as
presented to the users.

4) The name(s) of the Copyright Holder(s) or the Author(s) of the Font
Software shall not be used to promote, endorse or advertise any
Modified Version, except to acknowledge the contribution(s) of the
Copyright Holder(s) and the Author(s) or with their explicit written
permission.

5) The Font Software, modified or unmodified, in part or in whole,
must be distributed entirely under this license, and must not be
distributed under any other license. The requirement for fonts to
remain under this license does not apply to any document created
using the Font Software.

TERMINATION
This license becomes null and void if any of the above conditions are
not met.

DISCLAIMER
THE FONT SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO ANY WARRANTIES OF
MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT
OF COPYRIGHT, PATENT, TRADEMARK, OR OTHER RIGHT. IN NO EVENT SHALL THE
COPYRIGHT HOLDER BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
INCLUDING ANY GENERAL, SPECIAL, INDIRECT, INCIDENTAL, OR CONSEQUENTIAL
DAMAGES, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
FROM, OUT OF THE USE OR INABILITY TO USE THE FONT SOFTWARE OR FROM
OTHER DEALINGS IN THE FONT SOFTWARE.
