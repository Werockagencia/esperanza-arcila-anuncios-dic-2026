# Esperanza Arcila · anuncios de la libreta de $45.000 (Campaña 1, Navidad 2026)

Borrador de We Rock (Diseño, Copy y Director de arte) para el OK de David y de Esperanza. Nada de esto está publicado ni pautado.

> **Actualización del 17 de diciembre.** Las libretas llegan el 23 a las 3 p. m., así que la pauta de esta semana pasa a las figuras de Navidad y a una prueba de perros contra elefantes. Esas piezas están en [`ronda-2-navidad-perros-elefantes/`](ronda-2-navidad-perros-elefantes/) (27 PNG, copy y vista previa). La libreta queda solo como combo con el Árbol.

## Qué hay

| Ruta | Qué es |
|---|---|
| `index.html` | Vista previa: doble clic y abre. Las 24 piezas por concepto, con su copy al lado, el botón "Copiar todo" y el veredicto de Arte. Probada a 390 px y a 1366 px. |
| `png/` | 24 PNG a tamaño real: 8 conceptos × 3 formatos (4:5 de 1080 × 1350, 1:1 de 1080 × 1080, 9:16 de 1080 × 1920). |
| `copy.md` | Por concepto: 3 textos principales, 3 títulos, 1 descripción y la llamada a la acción "Enviar mensaje de WhatsApp". |
| `html/` | El HTML de cada pieza, que es la fuente del PNG. |
| `qa.json` | Medición automática de cada pieza (letra mínima, márgenes, zona segura, choques, láminas 3:4). |
| `qa-arte.js` | Veredicto del Director de arte por pieza; el `index.html` lo muestra. |
| `datos.js` | Fuente única: precios, libretas, combos, conceptos y todo el copy. |
| `piezas.js` | La composición de cada concepto en cada formato. |
| `generar.js`, `salidas.js` | Generan HTML, PNG, `qa.json`, `copy.md` e `index.html`. |
| `assets/` | Fotos, tipografías (Fraunces, Manrope, Caveat, con su licencia OFL), logos y `anuncios.css`. |

Nombres: `esperanza_ad-<concepto>-<slug>_2026-12-19_v1_<4x5|1x1|9x16>.png`.

### Los 8 conceptos

| Id | Concepto | Idea |
|---|---|---|
| A | 4 libretas, $45.000 | Las cuatro portadas y un solo precio. Pieza madre. |
| B · Árbol | Libreta Árbol de Navidad | Una pieza por diseño, con el color de su mundo. |
| B · Colibrí | Libreta Colibrí | Igual, en verde. |
| B · Delfín | Libreta Delfín | Igual, en azul. |
| B · Dinosaurio | Libreta Dinosaurio | Igual, en amarillo. |
| C | Solo 22, llegan el 23 | Urgencia honesta: cuántas hay y cuándo llegan. |
| D | Juntas, menos | Libreta y figura de madera con el 10 % menos. |
| E | Un año por escribir | Regalo de Año Nuevo, agenda 2027, con Esperanza pintando. |

## Cómo regenerar

Requisitos: Node y Google Chrome instalado en `C:\Program Files\Google\Chrome\Application\chrome.exe`. No hay `npm install`: no usa paquetes.

```powershell
node generar.js
```

Opciones: `node generar.js a c` regenera solo esos conceptos; `--sin-png` escribe solo HTML, `copy.md` e `index.html`. El script revisa los límites de caracteres de Meta y las palabras vetadas del copy, y avisa si una pieza falla la medición.

Para cambiar un precio, una fecha o un texto, se edita `datos.js` y se corre de nuevo.

## Reglas que cumplen las piezas

- Precio protagonista. Ninguna letra por debajo de 38 px (mínimo pedido: 36 px).
- Sin emojis, sin URL, sin nombres de personas, sin libretas personalizadas.
- 9:16 con 250 px libres arriba y abajo: arriba solo hay adornos; abajo, el color de la franja.
- Fotos de producto como lámina 3:4 completa, sin recortes, sin fondo extendido y sin fundidos.
- Texto honesto: las libretas llevan "mis pinturas en la portada"; nunca "pintada a mano". Ninguna pieza promete libretas antes del 24 fuera de la Sabana.

