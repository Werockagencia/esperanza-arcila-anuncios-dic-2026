// Ronda 2 (Navidad con figuras y prueba perros contra elefantes). Genera: html/ (fuente de cada pieza), png/ (exportados con Chrome sin cabeza),
// qa.json (medición automática de cada pieza), copy.md e index.html.
// Uso: node generar.js            todo
//      node generar.js a d        solo los conceptos cuyo id empieza por "a" o "d" (más copy.md e index.html)
//      node generar.js --sin-png  solo html, copy.md e index.html
// No necesita npm install: usa Chrome instalado y módulos de Node.
const fs = require('fs'), path = require('path'), os = require('os');
const { execFile } = require('child_process');
const { FECHA, VERSION, CONCEPTOS, FORMATOS, CTA } = require('./datos');
const { pieza } = require('./piezas');
const { piezaNavidad } = require('./navidad');

const ROOT = __dirname;
const CHROME = ['C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome'].find(p => fs.existsSync(p));
const args = process.argv.slice(2);
const sinPng = args.includes('--sin-png');
const filtro = args.filter(a => !a.startsWith('--'));

const nombre = (c, f) => `esperanza_ad-r2-${c.id}-${c.slug}_${FECHA}_${c.v2 ? 'v2' : VERSION}_${f.id}`;

// medición dentro de la página: tamaño mínimo de letra, márgenes, texto sobre foto, choques de texto, láminas 3:4
const QA_JS = `
document.fonts.ready.then(()=>{setTimeout(()=>{
 const ad=document.querySelector('.ad'),A=ad.getBoundingClientRect(),W=A.width,H=A.height,story=ad.classList.contains('f916');
 const out={minFont:999,errores:[],avisos:[]};const zb=ad.dataset.zona==='reels'?1250:1670;
 const cards=[...ad.querySelectorAll('[data-qa=card]')].map(c=>{const r=c.getBoundingClientRect(),img=c.querySelector('img');
   const ratio=img.naturalWidth/img.naturalHeight;
   if(Math.abs(r.height-r.width*4/3)>1.5)out.errores.push('lámina no es 3:4: '+img.getAttribute('src'));
   if(Math.abs(ratio-0.75)>0.01)out.avisos.push('foto con proporción '+ratio.toFixed(3)+' (se muestra completa, sin recorte): '+img.getAttribute('src'));
   if(r.left<0||r.top<0||r.right>W+0.5||r.bottom>H+0.5)out.errores.push('lámina fuera del lienzo: '+img.getAttribute('src'));
   if(story&&(r.top<250||r.bottom>1670))out.avisos.push('lámina fuera de la zona segura 9:16: '+img.getAttribute('src'));
   return {r,src:img.getAttribute('src')}});
 const blocks=[];const tw=document.createTreeWalker(ad,NodeFilter.SHOW_TEXT);let n;
 while(n=tw.nextNode()){if(!n.textContent.trim())continue;const p=n.parentElement;if(p.closest('[data-qa=card]'))continue;
  const fs=parseFloat(getComputedStyle(p).fontSize);out.minFont=Math.min(out.minFont,fs);
  if(fs<36)out.errores.push('letra de '+fs+' px: "'+n.textContent.trim().slice(0,40)+'"');
  const rg=document.createRange();rg.selectNodeContents(n);
  const cs=getComputedStyle(p);const cx=(window.__c=window.__c||document.createElement('canvas').getContext('2d'));cx.font=cs.fontStyle+' '+cs.fontWeight+' '+cs.fontSize+' '+cs.fontFamily;const mt=cx.measureText(n.textContent.trim());
  const dTop=Math.max(0,mt.fontBoundingBoxAscent-mt.actualBoundingBoxAscent),dBot=Math.max(0,mt.fontBoundingBoxDescent-mt.actualBoundingBoxDescent);
  for(const r of rg.getClientRects()){if(r.width<1)continue;const b={l:r.left-A.left,t:r.top-A.top+dTop,r:r.right-A.left,b:r.bottom-A.top-dBot,txt:n.textContent.trim().slice(0,30),el:p.closest('.ad>*')};
   blocks.push(b);
   if(b.l<60||b.r>W-60)out.errores.push('texto a menos de 60 px del borde: "'+b.txt+'" ('+Math.round(b.l)+' a '+Math.round(b.r)+')');
   if(!story&&(b.t<24||b.b>H-24))out.errores.push('texto pegado al borde vertical: "'+b.txt+'"');
   if(story&&(b.t<250||b.b>zb))out.errores.push('texto fuera de la zona segura 9:16: "'+b.txt+'" ('+Math.round(b.t)+' a '+Math.round(b.b)+')');
   for(const c of cards){const x=Math.min(b.r,c.r.right)-Math.max(b.l,c.r.left),y=Math.min(b.b,c.r.bottom)-Math.max(b.t,c.r.top);
    if(x>2&&y>2)out.errores.push('texto encima de una foto: "'+b.txt+'"')}}}
 for(let i=0;i<blocks.length;i++)for(let j=i+1;j<blocks.length;j++){const a=blocks[i],b=blocks[j];if(a.el===b.el)continue;
  const x=Math.min(a.r,b.r)-Math.max(a.l,b.l),y=Math.min(a.b,b.b)-Math.max(a.t,b.t);
  if(x>2&&y>2)out.errores.push('choque de textos: "'+a.txt+'" con "'+b.txt+'"')}
 for(let i=0;i<cards.length;i++)for(let j=i+1;j<cards.length;j++){const a=cards[i].r,b=cards[j].r;
  const x=Math.min(a.right,b.right)-Math.max(a.left,b.left),y=Math.min(a.bottom,b.bottom)-Math.max(a.top,b.top);
  if(x>1&&y>1)out.errores.push('láminas encimadas: '+cards[i].src+' y '+cards[j].src)}
 const s=document.createElement('script');s.type='application/json';s.id='qa';s.textContent=JSON.stringify(out);document.body.appendChild(s);
},150)});`;

