import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

// Scroll reveals, nav shadow, hash scrolling and page titles. No third-party scripts.
export default function Motion() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    const nav = document.querySelector('.nav')
    const onScroll = () => nav?.classList.toggle('scrolled', window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const els = document.querySelectorAll('[data-reveal]:not(.is-in)')
    let io
    if (!reduced && 'IntersectionObserver' in window) {
      document.documentElement.classList.add('has-motion')
      io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target) }
        })
      }, { rootMargin: '0px 0px -10% 0px' })
      els.forEach((el) => io.observe(el))
    }
    return () => { window.removeEventListener('scroll', onScroll); io?.disconnect() }
  }, [pathname])

  useEffect(() => {
    if (hash) {
      const el = document.getElementById(hash.slice(1))
      if (el) { requestAnimationFrame(() => el.scrollIntoView({ behavior: 'smooth' })); return }
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])

  return null
}
