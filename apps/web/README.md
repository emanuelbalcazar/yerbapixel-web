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

```
src/
├── app/            # rutas App Router (public, auth, admin)
├── components/     # content/, arcade/, rpg/, admin/
├── lib/            # supabase/, api.ts
└── middleware.ts   # protege /admin/* y /perfil
```

Hoy está el scaffold de Next; las secciones del documento maestro se van armando en los sprints.

## Scripts útiles

```bash
npm run dev
npm run build
npm run start
npm run lint
```
