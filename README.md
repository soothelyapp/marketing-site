# marketing-site

The Soothely marketing website: demo 01 Shell in the app's theme (light paper diary / dark night sea).
Next.js 16 (App Router, cache components), GSAP + Lenis for motion.

## Run

```sh
npm install
cp .env.example .env.local   # optional: point SOOTHELY_API_URL at the backend
npm run dev                  # http://localhost:3000 (or --port 3001 next to the admin)
npm run build
```

## How it fits with the admin

- Site settings (name, tagline, contact, social links, SEO) come from the backend `GET /v1/site/content`,
  the same content the admin edits at `/website/[section]`. They are cached for hours and tagged `site`.
- After saving, the admin calls `POST /api/revalidate` with `Authorization: Bearer $REVALIDATE_SECRET`
  and the site picks up the change on the next visit. In the admin's `.env.local`, set `WEBSITE_URL`
  to this site's address and `WEBSITE_REVALIDATE_SECRET` to the same secret. Without them the change
  still shows, within the hour.
- Point `SOOTHELY_API_URL` at the same backend as the admin's `API_URL` (now `https://soothely-backend.onrender.com`).
- Page copy lives in `src/content/home.ts`, ready to move into the admin.

## Layout

- `src/app` – layout (fonts, theme before first paint, metadata), page, `/api/revalidate`
- `src/components` – one component per section; client components only where interactive
- `src/components/Motion.tsx` – smooth scroll and all scroll animations (reverted on unmount)
- `src/lib` – site content, the app's sea, Soothe in the corner
- `src/styles` – theme tokens and section styles
