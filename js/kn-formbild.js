// Bilder der Formen-Vorlagen, nur für tools/knoten-bilder.mjs
import { FORMVOR, ausVorlage } from './kn-formvorlagen.js';
import { rechneForm } from './kn-rechner.js';
import { vorschau } from './kn-mat.js';
import { Formschau } from './kn-formschau.js';
const BLICK = { gras: [.3, .42], text3d: [-.28, .3], strasse: [-.9, .55], schneeflocke: [-.25, .2], fraktal: [-.6, .3], insel: [-.62, .42], gebirge: [-.62, .5], mauer: [-.5, .35], kette: [-.5, .4], achterbahn: [-.62, .5], zahnrad: [-.4, .35] };
let F; export const alle = () => Object.keys(FORMVOR);
export async function vorlagenbild(k, gr = 192) {
  F ??= new Formschau(vorschau()); const r = await rechneForm(ausVorlage(k, 'x', 'x', 'y'), {}, {}, 'bild'); await F.setze(r, []); F.passe(true); const [gier, neig] = BLICK[k] || [-.62, .34], g = gr * 2, b = F.bild({ w: g, h: g, dunkel: true, boden: 'schatten', grund: '#5b626c', gier, neig, nah: k === 'text3d' ? 1 : .93 }), c = document.createElement('canvas'); c.width = c.height = gr; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(b, 0, b.height - g, g, g, 0, 0, gr, gr); return c.toDataURL('image/webp', .86);
}
