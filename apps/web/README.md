# YerbaPixel Web

Frontend Next.js del portal YerbaPixel Games: arcade web, blog, portfolio RPG y admin. UI con `@pxlkit/ui-kit` + Tailwind CSS v4. Deploy previsto en Vercel.

## Stack

- Next.js (App Router) + TypeScript
- Tailwind CSS v4
- `@pxlkit/ui-kit` (pendiente de cablear en vistas)
- Supabase Auth via `@supabase/ssr` (pendiente)
- Consume la API Nest en `apps/api`

## Arranque

```bash
cp .env.example .env.local   # completar
npm install
npm run dev
```

Abrí [http://localhost:3000](http://localhost:3000).

La API local corre en el puerto `3001` (`NEXT_PUBLIC_API_URL`).

## Variables de entorno

Ver `.env.example`. Solo claves públicas:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `NEXT_PUBLIC_API_URL` — ej. `http://localhost:3001`

**Nunca** pongas `SUPABASE_SERVICE_ROLE_KEY` acá.

## Estructura (objetivo)

Mapa completo de páginas y componentes: [`docs/FRONTEND.md`](../../docs/FRONTEND.md). Etapas: [`docs/ROADMAP.md`](../../docs/ROADMAP.md).

```
src/
├── app/
│   ├── page.tsx              # home
│   ├── (public)/             # blog, juegos, portfolio, login (stubs)
│   ├── (auth)/perfil/        # stub
│   └── admin/                # stubs + layout
├── components/
│   ├── shared/ layout/ home/ # listos
│   ├── content/ games/       # cards; resto después
│   └── arcade/ rpg/ admin/   # carpetas listas
├── messages/                 # es.json; en.json esqueleto
├── lib/                      # api, home-data, messages; supabase/
└── middleware.ts             # matcher /admin y /perfil (sin guard aún)
```

Base lista: Pxlkit, home modular, rutas futuras con `ComingSoon`. Sin datos en la API, la home usa `messages/es.json`.

**CSS:** si una página o componente necesita estilos propios → `page.module.css` / `nombre.module.css` al lado. No en `globals.css`. Stubs sin estilos no llevan un module vacío.

**Requisitos:** responsive (mobile sí o sí) para home, blog, catálogo y fichas. Jugar el arcade en el celu **no** es obligatorio (mejor en desktop). **Instalable como PWA** en escritorio y celular (`app/manifest.ts`, `public/icons/`, `public/sw.js`). El service worker se registra en producción y no cachea el HTML. **Preparar** multilenguaje (`messages/`, futuro `next-intl`) sin bloquear el MVP en español.

## Scripts útiles

```bash
npm run dev
npm run build
npm run start
npm run lint
```
