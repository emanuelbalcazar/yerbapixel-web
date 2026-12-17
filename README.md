# YerbaPixel Games

Portal del estudio indie: arcade en el navegador (Godot 4), blog, portfolio y panel admin.  
Monorepo con API Nest + web Next; auth, DB y storage en Supabase.

<p align="center">
  <img src="docs/brand/banner.jpeg" alt="Yerba Pixel Games" width="720" />
</p>

## Qué incluye

| Área | Contenido |
| --- | --- |
| Juegos | Catálogo público, ficha con galería / YouTube, player embebido |
| Blog | Posts del estudio (solo admin; sin comentarios) |
| Portfolio | Experiencia / skill tree (lectura pública) |
| Jugadores | Login, ratings y comentarios **en fichas de juego** |
| Admin | CRUD de contenido (más adelante, con JWT) |

Responsive mobile-first para mirar la web; jugar en celu no es requisito (player pensado desktop).

## Producción

| Servicio | URL |
| --- | --- |
| Web (Vercel) | https://yerbapixel-web.vercel.app |
| API (Render) | https://yerbapixel-web.onrender.com |
| Swagger | https://yerbapixel-web.onrender.com/docs |
| Health | https://yerbapixel-web.onrender.com/api/health |

## Documentación

| Doc | Para qué |
| --- | --- |
| [`docs/VISION.md`](docs/VISION.md) | Producto, secciones, stack, reglas |
| [`docs/ROADMAP.md`](docs/ROADMAP.md) | Etapas fácil → difícil |
| [`docs/FRONTEND.md`](docs/FRONTEND.md) | Páginas y componentes del front |
| [`docs/STATUS.md`](docs/STATUS.md) | Qué está hecho y el próximo paso |
| [`docs/brand/`](docs/brand/) | Logo y banner |
| [`apps/api/README.md`](apps/api/README.md) | Prisma, envelope de respuesta, scripts API |
| [`apps/web/README.md`](apps/web/README.md) | Arranque del front |
| [`docs/DEPLOY.md`](docs/DEPLOY.md) | Deploy Vercel (web) + Render (API) |

El Documento Maestro PDF es privado; la visión versionada vive en `docs/`.

## Stack

| Capa | Tecnología | Deploy |
| --- | --- | --- |
| Frontend | Next.js + `@pxlkit/ui-kit` + Tailwind CSS v4 | Vercel |
| Backend | NestJS (ESM) + Prisma 6 + Swagger | Render |
| Auth / DB / Storage | Supabase Cloud | Supabase |
| Juegos | Godot 4 Web (iframe + JWT) | Cloudflare Pages / itch.io |

## Estructura

```
yerbapixel-web/
├── apps/
│   ├── web/                 # Next.js — portal, admin, player
│   │   └── public/brand/    # logo/banner para la web
│   └── api/                 # NestJS + Prisma — REST + Swagger
├── docs/
│   ├── brand/               # logo + banner (README)
│   ├── VISION.md
│   ├── ROADMAP.md
│   ├── FRONTEND.md
│   └── STATUS.md
├── .editorconfig
└── .gitignore
```

## Estado actual (resumen)

- Monorepo api + web, env locales, Prisma `init`, health API
- Envelope global: `{ success, data }` / `{ success, false, error }`
- `GET /api/games` y `GET /api/games/:slug` (solo publicados) + Swagger
- Siguiente: más lectura pública (posts, settings, experience) → web pública

Detalle vivo: [`docs/STATUS.md`](docs/STATUS.md).

## Requisitos

- Node.js **20** o **22** LTS
- npm
- Cuenta Supabase (sin Postgres/Docker local)
- Godot 4 (SDK de logros, más adelante)

## Desarrollo local

### 1. API (`apps/api`)

```bash
cd apps/api
cp .env.example .env   # completar con Supabase
npm install
npm run prisma:generate
npm run start:dev
```

| Recurso | URL |
| --- | --- |
| API | http://localhost:3001/api |
| Swagger | http://localhost:3001/docs |
| Health | http://localhost:3001/api/health |
| Health DB | http://localhost:3001/api/health/db |

Prisma (migrate, reset, `supabase-setup.sql`): [`apps/api/README.md`](apps/api/README.md).

### 2. Web (`apps/web`)

```bash
cd apps/web
cp .env.example .env.local
npm install
npm run dev
```

http://localhost:3000 — la API escucha en `3001`.

## API — contrato de respuesta

Todos los endpoints Nest usan el mismo formato (ver también Swagger):

```json
{ "success": true, "data": { } }
```

```json
{
  "success": false,
  "error": {
    "statusCode": 404,
    "message": "…",
    "path": "/api/…",
    "timestamp": "…"
  }
}
```

Lectura pública lista: **games**. Posts / settings / experience siguen el mismo patrón de módulo.

## Variables de entorno

Los `.env` no van a Git. Copiá `.env.example` en cada app.

| Variable | App | Notas |
| --- | --- | --- |
| `DATABASE_URL` | api | Pooler Transaction `:6543` (`?pgbouncer=true`) |
| `DIRECT_URL` | api | Pooler Session `:5432` (migraciones) |
| `SUPABASE_URL` + service role | api | **Nunca** en el front |
| `NEXT_PUBLIC_SUPABASE_*` | web | Anon / publishable |
| `NEXT_PUBLIC_API_URL` | web | Base sin `/api` (ej. `http://localhost:3001` o URL Render) |
| `CORS_ORIGIN` | api | URL(s) de Vercel, coma-separadas |

## Etapas (resumen)

1. Base / DB  
2. API lectura pública  
3. Web pública  
4. CORS + throttling  
5. Admin + Auth (JWT)  
6. Jugadores (login, comments, ratings)  
7. Arcade Godot + logros  

Orden acordado: fácil → difícil. Detalle en [`docs/ROADMAP.md`](docs/ROADMAP.md).

## Cómo retomar

Leé [`docs/STATUS.md`](docs/STATUS.md) y seguí la etapa N de [`docs/ROADMAP.md`](docs/ROADMAP.md).
