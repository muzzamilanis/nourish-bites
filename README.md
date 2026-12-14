# Nourish Bites

Brand site for Nourish Bites, handmade energy bites from Karachi (nuts, seeds and dates, roasted in desi ghee). Only the Classic bites are no-refined-sugar: the Choco coating is dark chocolate that contains sugar. Orders go through WhatsApp.

Stack: **Vite + React + React Router**.

Layout takes its design approach from [naobites.com](https://naobites.com/): promo bar, story, products, gifts and bulk, reviews, how-to-order, storage, WhatsApp. Products and copy are Nourish Bites' own.

Repo: https://github.com/muzzamilanis/nourish-bites

## Run locally

```bash
npm install
npm run dev
```

Build:

```bash
npm run build
npm run preview
```

## Change before you show anyone

Edit `src/data/site.js`:

- `whatsappNumber` — digits only, country code, no `+`
- `instagram` / `instagramHandle`
- `promo` — announcement bar text, or `enabled: false` to hide it
- `products` — names, descriptions and PKR prices for 250g and 500g
- `reviews` — real customer reviews only; the section stays hidden while empty
- `storageNotes` — verified storage advice only; the section stays hidden while empty

Replace `/public/logo.svg` when you have a real mark.

## Deploy

Vercel or Netlify, root = this folder, build command `npm run build`, output `dist`. SPA rewrites are included (`vercel.json`, `public/_redirects`) so `/build` and unknown URLs load the app; unknown URLs show the 404 page.

If you use GitHub Pages, set Vite `base` to `/nourish-bites/` in `vite.config.js` and switch `BrowserRouter` to `HashRouter`, or use a custom domain.

## Why React

The homepage could have been static HTML. React exists for `/build`: box + size + flavor selection that writes a WhatsApp message. If you later add real checkout, move to Next.js or Shopify. Do not add a cart on top of WhatsApp and pretend it is a store.
