# YerbaPixel — Roadmap (fácil → difícil)

Orden de desarrollo acordado. Cada etapa deja algo usable antes de subir la complejidad.

Páginas y componentes del front: [`FRONTEND.md`](FRONTEND.md).  
Visión de producto: [`VISION.md`](VISION.md).

## Etapa 0 — Base (hecha / cerrar)

Repo, Prisma, Supabase (tablas + RLS/trigger/storage), health API, env, docs.

- [x] Monorepo api + web
- [x] Schema + migración `init`
- [x] Confirmar `supabase-setup.sql` tras el último reset
- [x] Commits al día
- [x] Docs VISION / ROADMAP / FRONTEND / STATUS

## Etapa 1 — API de lectura pública

Lo más simple: exponer contenido ya modelado, sin Auth.

- `GET /api/games` y `GET /api/games/:slug` (solo `is_published`)
- `GET /api/posts` y `GET /api/posts/:slug`
- `GET /api/settings` (keys públicas, ej. home)
- `GET /api/experience` (portfolio)
- Datos de prueba (Prisma Studio o seed mínimo)

## Etapa 2 — Web pública (páginas de menor → mayor complejidad)

Sin login. Detalle y justificación del orden: [`FRONTEND.md`](FRONTEND.md).

### Setup front

- [x] PWA instalable: `manifest.ts`, íconos, `sw.js` (offline completo, después)
- [x] `@pxlkit/ui-kit` + estilos en `globals.css` + providers
- [x] `lib/api.ts` (cliente Nest)
- [x] `components/layout` — `SiteHeader`, `SiteFooter`, nav **responsive** (menú mobile)
- [x] Carpeta `messages/es.json` lista para i18n; copy de UI ahí (settings = vitrina)
- [ ] Criterio de cierre de cada página: se ve bien en **mobile** (~390px) y desktop

### Páginas (en este orden; todas responsive)

- [x] `/blog` — `PostCard` (lo más simple)
- [x] `/blog/[slug]` — `MarkdownRenderer` (sin comentarios)
- [x] `/juegos` — `GameGrid` / `GameCartridgeCard`
- [x] `/juegos/[slug]` — header, `ImageCarousel`, `VideoEmbed`, player on-demand
- [ ] `/portfolio` — tabs, `SkillTree`, `PixelTimeline`
- [x] `/` básica — `SectionBuilder`, `HeroBanner`, destacados, latest posts (settings opcional + messages)
- [x] Deploy Vercel (web) + Render (API)

## Etapa 3 — Endurecer Nest para el front

Cuando el browser llame a la API de verdad.

- [x] CORS (Vercel + localhost) vía `CORS_ORIGIN`
- [ ] Throttler
- Prefijos / Swagger / health ya existen

## Etapa 4 — Admin + API con token (Auth entra acá)

**Regla (v1):** login **solo admin**. El público juega y navega **sin cuenta**. JWT en rutas de admin/`/me`; GETs públicos siguen abiertos.

### API

- [x] Supabase Auth + trigger `profiles` verificado
- [x] `SupabaseAuthGuard` + ban soft (`banned_at`) en rutas autenticadas (`/me`, `/admin/users`)
- [x] `AdminGuard` en admin users
- [ ] Extender JWT a resto de rutas de negocio (cuando cierre lo público)
- [ ] CRUD admin: games, posts, settings + upload `game-assets`
- [x] Admin users: listar + ban / unban (útil desde Etapa 5)

### Front (admin de menor → mayor complejidad)

- [x] `middleware.ts` — `/admin/*` y `/perfil` (solo admin)
- [x] `/login` admin-only (sin registro; sin link en nav público)
- [x] `/perfil` — datos, avatar, contraseña (admin)
- [x] `/admin/users` — listado y baneo
- [ ] `/admin/blog` — tabla + formulario + `ImageUploader` + Markdown
- [ ] `/admin/games` — CRUD, logros, gallery/youtube/embed
- [ ] `/admin/config` — editor `site_settings`
- [ ] `/admin/stats` — charts (puede esperar a tener datos de Etapa 6)
- [x] Usuario `role = admin` (promoción manual en DB / Studio)

## Etapa 5 — Jugadores (páginas + interacción)

**Fuera de v1.** Acá entra registro público y la comunidad.

### Front

- [ ] Registro público + “Entrar” en nav
- [ ] `/perfil` de jugador — HUD, XP, medallas
- [ ] En ficha de juego: estrellas (1–5) + lista/form de comentarios

### API

- [ ] `POST` rate / comments; `DELETE` comment (autor o admin)
- [ ] `GET` logros del usuario

## Etapa 6 — Arcade Godot (lo más difícil)

### Front

- [ ] `components/arcade/GodotWebPlayer.tsx` (iframe, JWT, fullscreen, badges)
- [ ] Sustituir placeholder en `/juegos/[slug]`
- [ ] `/admin/stats` — `PixelStatCard`, charts

### Godot / API

- [ ] `AchievementManager.gd` → `POST /api/achievements/unlock`
- [ ] Vistas de juego + agregados admin
- [ ] Deploy juegos web + keep-alive Render

## Fuera de alcance por ahora

- Registro / cuentas de jugador (v1 sin auth pública)
- Comentarios en blog
- Multi-autor de posts
- App móvil nativa

## Cómo usar este archivo

Al cerrar una etapa, marcar checks y actualizar [`STATUS.md`](STATUS.md).
