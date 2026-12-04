import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const APP = 'http://127.0.0.1:3000';
const STATE = path.resolve('docs/videos/capitulo-01/raw/state.json');
const OUT = path.resolve('docs/videos/curso-completo/shots');
fs.mkdirSync(OUT, { recursive: true });
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const browser = await chromium.launch({ channel: 'chrome', headless: true });

async function shot(name, url, action) {
  const context = await browser.newContext({ viewport: { width: 1920, height: 1080 }, storageState: STATE });
  await context.addInitScript(() => {
    try {
      const raw = localStorage.getItem('inventarioy_user');
      if (raw) {
        const u = JSON.parse(raw);
        u.usdEnabled = 1; u.usdRate = 75; u.cupTransferEnabled = 1; u.eurEnabled = 1; u.eurRate = 110; u.zelleEnabled = 1; u.zelleRate = 75;
        localStorage.setItem('inventarioy_user', JSON.stringify(u));
      }
    } catch { /* ignore */ }
  });
  const page = await context.newPage();
  try {
    await page.goto(APP + url, { waitUntil: 'domcontentloaded', timeout: 60000 });
    await sleep(2800);
    if (action) await action(page);
    await sleep(700);
    await page.screenshot({ path: path.join(OUT, `${name}.png`) });
    console.log('[shot]', name);
  } catch (e) {
    console.log('[warn]', name, e.message);
    await page.screenshot({ path: path.join(OUT, `${name}.png`) }).catch(() => {});
  } finally {
    await context.close();
  }
}

function hrTab(label) {
  return async (p) => {
    const btn = p.getByRole('button', { name: new RegExp(label, 'i') }).first();
    if (await btn.count()) await btn.click();
    await sleep(1600);
  };
}

await shot('hr-personal', '/dashboard/hr');
await shot('hr-departamentos', '/dashboard/hr', hrTab('Deptos'));
await shot('hr-nomina', '/dashboard/hr', hrTab('Nóm|Nom'));
await shot('hr-prestamos', '/dashboard/hr', hrTab('Deduc'));
await shot('hr-liquidaciones', '/dashboard/hr', hrTab('Liq'));
await shot('hr-documentos', '/dashboard/hr', hrTab('Docs'));
await shot('hr-impuestos', '/dashboard/hr', hrTab('Imp'));
await shot('consumo', '/dashboard/consumption');
await shot('filtrado', '/dashboard/filtered');
await shot('acciones', '/dashboard/action-logs');
await shot('cuentas', '/dashboard/sales', async (p) => {
  const btn = p.getByRole('button', { name: /Clientes Pendientes/i }).first();
  if (await btn.count()) await btn.click();
  await sleep(1200);
});
await shot('config-general', '/dashboard/settings', async (p) => {
  await p.evaluate(() => window.scrollTo(0, 0));
  await sleep(800);
});
await shot('config-ventas', '/dashboard/settings', async (p) => {
  const h = p.getByRole('heading', { name: /Ventas y Punto de Venta|Ventas/i }).first();
  if (await h.count()) await h.scrollIntoViewIfNeeded();
  await sleep(800);
});
await shot('config-turnos', '/dashboard/settings', async (p) => {
  const h = p.getByRole('heading', { name: /Turnos/i }).first();
  if (await h.count()) await h.scrollIntoViewIfNeeded();
  await sleep(800);
});
await shot('config-alertas', '/dashboard/settings', async (p) => {
  const h = p.getByRole('heading', { name: /Alertas/i }).first();
  if (await h.count()) await h.scrollIntoViewIfNeeded();
  await sleep(800);
});

await browser.close();
console.log('[shots] curso completo listo');
