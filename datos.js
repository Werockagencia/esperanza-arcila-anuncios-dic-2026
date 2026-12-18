// Fuente única de datos y textos de los anuncios (Copy). Lo leen generar.js, copy.md e index.html.
// Precios: ESTRATEGIA-MARKETING-dic-ene.md, sección 4, y comite-17-dic/NOTAS.md. Libreta: $45.000 (por confirmar con Esperanza frente a $55.000).
// Voz: Esperanza en primera persona, tuteando a sus clientas. Sin emojis, sin URL, sin nombres de personas.

const FECHA = '2026-12-19'; // inicio de la pauta (19 al 25 de diciembre)
const VERSION = 'v1';

const money = n => '$' + n.toLocaleString('es-CO').replace(/,/g, '.');

const LIBRETAS = {
  arbol: {
    n: 'Árbol de Navidad', foto: 'arbol-de-navidad-portada.jpg', frase: 'Para escribir la magia de la Navidad.',
    fig: 'pieza-arbol.webp', figN: 'Árbol de Navidad en madera', figP: 127500, combo: 'Navidad', suma: 172500, cprice: 155000,
    field: '#5C1F2E', fg: '#FBF6EE', acc: '#FFD36B', deco: ['#F2B11B', '#E8418A', '#F06A1E'],
  },
  colibri: {
    n: 'Colibrí', foto: 'colibri-portada.jpg', frase: 'Para anotar lo bueno de cada día.',
    fig: 'pieza-colibri.webp', figN: 'Colibrí en madera', figP: 150000, combo: 'Colibrí', suma: 195000, cprice: 175000,
    field: '#0E7C70', fg: '#FBF6EE', acc: '#FFD36B', deco: ['#F2B11B', '#F2B11B', '#E8418A'],
  },
  delfin: {
    n: 'Delfín', foto: 'delfin-portada.jpg', frase: 'Para que tus ideas fluyan con alegría.',
    fig: 'pieza-delfin.webp', figN: 'Delfín en madera', figP: 170000, combo: 'Delfín', suma: 215000, cprice: 193000,
    field: '#3E7CC0', fg: '#FBF6EE', acc: '#FFD36B', deco: ['#7A3E9A', '#1FA898', '#F2B11B'],
  },
  dinosaurio: {
    n: 'Dinosaurio', foto: 'dinosaurio-portada.jpg', frase: 'Para imaginar en grande.',
    fig: 'pieza-dinosaurio.webp', figN: 'Dinosaurio en madera', figP: 170000, combo: 'Dinosaurio', suma: 215000, cprice: 193000,
    field: '#F2B11B', fg: '#2B1D17', acc: '#5C1F2E', deco: ['#F06A1E', '#1FA898', '#E8418A'],
  },
};
const ORDEN = ['arbol', 'colibri', 'delfin', 'dinosaurio'];

const CTA = 'Enviar mensaje de WhatsApp';

