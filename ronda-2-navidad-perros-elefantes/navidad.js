// Navidad v2 · rediseño de N1 a N5 y N6 Papá Noel y N7 trío (pedido de David en el comité, 17 dic, 4:00 p. m.).
// Pieza recortada grande con sombra real (recortes locales de la sesión 360 hechos por la sesión de video, rembg),
// fondo de acuarela de las guardas de las libretas (pintura de Esperanza) + fibra de papel + luz cálida, sello y cinta de urgencia.
// Cada concepto tiene su composición por formato en LAYOUT; los textos y precios salen de datos.js.
const fs = require('fs'), path = require('path');
const { P, money, FECHA_PEDIDOS } = require('./datos');

const REC = path.join(__dirname, 'assets', 'recortes');
const BOX = n => JSON.parse(fs.readFileSync(path.join(REC, n + '.json'), 'utf8'));
const src = n => `../assets/recortes/${n}.webp`;
const tex = n => `../assets/tex/${n}.jpg`;

const px = o => Object.entries(o).filter(([, v]) => v !== undefined && v !== null && v !== false)
  .map(([k, v]) => `${k}:${typeof v === 'number' && !['z-index', 'opacity', 'line-height', 'font-weight', 'flex'].includes(k) ? v + 'px' : v}`).join(';');
const el = (cls, html, o = {}) => `<div class="${cls}" style="${px(o)}">${html}</div>`;

