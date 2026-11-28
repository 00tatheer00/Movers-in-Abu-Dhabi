# Rahal Movers — Abu Dhabi (frontend)

Next.js 15 · Tailwind v4 · Framer Motion · React Three Fiber (3D truck) · English + Arabic (RTL).

## Run
```bash
npm install
npm run dev        # http://localhost:3000 → redirects to /en/
npm run build      # static export → ./out
```

## Edit brand / phone / WhatsApp
`src/config/site.ts` — name, phone, WhatsApp number, email, hours.

## Texts
- English: `src/i18n/en.ts`
- Arabic: `src/i18n/ar.ts`
- Areas list: `src/lib/areas.ts`
- Quote price ranges: `src/lib/pricing.ts` (tune with real prices)

> Testimonials in `en.ts` / `ar.ts` are **sample text** — replace with real customer reviews before launch.

## Deploy
- **Vercel**: import the repo, no settings needed.
- **Hostinger**: `npm run build`, then upload the contents of `out/` to `public_html`.

## Supabase (later)
Leads go through `submitLead()` in `src/lib/pricing.ts` — add the Supabase insert there.
The track page (`src/app/[locale]/track`) is UI-only for now.
