// Captura pantallas reales de la app para los capítulos 2–12.
// Salida: docs/videos/capitulo-XX/shots/*.png
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const APP = 'http://127.0.0.1:3000';
const STATE = path.resolve('docs/videos/capitulo-01/raw/state.json');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const SHOTS = [
  // Capítulo 2
  ['02', 'almacen', '/dashboard', null],
  ['02', 'inventario', '/dashboard/inventory', null],
  // Capítulo 3
  ['03', 'importar', '/dashboard/inventory', async (p) => {
    await p.getByRole('button', { name: /Importar inventario/i }).first().click();
    await sleep(1200);
  }],
  // Capítulo 4
  ['04', 'movimientos', '/dashboard/movements', null],
  ['04', 'transito', '/dashboard/transit', null],
  // Capítulo 5
  ['05', 'pos', '/dashboard/sales', null],
  ['05', 'pos-carrito', '/dashboard/sales', async (p) => {
    for (const name of ['Arroz grano largo', 'Pollo en piezas', 'Cerveza nacional']) {
      await p.locator('button').filter({ hasText: name }).first().click().catch(() => {});
      await sleep(450);
    }
    await sleep(900);
  }],
  ['05', 'pos-pago', '/dashboard/sales', async (p) => {
    await p.locator('button').filter({ hasText: 'Arroz grano largo' }).first().click();
    await p.locator('button').filter({ hasText: 'Pollo en piezas' }).first().click();
    await sleep(500);
    await p.getByRole('button', { name: 'Agregar Venta' }).first().click();
    await sleep(1400);
  }],
  // Capítulo 6
  ['06', 'listas', '/dashboard/settings', async (p) => {
    const h = p.getByRole('heading', { name: /Listas de precios/i }).first();
    if (await h.count()) await h.scrollIntoViewIfNeeded();
    await sleep(900);
  }],
  ['06', 'precios-producto', '/dashboard', async (p) => {
    const btn = p.getByTitle(/Editar parámetros/i).first();
    if (await btn.count()) await btn.click();
    await sleep(1400);
  }],
  ['06', 'usd', '/dashboard/sales', async (p) => {
    await p.locator('button').filter({ hasText: 'Arroz grano largo' }).first().click();
    await sleep(500);
    await p.getByRole('button', { name: 'Agregar Venta' }).first().click();
    await sleep(1200);
    const cb = p.locator('#charge_in_usd');
    if (await cb.count()) await cb.check().catch(() => {});
    await sleep(900);
  }],
  // Capítulo 7
  ['07', 'cierres', '/dashboard/closings', null],
  ['07', 'caja', '/dashboard/sales', async (p) => {
    const btn = p.getByRole('button', { name: /^Caja$/ }).first();
    if (await btn.count()) await btn.click();
    await sleep(1200);
  }],
  ['07', 'cierre', '/dashboard/sales', async (p) => {
    const btn = p.getByRole('button', { name: /Cierre de Caja/i }).first();
    if (await btn.count()) await btn.click();
    await sleep(1400);
  }],
  // Capítulo 8
  ['08', 'recetas', '/dashboard/recipes', null],
  // Capítulo 9
  ['09', 'mesas', '/dashboard/settings', async (p) => {
    const h = p.getByRole('heading', { name: /Mesas/i }).first();
    if (await h.count()) await h.scrollIntoViewIfNeeded();
    await sleep(900);
  }],
  ['09', 'comanda', '/dashboard/sales', async (p) => {
    const sel = p.locator('#table_select');
    if (await sel.count()) await sel.selectOption({ index: 1 }).catch(() => {});
    await sleep(700);
    await p.locator('button').filter({ hasText: 'Arroz grano largo' }).first().click().catch(() => {});
    await sleep(900);
  }],
  ['09', 'cocina', '/dashboard/cocina', null],
  // Capítulo 10
  ['10', 'acceso', '/dashboard/settings', async (p) => {
    const h = p.getByRole('heading', { name: /Control de Acceso/i }).first();
    if (await h.count()) await h.scrollIntoViewIfNeeded();
    await sleep(900);
  }],
  ['10', 'pin-nuevo', '/dashboard/settings', async (p) => {
    const h = p.getByRole('heading', { name: /Control de Acceso/i }).first();
    if (await h.count()) await h.scrollIntoViewIfNeeded();
    const btn = p.getByRole('button', { name: /Agregar Nuevo PIN/i }).first();
    if (await btn.count()) await btn.click();
    await sleep(1200);
  }],
  // Capítulo 11
  ['11', 'cajas', '/dashboard/settings', async (p) => {
    const h = p.getByRole('heading', { name: /Puntos de Venta \(Cajas\)/i }).first();
    if (await h.count()) await h.scrollIntoViewIfNeeded();
    await sleep(900);
  }],
  ['11', 'menu-qr', '/dashboard/settings', async (p) => {
    const h = p.getByRole('heading', { name: /Menú digital|Menú/i }).first();
    if (await h.count()) await h.scrollIntoViewIfNeeded();
    await sleep(900);
  }],
  // Capítulo 12
  ['12', 'respaldo', '/dashboard/settings', async (p) => {
    const h = p.getByRole('heading', { name: /Respaldo de Datos/i }).first();
    if (await h.count()) await h.scrollIntoViewIfNeeded();
    await sleep(900);
  }],
  ['12', 'graficos', '/dashboard/charts', null],
  ['12', 'analisis', '/dashboard/analysis', null],
];

const browser = await chromium.launch({ channel: 'chrome', headless: true });
let lastChapter = '';
for (const [chapter, name, url, action] of SHOTS) {
  if (chapter !== lastChapter) {
    fs.mkdirSync(path.resolve(`docs/videos/capitulo-${chapter}/shots`), { recursive: true });
    lastChapter = chapter;
  }
  const context = await browser.newContext({ viewport: { width: 1920, height: 1080 }, storageState: STATE });
  await context.addInitScript(() => {
    try {
      const raw = localStorage.getItem('inventarioy_user');
      if (raw) {
        const u = JSON.parse(raw);
        u.usdEnabled = 1; u.usdRate = 75; u.cupTransferEnabled = 1;
        localStorage.setItem('inventarioy_user', JSON.stringify(u));
      }
    } catch { /* ignore */ }
  });
  const page = await context.newPage();
  try {
    await page.goto(APP + url, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await sleep(2600);
    if (action) await action(page);
    await sleep(700);
    const dest = path.resolve(`docs/videos/capitulo-${chapter}/shots/${name}.png`);
    await page.screenshot({ path: dest });
    console.log(`[shot] ${chapter}/${name}`);
  } catch (e) {
    console.log(`[warn] ${chapter}/${name}: ${e.message}`);
    try {
      const dest = path.resolve(`docs/videos/capitulo-${chapter}/shots/${name}.png`);
      await page.screenshot({ path: dest });
    } catch { /* ignore */ }
  } finally {
    await context.close();
  }
}
await browser.close();
console.log('[shots] listo');
