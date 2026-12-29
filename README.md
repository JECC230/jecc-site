# info.jecc.mx

Sitio personal de Juan Esteban Campos Cruz (JECC) — Next.js (App Router) + Tailwind CSS + Framer Motion + Lucide Icons, exportado como sitio estático para GitHub Pages, con dominio propio `info.jecc.mx`.

## Stack

- Next.js 14 (App Router, `output: 'export'`)
- TypeScript
- Tailwind CSS (dark mode por clase, detecta `prefers-color-scheme` automáticamente)
- Framer Motion (animaciones, layout transitions)
- Lucide React (iconografía)
- i18n propio EN/ES (`lib/i18n.ts`): inglés en `/`, español en `/es/`, cada uno con su HTML estático. Sin redirecciones: un aviso ofrece el español en las páginas en inglés

## Desarrollo local

```bash
npm install
npm run dev
```

Abre `http://localhost:3000`.

## Estructura de archivos

```
app/
  (en)/              # Rutas en inglés: /, /tech/, /dj/...
  (es)/es/           # Las mismas en español: /es/, /es/tech/...
  global-not-found.tsx # 404 bilingüe
  providers.tsx      # ThemeProvider + LanguageProvider (contextos)
  globals.css
components/
  SiteShell.tsx      # Documento HTML común a los dos idiomas: fuentes, tema, navegación
  Navbar.tsx         # Dock flotante de navegación con indicador animado
  SocialDock.tsx      # Mini-dock flotante de redes sociales
  ThemeToggle.tsx
  LanguageToggle.tsx
  Hero.tsx
  TechSection.tsx
  MusicSection.tsx    # /dj/ — compone los módulos de dj/
  dj/                 # Próximos eventos, eventos pasados, press kit y modal de booking
  AutoSection.tsx
  MediaGallery.tsx
  ContactSection.tsx  # Incluye footer
  ui/                 # Primitivos: GlassCard, SpotlightCard, SectionHeading, Badge, CursorGlow, YoutubeEmbed
lib/
  data.ts            # Contenido general (stack, proyectos, mods, galería, etc.)
  links.ts           # Enlaces oficiales y perfiles (MavelPoint solo como archivo)
  events.ts          # Próximos eventos y eventos pasados de /dj/
  epk.ts             # Rider y material de prensa descargable
  videos.ts          # Videos del hub y de /dj/ (latest-content.json: subidas, Shorts y playlists Live/Studio Sets)
  discography.ts      # Catálogo de tracks (DistroKid HyperFollow)
  i18n.ts             # Diccionarios EN/ES
  locale.ts           # Prefijo /es en las rutas (enlaces internos: components/ui/LocaleLink.tsx)
  seo.ts              # Título, descripción, hreflang y tarjeta OG por ruta e idioma
  structured-data.ts  # JSON-LD
  utils.ts
public/
  CNAME              # info.jecc.mx — necesario para el dominio personalizado
  assets/            #  tus imágenes locales (proyectos, auto, galería, EPK, etc.)
```

## Placeholders que debes reemplazar

- `lib/data.ts`:
  - `SOCIAL_LINKS` — URLs reales de YouTube, SoundCloud, GitHub, LinkedIn, Instagram.
  - `YOUTUBE_VIDEO_IDS` — IDs reales de videos de YouTube (sets y builds).
  - `PROJECTS[].repoUrl` / `demoUrl` — enlaces reales a tus repos/demos.
  - `PROJECTS[].image`, `AUTO_GALLERY`, `MEDIA_GALLERY` — coloca las imágenes en `public/assets/...` con esos mismos nombres, o cambia las rutas.
  - `SITE.contactEmail` — tu correo real de contacto.
- `lib/events.ts` — próximas fechas y eventos pasados (plantillas en los comentarios). Pendientes en `docs/mavelpoint-migration.md`.
- `lib/epk.ts` — rider técnico y fotos/logos de prensa.
- `lib/links.ts` — enlaces oficiales y perfiles.
- `lib/discography.ts` — agrega nuevos lanzamientos aquí conforme salgan.
