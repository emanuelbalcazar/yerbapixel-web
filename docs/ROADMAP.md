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

**Regla:** a partir de acá, los servicios Nest van con **JWT**, excepto login/registro (y `/api/health*` de infra).

### API

- [ ] Supabase Auth + trigger `profiles` verificado
- [ ] `SupabaseAuthGuard` en rutas de negocio (todo menos auth + health)
- [ ] `AdminGuard` en CRUD admin
- [ ] CRUD admin: games, posts, settings + upload `game-assets`
- [ ] Ir cerrando GETs que en Etapa 1 eran públicos para que exijan Bearer

### Front (admin de menor → mayor complejidad)

- [ ] `middleware.ts` — `/admin/*`
- [ ] `/login` (mínimo para entrar como admin)
- [ ] `/admin/blog` — tabla + formulario + `ImageUploader` + Markdown
- [ ] `/admin/games` — CRUD, logros, gallery/youtube/embed
- [ ] `/admin/config` — editor `site_settings`
- [ ] `/admin/stats` — charts (puede esperar a tener datos de Etapa 6)
- [ ] Usuario `role = admin`

## Etapa 5 — Jugadores (páginas + interacción)

### Front

- [ ] `/login` completo (registro + sesión)
- [ ] `/perfil` — HUD, XP, medallas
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

- Comentarios en blog
- Multi-autor de posts
- Avatares de usuario (bucket `avatars` cuando haga falta)
- App móvil nativa

## Cómo usar este archivo

Al cerrar una etapa, marcar checks y actualizar [`STATUS.md`](STATUS.md).
