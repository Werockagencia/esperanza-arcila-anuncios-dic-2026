// Revela las fotos de las figuras (catalogo-navidad-2026/img/hq, 1350 × 1800, 3:4) para los anuncios.
// Balance de blancos con el fondo gris de estudio (solo el color), más luz con una curva suave que no quema los cremas
// (se aplica a la luminancia y conserva el color de cada pintura) y un poco más de color.
// Uso: node revelar.js   (usa sharp de ../../esperanza-arcila-contenidos-dic-ene/node_modules)
const path = require('path'), fs = require('fs');
const sharp = require(path.join(__dirname, '../../esperanza-arcila-contenidos-dic-ene/node_modules/sharp'));
const SRC = path.join(__dirname, '../../catalogo-navidad-2026/img/hq');
const OUT = path.join(__dirname, 'assets/fotos');
const FOTOS = {
  'arbol-a': 'arbol-de-navidad-pintado-a-mano-en-madera-a', 'arbol-b': 'arbol-de-navidad-pintado-a-mano-en-madera-b',
  'luna-a': 'media-luna-navidena-pintada-a-mano-en-madera-a', 'luna-b': 'media-luna-navidena-pintada-a-mano-en-madera-b',
  'perro-a': 'perro-sentado-pintado-a-mano-a', 'perro-b': 'perro-sentado-pintado-a-mano-b',
  'galgo-a': 'galgo-decorativo-pintado-a-mano-en-madera-a', 'galgo-c': 'galgo-decorativo-pintado-a-mano-en-madera-c',
  'elefante-a': 'elefante-pintado-a-mano-en-madera-a', 'elefante-b': 'elefante-pintado-a-mano-en-madera-b',
  'multicolor-a': 'elefante-multicolor-pintado-a-mano-en-madera-a', 'multicolor-c': 'elefante-multicolor-pintado-a-mano-en-madera-c',
};
const LIFT = 1.12, KNEE = 200, ROOM = 52; // luz y rodilla de la curva de altas luces
const curva = L => { const v = L * LIFT; return v <= KNEE ? v : KNEE + ROOM * (1 - Math.exp(-(v - KNEE) / ROOM)); };
(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  for (const [k, f] of Object.entries(FOTOS)) {
    const src = path.join(SRC, f + '.jpg');
    // fondo: franja superior (pared de estudio, sin producto)
    const { data } = await sharp(src).extract({ left: 60, top: 40, width: 1230, height: 220 }).resize(1, 1, { kernel: 'cubic' }).raw().toBuffer({ resolveWithObject: true });
    const m = (data[0] + data[1] + data[2]) / 3, g = [0, 1, 2].map(i => m / data[i]); // balance de blancos puro
    const img = await sharp(src).raw().toBuffer({ resolveWithObject: true });
    const px = img.data, ch = img.info.channels;
    for (let i = 0; i < px.length; i += ch) {
      const r = px[i] * g[0], gg = px[i + 1] * g[1], b = px[i + 2] * g[2];
      const L = Math.max(1, 0.299 * r + 0.587 * gg + 0.114 * b), f = curva(L) / L;
      px[i] = Math.min(255, r * f); px[i + 1] = Math.min(255, gg * f); px[i + 2] = Math.min(255, b * f);
    }
    await sharp(px, { raw: img.info })
      .modulate({ saturation: 1.1 })
      .resize(1200, 1600)
      .jpeg({ quality: 88, mozjpeg: true })
      .toFile(path.join(OUT, k + '.jpg'));
    console.log(k, 'fondo', [...data].join(','), 'balance', g.map(x => x.toFixed(3)).join(','));
  }
})();
