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
- [ ] **Local 8, 2025-10-09**: nombre oficial. Publicado como "JECC at Local 8".
- [ ] **All Hands On Decks w/ JECC & Montmun** y **You are the music** (Local 8): fuera de `PAST_EVENTS` para no duplicar la noche anterior. Volver a agregarlos cuando un flyer o grabación confirme fecha propia, o usar su nombre en la entrada del 2025-10-09 si es la misma.
- [ ] **Live Tech House Set @ Epic Centro** (`zzbE4R2hu3o`): sin enlazar. Si es el set del 2026-09-10 en Epicentro Foro, va como `setUrl` de ese evento.
- [ ] **Winter Fest en Mezcalería El Camino**: en el archivo, sin fecha ni imagen. Las agendas públicas muestran "Winter Lotus Fest" en ese venue el 14-dic-2024 y el 26-dic-2026, sin mencionar a JECC. Falta: nombre oficial, fecha, lineup y flyer o foto de `@jecc23` (`public/assets/gigs/el-camino-winter-fest-flyer.webp` o `el-camino-winter-fest.webp`). Con la fecha, moverlo a `PAST_EVENTS`.
- [ ] **Bar San Juan**: ciudad, fecha real y más fotos (solo hay una).
- [ ] **Sets en Local 8** (`5PxfhA5dXy4`, `6JzkoivjePk`): fecha en que se tocaron. MavelPoint pone 2026-10-02, cercana a su publicación.

### Decidido

- [x] **Hard Rock Hotel Riviera Maya, septiembre de 2025**: el nombre oficial es "Heaven Pool Party".
- [x] **Bar San Juan**: solo en el archivo colapsable, marcado sin fecha verificada; no cuenta en el contador.
- [x] **Próximos eventos**: `UPCOMING_EVENTS` sigue vacío hasta tener una fecha confirmada con `mapsUrl` (y `ticketUrl` solo si es de costo).

### EPK

- [x] Opciones de cabina: 3 CDJ + mixer (preferida); XDJ-AZ, XDJ-XZ, XDJ-RX3 y XDJ-RX2 (aceptadas).
- [ ] **Flyers de los 4 eventos pasados**. Revisado el 27 de diciembre de 2026: las 10 colecciones públicas de MavelPoint solo contienen fotos y clips de cabina, y la búsqueda por nombre de archivo en la Mac no encontró ninguno. Mientras tanto se muestra `coverImage`. Al conseguirlos, guardarlos sin metadatos y asignar `flyerImage` en `lib/events.ts`:
  - `public/assets/gigs/panorama-azotea-2026-11-flyer.webp`
  - `public/assets/gigs/epicentro-foro-2026-09-flyer.webp`
  - `public/assets/gigs/local-8-2025-10-flyer.webp`
  - `public/assets/gigs/hard-rock-riviera-maya-2025-09-flyer.webp`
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
