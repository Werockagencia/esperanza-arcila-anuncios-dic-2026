// Ronda 2 · copy.md e index.html (vista previa). Se generan desde datos.js, html/ y qa.json.
const fs = require('fs'), path = require('path');
const { CONCEPTOS, FORMATOS, CTA, FECHA, VERSION } = require('./datos');
const ROOT = __dirname;
const nombre = (c, f) => `esperanza_ad-r2-${c.id}-${c.slug}_${FECHA}_${c.v2 ? 'v2' : VERSION}_${f.id}`;
const arte = fs.existsSync(path.join(ROOT, 'qa-arte.js')) ? require('./qa-arte') : {};

// reglas de Copy: límites de Meta y reglas de la casa
const LIM = { principal1: 125, titulo: 40, descripcion: 30 };
const PROHIBIDO = [/[—–]/, / - /, /agencia/i, /https?:|www\.|\.com/i, /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u, /descubre|sumérgete|potencia|no te pierdas|eleva/i];
function revisarCopy() {
  const errores = [];
  for (const c of CONCEPTOS) {
    if (c.principales[0].length > LIM.principal1) errores.push(`${c.id}: texto principal 1 tiene ${c.principales[0].length} caracteres`);
    c.titulos.forEach((t, i) => t.length > LIM.titulo && errores.push(`${c.id}: título ${i + 1} tiene ${t.length}`));
    if (c.descripcion.length > LIM.descripcion) errores.push(`${c.id}: descripción tiene ${c.descripcion.length}`);
    for (const t of [...c.principales, ...c.titulos, c.descripcion]) for (const r of PROHIBIDO) if (r.test(t)) errores.push(`${c.id}: "${t.slice(0, 50)}" rompe ${r}`);
    if (!/\b2[34]\b|enero/.test(c.principales.map(p => p.split('\n')[0]).join(' '))) errores.push(`${c.id}: falta la fecha de entrega en la primera línea`);
    c.principales.forEach((p, i) => { if (!/\b23\b|\b24\b|enero/.test(p.split('\n')[0])) errores.push(`${c.id}: texto ${i + 1} sin fecha en la primera línea`); });
  }
  if (errores.length) { console.error('COPY CON ERRORES\n  ' + errores.join('\n  ')); process.exitCode = 1; }
  return errores;
}

const textoPieza = (c, f) => {
  const file = path.join(ROOT, 'html', nombre(c, f) + '.html');
  if (!fs.existsSync(file)) return '';
  const h = fs.readFileSync(file, 'utf8').replace(/<script[\s\S]*?<\/script>/g, '').replace(/<style[\s\S]*?<\/style>/g, '').replace(/<title>[\s\S]*?<\/title>/, '');
  return h.replace(/<br>/g, ' ').replace(/<span[^>]*>|<\/span>/g, '').replace(/<[^>]+>/g, '\n').replace(/&amp;/g, '&')
    .split('\n').map(s => s.replace(/\s+/g, ' ').trim()).filter(Boolean).join(' · ');
};

