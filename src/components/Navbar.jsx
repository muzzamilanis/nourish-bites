import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { site, reviews, whatsappLink } from '../data/site.js'

const sections = [
  { hash: 'story', label: 'Our Story' },
  { hash: 'products', label: 'Our Products' },
  { hash: 'gifts', label: 'Gift Boxes' },
  { hash: 'reviews', label: 'Reviews', show: () => reviews.length > 0 },
  { hash: 'order', label: 'How to Order' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setOpen(false), [pathname])

  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <Link className="brand" to="/" aria-label={`${site.name} home`}>
          <img src={site.logo} alt="" width="44" height="44" />
          <span>{site.name}</span>
        </Link>
        <nav id="site-nav" className={`nav-links ${open ? 'open' : ''}`} aria-label="Main" onClick={() => setOpen(false)}>
          <Link to="/">Home</Link>
          {sections.filter((s) => !s.show || s.show()).map((s) => (
            <Link key={s.hash} to={`/#${s.hash}`}>{s.label}</Link>
          ))}
          <Link to="/build" aria-current={pathname === '/build' ? 'page' : undefined}>Build Your Box</Link>
          <a href={whatsappLink(`Hi ${site.name}!`)} target="_blank" rel="noreferrer">Contact</a>
        </nav>
        <Link className="nav-cta" to="/build">Build Your Box</Link>
        <button className="nav-toggle" type="button" onClick={() => setOpen((v) => !v)} aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="site-nav">
          <span aria-hidden="true" className={`burger ${open ? 'is-open' : ''}`}><i /><i /><i /></span>
        </button>
      </div>
    </header>
  )
}
