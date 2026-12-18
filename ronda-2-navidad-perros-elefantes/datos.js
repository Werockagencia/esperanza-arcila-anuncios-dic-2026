// Ronda 2 · Navidad con figuras y prueba perros contra elefantes. Fuente única de precios, conceptos y copy.
// Precios de la tienda en vivo (esperanzaarcila.com, API de la tienda) consultados el 17 dic 2026.
const FECHA = '2026-12-18';
const VERSION = 'v1';
const CTA = 'Enviar mensaje de WhatsApp';
const money = n => '$' + n.toLocaleString('es-CO').replace(/,/g, '.');

const P = {
  arbol: { n: 'Árbol de Navidad', p: 127500, med: '17,5 × 12 cm' },
  luna: { n: 'Media Luna Navideña', corto: 'Media Luna', p: 127500, med: '16 × 14,5 cm', fem: true },
  santa: { n: 'Papá Noel', p: 150000, med: '15,5 × 9 cm' }, // en la tienda: Santa Claus Pintado a Mano en Madera, $150.000 (consultado el 17 dic, 3:57 p. m.)
  perro: { n: 'Perro Sentado', p: 190000, med: '15,5 × 16 cm' },
  galgo: { n: 'Galgo', p: 190000, med: '16 × 20 cm' },
  elefante: { n: 'Elefante', p: 150000, med: '18 × 15 cm' },
  multicolor: { n: 'Elefante Multicolor', p: 147500, med: '12 × 16 cm' },
  libreta: { n: 'Libreta Árbol de Navidad', corto: 'Libreta Árbol', p: 45000 },
};
const COMBO = { suma: P.arbol.p + P.libreta.p, precio: 155000 }; // 172.500 menos 10 % = 155.250, se comunica 155.000

// Textos que van en la imagen
const ENTREGA = 'Pintado a mano · entrega el 23 y 24 · cupos limitados';
const ZONA = 'Cajicá · Chía · Bogotá';
// Fecha límite de pedidos para la entrega a domicilio (Dirección, 17 dic, 4 p. m.). Si el comité la cambia, se cambia aquí y se corre node generar.js n.
const FECHA_PEDIDOS = { hora: '6 p. m.', dia: 'martes 22', fecha: 'de diciembre', corta: 'el martes 22' };

// temas: vino y verde para Navidad; crema igual para perros y elefantes (la prueba solo cambia el animal)
const T = {
  vino: { bg: 'radial-gradient(ellipse 120% 85% at 50% 38%,#7C2C40 0%,#5C1F2E 46%,#36101A 100%)', fg: '#FBF6EE', acc: '#E9C77E', price: '#F3D58F', pill: '#E9C77E', pillFg: '#2B1D17', dark: true },
  verde: { bg: 'radial-gradient(ellipse 120% 85% at 50% 38%,#167062 0%,#0E5248 46%,#06302A 100%)', fg: '#FBF6EE', acc: '#E9C77E', price: '#F3D58F', pill: '#E9C77E', pillFg: '#2B1D17', dark: true },
  crema: { bg: 'radial-gradient(ellipse 120% 85% at 50% 38%,#FFFDF8 0%,#F6EEE1 50%,#EADCC5 100%)', fg: '#2B1D17', acc: '#B08A45', it: '#7A3E9A', price: '#7A3E9A', pill: '#2B1D17', pillFg: '#FBF6EE', dark: false },
};

