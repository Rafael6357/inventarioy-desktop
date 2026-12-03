// Graba las escenas reales del capítulo 1 sobre la app (Vite + Fastify demo).
// Salida: docs/videos/capitulo-01/raw/*.webm
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { spawnSync } from 'node:child_process';
import { DatabaseSync } from 'node:sqlite';
import { chromium } from 'playwright';

const APP = 'http://127.0.0.1:3000';
const OUT = path.resolve('docs/videos/capitulo-01/raw');
fs.mkdirSync(OUT, { recursive: true });

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const CURSOR = () => {
  const mount = () => {
    if (document.getElementById('__tutorial_cursor')) return;
    const c = document.createElement('div');
    c.id = '__tutorial_cursor';
    c.style.cssText = 'position:fixed;left:-100px;top:-100px;z-index:2147483647;pointer-events:none;transform:translate(-4px,-2px);transition:transform .08s;filter:drop-shadow(0 1px 2px rgba(0,0,0,.6))';
    c.innerHTML = '<svg width="30" height="34" viewBox="0 0 30 34"><path d="M3 2 L26 18 L15.5 19.5 L21 31 L16.5 33 L11 21.5 L3 28 Z" fill="#fff" stroke="#111" stroke-width="2" stroke-linejoin="round"/></svg>';
    document.body.appendChild(c);
    window.addEventListener('mousemove', (e) => {
      c.style.left = e.clientX + 'px';
      c.style.top = e.clientY + 'px';
    }, true);
    window.addEventListener('mousedown', () => { c.style.transform = 'translate(-4px,-2px) scale(.86)'; }, true);
    window.addEventListener('mouseup', () => { c.style.transform = 'translate(-4px,-2px) scale(1)'; }, true);
  };
  if (document.body) mount();
  else document.addEventListener('DOMContentLoaded', mount);
};

async function moveClick(page, locator) {
  await locator.scrollIntoViewIfNeeded().catch(() => {});
  const box = await locator.boundingBox();
  if (!box) throw new Error('Elemento sin caja para clic');
  const x = box.x + box.width / 2;
  const y = box.y + box.height / 2;
  await page.mouse.move(x, y, { steps: 18 });
  await sleep(350);
  await page.mouse.down();
  await sleep(120);
  await page.mouse.up();
  await sleep(700);
}

async function typeSlow(page, locator, text, delay = 85) {
  await moveClick(page, locator);
  await locator.fill('');
  await page.keyboard.type(text, { delay });
  await sleep(500);
}

async function newScene(browser, name, storageState) {
  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    recordVideo: { dir: OUT, size: { width: 1920, height: 1080 } },
    ...(storageState ? { storageState } : {}),
  });
  await context.addInitScript(CURSOR);
  const page = await context.newPage();
  await page.addInitScript(CURSOR);
  return { context, page, name };
}

async function closeScene(scene) {
  const video = scene.page.video();
  await scene.context.close();
  const p = video ? await video.path() : null;
  if (p) {
    const dest = path.join(OUT, `${scene.name}.webm`);
    fs.copyFileSync(p, dest);
    console.log(`[raw] ${scene.name}: ${dest}`);
  }
}

const browser = await chromium.launch({ channel: 'chrome', headless: true });

// -------- Escena: configuración inicial --------
{
  const s = await newScene(browser, 'setup');
  await s.page.goto(`${APP}/register`, { waitUntil: 'domcontentloaded' });
  await sleep(2200);
  await typeSlow(s.page, s.page.locator('#businessName'), 'Paladar La Cubana');
  await typeSlow(s.page, s.page.locator('#pin'), '2468', 200);
  await typeSlow(s.page, s.page.locator('#confirmPin'), '2468', 200);
  await sleep(700);
  await moveClick(s.page, s.page.getByRole('button', { name: 'Configurar y Comenzar' }));
  await sleep(3200);
  await closeScene(s);
}

