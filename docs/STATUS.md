# YerbaPixel — Estado del proyecto

Documento vivo para retomar en cualquier sesión.

- Visión: [`VISION.md`](VISION.md)
- Etapas: [`ROADMAP.md`](ROADMAP.md)
- Front (páginas/componentes): [`FRONTEND.md`](FRONTEND.md)

Orden: **fácil → difícil** (público primero; auth y arcade al final).

## Hecho

- Monorepo `apps/api` (NestJS + Prisma 6 + Swagger) y `apps/web` (Next.js scaffold)
- Env locales + `.env.example` (secrets fuera de Git)
- Prisma: migración única `20261217001800_init` (gallery/youtube incluidos)
- Supabase: tablas; **re-correr** `supabase-setup.sql` si falta tras el reset
- `GET /api/health` y `GET /api/health/db`
- `common/interfaces` para contratos
- Docs: VISION, ROADMAP, FRONTEND, STATUS; READMEs api/web
- Web instalable como PWA (manifest, íconos, service worker). Sin cache offline.
- Front base: Pxlkit, layout, `messages/es.json`, `lib/api.ts`, home modular (settings + API).

## Decisiones vigentes

Ver también VISION. Resumen corto:

- Blog solo admin, sin comentarios; comentarios/ratings solo en juegos
- Imágenes de estudio en `game-assets`; carrusel de ficha = `gallery_urls`; videos = YouTube
- Login no bloquea etapas 1–2; entra en admin / jugadores
- **Posteriormente:** toda la API Nest con Bearer JWT salvo login/registro (+ health infra)
- **Responsive obligatorio** (mobile-first): ver info/blog/web; **jugar en celu no es requisito** (player desktop)
- **i18n preparado** (messages/locale), activar idiomas después
- **PWA:** se instala en escritorio y celular. El service worker no cachea páginas. Offline, más adelante.
- Pooler Supabase `aws-2-…` (6543 + 5432 session)

## Ahora / siguiente

1. **Deploy:** API en Render + web en Vercel — ver [`DEPLOY.md`](DEPLOY.md)
2. **Etapa 1:** falta `experience` (portfolio); seed no urgente (Swagger / admin)
3. CORS vía `CORS_ORIGIN` (listo en `main.ts`); completar con la URL de Vercel

## Cómo retomar

“Leé `docs/STATUS.md` y `docs/VISION.md`; seguimos la etapa N del `ROADMAP.md`.”
