// Box builder logic: pricing, naming, validation, share-link encoding and the WhatsApp message.
// Rules (owner, Dec 2026): a 250g box holds about 8 pieces, 500g about 16; any Classic/Choco split;
// each piece is priced per flavour, so full single-flavour boxes match the catalogue prices.
import { site, products, sizes, shapes, formatPrice } from '../data/site.js'

export const MAX_BOX_QTY = 20
export const MAX_BOXES = 10
export const NOTE_MAX = 200
export const NAME_MAX = 40

// Flavours that can go into a box: products with a per-piece price.
export const flavours = products.filter((p) => p.piecePrice)

export const sizeById = (id) => sizes.find((s) => s.id === id)
export const shapeById = (id) => shapes.find((s) => s.id === id) || shapes[0]

export const emptyCounts = () => Object.fromEntries(flavours.map((f) => [f.id, 0]))

export const piecesIn = (counts) => flavours.reduce((n, f) => n + (counts[f.id] || 0), 0)

export const boxPrice = (counts) => flavours.reduce((sum, f) => sum + (counts[f.id] || 0) * f.piecePrice, 0)

export const isFull = (box) => piecesIn(box.counts) === sizeById(box.size).pieces

// Counts for a preset: a single flavour, or a product with a mix (the Combo).
export function presetCounts(presetId, sizeId) {
  const slots = sizeById(sizeId).pieces
  const counts = emptyCounts()
  const product = products.find((p) => p.id === presetId)
  if (!product) return counts
  if (product.mix) {
    let left = slots
    const entries = Object.entries(product.mix)
    entries.forEach(([id, share], i) => {
      const n = i === entries.length - 1 ? left : Math.round(slots * share)
      counts[id] = n
      left -= n
    })
  } else if (product.piecePrice) {
    counts[product.id] = slots
  }
  return counts
}

// Which catalogue product a full box matches, if any (so the message uses the real product name).
export function matchProduct(box) {
  if (!isFull(box)) return null
  return products.find((p) => {
    const preset = presetCounts(p.id, box.size)
    return flavours.every((f) => preset[f.id] === (box.counts[f.id] || 0))
  }) || null
}

export const boxName = (box) => matchProduct(box)?.name || 'Custom box'

// Spread the remaining space as evenly as possible across flavours.
export function fillEvenly(counts, sizeId) {
  const slots = sizeById(sizeId).pieces
  const next = { ...counts }
  for (let left = slots - piecesIn(next); left > 0; left -= 1) {
    // add to the flavour with the fewest pieces; ties go in list order
    const target = flavours.reduce((min, f) => ((next[f.id] || 0) < (next[min.id] || 0) ? f : min), flavours[0])
    next[target.id] = (next[target.id] || 0) + 1
  }
  return next
}

export function surpriseCounts(sizeId, rand = Math.random) {
  const slots = sizeById(sizeId).pieces
  const counts = emptyCounts()
  for (let i = 0; i < slots; i += 1) {
    const f = flavours[Math.floor(rand() * flavours.length)]
    counts[f.id] += 1
  }
  return counts
}

// Keep the Classic/Choco ratio when the size changes.
export function rescale(counts, fromSize, toSize) {
  const from = sizeById(fromSize).pieces
  const to = sizeById(toSize).pieces
  const next = emptyCounts()
  let used = 0
  flavours.forEach((f) => {
    next[f.id] = Math.min(to - used, Math.round(((counts[f.id] || 0) * to) / from))
    used += next[f.id]
  })
  return next
}

// ---- Share links ----
// o = boxes as "<size>.<count per flavour, in flavour order>x<qty>", comma separated, e.g. 250.4.4x1,500.16.0x2
export function encodeOrder({ boxes, shape, to, from, note }) {
  const params = new URLSearchParams()
  params.set('o', boxes.map((b) => `${b.size}.${flavours.map((f) => b.counts[f.id] || 0).join('.')}x${b.qty}`).join(','))
  if (shape && shape !== shapes[0].id) params.set('shape', shape)
  if (to?.trim()) params.set('to', to.trim().slice(0, NAME_MAX))
  if (from?.trim()) params.set('from', from.trim().slice(0, NAME_MAX))
  if (note?.trim()) params.set('note', note.trim().slice(0, NOTE_MAX))
  return params.toString()
}

// Returns null if the link is missing or invalid, so a bad link never produces a wrong order.
export function decodeOrder(params) {
  const raw = params.get('o')
  if (!raw) return null
  const boxes = []
  for (const part of raw.split(',').slice(0, MAX_BOXES)) {
    const m = part.match(/^(\d+)((?:\.\d+)+)x(\d+)$/)
    if (!m) return null
    const size = sizeById(m[1])
    const nums = m[2].slice(1).split('.').map(Number)
    const qty = Number(m[3])
    if (!size || nums.length !== flavours.length || qty < 1 || qty > MAX_BOX_QTY) return null
    const counts = Object.fromEntries(flavours.map((f, i) => [f.id, nums[i]]))
    const box = { size: size.id, counts, qty }
    if (!isFull(box)) return null
    boxes.push(box)
  }
  if (!boxes.length) return null
  const shape = shapes.some((s) => s.id === params.get('shape')) ? params.get('shape') : shapes[0].id
  return {
    boxes,
    shape,
    to: (params.get('to') || '').slice(0, NAME_MAX),
    from: (params.get('from') || '').slice(0, NAME_MAX),
    note: (params.get('note') || '').slice(0, NOTE_MAX),
  }
}

// ---- Totals and the WhatsApp message ----
export function orderTotals(boxes, shapeId) {
  const boxesTotal = boxes.reduce((sum, b) => sum + boxPrice(b.counts) * b.qty, 0)
  const surcharge = boxes.length ? shapeById(shapeId).surcharge || 0 : 0
  return { boxesTotal, surcharge, total: boxesTotal + surcharge }
}

export const mixText = (counts) =>
  flavours.filter((f) => counts[f.id]).map((f) => `${counts[f.id]} ${f.short}`).join(' + ')

export function orderMessage({ boxes, shape, to, from, note }) {
  const shapeOpt = shapeById(shape)
  const { surcharge, total } = orderTotals(boxes, shape)
  const lines = [`Hi ${site.name}! I would like to order:`]
  boxes.forEach((b) => {
    const size = sizeById(b.size)
    const each = boxPrice(b.counts)
    lines.push(
      `• ${b.qty} × ${boxName(b)}, ${size.label} (about ${mixText(b.counts)} pieces) @ ${formatPrice(each)} = ${formatPrice(each * b.qty)}`,
    )
  })
  lines.push(surcharge ? `Shape: ${shapeOpt.label} (+${formatPrice(surcharge)})` : `Shape: ${shapeOpt.label}`)
  lines.push(`Total: ${formatPrice(total)}`)
  if (to?.trim() || from?.trim() || note?.trim()) {
    lines.push('', 'Gift details:')
    if (to?.trim()) lines.push(`To: ${to.trim()}`)
    if (from?.trim()) lines.push(`From: ${from.trim()}`)
    if (note?.trim()) lines.push(`Note: ${note.trim()}`)
  }
  return lines.join('\n')
}
