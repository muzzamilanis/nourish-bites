import { useMemo, useState } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import { site, products, sizes, shapes, whatsappLink, formatPrice } from '../data/site'

const MAX_QTY = 20
const key = (productId, sizeId) => `${productId}:${sizeId}`

export default function BuildBox() {
  const [params] = useSearchParams()
  const preset = products.find((p) => p.id === params.get('product'))
  const [shape, setShape] = useState(shapes[0].id)
  const shapeOpt = shapes.find((s) => s.id === shape)
  const shapeLabel = shapeOpt.label
  const [qty, setQty] = useState(() => (preset ? { [key(preset.id, sizes[0].id)]: 1 } : {}))

  const change = (k, delta) =>
    setQty((curr) => {
      const next = Math.min(MAX_QTY, Math.max(0, (curr[k] || 0) + delta))
      const copy = { ...curr }
      if (next === 0) delete copy[k]
      else copy[k] = next
      return copy
    })

  const lines = useMemo(
    () =>
      products.flatMap((p) =>
        sizes
          .filter((s) => qty[key(p.id, s.id)])
          .map((s) => {
            const n = qty[key(p.id, s.id)]
            return { k: key(p.id, s.id), product: p, size: s, n, unit: p.prices[s.id], subtotal: n * p.prices[s.id] }
          }),
      ),
    [qty],
  )
  const packsTotal = lines.reduce((sum, l) => sum + l.subtotal, 0)
  const surcharge = lines.length ? shapeOpt.surcharge || 0 : 0
  const total = packsTotal + surcharge

  const message = [
    `Hi ${site.name}! I would like to order:`,
    ...lines.map((l) => `• ${l.n} × ${l.product.name} (${l.size.label}) @ ${formatPrice(l.unit)} = ${formatPrice(l.subtotal)}`),
    surcharge ? `Shape: ${shapeLabel} (+${formatPrice(surcharge)})` : `Shape: ${shapeLabel}`,
    `Total: ${formatPrice(total)}`,
  ].join('\n')

  return (
    <>
      <Navbar />
      <main className="builder wrap">
        <p><Link to="/">← Back</Link></p>
        <h1>Build your order</h1>
        <p className="lede" style={{ margin: 0 }}>
          Add the packs you want. We write the WhatsApp message for you, and confirm your order and delivery there.
        </p>

        <div className="builder-grid">
          <div className="flavor-pick">
            <div className="option">
              <b>Shape</b>
              <div className="option-grid" role="radiogroup" aria-label="Shape" style={{ marginTop: 8 }}>
                {shapes.map((s) => (
                  <button type="button" role="radio" aria-checked={s.id === shape} key={s.id} className={`option ${s.id === shape ? 'active' : ''}`} onClick={() => setShape(s.id)}>
                    {s.label}{s.surcharge ? ` (+${formatPrice(s.surcharge)} per order)` : ''}
                  </button>
                ))}
              </div>
            </div>
            {products.map((p) => (
              <div className="option" key={p.id}>
                <b>{p.name}</b>
                <div style={{ color: 'var(--muted)', fontSize: 13, marginBottom: 8 }}>{p.blurb}</div>
                {sizes.map((s) => {
                  const k = key(p.id, s.id)
                  const n = qty[k] || 0
                  return (
                    <div className="qty-row" key={k}>
                      <span>{s.label} · {formatPrice(p.prices[s.id])}</span>
                      <span className="qty">
                        <button type="button" onClick={() => change(k, -1)} disabled={n === 0} aria-label={`Remove one ${p.name} ${s.label}`}>−</button>
                        <output aria-live="polite">{n}</output>
                        <button type="button" onClick={() => change(k, 1)} disabled={n >= MAX_QTY} aria-label={`Add one ${p.name} ${s.label}`}>+</button>
                      </span>
                    </div>
                  )
                })}
              </div>
            ))}
          </div>

          <aside className="summary">
            <h3>Your order</h3>
            {lines.length === 0 && <p>Nothing added yet.</p>}
            <ul>
              {lines.map((l) => (
                <li key={l.k}>{l.n} × {l.product.name} ({l.size.label}) · {formatPrice(l.subtotal)}</li>
              ))}
            </ul>
            {lines.length > 0 && (
              <>
                <p>Shape: {shapeLabel}{surcharge ? ` · +${formatPrice(surcharge)}` : ''}</p>
                <p><b>Total: {formatPrice(total)}</b></p>
                <button type="button" className="btn btn-ghost" style={{ width: '100%' }} onClick={() => setQty({})}>
                  Clear order
                </button>
                <a className="btn btn-gold" href={whatsappLink(message)} target="_blank" rel="noreferrer" style={{ width: '100%', marginTop: 12 }}>
                  Send on WhatsApp
                </a>
              </>
            )}
          </aside>
        </div>
      </main>
      <Footer />
    </>
  )
}
