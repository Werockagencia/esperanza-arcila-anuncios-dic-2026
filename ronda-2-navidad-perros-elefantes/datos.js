// Ronda 2 · Navidad con figuras y prueba perros contra elefantes. Fuente única de precios, conceptos y copy.
// Precios de la tienda en vivo (esperanzaarcila.com, API de la tienda) consultados el 17 dic 2026.
const FECHA = '2026-12-18';
const VERSION = 'v1';
const CTA = 'Enviar mensaje de WhatsApp';
const money = n => '$' + n.toLocaleString('es-CO').replace(/,/g, '.');

const P = {
  arbol: { n: 'Árbol de Navidad', p: 127500, med: '17,5 × 12 cm' },
  luna: { n: 'Media Luna Navideña', corto: 'Media Luna', p: 127500, med: '16 × 14,5 cm', fem: true },
  perro: { n: 'Perro Sentado', p: 190000, med: '15,5 × 16 cm' },
  galgo: { n: 'Galgo', p: 190000, med: '16 × 20 cm' },
  elefante: { n: 'Elefante', p: 150000, med: '18 × 15 cm' },
  multicolor: { n: 'Elefante Multicolor', p: 147500, med: '12 × 16 cm' },
  libreta: { n: 'Libreta Árbol de Navidad', corto: 'Libreta Árbol', p: 45000 },
};
const COMBO = { suma: P.arbol.p + P.libreta.p, precio: 155000 }; // 172.500 menos 10 % = 155.250, se comunica 155.000

// Textos que van en la imagen
const ENTREGA = 'Pinto a pedido · entrega el 23 y 24 · cupos limitados';
const ZONA = 'Cajicá · Chía · Bogotá';

// temas: vino y verde para Navidad; crema igual para perros y elefantes (la prueba solo cambia el animal)
const T = {
  vino: { bg: 'radial-gradient(ellipse 120% 85% at 50% 38%,#7C2C40 0%,#5C1F2E 46%,#36101A 100%)', fg: '#FBF6EE', acc: '#E9C77E', price: '#F3D58F', pill: '#E9C77E', pillFg: '#2B1D17', dark: true },
  verde: { bg: 'radial-gradient(ellipse 120% 85% at 50% 38%,#167062 0%,#0E5248 46%,#06302A 100%)', fg: '#FBF6EE', acc: '#E9C77E', price: '#F3D58F', pill: '#E9C77E', pillFg: '#2B1D17', dark: true },
  crema: { bg: 'radial-gradient(ellipse 120% 85% at 50% 38%,#FFFDF8 0%,#F6EEE1 50%,#EADCC5 100%)', fg: '#2B1D17', acc: '#B08A45', it: '#7A3E9A', price: '#7A3E9A', pill: '#2B1D17', pillFg: '#FBF6EE', dark: false },
};

