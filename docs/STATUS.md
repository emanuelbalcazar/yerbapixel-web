# YerbaPixel — Estado del proyecto

Documento vivo para retomar el trabajo en cualquier sesión. La visión completa está en el Documento Maestro (PDF v13).

## Hecho

- Monorepo `apps/api` (NestJS + Prisma 6 + Swagger) y `apps/web` (Next.js scaffold)
- Env: `apps/api/.env`, `apps/web/.env.local` (no van a Git); plantillas `.env.example`
- Prisma: schema + **una sola** migración `20261217001800_init` (incluye `gallery_urls` / `youtube_urls`)
- Supabase Cloud: DB reseteada y tablas recreadas; **volver a correr** `supabase-setup.sql` (RLS, trigger, bucket)
- Health: `GET /api/health` en módulo `health/`
- Interfaces request/response en `src/common/interfaces/`
- README raíz + README de api/web (comandos Prisma: generate, migrate, reset, deploy)

## Decisiones de producto / datos

- **Auth:** email/password en Supabase Auth (`auth.users`); app usa `profiles` (mismo UUID). Sin password en Prisma.
- **Posts (blog):** solo admin crea/edita; **sin comentarios**.
- **Comentarios:** solo en fichas de **juego**, usuario logueado.
- **Juegos:** `tags[]` = categorías; `gallery_urls[]` = carrusel (Storage); `youtube_urls[]` = embeds YouTube (no se sube video).
- **Imágenes mutables:** bucket `game-assets` (admin). Avatares de usuario → bucket `avatars` más adelante.
- **Home carrusel / bloques:** `site_settings` (JSON) + URLs de Storage.
- **Portfolio:** `experience_items` (timeline / skill tree).
- **Prisma IDE:** extensión pin a v6 (`.vscode/settings.json` → `prisma.pinToPrisma6`).
- **DB URLs:** pooler `aws-2-…pooler.supabase.com` (Transaction `:6543` + Session `:5432`); evitar Direct `db.…` sin IPv6.

## Pendiente

1. Commit de lo no pusheado (READMEs, migraciones, schema, sql, status)
2. Usuario admin: registrarse en Auth y `profiles.role = admin`
3. Sprint 2: CORS, Throttler, `SupabaseAuthGuard`, `AdminGuard`
4. Sprint 3: módulos games / posts / settings + endpoints
5. Sprint 4: Next + Pxlkit + login + middleware
6. Sprint 5: GodotWebPlayer + logros + stats

