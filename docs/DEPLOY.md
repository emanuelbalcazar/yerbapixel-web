# Deploy — Vercel (web) + Render (API)

Orden: **API en Render primero**, después la web en Vercel con la URL pública de la API.

## 1. Render — `apps/api`

1. [Render](https://dashboard.render.com) → **New** → **Blueprint** → conectá el repo `yerbapixel-web`.
2. Usa el `render.yaml` de la raíz (`rootDir: apps/api`).
3. Completá env (mismos valores que `.env` local):

| Variable | Valor |
| --- | --- |
| `DATABASE_URL` | Pooler Transaction `:6543` + `?pgbouncer=true` |
| `DIRECT_URL` | Pooler Session `:5432` |
| `SUPABASE_URL` | `https://[ref].supabase.co` |
| `SUPABASE_SERVICE_ROLE_KEY` | Solo en Render |
| `CORS_ORIGIN` | URL(s) de Vercel, coma-separadas (la cargás cuando exista el front) |
| `ITCH_USER` | Usuario de itch (`emanuelbalcazar`). Lo usa el admin para reactualizar el embed. |

4. Tras el primer deploy, probá:
   - `https://[servicio].onrender.com/api/health`
   - `https://[servicio].onrender.com/docs`

El `startCommand` corre `prisma migrate deploy` y luego `node dist/main`.

**Nota free tier:** el servicio se duerme ~15 min sin tráfico; el primer request puede tardar ~50–120 s.

### Keep-alive (recomendado fuera de GitHub Actions)

El workflow `.github/workflows/keep-alive.yml` ayuda, pero el **cron de Actions** es poco fiable (retrasos, jobs dropeados, se apaga si el repo queda inactivo 60 días). Mejor un pinger dedicado:

| Servicio | Intervalo free | URL a monitorear |
| --- | --- | --- |
| [cron-job.org](https://cron-job.org) | desde 1 min | `https://yerbapixel-web.onrender.com/api/health` |
| [UptimeRobot](https://uptimerobot.com) | 5 min | misma URL |

Pasos típicos (UptimeRobot):

1. Add New Monitor → **HTTP(s)**
2. URL: `https://yerbapixel-web.onrender.com/api/health`
3. Interval: **5 minutes**
4. Create Monitor

Opcional: segundo monitor a `https://yerbapixel-web.vercel.app/` (la web no “duerme” como Render, pero calienta SSR).

**Tope de horas:** Render Free da ~750 h/mes por workspace. Mantener **una** API despierta consume casi todo el mes.

### Alternativa sin Blueprint

- **Web Service** → Root Directory `apps/api`
- Build: `npm install && npx prisma generate && npm run build`
- Start: `npx prisma migrate deploy && npm run start:prod`
- Health Check Path: `/api/health`

## 2. Vercel — `apps/web`

1. [Vercel](https://vercel.com) → **Add New Project** → importá el mismo repo.
2. **Root Directory:** `apps/web` (Important).
3. Framework: Next.js (auto).
4. Env:

| Variable | Valor |
| --- | --- |
| `NEXT_PUBLIC_API_URL` | `https://[servicio].onrender.com` (**sin** `/api`) |
| `NEXT_PUBLIC_SUPABASE_URL` | Proyecto Supabase |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Anon key |

5. Deploy. Anotá la URL (`*.vercel.app`).
6. Volvé a Render y seteá `CORS_ORIGIN` con esa URL (y `http://localhost:3000` si querés). Redeploy de la API.

### CLI (opcional)

Desde `apps/web`, con sesión de Vercel:

```bash
npx vercel login
npx vercel link   # root = apps/web
npx vercel env add NEXT_PUBLIC_API_URL
npx vercel --prod
```

## Checklist

- [ ] Health API 200 en Render
- [ ] Migraciones aplicadas (`prisma migrate deploy` en el start)
- [ ] Web en Vercel carga home / juegos / blog
- [ ] `CORS_ORIGIN` apunta al dominio de Vercel
- [ ] Ningún `SERVICE_ROLE` en Vercel
