// Saca capturas del sitio construido (npm run build) en escritorio, tablet y celular.
// Uso: node scripts/capturas.mjs   → guarda en ./capturas/
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { extname, join } from 'node:path';

const raiz = new URL('../dist/', import.meta.url).pathname;
const BASE = '';
const tipos = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png' };
const servidor = createServer(async (req, res) => {
  let ruta = decodeURIComponent(req.url.split('?')[0]);
  if (ruta.endsWith('/')) ruta += 'index.html';
  try {
    const datos = await readFile(join(raiz, ruta));
    res.writeHead(200, { 'content-type': tipos[extname(ruta)] ?? 'application/octet-stream' });
    res.end(datos);
  } catch { res.writeHead(404); res.end(); }
}).listen(4329);

await mkdir('capturas', { recursive: true });
const navegador = await chromium.launch();
const tamanos = [['escritorio', 1440, 900], ['tablet', 820, 1180], ['celular', 390, 844]];
const errores = [];
for (const [nombre, w, h] of tamanos) {
  const pagina = await navegador.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  pagina.on('console', (m) => m.type() === 'error' && errores.push(`${nombre}: ${m.text()}`));
  pagina.on('requestfailed', (r) => errores.push(`${nombre}: falló ${r.url()}`));
  await pagina.goto('http://127.0.0.1:4329/', { waitUntil: 'networkidle' });
  // Bajar hasta el final para que carguen las fotos diferidas.
  await pagina.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) { scrollTo(0, y); await new Promise((r) => setTimeout(r, 120)); }
    scrollTo(0, 0);
  });
  await pagina.waitForTimeout(1500);
  const desborde = await pagina.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  if (desborde > 0) errores.push(`${nombre}: scroll horizontal de ${desborde}px`);
  await pagina.screenshot({ path: `capturas/${nombre}-arriba.png` });
  await pagina.screenshot({ path: `capturas/${nombre}-completa.png`, fullPage: true });
  await pagina.close();
}
await navegador.close();
servidor.close();
console.log(errores.length ? errores.join('\n') : 'Sin errores ni scroll horizontal.');