const CONCEPTOS = [
  {
    id: 'n1', slug: 'arbol-regalo', grupo: 'Campaña A · Navidad · Árbol', titulo: 'Árbol: un regalo pintado a mano', tema: 'vino',
    idea: 'El Árbol solo, grande y con su precio. Pieza principal de la Campaña A.',
    tipo: 'solo', h: ['Un regalo', 'pintado a mano.'], fotos: ['arbol-a'], piezas: ['arbol'],
    principales: [
      'Pinto a pedido, cupos limitados: entrega el 23 y 24 en Cajicá, Chía y Bogotá. Mi Árbol de Navidad, pintado a mano: $127.500.',
      'Lo pinto a pedido y lo entrego en mano el 23 y 24 de diciembre en Cajicá, Chía y Bogotá, mientras haya cupo.\n\nPinto cada Árbol de Navidad a mano, rama por rama, sobre madera. Mide 17,5 × 12 cm y trae su base para la mesa o la repisa. $127.500.\n\nEscríbeme por WhatsApp y te aparto el cupo.',
      'Para el 24 todavía hay cupo: lo pinto a pedido y lo entrego en mano el 23 y 24 en Cajicá, Chía y Bogotá. Un regalo que no se consigue en cualquier parte, porque lo pinto yo. $127.500. ¿Te aparto el cupo?',
    ],
    titulos: ['Árbol pintado a mano, $127.500', 'Un regalo pintado a mano', 'A pedido, entrega el 23 y 24'],
    descripcion: 'Cajicá, Chía y Bogotá',
  },
  {
    id: 'n2', slug: 'arbol-rama-por-rama', grupo: 'Campaña A · Navidad · Árbol', titulo: 'Árbol: lo pinto rama por rama', tema: 'vino',
    idea: 'Frente y perfil del mismo Árbol: se ve el trabajo a mano y el filo dorado.',
    tipo: 'par', h: ['Lo pinto', 'rama por rama.'], fotos: ['arbol-a', 'arbol-b'], piezas: ['arbol', 'arbol'], rotulos: ['De frente', 'De lado'], precioUnico: true,
    principales: [
      'Pinto a pedido, cupos limitados: entrega el 23 y 24. Lo pinto rama por rama, con acrílicos y filo dorado: $127.500.',
      'Lo pinto a pedido y, mientras haya cupo, lo entrego en mano el 23 y 24 de diciembre en Cajicá, Chía y Bogotá.\n\nCada rama, cada copo y el filo dorado los pinto a mano sobre madera. Por eso ningún árbol me queda igual a otro.\n\nÁrbol de Navidad, 17,5 × 12 cm, $127.500. Escríbeme por WhatsApp y te aparto el cupo.',
      'Pinto a pedido, cupos limitados: entrega el 23 y 24 en Cajicá, Chía y Bogotá. Si buscas un regalo con alma, este árbol lo pinto pincelada por pincelada. $127.500.',
    ],
    titulos: ['Lo pinto rama por rama', 'Árbol de Navidad, $127.500', 'Hecho a mano por la artista'],
    descripcion: 'A pedido · cupos limitados',
  },
  {
    id: 'n3', slug: 'arbol-y-libreta', grupo: 'Campaña A · Navidad · Árbol', titulo: 'Combo Navidad: el Árbol y su libreta', tema: 'vino',
    idea: 'La libreta solo como complemento: combo con el 10 % menos y la llegada real de la libreta dicha en la imagen.',
    tipo: 'combo', h: ['El Árbol y', 'su libreta.'], fotos: ['arbol-a', 'libreta-arbol'], piezas: ['arbol', 'libreta'], nota: 'La libreta llega el 23 por la tarde',
    principales: [
      'El Árbol lo pinto a pedido para el 23 y 24; la libreta llega el 23 por la tarde. Juntos, $155.000 en vez de $172.500.',
      'El Árbol en madera lo pinto a pedido y lo entrego en mano el 23 y 24 de diciembre, mientras haya cupo, en Cajicá, Chía y Bogotá. La libreta llega el 23 por la tarde.\n\nCada libreta tiene su figura hermana. Esta es la de Navidad: el Árbol pintado a mano ($127.500) y la libreta con mi pintura en la portada ($45.000). Juntos, $155.000.\n\nEscríbeme y te aparto el combo.',
      'Pinto a pedido, cupos limitados: entrega el 23 y 24 en Cajicá, Chía y Bogotá. El Árbol pintado a mano y su libreta, juntos con el 10 % menos: $155.000.',
    ],
    titulos: ['Árbol y libreta, $155.000', 'Juntos, con el 10 % menos', 'El combo de Navidad'],
    descripcion: 'Por separado, $172.500',
  },
  {
    id: 'n4', slug: 'media-luna', grupo: 'Campaña A · Navidad · Media Luna', titulo: 'Media Luna: noches de diciembre', tema: 'verde',
    idea: 'La Media Luna sola, grande y con su precio.',
    tipo: 'solo', h: ['Noches de diciembre,', 'pintadas a mano.'], fotos: ['luna-a'], piezas: ['luna'],
    principales: [
      'Pinto a pedido, cupos limitados: entrega el 23 y 24 en Cajicá, Chía y Bogotá. Mi Media Luna Navideña: $127.500.',
      'La pinto a pedido y la entrego en mano el 23 y 24 de diciembre en Cajicá, Chía y Bogotá, mientras haya cupo.\n\nLas noches de diciembre tienen algo especial y quise pintarlas: una media luna con ramas, copos y filo dorado, a mano sobre madera. Mide 16 × 14,5 cm. $127.500.\n\nEscríbeme por WhatsApp y te aparto el cupo.',
      'La pinto a pedido y, mientras haya cupo, la entrego en mano el 23 y 24 en Cajicá, Chía y Bogotá. Un regalo para quien ama la Navidad tranquila, pintado por mí pincelada por pincelada. $127.500.',
    ],
    titulos: ['Media Luna Navideña, $127.500', 'Noches de diciembre, a mano', 'A pedido, entrega el 23 y 24'],
    descripcion: 'Cajicá, Chía y Bogotá',
  },
  {
    id: 'n5', slug: 'arbol-y-media-luna', grupo: 'Campaña A · Navidad · Media Luna', titulo: 'La Navidad en dos piezas', tema: 'verde',
    idea: 'Árbol y Media Luna juntos, mismo precio: para quien todavía no elige.',
    tipo: 'par', h: ['La Navidad', 'en dos piezas.'], fotos: ['arbol-a', 'luna-a'], piezas: ['arbol', 'luna'],
    principales: [
      'Pinto a pedido, cupos limitados: entrega el 23 y 24. Árbol de Navidad y Media Luna, pintados a mano: $127.500 cada uno.',
      'Los pinto a pedido y los entrego en mano el 23 y 24 de diciembre en Cajicá, Chía y Bogotá, mientras haya cupo.\n\nEste año pinté dos piezas de Navidad: el Árbol y la Media Luna. Las dos a mano, con las mismas ramas rojas y verdes, para que se vean bien juntas o cada una en su lugar.\n\n$127.500 cada una. ¿Cuál te pinto?',
      'Pinto a pedido y, mientras haya cupo, entrego en mano el 23 y 24 en Cajicá, Chía y Bogotá. Para la mesa de Nochebuena o para regalar: dos piezas pintadas por mí, $127.500 cada una.',
    ],
    titulos: ['La Navidad en dos piezas', '$127.500 cada una', 'Pintadas a mano por la artista'],
    descripcion: 'A pedido · cupos limitados',
  },
  {
    id: 'p1', slug: 'perro-sentado', grupo: 'Prueba B · Perros', titulo: 'Perros: para quien ama a su perro', tema: 'crema',
    idea: 'Conjunto Perros, concepto 1: la pieza sola. Misma composición que el concepto 1 de Elefantes.',
    tipo: 'solo', h: ['Para quien ama', 'a su perro.'], fotos: ['perro-a'], piezas: ['perro'],
    principales: [
      'Pinto a pedido, cupos limitados: entrega el 23 y 24 en Cajicá, Chía y Bogotá. Mi Perro Sentado, pintado a mano: $190.000.',
      'Lo pinto a pedido y lo entrego en mano el 23 y 24 de diciembre en Cajicá, Chía y Bogotá, mientras haya cupo.\n\nPara quien ama a su perro: lo pinto a mano, mancha por mancha, con acrílicos y metalizados sobre madera. Mide 15,5 × 16 cm. $190.000.\n\nEscríbeme por WhatsApp y te aparto el cupo.',
      'Lo pinto a pedido y, mientras haya cupo, lo entrego en mano el 23 y 24 en Cajicá, Chía y Bogotá. Un regalo para quien tiene un perro en el corazón, pintado por mí. $190.000. ¿Te aparto el cupo?',
    ],
    titulos: ['Perro pintado a mano, $190.000', 'Para quien ama a su perro', 'A pedido, entrega el 23 y 24'],
    descripcion: 'Cajicá, Chía y Bogotá',
  },
  {
    id: 'p2', slug: 'elige-tu-perro', grupo: 'Prueba B · Perros', titulo: 'Perros: elige el tuyo', tema: 'crema',
    idea: 'Conjunto Perros, concepto 2: Perro Sentado y Galgo. Misma composición que el concepto 2 de Elefantes.',
    tipo: 'par', h: ['Elige', 'tu perro.'], fotos: ['perro-a', 'galgo-a'], piezas: ['perro', 'galgo'],
    principales: [
      'Pinto a pedido, cupos limitados: entrega el 23 y 24. Perro Sentado o Galgo, pintados a mano: $190.000 cada uno.',
      'Los pinto a pedido y los entrego en mano el 23 y 24 de diciembre en Cajicá, Chía y Bogotá, mientras haya cupo.\n\nPinto dos perros a mano, con colores vivos sobre madera: el Perro Sentado (15,5 × 16 cm) y el Galgo (16 × 20 cm).\n\n$190.000 cada uno. ¿Cuál es el tuyo?',
      'Los pinto a pedido y, mientras haya cupo, los entrego en mano el 23 y 24 en Cajicá, Chía y Bogotá. Si en tu casa hay un perro, aquí hay un regalo hecho a mano por mí. $190.000 cada uno.',
    ],
    titulos: ['Elige tu perro', 'Perro Sentado o Galgo, $190.000', 'Pintados a mano por la artista'],
    descripcion: 'A pedido · cupos limitados',
  },
  {
    id: 'e1', slug: 'elefante', grupo: 'Prueba B · Elefantes', titulo: 'Elefantes: para quien ama los elefantes', tema: 'crema',
    idea: 'Conjunto Elefantes, concepto 1: la pieza sola. Misma composición que el concepto 1 de Perros.',
    tipo: 'solo', h: ['Para quien ama', 'los elefantes.'], fotos: ['elefante-a'], piezas: ['elefante'],
    principales: [
      'Pinto a pedido, cupos limitados: entrega el 23 y 24 en Cajicá, Chía y Bogotá. Mi Elefante, pintado a mano: $150.000.',
      'Lo pinto a pedido y lo entrego en mano el 23 y 24 de diciembre en Cajicá, Chía y Bogotá, mientras haya cupo.\n\nPara quien ama los elefantes: lo pinto a mano, con hojas, un pajarito y un corazón, sobre madera. Mide 18 × 15 cm. $150.000.\n\nEscríbeme por WhatsApp y te aparto el cupo.',
      'Lo pinto a pedido y, mientras haya cupo, lo entrego en mano el 23 y 24 en Cajicá, Chía y Bogotá. Un regalo de fuerza y ternura, pintado por mí. $150.000. ¿Te aparto el cupo?',
    ],
    titulos: ['Elefante pintado a mano, $150.000', 'Para quien ama los elefantes', 'A pedido, entrega el 23 y 24'],
    descripcion: 'Cajicá, Chía y Bogotá',
  },
  {
    id: 'e2', slug: 'elige-tu-elefante', grupo: 'Prueba B · Elefantes', titulo: 'Elefantes: elige el tuyo', tema: 'crema',
    idea: 'Conjunto Elefantes, concepto 2: Elefante y Elefante Multicolor. Misma composición que el concepto 2 de Perros.',
    tipo: 'par', h: ['Elige', 'tu elefante.'], fotos: ['elefante-a', 'multicolor-a'], piezas: ['elefante', 'multicolor'],
    principales: [
      'Pinto a pedido, cupos limitados: entrega el 23 y 24. Elefante o Elefante Multicolor, pintados a mano: desde $147.500.',
      'Los pinto a pedido y los entrego en mano el 23 y 24 de diciembre en Cajicá, Chía y Bogotá, mientras haya cupo.\n\nPinto dos elefantes a mano sobre madera: el Elefante (18 × 15 cm, $150.000) y el Multicolor, con hojas de monstera (12 × 16 cm, $147.500).\n\n¿Cuál es el tuyo?',
      'Los pinto a pedido y, mientras haya cupo, los entrego en mano el 23 y 24 en Cajicá, Chía y Bogotá. Si alguien en tu vida ama los elefantes, aquí hay un regalo hecho a mano por mí. Desde $147.500.',
    ],
    titulos: ['Elige tu elefante', 'Elefantes desde $147.500', 'Pintados a mano por la artista'],
    descripcion: 'A pedido · cupos limitados',
  },
];

const FORMATOS = [
  { id: '4x5', cls: 'f45', w: 1080, h: 1350, uso: 'Feed de Instagram y Facebook (4:5)' },
  { id: '1x1', cls: 'f11', w: 1080, h: 1080, uso: 'Feed, columna derecha y Marketplace (1:1)' },
  { id: '9x16', cls: 'f916', w: 1080, h: 1920, uso: 'Historias y reels (9:16), zona segura de 250 px arriba y abajo' },
];

module.exports = { FECHA, VERSION, CTA, money, P, COMBO, ENTREGA, ZONA, T, CONCEPTOS, FORMATOS };
