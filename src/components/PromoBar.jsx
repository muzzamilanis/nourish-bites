import { site } from '../data/site'

export default function PromoBar() {
  if (!site.promo?.enabled || !site.promo.text) return null
  return <div className="promo">{site.promo.text}</div>
}
