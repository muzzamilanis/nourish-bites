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
  promo: {
    enabled: true,
    text: 'Handmade in Karachi · Order on WhatsApp',
  },
}

export const whatsappLink = (text) =>
  `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(text)}`

export const formatPrice = (amount) => `${site.currency} ${amount.toLocaleString('en-PK')}`

export const sizes = [
  { id: '250', label: '250g' },
  { id: '500', label: '500g' },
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
    blurb: 'Our original energy balls: nuts, seeds and dates roasted in desi ghee, coated in coconut. No refined sugar.',
    prices: { 250: 800, 500: 1600 },
  },
  {
    id: 'choco',
    name: 'Choco Bites',
    blurb: 'Date-sweetened centre, dark chocolate coating.',
    prices: { 250: 1000, 500: 2000 },
  },
  {
    id: 'combo',
    name: 'Classic + Choco Combo',
    blurb: 'Classic and Choco Bites together in one pack.',
    prices: { 250: 900, 500: 1800 },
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
  { n: '03', title: 'Build your order', text: 'Use the order builder to add packs, or tell us what you need.' },
  { n: '04', title: 'Send it on WhatsApp', text: 'Your order message is written for you.' },
  { n: '05', title: 'Confirm delivery', text: 'We confirm your order and delivery details with you.' },
]
