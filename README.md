# Al-Qudwah (Faris Hammadi)

Cinematic scroll experience built with React (Create React App + CRACO).

## Run locally

```bash
cd frontend
npm install --legacy-peer-deps
npm start
```

## Deploy (Vercel)

- **Root Directory:** `frontend`
- **Install Command:** `npm install --legacy-peer-deps`
- **Build Command:** `npm run build`
- **Output Directory:** `build`

See `frontend/vercel.json` for the project config.

### Supabase keep-alive (daily cron)

Free-tier Supabase projects pause after ~7 days without API activity. A Vercel Cron job hits `/api/cron/keep-alive` once per day (08:00 UTC).

1. In **Supabase → SQL Editor**, run `frontend/supabase/keepalive.sql` (creates `_keepalive` table).
2. In **Vercel → Settings → Environment Variables** (Production), add:
   - `SUPABASE_URL` — same value as `REACT_APP_SUPABASE_URL`
   - `SUPABASE_SERVICE_ROLE_KEY` — from Supabase → Settings → API (never expose to the browser)
   - `CRON_SECRET` — random string (e.g. `openssl rand -hex 32`); Vercel Cron sends `Authorization: Bearer <CRON_SECRET>`
3. Redeploy so `vercel.json` crons are registered.

Manual test after deploy:

```bash
curl -H "Authorization: Bearer YOUR_CRON_SECRET" https://YOUR_DOMAIN/api/cron/keep-alive
```
