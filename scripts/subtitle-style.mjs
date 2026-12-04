// Estilo y generación de subtítulos ASS/SRT para la serie InventarioY.
const ASS_HEADER = `[Script Info]
ScriptType: v4.00+
PlayResX: 1920
PlayResY: 1080
WrapStyle: 0
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Default,Segoe UI Semibold,54,&H00FFFFFF,&H00FFFFFF,&H000B0B0D,&H64000000,-1,0,0,0,100,100,0.4,0,1,2.6,1.2,2,90,90,96,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
`;

const pad = (n, w = 2) => String(n).padStart(w, '0');
export function assTime(sec) {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = Math.floor(sec % 60);
  const cs = Math.round((sec - Math.floor(sec)) * 100);
  return `${h}:${pad(m)}:${pad(s)}.${pad(cs)}`;
}
export function srtTime(sec) {
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  const s = Math.floor(sec % 60);
  const ms = Math.round((sec - Math.floor(sec)) * 1000);
  return `${pad(h)}:${pad(m)}:${pad(s)},${pad(ms, 3)}`;
}

function chunks(text, max = 80) {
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

// Divide una entrada en máximo dos líneas equilibradas.
function twoLines(text, maxLine = 44) {
  const t = text.trim();
  if (t.length <= maxLine) return t;
  const words = t.split(' ');
  let best = null;
  for (let i = 1; i < words.length; i++) {
    const a = words.slice(0, i).join(' ');
    const b = words.slice(i).join(' ');
    const score = Math.abs(a.length - b.length);
    if (a.length <= maxLine && b.length <= maxLine && (!best || score < best.score)) best = { a, b, score };
  }
  return best ? `${best.a}\n${best.b}` : t;
}

// built: [{ text, audioDur, dur }] en orden; devuelve entradas con tiempos absolutos.
export function buildEntries(built) {
  let t0 = 0;
  const entries = [];
  for (const b of built) {
    const parts = chunks(b.text);
    const weights = parts.map((p) => Math.max(12, p.length));
    const totalW = weights.reduce((a, c) => a + c, 0);
    let cursor = t0 + 0.05;
    for (let i = 0; i < parts.length; i++) {
      const d = (weights[i] / totalW) * b.audioDur;
      const start = cursor;
      const end = Math.min(t0 + b.dur - 0.05, cursor + Math.max(1.2, d - 0.08));
      if (end > start + 0.2) {
        entries.push({ start, end, text: twoLines(parts[i]) });
      }
      cursor += d;
    }
    t0 += b.dur;
  }
  return entries;
}

export function writeAss(entries, file) {
  const lines = entries.map((e) => `Dialogue: 0,${assTime(e.start)},${assTime(e.end)},Default,,0,0,0,,{\\blur1.5}${e.text.replace(/\n/g, '\\N')}`);
  return import('node:fs').then((fs) => fs.writeFileSync(file, ASS_HEADER + lines.join('\n') + '\n', 'utf8'));
}

export function writeSrt(entries, file) {
  const body = entries.map((e, i) => `${i + 1}\n${srtTime(e.start)} --> ${srtTime(e.end)}\n${e.text}\n`).join('\n');
  return import('node:fs').then((fs) => fs.writeFileSync(file, body, 'utf8'));
}
