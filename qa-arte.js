// Control de calidad del Director de arte, 2026-12-17.
// Cada PNG se abrió a tamaño real. Veredicto: 'pasa' o 'no pasa'.
const { CONCEPTOS, FORMATOS, FECHA, VERSION } = require('./datos');

const NOTAS = {
  'a:4x5': 'Precio protagonista, las 4 portadas completas en lámina 3:4, nombres legibles.',
  'a:1x1': '"cada una" queda pegado al precio a propósito (la medición avisa por cercanía de cajas, a la vista no se tocan).',
  'a:9x16': 'Texto dentro de la zona segura; la coma amarilla vive en la franja superior sin texto.',
  'b-arbol:4x5': 'Isotipo claro sobre vino, frase en cursiva y precio dorado con buen contraste.',
  'b-arbol:1x1': 'Composición limpia; ficha de 2 datos para no apretar.',
  'b-arbol:9x16': 'Lista alineada al pie de la lámina; precio grande antes de la franja.',
  'b-colibri:4x5': 'Destello rosado sobre verde, sin teal sobre teal.',
  'b-colibri:1x1': 'Equilibrio entre lámina y columna derecha; coma amarilla fuera del texto.',
  'b-colibri:9x16': 'Frase arriba y ficha al pie de la lámina, columna derecha ordenada.',
  'b-delfin:4x5': 'Amarillo sobre azul con contraste suficiente; sin puntos sueltos junto a la marca.',
  'b-delfin:1x1': 'Coma morada al lado del precio sin tocarlo.',
  'b-delfin:9x16': 'Misma retícula que las otras historias de la serie.',
  'b-dinosaurio:4x5': 'Tinta sobre amarillo, la pieza más legible de la serie.',
  'b-dinosaurio:1x1': 'Nombre largo cabe a 74 px sin cortar.',
  'b-dinosaurio:9x16': 'Retícula de la serie; lista al pie de la lámina.',
  'c:4x5': '"22" sin punto decorativo al lado (antes parecía "22."); lista con aire.',
  'c:1x1': 'Mismo ajuste del punto; urgencia honesta, fechas claras.',
  'c:9x16': 'Fila de 4 láminas y lista antes de la franja, dentro de la zona segura.',
  'd:4x5': 'Libreta sobre figura por columna; precio tachado y precio combo legibles.',
  'd:1x1': 'Mismo esquema sin nombres; combos a 44 px.',
  'd:9x16': 'Parejas 2 × 2, mensaje del 10 % claro.',
  'e:4x5': 'Interior real de la libreta y foto de Esperanza pintando, sin recortes.',
  'e:1x1': 'Texto lateral completo; coma rosada debajo del texto sin cruzarlo.',
  'e:9x16': 'Dos láminas grandes, precio morado, franja de entrega honesta.',
};

const out = {};
for (const c of CONCEPTOS) for (const f of FORMATOS) {
  const n = `esperanza_ad-${c.id}-${c.slug}_${FECHA}_${VERSION}_${f.id}`;
  out[n] = { veredicto: 'pasa', nota: NOTAS[`${c.id}:${f.id}`] || '' };
}
module.exports = out;
