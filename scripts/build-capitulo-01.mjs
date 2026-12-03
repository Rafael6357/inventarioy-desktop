// Construye el video del capítulo 1: voz Piper, diapositivas, clips reales,
// música original suave, subtítulos y exportación MP4 1080p.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { chromium } from 'playwright';

const ROOT = process.cwd();
const OUT = path.join(ROOT, 'docs/videos/capitulo-01');
const RAW = path.join(OUT, 'raw');
const AUDIO = path.join(OUT, 'audio');
const SLIDES = path.join(OUT, 'slides');
const BUILD = path.join(OUT, 'build');
for (const d of [AUDIO, SLIDES, BUILD]) fs.mkdirSync(d, { recursive: true });

const FF = path.join(ROOT, 'tools/ffmpeg/ffmpeg-9.1-essentials_build/bin/ffmpeg.exe');
const FP = path.join(ROOT, 'tools/ffmpeg/ffmpeg-9.1-essentials_build/bin/ffprobe.exe');
const PIPER = path.join(ROOT, 'tools/piper/piper/piper.exe');
const ESPEAK = path.join(ROOT, 'tools/piper/piper/espeak-ng-data');
const VOICE = path.join(ROOT, 'tools/piper/voices/es_MX-claude-high.onnx');

function run(cmd, args, opts = {}) {
  const r = spawnSync(cmd, args, { encoding: 'utf8', maxBuffer: 1024 * 1024 * 64, ...opts });
  if (r.status !== 0) {
    throw new Error(`${path.basename(cmd)} falló (${r.status})\n${(r.stderr || '').slice(-4000)}`);
  }
  return r;
}

function probe(file) {
  const r = run(FP, ['-v', 'error', '-show_entries', 'format=duration', '-of', 'json', file]);
  return JSON.parse(r.stdout).format.duration;
}

const SCENES = [
  {
    id: '00-title', kind: 'slide',
    title: 'InventarioY',
    text: 'InventarioY. Capítulo uno: instalación, primer uso y activación.',
  },
  {
    id: '01-requirements', kind: 'slide',
    text: 'InventarioY se instala en una computadora con Windows diez u once, de sesenta y cuatro bits. No necesita conexión a internet para funcionar. En la carpeta de entrega encontrará el instalador, el manual de uso y la plantilla de licencia. Guarde esa carpeta en un lugar seguro, porque la necesitará para activar y para reinstalar.',
  },
  {
    id: '02-install', kind: 'slide',
    text: 'Abra el instalador con doble clic. Si Windows muestra un aviso de seguridad, pulse Más información y después Ejecutar de todas formas. Avance en el asistente, elija la carpeta de instalación o deje la que propone el sistema, y espere a que termine. Al finalizar, abra InventarioY desde el acceso directo del escritorio o desde el menú de inicio.',
  },
  {
    id: '03-setup', kind: 'clip', source: 'setup.webm', zoom: 1.45,
    text: 'La primera vez se abre la pantalla de configuración. Escriba el nombre de su negocio. Para el ejemplo usaremos Paladar La Cubana. Después cree un PIN de cuatro dígitos y repítalo para confirmarlo. Ese PIN será su llave de entrada, así que anótelo en un lugar seguro y no lo comparta. Pulse Configurar y Comenzar.',
  },
  {
    id: '04-login', kind: 'clip', source: 'login.webm', zoom: 1.45,
    text: 'Al terminar, la aplicación pedirá su PIN. Escríbalo y confirme. Si aparece una ventana de identificación, introduzca el mismo PIN para entrar como dueño. Ya está dentro del panel principal. Desde el menú lateral podrá abrir el almacén, las ventas, los movimientos y la configuración.',
  },
  {
    id: '05-license', kind: 'clip', source: 'license.webm', extraSource: 'dashboard-after.webm', zoom: 1.35,
    text: 'La aplicación incluye una prueba de siete días. Para continuar después de ese período, pulse Activar licencia en el aviso superior. Pegue la clave que le entregó su vendedor y confirme. Si la clave es válida, el aviso desaparece y la licencia queda activada. Guarde la clave junto al comprobante de compra, porque la necesitará si reinstala la aplicación.',
  },
  {
    id: '06-backup', kind: 'clip', source: 'backup2.webm',
    text: 'Antes de empezar a cargar productos, haga un respaldo. Vaya a Configuración y abra la sección Respaldo de Datos. Pulse Respaldar ahora. La aplicación guarda la copia en la carpeta indicada y conserva varias versiones anteriores. Repita este respaldo cada semana o antes de una importación grande.',
  },
  {
    id: '07-closing', kind: 'slide',
    text: 'Con la aplicación instalada, el negocio creado y la licencia activa, ya puede comenzar. En el próximo capítulo veremos cómo crear productos, materias primas y recetas, y cómo cargar su inventario inicial desde Excel. Nos vemos allí.',
  },
];

