# Migración de MavelPoint a info.jecc.mx/dj/

Auditoría del 27 de diciembre de 2026, hecha solo con las páginas públicas del
perfil (`overview`, `gallery`, `tracks`). El EPK propio es la fuente principal;
MavelPoint queda como archivo.

## Referencias a MavelPoint en el repo

| Dónde | Antes | Ahora |
| --- | --- | --- |
| `lib/links.ts` `OFFICIAL_LINKS.epk` | MavelPoint | `/dj/#epk` |
| `lib/links.ts` `OFFICIAL_LINKS.events` | MavelPoint | Eliminado; los eventos viven en `/dj/#events` |
| `lib/links.ts` `ARTIST_MEDIA` | CDN de MavelPoint | Copias en `public/assets/press/` |
| `lib/links.ts` `ARTIST_LINKS`, `GIGS` | EPK, eventos, 3 gigs | Eliminados; los gigs están en `lib/events.ts` |
| `components/Hero.tsx` "Ver EPK" | Enlace externo | Enlace interno a `/dj/#epk` |
| `/dj/` | Botón y enlaces a MavelPoint | Un solo enlace: "Perfil archivado en MavelPoint" |
| `public/llms.txt` | EPK y eventos en MavelPoint | URLs propias; MavelPoint en "Optional" como archivo |

El sitio ya no carga ningún archivo desde MavelPoint. Para retirar el enlace de
archivo: borrar `MAVELPOINT_ARCHIVE_URL` y su uso en `components/dj/PressKit.tsx`,
y la línea de `public/llms.txt`.

## Rescatado

- [x] Biografía corta y larga, EN y ES (en ES se corrigió la traducción automática: "decorados privados" pasó a "sets privados")
- [x] Rango de BPM: 118–171
- [x] Rider "Main Setup": 3 CDJ y mixer Pioneer
- [x] 4 eventos con fecha, venue, foto y clip
- [x] Fotos de prensa, sin metadatos
- [x] 7 lanzamientos que faltaban, verificados en DistroKid: Imagination, Redfields, Galaxy, Angelic, Like U, TMIC, you

## Pendiente de confirmar

### Eventos

- [ ] **Próximas fechas**: MavelPoint no publica ninguna (`/events` redirige a `overview`). Por cada una: nombre, fecha, venue, ciudad, lineup, gratis o costo, precio, link de boletos, link de Google Maps y flyer.
- [x] **Local 8, 2025-10-09**: es "After Classes" (flyer: jueves 9, Montmun / JECC).
- [x] **All Hands On Decks** (Local 8, JECC / Montmun): 2026-07-18, confirmado por JECC.
- [x] **Good Kid Louis Release Party** (Local 8, warm up: JECC): 2026-10-02, confirmado por JECC.
- [x] **You Are The Music** (Local 8, JECC 8 PM / Montmun 10 PM): 2026-09-19, confirmado por JECC.
- [x] **Heaven Pool Party** (Hard Rock): 2025-09-13, igual que el flyer.
- [x] **Live Tech House Set @ Epic Centro** (`zzbE4R2hu3o`): es el set de Open Decks en Epicentro Foro, 2026-09-10. La miniatura es la misma foto de la galería, con el logo de Open Decks en pantalla.
- [x] **Winter Lotus Fest en Mezcalería El Camino**: en `PAST_EVENTS`, 2026-12-26. El flyer dice sábado 26 de diciembre e incluye a JECC. Faltan fotos o clips de la noche.
- [ ] **Bar San Juan**: en el archivo con fecha 2023-08-06 sin verificar, fuera del contador. Faltan comprobante de la fecha y más fotos (solo hay una). El flyer de Winter Lotus Fest ubica la "Camino Mezcalería (San Juan Bar)" en Calle Guadalupe Victoria 803, Chihuahua: confirmar si es el mismo lugar.
- [x] **Local 8 sets**: confirmados por JECC.
  - `5PxfhA5dXy4` es de You Are The Music, 2026-09-19.
  - `6JzkoivjePk` es de Good Kid Louis, 2026-10-02.

### Decidido

- [x] **Hard Rock Hotel Riviera Maya, septiembre de 2025**: el nombre oficial es "Heaven Pool Party".
- [x] **Bar San Juan**: solo en el archivo colapsable, marcado sin fecha verificada; no cuenta en el contador.
- [x] **Próximos eventos**: `UPCOMING_EVENTS` sigue vacío hasta tener una fecha confirmada con `mapsUrl` (y `ticketUrl` solo si es de costo).

### EPK