function copyMd() {
  revisarCopy();
  const out = [];
  out.push(`# Esperanza Arcila · Ronda 2 · Navidad con figuras y prueba perros contra elefantes · copy para Meta Ads

Pauta propuesta del 18 al 24 de diciembre de 2026 (ver \`comite-17-dic/ESTRATEGIA-SEMANA-NAVIDAD.md\`). Borrador de Copy para el OK de David y de Esperanza: nada se publica ni se pauta desde aquí.

- Voz: Esperanza en primera persona, tuteando a sus clientas. Sin emojis, sin URL (el enlace va en el botón del anuncio y en el perfil), sin nombres de personas.
- Fecha de entrega honesta desde la primera línea de cada texto: entrega a domicilio el 23 y 24 de diciembre en Cajicá, Chía y Bogotá. Fuera de la Sabana no se promete nada antes de Navidad. Esperanza pinta cada pieza a mano, con cupo de Navidad; pedidos hasta el martes 22 de diciembre a las 6 p. m., confirmado por Esperanza; el domicilio se cobra aparte (si cambia la fecha, se cambia \`FECHA_PEDIDOS\` en \`datos.js\` y se corre \`node generar.js n\`).
- Límites de Meta revisados por \`generar.js\`: texto principal 1 hasta ${LIM.principal1} caracteres, títulos hasta ${LIM.titulo}, descripción hasta ${LIM.descripcion}. Entre paréntesis, los caracteres de cada texto.
- Llamada a la acción de todos los anuncios: **${CTA}**.
- Precios de la tienda en vivo, consultados el 17 dic: Árbol $127.500, Media Luna $127.500, Papá Noel (en la tienda, Santa Claus) $150.000, Perro Sentado $190.000, Galgo $190.000, Elefante $150.000, Elefante Multicolor $147.500. Combo Árbol más libreta, $155.000 (por separado $172.500). El trío N7 muestra el precio de cada pieza: no hay precio de trío.
- Navidad v2 (N1 a N7, archivos \`_v2_\`): rediseño pedido por David en el comité del 17 dic, 4 p. m. Cada concepto trae 2 o 3 ganchos para la imagen; el primero es el que va en las piezas.
`);
  for (const c of CONCEPTOS) {
    out.push(`## ${c.id.toUpperCase()} · ${c.titulo}

${c.idea}

Piezas: ${FORMATOS.map(f => `\`png/${nombre(c, f)}.png\``).join(', ')}
${c.ganchos ? `\n**Ganchos para la imagen** (el 1 va en las piezas)\n${c.ganchos.map((g, i) => `${i + 1}. ${g}`).join('\n')}\n` : ''}
**Textos principales**
${c.principales.map((p, i) => `${i + 1}. (${p.length}) ${p.replace(/\n/g, '\n   ')}`).join('\n\n')}

**Títulos**
${c.titulos.map((t, i) => `${i + 1}. (${t.length}) ${t}`).join('\n')}

**Descripción** (${c.descripcion.length}): ${c.descripcion}

**Llamada a la acción:** ${CTA}

**Texto que va en la imagen (4:5):** ${textoPieza(c, FORMATOS[0])}
`);
  }
  out.push(`## Notas para quien monte los anuncios
- Video primero: en cada conjunto (Navidad, Perros, Elefantes) el anuncio principal es el video de Esperanza pintando (4:5 y 9:16, lo prepara la sesión de video). Estas imágenes van como variantes de apoyo en el mismo conjunto y Meta reparte la entrega entre todas. La prueba se mide por conjunto, no por anuncio.
- Un anuncio por concepto con sus tres imágenes: 4:5 para feed, 1:1 para columna y Marketplace, 9:16 para historias y reels (personalización de recurso por ubicación). No subir una sola imagen y dejar que Meta la recorte.
- Lanzamiento: esta noche, jueves 17 de diciembre, con el OK de Esperanza. Presupuesto aprobado en el comité: $150.000 en 7 días (unos $21.400 al día), del jueves 17 al miércoles 23.
- División propuesta por día: Navidad $10.000, perros $4.000, elefantes $4.000 y remarketing $3.400, del jueves 17 al martes 22. Navidad se apaga la noche del martes 22 porque las piezas dicen «pedidos hasta el martes 22». El miércoles 23 van $21.400 solo al ganador de la prueba, con la línea «entrega en enero», o se cierra todo el 22 (decide Esperanza).
- Campaña A, Navidad con Papá Noel (objetivo conversaciones de WhatsApp, Cajicá, Chía y Bogotá): N1 a N7. Remarketing: N1, N4, N6 y N7.
- N5 dice "Quedan pocos cupos para el 24": se enciende solo cuando el cupo de Navidad de verdad esté por llenarse, y se apaga cuando se llene.
- Prueba B: conjunto Perros (P1 y P2) y conjunto Elefantes (E1 y E2), mismo presupuesto diario, mismo público, mismas ubicaciones. Se decide a las 72 horas, el domingo 20 en la noche, por costo por conversación iniciada; el ganador se lleva el presupuesto de la prueba.
- Cada pieza la pinta Esperanza a mano. Cuando se llena el cupo de Navidad, los anuncios siguen y la entrega de los pedidos nuevos pasa a enero; se dice en el chat antes de cobrar. Si hay que cambiar la línea de entrega, se edita \`ENTREGA\` en \`datos.js\` y se corre \`node generar.js\`.
- En el destino de WhatsApp, el mensaje de bienvenida debe traer precio, foto y una pregunta ("¿te aparto el cupo?").

## Segmentación: solo Colombia (decisión de David en el comité, 17 de diciembre, 3:55 p. m.)
- La razón: ya llegó una consulta desde Ecuador, y la entrega a domicilio es solo en Cajicá, Chía y Bogotá.
- Vale para los cuatro conjuntos: Navidad, Perros, Elefantes y remarketing. El remarketing también, porque esos públicos personalizados incluyen gente de afuera.
- Ubicación: solo la zona de entrega. Cajicá y Chía con un pin y radio, y Bogotá con un pin y radio que cubra la ciudad. Antes de publicar se mira el mapa: ningún círculo se sale de la Sabana.
- Tipo de ubicación: David pidió "Personas que viven en esta ubicación" y no "viven o estuvieron recientemente". Meta quitó esa opción en 2023 y hoy solo deja "viven o estuvieron recientemente". Si aparece en el menú, se escoge; si no, el cierre lo hacen la zona pequeña, el idioma y la revisión del +57.
- Si aparece "Llegar a más personas con probabilidad de responder" o una casilla de ampliar la ubicación, se deja apagada.
- Perros contra elefantes: el mismo público en los dos conjuntos. Se arma el conjunto Perros, se duplica y en la copia solo se cambian los anuncios.
- Idioma: español.
- Advantage+ audience: la ubicación y el idioma van en "Controles del público", que son límites fijos que Meta no amplía. Edad máxima, sexo e intereses son solo sugerencias: Meta puede salir de ellas, pero nunca de la zona. Si se quiere que mujeres de 45 a 64 también sea fijo, se apaga Advantage+ audience y se usan las opciones del público original.
- WhatsApp y formulario: antes de cotizar o cobrar, revisar que el número que escribe empiece por +57. Si no, se responde con amabilidad que la entrega es solo en Cajicá, Chía y Bogotá. Esos números no se copian a notas, Asana ni hojas compartidas.
`);
  return out.join('\n');
}

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function indexHtml(qa = {}) {
  const fmtLabel = { '4x5': '4:5 · feed', '1x1': '1:1 · feed', '9x16': '9:16 · historias' };
  const secs = CONCEPTOS.map(c => {
    const imgs = FORMATOS.map(f => {
      const n = nombre(c, f), q = qa[n] || {}, a = arte[n] || {};
      const auto = q.errores ? (q.errores.length ? `${q.errores.length} alerta${q.errores.length > 1 ? 's' : ''} automática${q.errores.length > 1 ? 's' : ''}` : 'medición sin alertas') : 'sin medir';
      const ver = a.veredicto || 'pendiente';
      return `<figure class="pz f${f.id}"><a href="png/${n}.png" target="_blank" rel="noopener"><img src="png/${n}.png" loading="lazy" width="${f.w}" height="${f.h}" alt="${esc(c.titulo)}, formato ${fmtLabel[f.id]}"></a>
<figcaption><b>${fmtLabel[f.id]}</b><span>${f.w} × ${f.h} px${q.kb ? ' · ' + q.kb + ' KB' : ''}</span><span class="v ${ver === 'pasa' ? 'ok' : 'no'}">Arte: ${esc(ver)}</span><span class="au">${esc(auto)}</span></figcaption></figure>`;
    }).join('');
    const copyTxt = `TEXTOS PRINCIPALES\n${c.principales.map((p, i) => `${i + 1}. ${p}`).join('\n\n')}\n\nTÍTULOS\n${c.titulos.map((t, i) => `${i + 1}. ${t}`).join('\n')}\n\nDESCRIPCIÓN\n${c.descripcion}\n\nLLAMADA A LA ACCIÓN\n${CTA}`;
    return `<section class="con" id="${c.id}">
 <header class="ch"><span class="tag">${c.id.split('-')[0].toUpperCase()}</span><div><h2>${esc(c.titulo)}</h2><p><b>${esc(c.grupo)}.</b> ${esc(c.idea)}</p></div></header>
 <div class="grid"><div class="pzs">${imgs}</div>
 <aside class="copy"><div class="cphead"><h3>Copy para Meta</h3><button type="button" class="cp" data-t="t-${c.id}">Copiar todo</button></div>
  <pre id="t-${c.id}" hidden>${esc(copyTxt)}</pre>
  <h4>Textos principales</h4><ol>${c.principales.map(p => `<li>${esc(p).replace(/\n/g, '<br>')} <em>${p.length}</em></li>`).join('')}</ol>
  <h4>Títulos</h4><ol>${c.titulos.map(t => `<li>${esc(t)} <em>${t.length}</em></li>`).join('')}</ol>
  <h4>Descripción</h4><p>${esc(c.descripcion)} <em>${c.descripcion.length}</em></p>
  <h4>Llamada a la acción</h4><p>${esc(CTA)}</p>
 </aside></div>
</section>`;
  }).join('\n');
  const total = CONCEPTOS.length * FORMATOS.length;
  return `<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex,nofollow">
<title>Ronda 2 · Navidad, perros y elefantes · Esperanza Arcila · vista previa</title>
<style>
@font-face{font-family:Fraunces;src:url(../assets/fonts/Fraunces.ttf) format('truetype');font-weight:100 900}
@font-face{font-family:Manrope;src:url(../assets/fonts/Manrope.ttf) format('truetype');font-weight:200 800}
@font-face{font-family:Caveat;src:url(../assets/fonts/Caveat.ttf) format('truetype');font-weight:400 700}
:root{--cream:#FBF6EE;--paper:#F4EBDD;--line:#E2D4BF;--ink:#2B1D17;--ink2:#4A3A31;--muted:#6B5A50;--purple:#7A3E9A;--tealD:#0E7C70;--wine:#5C1F2E}
*{box-sizing:border-box;margin:0;padding:0}
body{background:var(--cream);color:var(--ink);font:500 17px/1.55 Manrope,system-ui,sans-serif;-webkit-text-size-adjust:100%}
h1,h2,h3{font-family:Fraunces,Georgia,serif;font-weight:600;font-variation-settings:"SOFT" 100,"WONK" 1;letter-spacing:-.015em;line-height:1.05}
.top{padding:32px clamp(16px,4vw,56px) 24px;border-bottom:1.5px solid var(--line);background:var(--paper)}
.brand{display:flex;align-items:center;gap:12px;font:600 20px/1 Fraunces,serif;margin-bottom:18px}
.brand img{width:40px;height:40px}
h1{font-size:clamp(30px,4.4vw,52px);max-width:20em}
.lead{max-width:62em;margin-top:12px;color:var(--ink2)}
.meta{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}
.meta span{max-width:100%;background:#fff;border:1.5px solid var(--line);border-radius:999px;padding:6px 12px;font-weight:700;font-size:15px}
.meta span.warn{background:#FFF3CF;border-color:#F2B11B}
nav.idx{position:sticky;top:0;z-index:5;background:rgba(251,246,238,.95);backdrop-filter:blur(6px);border-bottom:1.5px solid var(--line);display:flex;gap:6px;overflow-x:auto;padding:10px clamp(12px,4vw,56px);scrollbar-width:none}
nav.idx a{white-space:nowrap;text-decoration:none;color:var(--ink2);font-weight:800;font-size:15px;padding:8px 12px;border-radius:999px;background:#fff;border:1.5px solid var(--line)}
nav.idx a:hover{background:var(--ink);color:var(--cream)}
main{padding:0 clamp(16px,4vw,56px) 60px}
.con{padding:36px 0;border-bottom:1.5px solid var(--line)}
.ch{display:flex;gap:16px;align-items:flex-start;margin-bottom:18px}
.tag{flex:none;font:700 20px/1 Fraunces,serif;background:var(--purple);color:#fff;width:44px;height:44px;border-radius:50%;display:grid;place-items:center}
.ch h2{font-size:clamp(26px,3vw,38px)}
.ch p{color:var(--ink2);margin-top:6px;max-width:52em}
.grid{display:grid;grid-template-columns:minmax(0,1fr) 380px;gap:28px;align-items:start}
.pzs{display:grid;grid-template-columns:1.25fr 1.25fr 1fr;gap:16px;align-items:end}
.pz img{width:100%;height:auto;display:block;border-radius:6px;box-shadow:0 2px 4px rgba(43,29,23,.1),0 18px 36px -18px rgba(43,29,23,.45);background:#ddd}
.pz figcaption{display:flex;flex-direction:column;gap:2px;margin-top:10px;font-size:14px;color:var(--muted)}
.pz figcaption b{font-size:15px;color:var(--ink)}
.v{font-weight:800}.v.ok{color:var(--tealD)}.v.no{color:#B3140B}
.au{font-size:13px}
.copy{background:#fff;border:1.5px solid var(--line);border-radius:16px;padding:18px 20px;position:sticky;top:64px;max-height:calc(100vh - 80px);overflow:auto}
.cphead{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:6px}
.copy h3{font-size:22px}
.copy h4{font:800 13px/1.2 Manrope,sans-serif;color:var(--purple);margin:14px 0 6px;letter-spacing:.02em}
.copy ol{padding-left:20px;display:flex;flex-direction:column;gap:8px}
.copy li,.copy p{font-size:15px;line-height:1.5}
.copy em{font-style:normal;font-size:12px;font-weight:800;color:var(--muted);background:var(--paper);border-radius:6px;padding:1px 6px;margin-left:4px;white-space:nowrap}
.cp{font:800 14px/1 Manrope,sans-serif;background:var(--ink);color:var(--cream);border:0;border-radius:999px;padding:10px 14px;cursor:pointer}
.cp.ok{background:var(--tealD)}
footer{padding:28px clamp(16px,4vw,56px);color:var(--muted);font-size:14px}
a:focus-visible,button:focus-visible{outline:3px solid #3E7CC0;outline-offset:2px}
@media (max-width:1100px){.grid{grid-template-columns:1fr}.copy{position:static;max-height:none}}
@media (max-width:640px){
 body{font-size:16px;overflow-wrap:anywhere}
 .cphead{flex-wrap:wrap}
 .pzs{grid-template-columns:1fr 1fr;gap:12px}
 .pz.f9x16{grid-column:1/-1;max-width:62%;justify-self:center}
}
</style></head>
<body>
<div class="top">
 <div class="brand"><img src="../assets/brand/logo-mark.png" alt="">Esperanza Arcila</div>
 <h1>Ronda 2: Navidad con figuras y prueba perros contra elefantes</h1>
 <p class="lead">${CONCEPTOS.length} conceptos en tres formatos para Meta Ads (${total} imágenes PNG a tamaño real), con el copy de cada anuncio al lado. Pauta del jueves 17 al miércoles 23 de diciembre de 2026, $150.000 en 7 días: Campaña A de Navidad (Árbol, Media Luna y Papá Noel) y Prueba B, perros contra elefantes, que se decide el domingo 20 en la noche. Es un borrador de We Rock para el OK de David y de Esperanza: nada se publica, se pauta ni se envía desde aquí.</p>
 <div class="meta"><span>Árbol y Media Luna $127.500</span><span>Perros $190.000 · Elefantes desde $147.500</span><span>Entrega a domicilio 23 y 24: Cajicá, Chía y Bogotá</span><span>Llamada a la acción: ${esc(CTA)}</span><span>Pedidos hasta el martes 22 a las 6 p. m. · el domicilio se cobra aparte</span></div>
</div>
<nav class="idx" aria-label="Conceptos">${CONCEPTOS.map(c => `<a href="#${c.id}">${c.id.split('-')[0].toUpperCase()} · ${esc(c.titulo)}</a>`).join('')}</nav>
<main>
${secs}
</main>
<footer>Preparado por We Rock. Las imágenes abren a tamaño real al tocarlas. Se regenera con <code>node generar.js</code>.</footer>
<script>
document.querySelectorAll('.cp').forEach(function(b){b.addEventListener('click',function(){
 var t=document.getElementById(b.getAttribute('data-t')).textContent;
 function done(){b.textContent='Copiado';b.classList.add('ok');setTimeout(function(){b.textContent='Copiar todo';b.classList.remove('ok')},1600)}
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(t).then(done,fb)}else fb();
 function fb(){var a=document.createElement('textarea');a.value=t;document.body.appendChild(a);a.select();try{document.execCommand('copy');done()}catch(e){}a.remove()}
})});
</script>
</body></html>
`;
}

module.exports = { copyMd, indexHtml, revisarCopy };
