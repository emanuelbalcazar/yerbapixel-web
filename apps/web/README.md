# YerbaPixel Web

Frontend Next.js del portal YerbaPixel Games: arcade web, blog, portfolio RPG y admin. UI con `@pxlkit/ui-kit` + Tailwind CSS v4. Deploy previsto en Vercel.

## Stack

- Next.js 16 (App Router) + TypeScript + Cache Components
- Tailwind CSS v4 + `@pxlkit/ui-kit` (superficie `pixel`)
- Supabase Auth via `@supabase/ssr` (pendiente)
- API Nest en `apps/api` (`NEXT_PUBLIC_API_URL`)

## Arranque

```bash
cp .env.example .env.local   # completar
npm install
npm run dev
```

Abrí [http://localhost:3000](http://localhost:3000). La API local corre en `3001`.

## Variables de entorno

Ver `.env.example`. Solo claves públicas:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `NEXT_PUBLIC_API_URL` — base **sin** `/api` (local `http://localhost:3001` o URL de Render)

Deploy: [`docs/DEPLOY.md`](../../docs/DEPLOY.md). Root Directory en Vercel = `apps/web`.

**Nunca** pongas `SUPABASE_SERVICE_ROLE_KEY` acá.

## Arquitectura

Mapa de etapas: [`docs/ROADMAP.md`](../../docs/ROADMAP.md). Detalle de páginas: [`docs/FRONTEND.md`](../../docs/FRONTEND.md).

### Capas

| Capa | Rol |
| --- | --- |
| `app/` | Rutas App Router. Componen; no meten reglas de negocio. |
| `components/<tema>/` | UI por dominio (`home`, `content`, `games`, …). |
| `lib/` | Cliente API, tipos, messages, helpers (`youtube`). |
| `messages/` | Copy de UI (`es.json`). La vitrina editable vive en `settings` (API). |
| `middleware.ts` | Matcher `/admin` y `/perfil` (guard Auth después). |

**URLs en español** (`/juegos`, `/blog`); **código en inglés** (`components/games`).

**Datos:** Server Components llaman a Nest (`lib/api.ts`). Envelope `{ success, data }`. Posts públicos vienen paginados (`items`, `page`, `totalPages`).

### Carpetas

```
src/
├── app/
│   ├── layout.tsx / providers.tsx / globals.css / manifest.ts
│   ├── page.tsx                      # home (SectionBuilder)
│   ├── (public)/
│   │   ├── blog/                     # listado + [slug]
│   │   ├── juegos/                   # catálogo + [slug]
│   │   ├── portfolio/ login/         # stubs
│   ├── (auth)/perfil/                # stub
│   └── admin/                        # stubs + layout
├── components/
│   ├── layout/                       # SiteHeader, SiteFooter
│   ├── home/                         # Hero, destacados, posts, CTA
│   ├── content/                      # PostCard, PostList, PostArticle, Markdown
│   ├── games/                        # GameList, GameDetail, carousel, player stub
│   ├── shared/                       # CoverImage, VideoEmbed, CatalogPagination
│   ├── pwa/                          # service worker register
│   └── arcade/ rpg/ admin/           # pendientes
├── messages/                         # es.json (+ en esqueleto)
├── lib/
│   ├── api.ts / api-types.ts
│   ├── home-data.ts / messages.ts
│   ├── youtube.ts
│   └── supabase/                     # Auth más adelante
└── middleware.ts

public/
├── brand/                            # logo, banner (fallback covers)
├── icons/                            # PWA
└── sw.js
```

### Estado actual (rutas)

| Ruta | Estado |
| --- | --- |
| `/` | Home modular (settings + API + messages) |
| `/blog`, `/blog/[slug]` | Listado paginado + detalle Markdown / YouTube |
| `/juegos`, `/juegos/[slug]` | Catálogo paginado + ficha (galería, videos, player stub) |
| `/portfolio`, `/login`, `/perfil`, `/admin/*` | Stub |

### Convenciones

- Página en `app/` compone; pieza de dominio en `components/<tema>/`.
- Pxlkit: `PixelButton`, `PixelCard`, `PixelContainer`, etc. Sin carpeta `ui/` propia.
- CSS Modules solo si hace falta (`page.module.css` al lado). No meter estilos de una ruta en `globals.css`.
- Covers rotas / `example.com` → `CoverImage` cae a `/brand/banner.jpeg`.
- Videos de post: campo `youtubeUrls` (API), no iframe en el Markdown.
- Responsive mobile-first (~390px). PWA instalable; el SW no cachea HTML.
- i18n preparado en `messages/`; MVP en español.

## Scripts útiles

```bash
npm run dev
npm run build
npm run start
npm run lint
```
