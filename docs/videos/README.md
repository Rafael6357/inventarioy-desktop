# InventarioY — Serie de videos (12 capítulos)

Serie de tutoriales en español formal, grabada sobre la aplicación real con datos demo de **Paladar La Cubana**.
Voz sintetizada con Piper `es_MX-claude-high`, música original suave y subtítulos en español.

## Capítulos

| # | Título | Duración | Video | Miniatura | Guion |
|---|---|---|---|---|---|
| 1 | Instalación, primer uso y activación | 2:42 | [MP4](capitulo-01/InventarioY-Capitulo-01.mp4) | [JPG](capitulo-01/thumbnail.jpg) | [Guion](01-instalacion-primer-uso-guion.md) |
| 2 | Inventario y productos | 1:31 | [MP4](capitulo-02/InventarioY-Capitulo-02.mp4) | [JPG](capitulo-02/thumbnail.jpg) | [Guion](capitulo-02/guion.md) |
| 3 | Importar inventario desde Excel | 1:34 | [MP4](capitulo-03/InventarioY-Capitulo-03.mp4) | [JPG](capitulo-03/thumbnail.jpg) | [Guion](capitulo-03/guion.md) |
| 4 | Movimientos y tránsito | 1:27 | [MP4](capitulo-04/InventarioY-Capitulo-04.mp4) | [JPG](capitulo-04/thumbnail.jpg) | [Guion](capitulo-04/guion.md) |
| 5 | Punto de venta | 1:23 | [MP4](capitulo-05/InventarioY-Capitulo-05.mp4) | [JPG](capitulo-05/thumbnail.jpg) | [Guion](capitulo-05/guion.md) |
| 6 | Precios múltiples y cobro en USD | 1:36 | [MP4](capitulo-06/InventarioY-Capitulo-06.mp4) | [JPG](capitulo-06/thumbnail.jpg) | [Guion](capitulo-06/guion.md) |
| 7 | Devoluciones, caja y cierre del turno | 1:33 | [MP4](capitulo-07/InventarioY-Capitulo-07.mp4) | [JPG](capitulo-07/thumbnail.jpg) | [Guion](capitulo-07/guion.md) |
| 8 | Recetas y control de ingredientes | 1:26 | [MP4](capitulo-08/InventarioY-Capitulo-08.mp4) | [JPG](capitulo-08/thumbnail.jpg) | [Guion](capitulo-08/guion.md) |
| 9 | Comandas y pantalla de Cocina | 1:23 | [MP4](capitulo-09/InventarioY-Capitulo-09.mp4) | [JPG](capitulo-09/thumbnail.jpg) | [Guion](capitulo-09/guion.md) |
| 10 | Roles, PIN y permisos del personal | 1:31 | [MP4](capitulo-10/InventarioY-Capitulo-10.mp4) | [JPG](capitulo-10/thumbnail.jpg) | [Guion](capitulo-10/guion.md) |
| 11 | Multi-caja: varias PC y tablets en la misma red | 1:26 | [MP4](capitulo-11/InventarioY-Capitulo-11.mp4) | [JPG](capitulo-11/thumbnail.jpg) | [Guion](capitulo-11/guion.md) |
| 12 | Respaldos, reportes y buenas prácticas | 1:29 | [MP4](capitulo-12/InventarioY-Capitulo-12.mp4) | [JPG](capitulo-12/thumbnail.jpg) | [Guion](capitulo-12/guion.md) |

## Especificaciones

- Video: 1920×1080, 30 fps, H.264, audio AAC 192 kbps.
- Subtítulos: archivos `.srt` junto a cada video.
- Voz: Piper `es_MX-claude-high`; velocidad 1.0; silencio entre frases 0.28 s.
- Música: pista instrumental original generada para la serie, sin material de terceros.
- Capturas: aplicación real en modo demo, sin datos personales.
- Datos demo: Paladar La Cubana, PIN 2468, tasa USD 75 CUP.

## Reproducción y publicación

- Los MP4 se pueden subir directamente a YouTube, Facebook o WhatsApp.
- Los `.srt` permiten activar subtítulos o subirlos por separado.
- Las miniaturas están listas para usar como portada.
- El orden recomendado de publicación es el de la tabla.

## Regenerar

```powershell
node scripts/seed-demo.mjs
node scripts/capture-serie.mjs
node scripts/build-serie.mjs
node scripts/generar-guiones.mjs
```

El capítulo 1 se genera con `scripts/build-capitulo-01.mjs` y sus escenas reales con `scripts/record-capitulo-01.mjs`.
