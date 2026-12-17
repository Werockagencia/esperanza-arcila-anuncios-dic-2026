// Composición de cada concepto en 4:5, 1:1 y 9:16. Todo en px a 1080 de ancho.
// Tres plantillas: solo (una lámina), par (dos láminas) y combo (dos láminas con precio tachado).
// Perros y elefantes usan exactamente la misma plantilla y el mismo tema: en la prueba solo cambia el animal.
const { money, P, COMBO, ENTREGA, ZONA, T } = require('./datos');

const px = v => (typeof v === 'number' ? v + 'px' : v);
const css = o => Object.entries(o).map(([k, v]) => `${k}:${px(v)}`).join(';');
const el = (cls, html, o) => `<div class="${cls}" style="${css(o)}">${html}</div>`;
const mid = (cls, html, top, o = {}) => el(cls + ' c', html, { left: 60, width: 960, top, ...o });

const WA = `<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3C8.8 3 3 8.6 3 15.6c0 2.5.7 4.8 2 6.8L3.3 29l6.8-1.7c1.8 1 3.8 1.5 5.9 1.5 7.2 0 13-5.6 13-12.6S23.2 3 16 3zm0 23.2c-1.9 0-3.7-.5-5.3-1.4l-.4-.2-4 1 1-3.8-.3-.4c-1.1-1.7-1.7-3.6-1.7-5.7C5.3 9.9 10.1 5.3 16 5.3s10.7 4.6 10.7 10.3S21.9 26.2 16 26.2z"/><path fill="currentColor" d="M21.6 18.6c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.5-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.6c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.6l-1-2.3c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.7s1.2 3.2 1.4 3.4c.2.2 2.4 3.6 5.8 5 .8.3 1.4.5 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.8-.7 2.1-1.4.3-.7.3-1.3.2-1.4-.1-.1-.3-.2-.6-.3z"/></svg>`;
const STAR = `<svg viewBox="-1 -1 2 2"><path d="M0-1C.1-.1.1-.1 1 0 .1.1.1.1 0 1-.1.1-.1.1-1 0-.1-.1-.1-.1 0-1z" fill="currentColor"/></svg>`;
const spark = (cx, cy, s, op = 1) => el('spark', STAR, { left: cx - s / 2, top: cy - s / 2, width: s, height: s, opacity: op });

const FOTO_ALT = {
  'arbol-a': 'Árbol de Navidad pintado a mano en madera, de frente', 'arbol-b': 'Árbol de Navidad pintado a mano en madera, de lado',
  'luna-a': 'Media Luna Navideña pintada a mano en madera', 'perro-a': 'Perro Sentado pintado a mano en madera',
  'galgo-a': 'Galgo pintado a mano en madera', 'elefante-a': 'Elefante pintado a mano en madera',
  'multicolor-a': 'Elefante Multicolor pintado a mano en madera', 'libreta-arbol': 'Libreta Árbol de Navidad, portada completa',
};
// lámina 3:4 completa con aro dorado y destello arriba (el destello queda fuera de la foto)
function lamina(foto, x, y, w) {
  const h = Math.round(w * 4 / 3), g = 20;
  return el('halo', '', { left: x - g, top: y - g, width: w + 2 * g, height: h + 2 * g }) +
    spark(x + w / 2, y - g, 44) +
    `<div class="card${foto.startsWith('libreta') ? ' blanca' : ''}" data-qa="card" style="${css({ left: x, top: y, width: w, height: h })}"><img src="../assets/fotos/${foto}.jpg" alt="${FOTO_ALT[foto] || foto}"></div>`;
}
const brand = (top, t) => el('brand', `<img src="../../assets/brand/${t.dark ? 'logo-mark-light' : 'logo-mark'}.png" alt="">Esperanza Arcila`, { left: 0, width: 1080, top });
const pill = (o) => el('pill', WA + 'Escríbeme', o);
const pillMid = top => el('pill', WA + 'Escríbeme', { left: '50%', top, transform: 'translateX(-50%)' });
const titular = (h, top, size, inline = false) => mid('h', inline ? `${h[0]} <em style="display:inline">${h[1]}</em>` : `${h[0]}<em>${h[1]}</em>`, top, { 'font-size': size });
const nombreDe = k => P[k].corto || P[k].n;
const fondo = (t, story) => el('grain', '', {}) + el('frame', '', {}) +
  spark(story ? 150 : 104, story ? 170 : 100, 30, .7) + spark(story ? 930 : 976, story ? 150 : 100, 24, .55);

