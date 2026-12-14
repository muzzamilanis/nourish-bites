import { site, whatsappLink } from '../data/site'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <div>© {new Date().getFullYear()} {site.name} · {site.city}</div>
        <div>Instagram <a href={site.instagram} target="_blank" rel="noreferrer">{site.instagramHandle}</a></div>
        <div><a href={whatsappLink(`Hi ${site.name}!`)} target="_blank" rel="noreferrer">WhatsApp us</a></div>
      </div>
    </footer>
  )
}