const CONCEPTOS = [
  // ---------- Campaña A · Navidad v2 (rediseño del 17 dic, 4 p. m.): ganchos de regalo, uno por concepto ----------
  {
    id: 'n1', slug: 'arbol-regalo', grupo: 'Campaña A · Navidad · Árbol', titulo: 'Árbol: el regalo que nadie más va a tener',
    v2: true, mundo: 'vino', nota: 'hecho una sola vez', hook: 'El regalo que <i>nadie más va a tener.</i>',
    idea: 'Ángulo: exclusividad. El Árbol grande, recortado, con una lupa sobre el trazo para que se vea que es a mano.',
    ganchos: ['El regalo que nadie más va a tener.', 'Un Árbol que solo existe una vez.', 'Ninguno me queda igual a otro.'],
    principales: [
      'Pedidos hasta el martes 22, entrega a domicilio el 23 y 24. Un Árbol pintado por mí, que nadie más va a tener: $127.500.',
      'Lo pinto yo a mano y lo entrego a domicilio el 23 y 24 de diciembre en Cajicá, Chía y Bogotá. El domicilio se cobra aparte. Recibo pedidos hasta el martes 22 a las 6 p. m., mientras haya cupo.\n\nCada Árbol lo pinto a mano, rama por rama, así que el tuyo no va a ser igual a ningún otro. Mide 17,5 × 12 cm, trae su base y va con certificado firmado. $127.500.\n\nEscríbeme por WhatsApp y te aparto el cupo.',
      'Entrega el 23 y 24 en Cajicá, Chía y Bogotá. El domicilio se cobra aparte. Recibo pedidos hasta el martes 22 a las 6 p. m. Este año regala algo que no se consigue en ningún almacén: un Árbol pintado a mano por mí. $127.500.',
    ],
    titulos: ['El regalo que nadie más va a tener', 'Árbol pintado a mano, $127.500', 'Pedidos hasta el martes 22, 6 p. m.'],
    descripcion: 'Entrega el 23 y 24',
  },
  {
    id: 'n2', slug: 'arbol-rama-por-rama', grupo: 'Campaña A · Navidad · Árbol', titulo: 'Árbol: pintado a mano, no en una fábrica',
    v2: true, mundo: 'verde', nota: 'mira de cerca', hook: 'Pintado a mano, <i>no en una fábrica.</i>',
    idea: 'Ángulo: hecho a mano. El primer plano del trazo (ramas rojas y verdes) es el protagonista, con el Árbol completo al lado.',
    ganchos: ['Pintado a mano, no en una fábrica.', 'Mira de cerca: cada rama es a pincel.', 'Rama por rama, a mano.'],
    principales: [
      'Pedidos hasta el martes 22, entrega el 23 y 24. Mira de cerca: cada rama la pinto a mano, no sale de una fábrica. $127.500.',
      'Lo pinto yo a mano y lo entrego a domicilio el 23 y 24 de diciembre en Cajicá, Chía y Bogotá, mientras haya cupo. El domicilio se cobra aparte. Recibo pedidos hasta el martes 22 a las 6 p. m..\n\nAcércate a la foto: cada rama roja y verde, cada copo y el filo dorado los pinto con pincel sobre madera. Por eso no hay dos iguales.\n\nÁrbol de Navidad, 17,5 × 12 cm, $127.500. Escríbeme por WhatsApp.',
      'Entrega el 23 y 24 en Cajicá, Chía y Bogotá. El domicilio se cobra aparte. Recibo pedidos hasta el martes 22 a las 6 p. m. Si buscas un regalo con alma, este Árbol lo pinto yo, pincelada por pincelada. $127.500.',
    ],
    titulos: ['Pintado a mano, no en una fábrica', 'Cada rama, a pincel', 'Árbol de Navidad, $127.500'],
    descripcion: 'Pedidos: martes 22, 6 p. m.',
  },
  {
    id: 'n3', slug: 'arbol-y-libreta', grupo: 'Campaña A · Navidad · Árbol', titulo: 'Combo: esta Navidad, regala algo que dure',
    v2: true, mundo: 'vino', nota: 'regalo doble', hook: 'Esta Navidad, <i>regala algo que dure.</i>',
    idea: 'Ángulo: un regalo que dura. El Árbol y su libreta; la llegada real de la libreta se dice en la imagen.',
    ganchos: ['Esta Navidad, regala algo que dure.', 'Un Árbol para la casa y una libreta para el año.', 'El Árbol y su libreta, juntos.'],
    principales: [
      'Entrega el 23 y 24: el Árbol lo pinto yo a mano y la libreta llega el 23 por la tarde. Juntos, $155.000 en vez de $172.500.',
      'El Árbol en madera lo pinto yo a mano y lo entrego a domicilio el 23 y 24 de diciembre en Cajicá, Chía y Bogotá, mientras haya cupo. El domicilio se cobra aparte. La libreta llega el 23 por la tarde. Pedidos hasta el martes 22 a las 6 p. m..\n\nUn regalo que dura: el Árbol para la casa, Navidad tras Navidad, y la libreta con mi pintura en la portada para escribir todo el año. Por separado, $172.500. Juntos, $155.000.\n\nEscríbeme y te aparto el combo.',
      'Entrega el 23 y 24 en Cajicá, Chía y Bogotá. El domicilio se cobra aparte. El Árbol pintado a mano y su libreta, juntos: $155.000. Pedidos hasta el martes 22 a las 6 p. m..',
    ],
    titulos: ['Esta Navidad, regala algo que dure', 'Árbol y libreta, $155.000', 'El combo de Navidad'],
    descripcion: 'Por separado, $172.500',
  },
  {
    id: 'n4', slug: 'media-luna', grupo: 'Campaña A · Navidad · Media Luna', titulo: 'Media Luna: para mamá, que ya lo tiene todo',
    v2: true, mundo: 'azul', nota: 'noches de diciembre', hook: 'Para mamá, <i>que ya lo tiene todo.</i>',
    idea: 'Ángulo: el regalo para mamá. La Media Luna grande sobre el azul de diciembre, con el sello en su curva.',
    ganchos: ['Para mamá, que ya lo tiene todo.', 'Para la que siempre dice que no quiere nada.', 'Noches de diciembre, pintadas a mano.'],
    principales: [
      'Pedidos hasta el martes 22, entrega a domicilio el 23 y 24. Para mamá, que ya lo tiene todo: mi Media Luna, $127.500.',
      'La pinto yo a mano y la entrego a domicilio el 23 y 24 de diciembre en Cajicá, Chía y Bogotá, mientras haya cupo. El domicilio se cobra aparte. Pedidos hasta el martes 22 a las 6 p. m..\n\nPara la mamá que ya lo tiene todo y siempre dice que no quiere nada: una media luna con ramas, copos y filo dorado, pintada a mano sobre madera. Mide 16 × 14,5 cm. $127.500.\n\nEscríbeme por WhatsApp y te aparto el cupo.',
      'Entrega el 23 y 24 en Cajicá, Chía y Bogotá. El domicilio se cobra aparte. Recibo pedidos hasta el martes 22 a las 6 p. m. Un regalo para mamá que no se repite, pintado por mí pincelada por pincelada. $127.500.',
    ],
    titulos: ['Para mamá, que ya lo tiene todo', 'Media Luna Navideña, $127.500', 'Pedidos hasta el martes 22, 6 p. m.'],
    descripcion: 'Entrega el 23 y 24',
  },
  {
    id: 'n5', slug: 'arbol-y-media-luna', grupo: 'Campaña A · Navidad · Media Luna', titulo: 'Árbol y Media Luna: quedan pocos cupos para el 24',
    v2: true, mundo: 'vino', nota: 'cupos limitados', hook: 'Quedan pocos cupos <i>para el 24.</i>',
    idea: 'Ángulo: urgencia real. Las dos piezas juntas, cada una con su precio. Solo se enciende mientras el cupo de Navidad de verdad esté por llenarse.',
    ganchos: ['Quedan pocos cupos para el 24.', 'La Navidad en dos piezas.', 'Árbol o Media Luna: ¿cuál te aparto?'],
    principales: [
      'Pedidos hasta el martes 22, entrega el 23 y 24. Quedan pocos cupos: Árbol o Media Luna, pintados a mano, $127.500 cada uno.',
      'Cada pieza la pinto yo a mano y la entrego a domicilio el 23 y 24 de diciembre en Cajicá, Chía y Bogotá. El domicilio se cobra aparte. Son pocas antes de Navidad, y recibo pedidos hasta el martes 22 a las 6 p. m..\n\nEl Árbol y la Media Luna llevan las mismas ramas rojas y verdes: se ven bien juntos o cada uno en su lugar. $127.500 cada uno.\n\n¿Cuál te aparto?',
      'Entrega el 23 y 24 en Cajicá, Chía y Bogotá, y quedan pocos cupos. Para la mesa de Nochebuena o para regalar: $127.500 cada uno. El domicilio se cobra aparte. Recibo pedidos hasta el martes 22 a las 6 p. m.',
    ],
    titulos: ['Quedan pocos cupos para el 24', 'Árbol o Media Luna, $127.500', '¿Cuál te aparto?'],
    descripcion: 'Pedidos: martes 22, 6 p. m.',
  },
  {
    id: 'n6', slug: 'papa-noel', grupo: 'Campaña A · Navidad · Papá Noel', titulo: 'Papá Noel: este año llega pintado a mano',
    v2: true, mundo: 'verde', nota: 'obra original', hook: 'Este año, Papá Noel <i>llega pintado a mano.</i>',
    idea: 'Ángulo: confianza. Papá Noel grande, la foto de Esperanza pintando y el sello de obra original con certificado firmado.',
    ganchos: ['Este año, Papá Noel llega pintado a mano.', 'Un Papá Noel que nadie más va a tener.', 'Lo pinto yo, con mi pincel.'],
    principales: [
      'Pedidos hasta el martes 22, entrega a domicilio el 23 y 24. Este año, Papá Noel llega pintado a mano por mí: $150.000.',
      'Lo pinto yo a mano y lo entrego a domicilio el 23 y 24 de diciembre en Cajicá, Chía y Bogotá, mientras haya cupo. El domicilio se cobra aparte. Pedidos hasta el martes 22 a las 6 p. m..\n\nMi Papá Noel lleva las mismas ramas rojas y verdes del Árbol y la Media Luna, pintadas a mano sobre madera. Es una obra original y va con certificado firmado. Mide 15,5 × 9 cm. $150.000.\n\nEscríbeme por WhatsApp y te aparto el cupo.',
      'Entrega el 23 y 24 en Cajicá, Chía y Bogotá. El domicilio se cobra aparte. Recibo pedidos hasta el martes 22 a las 6 p. m. Un Papá Noel que no sale de una fábrica: lo pinto yo, con certificado firmado. $150.000.',
    ],
    titulos: ['Papá Noel pintado a mano', 'Papá Noel, $150.000', 'Obra original, certificado firmado'],
    descripcion: 'Entrega el 23 y 24',
  },
  {
    id: 'n7', slug: 'trio-navidad', grupo: 'Campaña A · Navidad · Trío', titulo: 'Trío: la Navidad completa, pintada a mano',
    v2: true, mundo: 'azul', nota: 'Árbol, Media Luna y Papá Noel', hook: 'La Navidad completa, <i>pintada a mano.</i>',
    idea: 'Ángulo: la colección. Las tres piezas juntas con su precio de la tienda, sin precio de combo inventado.',
    ganchos: ['La Navidad completa, pintada a mano.', 'Tres piezas, una sola artista.', 'Árbol, Media Luna y Papá Noel.'],
    principales: [
      'Pedidos hasta el martes 22, entrega el 23 y 24. Árbol, Media Luna y Papá Noel: la Navidad completa, pintada a mano por mí.',
      'Las pinto yo a mano y las entrego a domicilio el 23 y 24 de diciembre en Cajicá, Chía y Bogotá, mientras haya cupo. El domicilio se cobra aparte. Pedidos hasta el martes 22 a las 6 p. m..\n\nTres piezas con las mismas ramas rojas y verdes, para la mesa de Nochebuena o para repartir entre la familia: Árbol de Navidad $127.500, Media Luna $127.500 y Papá Noel $150.000.\n\nEscríbeme por WhatsApp: puedes pedir una, dos o las tres.',
      'Entrega el 23 y 24 en Cajicá, Chía y Bogotá. El domicilio se cobra aparte. Recibo pedidos hasta el martes 22 a las 6 p. m. Tres piezas, una sola artista: Árbol y Media Luna a $127.500, Papá Noel a $150.000.',
    ],
    titulos: ['La Navidad completa, pintada a mano', 'Árbol, Media Luna y Papá Noel', 'Tres piezas, una sola artista'],
    descripcion: 'Pedidos: martes 22, 6 p. m.',
  },
  {
    id: 'p1', slug: 'perro-sentado', grupo: 'Prueba B · Perros', titulo: 'Perros: para quien ama a su perro', tema: 'crema',
    idea: 'Conjunto Perros, concepto 1: la pieza sola. Misma composición que el concepto 1 de Elefantes.',
    tipo: 'solo', h: ['Para quien ama', 'a su perro.'], fotos: ['perro-a'], piezas: ['perro'],
    principales: [
      'Entrega a domicilio el 23 y 24 en Cajicá, Chía y Bogotá, cupos limitados. Mi Perro Sentado, pintado a mano por mí: $190.000.',
      'Lo pinto yo a mano y lo entrego a domicilio el 23 y 24 de diciembre en Cajicá, Chía y Bogotá, mientras haya cupo. El domicilio se cobra aparte. Recibo pedidos hasta el martes 22 a las 6 p. m.\n\nPara quien ama a su perro: lo pinto a mano, mancha por mancha, con acrílicos y metalizados sobre madera. Mide 15,5 × 16 cm. $190.000.\n\nEscríbeme por WhatsApp y te aparto el cupo.',
      'Lo pinto yo a mano y, mientras haya cupo, lo entrego a domicilio el 23 y 24 en Cajicá, Chía y Bogotá. El domicilio se cobra aparte. Recibo pedidos hasta el martes 22 a las 6 p. m. Un regalo para quien tiene un perro en el corazón, pintado por mí. $190.000. ¿Te aparto el cupo?',
    ],
    titulos: ['Perro pintado a mano, $190.000', 'Para quien ama a su perro', 'Entrega a domicilio el 23 y 24'],
    descripcion: 'Cajicá, Chía y Bogotá',
  },
  {
    id: 'p2', slug: 'elige-tu-perro', grupo: 'Prueba B · Perros', titulo: 'Perros: elige el tuyo', tema: 'crema',
    idea: 'Conjunto Perros, concepto 2: Perro Sentado y Galgo. Misma composición que el concepto 2 de Elefantes.',
    tipo: 'par', h: ['Elige', 'tu perro.'], fotos: ['perro-a', 'galgo-a'], piezas: ['perro', 'galgo'],
    principales: [
      'Entrega a domicilio el 23 y 24, cupos limitados. Perro Sentado o Galgo, pintados a mano por mí: $190.000 cada uno.',
      'Los pinto yo a mano y los entrego a domicilio el 23 y 24 de diciembre en Cajicá, Chía y Bogotá, mientras haya cupo. El domicilio se cobra aparte. Recibo pedidos hasta el martes 22 a las 6 p. m.\n\nPinto dos perros a mano, con colores vivos sobre madera: el Perro Sentado (15,5 × 16 cm) y el Galgo (16 × 20 cm).\n\n$190.000 cada uno. ¿Cuál es el tuyo?',
      'Los pinto yo a mano y, mientras haya cupo, los entrego a domicilio el 23 y 24 en Cajicá, Chía y Bogotá. El domicilio se cobra aparte. Recibo pedidos hasta el martes 22 a las 6 p. m. Si en tu casa hay un perro, aquí hay un regalo hecho a mano por mí. $190.000 cada uno.',
    ],
    titulos: ['Elige tu perro', 'Perro Sentado o Galgo, $190.000', 'Pintados a mano por la artista'],
    descripcion: 'Pintado a mano por mí',
  },
  {
    id: 'e1', slug: 'elefante', grupo: 'Prueba B · Elefantes', titulo: 'Elefantes: para quien ama los elefantes', tema: 'crema',
    idea: 'Conjunto Elefantes, concepto 1: la pieza sola. Misma composición que el concepto 1 de Perros.',
    tipo: 'solo', h: ['Para quien ama', 'los elefantes.'], fotos: ['elefante-a'], piezas: ['elefante'],
    principales: [
      'Entrega a domicilio el 23 y 24 en Cajicá, Chía y Bogotá, cupos limitados. Mi Elefante, pintado a mano por mí: $150.000.',
      'Lo pinto yo a mano y lo entrego a domicilio el 23 y 24 de diciembre en Cajicá, Chía y Bogotá, mientras haya cupo. El domicilio se cobra aparte. Recibo pedidos hasta el martes 22 a las 6 p. m.\n\nPara quien ama los elefantes: lo pinto a mano, con hojas, un pajarito y un corazón, sobre madera. Mide 18 × 15 cm. $150.000.\n\nEscríbeme por WhatsApp y te aparto el cupo.',
      'Lo pinto yo a mano y, mientras haya cupo, lo entrego a domicilio el 23 y 24 en Cajicá, Chía y Bogotá. El domicilio se cobra aparte. Recibo pedidos hasta el martes 22 a las 6 p. m. Un regalo de fuerza y ternura, pintado por mí. $150.000. ¿Te aparto el cupo?',
    ],
    titulos: ['Elefante pintado a mano, $150.000', 'Para quien ama los elefantes', 'Entrega a domicilio el 23 y 24'],
    descripcion: 'Cajicá, Chía y Bogotá',
  },
  {
    id: 'e2', slug: 'elige-tu-elefante', grupo: 'Prueba B · Elefantes', titulo: 'Elefantes: elige el tuyo', tema: 'crema',
    idea: 'Conjunto Elefantes, concepto 2: Elefante y Elefante Multicolor. Misma composición que el concepto 2 de Perros.',
    tipo: 'par', h: ['Elige', 'tu elefante.'], fotos: ['elefante-a', 'multicolor-a'], piezas: ['elefante', 'multicolor'],
    principales: [
      'Entrega a domicilio el 23 y 24, cupos limitados. Elefante o Elefante Multicolor, pintados a mano por mí: desde $147.500.',
      'Los pinto yo a mano y los entrego a domicilio el 23 y 24 de diciembre en Cajicá, Chía y Bogotá, mientras haya cupo. El domicilio se cobra aparte. Recibo pedidos hasta el martes 22 a las 6 p. m.\n\nPinto dos elefantes a mano sobre madera: el Elefante (18 × 15 cm, $150.000) y el Multicolor, con hojas de monstera (12 × 16 cm, $147.500).\n\n¿Cuál es el tuyo?',
      'Los pinto yo a mano y, mientras haya cupo, los entrego a domicilio el 23 y 24 en Cajicá, Chía y Bogotá. El domicilio se cobra aparte. Recibo pedidos hasta el martes 22 a las 6 p. m. Si alguien en tu vida ama los elefantes, aquí hay un regalo hecho a mano por mí. Desde $147.500.',
    ],
    titulos: ['Elige tu elefante', 'Elefantes desde $147.500', 'Pintados a mano por la artista'],
    descripcion: 'Pintado a mano por mí',
  },
];

const FORMATOS = [
  { id: '4x5', cls: 'f45', w: 1080, h: 1350, uso: 'Feed de Instagram y Facebook (4:5)' },
  { id: '1x1', cls: 'f11', w: 1080, h: 1080, uso: 'Feed, columna derecha y Marketplace (1:1)' },
  { id: '9x16', cls: 'f916', w: 1080, h: 1920, uso: 'Historias y reels (9:16), zona segura de 250 px arriba y abajo' },
];

module.exports = { FECHA, VERSION, CTA, money, P, COMBO, ENTREGA, ZONA, FECHA_PEDIDOS, T, CONCEPTOS, FORMATOS };
