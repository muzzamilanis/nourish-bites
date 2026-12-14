import { Link } from 'react-router-dom'
import { site, whatsappLink } from '../data/site.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-inner">
        <div className="footer-brand">
          <img src={site.logo} alt={`${site.name} logo`} width="72" height="72" loading="lazy" />
          <div>
            <b>{site.name}</b>
            <div>{site.tagline}</div>
            <div>{site.city}</div>
          </div>
        </div>
        <nav className="footer-links" aria-label="Footer">
          <Link to="/build">Build Your Box</Link>
          <a href={site.instagram} target="_blank" rel="noreferrer">Instagram {site.instagramHandle}</a>
          <a href={whatsappLink(`Hi ${site.name}!`)} target="_blank" rel="noreferrer">WhatsApp us</a>
        </nav>
        <div className="footer-copy">© {new Date().getFullYear()} {site.name}</div>
      </div>
    </footer>
  )
}