// ---------- 1. Voz ----------
console.log('[1/5] Generando voz Piper…');
for (const s of SCENES) {
  const wav = path.join(AUDIO, `${s.id}.wav`);
  if (fs.existsSync(wav) && !process.argv.includes('--force-audio')) continue;
  const r = spawnSync(PIPER, ['--model', VOICE, '--espeak_data', ESPEAK, '--output_file', wav, '--length_scale', '1.0', '--sentence_silence', '0.28'], {
    input: s.text,
    encoding: 'utf8',
    maxBuffer: 1024 * 1024 * 16,
  });
  if (r.status !== 0) throw new Error(`Piper falló en ${s.id}: ${(r.stderr || '').slice(-1000)}`);
}
for (const s of SCENES) s.audioDur = Number(probe(path.join(AUDIO, `${s.id}.wav`)));
console.log(SCENES.map((s) => `${s.id} ${s.audioDur.toFixed(1)}s`).join(' | '));

// ---------- 2. Diapositivas ----------
console.log('[2/5] Generando diapositivas…');
const logo = fs.readFileSync(path.join(ROOT, 'electron/build/icon.png')).toString('base64');
const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const slideHtml = (inner) => `<!doctype html><html lang="es"><head><meta charset="utf-8">
<style>
  *{box-sizing:border-box;margin:0;padding:0}
  body{width:1920px;height:1080px;overflow:hidden;font-family:'Segoe UI',Arial,sans-serif;background:
    radial-gradient(1100px 700px at 78% 18%, rgba(205,164,52,.20), transparent 62%),
    radial-gradient(900px 600px at 12% 88%, rgba(205,164,52,.12), transparent 60%),
    linear-gradient(135deg,#0a0a0c 0%,#121111 55%,#08080a 100%);color:#f4f1e8}
  .frame{position:relative;width:100%;height:100%;padding:86px 110px;display:flex;flex-direction:column;justify-content:center}
  .frame:before{content:'';position:absolute;inset:34px;border:1px solid rgba(205,164,52,.22);border-radius:28px}
  .kicker{color:#cdb057;letter-spacing:.28em;font-size:22px;font-weight:600;text-transform:uppercase;margin-bottom:26px}
  h1{font-size:86px;line-height:1.05;letter-spacing:-.02em;font-weight:800;margin-bottom:26px}
  h1 .gold{color:#e6c15a}
  .lead{font-size:32px;line-height:1.5;color:#cfc9ba;max-width:1250px}
  .footer{position:absolute;left:110px;bottom:66px;color:#8d8778;font-size:20px;letter-spacing:.08em}
  .cards{display:grid;grid-template-columns:repeat(3,1fr);gap:22px;margin-top:56px}
  .card{border:1px solid rgba(205,164,52,.22);background:rgba(255,255,255,.035);border-radius:20px;padding:30px 28px}
  .card .num{color:#e6c15a;font-size:20px;font-weight:700;letter-spacing:.18em;margin-bottom:14px}
  .card h3{font-size:29px;margin-bottom:10px;font-weight:700}
  .card p{font-size:23px;line-height:1.45;color:#bdb6a6}
  .chip{display:inline-flex;align-items:center;gap:14px;margin-top:40px;padding:18px 26px;border-radius:14px;
    border:1px solid rgba(205,164,52,.4);background:rgba(205,164,52,.08);font-size:26px;color:#f1e5bd}
  .dot{width:12px;height:12px;border-radius:50%;background:#e6c15a;box-shadow:0 0 18px #e6c15a}
  .logo{position:absolute;right:110px;top:78px;width:88px;height:88px;border-radius:20px;opacity:.95}
  .center{align-items:center;text-align:center}
  .center .lead{text-align:center}
</style></head><body><div class="frame ${inner.center ? 'center' : ''}">
${inner.logo ? `<img class="logo" src="data:image/png;base64,${logo}" alt="InventarioY">` : ''}
${inner.body}
<div class="footer">InventarioY · Capítulo 1 · Paladar La Cubana</div>
</div></body></html>`;

