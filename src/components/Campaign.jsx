import { Link, useLocation } from 'react-router-dom'
import { products, sizes, formatPrice, whatsappLink } from '../data/site.js'
import { activeCampaign } from '../lib/campaign.js'
import Img from './Img.jsx'

export function useCampaign() {
  const { search } = useLocation()
  return activeCampaign(search)
}

// Decorative crescent and lantern, drawn in SVG so no stock art is needed.
function RamadanArt() {
  return (
    <svg className="campaign-art" viewBox="0 0 120 160" aria-hidden="true">
      <path d="M62 14a30 30 0 1 0 26 45 24 24 0 1 1-26-45z" fill="currentColor" />
      <line x1="92" y1="0" x2="92" y2="54" stroke="currentColor" strokeWidth="1.5" />
      <path d="M84 54h16l4 8H80z" fill="currentColor" />
      <path d="M82 62h20v40a10 10 0 0 1-10 10 10 10 0 0 1-10-10z" fill="none" stroke="currentColor" strokeWidth="2" />
      <path d="M86 70h12v30a6 6 0 0 1-12 0z" fill="currentColor" opacity="0.35" />
      <path d="M86 112h12l-6 10z" fill="currentColor" />
    </svg>
  )
}

export default function CampaignSection() {
  const c = useCampaign()
  if (!c) return null
  const featured = c.featuredProducts.map((id) => products.find((p) => p.id === id)).filter(Boolean)
  const img = c.images?.[0]
  const ctaIsInternal = c.cta?.href?.startsWith('/')
  return (
    <section className={`section campaign campaign--${c.theme}`} id={c.id} aria-labelledby={`${c.id}-title`}>
      {c.preview && <div className="campaign-preview">Preview: visitors only see this section while the campaign is live</div>}
      <div className="wrap campaign-grid">
        <div>
          {c.theme === 'ramadan' && <RamadanArt />}
          <p className="eyebrow">{c.eyebrow}</p>
          <h2 id={`${c.id}-title`}>{c.headline}</h2>
          <p className="campaign-desc">{c.description}</p>
          {featured.length > 0 && (
            <ul className="campaign-products">
              {featured.map((p) => (
                <li key={p.id}>
                  <b>{p.name}</b>
                  <span>{sizes.map((s) => `${s.label} ${formatPrice(p.prices[s.id])}`).join(' · ')}</span>
                </li>
              ))}
            </ul>
          )}
          <div className="actions" style={{ justifyContent: 'flex-start' }}>
            {c.cta && (ctaIsInternal
              ? <Link className="btn btn-gold" to={c.cta.href}>{c.cta.text}</Link>
              : <a className="btn btn-gold" href={c.cta.href}>{c.cta.text}</a>)}
            {c.whatsappText && <a className="btn btn-ghost-light" href={whatsappLink(c.whatsappText)} target="_blank" rel="noreferrer">Ask on WhatsApp</a>}
            {c.bulkText && <a className="btn btn-ghost-light" href={whatsappLink(c.bulkText)} target="_blank" rel="noreferrer">Bulk and corporate</a>}
          </div>
        </div>
        {img && <Img className="campaign-img" src={img.src} alt={img.alt} width={img.width} height={img.height} />}
      </div>
    </section>
  )
}
