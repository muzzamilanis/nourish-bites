import { site } from '../data/site.js'
import { useCampaign } from './Campaign.jsx'

export default function PromoBar() {
  const campaign = useCampaign()
  const text = campaign?.promoText || (site.promo?.enabled && site.promo.text)
  if (!text) return null
  return <aside className="promo" aria-label="Announcement">{text}</aside>
}