const slides = {
  '00-title': slideHtml({
    logo: true, center: true,
    body: `<div class="kicker">Curso en 12 capítulos</div>
      <h1 style="font-size:120px;margin-bottom:18px">Inventario<span class="gold">Y</span></h1>
      <div class="lead" style="font-size:38px;margin-bottom:10px">Capítulo 1</div>
      <div class="lead" style="font-size:46px;color:#f6efd9">Instalación, primer uso y activación</div>`,
  }),
  '01-requirements': slideHtml({
    logo: true,
    body: `<div class="kicker">Antes de instalar</div>
      <h1>Requisitos y <span class="gold">carpeta de entrega</span></h1>
      <div class="cards">
        <div class="card"><div class="num">01</div><h3>Windows 10 u 11</h3><p>Sistema de 64 bits, con al menos 4 GB de memoria.</p></div>
        <div class="card"><div class="num">02</div><h3>Sin internet</h3><p>La aplicación funciona completamente en local.</p></div>
        <div class="card"><div class="num">03</div><h3>Entrega completa</h3><p>Instalador, manual de uso y plantilla de licencia.</p></div>
      </div>
      <div class="chip"><span class="dot"></span>Guarde la carpeta de entrega en un lugar seguro</div>`,
  }),
  '02-install': slideHtml({
    logo: true,
    body: `<div class="kicker">Paso a paso</div>
      <h1>Instalar <span class="gold">InventarioY</span></h1>
      <div class="cards">
        <div class="card"><div class="num">01</div><h3>Ejecutar</h3><p>Doble clic en el instalador de la carpeta de entrega.</p></div>
        <div class="card"><div class="num">02</div><h3>Permitir</h3><p>Si Windows avisa: Más información y Ejecutar de todas formas.</p></div>
        <div class="card"><div class="num">03</div><h3>Abrir</h3><p>Use el acceso directo del escritorio o el menú de inicio.</p></div>
      </div>
      <div class="chip"><span class="dot"></span>InventarioY Setup 1.0.0.exe</div>`,
  }),
  '07-closing': slideHtml({
    logo: true, center: true,
    body: `<div class="kicker">Fin del capítulo 1</div>
      <h1>Su negocio ya está <span class="gold">listo</span></h1>
      <div class="lead" style="font-size:36px;margin-bottom:44px">Instalación, primer uso y activación completados.</div>
      <div class="card" style="max-width:980px;text-align:left;padding:34px 38px">
        <div class="num">PRÓXIMO CAPÍTULO</div>
        <h3 style="font-size:38px">Inventario y productos</h3>
        <p style="font-size:25px">Cree productos, materias primas y recetas, y cargue su inventario desde Excel.</p>
      </div>`,
  }),
};

const browser = await chromium.launch({ channel: 'chrome', headless: true });
const page = await (await browser.newContext({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 })).newPage();
for (const [id, html] of Object.entries(slides)) {
  await page.setContent(html, { waitUntil: 'load' });
  await page.waitForTimeout(250);
  await page.screenshot({ path: path.join(SLIDES, `${id}.png`) });
}
await browser.close();

