// Composición de cada anuncio por formato. Todo en px de un lienzo de 1080 de ancho.
// Reglas: fotos como lámina 3:4 completa (card), texto nunca sobre una foto, ninguna letra menor de 36 px,
// texto a 64 px o más de los bordes, en 9:16 nada entre y 0..250 ni y 1670..1920.
const { LIBRETAS, ORDEN, money } = require('./datos');

const css = o => Object.entries(o).filter(([, v]) => v !== undefined && v !== null)
  .map(([k, v]) => `${k}:${typeof v === 'number' && !['z-index', 'opacity', 'line-height', 'font-weight'].includes(k) ? v + 'px' : v}`).join(';');
const el = (cls, html, o = {}) => `<div class="${cls}" style="${css(o)}">${html}</div>`;
const card = (img, x, y, w, alt, kind = '') =>
  `<div class="card ${kind}" data-qa="card" style="${css({ left: x, top: y, width: w, height: Math.round(w * 4 / 3) })}"><img src="../assets/fotos/${img}" alt="${alt}"></div>`;
// sobre fondos oscuros va la versión clara del isotipo (letras EA en crema, como logo-full-light.png)
const brand = (x, y, color) => `<div class="brand" style="${css({ left: x, top: y, color })}"><img src="../assets/brand/logo-mark${color === '#FBF6EE' ? '-light' : ''}.png" alt="">Esperanza Arcila</div>`;

const WA = `<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3C8.8 3 3 8.6 3 15.6c0 2.5.7 4.8 2 6.8L3.3 29l6.8-1.7c1.8 1 3.8 1.5 5.9 1.5 7.2 0 13-5.6 13-12.6S23.2 3 16 3zm0 23.2c-1.9 0-3.7-.5-5.3-1.4l-.4-.2-4 1 1-3.8-.3-.4c-1.1-1.7-1.7-3.6-1.7-5.7C5.3 9.9 10.1 5.3 16 5.3s10.7 4.6 10.7 10.3S21.9 26.2 16 26.2z"/><path fill="currentColor" d="M21.6 18.6c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.5-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.6c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.6l-1-2.3c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.7s1.2 3.2 1.4 3.4c.2.2 2.4 3.6 5.8 5 .8.3 1.4.5 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.8-.7 2.1-1.4.3-.7.3-1.3.2-1.4-.1-.1-.3-.2-.6-.3z"/></svg>`;
const pill = (bg, fg, txt = 'Escríbeme') => `<span class="pill" style="${css({ background: bg, color: fg })}">${WA}${txt}</span>`;

// banda final: en 9:16 ocupa hasta el borde pero su contenido vive entre y0 y 1670
const band = (fmt, o) => {
  const pos = fmt === 'f916' ? { top: o.top || 1480, 'padding-bottom': 250 } : { height: o.h || (fmt === 'f45' ? 200 : 160) };
  return `<div class="band" style="${css({ ...pos, background: o.bg, color: o.fg })}"><div class="bt">${o.b1 ? `<div class="b1">${o.b1}</div>` : ''}${o.b2 ? `<div class="b2">${o.b2}</div>` : ''}</div>${pill(o.pbg, o.pfg, o.ptxt)}</div>`;
};

// lenguaje gráfico del isotipo
const COMMA = 'M14 96C60 30 190 4 286 34c10 4 6 22-6 20C196 40 92 62 36 112c-12 10-30-2-22-16z';
const comma = (x, y, w, rot, color, op = 1, flip = false) =>
  `<div class="deco" style="${css({ left: x, top: y, width: w, height: Math.round(w * .4), transform: `rotate(${rot}deg)${flip ? ' scaleX(-1)' : ''}`, opacity: op })}"><svg viewBox="0 0 300 120"><path d="${COMMA}" fill="${color}"/></svg></div>`;
const spark = (x, y, s, color, op = 1) =>
  `<div class="deco" style="${css({ left: x, top: y, width: s, height: s, opacity: op })}"><svg viewBox="-1 -1 2 2"><path d="M0-1C.12-.12.12-.12 1 0 .12.12.12.12 0 1-.12.12-.12.12-1 0-.12-.12-.12-.12 0-1z" fill="${color}"/></svg></div>`;
