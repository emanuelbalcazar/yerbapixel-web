# YerbaPixel Games

Portal web del estudio indie: arcade en el navegador (Godot 4), blog, portfolio RPG y panel admin.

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

- API: [http://localhost:3001/api](http://localhost:3001/api)
- Swagger: [http://localhost:3001/docs](http://localhost:3001/docs)
- Health: [http://localhost:3001/api/health](http://localhost:3001/api/health)

Con Supabase configurado en `.env` (solo tablas, sin seed todavía):

```bash
npm run prisma:migrate -- --name init
```

### Web (`apps/web`)

```bash
cd apps/web
npm install
npm run dev
```

Abrí [http://localhost:3000](http://localhost:3000). La API usa el puerto `3001`.

## Variables de entorno

Los `.env` no se suben a Git. En Sprint 1 van en `apps/api/.env` (ver documento maestro):

- `DATABASE_URL` / `DIRECT_URL` — Supabase Postgres
- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE_KEY` — **solo en NestJS / Render**, nunca en Next.js

## Estado y decisiones

Para retomar en otra sesión: [`docs/STATUS.md`](docs/STATUS.md) (qué está hecho, decisiones de datos, próximo paso).

## Roadmap (sprints)

1. Repo, Prisma, seguridad Supabase (RLS, trigger profiles, storage) — en curso / casi cerrado
2. NestJS blindado (guards, throttling, `/api/health`)
3. Endpoints de contenido + deploy Render
4. Frontend base + Pxlkit + middleware auth
5. Arcade Godot 4, logros, perfil y stats admin
