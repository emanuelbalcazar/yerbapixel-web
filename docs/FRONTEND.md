# YerbaPixel — Front (páginas y componentes)

App: `apps/web` (Next.js App Router + `@pxlkit/ui-kit` + Tailwind v4).  
Consume `NEXT_PUBLIC_API_URL` (Nest). Auth con Supabase solo cuando entren las etapas de admin/jugadores.

**Obligatorio:** diseño **responsive / mobile-first** (usable en teléfono).  
**Obligatorio:** instalable como **PWA** en escritorio y celular — ver [`VISION.md`](VISION.md).  
**Preparar:** soporte **multilenguaje** (i18n) sin implementarlo completo aún — ver [`VISION.md`](VISION.md).

## Estructura de carpetas (preparada)

Rutas públicas/auth/admin ya existen como stub (`ComingSoon`). Componentes por tema: llenar sin mover carpetas.

```
apps/web/src/
├── app/
│   ├── manifest.ts                # PWA
│   ├── layout.tsx                 # shell, nav, providers
│   ├── providers.tsx
│   ├── page.tsx                   # home (SectionBuilder)
│   ├── (public)/                  # blog, juegos, portfolio, login
│   ├── (auth)/perfil/
│   └── admin/                     # layout + blog, games, config, stats
├── components/
│   ├── shared/                    # ComingSoon y piezas sin dominio
│   ├── pwa/
│   ├── layout/                    # SiteHeader, SiteFooter
│   ├── home/                      # HeroBanner, SectionBuilder, …
│   ├── content/                   # PostCard; luego MarkdownRenderer
│   ├── games/                     # GameCartridgeCard; luego ficha
│   ├── arcade/                    # GodotWebPlayer (después)
│   ├── rpg/                       # SkillTree, timeline (después)
│   └── admin/                     # tablas, uploaders (después)
├── messages/                      # es.json (UI); en.json preparado
├── lib/
│   ├── api.ts / api-types.ts / home-data.ts / messages.ts
│   └── supabase/                  # Auth más adelante
└── middleware.ts                  # matcher listo; guard después

public/
├── brand/                         # logo, banner
├── icons/                         # PWA
└── sw.js
```

**Dónde va cada cosa:** página en `app/` (compone). Pieza de dominio en `components/<tema>/`. `PixelButton` / `PixelCard` del kit se importan en esa pieza; no hay carpeta “ui” propia. Copy de interfaz en `messages/`; vitrina editable en `settings` (API).

### CSS por página / componente

Solo si hace falta algo que Tailwind o Pxlkit no cubren. CSS Modules al lado del archivo:

```
app/page.tsx              → app/page.module.css
app/(public)/blog/page.tsx → page.module.css (en esa carpeta)
components/home/hero-banner.tsx → hero-banner.module.css
```

- `globals.css` = tema global (Pxlkit + body). No estilos de una sola ruta.
- Una página stub sin estilos propios no lleva `.module.css` vacío.
- Preferir clases de Tailwind / tokens del kit; el module es el escape hatch.

Pxlkit: importar estilos en `globals.css` (`@import "@pxlkit/ui-kit/styles.css"`). Preferir `PixelButton`, `PixelInput`, `PixelBadge`, tablas/charts del kit antes de inventar UI.

### Responsive

- Mobile-first: estilos base = mobile; `md:`/`lg:` = desktop
- Header con menú hamburguesa / drawer en viewports chicos
- Grids de juegos/posts: 1 col mobile → 2–3 desktop
- Admin: tablas con scroll horizontal o cards apiladas en mobile
- Probar cada página nueva en ~390px de ancho antes de darla por cerrada
- **Jugar en mobile no es requisito.** Sí lo es leer home, blogs, catálogo y ficha (texto, galería, trailers YouTube). `GodotWebPlayer`: en viewports chicos ocultar o mensaje “Jugá en escritorio”; no romper el layout de la ficha

### i18n (preparación)

- Evitar copy de UI pegado en componentes si se puede centralizar pronto en `messages/es.json`
- No acoplar slugs de contenido al locale hasta tener estrategia (slug por idioma o tabla de traducciones)
- Cuando se active: `next-intl` + opcional `app/[locale]/...`

## Mapa página → componentes (menor → mayor complejidad)

### 1. Base (antes de cualquier página)

| Pieza | Componentes / archivos |
| --- | --- |
| Shell | `layout.tsx`, `SiteHeader`, `SiteFooter`, nav |
| Datos | `lib/api.ts`, Pxlkit en `globals.css` |

### 2. Público — de lo más simple a lo más compuesto

| # | Ruta | Por qué ese orden | Componentes principales |
| --- | --- | --- | --- |
| 1 | `/blog` | Listado de cards, un fetch | `PostCard` |
| 2 | `/blog/[slug]` | Una entidad + Markdown | `MarkdownRenderer`, cover; **sin** comentarios |
| 3 | `/juegos` | Igual patrón que blog, cards “cartucho” | `GameGrid`, `GameCartridgeCard` |
| 4 | `/juegos/[slug]` | Más bloques (galería, YouTube, placeholder player) | `GameHeader`, `ImageCarousel`, `VideoEmbed`, player placeholder |
| 5 | `/portfolio` | UI RPG custom (tabs, timeline, skill tree) | `SkillTree`, `PixelTimeline` |
| 6 | `/` | Compone varios bloques dinámicos | `SectionBuilder`, `HeroBanner`, `PromoCarousel`, destacados, `LatestPosts` |

### 3. Auth mínima (al entrar Admin)

| # | Ruta | Componentes |
| --- | --- | --- |
| 7 | `/login` | `PixelInput`, `PixelButton`, Supabase Auth |

### 4. Admin — de lo más simple a lo más rico

| # | Ruta | Por qué ese orden | Componentes |
| --- | --- | --- | --- |
| 8 | `/admin/blog` | CRUD + Markdown + una imagen | `PixelDataTable`, form, `ImageUploader` |
| 9 | `/admin/games` | Más campos (gallery, youtube, logros, embed) | CRUD, `PixelStepper`, uploads |
| 10 | `/admin/config` | Editor de JSON/bloques del sitio | builder de `site_settings` |
| 11 | `/admin/stats` | Charts y agregados | `PixelStatCard`, bar/area charts |

### 5. Jugador

| # | Ruta | Componentes |
| --- | --- | --- |
| 12 | `/perfil` | HUD, XP, medallas |
| — | Ficha juego | ratings + comentarios (sobre la ficha ya hecha) |

### 6. Arcade (máxima complejidad front)

| # | Pieza | Notas |
| --- | --- | --- |
| 13 | `GodotWebPlayer` | iframe, JWT `postMessage`, fullscreen, badges; reemplaza el placeholder en `/juegos/[slug]` |

## Dependencias UI previstas

- `@pxlkit/ui-kit` — componentes pixel + íconos
- `react-markdown` + `remark-gfm` — posts
- `embla-carousel-react` (o equivalente) — carruseles home / galería juego

## Orden de construcción (checklist corto)

1. Layout + nav + `lib/api.ts` + Pxlkit  
2. Blog listado → blog detalle  
3. Juegos listado → ficha (galería/YouTube; player placeholder)  
4. Portfolio  
5. Home (`SectionBuilder`)  
6. Login → admin blog → admin games → admin config → admin stats  
7. Perfil + comments/ratings en ficha  
8. `GodotWebPlayer` real  

Cada ítem se marca en [`ROADMAP.md`](ROADMAP.md) al cerrar la etapa.