const dot = (x, y, d, color, op = 1) => `<div class="deco" style="${css({ left: x, top: y, width: d, height: d, 'border-radius': '50%', background: color, opacity: op })}"></div>`;

const C = { cream: '#FBF6EE', paper: '#F4EBDD', ink: '#2B1D17', ink2: '#4A3A31', muted: '#76655A', purple: '#7A3E9A', wine: '#5C1F2E', teal: '#1FA898', tealD: '#0E7C70', pink: '#E8418A', orange: '#F06A1E', yellow: '#F2B11B', blue: '#3E7CC0', gold: '#FFD36B' };

/* ========== A · 4 libretas, $45.000 ========== */
function A(fmt) {
  const L = ORDEN.map(k => LIBRETAS[k]);
  const row = (y, w, gap, stag) => L.map((l, i) => {
    const x = 64 + i * (w + gap), yy = y + (i % 2 ? stag : 0);
    return card(l.foto, x, yy, w, 'Libreta ' + l.n + ', portada completa') +
      el('name', l.n, { left: x, top: yy + Math.round(w * 4 / 3) + 22, width: w, color: C.ink });
  }).join('');
  const P = {
    f45: { top: 56, h: [150, 132], pr: [300, 252], cu: [780, 512], cards: [600, 226, 16, 36], det: 1054, band: {} },
    f11: { top: 52, h: [126, 112], pr: [254, 212], cu: [800, 412], cards: [500, 226, 16, 0], det: null, band: { h: 160 } },
    f916: { top: 280, h: [390, 140], pr: [548, 258], cu: [760, 772], cards: [900, 226, 16, 50], det: 1412, band: { top: 1490 } },
  }[fmt];
  const deco = fmt === 'f916'
    ? comma(560, 40, 560, 195, C.yellow, .95) + spark(150, 150, 60, C.pink) + dot(250, 205, 24, C.orange)
    : spark(990, fmt === 'f45' ? 450 : 300, 54, C.pink) + dot(1000, fmt === 'f45' ? 560 : 380, 20, C.orange);
  return {
    bg: C.cream,
    html: deco +
      brand(64, P.top, C.ink) +
      el('note', 'Páginas de Ensueño', { right: 64, top: P.top + 6, 'font-size': 56, color: C.purple }) +
      el('h', '4 libretas,', { left: 64, top: P.h[0], 'font-size': P.h[1], color: C.ink }) +
      el('price', '$45.000', { left: 60, top: P.pr[0], 'font-size': P.pr[1], color: C.purple }) +
      el('note', 'cada una', { left: P.cu[0], top: P.cu[1], 'font-size': fmt === 'f916' ? 76 : 66, color: C.pink, transform: 'rotate(-6deg)' }) +
      row(...P.cards) +
      (P.det ? el('txt', '80 hojas · 19 × 14 cm · portada plastificada', { left: 64, top: P.det, color: C.ink2 }) : '') +
      band(fmt, { ...P.band, bg: C.purple, fg: C.cream, b1: 'Solo 22 libretas', b2: 'Llegan el 23 de diciembre', pbg: C.cream, pfg: C.purple }),
  };
}

