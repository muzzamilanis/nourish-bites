# Functionality checklist

Tested 14 Dec 2026 on the production build (`npm run build` + `vite preview`) in headless Chromium at 1280×800, 1024×768, 768×1024 and 390×844. Not yet tested on a real phone or in Safari.

| Feature | Status | Verification |
|---|---|---|
| Homepage | Done | All sections render; no broken images; no console errors; no horizontal scroll at 390/768/1024px |
| Product catalogue | Done | 3 products from `site.js` with owner photos, cropped square and colour-graded (Choco captioned "Shown as squares"; Combo image is the Classic and Choco photos side by side) |
| Product pricing | Done | 250g/500g PKR prices from `site.js`; `npm test` checks full boxes reproduce 800/1,600, 1,000/2,000, 900/1,800 |
| Build Your Box | Done | Presets, size, fill, shape, quantity, multiple boxes, gift fields: driven end-to-end in the browser |
| Quantity controls | Done | Can't go below 0 or past the box size; box quantity 1–20; tap a piece to remove it; empty box; fill evenly; surprise me |
| Price calculation | Done | Browser test: 2 × Combo 500g + 1 × Classic 250g + squares = PKR 4,600; unit tests for totals |
| WhatsApp ordering | Done | Message lists each box, mix, unit price, subtotal, shape, total and gift details; URL-encoded; number set once in `site.js` |
| Shareable box | Done | Link restores the order, shape, recipient, sender and note; broken links load nothing and say so |
| Reviews | Hidden (by design) | Section and nav link appear only when `reviews` has entries; no real, permitted reviews yet |
| Gift boxes | Done | Gift section with owner's packaging photo, "Build a gift box" (opens builder with gift fields), gift and bulk WhatsApp enquiries |
| Ramadan configuration | Done, dates not set | `campaigns` in `site.js`: off/on/auto, Asia/Karachi start/end, `/?preview=ramadan`; unit-tested |
| Mobile responsiveness | Done | Hamburger menu, stacked layouts, order bar on the builder that hides when the summary is visible |
| SEO | Done | Title per page, description, Open Graph/Twitter tags with 1200×630 image, favicon, canonical when `SITE_URL` is set |
| Accessibility | Done | axe-core (WCAG 2 A/AA + best practice): 0 violations on `/`, `/build`, `/?preview=ramadan` |
| Production build | Done | `npm run build` passes; `npm test` 9/9 pass |

15 Dec 2026, photo and layout rework (new crops and colour, centred hero, square product cards, dark gift band): `npm run build` and `npm test` pass. Checked on the deploy preview at phone width.

15 Dec 2026, second pass: real piece photos in the box builder (box with ribbon and seal, flavour cards, preset photos), clean gift box photo, less empty space on phones, WhatsApp button slides away while scrolling down on phones. `npm run build` and `npm test` pass.

## Needs the owner
- Real customer reviews with permission to show them
- Storage advice (fridge or room temperature, how long)
- Ramadan dates and any offer; then set `mode: 'auto'`
- Photos: reshoots listed in the README (Classic on a plain surface, Choco as balls, a bite cut in half, the Combo, the gift box), labelled 250g vs 500g boxes
- Vector logo (the detailed logo is hard to read at favicon size)
- Delivery areas, charges and lead time
- Instagram feed: embedding posts needs a Meta app and access token (Instagram Graph API). The site links to the account instead.
- Approval to deploy
