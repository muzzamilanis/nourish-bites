# Nourish Bites

Brand site for Nourish Bites, handmade energy bites from Karachi (nuts, seeds and dates, roasted in desi ghee). Only the Classic bites are no-refined-sugar: the Choco coating is dark chocolate that contains sugar. Orders go through WhatsApp.

Stack: **Vite + React + React Router**.

Layout takes its design approach from [naobites.com](https://naobites.com/): promo bar, story, products, Build Your Box with share links, gifts and bulk, reviews, how-to-order, storage, a seasonal (Ramadan) section, WhatsApp. Products, photos and copy are Nourish Bites' own.

Repo: https://github.com/muzzamilanis/nourish-bites

## Run locally

```bash
npm install
npm run dev
```

Build and test:

```bash
npm run build
npm run preview
npm test        # box pricing, share links, WhatsApp message, campaign dates (Node's built-in runner)
```

## Change before you show anyone

Edit `src/data/site.js`:

- `whatsappNumber` — digits only, country code, no `+`
- `instagram` / `instagramHandle`
- `promo` — announcement bar text, or `enabled: false` to hide it
- `products` — names, descriptions and PKR prices for 250g and 500g
- `reviews` — real customer reviews only; the section stays hidden while empty
- `storageNotes` — verified storage advice only; the section stays hidden while empty
- `sizes[].pieces` and `products[].piecePrice` — box builder rules (250g ≈ 8 pieces, 500g ≈ 16; Classic PKR 100 and Choco PKR 125 per piece, so full boxes match the catalogue prices)
- `shapes` — Balls (default) or Squares; `surcharge` is added once per order (set 0 to remove)
- `campaigns` — seasonal sections (see below)

### Ramadan (and other seasonal) campaigns

Each entry in `campaigns` has a `mode`:

- `'off'` hidden (default)
- `'on'` shown now (manual override)
- `'auto'` shown between `start` and `end`, in Pakistan time (Asia/Karachi). Use `'YYYY-MM-DD'` or `'YYYY-MM-DDTHH:mm'`; a date-only `end` includes that whole day.

Preview before it goes live: open `/?preview=ramadan`. A gold bar marks it as a preview. While a campaign is live, its `promoText` replaces the announcement bar. Copy an entry and change `id` and text for Eid.

### Images

Photos are in `public/img` as WebP, each with a `-600.webp` copy for phones. Originals are in the project's asset folder. To add one: `convert in.jpg -auto-orient -strip -resize 1000x1000\> -quality 78 public/img/name.webp` and the same with `-resize 600x` for `name-600.webp`.

### Share links

`/build?o=250.4.4x2,500.16.0x1&shape=squares&to=Sara&from=Ali&note=...` — each box is `size.classic.choco x quantity`. Links that don't add up to a full box load nothing rather than a wrong order.

## Deploy

Vercel or Netlify, root = this folder, build command `npm run build`, output `dist`. Set `SITE_URL` (e.g. `https://nourishbites.pk`) so link previews get absolute image URLs; Netlify and Vercel fill it in automatically if you don't. SPA rewrites are included (`vercel.json`, `public/_redirects`) so `/build` and unknown URLs load the app; unknown URLs show the 404 page.

If you use GitHub Pages, set Vite `base` to `/nourish-bites/` in `vite.config.js` and switch `BrowserRouter` to `HashRouter`, or use a custom domain.

## Why React

The homepage could have been static HTML. React exists for `/build`: box + size + flavor selection that writes a WhatsApp message. If you later add real checkout, move to Next.js or Shopify. Do not add a cart on top of WhatsApp and pretend it is a store.