/* ---------- solo ---------- */
function solo(c, f, t) {
  const k = c.piezas[0], pr = money(P[k].p);
  if (f === 'f45') return fondo(t) + brand(60, t) + mid('kick', ZONA, 144) + titular(c.h, 190, 86) +
    lamina(c.fotos[0], 312, 430, 456) +
    mid('del', ENTREGA, 1086) +
    el('nm', P[k].n, { left: 96, top: 1166 }) + el('price', pr, { left: 92, top: 1214 }) +
    pill({ right: 96, top: 1182 });
  if (f === 'f11') return fondo(t) + brand(56, t) +
    lamina(c.fotos[0], 96, 166, 408) +
    el('h', `${c.h[0]}<em>${c.h[1]}</em>`, { left: 556, width: 444, top: 186, 'font-size': 64 }) +
    el('nm', P[k].n, { left: 556, top: 462 }) + el('price', pr, { left: 552, top: 512 }) +
    el('del', P[k].med + (P[k].fem ? '<br>Pintada a mano' : '<br>Pintado a mano'), { left: 556, top: 616, opacity: .8 }) +
    el('del', 'Pinto a pedido<br>Entrega el 23 y 24<br>Cupos limitados', { left: 96, top: 812 }) +
    pill({ right: 96, top: 848 });
  return fondo(t, true) + brand(280, t) + mid('kick', ZONA, 362) + titular(c.h, 408, 94) +
    lamina(c.fotos[0], 280, 672, 520) +
    mid('del', ENTREGA, 1424) +
    el('nm', P[k].n, { left: 96, top: 1500 }) + el('price', pr, { left: 92, top: 1548 }) +
    pill({ right: 96, top: 1514 });
}

/* ---------- par y combo ---------- */
function bajo(c, i, x, w, y1, y2) {
  const k = c.piezas[i];
  const l1 = c.rotulos ? c.rotulos[i] : nombreDe(k);
  return el('nm c', l1, { left: x - 30, width: w + 60, top: y1 }) +
    (c.precioUnico ? '' : el('pr c', money(P[k].p), { left: x - 30, width: w + 60, top: y2 }));
}
function par(c, f, t) {
  const combo = c.tipo === 'combo', uno = c.precioUnico;
  const pr = money(P[c.piezas[0]].p);
  if (f === 'f45') {
    const w = 384, y = 434, xs = [120, 576], yb = y + 512 + 44;
    let s = fondo(t) + brand(60, t) + mid('kick', ZONA, 144) + titular(c.h, 190, 86) +
      xs.map((x, i) => lamina(c.fotos[i], x, y, w) + bajo(c, i, x, w, yb, yb + 48)).join('');
    if (combo) s += mid('nota', c.nota, 1100) +
      el('strike', 'Por separado <s>' + money(COMBO.suma) + '</s>', { left: 96, top: 1170 }) + el('price', money(COMBO.precio), { left: 92, top: 1218 }) + pill({ right: 96, top: 1184 });
    else if (uno) s += mid('del', ENTREGA, 1064) + el('price', pr, { left: 92, top: 1184 }) + pill({ right: 96, top: 1166 });
    else s += mid('del', ENTREGA, 1120) + pillMid(1190);
    return s;
  }
  if (f === 'f11') {
    const w = 312, y = 250, xs = [196, 572], yb = y + 416 + 38;
    let s = fondo(t) + brand(52, t) + titular(c.h, 132, 66, true) +
      xs.map((x, i) => lamina(c.fotos[i], x, y, w) + bajo(c, i, x, w, yb, yb + 46)).join('');
    if (combo) s += mid('nota', c.nota, 812) +
      el('strike', 'Por separado <s>' + money(COMBO.suma) + '</s>', { left: 96, top: 878 }) + el('price', money(COMBO.precio), { left: 92, top: 924 }) + pill({ right: 96, top: 890 });
    else if (uno) s += mid('del', ENTREGA, 770) + el('price', pr, { left: 92, top: 880 }) + pill({ right: 96, top: 862 });
    else s += el('del', 'Pinto a pedido<br>Entrega el 23 y 24<br>Cupos limitados', { left: 96, top: 836 }) + pill({ right: 96, top: 872 });
    return s;
  }
  const w = 400, y = 700, xs = [110, 570], yb = y + 533 + 44;
  let s = fondo(t, true) + brand(280, t) + mid('kick', ZONA, 362) + titular(c.h, 412, 94) +
    xs.map((x, i) => lamina(c.fotos[i], x, y, w) + bajo(c, i, x, w, yb, yb + 48)).join('');
  if (combo) s += mid('nota', c.nota, 1404) +
    el('strike', 'Por separado <s>' + money(COMBO.suma) + '</s>', { left: 96, top: 1488 }) + el('price', money(COMBO.precio), { left: 92, top: 1536 }) + pill({ right: 96, top: 1502 });
  else if (uno) s += mid('del', ENTREGA, 1362) + el('price', pr, { left: 92, top: 1490 }) + pill({ right: 96, top: 1472 });
  else s += mid('del', ENTREGA, 1430) + pillMid(1512);
  return s;
}

function pieza(c, f) {
  const t = T[c.tema];
  const vars = { '--fg': t.fg, '--acc': t.acc, '--it': t.it || t.acc, '--price': t.price, '--pill': t.pill, '--pillFg': t.pillFg };
  const html = c.tipo === 'solo' ? solo(c, f, t) : par(c, f, t);
  return { bg: t.bg, vars, html };
}
module.exports = { pieza, css };