// ---------- 3. Segmentos de video ----------
console.log('[3/5] Construyendo segmentos…');
const SEG = path.join(BUILD, 'segments');
fs.mkdirSync(SEG, { recursive: true });

function ff(args, label) {
  try { return run(FF, args); } catch (e) { throw new Error(`${label}: ${e.message}`); }
}

function makeSlideSegment(id, png, audioDur) {
  const dur = audioDur + 0.7;
  const out = path.join(SEG, `${id}.mp4`);
  ff(['-y', '-loop', '1', '-i', png, '-t', String(dur),
    '-vf', `scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,format=yuv420p,fade=t=in:st=0:d=0.35,fade=t=out:st=${(dur - 0.45).toFixed(3)}:d=0.45`,
    '-r', '30', '-an', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', out], id);
  return { file: out, dur };
}

function makeClipSegment(s, audioDur) {
  const out = path.join(SEG, `${s.id}.mp4`);
  const dur = audioDur + 0.7;
  const src = path.join(RAW, s.source);
  let input = src;
  if (s.extraSource) {
    const extra = path.join(RAW, s.extraSource);
    const joined = path.join(BUILD, `${s.id}-joined.webm`);
    if (!fs.existsSync(joined)) {
      ff(['-y', '-i', src, '-i', extra, '-filter_complex',
        '[0:v]fps=30,scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2,setsar=1[v0];' +
        '[1:v]fps=30,scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2,setsar=1[v1];' +
        '[v0][v1]concat=n=2:v=1:a=0[v]', '-map', '[v]', '-an', '-c:v', 'libvpx-vp9', '-b:v', '4M', joined], `${s.id}-join`);
    }
    input = joined;
  }
  const srcDur = probe(input);
  const pad = Math.max(0, dur - srcDur);
  const zoomVf = s.zoom ? `scale=${Math.round(1920 * s.zoom)}:${Math.round(1080 * s.zoom)}:flags=lanczos,crop=1920:1080:(iw-1920)/2:(ih-1080)/2,` : '';
  const vf = `fps=30,${zoomVf}scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2,setsar=1,tpad=stop_mode=clone:stop_duration=${pad.toFixed(3)},trim=duration=${dur.toFixed(3)},setpts=PTS-STARTPTS,format=yuv420p,fade=t=in:st=0:d=0.3,fade=t=out:st=${(dur - 0.4).toFixed(3)}:d=0.4`;
  ff(['-y', '-i', input, '-t', String(dur), '-vf', vf, '-r', '30', '-an', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '20', out], s.id);
  return { file: out, dur, srcDur };
}

const built = [];
for (const s of SCENES) {
  if (s.kind === 'slide') built.push({ ...s, ...makeSlideSegment(s.id, path.join(SLIDES, `${s.id}.png`), s.audioDur) });
  else built.push({ ...s, ...makeClipSegment(s, s.audioDur) });
  console.log(`  ${s.id}: ${built[built.length - 1].dur.toFixed(1)}s`);
}

// ---------- 4. Concatenar video + audio ----------
console.log('[4/5] Uniendo video y audio…');
const list = path.join(BUILD, 'segments.txt');
fs.writeFileSync(list, built.map((b) => `file '${b.file.replace(/'/g, "'\\''")}'`).join('\n'), 'utf8');
const videoOnly = path.join(BUILD, 'video-only.mp4');
ff(['-y', '-f', 'concat', '-safe', '0', '-i', list, '-c', 'copy', '-fflags', '+genpts', videoOnly], 'concat-video');

const total = built.reduce((sum, b) => sum + b.dur, 0);
const narration = path.join(BUILD, 'narration.wav');
const inputs = built.flatMap((b) => ['-i', path.join(AUDIO, `${b.id}.wav`)]);
const filters = built.map((b, i) => `[${i}:a]aresample=48000,apad=pad_dur=0.7[a${i}]`).join(';');
const concat = built.map((_, i) => `[a${i}]`).join('') + `concat=n=${built.length}:v=0:a=1[out]`;
ff(['-y', ...inputs, '-filter_complex', `${filters};${concat}`, '-map', '[out]', '-ar', '48000', '-ac', '2', narration], 'narration');

const music = path.join(BUILD, 'music.wav');
const musicExpr = `0.055*sin(2*PI*196*t)*(0.72+0.28*sin(2*PI*0.09*t))+0.040*sin(2*PI*246.94*t)*(0.72+0.28*sin(2*PI*0.07*t))+0.032*sin(2*PI*293.66*t)*(0.72+0.28*sin(2*PI*0.05*t))`;
ff(['-y', '-f', 'lavfi', '-i', `aevalsrc=${musicExpr}:s=48000:d=${total.toFixed(3)}`,
  '-af', `lowpass=f=1100,volume=0.55,afade=t=in:st=0:d=2,afade=t=out:st=${(total - 4).toFixed(3)}:d=4`, music], 'music');

// ---------- 5. Subtítulos y exportación ----------
console.log('[5/5] Subtítulos y MP4 final…');
const srt = path.join(OUT, 'InventarioY-Capitulo-01.srt');
let srtIndex = 1;
let t0 = 0;
const fmt = (sec) => {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = Math.floor(sec % 60);
  const ms = Math.round((sec - Math.floor(sec)) * 1000);
  return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')},${String(ms).padStart(3, '0')}`;
};
function chunks(text, max = 68) {
  const sentences = text.replace(/\s+/g, ' ').trim().split(/(?<=[.!?])\s+/);
  const out = [];
  for (const sentence of sentences) {
    if (sentence.length <= max) { out.push(sentence); continue; }
    const words = sentence.split(' ');
    let line = '';
    for (const w of words) {
      if ((line + ' ' + w).trim().length > max) { out.push(line.trim()); line = w; }
      else line += ' ' + w;
    }
    if (line.trim()) out.push(line.trim());
  }
  return out;
}
let srtText = '';
for (const b of built) {
  const parts = chunks(b.text);
  const usable = b.audioDur;
  const weights = parts.map((p) => Math.max(12, p.length));
  const totalW = weights.reduce((a, c) => a + c, 0);
  let cursor = t0 + 0.05;
  for (let i = 0; i < parts.length; i++) {
    const d = (weights[i] / totalW) * usable;
    srtText += `${srtIndex++}\n${fmt(cursor)} --> ${fmt(cursor + Math.max(1.1, d - 0.08))}\n${parts[i]}\n\n`;
    cursor += d;
  }
  t0 += b.dur;
}
fs.writeFileSync(srt, srtText, 'utf8');

const final = path.join(OUT, 'InventarioY-Capitulo-01.mp4');
const subsRel = path.relative(ROOT, srt).replace(/\\/g, '/');
ff(['-y', '-i', videoOnly, '-i', narration, '-i', music,
  '-filter_complex', `[1:a]volume=1.0[n];[2:a]volume=0.30[m];[n][m]amix=inputs=2:duration=first:dropout_transition=0,alimiter=limit=0.95[a]`,
  '-map', '0:v', '-map', '[a]',
  '-vf', `subtitles=${subsRel}:force_style='FontName=Arial,FontSize=13,PrimaryColour=&H00FFFFFF,OutlineColour=&H00101010,BorderStyle=1,Outline=2,Shadow=0,MarginV=22,MarginL=90,MarginR=90,Alignment=2'`,
  '-c:v', 'libx264', '-preset', 'medium', '-crf', '19', '-pix_fmt', 'yuv420p',
  '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', '-shortest', final], 'final');

console.log(`[OK] ${final}`);
console.log(`Duración: ${total.toFixed(1)}s`);
console.log(`SRT: ${srt}`);
