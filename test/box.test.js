// Run with: npm test (Node's built-in test runner, no extra dependencies)
import { test } from 'node:test'
import assert from 'node:assert/strict'
import * as B from '../src/lib/box.js'

const box = (size, classic, choco, qty = 1) => ({ size, counts: { classic, choco }, qty })

test('full single-flavour and Combo boxes reproduce the catalogue prices', () => {
  for (const [id, size, price] of [['classic', '250', 800], ['classic', '500', 1600], ['choco', '250', 1000], ['choco', '500', 2000], ['combo', '250', 900], ['combo', '500', 1800]]) {
    const counts = B.presetCounts(id, size)
    assert.equal(B.boxPrice(counts), price, `${id} ${size}`)
    assert.equal(B.matchProduct({ size, counts, qty: 1 }).id, id)
  }
  assert.equal(B.boxName(box('250', 3, 5)), 'Custom box')
})

test('fill evenly, surprise me and size changes always give a full, valid box', () => {
  assert.deepEqual(B.fillEvenly({ classic: 3, choco: 0 }, '250'), { classic: 4, choco: 4 })
  assert.deepEqual(B.fillEvenly({ classic: 0, choco: 0 }, '500'), { classic: 8, choco: 8 })
  for (let i = 0; i < 100; i += 1) assert.equal(B.piecesIn(B.surpriseCounts('500')), 16)
  assert.deepEqual(B.rescale({ classic: 4, choco: 4 }, '250', '500'), { classic: 8, choco: 8 })
  for (let c = 0; c <= 16; c += 1) assert.equal(B.piecesIn(B.rescale({ classic: c, choco: 16 - c }, '500', '250')), 8)
})

test('share links round-trip, and bad links load nothing', () => {
  const order = { boxes: [box('250', 4, 4, 2), box('500', 16, 0)], shape: 'squares', to: 'Ayesha & co', from: 'Ali', note: 'Ramadan Mubarak!' }
  assert.deepEqual(B.decodeOrder(new URLSearchParams(B.encodeOrder(order))), order)
  for (const bad of ['', 'o=250.4.3x1', 'o=300.4.4x1', 'o=250.4.4x0', 'o=250.4.4x99', 'o=abc', 'o=250.-1.9x1', 'o=250.4.4.4x1']) {
    assert.equal(B.decodeOrder(new URLSearchParams(bad)), null, bad)
  }
  assert.equal(B.decodeOrder(new URLSearchParams('o=250.8.0x1&shape=hexagon')).shape, 'balls')
})

test('totals add the square surcharge once per order', () => {
  const boxes = [box('250', 4, 4, 2), box('500', 16, 0)]
  assert.deepEqual(B.orderTotals(boxes, 'squares'), { boxesTotal: 3400, surcharge: 200, total: 3600 })
  assert.deepEqual(B.orderTotals(boxes, 'balls'), { boxesTotal: 3400, surcharge: 0, total: 3400 })
  assert.equal(B.orderTotals([], 'squares').total, 0)
})

test('WhatsApp message lists every box, the shape, the total and gift details', () => {
  const msg = B.orderMessage({ boxes: [box('250', 4, 4, 2)], shape: 'squares', to: 'Sara', from: '', note: 'Enjoy' })
  assert.equal(msg, [
    'Hi Nourish Bites! I would like to order:',
    '• 2 × Classic + Choco Combo, 250g (about 4 Classic + 4 Choco pieces) @ PKR 900 = PKR 1,800',
    'Shape: Squares (+PKR 200)',
    'Total: PKR 2,000',
    '',
    'Gift details:',
    'To: Sara',
    'Note: Enjoy',
  ].join('\n'))
})
