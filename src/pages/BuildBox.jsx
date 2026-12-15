import { useEffect, useMemo, useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import { site, products, sizes, shapes, whatsappLink, whatsappShareLink, formatPrice } from '../data/site.js'
import {
  flavours, emptyCounts, piecesIn, boxPrice, presetCounts, matchProduct, boxName, fillEvenly, surpriseCounts, rescale,
  sizeById, shapeById, encodeOrder, decodeOrder, orderTotals, orderMessage, mixText,
  MAX_BOX_QTY, MAX_BOXES, NOTE_MAX, NAME_MAX,
} from '../lib/box.js'

const PRESETS = [...products.map((p) => ({ id: p.id, label: p.short || p.name })), { id: 'custom', label: 'Custom' }]
const STORE_KEY = 'nb-order'
// Keep the order while the visitor browses away and back (this tab only). A share link always wins.
function savedOrder() {
  try { return decodeOrder(new URLSearchParams(sessionStorage.getItem(STORE_KEY) || '')) } catch { return null }
}
const PRESET_THUMBS = Object.fromEntries(products.map((p) => [p.id, p.image?.src.replace(/\.webp$/, '-600.webp')]))

function Stepper({ value, onDec, onInc, decDisabled, incDisabled, label }) {
  return (
    <span className="qty">
      <button type="button" onClick={onDec} disabled={decDisabled} aria-label={`Remove one ${label}`}>−</button>
      <output aria-live="polite" aria-label={`${label} count`}>{value}</output>
      <button type="button" onClick={onInc} disabled={incDisabled} aria-label={`Add one ${label}`}>+</button>
    </span>
  )
}

function BoxVisual({ counts, size, onRemove }) {
  const slots = sizeById(size).pieces
  const cells = flavours.flatMap((f) => Array.from({ length: counts[f.id] || 0 }, () => f))
  return (
    <div className={`gift-tray gift-tray--${slots}`}>
      <div className="tray-grid" role="group" aria-label="Your box">
        {Array.from({ length: slots }, (_, i) => {
          const f = cells[i]
          return f ? (
            <button type="button" key={`${i}-${f.id}`} className="slot is-filled" onClick={() => onRemove(f.id)} aria-label={`${f.short} piece, remove`} title={`Remove one ${f.short}`}>
              <img src={f.piece} alt="" width="120" height="120" loading="lazy" decoding="async" />
            </button>
          ) : (
            <span key={i} className="slot" aria-hidden="true" />
          )
        })}
      </div>
      <span className="tray-ribbon tray-ribbon--v" aria-hidden="true" />
      <span className="tray-ribbon tray-ribbon--h" aria-hidden="true" />
      <img className="tray-seal" src={site.logo} alt="" width="72" height="72" aria-hidden="true" />
    </div>
  )
}

export default function BuildBox() {
  const [params] = useSearchParams()
  const shared = useMemo(() => decodeOrder(params), [params])
  const [restored] = useState(() => (shared ? null : savedOrder()))
  const start = shared || restored
  const presetParam = products.some((p) => p.id === params.get('product')) ? params.get('product') : 'combo'

  const [size, setSize] = useState(sizes[0].id)
  const [counts, setCounts] = useState(() => presetCounts(presetParam, sizes[0].id))
  const [qty, setQty] = useState(1)
  const [shape, setShape] = useState(start?.shape || shapes[0].id)
  const [order, setOrder] = useState(start?.boxes || [])
  const [gift, setGift] = useState({ to: start?.to || '', from: start?.from || '', note: start?.note || '' })
  const [showGift, setShowGift] = useState(Boolean(start?.to || start?.from || start?.note || params.get('gift')))
  const [shareState, setShareState] = useState('')
  const [summaryInView, setSummaryInView] = useState(false)

  useEffect(() => { document.title = `Build Your Box | ${site.name}` }, [])
  useEffect(() => {
    try {
      if (order.length) sessionStorage.setItem(STORE_KEY, encodeOrder({ boxes: order, shape, ...gift }))
      else sessionStorage.removeItem(STORE_KEY)
    } catch { /* storage unavailable: nothing to keep */ }
  }, [order, shape, gift])
  // Hide the phone order bar once the summary itself is on screen, so it never covers the send button.
  useEffect(() => {
    const el = document.getElementById('summary')
    if (!el || !('IntersectionObserver' in window)) return undefined
    const io = new IntersectionObserver(([e]) => setSummaryInView(e.isIntersecting))
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const slots = sizeById(size).pieces
  const used = piecesIn(counts)
  const left = slots - used
  const full = left === 0
  const current = { size, counts, qty }
  const matched = matchProduct(current)
  const shapeOpt = shapeById(shape)
  const { boxesTotal, surcharge, total } = orderTotals(order, shape)

  // The highlighted preset follows the box contents, so a hand-made 4 + 4 box shows as the Combo.
  const preset = matched?.id || 'custom'
  const pickPreset = (id) => {
    setCounts(id === 'custom' ? emptyCounts() : presetCounts(id, size))
  }
  const pickSize = (id) => {
    setCounts((c) => rescale(c, size, id))
    setSize(id)
  }
  const change = (id, delta) => {
    setCounts((c) => {
      const n = (c[id] || 0) + delta
      if (n < 0 || piecesIn(c) + delta > slots) return c
      return { ...c, [id]: n }
    })
  }
  const addToOrder = () => {
    if (!full || order.length >= MAX_BOXES) return
    setOrder((o) => [...o, { size, counts: { ...counts }, qty }])
    setQty(1)
    setShareState('')
  }
  const removeFromOrder = (i) => { setOrder((o) => o.filter((_, idx) => idx !== i)); setShareState('') }

  const message = orderMessage({ boxes: order, shape, ...gift })
  const shareUrl = order.length ? `${window.location.origin}/build?${encodeOrder({ boxes: order, shape, ...gift })}` : ''
  const share = async () => {
    const text = gift.to ? `A Nourish Bites box for ${gift.to}` : 'My Nourish Bites box'
    try {
      if (navigator.share) { await navigator.share({ title: text, url: shareUrl }); setShareState('shared'); return }
      await navigator.clipboard.writeText(shareUrl)
      setShareState('copied')
    } catch (e) {
      if (e?.name !== 'AbortError') setShareState('manual')
    }
  }

  return (
    <>
      <Navbar />
      <main className="builder wrap">
        <p><Link to="/">← Back to home</Link></p>
        <h1>Build your box</h1>
        <p className="lede" style={{ margin: 0 }}>
          Mix Classic and Choco any way you like. A 250g box holds about 8 pieces and a 500g box about 16.
          We write the WhatsApp message for you and confirm your order and delivery there.
        </p>

        {shared && (
          <div className="shared-banner" role="status">
            <b>{shared.to ? `A box for ${shared.to}` : 'Someone shared a box with you'}</b>
            {shared.from && <span> from {shared.from}</span>}
            {shared.note && <p>“{shared.note}”</p>}
            <p className="muted">It is in the order summary. Send it on WhatsApp to order it, or change it first.</p>
          </div>
        )}
        {params.get('o') && !shared && (
          <div className="shared-banner warn" role="status">This share link is incomplete or out of date, so nothing was loaded. Build your box below.</div>
        )}

        <div className="builder-grid">
          <div className="builder-steps">
            <fieldset className="step-box">
              <legend><span className="step-n">1</span> Choose a box</legend>
              <div className="preset-grid">
                {PRESETS.map((p) => (
                  <button type="button" key={p.id} className={`option preset ${preset === p.id ? 'active' : ''}`} aria-pressed={preset === p.id} onClick={() => pickPreset(p.id)}>
                    {PRESET_THUMBS[p.id]
                      ? <img className="preset-thumb" src={PRESET_THUMBS[p.id]} alt="" width="72" height="72" loading="lazy" decoding="async" />
                      : <span className="preset-thumb preset-thumb--custom" aria-hidden="true">✎</span>}
                    <span className="preset-text">
                      <b>{p.label}</b>
                      <small>{p.id === 'custom' ? 'Your own mix' : formatPrice(boxPrice(presetCounts(p.id, size)))}</small>
                    </span>
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset className="step-box">
              <legend><span className="step-n">2</span> Choose a size</legend>
              <div className="option-grid" role="radiogroup" aria-label="Size">
                {sizes.map((s) => (
                  <button type="button" role="radio" aria-checked={size === s.id} key={s.id} className={`option ${size === s.id ? 'active' : ''}`} onClick={() => pickSize(s.id)}>
                    <b>{s.label}</b>
                    <small>About {s.pieces} pieces</small>
                  </button>
                ))}
              </div>
            </fieldset>

            <fieldset className="step-box">
              <legend><span className="step-n">3</span> Fill your box</legend>
              <BoxVisual counts={counts} size={size} onRemove={(id) => change(id, -1)} />
              <p className="capacity" aria-live="polite">
                {full ? `Your box is full: ${mixText(counts)}.` : `${used} of ${slots} pieces · ${left} left to fill`}
              </p>
              <div className="flavour-cards">
                {flavours.map((f) => (
                  <article className={`flavour-card ${counts[f.id] ? 'has-count' : ''}`} key={f.id}>
                    {counts[f.id] > 0 && <span className="flavour-count" aria-hidden="true">{counts[f.id]}</span>}
                    <img className="flavour-photo" src={f.piece} alt={`One ${f.short} piece`} width="240" height="240" loading="lazy" decoding="async" />
                    <h3>{f.name}</h3>
                    <p>{f.blurb}</p>
                    <p className="flavour-price">{formatPrice(f.piecePrice)} per piece</p>
                    <Stepper value={counts[f.id] || 0} label={f.short} onDec={() => change(f.id, -1)} onInc={() => change(f.id, 1)} decDisabled={!counts[f.id]} incDisabled={full} />
                  </article>
                ))}
              </div>
              <p className="photo-note">Photos are of our real pieces. Classic is shown as a ball and Choco as a square.</p>
              <div className="tool-row">
                <button type="button" className="chip" onClick={() => setCounts((c) => fillEvenly(c, size))} disabled={full}>Fill evenly</button>
                <button type="button" className="chip" onClick={() => setCounts(surpriseCounts(size))}>Surprise me</button>
                <button type="button" className="chip" onClick={() => setCounts(emptyCounts())} disabled={used === 0}>Empty box</button>
              </div>
            </fieldset>

            <fieldset className="step-box">
              <legend><span className="step-n">4</span> Shape and quantity</legend>
              <div className="option-grid" role="radiogroup" aria-label="Shape">
                {shapes.map((s) => (
                  <button type="button" role="radio" aria-checked={s.id === shape} key={s.id} className={`option ${s.id === shape ? 'active' : ''}`} onClick={() => setShape(s.id)}>
                    <b>{s.label}</b>
                    <small>{s.surcharge ? `+${formatPrice(s.surcharge)} per order` : 'Default'}</small>
                  </button>
                ))}
              </div>
              <div className="qty-row">
                <span>Number of this box</span>
                <Stepper value={qty} label="box" onDec={() => setQty((q) => Math.max(1, q - 1))} onInc={() => setQty((q) => Math.min(MAX_BOX_QTY, q + 1))} decDisabled={qty <= 1} incDisabled={qty >= MAX_BOX_QTY} />
              </div>
              <button type="button" className="btn btn-dark add-btn" onClick={addToOrder} disabled={!full || order.length >= MAX_BOXES}>
                {full
                  ? `Add ${qty > 1 ? `${qty} × ` : ''}${matched?.name || 'custom box'} · ${formatPrice(boxPrice(counts) * qty)}`
                  : `Add ${left} more piece${left === 1 ? '' : 's'} to continue`}
              </button>
            </fieldset>
          </div>

          <aside className="summary" id="summary" aria-labelledby="summary-title">
            <h2 id="summary-title" className="h3">Your order</h2>
            {order.length === 0 ? (
              <p className="muted">No boxes yet. Fill a box and add it here. You can add more than one.</p>
            ) : (
              <ul className="order-list">
                {order.map((b, i) => (
                  <li key={i}>
                    <div>
                      <b>{b.qty} × {boxName(b)}, {sizeById(b.size).label}</b>
                      <small>About {mixText(b.counts)} pieces · {formatPrice(boxPrice(b.counts))} each</small>
                    </div>
                    <span>{formatPrice(boxPrice(b.counts) * b.qty)}</span>
                    <button type="button" className="remove" onClick={() => removeFromOrder(i)} aria-label={`Remove ${boxName(b)} ${sizeById(b.size).label}`}>×</button>
                  </li>
                ))}
              </ul>
            )}
            {order.length > 0 && (
              <>
                <div className="sum-line"><span>Boxes</span><span>{formatPrice(boxesTotal)}</span></div>
                <div className="sum-line"><span>Shape: {shapeOpt.label}</span><span>{surcharge ? `+${formatPrice(surcharge)}` : '—'}</span></div>
                <div className="sum-line total"><span>Total</span><span>{formatPrice(total)}</span></div>
              </>
            )}

            <div className="gift-fields">
              <button type="button" className="text-link" aria-expanded={showGift} onClick={() => setShowGift((v) => !v)}>
                {showGift ? 'Hide gift details' : 'Sending it as a gift? Add a name and note'}
              </button>
              {showGift && (
                <>
                  <label>To (recipient)<input value={gift.to} maxLength={NAME_MAX} onChange={(e) => setGift((g) => ({ ...g, to: e.target.value }))} /></label>
                  <label>From<input value={gift.from} maxLength={NAME_MAX} onChange={(e) => setGift((g) => ({ ...g, from: e.target.value }))} /></label>
                  <label>Personal note<textarea rows={3} value={gift.note} maxLength={NOTE_MAX} onChange={(e) => setGift((g) => ({ ...g, note: e.target.value }))} /></label>
                </>
              )}
            </div>

            {order.length > 0 && (
              <>
                <a className="btn btn-gold block" href={whatsappLink(message)} target="_blank" rel="noreferrer">Send order on WhatsApp</a>
                <div className="share-row">
                  <button type="button" className="btn btn-ghost" onClick={share}>Share this box</button>
                  <a className="btn btn-ghost" href={whatsappShareLink(`${gift.to ? `A Nourish Bites box for ${gift.to}` : 'My Nourish Bites box'}: ${shareUrl}`)} target="_blank" rel="noreferrer">Share on WhatsApp</a>
                </div>
                {shareState === 'copied' && <p className="ok" role="status">Link copied. Anyone who opens it sees this box and can order it.</p>}
                {shareState === 'manual' && (
                  <label className="manual-link">Copy this link<input readOnly value={shareUrl} onFocus={(e) => e.target.select()} /></label>
                )}
                <button type="button" className="text-link" onClick={() => { setOrder([]); setShareState('') }}>Clear order</button>
              </>
            )}
          </aside>
        </div>
      </main>
      {order.length > 0 && !summaryInView && (
        <a className="order-bar" href="#summary">
          <span>{order.reduce((n, b) => n + b.qty, 0)} box{order.reduce((n, b) => n + b.qty, 0) === 1 ? '' : 'es'} · <b>{formatPrice(total)}</b></span>
          <span>View order ↓</span>
        </a>
      )}
      <Footer />
    </>
  )
}
