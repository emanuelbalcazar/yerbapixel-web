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
- Auth: `/login`, `/perfil`, `/admin/users`; Nest `/api/me` + `/api/admin/users`
- **Deploy en producción:** web Vercel + API Render (URLs en el README)

## Decisiones vigentes

Ver también VISION. Resumen corto:

- Blog solo admin, sin comentarios; comentarios/ratings solo en juegos (post-v1)
- Imágenes de estudio en `game-assets`; carrusel de ficha = `gallery_urls`; videos = YouTube
- **v1 Auth:** solo admin. Jugadores públicos **sin registro**. Login en `/login` (sin link en nav); sin sign-up.
- Registro de jugadores, ratings y comentarios → Etapa 5
- **Responsive obligatorio** (mobile-first): ver info/blog/web; **jugar en celu no es requisito** (player desktop)
- **i18n preparado** (messages/locale), activar idiomas después
- **PWA:** se instala; el SW no cachea páginas. Offline, más adelante. CTA Instalar app en header.
- **Auth admin:** Supabase login; `/perfil`; `/admin/users` (listo para cuando haya jugadores). Datos de perfil vía Nest, no SQL en el front.
- Pooler Supabase (6543 transaction + 5432 session)

## Ahora / siguiente

1. Promover tu usuario a `role = admin` en `profiles` (y bucket `avatars` si falta).
2. **Admin contenido** — `/admin/games` (+ blog/config) con upload `game-assets`
3. **`/portfolio`** — experience API + UI (si aún falta)
4. Después: GodotWebPlayer real; ratings/comentarios con cuentas = Etapa 5

## Producción

| Servicio | URL |
| --- | --- |
| Web | https://yerbapixel-web.vercel.app |
| API | https://yerbapixel-web.onrender.com |

## Cómo retomar

“Leé `docs/STATUS.md` y `docs/VISION.md`; v1 sin registro público (login solo admin); sigue admin de juegos/blog o portfolio.”
