// Control de calidad del Director de arte, ronda 2, 2026-12-17.
// Cada PNG se abrió y se revisó en hoja de contacto por concepto. Veredicto: 'pasa' o 'no pasa'.
const { CONCEPTOS, FORMATOS, FECHA, VERSION } = require('./datos');

const NOTAS = {
  // Navidad v2, revisada pieza por pieza el 17 dic en la tarde (hojas de contacto y recortes al 100 %)
  'n1:4x5': 'Árbol recortado al 57 % del alto, sombra de contacto; lupa del trazo arriba a la derecha; sello y cinta sin tapar ramas importantes.',
  'n1:1x1': 'Árbol a la izquierda, lupa pequeña, sello arriba a la derecha sin tocar el nombre; cinta compacta.',
  'n1:9x16': 'Textos entre 250 y 1250 px (zona de reels); el Árbol baja a la franja inferior, sin texto ahí.',
  'n2:4x5': 'El primer plano del trazo es el protagonista; el Árbol completo al lado da la escala. Sin medida para no chocar con la cinta.',
  'n2:1x1': 'Misma idea que 4:5, lupa de 420 px; precio y botón en la misma fila.',
  'n2:9x16': 'Precio y botón arriba, lupa grande abajo; texto dentro de la zona segura.',
  'n3:4x5': 'Árbol y libreta juntos; "la libreta llega el 23 por la tarde" visible; precio tachado real ($172.500).',
  'n3:1x1': 'La libreta queda dentro del lienzo; sello con margen de 60 px.',
  'n3:9x16': 'Botón termina en 1250 px; libreta y Árbol en la franja inferior.',
  'n4:4x5': 'Media Luna grande en azul de diciembre; el precio cae en el hueco de la luna sin tocar la punta.',
  'n4:1x1': 'Estrella que chocaba con el nombre retirada.',
  'n4:9x16': 'Sello sobre la curva de la luna; textos dentro de la zona segura.',
  'n5:4x5': 'Dos piezas con su precio "cada uno"; sello entre las dos. Solo se enciende si el cupo de verdad está por llenarse.',
  'n5:1x1': 'Misma composición, más compacta.',
  'n5:9x16': 'Precio y botón arriba; piezas abajo.',
  'n6:4x5': 'Papá Noel recortado grande; foto de Esperanza pintando completa con marco de papel; sello "Obra original, certificado firmado por Esperanza". Ojo: muesca de sombra de la foto original bajo la manga derecha, casi invisible a tamaño de feed.',
  'n6:1x1': 'Sin foto (no cabe con dignidad): Papá Noel, sello de pedidos, precio y botón.',
  'n6:9x16': 'Etiqueta de confianza dentro de la zona segura; foto de Esperanza en la franja inferior.',
  'n7:4x5': 'Las tres piezas con su precio de la tienda; sin precio de trío inventado.',
  'n7:1x1': 'Lista de precios y botón arriba, trío abajo.',
  'n7:9x16': 'Lista, sello y botón dentro de la zona segura; trío en la franja inferior.',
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
  const n = `esperanza_ad-r2-${c.id}-${c.slug}_${FECHA}_${c.v2 ? 'v2' : VERSION}_${f.id}`;
  out[n] = { veredicto: 'pasa', nota: NOTAS[`${c.id}:${f.id}`] || '' };
}
module.exports = out;
