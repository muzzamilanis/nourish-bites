import { test } from 'node:test'
import assert from 'node:assert/strict'
import { isScheduled, isLive, karachiNow, activeCampaign } from '../src/lib/campaign.js'
import { campaigns } from '../src/data/site.js'

test('Pakistan time is used, not the visitor clock', () => {
  assert.equal(karachiNow(new Date('2026-12-13T20:30:00Z')), '2026-12-14T01:30')
})

test('auto mode shows the campaign from the start to the end of the end date', () => {
  const c = { mode: 'auto', start: '2027-02-18', end: '2027-03-19' }
  assert.equal(isLive(c, '2027-02-17T23:59'), false)
  assert.equal(isLive(c, '2027-02-18T00:00'), true)
  assert.equal(isLive(c, '2027-03-19T23:59'), true)
  assert.equal(isLive(c, '2027-03-20T00:00'), false)
  assert.equal(isScheduled({ start: '2027-02-18T18:00', end: '2027-03-19T12:00' }, '2027-02-18T17:59'), false)
})

test('manual override and missing dates', () => {
  assert.equal(isLive({ mode: 'off', start: '2000-01-01', end: '2100-01-01' }), false)
  assert.equal(isLive({ mode: 'on' }), true)
  assert.equal(isLive({ mode: 'auto', start: '', end: '' }), false)
})

test('Ramadan is hidden by default and previewable', () => {
  assert.equal(activeCampaign(''), null)
  const p = activeCampaign('?preview=ramadan')
  assert.equal(p.id, 'ramadan')
  assert.equal(p.preview, true)
  for (const c of campaigns) assert.ok(['off', 'on', 'auto'].includes(c.mode))
})
