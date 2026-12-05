import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { curso } from './curso-capitulos.mjs';

const ROOT = process.cwd();
const FF = path.join(ROOT, 'tools/ffmpeg/ffmpeg-9.1-essentials_build/bin/ffmpeg.exe');
const FP = path.join(ROOT, 'tools/ffmpeg/ffmpeg-9.1-essentials_build/bin/ffprobe.exe');
const base = path.join(ROOT, 'docs/videos/curso-extendido');
const probe = (f) => Number(JSON.parse(spawnSync(FP, ['-v', 'error', '-show_entries', 'format=duration', '-of', 'json', f], { encoding: 'utf8' }).stdout).format.duration);
const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;

let total = 0;
const rows = [];
for (const ch of curso) {
  const id = String(ch.num).padStart(2, '0');
  const dir = path.join(base, `capitulo-${id}`);
  const mp4 = path.join(dir, `InventarioY-Curso-Extendido-${id}.mp4`);
  if (!fs.existsSync(mp4)) continue;
  const dur = probe(mp4);
  total += dur;
  const lines = [`# Capítulo ${ch.num} — ${ch.title}`, '', `**Duración:** ${mmss(dur)}`, `**Video:** \`InventarioY-Curso-Extendido-${id}.mp4\``, `**Miniatura:** \`thumbnail.jpg\``, '', '## Objetivos', '', ...ch.topics.map((t) => `- ${t}`), '', '## Escenas', ''];
  ch.scenes.forEach((s, i) => lines.push(`### ${i + 1}. ${s.image}`, '', s.text, ''));
  lines.push('## Resumen', '', `Recuerde: ${ch.topics.join(', ')}.`, '');
  fs.writeFileSync(path.join(dir, 'guion.md'), lines.join('\n'), 'utf8');
  const slide = path.join(dir, 'slides/00-opening.png');
  if (fs.existsSync(slide)) spawnSync(FF, ['-y', '-i', slide, '-q:v', '2', path.join(dir, 'thumbnail.jpg')], { encoding: 'utf8' });
  rows.push(`| ${ch.num} | ${ch.title} | ${mmss(dur)} | [MP4](capitulo-${id}/InventarioY-Curso-Extendido-${id}.mp4) | [Guion](capitulo-${id}/guion.md) |`);
  console.log(`[doc] ${id} ${mmss(dur)}`);
}

const readme = `# InventarioY — Curso completo extendido (32 capítulos)

Curso extendido para operar, configurar, administrar y analizar InventarioY con criterio profesional.
Datos demo: **Paladar La Cubana**. Voz Piper \`es_MX-claude-high\`, subtítulos ASS y capturas reales sin recorte.

**Duración total:** ${mmss(total)}

| # | Capítulo | Duración | Video | Guion |
|---|---|---|---|---|
${rows.join('\n')}

## Bloques

- **1–4:** puesta en marcha, configuración, licencia y respaldo.
- **5–11:** almacén, inventario, importación, movimientos, tránsito, recetas y consumo.
- **12–20:** punto de venta, pagos, tipos de venta, cuentas pendientes, devoluciones, caja, cierres y precios.
- **21–26:** mesas, cocina, centro filtrado, análisis, gráficos y reportes.
- **27–29:** RRHH: personal, nómina, préstamos, liquidaciones y exportes.
- **30–32:** configuración avanzada, multi-caja y seguridad/auditoría.

## Especificaciones

- 1920×1080, 30 fps, H.264, audio AAC.
- Capturas completas, sin zoom ni recorte.
- Subtítulos ASS: Segoe UI Semibold 54 px, blanco, contorno carbón, sombra suave.
- Archivos \`.srt\` para YouTube/Facebook.
- Miniaturas listas para portada.
`;
fs.writeFileSync(path.join(base, 'README.md'), readme, 'utf8');

const checklist = `# Checklist de aprendizaje — Curso completo InventarioY

Marque cada tarea cuando pueda realizarla sin ayuda.

## Puesta en marcha
- [ ] Instalar la app y abrirla sin internet.
- [ ] Configurar negocio, PIN y datos del ticket.
- [ ] Activar/renovar licencia y reconocer el modo restringido.
- [ ] Crear y restaurar un respaldo.

## Inventario
- [ ] Crear producto individual y materia prima con unidad y costo correctos.
- [ ] Importar CSV/Excel y corregir errores de vista previa.
- [ ] Registrar entrada, salida, merma y ajuste.
- [ ] Controlar disponible, tránsito y devoluciones a tránsito.
- [ ] Crear receta, calcular porciones y venderla.
- [ ] Revisar Consumo y Centro Filtrado.

## Ventas
- [ ] Vender con búsqueda, escáner y carrito.
- [ ] Aplicar descuentos por ítem y general.
- [ ] Cobrar efectivo, transferencia, USD y EUR con validaciones.
- [ ] Usar los cuatro tipos de venta y delivery.
- [ ] Crear, cobrar y cancelar cuentas pendientes/Cuenta Casa.
- [ ] Registrar devolución con reposición y merma.
- [ ] Anular una venta con motivo.
- [ ] Cuadrar caja y cerrar turno; usar doble turno.
- [ ] Configurar listas de precios y cobro USD.

## Cocina y análisis
- [ ] Crear mesas, enviar/cargar comanda y agregar ítems sin duplicar.
- [ ] Operar Cocina desde otra PC/tablet y cobrar la mesa.
- [ ] Leer Análisis, auditoría, rotación y gráficos.
- [ ] Generar reportes PDF/Excel.

## RRHH
- [ ] Registrar empleado, departamento y documentos.
- [ ] Captar pre-nómina, generar y aplicar nómina.
- [ ] Registrar préstamo/deducción y calcular liquidación.
- [ ] Exportar nómina, TA-6 y TSS.

## Administración
- [ ] Configurar monedas, ticket, alertas y QR del menú.
- [ ] Crear cajas y conectar tablets en la red local.
- [ ] Crear roles, PIN y validar permisos.
- [ ] Revisar Registro de Acciones y auditoría.

**Meta:** completar el 100 % de las tareas sin asistencia.
`;
fs.writeFileSync(path.join(base, 'CHECKLIST-APRENDIZAJE.md'), checklist, 'utf8');
console.log(`[docs] total ${mmss(total)}`);
