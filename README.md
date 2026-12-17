# YerbaPixel Games

Portal web del estudio indie: arcade en el navegador (Godot 4), blog, portfolio RPG y panel admin.

## Documentación

| Doc | Para qué |
| --- | --- |
| [`docs/VISION.md`](docs/VISION.md) | Qué es el producto, secciones, stack, reglas |
| [`docs/ROADMAP.md`](docs/ROADMAP.md) | Etapas de desarrollo (fácil → difícil) |
| [`docs/FRONTEND.md`](docs/FRONTEND.md) | Páginas, carpetas y componentes del front |
| [`docs/STATUS.md`](docs/STATUS.md) | Qué está hecho y el próximo paso |

El Documento Maestro PDF es privado; la visión del repo vive en `docs/`.

## Stack

| Capa | Tecnología | Deploy |
| --- | --- | --- |
| Frontend | Next.js + `@pxlkit/ui-kit` + Tailwind CSS v4 | Vercel |
| Backend | NestJS + Prisma | Render |
| Auth / DB / Storage | Supabase Cloud | Supabase |
| Juegos | Godot 4 Web (iframe + JWT) | Cloudflare Pages / itch.io |

## Estructura

```
yerbapixel-web/
├── apps/
│   ├── web/          # Next.js (portal, admin, player)
│   └── api/          # NestJS + Prisma (API REST)
├── docs/             # visión, roadmap, estado
├── .editorconfig
└── .gitignore
```

## Requisitos

- Node.js 20 o 22 LTS (o superior)
- npm
- Cuenta Supabase (no hace falta Postgres ni Docker local)
- Godot 4 (para el SDK de logros, más adelante)

## Desarrollo local

### API (`apps/api`)

```bash
cd apps/api
npm install
npm run prisma:generate
npm run start:dev
```

- API: http://localhost:3001/api
- Swagger: http://localhost:3001/docs
- Health: http://localhost:3001/api/health
- Health DB: http://localhost:3001/api/health/db

Detalle de Prisma (migrate, reset, SQL): [`apps/api/README.md`](apps/api/README.md).

### Web (`apps/web`)

```bash
cd apps/web
npm install
npm run dev
```

http://localhost:3000 — la API usa el puerto `3001`.

## Variables de entorno

Los `.env` no se suben a Git. Ver `.env.example` en cada app.

- `DATABASE_URL` / `DIRECT_URL` — pooler Supabase
- `SUPABASE_URL` + secret solo en **api**
- `NEXT_PUBLIC_*` (anon + API URL) solo en **web**

## Etapas (resumen)

1. Base / DB  
2. API lectura pública  
3. Web pública  
4. CORS + throttling  
5. Admin + Auth  
6. Jugadores (login, comments, ratings)  
7. Arcade Godot + logros  

Detalle en [`docs/ROADMAP.md`](docs/ROADMAP.md).