/* ========== B · una pieza por diseño ========== */
function B(fmt, k) {
  const l = LIBRETAS[k];
  const dark = l.fg === C.cream;
  const sz = { arbol: 82, colibri: 86, delfin: 86, dinosaurio: 74 }[k];
  const two = k === 'arbol'; // nombre en dos líneas en 4:5 y 1:1
  const bandO = { bg: C.cream, fg: C.ink, b1: 'Solo 22 libretas', b2: 'Llegan el 23 de diciembre', pbg: dark ? l.field : C.ink, pfg: C.cream };
  const frase = (x, y, w, s) => el('h', l.frase, { left: x, top: y, width: w, 'font-size': s, color: l.fg, 'font-style': 'italic', 'font-weight': 400, 'line-height': 1.12, opacity: .92 });
  const list = (x, y, w, items) => `<div class="list" style="${css({ left: x, top: y, width: w, color: l.fg, '--dot': l.acc })}">${items.map(t => `<div><i></i><span>${t}</span></div>`).join('')}</div>`;
  const priceC = dark ? l.acc : C.ink;
  if (fmt === 'f45') return {
    bg: l.field,
    html: spark(975, 905, 52, l.deco[2]) +
      brand(64, 56, l.fg) +
      card(l.foto, 500, 150, 516, 'Libreta ' + l.n + ', portada completa') +
      el('note', 'libreta', { left: 64, top: 170, 'font-size': 66, color: l.acc }) +
      el('h', l.n, { left: 64, top: 236, width: 410, 'font-size': sz, color: l.fg }) +
      frase(64, two ? 426 : 346, 400, 46) +
      list(64, two ? 620 : 540, 400, ['80 hojas', '19 × 14 cm', 'Portada plastificada']) +
      el('price', '$45.000', { left: 60, top: 884, 'font-size': 248, color: priceC }) +
      band(fmt, bandO),
  };
  if (fmt === 'f11') return {
    bg: l.field,
    html: comma(820, 756, 320, 200, l.deco[0], .95) + spark(985, 120, 46, l.deco[2]) +
      brand(64, 52, l.fg) +
      card(l.foto, 64, 140, 420, 'Libreta ' + l.n + ', portada completa') +
      el('note', 'libreta', { left: 532, top: 150, 'font-size': 62, color: l.acc }) +
      el('h', l.n, { left: 532, top: 212, width: 484, 'font-size': sz, color: l.fg }) +
      frase(532, two ? 400 : 318, 470, 44) +
      list(532, two ? 578 : 500, 470, ['80 hojas', '19 × 14 cm']) +
      el('price', '$45.000', { left: 60, top: 728, 'font-size': 204, color: priceC }) +
      band(fmt, { ...bandO, h: 170 }),
  };
  return {
    bg: l.field,
    html: comma(560, 40, 560, 195, l.deco[0], .95) + spark(170, 150, 60, l.deco[2]) + dot(270, 200, 24, l.deco[1]) +
      brand(64, 280, l.fg) +
      el('note', 'libreta', { left: 64, top: 378, 'font-size': 72, color: l.acc }) +
      el('h', l.n, { left: 64, top: 446, width: 960, 'font-size': 104, color: l.fg }) +
      card(l.foto, 64, 600, 480, 'Libreta ' + l.n + ', portada completa') +
      frase(590, 610, 426, 50) +
      list(590, 1055, 426, ['80 hojas', '19 × 14 cm', 'Portada plastificada']) +
      el('price', '$45.000', { left: 60, top: 1278, 'font-size': 236, color: priceC }) +
      band(fmt, { ...bandO, top: 1500 }),
  };
}

/* ========== C · Solo 22 ========== */
function Cc(fmt) {
  const L = ORDEN.map(k => LIBRETAS[k]);
  const list = (x, y, w, items) => `<div class="list" style="${css({ left: x, top: y, width: w, color: C.cream })}">${items.map((t, i) => `<div><i style="background:${[C.teal, C.pink, C.yellow][i]}"></i><span>${t}</span></div>`).join('')}</div>`;
  const items = ['<b>Llegan el 23 de diciembre</b>', 'A domicilio el 23 y 24: Cajicá, Chía y Bogotá', 'Resto del país: primera semana de enero'];
  const bandO = { bg: C.cream, fg: C.ink, b1: '$45.000 cada una', b2: 'Hasta agotar existencias', pbg: C.tealD, pfg: C.cream };
  if (fmt === 'f45') return {
    bg: C.ink,
    html: comma(800, 26, 380, 160, C.purple, .95) + spark(548, 170, 54, C.pink) +
      brand(64, 56, C.cream) +
      el('h', 'Solo', { left: 64, top: 156, 'font-size': 118, color: C.cream }) +
      el('price', '22', { left: 60, top: 286, 'font-size': 470, color: C.gold }) +
      L.map((l, i) => card(l.foto, 620 + (i % 2) * 206, 150 + Math.floor(i / 2) * 270, 190, 'Libreta ' + l.n)).join('') +
      el('note', 'libretas, hasta agotar existencias', { left: 64, top: 692, 'font-size': 58, color: C.gold }) +
      list(64, 830, 952, items) +
      band(fmt, bandO),
  };
  if (fmt === 'f11') return {
    bg: C.ink,
    html: comma(850, 10, 320, 160, C.purple, .95) + spark(548, 140, 48, C.pink) +
      brand(64, 52, C.cream) +
      el('h', 'Solo', { left: 64, top: 136, 'font-size': 100, color: C.cream }) +
      el('price', '22', { left: 60, top: 250, 'font-size': 380, color: C.gold }) +
      L.map((l, i) => card(l.foto, 640 + (i % 2) * 196, 130 + Math.floor(i / 2) * 250, 180, 'Libreta ' + l.n)).join('') +
      list(64, 650, 952, items) +
      band(fmt, { ...bandO, h: 170 }),
  };
  return {
    bg: C.ink,
    html: comma(560, 40, 560, 195, C.purple, .95) + spark(985, 890, 56, C.pink) + dot(150, 170, 24, C.teal) +
      brand(64, 280, C.cream) +
      el('h', 'Solo', { left: 64, top: 380, 'font-size': 150, color: C.cream }) +
      el('price', '22', { left: 60, top: 540, 'font-size': 540, color: C.gold }) +
      el('note', 'libretas,<br>hasta agotar<br>existencias', { left: 730, top: 650, 'font-size': 60, color: C.gold, 'line-height': 1.05 }) +
      L.map((l, i) => card(l.foto, 64 + i * 242, 980, 226, 'Libreta ' + l.n)).join('') +
      list(64, 1324, 952, items) +
      band(fmt, { ...bandO, top: 1530 }),
  };
}

