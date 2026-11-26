# Noor Mahal Furniture: catalogue demo

Demo catalogue website for a Sialkot furniture showroom.
Next.js (App Router) + TypeScript + Tailwind CSS. The name, logo, colours,
phone number and photos are all placeholders.

## Run it

```bash
npm install
npm run dev        # http://localhost:3000
```

Other scripts: `npm run build`, `npm run start`, `npm run lint`.

## Where things are

| What | File |
| --- | --- |
| Shop name, WhatsApp number, address, hours, **price mode** | `src/config/site.ts` |
| Demo products and categories | `src/data/products.ts` |
| The only functions the UI uses to read data | `src/lib/catalogue.ts` |
| WhatsApp message builders | `src/lib/whatsapp.ts` |
| Colours and fonts (the "Heritage" theme) | `src/app/globals.css` |
| Placeholder images | `public/placeholders/` (made by `scripts/generate-placeholders.mjs`) |

## Pages

- `/` home
- `/products` every design, grouped by category
- `/category/[slug]` one category
- `/product/[slug]` one design, with the WhatsApp buttons
- `/about`, `/contact`

## Common changes

- **Real WhatsApp number**: `whatsappNumber` in `src/config/site.ts`
  (digits only, with country code, e.g. `923001234567`).
- **Prices**: set `priceMode` to `"hidden"`, `"contact"` or `"show"`.
  `"show"` displays `product.price` when it exists.
- **Add a product**: add an object to `products` in `src/data/products.ts`
  and put its photo in `public/`.
- **Real domain** (so WhatsApp messages carry correct product links):
  create `.env.local` with `NEXT_PUBLIC_SITE_URL=https://yourdomain.com`.
- **Map**: paste the Google Maps embed into `src/app/contact/page.tsx`.

## Moving to a CMS or database later

Only `src/lib/catalogue.ts` reads product data. Rewrite the bodies of those
functions to query Sanity, Payload, Supabase, etc. Return the same types and
no page or component needs to change.

## Note on Next.js version

This project uses Next.js 16 with Cache Components enabled
(`cacheComponents` in `next.config.ts`). In that mode, things like
`new Date()` during render must be cached or moved to the client
(see `src/components/Footer.tsx`).
