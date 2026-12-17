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
| Health DB | http://localhost:3001/api/health/db |
| Swagger | http://localhost:3001/docs |

## Variables de entorno

Ver `.env.example`. Importante:

- `SUPABASE_SERVICE_ROLE_KEY` vive **solo** acá (y en Render), nunca en `apps/web`
- `DATABASE_URL` → pooler Transaction `:6543` (`?pgbouncer=true`), host `aws-N-REGION.pooler.supabase.com`
- `DIRECT_URL` → pooler Session `:5432` (mismo host; evita el Direct `db.…` si no tenés IPv6)

## Prisma

Schema: `prisma/schema.prisma`. Migraciones: `prisma/migrations/`. SQL extra (RLS, trigger, storage): `prisma/supabase-setup.sql`. Seed todavía no.

### Primera vez (init)

Con `.env` completo y proyecto Supabase activo:

```bash
npm run prisma:generate
npm run prisma:migrate -- --name init
```

Eso crea `prisma/migrations/…_init/` y aplica las tablas en Supabase.

Después, en **Supabase → SQL Editor**, ejecutá el contenido de `prisma/supabase-setup.sql`.

### Día a día

```bash
# Generar el client tras cambiar el schema
npm run prisma:generate

# Nueva migración en desarrollo (pedí un nombre)
npm run prisma:migrate -- --name descripcion_del_cambio

# Ver si la DB está al día
npm run prisma:status

# UI para mirar tablas
npm run prisma:studio
```

### Reset (solo desarrollo)

Borra datos y tablas, vuelve a aplicar todas las migraciones. **No usar en producción.**

```bash
npm run prisma:reset
```

Si ya corriste `supabase-setup.sql`, después del reset volvé a ejecutarlo (RLS/trigger/storage no van en las migraciones Prisma).

### Producción / Render

El Blueprint `render.yaml` (raíz del monorepo) monta el servicio con:

```bash
npx prisma generate && npm run build
npx prisma migrate deploy && npm run start:prod
```

Manual: `npm run prisma:deploy` aplica migraciones pendientes sin crear archivos. Guía completa: [`docs/DEPLOY.md`](../../docs/DEPLOY.md).

## Formato de respuesta

Todos los endpoints usan el mismo envelope (interceptor + filtro globales). Los controladores devuelven el `data` crudo; no arman el wrapper a mano.

**Success**

```json
{
  "success": true,
  "data": { }
}
```

**Error** (HTTP status real + cuerpo)

```json
{
  "success": false,
  "error": {
    "statusCode": 404,
    "message": "Game not found",
    "error": "NotFound",
    "path": "/api/games/foo",
    "timestamp": "2026-12-17T03:00:00.000Z"
  }
}
```

En el front: si `success === true` leés `data`; si no, leés `error.message` / `error.statusCode`.

## Estructura

```
src/
├── common/
│   ├── filters/         # ApiExceptionFilter
│   ├── interceptors/    # ApiResponseInterceptor
│   └── interfaces/      # contratos request / response
├── auth/                # SupabaseService, AuthGuard, AdminGuard
├── me/                  # GET/PATCH /api/me
├── users/               # GET/PATCH /api/admin/users (ban)
├── games/               # GET /api/games
├── health/              # GET /api/health
├── prisma/              # PrismaModule + PrismaService
└── main.ts              # prefijo /api, ValidationPipe, Swagger, envelope
```

## Scripts útiles

```bash
npm run start:dev    # watch
npm run build
npm run format       # Prettier + pad de clases
npm run test
npm run test:ui      # UI en el browser (tests + coverage)
npm run test:cov     # cobertura % en terminal + HTML en coverage/
npm run test:e2e
npm run lint
```

`test:ui` abre Vitest UI (suele ser http://localhost:51204/\_\_vitest\_\_/). En la barra de la UI, abrí **Coverage** para ver el % por archivo; DTO, interfaces de tipos, modules y Prisma no entran en la métrica.  
`test:cov` imprime el resumen en terminal y genera `coverage/index.html`.