## Supuestos

1. Precio de la libreta $45.000 (ver pregunta 1).
2. Combos con precio redondo del 10 % menos: Árbol $155.000 (suma $172.500), Colibrí $175.000 (suma $195.000), Delfín $193.000 y Dinosaurio $193.000 (suma $215.000). El redondeo deja cada combo unos cientos de pesos por debajo del 10 % exacto.
3. La fecha de los nombres de archivo es el primer día de pauta, 2026-12-19.
4. "La Sabana" en la pieza E resume Cajicá, Chía y Bogotá por espacio; en el copy se nombran las tres.
5. Las fotos de las figuras salen de `comite-17-dic/assets/fotos`; las portadas, el interior y la foto de Esperanza pintando, de las fotos de producto del proyecto. Ninguna es del certificado ni muestra documentos.
6. Caveat se descargó del repositorio oficial de Google Fonts (licencia OFL, incluida).
7. `assets/brand/logo-mark-light.png` es una variante clara del isotipo, derivada de `logo-mark.png` cambiando solo el trazo oscuro por crema, para que se lea sobre los fondos oscuros. Es igual al isotipo del `logo-full-light.png` que ya existía. Si la marca no la aprueba, se cambia en `piezas.js` (función `brand`).

## Preguntas abiertas para Esperanza

1. ¿El precio de la libreta en la pauta es $45.000 o $55.000 (el de la tienda)? Todo está en $45.000; se cambia en `datos.js`.
2. ¿Qué figuras de madera están listas para los combos del concepto D y para qué fecha? Si una no llega al 23, se quita ese combo.
3. ¿Cuántas libretas hay de cada diseño entre las 22? Si un diseño se agota, se apaga su pieza B.
4. ¿Le sirven los precios redondos de los combos (supuesto 2)?
5. ¿Quién sube el límite de gasto de la cuenta publicitaria para los $150.000 de la pauta?

## Control de calidad del Director de arte (2026-12-17)

Cada PNG se abrió a tamaño real. Ajustes hechos en esta ronda: comas decorativas fuera del texto, isotipo claro sobre fondos oscuros, destello del Colibrí en rosado (no teal sobre teal), punto suelto junto a "Arcila" en Delfín, punto junto al "22" que se leía "22.", listas reubicadas en C y en las historias de B, precios de combo a 44 y 46 px.

| Pieza | 4:5 | 1:1 | 9:16 | Nota |
|---|---|---|---|---|
| A · 4 libretas, $45.000 | pasa | pasa | pasa | En 1:1 la medición avisa que "cada una" está cerca del precio; es a propósito y a la vista no se tocan. |
| B · Árbol de Navidad | pasa | pasa | pasa | Isotipo claro sobre vino, precio dorado. |
| B · Colibrí | pasa | pasa | pasa | Destello rosado sobre verde. |
| B · Delfín | pasa | pasa | pasa | Amarillo sobre azul con contraste suficiente. |
| B · Dinosaurio | pasa | pasa | pasa | Tinta sobre amarillo, la más legible de la serie. |
| C · Solo 22 | pasa | pasa | pasa | Fechas claras, sin punto junto al "22". |
| D · Juntas, menos | pasa | pasa | pasa | Precio tachado y precio combo legibles. |
| E · Un año por escribir | pasa | pasa | pasa | Interior real y foto de Esperanza sin recortes. |

Resultado: 24 de 24 pasan. La nota de cada pieza está en `qa-arte.js` y en el `index.html`.

## Qué no se hizo

- No se tocó Meta, no se subió nada a la cuenta publicitaria y no se envió nada a nadie.
- No hay GitHub Pages: el repositorio es privado y la vista previa se abre en local.
- No hay video ni carrusel: solo piezas estáticas.
