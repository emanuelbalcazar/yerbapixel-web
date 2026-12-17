# YerbaPixel — Estado del proyecto

Documento vivo para retomar en cualquier sesión.

- Visión: [`VISION.md`](VISION.md)
- Etapas: [`ROADMAP.md`](ROADMAP.md)
- Front (páginas/componentes): [`FRONTEND.md`](FRONTEND.md)
- Deploy: [`DEPLOY.md`](DEPLOY.md)

Orden: **fácil → difícil** (público primero; auth y arcade al final).

## Hecho

- Monorepo `apps/api` (NestJS + Prisma 6 + Swagger) y `apps/web` (Next.js + Pxlkit)
- Env locales + `.env.example` (secrets fuera de Git)
- Prisma: migración `init`; Supabase + `supabase-setup.sql`
- API pública: games, posts, settings, health (+ envelope)
- Web pública: home, `/blog`, `/blog/[slug]`, `/juegos`, `/juegos/[slug]`
- Ficha de juego: embed on-demand, galería, videos, estructura de puntaje/comentarios
- Fallback de error / not-found; media URLs seguras (sin placeholders rotos)
- CORS (`CORS_ORIGIN`); PWA instalable (sin offline completo)
- **Deploy en producción:** web Vercel + API Render (URLs en el README)

## Decisiones vigentes

Ver también VISION. Resumen corto:

- Blog solo admin, sin comentarios; comentarios/ratings solo en juegos
- Imágenes de estudio en `game-assets`; carrusel de ficha = `gallery_urls`; videos = YouTube
- Login no bloquea etapas 1–2; entra en admin / jugadores
- **Posteriormente:** toda la API Nest con Bearer JWT salvo login/registro (+ health infra)
- **Responsive obligatorio** (mobile-first): ver info/blog/web; **jugar en celu no es requisito** (player desktop)
- **i18n preparado** (messages/locale), activar idiomas después
- **PWA:** se instala; el SW no cachea páginas. Offline, más adelante.
- Pooler Supabase (6543 transaction + 5432 session)

## Ahora / siguiente

1. **`/portfolio`** — experience API + UI (tabs / timeline / skill tree)
2. **Panel admin** — login mínimo → `/admin/blog` → games → config (Auth JWT entra acá)
3. Después: jugadores (ratings/comentarios vivos) → GodotWebPlayer real

## Producción

| Servicio | URL |
| --- | --- |
| Web | https://yerbapixel-web.vercel.app |
| API | https://yerbapixel-web.onrender.com |

## Cómo retomar

“Leé `docs/STATUS.md` y `docs/VISION.md`; seguimos portfolio y después admin del `ROADMAP.md`.”
