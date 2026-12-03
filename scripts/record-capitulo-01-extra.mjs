// Escenas extra del capítulo 1: respaldo con ruta amigable y panel post-activación.
import fs from 'node:fs';
import path from 'node:path';
import { chromium } from 'playwright';

const APP = 'http://127.0.0.1:3000';
const OUT = path.resolve('docs/videos/capitulo-01/raw');
const statePath = path.join(OUT, 'state.json');
const BACKUP_DIR = 'C:\\InventarioY\\Respaldos';
fs.mkdirSync(BACKUP_DIR, { recursive: true });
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
    window.addEventListener('mousemove', (e) => { c.style.left = e.clientX + 'px'; c.style.top = e.clientY + 'px'; }, true);
    window.addEventListener('mousedown', () => { c.style.transform = 'translate(-4px,-2px) scale(.86)'; }, true);
    window.addEventListener('mouseup', () => { c.style.transform = 'translate(-4px,-2px) scale(1)'; }, true);
  };
  if (document.body) mount();
  else document.addEventListener('DOMContentLoaded', mount);
};

async function moveClick(page, locator) {
  await locator.scrollIntoViewIfNeeded().catch(() => {});
  const box = await locator.boundingBox();
  if (!box) throw new Error('sin caja');
  const x = box.x + box.width / 2;
  const y = box.y + box.height / 2;
  await page.mouse.move(x, y, { steps: 18 });
  await sleep(350);
  await page.mouse.down();
  await sleep(120);
  await page.mouse.up();
  await sleep(700);
}

const browser = await chromium.launch({ channel: 'chrome', headless: true });

async function scene(name) {
  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    recordVideo: { dir: OUT, size: { width: 1920, height: 1080 } },
    storageState: statePath,
  });
  await context.addInitScript(CURSOR);
  const page = await context.newPage();
  return { context, page, name };
}

async function closeScene(s) {
  const video = s.page.video();
  await s.context.close();
  const p = video ? await video.path() : null;
  if (p) fs.copyFileSync(p, path.join(OUT, `${s.name}.webm`));
  console.log('[raw]', s.name);
}

// 1) Ajustar carpeta de respaldo visible y grabar.
{
  const s = await scene('backup2');
  await s.page.goto(`${APP}/dashboard`, { waitUntil: 'domcontentloaded' });
  await sleep(2500);
  await s.page.evaluate(async (dir) => {
    const token = localStorage.getItem('inventarioy_api_token') || '';
    const session = localStorage.getItem('inventarioy_session_token') || '';
    await fetch('/api/settings', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...(token ? { 'x-inventarioy-token': token } : {}),
        ...(session ? { 'x-inventarioy-session': session } : {}),
      },
      body: JSON.stringify({ key: 'backup_dir', value: dir }),
    });
  }, BACKUP_DIR);
  await s.page.goto(`${APP}/dashboard/settings`, { waitUntil: 'domcontentloaded' });
  await sleep(2800);
  const heading = s.page.getByRole('heading', { name: /Respaldo de Datos/i }).first();
  if (await heading.count().catch(() => 0)) await heading.scrollIntoViewIfNeeded();
  await sleep(1500);
  const btn = s.page.getByRole('button', { name: 'Respaldar ahora' }).first();
  if (await btn.count().catch(() => 0)) {
    await moveClick(s.page, btn);
    await sleep(4500);
  }
  await closeScene(s);
}

// 2) Panel después de activar (sin banner de prueba).
{
  const s = await scene('dashboard-after');
  await s.page.goto(`${APP}/dashboard`, { waitUntil: 'domcontentloaded' });
  await sleep(3000);
  await s.page.mouse.move(900, 430, { steps: 24 });
  await sleep(2200);
  await s.page.mouse.move(1250, 620, { steps: 24 });
  await sleep(2200);
  await closeScene(s);
}

await browser.close();
console.log('[raw] extra listo');
