# Ronda 2 · Navidad con figuras y prueba perros contra elefantes

Borrador de We Rock (Diseño, Copy y Director de arte) para el comité del 17 de diciembre de 2026 con Esperanza Arcila. Nada se publica, se pauta ni se envía desde aquí: Dirección revisa, David da el OK y Esperanza decide.

La estrategia está en `comite-17-dic/ESTRATEGIA-SEMANA-NAVIDAD.md` (carpeta local del cliente) y en la pantalla «Plan de esta semana» de la presentación del comité.

## Qué hay

33 imágenes PNG a tamaño real: 11 conceptos en 4:5 (1080 × 1350), 1:1 (1080 × 1080) y 9:16 (1080 × 1920). Cada una lleva precio real de la tienda y el botón de WhatsApp.

**Navidad v2 (17 dic, en la tarde).** David pidió en el comité, a las 4 p. m.: «Mejoremos mucho los anuncios de Navidad». N1 a N5 se rehicieron y se sumaron N6 Papá Noel y N7 trío: pieza recortada grande con sombra real, fondo de acuarela de las guardas de las libretas en vino, verde noche y azul de diciembre con luz cálida y estrellas doradas, un gancho de regalo distinto por concepto, sello «pedidos hasta el martes 22» y cinta «Entrega a domicilio el 23 y 24 en Cajicá, Chía y Bogotá», precio grande y «Escríbeme por WhatsApp». Lámina de contacto: `lamina-navidad-v2.jpg`. La versión anterior (catálogo) quedó en `_respaldo/2026-12-17-1600-navidad-v1/`.

| Concepto | Grupo | Pieza | Precio |
|---|---|---|---|
| N1 El regalo que nadie más va a tener | Campaña A · Árbol | Árbol con lupa sobre el trazo | $127.500 |
| N2 Pintado a mano, no en una fábrica | Campaña A · Árbol | Primer plano de las ramas y el Árbol completo | $127.500 |
| N3 Esta Navidad, regala algo que dure | Campaña A · Árbol | Combo Árbol más libreta Árbol | $155.000 (por separado $172.500) |
| N4 Para mamá, que ya lo tiene todo | Campaña A · Media Luna | Media Luna Navideña | $127.500 |
| N5 Quedan pocos cupos para el 24 | Campaña A · Media Luna | Árbol y Media Luna | $127.500 cada uno |
| N6 Este año, Papá Noel llega pintado a mano | Campaña A · Papá Noel | Papá Noel, foto de Esperanza pintando y sello de obra original | $150.000 |
| N7 La Navidad completa, pintada a mano | Campaña A · Trío | Árbol, Media Luna y Papá Noel, cada uno con su precio | $127.500, $127.500 y $150.000 (sin precio de trío) |
| P1 Para quien ama a su perro | Prueba B · Perros | Perro Sentado | $190.000 |
| P2 Elige tu perro | Prueba B · Perros | Perro Sentado y Galgo | $190.000 cada uno |
| E1 Para quien ama los elefantes | Prueba B · Elefantes | Elefante | $150.000 |
| E2 Elige tu elefante | Prueba B · Elefantes | Elefante y Elefante Multicolor | $150.000 y $147.500 |

Precios consultados en vivo en la tienda el 17 de diciembre (Papá Noel, que en la tienda se llama Santa Claus, a las 3:57 p. m.: $150.000, 15,5 × 9 cm).

- `png/`: las 33 piezas, nombre `esperanza_ad-r2-<concepto>_2026-12-18_<versión>_<formato>.png` (Navidad en `v2`, perros y elefantes en `v1`).
- `navidad.js` y `assets/navidad.css`: la composición de cada concepto de Navidad por formato. `assets/recortes/`: recortes locales de la sesión 360 (rembg, hechos por la sesión de video, sin subir nada a ningún servicio). `assets/tex/`: acuarela real de las guardas de las libretas.
- `copy.md`: tres textos principales, tres títulos y una descripción por concepto, con notas para montar los anuncios.
- `index.html`: vista previa con las piezas y el copy al lado (botón para copiar).
- `html/`: la fuente de cada pieza. `qa.json`: medidas del control automático.

## Cómo se monta en Meta

- Objetivo: conversaciones de WhatsApp. Cajicá, Chía y Bogotá.
- Lanzamiento: esta noche, jueves 17 de diciembre, con el OK de Esperanza. Presupuesto aprobado en el comité: $150.000 en 7 días (unos $21.400 al día), del jueves 17 al miércoles 23.
- División propuesta por día: Navidad $10.000, perros $4.000, elefantes $4.000 y remarketing $3.400, del jueves 17 al martes 22. Navidad se apaga la noche del martes 22 porque las piezas dicen «pedidos hasta el martes 22». El miércoles 23 van $21.400 solo al ganador de la prueba, con la línea «entrega en enero», o se cierra todo el 22 (decide Esperanza).
- Video primero: en cada conjunto el anuncio principal es un video de Esperanza pintando (4:5 y 9:16, lo prepara la sesión de video). Estas imágenes van como variantes de apoyo en el mismo conjunto y Meta reparte la entrega entre todas.
- Campaña A, Navidad: N1 a N7. Remarketing: N1, N4, N6 y N7. N5 («Quedan pocos cupos») solo se enciende cuando el cupo de Navidad de verdad esté por llenarse.
- Prueba B: conjunto Perros (P1 y P2) y conjunto Elefantes (E1 y E2), mismo presupuesto diario, mismo público y mismas ubicaciones. A las 72 horas, el domingo 20 en la noche, gana el conjunto (video más imágenes) de menor costo por conversación; el otro se apaga.
- Cada anuncio sube sus tres formatos con personalización por ubicación.