/* ========== D · Juntas, menos ========== */
function D(fmt) {
  const L = ORDEN.map(k => LIBRETAS[k]);
  const bandO = { bg: C.tealD, fg: C.cream, b1: 'Desde $155.000', b2: 'Libreta y figura, 10 % menos', pbg: C.cream, pfg: C.tealD };
  const head = (y, s, noteTop) =>
    el('note', 'libreta y figura hermana', { right: 64, top: noteTop, 'font-size': 56, color: C.tealD }) +
    el('h', `Juntas, <span style="color:${C.tealD}">menos.</span>`, { left: 64, top: y, 'font-size': s, color: C.ink, 'white-space': 'nowrap' });
  if (fmt === 'f45' || fmt === 'f11') {
    const f = fmt === 'f45';
    const w = f ? 226 : 200, off = f ? 0 : 13, y1 = f ? 372 : 254, gapY = 14, hh = Math.round(w * 4 / 3);
    return {
      bg: C.cream,
      html: spark(990, f ? 190 : 160, f ? 50 : 44, C.pink) + dot(f ? 960 : 950, f ? 260 : 222, 18, C.yellow) +
        brand(64, f ? 56 : 52, C.ink) + head(f ? 196 : 140, f ? 128 : 104, f ? 64 : 60) +
        L.map((l, i) => {
          const x = 64 + i * 242 + off;
          return card(l.foto, x, y1, w, 'Libreta ' + l.n) + card(l.fig, x, y1 + hh + gapY, w, l.figN + ', pintado a mano', 'fig') +
            (f ? el('name', l.combo, { left: x, top: y1 + 2 * hh + gapY + 18, width: w + 14, color: C.ink }) : '') +
            el('strike', money(l.suma), { left: x, top: y1 + 2 * hh + gapY + (f ? 66 : 16), color: C.muted }) +
            el('cprice', money(l.cprice), { left: x, top: y1 + 2 * hh + gapY + (f ? 112 : 60), 'font-size': f ? 46 : 44, color: C.tealD });
        }).join('') +
        band(fmt, { ...bandO, h: f ? 180 : 160 }),
    };
  }
  const cw = 214, ch = Math.round(cw * 4 / 3);
  return {
    bg: C.cream,
    html: comma(560, 40, 560, 195, C.yellow, .95) + spark(170, 150, 60, C.pink) + dot(270, 200, 22, C.teal) +
      brand(64, 280, C.ink) + head(430, 134, 288) +
      el('txt', 'Llévalas juntas y paga el <b>10 % menos</b>.', { left: 64, top: 586, color: C.ink2 }) +
      L.map((l, i) => {
        const x = 64 + (i % 2) * 496, y = 680 + Math.floor(i / 2) * 420;
        return card(l.foto, x, y, cw, 'Libreta ' + l.n) +
          card(l.fig, x + cw + 24, y, cw, l.figN + ', pintado a mano', 'fig') +
          el('name', l.combo, { left: x, top: y + ch + 16, color: C.ink }) +
          el('strike', money(l.suma), { left: x, top: y + ch + 66, color: C.muted }) +
          el('cprice', money(l.cprice), { left: x + 196, top: y + ch + 58, 'font-size': 52, color: C.tealD });
      }).join('') +
      band(fmt, { ...bandO, top: 1530 }),
  };
}