- [x] Opciones de cabina: 3 CDJ + mixer (preferida); XDJ-AZ, XDJ-XZ, XDJ-RX3 y XDJ-RX2 (aceptadas).
- [x] **Flyers**: los 8 de la carpeta local `Flyers/` (ignorada por git) están optimizados y sin metadatos en `public/assets/gigs/*-flyer.webp`, y enlazados en `lib/events.ts`.
- [ ] Rider completo: modelos de CDJ y mixer, monitoreo, hospitality y viáticos.
- [ ] Retrato en alta resolución (el de MavelPoint mide 512 × 512).
- [ ] Logo en vector (SVG o PDF).
- [ ] Crédito de fotografía y permiso de uso en prensa.
- [ ] Clips limpios (B-roll sin texto): los 7 de la carpeta local `videos/` están revisados, falta subirlos a Drive y pegar los enlaces. Ver [Clips limpios](#clips-limpios).
- [x] Catálogo completo (23 lanzamientos) con portada local y enlaces verificados.
- [ ] Spotify de FAIRLADY, 80's Disco y SYNC: sin enlace verificado, el modal no muestra ese botón.
- [ ] HyperFollow de Gold Song, Step It Up, Stand With You y Lucky Red: tienen Spotify y Apple Music.
- [ ] SoundCloud: MavelPoint enlaza `soundcloud.com/z9CCVRamh0C5YiuzIG` y el sitio `soundcloud.com/user-249930961`. ¿Cuál es el oficial?

### Clips limpios

Revisados el 27 de diciembre de 2026. Suman 441 MB y todos son verticales. En los fotogramas revisados no hay textos ni subtítulos encima, solo letreros propios del lugar. `videos/` está en `.gitignore`: el archivo más grande pasa el límite de 100 MB por archivo de GitHub.

| Archivo | Duración | Resolución | Peso | Evento | GPS | Enlace |
|---|---|---|---|---|---|---|
| `epic centro n.MOV` | 1:31 | 1080 × 1920 | 121 MB | Open Decks, 2026-09-10 | Sí | pendiente |
| `epic centro.mov` | 0:28 | 2160 × 3840 | 78 MB | Open Decks, 2026-09-10 | No | pendiente |
| `hard rock n.MOV` | 0:24 | 2160 × 3840 | 78 MB | Heaven Pool Party, 2025-09-13 | Sí | pendiente |
| `hard rock.MOV` | 0:20 | 1080 × 1920 | 60 MB | Heaven Pool Party, 2025-09-13 | No | pendiente |
| `local 8 primera vez.MP4` | 1:37 | 720 × 1280 | 38 MB | After Classes, 2025-10-09 | No | pendiente |
| `panorama azotea.MP4` | 2:39 | 720 × 1280 | 62 MB | Le Prof B2B JECC, 2026-11-15 | No | pendiente |
| `panorama la azotea.mov` | 0:09 | 720 × 1280 | 4 MB | Le Prof B2B JECC, 2026-11-15 | No | pendiente |

Los marcados con GPS llevan en sus metadatos la ubicación exacta y el modelo del teléfono. Para quitarlos sin recomprimir:

```bash
ffmpeg -i "entrada.MOV" -map 0:v:0 -map 0:a:0 -c copy -map_metadata -1 "salida.mov"
```

Al tener los enlaces (Drive con acceso para cualquiera que tenga el enlace, o YouTube no listado), pegar en `PRESS_ASSETS` (`lib/epk.ts`) solo las entradas que ya lo tengan. Con la primera, la tarjeta de clips reemplaza al aviso de "Solicitar clips".

```ts
  {
    id: 'broll-epicentro-front',
    category: 'broll',
    label: { en: 'Epicentro Foro, booth front', es: 'Epicentro Foro, cabina de frente' },
    spec: 'MOV · 1:31 · 1080 × 1920',
    externalUrl: 'https://PEGAR-ENLACE',
  },
  {
    id: 'broll-epicentro-side',
    category: 'broll',
    label: { en: 'Epicentro Foro, side view', es: 'Epicentro Foro, vista lateral' },
    spec: 'MOV · 0:28 · 2160 × 3840',
    externalUrl: 'https://PEGAR-ENLACE',
  },
  {
    id: 'broll-hard-rock-booth',
    category: 'broll',
    label: { en: 'Hard Rock Riviera Maya, booth and pool', es: 'Hard Rock Riviera Maya, cabina y alberca' },
    spec: 'MOV · 0:24 · 2160 × 3840',
    externalUrl: 'https://PEGAR-ENLACE',
  },
  {
    id: 'broll-hard-rock-pool',
    category: 'broll',
    label: { en: 'Hard Rock Riviera Maya, from the pool', es: 'Hard Rock Riviera Maya, desde la alberca' },
    spec: 'MOV · 0:20 · 1080 × 1920',
    externalUrl: 'https://PEGAR-ENLACE',
  },
  {
    id: 'broll-local-8',
    category: 'broll',
    label: { en: 'Local 8, in the booth', es: 'Local 8, en cabina' },
    spec: 'MP4 · 1:37 · 720 × 1280',
    externalUrl: 'https://PEGAR-ENLACE',
  },
  {
    id: 'broll-panorama-night',
    category: 'broll',
    label: { en: 'Panorama Azotea, night', es: 'Panorama Azotea, noche' },
    spec: 'MP4 · 2:39 · 720 × 1280',
    externalUrl: 'https://PEGAR-ENLACE',
  },
  {
    id: 'broll-panorama-sunset',
    category: 'broll',
    label: { en: 'Panorama Azotea, late afternoon', es: 'Panorama Azotea, tarde' },
    spec: 'MOV · 0:09 · 720 × 1280',
    externalUrl: 'https://PEGAR-ENLACE',
  },
```

### Fuera del repo

- [ ] Cambiar el enlace del EPK en Linktree e Instagram a `https://info.jecc.mx/dj/`.
- [ ] Antes de cerrar la cuenta de MavelPoint, exportar lo que solo se ve con sesión iniciada (eventos, borradores, contactos).
