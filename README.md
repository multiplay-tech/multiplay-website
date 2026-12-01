# Multiplay & Equipments website

Next.js 15 (App Router) · TypeScript · Tailwind CSS 3 · Framer Motion · Lucide.
Fonts are self-hosted via `@fontsource` (no Google Fonts request at build time).

## Run
```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```
Deploy to Vercel as-is. Set `NEXT_PUBLIC_SITE_URL` (e.g. https://yourdomain.com) for correct sitemap/OG URLs.

## Things to fill in (nothing is invented; empty values are hidden)
`src/data/site.ts`: phone, WhatsApp (digits with country code, e.g. `919876543210`), email, address, socials.
- With a WhatsApp number: forms open WhatsApp with the enquiry pre-filled (user must press send).
- Without: forms show a clear "Not sent yet" screen with copy-to-clipboard (and email if set).
  There is no backend; to store leads, add a route handler and call it from `EnquiryForm.tsx`.

## Content
- `src/data/products.ts`: add/edit products (images in `public/images/...`). Add `specs` only when verified.
- `src/data/categories.ts`: categories. Ones with no products show a "Catalogue coming soon" state.
- `src/data/solutions.ts`: customer segments.

## Not used (low quality / baked-in text), kept out of the site
Playground_Systems_01 (phone screenshot), Playground_Systems_02 (factory floor),
Outdoor_Play_05 ("Chest hammer" overlay), Outdoor_Play_07 (render with size label).
