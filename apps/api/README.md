# YerbaPixel API

Backend NestJS + Prisma del portal YerbaPixel Games. Auth y datos vía Supabase; deploy previsto en Render.

## Stack

- NestJS (ESM) + Swagger
- Prisma 6 + PostgreSQL (Supabase)
- `class-validator` / `class-transformer`
- Vitest + Oxlint

## Arranque (código ya con DB lista)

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

---

## Instalación limpia (Supabase + Prisma)

Orden fijo. No saltear el SQL de setup.

### 1. Proyecto Supabase

1. Creá un proyecto (o usá uno vacío).
2. Copiá URL, anon key, **service role** y las connection strings del pooler a `.env`.

### 2. Tablas (migración Prisma)

En el repo hay **una** migración: `prisma/migrations/20260317223000_init/`.

```bash
npm run prisma:generate
npm run prisma:deploy
```

Eso crea enums/tablas e historial en `_prisma_migrations`.  
En desarrollo local, si todavía no hay historial y preferís el flujo de Prisma Dev:

```bash
npm run prisma:migrate -- --name init
```

**No renombres** carpetas de migración una vez que esa DB (local o prod) las registró. Un rename deja filas huérfanas y Render falla con **P3009**.

### 3. SQL de Supabase (obligatorio después de migrate)

En **Supabase → SQL Editor**, ejecutá entero `prisma/supabase-setup.sql`:

- `GRANT` (sin esto: permission denied)
- Trigger `on_auth_user_created` → inserta en `public.profiles` al registrarse en Auth
- RLS (lectura pública; Nest con service role bypasea)
- Bucket / policies de storage (avatars, etc.)

Tras un `migrate reset`, un `DROP SCHEMA public`, o un wipe: **volvés a correr este archivo**. No va dentro de las migraciones Prisma.

### 4. Primer admin (seed)

En `.env`:

```env
SEED_ADMIN_EMAIL="admin@example.com"
SEED_ADMIN_PASSWORD="cambia-esto"
SEED_ADMIN_USERNAME="admin"
SEED_ADMIN_NAME="Admin"
```

```bash
npm run prisma:seed
```

Crea o repara el admin completo:

1. User en Auth (password, email confirmado, metadata)
2. Profile en `profiles` con rol `admin`

Idempotente. `prisma:reset` también corre el seed al final si esas env están.  
Después entrás por `/login` con ese email/password.

Campos mínimos de contenido (el resto es opcional):

| Recurso | Obligatorio |
| --- | --- |
| Post | `slug`, `title`, `summary`, `content` |
| Game | `slug`, `title`, `description` |

### 5. Checklist post-install

```sql
-- Trigger instalado
SELECT tgname FROM pg_trigger WHERE tgname = 'on_auth_user_created';

-- Una sola migración, aplicada
SELECT migration_name, finished_at, rolled_back_at
FROM "_prisma_migrations"
ORDER BY started_at;

-- Auth vs profiles
SELECT
  (SELECT count(*) FROM auth.users) AS auth_users,
  (SELECT count(*) FROM public.profiles) AS profiles;
```

| Check | Esperado |
| --- | --- |
| Migración | Solo `20260317223000_init` con `finished_at` no null |
| Trigger | `on_auth_user_created` |
| Seed | `npm run prisma:seed` → Auth + profile `admin` |
| Login | `/login` con `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD` |

---

## Prisma — día a día

Schema: `prisma/schema.prisma`. Migraciones: `prisma/migrations/`. SQL extra: `prisma/supabase-setup.sql`. Seed admin: `prisma/seed.mjs` (`npm run prisma:seed`).

```bash
npm run prisma:generate                          # tras cambiar schema
npm run prisma:migrate -- --name descripcion     # nueva migración (dev)
npm run prisma:status
npm run prisma:studio
```

### Reset (solo desarrollo / DB descartable)

```bash
npm run prisma:reset
```

Después: otra vez `supabase-setup.sql`. **No usar en producción con datos que importen.**

### Producción / Render

El Blueprint `render.yaml` usa:

```bash
npx prisma generate && npm run build
npx prisma migrate deploy && npm run start:prod
```

`migrate deploy` **no** reaplica migraciones ya `finished`. Solo aplica pendientes.  
**No saques** `migrate deploy` del startCommand: sin eso, un schema nuevo no llega a prod.

Guía de hosting: [`docs/DEPLOY.md`](../../docs/DEPLOY.md).

---

## Recuperación (P3009 / schema roto)

### P3009 — migración failed

Render (u otra máquina) ve una fila failed en `_prisma_migrations` y **no arranca**. Suele ser un nombre viejo (`20261217001800_init`) tras un rename.

```sql
SELECT migration_name, finished_at, rolled_back_at, started_at
FROM "_prisma_migrations"
ORDER BY started_at;
```

```sql
-- Borrar solo la fallida / huérfana (nombre que YA NO está en prisma/migrations/)
DELETE FROM "_prisma_migrations"
WHERE migration_name = '20261217001800_init';
```

Tiene que quedar **solo** `20260317223000_init` con `finished_at` lleno. Recién ahí redeploy.

Desde local (mismo `.env` de esa DB):

```bash
npm run prisma:resolve -- --rolled-back 20261217001800_init   # si aún figura failed
npm run prisma:resolve -- --applied 20260317223000_init       # solo si el schema ya está y falta el registro
npm run prisma:status
```

### Wipe total del schema `public` (DB vacía)

Borra tablas, enums y `_prisma_migrations`. **No** toca `auth.users`.

```sql
DROP SCHEMA public CASCADE;
CREATE SCHEMA public;
GRANT ALL ON SCHEMA public TO postgres;
GRANT ALL ON SCHEMA public TO public;
GRANT USAGE ON SCHEMA public TO anon, authenticated, service_role;
```

Después:

```bash
npm run prisma:deploy
```

Luego `supabase-setup.sql` completo y `npm run prisma:seed`.

---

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
├── auth/                # login Swagger, guards, bootstrap admin
├── me/                  # GET/PATCH /api/me
├── users/               # GET/PATCH /api/admin/users (ban)
├── games/               # público + admin CRUD
├── posts/               # público + admin CRUD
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
