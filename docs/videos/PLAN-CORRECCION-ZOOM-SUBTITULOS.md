# Plan de corrección — zoom/corte y estilo de subtítulos

**Alcance:** capítulo 1 y capítulos 2–12 de la serie InventarioY.
**Objetivo:** que ninguna captura se recorte y que los subtítulos sean más grandes, modernos y legibles siempre.

## 1. Diagnóstico

### Zoom que recorta la app

- En `scripts/build-serie.mjs`, cada captura se anima con:
  `zoompan=z='min(1.0+0.00035*on,1.08)'` sobre una imagen de 1920×1080.
  Al llegar a 1.08 se recortan aproximadamente **74 px por cada lado**, por eso desaparecen títulos y tarjetas laterales.
- En `scripts/build-capitulo-01.mjs`, las escenas de configuración, login y licencia usan `zoom: 1.35` / `1.45` con `scale` + `crop` al centro. Eso recorta bastante más.
- Las capturas originales ya están a 1920×1080: no hace falta ampliar ni recortar para que se vean bien.

### Subtítulos actuales

- Se queman desde SRT con `force_style` y `FontSize=13` (unos 49 px reales).
- Estilo actual: blanco con contorno negro, tamaño medio, sin jerarquía visual.
- No hay archivo ASS, por lo que el control de tipografía, interlineado y sombra es limitado.

## 2. Corrección del zoom

1. **Eliminar `zoompan`** de todos los segmentos de captura en `build-serie.mjs`.
2. **Eliminar `zoom`/`crop`** de las escenas de `build-capitulo-01.mjs`.
3. Renderizar cada captura a **1920×1080 sin recorte**:
   `scale=1920:1080:force_original_aspect_ratio=decrease,pad=1920:1080:(ow-iw)/2:(oh-ih)/2`.
4. Mantener solo:
   - fundido de entrada/salida (0.3 s),
   - duración ligada a la narración,
   - transiciones por corte/fundido, no por zoom.
5. Si se quiere movimiento, usar un **desplazamiento suave sin recorte** o un fundido; nunca ampliar la imagen.
6. Verificar que las capturas sigan siendo 1920×1080 antes de renderizar.

**Resultado:** se ve el ancho completo de la app, incluidos menús, tarjetas y títulos laterales.

## 3. Nuevo estilo de subtítulos

### Especificación propuesta

| Elemento | Valor |
|---|---|
| Formato | ASS generado desde los tiempos de la narración (y SRT paralelo para plataformas) |
| Tipografía | `Segoe UI Semibold`, fallback `Arial` |
| Tamaño | 54 px a 1080p (sutilmente mayor que los 49 px actuales) |
| Color texto | Blanco `#FFFFFF` |
| Contorno | Carbón `#0B0B0D`, 2.5 px |
| Sombra | Suave, desplazada 0/2 px, difuminado 6 px, negro 65 % |
| Posición | Centro inferior, margen vertical 40 px |
| Líneas | Máximo 2, 58–62 caracteres por línea |
| Interlineado | 1.15 |
| Énfasis | Sin colores por palabra; el dorado se reserva para títulos y rótulos |
| Contraste | Blanco + contorno oscuro + sombra: legible sobre fondos oscuros y claros |

### Implementación

1. Crear un módulo compartido `scripts/subtitle-style.mjs` con:
   - resolución ASS 1920×1080,
   - estilo `Default` con los valores de la tabla,
   - función para dividir texto en máximo 2 líneas,
   - función para escribir `.ass` y `.srt`.
2. Cambiar el quemado de `subtitles=...srt` a `subtitles=...ass` en:
   - `scripts/build-capitulo-01.mjs`,
   - `scripts/build-serie.mjs`.
3. Mantener el `.srt` junto al video para YouTube/Facebook.
4. Ajustar tiempos:
   - duración mínima 1.2 s,
   - sin solapamiento entre entradas,
   - inicio 0.05 s después del comienzo de la escena,
   - fin 0.1 s antes del corte.
5. Revisar en un fotograma claro (ticket) y uno oscuro (panel) que el texto se lea sin tapar controles importantes.

## 4. Reconstrucción y entrega

1. Rebuild del capítulo 1 con `scripts/build-capitulo-01.mjs`.
2. Rebuild de capítulos 2–12 con `scripts/build-serie.mjs` (en lotes).
3. Regenerar guiones y miniaturas con `scripts/generar-guiones.mjs`.
4. Actualizar `docs/videos/README.md` con la nueva duración/estilo.
5. Reemplazar los MP4/SRT en:
   `entregas/Tutorial InventarioY_2026-12-03/`
6. Regenerar el ZIP `entregas/Tutorial-InventarioY-12-Capitulos.zip`.
7. Commit de scripts/documentación. Los MP4 siguen fuera de Git por tamaño.

## 5. Verificación (checklist)

- [ ] Fotograma al 0 %, 25 %, 50 %, 75 % y 100 % de cada capítulo: no falta ningún borde de la app.
- [ ] La barra lateral y las tarjetas de la derecha se ven completas.
- [ ] Subtítulo de 2 líneas no se sale del ancho seguro (90 px por lado).
- [ ] Subtítulo legible sobre fondo oscuro y sobre ticket blanco.
- [ ] Sincronía: el subtítulo cambia junto con la frase narrada.
- [ ] Sin solapamientos de subtítulos.
- [ ] Audio y video duran lo mismo; no hay cortes en la última palabra.
- [ ] Reproducción completa en Windows y en un reproductor móvil.
- [ ] ZIP actualizado y con el mismo número de capítulos.

## 6. Archivos a tocar

- `scripts/build-serie.mjs` — quitar zoompan; usar ASS.
- `scripts/build-capitulo-01.mjs` — quitar zoom/crop; usar ASS.
- `scripts/subtitle-style.mjs` — nuevo módulo de estilo.
- `scripts/generar-guiones.mjs` — sin cambios funcionales.
- `docs/videos/README.md` — especificación actualizada.
- `entregas/Tutorial InventarioY_2026-12-03/` — reemplazo de entregables.
- `entregas/Tutorial-InventarioY-12-Capitulos.zip` — regenerar.

## 7. Tiempo estimado

- Cambios de código y estilo: 30–45 min.
- Re-render de 12 capítulos: 25–40 min.
- QA de bordes/subtítulos y empaquetado: 20–30 min.

**Total:** ~1 h 30 min.
