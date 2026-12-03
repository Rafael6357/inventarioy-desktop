// Genera guiones legibles y miniaturas para los capítulos 1–12.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { chapters } from './serie-capitulos.mjs';
import { extras } from './serie-extras.mjs';

const ROOT = process.cwd();
const FF = path.join(ROOT, 'tools/ffmpeg/ffmpeg-9.1-essentials_build/bin/ffmpeg.exe');
const FP = path.join(ROOT, 'tools/ffmpeg/ffmpeg-9.1-essentials_build/bin/ffprobe.exe');
const probe = (file) => Number(JSON.parse(spawnSync(FP, ['-v', 'error', '-show_entries', 'format=duration', '-of', 'json', file], { encoding: 'utf8' }).stdout).format.duration);
const mmss = (s) => `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}`;

// Capítulo 1 (tiene guion propio).
const ch1 = path.join(ROOT, 'docs/videos/capitulo-01');
if (fs.existsSync(path.join(ch1, 'InventarioY-Capitulo-01.mp4'))) {
  const dur = probe(path.join(ch1, 'InventarioY-Capitulo-01.mp4'));
  const md = `# Capítulo 1 — Instalación, primer uso y activación

**Duración real:** ${mmss(dur)}
**Video:** \`InventarioY-Capitulo-01.mp4\`
**Guion de producción:** \`../../01-instalacion-primer-uso-guion.md\`
**Miniatura:** \`thumbnail.jpg\`

El guion completo, escenas, textos y subtítulos está en el archivo de producción del capítulo 1.
`;
  fs.writeFileSync(path.join(ch1, 'guion.md'), md, 'utf8');
}

for (const ch of chapters) {
  const base = path.join(ROOT, 'docs/videos', `capitulo-${ch.id}`);
  const final = path.join(base, `InventarioY-Capitulo-${ch.id}.mp4`);
  if (!fs.existsSync(final)) continue;
  const dur = probe(final);
  const shots = [...ch.scenes, ...((extras[ch.num]?.shots) || [])];
  const lines = [
    `# Capítulo ${ch.num} — ${ch.title}`,
    '',
    `**Duración real:** ${mmss(dur)}`,
    `**Video:** \`InventarioY-Capitulo-${ch.id}.mp4\``,
    `**Miniatura:** \`thumbnail.jpg\``,
    `**Serie:** InventarioY en 12 capítulos`,
    '',
    '## Apertura',
    '',
    `**Narración:** Capítulo ${ch.num}: ${ch.title}. ${ch.intro}`,
    '',
    '## Escenas',
    '',
  ];
  shots.forEach((s, i) => {
    lines.push(`### ${i + 1}. ${s.image}`, '', s.text, '');
  });
  if (extras[ch.num]?.recap) {
    lines.push('## Resumen', '', extras[ch.num].recap, '');
  }
  lines.push('## Cierre', '', ch.next ? `Fin del capítulo ${ch.num}. En el próximo capítulo: ${ch.next}.` : `Fin del capítulo ${ch.num}. Con estas prácticas, InventarioY acompaña el crecimiento de su negocio.`, '');
  fs.writeFileSync(path.join(base, 'guion.md'), lines.join('\n'), 'utf8');

  // Miniatura desde la diapositiva de apertura.
  const slide = path.join(base, 'slides/00-opening.png');
  if (fs.existsSync(slide)) {
    spawnSync(FF, ['-y', '-i', slide, '-q:v', '2', path.join(base, 'thumbnail.jpg')], { encoding: 'utf8' });
  }
  console.log(`[guion] ${ch.id} ${mmss(dur)}`);
}

// Miniatura del capítulo 1.
const slide1 = path.join(ch1, 'slides/00-title.png');
if (fs.existsSync(slide1)) {
  spawnSync(FF, ['-y', '-i', slide1, '-q:v', '2', path.join(ch1, 'thumbnail.jpg')], { encoding: 'utf8' });
}
console.log('[guiones] listo');
