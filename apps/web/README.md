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
├── app/            # (public)/, (auth)/perfil, admin/
├── components/     # layout/, home/, games/, content/, rpg/, arcade/, admin/
├── lib/            # api.ts, supabase/
└── middleware.ts   # /admin/* y /perfil
```

Hoy está el scaffold de Next; la Etapa 2 del roadmap arma la web pública.

**Requisitos:** responsive (mobile sí o sí) para home, blog, catálogo y fichas. Jugar el arcade en el celu **no** es obligatorio (mejor en desktop). **Instalable como PWA** en escritorio y celular (`app/manifest.ts`, `public/icons/`, `public/sw.js`). El service worker se registra en producción y no cachea el HTML. **Preparar** multilenguaje (`messages/`, futuro `next-intl`) sin bloquear el MVP en español.

## Scripts útiles

```bash
npm run dev
npm run build
npm run start
npm run lint
```
