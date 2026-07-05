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

## Hero card shader backgrounds

The animated gradient backgrounds on the hero carousel cards live in:

**`frontend/src/components/hero/HeroCardGradient.jsx`**

That file uses [`@paper-design/shaders-react`](https://www.npmjs.com/package/@paper-design/shaders-react) (`MeshGradient`). Two constants control the look:

### Colours (shared by all 3 cards)

Edit `HERO_GRADIENT_COLORS` — an array of hex colours passed to `MeshGradient`:

```js
const HERO_GRADIENT_COLORS = ['#2e8a56', '#f5f5f5', '#9ec185', '#2e8a56'];
```

Change these values to try new palettes. All cards use the same colours; only motion differs per card.

### Motion (one entry per card)

Edit `HERO_GRADIENT_MOVEMENT` — an array of objects, index `0` / `1` / `2` maps to each hero card:

| Prop | What it does |
|------|----------------|
| `speed` | Animation speed |
| `distortion` | Mesh warp amount |
| `swirl` | Swirl intensity |
| `scale` | Pattern zoom |
| `rotation` | Gradient rotation (degrees) |
| `offsetX`, `offsetY` | Pan the pattern |
| `frame` | Starting animation frame (offsets phase between cards) |

### Other knobs in the same file

- **Dark overlay** (active vs inactive card): the `div` after `MeshGradient` uses `0.12` / `0.38` opacity.
- **Performance cap**: `maxPixelCount={90000}` on `MeshGradient` — lower if cards feel heavy on low-end devices.

After saving, the dev server hot-reloads — refresh the hero section if the change does not appear immediately.

