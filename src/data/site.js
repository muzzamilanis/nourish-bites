// Central brand, catalogue and ordering config.
// Everything shown on the site comes from here. Only add content that is real.

export const site = {
  name: 'Nourish Bites',
  tagline: 'Dry Fruits • Seeds • Dates',
  headline: 'Handmade Energy Bites',
  subhead: 'Made with nuts, seeds and dates. Roasted in Desi Ghee.',
  motto: 'You Ask, We Create & Deliver!',
  city: 'Karachi',
  instagram: 'https://www.instagram.com/thenourish.bites/',
  instagramHandle: '@thenourish.bites',
  // Digits only: country code, no plus or spaces. Used by every WhatsApp link on the site.
  whatsappNumber: '923702552070',
  currency: 'PKR',
  // Announcement bar. Set enabled: false to hide it.
  // While a seasonal campaign is live, its promoText (if set) replaces this text.
  promo: {
    enabled: true,
    text: 'Handmade in Karachi · Order on WhatsApp',
  },
  logo: '/img/logo-264.webp',
}

export const whatsappLink = (text) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`

// Opens WhatsApp with a message and lets the customer pick who to send it to (used for sharing a box).
export const whatsappShareLink = (text) => `https://wa.me/?text=${encodeURIComponent(text)}`

export const formatPrice = (amount) => `${site.currency} ${amount.toLocaleString('en-PK')}`

// pieces: approximate count used by the box builder (owner: each piece is about 30g).
// Boxes are sold by weight; the piece count is shown as "about".
export const sizes = [
  { id: '250', label: '250g', pieces: 8 },
  { id: '500', label: '500g', pieces: 16 },
]

// Prices per pack, in PKR. Source: owner's price list (Dec 2026).
// Bites are balls by default; customers can choose squares on the site or on WhatsApp.
// Product photos and verified ingredient lists still to be supplied.
export const shapes = [
  { id: 'balls', label: 'Balls' },
  // surcharge: flat PKR added once to the order total (tentative, owner to confirm). Set 0 to remove.
  { id: 'squares', label: 'Squares', surcharge: 200 },
]

export const products = [
  {
    id: 'classic',
    name: 'Classic Energy Bites',
    short: 'Classic',
    blurb: 'Energy balls made with nuts, seeds and dates, roasted in desi ghee and coated in coconut. No refined sugar.',
    prices: { 250: 800, 500: 1600 },
    // Price per piece in the box builder. 8 × 100 = 800 (250g), 16 × 100 = 1,600 (500g).
    piecePrice: 100,
    // One real piece cut out of the product photo, used in the box builder.
    piece: '/img/piece-classic.webp',
    image: { src: '/img/classic-bites.webp', alt: 'Coconut-coated Classic Energy Bites in paper cups', width: 700, height: 700 },
  },
  {
    id: 'choco',
    name: 'Choco Bites',
    short: 'Choco',
    blurb: 'Date-sweetened centre, dark chocolate coating.',
    prices: { 250: 1000, 500: 2000 },
    piecePrice: 125,
    piece: '/img/piece-choco.webp',
    // Only photos of the square version exist so far, so the caption says so.
    image: { src: '/img/choco-bites.webp', alt: 'Choco Bites made as squares, topped with coconut', width: 620, height: 620, caption: 'Shown as squares' },
  },
  {
    id: 'combo',
    name: 'Classic + Choco Combo',
    short: 'Combo',
    blurb: 'Classic and Choco Bites together in one pack.',
    prices: { 250: 900, 500: 1800 },
    // Box builder preset: half Classic, half Choco (4 + 4 or 8 + 8 pieces).
    mix: { classic: 0.5, choco: 0.5 },
    // No photo of a Combo box yet: this image is the Classic and Choco photos side by side.
    image: { src: '/img/combo-bites.webp', alt: 'Classic Energy Bites and Choco Bites side by side', width: 700, height: 700, caption: 'Classic + Choco' },
  },
]

// Real customer reviews only (from Instagram or WhatsApp, with permission).
// The Reviews section and its nav link stay hidden while this list is empty.
// Shape: { name: 'First name or initial', text: 'Their words', source: 'Instagram' }
export const reviews = []

// Verified storage advice only. The section stays hidden while this list is empty.
// Shape: { title: 'Fridge', text: '...' }
export const storageNotes = []

export const orderSteps = [
  { n: '01', title: 'Choose your bites', text: 'Classic, Choco or the Combo.' },
  { n: '02', title: 'Pick a size', text: '250g or 500g, as balls or squares (squares add a small charge). Prices are on every card.' },
  { n: '03', title: 'Build your box', text: 'Mix Classic and Choco any way you like in the box builder, or tell us what you need.' },
  { n: '04', title: 'Send it on WhatsApp', text: 'Your order message is written for you.' },
  { n: '05', title: 'Confirm delivery', text: 'We confirm your order and delivery details with you.' },
]

// Seasonal campaigns (Ramadan now; add Eid or others the same way).
// mode: 'off' = hidden, 'on' = shown now (manual override), 'auto' = shown between start and end.
// start / end: Pakistan time (Asia/Karachi), 'YYYY-MM-DD' or 'YYYY-MM-DDTHH:mm'. A date-only end includes that whole day.
// Preview any campaign before it goes live by opening the site with ?preview=<id>, e.g. /?preview=ramadan
// Only put real offers here. featuredProducts uses product ids from the list above.
export const campaigns = [
  {
    id: 'ramadan',
    mode: 'off',
    start: '',
    end: '',
    theme: 'ramadan',
    eyebrow: 'Ramadan Mubarak',
    headline: 'Ramadan Mubarak from Nourish Bites',
    description:
      'Handmade energy bites for iftar and suhoor, and boxes to send to family and friends this Ramadan. Message us on WhatsApp to order.',
    promoText: 'Ramadan Mubarak · Order Ramadan boxes on WhatsApp',
    images: [{ src: '/img/gift-box-clean.webp', alt: 'Nourish Bites gift box with gold ribbon and a thank-you card', width: 1000, height: 625 }],
    cta: { text: 'Order for Ramadan', href: '/build' },
    whatsappText: 'Hi Nourish Bites! I would like to order for Ramadan.',
    bulkText: 'Hi Nourish Bites! I would like to ask about a Ramadan bulk or corporate order.',
    featuredProducts: ['classic', 'choco', 'combo'],
  },
]
