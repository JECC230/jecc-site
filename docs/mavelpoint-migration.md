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
- [x] **Local 8 sets**: enlazados por fecha, no por confirmación directa. Ninguna descripción de YouTube indica cuándo se grabaron, así que se usó la fecha de publicación (hora de Chihuahua) y el evento de Local 8 más cercano, anterior a la publicación y a 14 días o menos:
  - `5PxfhA5dXy4` (publicado 2026-10-02 00:00) con You Are The Music, 2026-09-19: 13 días. Good Kid Louis fue esa misma noche a las 8 PM, después de publicarse el video.
  - `6JzkoivjePk` (publicado 2026-10-15) con Good Kid Louis, 2026-10-02: 13 días.
  - Si alguno es de otra noche, mover su `setUrl` en `lib/events.ts`.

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
- [x] Catálogo completo (23 lanzamientos) con portada local y enlaces verificados.
- [ ] Spotify de FAIRLADY, 80's Disco y SYNC: sin enlace verificado, el modal no muestra ese botón.
- [ ] HyperFollow de Gold Song, Step It Up, Stand With You y Lucky Red: tienen Spotify y Apple Music.
- [ ] SoundCloud: MavelPoint enlaza `soundcloud.com/z9CCVRamh0C5YiuzIG` y el sitio `soundcloud.com/user-249930961`. ¿Cuál es el oficial?

### Fuera del repo

- [ ] Cambiar el enlace del EPK en Linktree e Instagram a `https://info.jecc.mx/dj/`.
- [ ] Antes de cerrar la cuenta de MavelPoint, exportar lo que solo se ve con sesión iniciada (eventos, borradores, contactos).