const WA = `<svg viewBox="0 0 32 32" aria-hidden="true"><path fill="currentColor" d="M16 3C8.8 3 3 8.6 3 15.6c0 2.5.7 4.8 2 6.8L3.3 29l6.8-1.7c1.8 1 3.8 1.5 5.9 1.5 7.2 0 13-5.6 13-12.6S23.2 3 16 3zm0 23.2c-1.9 0-3.7-.5-5.3-1.4l-.4-.2-4 1 1-3.8-.3-.4c-1.1-1.7-1.7-3.6-1.7-5.7C5.3 9.9 10.1 5.3 16 5.3s10.7 4.6 10.7 10.3S21.9 26.2 16 26.2z"/><path fill="currentColor" d="M21.6 18.6c-.3-.2-1.8-.9-2.1-1-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.5-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.6c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.6l-1-2.3c-.3-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4-.3.3-1.2 1.1-1.2 2.7s1.2 3.2 1.4 3.4c.2.2 2.4 3.6 5.8 5 .8.3 1.4.5 1.9.7.8.3 1.5.2 2.1.1.6-.1 1.8-.7 2.1-1.4.3-.7.3-1.3.2-1.4-.1-.1-.3-.2-.6-.3z"/></svg>`;
const STAR = `<svg viewBox="-1 -1 2 2"><path d="M0-1C.12-.12.12-.12 1 0 .12.12.12.12 0 1-.12.12-.12.12-1 0-.12-.12-.12-.12 0-1z" fill="currentColor"/></svg>`;
const PEN = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20c2.5 0 4-1 5-3l9-9-3-3-9 9c-2 1-3 2.5-3 5z"/><path d="M14 6l3 3"/></svg>`;
const FIBER = "data:image/svg+xml," + encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='600' height='600'><filter id='a'><feTurbulence type='fractalNoise' baseFrequency='.012 .22' numOctaves='3' seed='4'/><feColorMatrix values='0 0 0 0 .36 0 0 0 0 .27 0 0 0 0 .17 0 0 0 -1.6 1.05'/></filter><filter id='b'><feTurbulence type='fractalNoise' baseFrequency='.7' numOctaves='2' seed='9'/><feColorMatrix values='0 0 0 0 .3 0 0 0 0 .22 0 0 0 0 .14 0 0 0 -2.2 1.25'/></filter><rect width='600' height='600' filter='url(%23a)' opacity='.55'/><rect width='600' height='600' filter='url(%23b)' opacity='.5'/></svg>`);

// Mundos: vino, verde noche y azul de diciembre. Acuarela real de las guardas de las libretas (arbol, verde, mar).
const MUNDO = {
  vino: { field: '#5C1F2E', tex: 'arbol', fg: '#FBF6EE', acc: '#FFD36B', price: '#FFD36B', sello: '#FFD36B', selloFg: '#2B1D17', cinta: '#FBF6EE', cintaFg: '#5C1F2E', pill: '#FBF6EE', pillFg: '#2B1D17' },
  verde: { field: '#123F37', tex: 'verde', fg: '#FBF6EE', acc: '#FFD36B', price: '#FFD36B', sello: '#E8418A', selloFg: '#FBF6EE', cinta: '#FFD36B', cintaFg: '#2B1D17', pill: '#FBF6EE', pillFg: '#123F37' },
  azul: { field: '#1C3A5E', tex: 'mar', fg: '#FBF6EE', acc: '#FFD36B', price: '#FFD36B', sello: '#FFD36B', selloFg: '#1C3A5E', cinta: '#FBF6EE', cintaFg: '#1C3A5E', pill: '#FFD36B', pillFg: '#1C3A5E' },
};
const shade = (hex, f) => { const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255;
  const t = f < 0 ? 0 : 255, p = Math.abs(f); r = Math.round((t - r) * p + r); g = Math.round((t - g) * p + g); b = Math.round((t - b) * p + b); return `rgb(${r},${g},${b})`; };

// bokeh suave y estrellas doradas: pocas, fuera de los textos, determinísticas (misma semilla, mismo resultado)
function rnd(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
function brillo(W, H, seed, zonas) {
  const r = rnd(seed); let out = '';
  for (const [x0, y0, x1, y1, n] of zonas) for (let i = 0; i < n; i++) {
    const d = 22 + r() * 70, x = x0 + r() * (x1 - x0), y = y0 + r() * (y1 - y0), a = .18 + r() * .22;
    out += `<div class="bk" style="${px({ left: Math.round(x - d / 2), top: Math.round(y - d / 2), width: Math.round(d), height: Math.round(d), background: `radial-gradient(closest-side,rgba(255,206,120,${a.toFixed(2)}),rgba(255,206,120,${(a * .8).toFixed(2)}) 70%,rgba(255,206,120,0))`, '--b': (1.2 + r() * 2.4).toFixed(1) + 'px' })}"></div>`;
  }
  return out;
}
const estrella = (x, y, s, op = .9) => `<div class="st" style="${px({ left: x, top: y, width: s, height: s, opacity: op })}">${STAR}</div>`;

function fondo(m, W, H, spot) {
  const M = MUNDO[m];
  return `<div class="L" style="background:radial-gradient(90% 60% at ${spot[0] / W * 100}% ${spot[1] / H * 100}%,${shade(M.field, .16)} 0%,${M.field} 58%,${shade(M.field, -.3)} 100%)"></div>
  <div class="L wash" style="background-image:url('${tex(M.tex + '-g')}');mix-blend-mode:soft-light;opacity:1"></div>
  <div class="L wash" style="background-image:url('${tex(M.tex)}');mix-blend-mode:overlay;opacity:.16"></div>
  <div class="L" style="background:url(&quot;${FIBER}&quot;) 0 0/600px 600px;mix-blend-mode:overlay;opacity:.5"></div>
  <div class="L" style="background:radial-gradient(${spot[2] / 2}px ${spot[2] / 2}px at ${spot[0]}px ${spot[1]}px,rgba(255,226,170,.3),transparent)"></div>
  <div class="L vig"></div>`;
}

// ---------- piezas ----------
const brand = (x, y) => `<div class="brand" style="${px({ left: x, top: y, color: 'var(--fg)' })}"><img src="../../assets/brand/logo-mark.png" alt="">Esperanza Arcila</div>`;
const note = (t, x, y, s, color = 'var(--acc)', rot = 0) => el('note', t, { left: x, top: y, 'font-size': s, color, transform: rot ? `rotate(${rot}deg)` : undefined });
const hook = (h, x, y, w, s, align = 'left') => el('hk', h, { left: x, top: y, width: w, 'font-size': s, color: 'var(--fg)', 'text-align': align });

/* recorte: la caja de la pieza cae con su base centrada en cx y su borde de abajo en bottom, con alto h */
function fig(n, cx, bottom, h, rot = 0, z) {
  const b = BOX(n), s = h / (b.by1 - b.by0), w = (b.bx1 - b.bx0) * s, x = cx - w / 2, y = bottom - h;
  return `<div class="glow" style="${px({ left: cx - w * .9, top: y - h * .05, width: w * 1.8, height: h * 1.05 })}"></div>
  <div class="pz" style="${px({ left: Math.round(x), top: Math.round(y), width: Math.round(w), height: Math.round(h), transform: rot ? `rotate(${rot}deg)` : undefined, 'transform-origin': '50% 96%', 'z-index': z })}">
    <div class="contact" style="${px({ left: -w * .1, top: h - h * .04, width: w * 1.2, height: h * .085 })}"></div>
    <img src="${src(n)}" alt="" style="${px({ left: -b.bx0 * s, top: -b.by0 * s, width: b.CW * s, height: b.CH * s })}"></div>`;
}
const figW = (n, h) => { const b = BOX(n); return (b.bx1 - b.bx0) * h / (b.by1 - b.by0); };

/* lupa: círculo de diámetro d centrado en (cx, cy) que muestra el punto (fx, fy) del recorte (fracciones de la caja) a zoom z (1 = píxel de la foto) */
function lupa(n, cx, cy, d, fx, fy, z = 1) {
  const b = BOX(n), W = b.CW * z, H = b.CH * z;
  const px0 = (b.bx0 + fx * (b.bx1 - b.bx0)) * z, py0 = (b.by0 + fy * (b.by1 - b.by0)) * z;
  return `<div class="lupa" style="${px({ left: Math.round(cx - d / 2), top: Math.round(cy - d / 2), width: d, height: d, 'background-image': `url('${src(n)}')`, 'background-size': `${Math.round(W)}px ${Math.round(H)}px`, 'background-position': `${Math.round(d / 2 - px0)}px ${Math.round(d / 2 - py0)}px` })}"></div>`;
}

const sello = (x, y, d, rot = 8) => el('sello', `<div class="a" style="font-size:${Math.max(40, Math.round(d * .18))}px">pedidos</div><div class="b">hasta el</div><div class="c" style="font-size:${Math.max(40, Math.round(d * .18))}px">${FECHA_PEDIDOS.dia}</div><div class="b h">${FECHA_PEDIDOS.hora}</div>`,
  { left: x, top: y, width: d, height: d, transform: `rotate(${rot}deg)` });
const cinta = (x, y, rot = -2.5, dos = true, sm = false) => el('cinta' + (sm ? ' sm' : ''), `<div class="a">Entrega a domicilio el 23 y 24</div>${dos ? '<div class="b">en Cajicá, Chía y Bogotá</div>' : ''}`,
  { left: x, top: y, transform: `rotate(${rot}deg)` });
const precio = (k, x, y, o = {}) => el('pv' + (o.r ? ' r' : ''), `${o.sinNombre ? '' : `<div class="n">${o.nombre || P[k].n}</div>`}<div class="p" style="${o.ps ? `font-size:${o.ps}px` : ''}">${o.valor || money(P[k].p)}</div>${o.m === false ? '' : `<div class="m">${o.m || P[k].med}</div>`}`,
  o.r ? { right: x, top: y } : { left: x, top: y });
const lista = (items, x, y, w) => el('lp', items.map(([n, v]) => `<div><span>${n}</span><b>${v}</b></div>`).join(''), { left: x, top: y, width: w });
const wa = (x, y, o = {}) => el('wa' + (o.dos ? ' dos' : ''), WA + (o.dos ? '<div><div>Escríbeme</div><small>por WhatsApp</small></div>' : 'Escríbeme por WhatsApp'), o.r ? { right: x, top: y } : { left: x, top: y });
const conf = (x, y) => el('conf', `<div class="ic">${PEN}</div><div><div class="t1">Obra original</div><div class="t2">certificado firmado por Esperanza</div></div>`, { left: x, top: y, color: 'var(--fg)' });
const confL = (x, y, rot = -3, r = false) => el('confL', '<div class="t1">Obra original</div><div class="t2">certificado firmado</div><div class="t2">por Esperanza</div>', r ? { right: x, top: y, transform: `rotate(${rot}deg)` } : { left: x, top: y, transform: `rotate(${rot}deg)` });
const pol = (x, y, w, rot, cap) => el('pol', `<img src="../assets/fotos-nav/esperanza-pintando.webp" alt="">${cap ? `<div class="cap">${cap}</div>` : ''}`, { left: x, top: y, width: w, transform: `rotate(${rot}deg)` });

// ---------- composiciones por concepto y formato ----------
// Zonas seguras 9:16: textos entre y = 250 y y = 1250 (14 % arriba, 35 % abajo para reels); la pieza puede bajar más.
const LAYOUT = {
  n1: {
    f45: c => fondo('vino', 1080, 1350, [350, 760, 1200]) + brillo(1080, 1350, 11, [[700, 40, 1060, 380, 6], [30, 820, 160, 1150, 2]]) +
      estrella(985, 345, 40) + estrella(640, 455, 26, .8) + estrella(120, 1150, 24, .7) +
      brand(64, 56) + note(c.nota, 64, 146, 58) + hook(c.hook, 64, 210, 952, 96) + fig('arbol-01', 350, 1180, 765) + sello(56, 432, 300, -8) +
      lupa('arbol-01', 865, 575, 280, .42, .6, .9) + note('cada rama, a pincel', 0, 735, 48, 'var(--acc)', -3).replace('left:0px', 'right:64px') +
      precio('arbol', 64, 805, { r: true }) + wa(64, 1046, { r: true, dos: true }) + cinta(-24, 1186, -2),
    f11: c => fondo('vino', 1080, 1080, [330, 640, 1000]) + brillo(1080, 1080, 12, [[720, 30, 1060, 290, 5]]) +
      estrella(560, 330, 26, .8) +
      brand(64, 48) + hook(c.hook, 64, 128, 952, 80) + fig('arbol-01', 320, 940, 600) + lupa('arbol-01', 630, 470, 200, .42, .6, .8) +
      sello(780, 285, 240, 8) + precio('arbol', 64, 595, { r: true, ps: 100 }) + wa(64, 808, { r: true, dos: true }) + cinta(-24, 922, -2, true, true),
    f916: c => fondo('vino', 1080, 1920, [420, 1250, 1500]) + brillo(1080, 1920, 13, [[640, 120, 1060, 560, 7], [30, 1560, 260, 1880, 4]]) +
      estrella(980, 600, 40) + estrella(130, 1780, 30, .8) + estrella(1010, 1700, 26, .7) +
      brand(64, 262) + note(c.nota, 64, 344, 60) + hook(c.hook, 64, 410, 952, 104) + cinta(-24, 652, -2) +
      fig('arbol-01', 410, 1790, 960) + sello(50, 830, 270, -8) +
      precio('arbol', 64, 820, { r: true }) + wa(64, 1060, { r: true, dos: true }) +
      note('cada rama, a pincel', 0, 1180, 48, 'var(--acc)', -3).replace('left:0px', 'right:64px') + lupa('arbol-01', 845, 1420, 270, .42, .6, .9),
  },
  n2: {
    f45: c => fondo('verde', 1080, 1350, [380, 720, 1200]) + brillo(1080, 1350, 21, [[700, 40, 1060, 330, 6], [880, 1000, 1060, 1180, 2]]) +
      estrella(990, 360, 36) + estrella(90, 1010, 26, .8) +
      brand(64, 56) + note(c.nota, 64, 146, 58) + hook(c.hook, 64, 210, 952, 96) + lupa('arbol-01', 360, 720, 560, .38, .62, 1.15) + fig('arbol-01', 790, 1010, 470) +
      sello(510, 420, 230, 8) + precio('arbol', 64, 1018, { m: false }) + wa(64, 1046, { r: true, dos: true }) + cinta(-24, 1186, -2),
    f11: c => fondo('verde', 1080, 1080, [320, 560, 1000]) + brillo(1080, 1080, 22, [[700, 20, 1060, 300, 5]]) +
      estrella(1000, 330, 30, .8) +
      brand(64, 48) + hook(c.hook, 64, 128, 952, 80) + lupa('arbol-01', 290, 545, 420, .38, .62, 1) + fig('arbol-01', 640, 770, 400) +
      sello(800, 330, 220, 8) + precio('arbol', 64, 785, { ps: 96, m: false }) + wa(64, 800, { r: true, dos: true }) + cinta(-24, 922, -2, true, true),
    f916: c => fondo('verde', 1080, 1920, [420, 1270, 1500]) + brillo(1080, 1920, 23, [[640, 120, 1060, 560, 7], [700, 1600, 1060, 1880, 3]]) +
      estrella(985, 600, 40) + estrella(120, 1700, 28, .8) +
      brand(64, 262) + note(c.nota, 64, 344, 60) + hook(c.hook, 64, 410, 952, 104) + precio('arbol', 64, 650, { m: false }) + wa(64, 672, { r: true, dos: true }) + cinta(-24, 820, -2) +
      lupa('arbol-01', 420, 1290, 600, .38, .62, 1.2) + fig('arbol-01', 855, 1560, 520) + sello(56, 975, 240, -8),
  },
  n3: {
    f45: c => fondo('vino', 1080, 1350, [390, 800, 1200]) + brillo(1080, 1350, 31, [[640, 40, 1060, 330, 6], [880, 820, 1060, 1000, 2]]) +
      estrella(985, 345, 36) + estrella(600, 450, 24, .8) +
      brand(64, 56) + note(c.nota, 64, 146, 58) + hook(c.hook, 64, 210, 952, 96) + fig('arbol-01', 390, 1180, 720) + fig('libreta-arbol', 205, 1200, 400, -6, 7) + sello(40, 440, 250, -8) +
      precio('arbol', 64, 440, { r: true, nombre: 'Árbol + libreta', valor: money(155000), m: '<s>$172.500</s> por separado' }) +
      el('note', 'la libreta llega<br>el 23 por la tarde', { right: 64, top: 690, 'font-size': 46, color: 'var(--acc)', 'text-align': 'right', 'line-height': 1.05, transform: 'rotate(-3deg)' }) +
      wa(64, 1046, { r: true, dos: true }) + cinta(-24, 1186, -2),
    f11: c => fondo('vino', 1080, 1080, [360, 640, 1000]) + brillo(1080, 1080, 32, [[700, 20, 1060, 300, 5]]) +
      brand(64, 48) + hook(c.hook, 64, 128, 952, 80) + fig('arbol-01', 380, 930, 560) + fig('libreta-arbol', 185, 950, 300, -6, 7) + sello(52, 320, 220, -8) +
      precio('arbol', 64, 330, { r: true, ps: 96, nombre: 'Árbol + libreta', valor: money(155000), m: '<s>$172.500</s> por separado' }) +
      el('note', 'la libreta llega<br>el 23 por la tarde', { right: 64, top: 575, 'font-size': 42, color: 'var(--acc)', 'text-align': 'right', 'line-height': 1.05, transform: 'rotate(-3deg)' }) +
      wa(64, 705, { r: true, dos: true }) + cinta(-24, 922, -2, true, true),
    f916: c => fondo('vino', 1080, 1920, [400, 1300, 1500]) + brillo(1080, 1920, 33, [[640, 120, 1060, 560, 7], [700, 1600, 1060, 1880, 3]]) +
      estrella(985, 600, 40) + estrella(1000, 1700, 28, .8) +
      brand(64, 262) + note(c.nota, 64, 344, 60) + hook(c.hook, 64, 410, 952, 104) + cinta(-24, 652, -2) + fig('arbol-01', 380, 1710, 860) + fig('libreta-arbol', 235, 1730, 460, -6, 7) + sello(56, 830, 250, -8) +
      precio('arbol', 64, 820, { r: true, nombre: 'Árbol + libreta', valor: money(155000), m: '<s>$172.500</s> por separado' }) +
      el('note', 'la libreta llega<br>el 23 por la tarde', { right: 64, top: 1022, 'font-size': 44, color: 'var(--acc)', 'text-align': 'right', 'line-height': 1.05, transform: 'rotate(-3deg)' }) +
      wa(64, 1128, { r: true, dos: true }),
  },
  n4: {
    f45: c => fondo('azul', 1080, 1350, [380, 820, 1200]) + brillo(1080, 1350, 41, [[620, 40, 1060, 340, 7], [30, 430, 200, 600, 2]]) +
      estrella(140, 440, 30) + estrella(110, 1090, 26, .8) + estrella(560, 470, 22, .7) + estrella(930, 980, 20, .7) +
      brand(64, 56) + note(c.nota, 64, 146, 58) + hook(c.hook, 64, 210, 952, 96) + fig('luna-01', 350, 1160, 650) + sello(770, 422, 250, 8) +
      precio('luna', 64, 690, { r: true }) + wa(64, 925, { r: true, dos: true }) + cinta(-24, 1186, -2),
    f11: c => fondo('azul', 1080, 1080, [330, 660, 1000]) + brillo(1080, 1080, 42, [[640, 20, 1060, 280, 6]]) +
      estrella(600, 360, 22, .7) +
      brand(64, 48) + hook(c.hook, 64, 128, 952, 80) + fig('luna-01', 320, 950, 560) + sello(790, 300, 230, 8) +
      precio('luna', 64, 555, { r: true, ps: 100 }) + wa(64, 800, { r: true, dos: true }) + cinta(-24, 922, -2, true, true),
    f916: c => fondo('azul', 1080, 1920, [420, 1300, 1500]) + brillo(1080, 1920, 43, [[640, 120, 1060, 560, 8], [30, 1660, 400, 1880, 3]]) +
      estrella(985, 600, 40) + estrella(990, 1500, 30, .8) + estrella(110, 880, 24, .7) +
      brand(64, 262) + note(c.nota, 64, 344, 60) + hook(c.hook, 64, 410, 952, 104) + cinta(-24, 652, -2) + fig('luna-01', 400, 1700, 780) + sello(56, 835, 250, -8) +
      precio('luna', 64, 830, { r: true }) + wa(64, 1110, { r: true, dos: true }),
  },
  n5: {
    f45: c => fondo('vino', 1080, 1350, [540, 860, 1300]) + brillo(1080, 1350, 51, [[700, 40, 1060, 330, 6]]) +
      estrella(985, 345, 34) + estrella(560, 620, 24, .8) +
      brand(64, 56) + note(c.nota, 64, 146, 58) + hook(c.hook, 64, 210, 952, 96) + precio('arbol', 64, 420, { nombre: 'Árbol o Media Luna', m: 'cada uno' }) + wa(64, 440, { r: true, dos: true }) +
      fig('arbol-01', 300, 1180, 600) + fig('luna-01', 790, 1180, 450) + sello(560, 680, 230, 8) + cinta(-24, 1186, -2),
    f11: c => fondo('vino', 1080, 1080, [540, 700, 1000]) + brillo(1080, 1080, 52, [[700, 20, 1060, 300, 5]]) +
      brand(64, 48) + hook(c.hook, 64, 128, 952, 80) + precio('arbol', 64, 310, { nombre: 'Árbol o Media Luna', ps: 96, m: 'cada uno' }) + wa(64, 325, { r: true, dos: true }) +
      fig('arbol-01', 290, 935, 470) + fig('luna-01', 760, 935, 350) + sello(520, 520, 200, 8) + cinta(-24, 922, -2, true, true),
    f916: c => fondo('vino', 1080, 1920, [540, 1400, 1500]) + brillo(1080, 1920, 53, [[640, 120, 1060, 560, 7]]) +
      estrella(985, 600, 40) + estrella(560, 1150, 26, .8) +
      brand(64, 262) + note(c.nota, 64, 344, 60) + hook(c.hook, 64, 410, 952, 104) + cinta(-24, 652, -2) + precio('arbol', 64, 820, { nombre: 'Árbol o Media Luna', m: 'cada uno' }) + wa(64, 1060, { r: true, dos: true }) +
      sello(770, 800, 240, 8) + fig('arbol-01', 330, 1730, 760) + fig('luna-01', 800, 1730, 520),
  },
  n6: {
    f45: c => fondo('verde', 1080, 1350, [330, 780, 1200]) + brillo(1080, 1350, 61, [[620, 40, 1060, 330, 6], [30, 900, 120, 1150, 2]]) +
      estrella(1000, 360, 30, .8) + estrella(600, 440, 24, .8) +
      brand(64, 56) + note(c.nota, 64, 146, 58) + hook(c.hook, 64, 210, 952, 96) + fig('santa-03', 330, 1170, 760) + pol(724, 430, 262, 5) + confL(64, 735, -3, true) +
      precio('santa', 64, 905, { r: true, m: false }) + wa(64, 1062, { r: true, dos: true }) + cinta(-24, 1190, -2),
    f11: c => fondo('verde', 1080, 1080, [300, 640, 1000]) + brillo(1080, 1080, 62, [[640, 20, 1060, 280, 6]]) +
            brand(64, 48) + hook(c.hook, 64, 128, 952, 80) + fig('santa-03', 300, 950, 640) + sello(790, 300, 230, 8) +
      precio('santa', 64, 560, { r: true, ps: 100 }) + wa(64, 800, { r: true, dos: true }) + cinta(-24, 922, -2, true, true),
    f916: c => fondo('verde', 1080, 1920, [360, 1400, 1500]) + brillo(1080, 1920, 63, [[640, 120, 1060, 560, 7]]) +
      estrella(985, 600, 40) + estrella(1000, 1750, 28, .8) +
      brand(64, 262) + note(c.nota, 64, 344, 60) + hook(c.hook, 64, 410, 952, 104) + cinta(-24, 652, -2) + precio('santa', 64, 815, { m: false }) + wa(64, 835, { r: true, dos: true }) +
      fig('santa-03', 340, 1880, 900) + confL(64, 975, -3, true) + pol(735, 1150, 270, 5),
  },
  n7: {
    f45: c => fondo('azul', 1080, 1350, [540, 880, 1300]) + brillo(1080, 1350, 71, [[640, 40, 1060, 330, 7]]) +
      estrella(985, 345, 34) + estrella(110, 640, 24, .8) +
      brand(64, 56) + note(c.nota, 64, 146, 58) + hook(c.hook, 64, 210, 952, 96) + lista([['Árbol de Navidad', money(P.arbol.p)], ['Media Luna', money(P.luna.p)], ['Papá Noel', money(P.santa.p)]], 64, 425, 560) +
      wa(64, 440, { r: true, dos: true }) + sello(800, 610, 220, 8) +
      fig('arbol-01', 230, 1170, 560) + fig('luna-01', 815, 1170, 400) + fig('santa-03', 525, 1190, 520, 0, 7) + cinta(-24, 1186, -2),
    f11: c => fondo('azul', 1080, 1080, [540, 700, 1000]) + brillo(1080, 1080, 72, [[640, 20, 1060, 280, 6]]) +
      brand(64, 48) + hook(c.hook, 64, 128, 952, 80) + lista([['Árbol de Navidad', money(P.arbol.p)], ['Media Luna', money(P.luna.p)], ['Papá Noel', money(P.santa.p)]], 64, 305, 540) +
      wa(64, 320, { r: true, dos: true }) +
      fig('arbol-01', 220, 935, 420) + fig('luna-01', 830, 935, 300) + fig('santa-03', 530, 950, 400, 0, 7) + cinta(-24, 922, -2, true, true),
    f916: c => fondo('azul', 1080, 1920, [540, 1450, 1500]) + brillo(1080, 1920, 73, [[640, 120, 1060, 560, 8]]) +
      estrella(985, 600, 40) + estrella(110, 1180, 26, .8) +
      brand(64, 262) + note(c.nota, 64, 344, 60) + hook(c.hook, 64, 410, 952, 104) + cinta(-24, 652, -2) + lista([['Árbol de Navidad', money(P.arbol.p)], ['Media Luna', money(P.luna.p)], ['Papá Noel', money(P.santa.p)]], 64, 830, 560) +
      sello(780, 810, 230, 8) + wa(64, 1060, { r: true, dos: true }) +
      fig('arbol-01', 250, 1760, 700) + fig('luna-01', 845, 1760, 470) + fig('santa-03', 560, 1790, 640, 0, 7),
  },
};

function piezaNavidad(c, f) {
  const fn = (LAYOUT[c.id] || {})[f.cls];
  if (!fn) throw new Error(`sin composición para ${c.id} ${f.cls}`);
  const M = MUNDO[c.mundo];
  const vars = { '--fg': M.fg, '--acc': M.acc, '--price': M.price, '--sello': M.sello, '--selloFg': M.selloFg, '--cinta': M.cinta, '--cintaFg': M.cintaFg, '--pill': M.pill, '--pillFg': M.pillFg };
  return { bg: M.field, vars, html: fn(c, f), cls: 'nv' };
}

module.exports = { piezaNavidad, LAYOUT, MUNDO };
