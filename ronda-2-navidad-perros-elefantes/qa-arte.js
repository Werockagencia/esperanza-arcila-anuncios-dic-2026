// Control de calidad del Director de arte, ronda 2, 2026-12-17.
// Cada PNG se abrió y se revisó en hoja de contacto por concepto. Veredicto: 'pasa' o 'no pasa'.
const { CONCEPTOS, FORMATOS, FECHA, VERSION } = require('./datos');

const NOTAS = {
  'n1:4x5': 'Árbol en lámina 3:4 completa con halo dorado; precio grande y botón a la misma altura.',
  'n1:1x1': 'Lámina a la izquierda, titular, medidas y "Pintado a mano" a la derecha; "Pinto a pedido, entrega, cupos" en tres renglones sin chocar con el botón.',
  'n1:9x16': 'Texto dentro de la zona segura; precio y botón antes de la franja inferior.',
  'n2:4x5': 'Dos vistas del mismo Árbol, rótulos De frente y De lado; precio único.',
  'n2:1x1': 'Titular «Lo pinto rama por rama» en una línea; las dos láminas del mismo tamaño.',
  'n2:9x16': 'Entrega, precio y botón agrupados al pie de las láminas.',
  'n3:4x5': 'Combo legible: precios de cada pieza, nota de llegada de la libreta y tachado solo sobre $172.500.',
  'n3:1x1': 'Nota "La libreta llega el 23 por la tarde" visible antes del precio del combo.',
  'n3:9x16': 'Mismo orden que el feed; todo dentro de la zona segura.',
  'n4:4x5': 'Verde de la serie, Media Luna con buen color, crema sin quemar.',
  'n4:1x1': 'Titular en tres líneas con cursiva dorada; columna derecha ordenada.',
  'n4:9x16': 'Retícula igual a N1 para que la serie se lea como una sola.',
  'n5:4x5': 'Las dos piezas de Navidad lado a lado con nombre y precio cada una.',
  'n5:1x1': 'Titular en una línea; botón y entrega en la misma fila.',
  'n5:9x16': 'Botón centrado bajo la entrega.',
  'p1:4x5': 'Crema con acento morado; titular gemelo de E1 para que la prueba sea pareja.',
  'p1:1x1': 'Medidas y "Pintado a mano" bajo el precio.',
  'p1:9x16': 'Misma retícula que E1.',
  'p2:4x5': 'Perro Sentado y Galgo con el mismo tamaño de lámina; precios morados.',
  'p2:1x1': 'Misma estructura que E2.',
  'p2:9x16': 'Misma estructura que E2.',
  'e1:4x5': 'Elefante con buen color; titular gemelo de P1.',
  'e1:1x1': 'Titular en dos líneas igual que P1.',
  'e1:9x16': 'Misma retícula que P1.',
  'e2:4x5': 'Elefante y Elefante Multicolor, nombre largo cabe sin cortar.',
  'e2:1x1': 'Misma estructura que P2.',
  'e2:9x16': 'Misma estructura que P2.',
};

const out = {};
for (const c of CONCEPTOS) for (const f of FORMATOS) {
  const n = `esperanza_ad-r2-${c.id}-${c.slug}_${FECHA}_${VERSION}_${f.id}`;
  out[n] = { veredicto: 'pasa', nota: NOTAS[`${c.id}:${f.id}`] || '' };
}
module.exports = out;