function html(c, f) {
  const p = c.v2 ? piezaNavidad(c, f) : pieza(c, f.cls);
  const extra = c.v2 ? '\n<link rel="stylesheet" href="../assets/navidad.css">' : '';
  const zona = c.v2 && f.cls === 'f916' ? ' data-zona="reels"' : '';
  return `<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8"><title>${c.titulo} · ${f.id}</title>
<link rel="stylesheet" href="../assets/ronda2.css">${extra}
<style>html,body{width:${f.w}px;height:${f.h}px}</style></head>
<body><div class="ad ${f.cls}${p.cls ? ' ' + p.cls : ''}"${zona} style="background:${p.bg};${Object.entries(p.vars).map(([k, v]) => k + ':' + v).join(';')}">${p.html}</div>
<script>${QA_JS}</script></body></html>
`;
}

function chrome(extra, url, w, h) {
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'ea-ads-'));
  const a = ['--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=1', '--no-first-run', '--no-default-browser-check',
    '--disable-extensions', `--user-data-dir=${prof}`, `--window-size=${w},${h}`, '--virtual-time-budget=6000', '--run-all-compositor-stages-before-draw', ...extra, url];
  return new Promise((res, rej) => execFile(CHROME, a, { maxBuffer: 64 << 20, timeout: 90000 }, (err, stdout) => {
    try { fs.rmSync(prof, { recursive: true, force: true }); } catch (e) { }
    err ? rej(err) : res(stdout);
  }));
}

function pngSize(file) {
  const b = fs.readFileSync(file);
  return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
}

async function pool(items, n, fn) {
  const q = items.slice(); const run = async () => { while (q.length) await fn(q.shift()); };
  await Promise.all(Array.from({ length: n }, run));
}

async function main() {
  fs.mkdirSync(path.join(ROOT, 'html'), { recursive: true });
  fs.mkdirSync(path.join(ROOT, 'png'), { recursive: true });
  const jobs = [];
  for (const c of CONCEPTOS) {
    if (filtro.length && !filtro.some(x => c.id.startsWith(x))) continue;
    for (const f of FORMATOS) {
      const name = nombre(c, f);
      fs.writeFileSync(path.join(ROOT, 'html', name + '.html'), html(c, f));
      jobs.push({ c, f, name });
    }
  }
  const qaFile = path.join(ROOT, 'qa.json');
  const qa = fs.existsSync(qaFile) ? JSON.parse(fs.readFileSync(qaFile, 'utf8')) : {};
  if (!sinPng) {
    if (!CHROME) throw new Error('No encontré chrome.exe');
    await pool(jobs, 4, async j => {
      const url = 'file:///' + path.join(ROOT, 'html', j.name + '.html').replace(/\\/g, '/').replace(/ /g, '%20');
      const out = path.join(ROOT, 'png', j.name + '.png');
      const dom = await chrome(['--dump-dom'], url, j.f.w, j.f.h);
      const m = dom.match(/<script type="application\/json" id="qa">([\s\S]*?)<\/script>/);
      const r = m ? JSON.parse(m[1]) : { errores: ['sin medición (la página no terminó de cargar)'] };
      await chrome([`--screenshot=${out}`], url, j.f.w, j.f.h);
      const sz = pngSize(out);
      if (sz.w !== j.f.w || sz.h !== j.f.h) r.errores.push(`PNG de ${sz.w}×${sz.h}, se esperaba ${j.f.w}×${j.f.h}`);
      r.kb = Math.round(fs.statSync(out).size / 1024);
      qa[j.name] = r;
      console.log((r.errores.length ? 'REVISAR ' : 'ok      ') + j.name + `  (${r.kb} KB, letra mínima ${r.minFont} px)` + (r.errores.length ? '\n   ' + r.errores.join('\n   ') : ''));
    });
    fs.writeFileSync(qaFile, JSON.stringify(qa, null, 1));
  }
  fs.writeFileSync(path.join(ROOT, 'copy.md'), require('./salidas').copyMd());
  fs.writeFileSync(path.join(ROOT, 'index.html'), require('./salidas').indexHtml(qa));
  console.log(`listo: ${jobs.length} piezas${sinPng ? ' (sin PNG)' : ''}, copy.md e index.html`);
}

module.exports = { nombre, html, chrome };
if (require.main === module) main().catch(e => { console.error(e); process.exit(1); });
