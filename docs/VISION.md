# YerbaPixel Games — Visión

Portal web del estudio indie: **arcade en el navegador**, blog del estudio, portfolio con estética RPG y panel admin. Marca pixel / retro; los jugadores pueden jugar en la web, desbloquear logros (logueados) y comentar en las fichas de juego.

> El Documento Maestro PDF es **privado**. Esta carpeta `docs/` es la visión versionada del repo.

## Qué es (y qué no)

| Es | No es |
| --- | --- |
| Escaparate del estudio + arcade web | Solo un catálogo estático |
| Blog de novedades/devlogs del estudio | Red social ni blog comunitario |
| Portfolio (experiencia / skill tree) | SaaS multi-tenant |
| Admin para publicar juegos, posts y config visual | CMS genérico para terceros |

## Secciones del producto

| Sección | Ruta | Acceso | Rol |
| --- | --- | --- | --- |
| Home | `/` | Público | Bloques dinámicos (`site_settings`): hero, carrusel, juegos destacados, noticias |
| Blog | `/blog`, `/blog/[slug]` | Público | Posts del estudio; **sin comentarios** |
| Juegos | `/juegos`, `/juegos/[slug]` | Público / Auth | Catálogo, ficha, player Godot, galería, YouTube, ratings y comentarios (logueado) |
| Portfolio | `/portfolio` | Público | Bio + timeline / skill tree (`experience_items`) |
| Login | `/login` | Admin (v1) | Sin registro público en v1; jugadores sin cuenta |
| Perfil | `/perfil` | Logueado | XP / logros del jugador |
| Admin | `/admin/*` | Solo admin | Blog, juegos, config visual, stats |

## Stack

| Capa | Tecnología | Deploy |
| --- | --- | --- |
| Frontend | Next.js (App Router) + `@pxlkit/ui-kit` + Tailwind CSS v4 | Vercel |
| Backend | NestJS + Prisma 6 + Swagger | Render (+ keep-alive) |
| Auth / DB / Storage | Supabase Cloud | Supabase |
| Juegos | Godot 4 Web (iframe + JWT `postMessage`) | Cloudflare Pages / itch.io |

### Seguridad (reglas fijas)

- `SUPABASE_SERVICE_ROLE_KEY` **solo** en Nest / Render; nunca en Next.
- **Token (JWT Supabase):** posteriormente **todos** los endpoints de negocio de Nest llevan `Authorization: Bearer <token>`, **excepto** login/registro (y el health de infra para keep-alive).
- Admin: además del JWT, `profiles.role === admin` (`AdminGuard`).
- Next: middleware protege `/admin/*` y `/perfil` (cuando exista Auth).
- Etapas 1–2 pueden exponer GETs públicos para armar la vitrina; al endurecer Auth, esas rutas pasan a exigir token (el front manda la sesión; invitado = sin llamar a lo protegido o con flujo guest si se define después).
- Lecturas vía RLS en Supabase; escrituras de negocio por la API Nest.

## Contenido y datos

- **Auth (v1):** solo admin con email/password (Supabase). Público sin registro. Perfil admin en `/perfil`. El front no consulta tablas: perfil/rol vía Nest `/api/me`. Registro de jugadores, ban de comunidad y “Entrar” en nav → Etapa 5.
- **Posts:** solo admin; sin hilos de comentarios; `youtube_urls` opcional (embeds en la ficha).
- **Comentarios y ratings:** solo en **juegos**, post-v1 (cuenta de jugador).
- **Juego:** `tags` (categorías), `gallery_urls` (carrusel en Storage), `youtube_urls` (embed), `game_embed_url` (Godot).
- **Imágenes del estudio:** bucket `game-assets` (admin). Avatares de usuario: bucket `avatars` más adelante.
- **Home / config:** `site_settings` (JSON) + URLs de Storage. Una key por idioma: `home.es`, `home.en` (mismo shape; cambia el copy).
- **Portfolio:** `experience_items`.

## Arquitectura (resumen)

```
Navegador
  ├─ Next.js (Vercel) ── Auth / lectura ──► Supabase
  └─ iframe Godot 4
         │  JWT (postMessage)
         └─ POST /api/achievements/unlock ──► NestJS + Prisma ──► Supabase
```

Monorepo:

```
yerbapixel-web/
├── apps/web/     # portal
├── apps/api/     # API REST
├── docs/         # visión, roadmap, estado
└── godot-sdk/    # AchievementManager (más adelante)
```

## Front (páginas y componentes)

Next App Router bajo `apps/web`. Mapa completo de rutas y componentes (`SectionBuilder`, `GameCartridgeCard`, `ImageCarousel`, `GodotWebPlayer`, admin, etc.): [`FRONTEND.md`](FRONTEND.md).

## Requisitos de producto (no negociables)

### Responsive (obligatorio desde el día 1)

