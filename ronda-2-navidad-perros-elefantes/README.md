# Ronda 2 · Navidad con figuras y prueba perros contra elefantes

Borrador de We Rock (Diseño, Copy y Director de arte) para el comité del 17 de diciembre de 2026 con Esperanza Arcila. Nada se publica, se pauta ni se envía desde aquí: Dirección revisa, David da el OK y Esperanza decide.

La estrategia está en `comite-17-dic/ESTRATEGIA-SEMANA-NAVIDAD.md` (carpeta local del cliente) y en la pantalla «Plan de esta semana» de la presentación del comité.

## Qué hay

27 imágenes PNG a tamaño real: 9 conceptos en 4:5 (1080 × 1350), 1:1 (1080 × 1080) y 9:16 (1080 × 1920). Cada una lleva precio real de la tienda y el botón de WhatsApp.

| Concepto | Grupo | Pieza | Precio |
|---|---|---|---|
| N1 Un regalo pintado a mano | Campaña A · Árbol | Árbol de Navidad | $127.500 |
| N2 Lo pinto rama por rama | Campaña A · Árbol | Árbol de frente y de lado | $127.500 |
| N3 El Árbol y su libreta | Campaña A · Árbol | Combo Árbol más libreta Árbol | $155.000 (por separado $172.500) |
| N4 Noches de diciembre | Campaña A · Media Luna | Media Luna Navideña | $127.500 |
| N5 La Navidad en dos piezas | Campaña A · Media Luna | Árbol y Media Luna | $127.500 cada una |
| P1 Para quien ama a su perro | Prueba B · Perros | Perro Sentado | $190.000 |
| P2 Elige tu perro | Prueba B · Perros | Perro Sentado y Galgo | $190.000 cada uno |
| E1 Para quien ama los elefantes | Prueba B · Elefantes | Elefante | $150.000 |
| E2 Elige tu elefante | Prueba B · Elefantes | Elefante y Elefante Multicolor | $150.000 y $147.500 |

Precios consultados en vivo en la tienda el 17 de diciembre.

- `png/`: las 27 piezas, nombre `esperanza_ad-r2-<concepto>_2026-12-18_v1_<formato>.png`.
- `copy.md`: tres textos principales, tres títulos y una descripción por concepto, con notas para montar los anuncios.
- `index.html`: vista previa con las piezas y el copy al lado (botón para copiar).
- `html/`: la fuente de cada pieza. `qa.json`: medidas del control automático.

## Cómo se monta en Meta

- Objetivo: conversaciones de WhatsApp. Cajicá, Chía y Bogotá.
- Video primero: en cada conjunto el anuncio principal es un video de Esperanza pintando (4:5 y 9:16, lo prepara la sesión de video). Estas 27 imágenes van como variantes de apoyo en el mismo conjunto y Meta reparte la entrega entre todas.
- Campaña A, Navidad: N1 a N5. Remarketing: N1, N4 y N5.
- Prueba B: conjunto Perros (P1 y P2) y conjunto Elefantes (E1 y E2), mismo presupuesto diario, mismo público y mismas ubicaciones. A las 72 horas gana el conjunto (video más imágenes) de menor costo por conversación; el otro se apaga.
- Cada anuncio sube sus tres formatos con personalización por ubicación.

## Supuestos que se confirman en el comité

- Esperanza pinta a pedido: las piezas de la pauta (Árbol, Media Luna, perros y elefantes) las escogió David y no dependen de inventario. La línea de las piezas dice «Pinto a pedido · entrega el 23 y 24 · cupos limitados» (en 1:1, en tres renglones). El cupo de Navidad es lo que Esperanza alcance a pintar antes del 24; pasado el cupo, la entrega es en enero y se dice en el chat antes de cobrar. Si hay que cambiar la línea, se edita `ENTREGA` en `datos.js` y se corre `node generar.js`.
- La libreta solo aparece en el combo N3, con la nota «La libreta llega el 23 por la tarde». Si la logística falla, N3 no se enciende.
- Fecha límite de pedido: sale de los días que tarda cada figura y del cupo, que se definen en el comité. No aparece en las piezas.
- Sin libretas personalizadas, sin emojis, sin voz clonada, sin datos de clientes.

## Cómo se regenera

Desde esta carpeta, con Node y el `sharp` que ya está en `esperanza-arcila-contenidos-dic-ene/node_modules` (no se instala nada) y Chrome:

```
node revelar.js      # revela las fotos del catálogo a assets/fotos (balance de blancos, luz y color)
node generar.js      # genera html/, png/, qa.json, copy.md e index.html
node generar.js n1   # solo un concepto
```

## Control de Director de arte (17 dic, revisado otra vez a las 2:30 p. m. tras el cambio a venta a pedido)

Control automático en las 27: letra mínima 36 px, texto a 60 px o más de los bordes, en 9:16 el texto entre y 250 y 1670, láminas de producto exactamente 3:4 sin recorte ni fundido, sin choques entre bloques. Resultado: 0 errores, 0 avisos.

Revisión visual de las 27:

| Concepto | 4:5 | 1:1 | 9:16 | Nota |
|---|---|---|---|---|
| N1 | pasa | pasa | pasa | |
| N2 | pasa | pasa | pasa | |
| N3 | pasa | pasa | pasa | tachado solo sobre el precio por separado |
| N4 | pasa | pasa | pasa | |
| N5 | pasa | pasa | pasa | |
| P1 | pasa | pasa | pasa | titular igual a E1 para que la prueba sea pareja |
| P2 | pasa | pasa | pasa | |
| E1 | pasa | pasa | pasa | |
| E2 | pasa | pasa | pasa | |

Preparado por We Rock.