// Conceptos. textos: 3 textos principales (el primero de máximo 125 caracteres), 3 títulos (máximo 40), 1 descripción (máximo 30).
const CONCEPTOS = [
  {
    id: 'a', slug: 'cuatro-libretas', titulo: '4 libretas, $45.000',
    idea: 'Las cuatro portadas juntas y un solo precio. Es la pieza madre de la campaña.',
    principales: [
      'Llegan el 23 de diciembre: cuatro libretas con mis pinturas en la portada, a $45.000 cada una. Solo tengo 22.',
      'Las entrego a domicilio el 23 y 24 de diciembre en Cajicá, Chía y Bogotá; al resto del país llegan la primera semana de enero. El domicilio se cobra aparte. Para el 23 y 24, recibo pedidos hasta el martes 22 a las 6 p. m.\n\nPinté cuatro mundos para sus portadas: Árbol de Navidad, Colibrí, Delfín y Dinosaurio. Cada libreta tiene 80 hojas, mide 19 × 14 cm y trae la portada plastificada. $45.000.\n\nEscríbeme por WhatsApp y te aparto la tuya.',
      'Llegan el 23 de diciembre y son solo 22. Un regalo de $45.000 que se usa todos los días del año: una libreta con una de mis pinturas en la portada. Entrega a domicilio el 23 y 24 en Cajicá, Chía y Bogotá. El domicilio se cobra aparte. Para el 23 y 24, recibo pedidos hasta el martes 22 a las 6 p. m. ¿Cuál te aparto?',
    ],
    titulos: ['4 libretas, $45.000', 'Elige tu portada, $45.000', 'Solo 22 libretas, llegan el 23'],
    descripcion: 'Llegan el 23 de diciembre',
  },
  ...ORDEN.map(k => {
    const l = LIBRETAS[k];
    const T = {
      arbol: {
        p: [
          'Llega el 23 de diciembre: la libreta del Árbol de Navidad, con mi pintura en la portada. $45.000.',
          'La entrego a domicilio el 23 y 24 de diciembre en Cajicá, Chía y Bogotá; al resto del país llega la primera semana de enero. El domicilio se cobra aparte. Para el 23 y 24, recibo pedidos hasta el martes 22 a las 6 p. m.\n\nEn la portada está mi Árbol de Navidad, con sus ramas y sus frases para el año que viene. 80 hojas, 19 × 14 cm, portada plastificada. $45.000.\n\nSolo tengo 22 entre los cuatro diseños. Escríbeme por WhatsApp y te la aparto.',
          'Llega el 23 de diciembre y cuesta $45.000: un detalle de Navidad que se queda en la mesa de noche todo el año. Entrega a domicilio el 23 y 24 en Cajicá, Chía y Bogotá. El domicilio se cobra aparte. Para el 23 y 24, recibo pedidos hasta el martes 22 a las 6 p. m. ¿Te la aparto?',
        ],
        t: ['Libreta Árbol de Navidad, $45.000', 'Para escribir la magia de la Navidad', 'Llega el 23 de diciembre'],
        d: 'Entrega a domicilio el 23 y 24',
      },
      colibri: {
        p: [
          'Llega el 23 de diciembre: la libreta del Colibrí, con mi pintura en la portada. $45.000 y solo tengo 22.',
          'La entrego a domicilio el 23 y 24 de diciembre en Cajicá, Chía y Bogotá; al resto del país llega la primera semana de enero. El domicilio se cobra aparte. Para el 23 y 24, recibo pedidos hasta el martes 22 a las 6 p. m.\n\nEn la portada está mi colibrí con las alas abiertas. Por dentro, 80 hojas para lo que quieras escribir. Mide 19 × 14 cm y la portada es plastificada. $45.000.\n\nEscríbeme por WhatsApp y te la aparto.',
          'Llega el 23 de diciembre: una libreta para anotar lo bueno de cada día, por $45.000. Entrega a domicilio el 23 y 24 en Cajicá, Chía y Bogotá. El domicilio se cobra aparte. Para el 23 y 24, recibo pedidos hasta el martes 22 a las 6 p. m. ¿Te la aparto?',
        ],
        t: ['Libreta Colibrí, $45.000', 'Para anotar lo bueno de cada día', 'Llega el 23 de diciembre'],
        d: 'Entrega a domicilio el 23 y 24',
      },
      delfin: {
        p: [
          'Llega el 23 de diciembre: la libreta del Delfín, con mi pintura en la portada. $45.000 y solo tengo 22.',
          'La entrego a domicilio el 23 y 24 de diciembre en Cajicá, Chía y Bogotá; al resto del país llega la primera semana de enero. El domicilio se cobra aparte. Para el 23 y 24, recibo pedidos hasta el martes 22 a las 6 p. m.\n\nEn la portada nada mi delfín, con una frase que me gusta: el mar nos enseña que cada ola es una nueva oportunidad para empezar. 80 hojas, 19 × 14 cm, portada plastificada. $45.000.\n\nEscríbeme por WhatsApp y te la aparto.',
          'Llega el 23 de diciembre: una libreta para empezar 2027 con ideas nuevas, por $45.000. Entrega a domicilio el 23 y 24 en Cajicá, Chía y Bogotá. El domicilio se cobra aparte. Para el 23 y 24, recibo pedidos hasta el martes 22 a las 6 p. m. ¿Te la aparto?',
        ],
        t: ['Libreta Delfín, $45.000', 'Para que tus ideas fluyan', 'Llega el 23 de diciembre'],
        d: '80 hojas, 19 × 14 cm',
      },
      dinosaurio: {
        p: [
          'Llega el 23 de diciembre: la libreta del Dinosaurio, con mi pintura en la portada. $45.000 y solo tengo 22.',
          'La entrego a domicilio el 23 y 24 de diciembre en Cajicá, Chía y Bogotá; al resto del país llega la primera semana de enero. El domicilio se cobra aparte. Para el 23 y 24, recibo pedidos hasta el martes 22 a las 6 p. m.\n\nEn la portada está mi dinosaurio, entre mariposas y hojas: es un álbum de aventuras creativas. Un regalo para los niños de la casa, o para quien quiera imaginar en grande. 80 hojas, 19 × 14 cm, portada plastificada. $45.000.\n\nEscríbeme por WhatsApp y te la aparto.',
          'Llega el 23 de diciembre: un regalo de $45.000 para los niños a los que les gusta dibujar y escribir. Entrega a domicilio el 23 y 24 en Cajicá, Chía y Bogotá. El domicilio se cobra aparte. Para el 23 y 24, recibo pedidos hasta el martes 22 a las 6 p. m. ¿Te la aparto?',
        ],
        t: ['Libreta Dinosaurio, $45.000', 'Para imaginar en grande', 'Un regalo para niños, $45.000'],
        d: 'Llega el 23 de diciembre',
      },
    }[k];
    return {
      id: 'b-' + k, slug: 'libreta-' + k, titulo: 'Libreta ' + l.n, lib: k,
      idea: `Una pieza por diseño: la portada del ${l.n} protagonista, con el color de su mundo.`,
      principales: T.p, titulos: T.t, descripcion: T.d,
    };
  }),
  {
    id: 'c', slug: 'solo-22', titulo: 'Solo 22, llegan el 23',
    idea: 'Urgencia honesta: cuántas hay, cuándo llegan y dónde se entregan. Nada que no se pueda cumplir.',
    principales: [
      'Llegan el 23 de diciembre y son solo 22: libretas con mis pinturas en la portada, a $45.000. ¿Te aparto una?',
      'Las recibo el 23 de diciembre en la tarde y las entrego a domicilio ese día y el 24 en Cajicá, Chía y Bogotá. El domicilio se cobra aparte. Para el 23 y 24, recibo pedidos hasta el martes 22 a las 6 p. m. Al resto del país salen el 26 y el 28, y llegan la primera semana de enero.\n\nSon 22 libretas entre los cuatro diseños: Árbol de Navidad, Colibrí, Delfín y Dinosaurio. $45.000 cada una. Cuando se acaben, abro una lista para enero.\n\nEscríbeme por WhatsApp y te aparto la tuya.',
      'Entrega a domicilio el 23 y 24 de diciembre en Cajicá, Chía y Bogotá; en otras ciudades, la primera semana de enero. Quedan 22 libretas de $45.000. ¿Cuál te guardo? El domicilio se cobra aparte. Para el 23 y 24, recibo pedidos hasta el martes 22 a las 6 p. m.',
    ],
    titulos: ['Solo 22 libretas, $45.000', 'Entrega el 23 y 24 en la Sabana', 'Llegan el 23 de diciembre'],
    descripcion: 'Hasta agotar existencias',
  },
  {
    id: 'd', slug: 'juntas-menos', titulo: 'Juntas, menos',
    idea: 'La libreta con su figura de madera hermana, con el 10 % menos y el precio redondo del combo.',
    principales: [
      'Las libretas llegan el 23 de diciembre. Si te llevas la libreta con su figura hermana, te hago el 10 % menos.',
      'Las libretas llegan el 23 de diciembre y las entrego a domicilio el 23 y 24 en Cajicá, Chía y Bogotá. El domicilio se cobra aparte. Para el 23 y 24, recibo pedidos hasta el martes 22 a las 6 p. m. Las figuras las pinto a mano: antes de que pagues te confirmo si la tuya está lista o la fecha exacta en que te la entrego.\n\nCada libreta tiene su figura de madera hermana, pintada por mí con el mismo mundo de la portada. Juntas:\nNavidad: $155.000 (por separado, $172.500)\nColibrí: $175.000 (por separado, $195.000)\nDelfín: $193.000 (por separado, $215.000)\nDinosaurio: $193.000 (por separado, $215.000)\n\nEscríbeme por WhatsApp y te cuento cuál tengo lista.',
      'Libretas desde el 23 de diciembre; de la figura te confirmo la fecha antes de que pagues. Libreta y figura hermana juntas, desde $155.000. El domicilio se cobra aparte. Para el 23 y 24, recibo pedidos hasta el martes 22 a las 6 p. m.',
    ],
    titulos: ['Juntas, menos: desde $155.000', 'Libreta y figura, 10 % menos', 'Combo Navidad, $155.000'],
    descripcion: 'Figura pintada a mano',
  },
  {
    id: 'e', slug: 'ano-por-escribir', titulo: 'Un año por escribir',
    idea: 'Regalo de Año Nuevo y agenda 2027, para el que no alcanza a recibir antes del 24. Con Esperanza pintando.',
    principales: [
      'Para estrenar 2027: libretas con mis pinturas en la portada, $45.000. Llegan el 23 de diciembre; a otras ciudades, en enero.',
      'Las entrego a domicilio el 23 y 24 de diciembre en Cajicá, Chía y Bogotá; al resto del país llegan la primera semana de enero, justo para estrenar el año. El domicilio se cobra aparte. Para el 23 y 24, recibo pedidos hasta el martes 22 a las 6 p. m.\n\nUn regalo de Año Nuevo que se usa todo el año: agenda, diario o cuaderno de ideas, con una de mis pinturas en la portada. 80 hojas, 19 × 14 cm, $45.000.\n\nEscríbeme por WhatsApp y te aparto la tuya.',
      'En otras ciudades llega la primera semana de enero, y el 23 y 24 de diciembre en Cajicá, Chía y Bogotá. El domicilio se cobra aparte. Para el 23 y 24, recibo pedidos hasta el martes 22 a las 6 p. m. Un año entero por escribir, por $45.000.',
    ],
    titulos: ['Un año por escribir, $45.000', 'Tu libreta para 2027', 'Regalo de Año Nuevo, $45.000'],
    descripcion: 'Llega en enero a todo el país',
  },
];

const FORMATOS = [
  { id: '4x5', cls: 'f45', w: 1080, h: 1350, uso: 'Feed de Instagram y Facebook (4:5)' },
  { id: '1x1', cls: 'f11', w: 1080, h: 1080, uso: 'Feed, columna derecha y Marketplace (1:1)' },
  { id: '9x16', cls: 'f916', w: 1080, h: 1920, uso: 'Historias y reels (9:16), zona segura de 250 px arriba y abajo' },
];

module.exports = { FECHA, VERSION, money, LIBRETAS, ORDEN, CTA, CONCEPTOS, FORMATOS };