La web **tiene que verse y usarse bien en mobile**. No es un nice-to-have: cada página y componente se valida en viewport chico (≥320px) además de desktop.

- Layout mobile-first (Tailwind: base → `sm`/`md`/`lg`)
- Nav usable en touch (menú colapsable)
- Carruseles y tablas admin: adaptados o con scroll horizontal consciente; nada “solo desktop”
- Probar en DevTools device mode al cerrar cada página de la Etapa 2+

**Mobile vs arcade:** en el celular **probablemente no se pueda jugar** el embed Godot (límites de WebGL/controles/navegador). Eso está bien. En mobile el objetivo es **consultar**: home, blog, catálogo, ficha (info, galería, YouTube), portfolio. El player puede ocultarse, mostrarse como “mejor en desktop” o degradar con CTA; la información de la ficha sigue siendo usable.

### Instalable (PWA)

Hay **dos niveles** de instalación, con orígenes distintos. El navegador solo ofrece “Instalar app” para el origen donde estás; no se puede instalar la PWA de un juego desde el dominio del portal sin abrir la URL del juego.

#### 1. PWA del portal (estudio) — ya en curso

La web Next se instala en **escritorio** y **celular** como app del estudio: manifest, íconos y service worker en Vercel.

- Chrome / Edge (desktop y Android): el navegador puede ofrecer instalar solo; **igual** la UI del portal muestra un control claro (“Instalar app” / “Agregar a inicio”) para que el usuario lo haga a mano: en Chromium con `beforeinstallprompt`; en iOS, instrucciones (Compartir → Agregar a inicio).
- El control vive en el chrome del sitio (header, menú o footer), no es un banner agresivo en el hero. Si la app ya está instalada o el evento no está disponible, el control se oculta o pasa a modo “cómo instalar”.
- iPhone / iPad: no hay prompt nativo programático; solo la guía manual (`appleWebApp`).
- Al abrirla instalada hace falta red. El cache offline queda para cuando haya páginas reales: no cachear a ciegas el HTML de Next.

#### 2. PWA por juego (app separada) — Etapa 6 / arcade

Cada juego Godot se puede instalar como **app propia** (ícono y nombre del título), que abre **directo el juego** sin pasar por el portal.

- **Hosting:** export web en Cloudflare Pages (u otro estático), no en Vercel junto al Next. La URL es la de `game_embed_url` / `gameEmbedUrl`.
- **En el host del juego:** `manifest` + service worker propios (`display: standalone`, `start_url` del juego). El binario Godot (HTML + WASM + `.pck`) **es** la página; no es un iframe envuelto.
- **En el portal:** no es una “mini-PWA embebida”. La ficha integra así:
  - **Jugar** → iframe a `gameEmbedUrl` (como hoy / `GameEmbed`).
  - **Instalar** → abre la misma URL del juego (p. ej. con `?install=1`); ahí el origen del juego dispara `beforeinstallprompt` (Chrome/Edge/Android) o se indica “Agregar a inicio” (iOS).
- **Resultado:** N íconos (uno por juego) + el del portal. Desktop es el foco de juego; en mobile la PWA del título puede existir, pero el arcade en celu sigue siendo secundario (ver *Mobile vs arcade*).
- JWT / logros (`postMessage` → Nest) aplican al embed y, si hace falta, a la app standalone del juego hablando con la API.

La ficha embebe itch/HTML y deja el fullscreen al control del iframe; **Abrir en pestaña** abre la misma URL. Con itch como host, la PWA del título queda para más adelante (host propio).

### Multilenguaje (preparar ahora, activar después)

Dejar la app **lista para i18n** sin traducir todo aún. Convención:

- Textos de UI (botones, labels, nav, errores) → claves / diccionarios, no strings hardcodeados en JSX a largo plazo
- Contenido de negocio (títulos de juegos, posts) → por ahora un idioma en DB; más adelante campos o filas por locale
- `site_settings` → una key por idioma (`home.es`, `home.en`); la API/web elige según locale
- Rutas preparadas para prefijo o segmento de locale (ej. `/es/juegos`, `/en/games`) cuando se active
- Librería prevista en Next: `next-intl` (u equivalente App Router); carpeta `messages/` o `locales/`
- API: aceptar `Accept-Language` o `?lang=` cuando exista contenido multi; no bloquea Etapa 1

Primera lengua de trabajo: **español**. Inglés (u otros) cuando haya contenido y diccionarios.

## Principio de entrega

Construir **de lo fácil a lo difícil**: superficie pública primero (API de lectura + páginas), después admin/auth, después interacción de jugadores, al final el puente arcade Godot.

- Etapas: [`ROADMAP.md`](ROADMAP.md)
- Front: [`FRONTEND.md`](FRONTEND.md)
- Estado: [`STATUS.md`](STATUS.md)
