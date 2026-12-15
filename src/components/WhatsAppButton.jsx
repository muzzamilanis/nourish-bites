import { useEffect, useState } from 'react'
import { site, whatsappLink } from '../data/site.js'

// On phones the floating button tucks away while the visitor scrolls down, so it never sits on top of text
// they are reading, and comes back as soon as they scroll up or stop near the top.
export default function WhatsAppButton() {
  const [hidden, setHidden] = useState(false)
  useEffect(() => {
    const phone = window.matchMedia('(max-width: 860px)')
    let last = window.scrollY
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        const y = window.scrollY
        if (!phone.matches || y < 120) setHidden(false)
        else if (Math.abs(y - last) > 6) setHidden(y > last)
        last = y
        ticking = false
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])
  return (
    <a
      className={`wa ${hidden ? 'wa--away' : ''}`}
      href={whatsappLink(`Hi ${site.name}! I want to order.`)}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with us on WhatsApp"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M20.5 3.5A11 11 0 0 0 2.1 16.7L1 23l6.5-1.1A11 11 0 0 0 20.5 3.5zm-8.5 17a9 9 0 0 1-4.6-1.3l-.3-.2-3.8.6.6-3.7-.2-.3A9 9 0 1 1 12 20.5zm5-6.7c-.3-.1-1.6-.8-1.9-.9s-.4-.1-.6.1-.7.9-.8 1-.3.2-.6.1a7.4 7.4 0 0 1-2.2-1.4 8.2 8.2 0 0 1-1.5-1.9c-.2-.3 0-.4.1-.6l.4-.5.1-.2a.5.5 0 0 0 0-.5c0-.1-.6-1.4-.8-1.9s-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-1 2.2 5.2 5.2 0 0 0 1.1 2.8 12 12 0 0 0 4.6 4.1 5.4 5.4 0 0 0 3.3.8 2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c0-.2-.2-.3-.5-.4z" />
      </svg>
    </a>
  )
}