## Segmentación: solo Colombia

Decisión de David en el comité del 17 de diciembre, 3:55 p. m.: cerrar el público para que no entren personas que no sean de Colombia. La razón: ya llegó una consulta desde Ecuador. Aplica a Navidad, Perros, Elefantes y remarketing.

- **Ubicación:** solo la zona de entrega. Cajicá y Chía con un pin y radio, y Bogotá con un pin y radio que cubra la ciudad. Se revisa el mapa antes de publicar.
- **Tipo de ubicación:** se pidió "Personas que viven en esta ubicación". Meta quitó esa opción en 2023 y hoy solo ofrece "viven o estuvieron recientemente". Si aparece, se escoge; si no, cierran la zona pequeña, el idioma y el +57.
- **Sin ampliar la ubicación:** "Llegar a más personas con probabilidad de responder", si aparece, va apagado.
- **Prueba pareja:** el mismo público en los conjuntos Perros y Elefantes (se duplica el conjunto y solo cambian los anuncios).
- **Idioma:** español.
- **Advantage+ audience:** ubicación e idioma van en "Controles del público", que son límites fijos; edad máxima, sexo e intereses son sugerencias. Meta amplía, pero nunca fuera de la zona.
- **WhatsApp y formulario:** antes de cotizar o cobrar se revisa que el número empiece por +57. Si no, se explica con amabilidad que la entrega es solo en Cajicá, Chía y Bogotá.

El detalle completo está en `comite-17-dic/ESTRATEGIA-SEMANA-NAVIDAD.md` (repo del comité).

## Supuestos que se confirman en el comité

- Cada pieza la pinta Esperanza a mano (corrección de Esperanza, 17 dic, 9:32 p. m.: «Cada pieza es pintada por mí a mano. No a pedido», y «entrega a domicilio» en lugar de «entrega en mano»). Las piezas de la pauta (Árbol, Media Luna, Papá Noel, perros y elefantes) las escogió David. En perros y elefantes la línea dice «Pintado a mano · entrega el 23 y 24 · cupos limitados» (en 1:1, en tres renglones); en Navidad v2 van el sello y la cinta «Entrega a domicilio el 23 y 24». Si hay más pedidos de los que alcanza a entregar el 24, la entrega es en enero y se dice en el chat antes de cobrar. Si hay que cambiar la línea, se edita `ENTREGA` en `datos.js` y se corre `node generar.js`.
- Libretas: llegan el 23 y ya hay 3 encargadas (comité). La libreta solo aparece en el combo N3, con la nota «La libreta llega el 23 por la tarde». Si la logística falla, N3 no se enciende.
- Fecha límite de pedido: martes 22 de diciembre a las 6 p. m., confirmada por Esperanza (17 dic, 9:41 p. m.); va en el sello de las piezas de Navidad y en los textos. El domicilio se cobra aparte y así lo dicen los textos. Si cambia, se editan `FECHA_PEDIDOS` en `datos.js` y los textos, y se corre `node generar.js n`.
- Sin libretas personalizadas, sin emojis, sin voz clonada, sin datos de clientes.

## Cómo se regenera

Desde esta carpeta, con Node y el `sharp` que ya está en `esperanza-arcila-contenidos-dic-ene/node_modules` (no se instala nada) y Chrome:

```
node revelar.js      # revela las fotos del catálogo a assets/fotos (balance de blancos, luz y color)
node generar.js      # genera html/, png/, qa.json, copy.md e index.html
node generar.js n1   # solo un concepto (n: todos los de Navidad)
```

## Control de Director de arte (17 dic; Navidad v2 revisada en la tarde, pieza por pieza)

Control automático en las 33: letra mínima 36 px, texto a 60 px o más de los bordes, sin choques entre bloques. En 9:16, perros y elefantes con el texto entre y 250 y 1670; Navidad v2 con la zona segura de reels, texto entre y 250 y 1250 (la pieza puede bajar más). Perros y elefantes conservan sus láminas 3:4 completas. Resultado: 0 errores.

Revisión visual de las 33 (las notas de cada pieza de Navidad están en `qa-arte.js` y en la vista previa):

| Concepto | 4:5 | 1:1 | 9:16 | Nota |
|---|---|---|---|---|
| N1 | pasa | pasa | pasa | lupa sobre el trazo |
| N2 | pasa | pasa | pasa | primer plano del trazo como protagonista |
| N3 | pasa | pasa | pasa | tachado solo sobre el precio por separado; «la libreta llega el 23 por la tarde» visible |
| N4 | pasa | pasa | pasa | |
| N5 | pasa | pasa | pasa | solo con cupo de verdad por llenarse |
| N6 | pasa | pasa | pasa | muesca de sombra de la foto original bajo la manga derecha, casi invisible a tamaño de feed |
| N7 | pasa | pasa | pasa | precio de cada pieza, sin precio de trío |
| P1 | pasa | pasa | pasa | titular igual a E1 para que la prueba sea pareja |
| P2 | pasa | pasa | pasa | |
| E1 | pasa | pasa | pasa | |
| E2 | pasa | pasa | pasa | |

Preparado por We Rock.
