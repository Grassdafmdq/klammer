# Bündel in vendor/ neu bauen

In einem leeren Ordner: `npm i three@0.188 meshoptimizer esbuild @codemirror/...` und dann

    npx esbuild tools/studio3d.entry.js --bundle --minify --format=esm --legal-comments=none --outfile=vendor/studio3d.js

(`NODE_PATH` auf den node_modules-Ordner setzen). Genauso `three.entry.js` → `three.js` und `codemirror.entry.js` → `codemirror.js`.
Danach die Nummer in den Importen (`?v=`) und in `sw.js` hochzählen.
