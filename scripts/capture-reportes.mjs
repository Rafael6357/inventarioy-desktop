import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const APP = 'http://127.0.0.1:3000';
const STATE = path.resolve('docs/videos/capitulo-01/raw/state.json');
const OUT = path.resolve('docs/videos/capitulo-12/shots');
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const browser = await chromium.launch({ channel: 'chrome', headless: true });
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
await page.goto(APP + '/dashboard/sales', { waitUntil: 'domcontentloaded' });
await sleep(3000);
await page.locator('button').filter({ hasText: 'Arroz grano largo' }).first().click();
await sleep(600);
await page.getByRole('button', { name: 'Agregar Venta' }).first().click();
await sleep(1400);
const preview = page.locator('.modal-backdrop').filter({ hasText: 'Resumen de Venta' });
const pay = preview.locator('input[placeholder="0.00"]:visible').first();
if (await pay.count()) await pay.fill('180');
await sleep(400);
await preview.getByRole('button', { name: 'Confirmar Venta' }).click();
await sleep(4000);
await page.keyboard.press('Escape').catch(() => {});
await sleep(600);
const close = page.getByRole('button', { name: 'Cerrar', exact: true }).first();
if (await close.count()) await close.click().catch(() => {});
await sleep(700);

// Navegación SPA para conservar las ventas en memoria.
const chartsLink = page.locator('a[href="/dashboard/charts"]').first();
if (await chartsLink.count()) await chartsLink.click({ force: true }).catch(() => {});
await page.evaluate(() => {
  window.history.pushState({}, '', '/dashboard/charts');
  window.dispatchEvent(new PopStateEvent('popstate'));
});
await sleep(2500);
console.log('URL tras gráficos:', page.url());
await page.screenshot({ path: path.join(OUT, 'graficos.png') });
console.log('[shot] gráficos');

const analysisLink = page.locator('a[href="/dashboard/analysis"]').first();
if (await analysisLink.count()) await analysisLink.click({ force: true }).catch(() => {});
await page.evaluate(() => {
  window.history.pushState({}, '', '/dashboard/analysis');
  window.dispatchEvent(new PopStateEvent('popstate'));
});
await sleep(2500);
await page.screenshot({ path: path.join(OUT, 'analisis.png') });
console.log('[shot] análisis');

await context.close();
await browser.close();