/* ========== E · Un año por escribir ========== */
function E(fmt) {
  const bandO = { bg: C.purple, fg: C.cream, b1: 'En enero, a todo el país', b2: '23 y 24 de dic. en la Sabana', pbg: C.cream, pfg: C.purple };
  const espe = (x, y, w) => card('esperanza-pintando.webp', x, y, w, 'Esperanza Arcila pintando figuras de madera en su mesa de trabajo', 'ph');
  const inte = (x, y, w) => card('colibri-interior.jpg', x, y, w, 'Libreta Colibrí abierta: 80 hojas rayadas');
  if (fmt === 'f45') return {
    bg: C.paper,
    html: spark(990, 160, 50, C.yellow) + dot(1000, 250, 20, C.pink) +
      brand(64, 56, C.ink) +
      el('note', 'regalo de Año Nuevo', { left: 64, top: 150, 'font-size': 62, color: C.purple }) +
      el('h', 'Un año por escribir.', { left: 64, top: 216, width: 952, 'font-size': 116, color: C.ink, 'white-space': 'nowrap' }) +
      inte(64, 380, 420) + espe(532, 380, 420) +
      el('price', '$45.000', { left: 60, top: 984, 'font-size': 160, color: C.purple }) +
      el('txt', 'Tu libreta para 2027, con mis pinturas.', { left: 664, top: 986, width: 352, color: C.ink2 }) +
      band(fmt, { ...bandO, h: 170 }),
  };
  if (fmt === 'f11') return {
    bg: C.paper,
    html: comma(760, 560, 320, 200, C.pink, .95) + spark(990, 140, 46, C.yellow) +
      brand(64, 52, C.ink) +
      el('note', 'regalo de Año Nuevo', { right: 64, top: 58, 'font-size': 56, color: C.purple }) +
      el('h', 'Un año por escribir.', { left: 64, top: 140, width: 960, 'font-size': 92, color: C.ink, 'white-space': 'nowrap' }) +
      inte(64, 272, 320) + espe(408, 272, 320) +
      el('txt', 'Tu libreta para 2027, con mis pinturas en la portada.', { left: 768, top: 280, width: 250, color: C.ink2 }) +
      el('price', '$45.000', { left: 60, top: 740, 'font-size': 170, color: C.purple }) +
      band(fmt, { ...bandO, h: 170 }),
  };
  return {
    bg: C.paper,
    html: comma(560, 40, 560, 195, C.pink, .95) + spark(170, 150, 60, C.yellow) + dot(270, 200, 22, C.teal) +
      brand(64, 280, C.ink) +
      el('note', 'regalo de Año Nuevo', { left: 64, top: 380, 'font-size': 70, color: C.purple }) +
      el('h', 'Un año por escribir.', { left: 64, top: 456, width: 952, 'font-size': 112, color: C.ink, 'white-space': 'nowrap' }) +
      inte(64, 640, 460) + espe(556, 640, 460) +
      el('price', '$45.000', { left: 60, top: 1300, 'font-size': 170, color: C.purple }) +
      el('txt', 'Tu libreta para 2027, con mis pinturas.', { left: 700, top: 1306, width: 316, color: C.ink2 }) +
      band(fmt, { ...bandO, top: 1530 }),
  };
}

function pieza(concepto, fmt) {
  if (concepto.id === 'a') return A(fmt);
  if (concepto.id.startsWith('b-')) return B(fmt, concepto.lib);
  if (concepto.id === 'c') return Cc(fmt);
  if (concepto.id === 'd') return D(fmt);
  if (concepto.id === 'e') return E(fmt);
  throw new Error('concepto sin composición: ' + concepto.id);
}

module.exports = { pieza };
