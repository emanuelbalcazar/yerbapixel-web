# YerbaPixel API

Backend NestJS + Prisma del portal YerbaPixel Games. Auth y datos vía Supabase; deploy previsto en Render.

## Stack

- NestJS (ESM) + Swagger
- Prisma 6 + PostgreSQL (Supabase)
- `class-validator` / `class-transformer`
- Vitest + Oxlint

## Arranque

```bash
cp .env.example .env   # completar con Supabase
npm install
npm run prisma:generate
npm run start:dev
```

| Recurso | URL |
| --- | --- |
| API | http://localhost:3001/api |
| Health | http://localhost:3001/api/health |
| Swagger | http://localhost:3001/docs |

## Variables de entorno

Ver `.env.example`. Importante:

- `SUPABASE_SERVICE_ROLE_KEY` vive **solo** acá (y en Render), nunca en `apps/web`
- `DATABASE_URL` → pooler `:6543` (`?pgbouncer=true`)
- `DIRECT_URL` → directo `:5432` (migraciones)

## Prisma

```bash
npm run prisma:generate
npm run prisma:migrate -- --name init   # con .env real
npm run prisma:studio
```

El schema está en `prisma/schema.prisma`. Seed todavía no.

## Estructura

```
src/
├── common/interfaces/   # contratos request / response
├── health/              # GET /api/health
├── prisma/              # PrismaModule + PrismaService
└── main.ts              # prefijo /api, ValidationPipe, Swagger
```

## Scripts útiles

```bash
npm run start:dev    # watch
npm run build
npm run format       # Prettier + pad de clases
npm run test
npm run test:e2e
npm run lint
```
