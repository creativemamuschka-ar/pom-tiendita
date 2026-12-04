// Capturas de las dos variantes de sets (pop-up y página aparte).
import { createRequire } from 'node:module';
const { chromium } = createRequire(import.meta.url)('playwright');
import { createServer } from 'node:http';
import { readFile, mkdir } from 'node:fs/promises';
import { extname, join } from 'node:path';
const raiz = new URL('../dist/', import.meta.url).pathname;
const tipos = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.webp': 'image/webp', '.jpg': 'image/jpeg' };
const srv = createServer(async (req, res) => {
  let r = decodeURIComponent(req.url.split('?')[0]).replace('/pom-tiendita', '');
  if (r.endsWith('/')) r += 'index.html';
  try { const d = await readFile(join(raiz, r)); res.writeHead(200, { 'content-type': tipos[extname(r)] ?? 'application/octet-stream' }); res.end(d); } catch { res.writeHead(404); res.end(); }
}).listen(4330);
await mkdir('capturas', { recursive: true });
const b = await chromium.launch();
const errores = [];
for (const [n, w, h] of [['escritorio', 1440, 900], ['celular', 390, 844]]) {
  const p = await b.newPage({ viewport: { width: w, height: h } });
  p.on('console', (m) => m.type() === 'error' && errores.push(`${n}: ${m.text()}`));
  p.on('response', (r) => r.status() >= 400 && errores.push(`${n}: ${r.status()} ${r.url()}`));
  await p.goto('http://127.0.0.1:4330/pom-tiendita/', { waitUntil: 'networkidle' });
  await p.locator('[data-abrir="set-navidad"]').scrollIntoViewIfNeeded();
  await p.screenshot({ path: `capturas/sets-${n}-tarjetas.png` });
  await p.locator('[data-abrir="set-navidad"]').click();
  await p.waitForTimeout(700);
  if (!(await p.locator('dialog#set-navidad[open]').count())) errores.push(`${n}: el pop-up no abrió`);
  if (!p.url().endsWith('#set-navidad')) errores.push(`${n}: la dirección no cambió`);
  await p.locator('dialog#set-navidad [data-ir="2"]').click();
  await p.waitForTimeout(700);
  await p.screenshot({ path: `capturas/sets-${n}-popup.png` });
  await p.keyboard.press('Escape');
  await p.waitForTimeout(400);
  if (await p.locator('dialog[open]').count()) errores.push(`${n}: Escape no cerró`);
  await p.goto('http://127.0.0.1:4330/pom-tiendita/#set-baby-shower', { waitUntil: 'networkidle' });
  await p.waitForTimeout(600);
  if (!(await p.locator('dialog#set-baby-shower[open]').count())) errores.push(`${n}: el enlace directo no abrió el set`);
  await p.goto('http://127.0.0.1:4330/pom-tiendita/prueba-pagina/', { waitUntil: 'networkidle' });
  await p.locator('a[href$="/sets/set-navidad/"]').click();
  await p.waitForLoadState('networkidle');
  await p.screenshot({ path: `capturas/sets-${n}-pagina.png`, fullPage: true });
  const desborde = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  if (desborde > 0) errores.push(`${n}: scroll horizontal en página de set`);
  await p.close();
}
await b.close(); srv.close();
console.log(errores.length ? errores.join('\n') : 'Todo OK');