// Código de negocio y clave demo (se generan tras el setup).
const dbPath = path.join(os.tmpdir(), 'inventarioy-demo', 'inventarioy.db');
let businessCode = '';
try {
  const db = new DatabaseSync(dbPath, { readOnly: true });
  businessCode = String(db.prepare("SELECT business_code FROM user_session WHERE id='owner'").get()?.business_code || '');
  db.close();
} catch (e) {
  console.log('[warn] no se pudo leer business_code:', e.message);
}
console.log('[demo] business code:', businessCode);
let licenseKey = '';
if (businessCode) {
  const gen = spawnSync('node', ['scripts/generar-licencia.mjs', '--codigo', businessCode, '--meses', '1'], { encoding: 'utf8' });
  const m = (gen.stdout || '').match(/=== CLAVE DE ACTIVACI(?:Ó|O|�"|O)N ===\s*\n\s*([^\n]+)/i);
  licenseKey = (m?.[1] || '').trim();
}
console.log('[demo] license key:', licenseKey ? `${licenseKey.slice(0, 12)}…` : 'NO');

// -------- Escena: inicio de sesión --------
const statePath = path.join(OUT, 'state.json');
{
  const s = await newScene(browser, 'login');
  await s.context.addInitScript(() => localStorage.setItem('inventarioy_logged_out', '1'));
  await s.page.goto(`${APP}/login`, { waitUntil: 'domcontentloaded' });
  await sleep(2200);
  await typeSlow(s.page, s.page.locator('#pin'), '2468', 220);
  await sleep(500);
  await moveClick(s.page, s.page.getByRole('button', { name: 'Iniciar Sesión' }));
  await s.page.waitForURL(/\/dashboard/, { timeout: 60000 }).catch(() => {});
  await sleep(2500);

  // Modal de identificación por PIN (si aparece).
  const dialog = s.page.getByRole('dialog').filter({ hasText: 'Identificación' });
  if (await dialog.count().catch(() => 0)) {
    const input = s.page.locator('input[placeholder="0000"]').first();
    if (await input.count().catch(() => 0)) {
      await typeSlow(s.page, input, '2468', 220);
      const btn = s.page.getByRole('button', { name: 'Identificarse' });
      if (await btn.count().catch(() => 0)) await moveClick(s.page, btn);
      await sleep(2500);
    }
  }
  await s.page.evaluate(() => localStorage.removeItem('inventarioy_logged_out')).catch(() => {});
  await s.context.storageState({ path: statePath });
  await sleep(1200);
  await closeScene(s);
}

// -------- Escena: panel principal --------
{
  const s = await newScene(browser, 'dashboard', statePath);
  await s.page.goto(`${APP}/dashboard`, { waitUntil: 'domcontentloaded' });
  await sleep(3000);
  await s.page.mouse.move(760, 420, { steps: 24 });
  await sleep(2600);
  await s.page.mouse.move(1120, 640, { steps: 24 });
  await sleep(2600);
  await closeScene(s);
}

// -------- Escena: activar licencia --------
{
  const s = await newScene(browser, 'license', statePath);
  await s.page.goto(`${APP}/dashboard`, { waitUntil: 'domcontentloaded' });
  await sleep(2600);
  const openBtn = s.page.getByRole('button', { name: 'Activar licencia' }).first();
  if (await openBtn.count().catch(() => 0)) {
    await moveClick(s.page, openBtn);
    await sleep(1500);
    const keyInput = s.page.locator('input[placeholder="XXXXX XXXXX XXXXX XXXXX"]').first();
    if (licenseKey && await keyInput.count().catch(() => 0)) {
      await typeSlow(s.page, keyInput, licenseKey, 12);
      await sleep(700);
      const act = s.page.getByRole('button', { name: 'Activar', exact: true }).last();
      await moveClick(s.page, act);
      await sleep(4000);
    } else {
      console.log('[warn] no se pudo abrir el modal o falta la clave');
      await sleep(2500);
    }
  } else {
    console.log('[warn] no se encontró el botón Activar licencia');
    await sleep(2500);
  }
  await closeScene(s);
}

// -------- Escena: respaldo --------
{
  const s = await newScene(browser, 'backup', statePath);
  await s.page.goto(`${APP}/dashboard/settings`, { waitUntil: 'domcontentloaded' });
  await sleep(3000);
  const heading = s.page.getByRole('heading', { name: /Respaldo de Datos/i }).first();
  if (await heading.count().catch(() => 0)) await heading.scrollIntoViewIfNeeded();
  await sleep(1800);
  const backupBtn = s.page.getByRole('button', { name: 'Respaldar ahora' }).first();
  if (await backupBtn.count().catch(() => 0)) {
    await moveClick(s.page, backupBtn);
    await sleep(4500);
  } else {
    console.log('[warn] no se encontró Respaldar ahora');
    await sleep(2000);
  }
  await closeScene(s);
}

await browser.close();
console.log('[raw] listo');
