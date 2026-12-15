import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import PromoBar from '../components/PromoBar.jsx'
import CampaignSection from '../components/Campaign.jsx'
import Img from '../components/Img.jsx'
import { site, products, sizes, shapes, reviews, orderSteps, storageNotes, whatsappLink, formatPrice } from '../data/site.js'

const squareCharge = shapes.find((s) => s.surcharge)?.surcharge

function ProductImage({ product }) {
  const { src, alt, width, height, caption } = product.image
  return (
    <figure className="card-media">
      <Img src={src} alt={alt} width={width} height={height} sizes="(max-width: 860px) 100vw, 360px" />
      {caption && <figcaption className="badge">{caption}</figcaption>}
    </figure>
  )
}

export default function Home() {
  useEffect(() => { document.title = `${site.name} | Handmade Energy Bites, ${site.city}` }, [])
  return (
    <>
      <PromoBar />
      <Navbar />

      <main>
        <section className="hero">
          <div className="top-scene" aria-hidden="true">
            <span className="top-scene__orb top-scene__orb--gold-a" />
            <span className="top-scene__orb top-scene__orb--green-a" />
            <span className="top-scene__orb top-scene__orb--gold-b" />
          </div>
          <div className="wrap hero-center">
            <img className="hero-logo" src={site.logo} alt={`${site.name} logo`} width="150" height="151" />
            <p className="eyebrow">{site.tagline}</p>
            <h1>
              {site.headline}
              <em>{site.motto}</em>
            </h1>
            <p className="lede">{site.subhead} Handmade in {site.city}.</p>
            <div className="actions">
              <a className="btn btn-gold" href="#products">Explore products</a>
              <Link className="btn btn-ghost" to="/build">Build your box</Link>
            </div>
            <p className="hero-note">Orders go straight to us on WhatsApp</p>
          </div>
        </section>

        <CampaignSection />

        <section className="section" id="story">
          <div className="wrap story">
            <figure className="photo photo--tall story-media" data-reveal="up">
              <Img src="/img/seeds-roasting-warm.webp" alt="Sesame, flax, pumpkin and sunflower seeds in the roasting pot" width={640} height={800} sizes="(max-width: 860px) 100vw, 520px" />
            </figure>
            <div className="story-copy" data-reveal="up">
              <p className="kicker">Our story</p>
              <h2>Handmade in {site.city}</h2>
              <blockquote className="pull-quote">{site.motto}</blockquote>
              <p>
                Nourish Bites makes handmade energy bites from nuts, seeds and dates,
                roasted in desi ghee. Our Classic bites have no refined sugar.
              </p>
              <p>
                We wanted a snack that is easy to reach for and good to eat.
                Orders come straight to us on WhatsApp, where we confirm your order and delivery details with you.
              </p>
            </div>
          </div>
        </section>

        <section className="section alt" id="products">
          <div className="wrap">
            <div className="section-head" data-reveal="up">
              <p className="kicker">Our products</p>
              <h2>Find your favourite Nourish Bites</h2>
              <p>
                Three ways to enjoy them, each in 250g and 500g boxes. Made as balls by default, or as squares on request
                {squareCharge ? ` (+${formatPrice(squareCharge)} per order)` : ''}.
              </p>
            </div>
            <div className="grid-3">
              {products.map((p) => (
                <article className="card product-card" data-reveal="up" key={p.id}>
                  <ProductImage product={p} />
                  <div className="card-body">
                    <h3>{p.name}</h3>
                    <p>{p.blurb}</p>
                    <ul className="price-list">
                      {sizes.map((s) => (
                        <li key={s.id}>
                          <span className="spark" aria-hidden="true">✧</span>
                          <b>{s.label}</b>
                          <span className="price-meta">· about {s.pieces} pieces</span>
                          <span className="price-pill">{formatPrice(p.prices[s.id])}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="card-actions">
                      <Link className="btn btn-outline" to={`/build?product=${p.id}`}>Order this box <span aria-hidden="true">→</span></Link>
                      <a className="text-link" href={whatsappLink(`Hi ${site.name}! I have a question about ${p.name}.`)} target="_blank" rel="noreferrer">Ask on WhatsApp</a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section band-dark" id="gifts">
          <div className="wrap gift-row">
            <div data-reveal="up">
              <p className="kicker">Gift boxes</p>
              <h2 className="h2">Gifts and bulk orders</h2>
              <p className="muted">
                Sending Nourish Bites to someone, or ordering for an office or an event?
                Build a box, add the recipient&apos;s name and your note, and share the link or send it to us on WhatsApp.
                For anything bigger, message us with what you need and we will put it together.
              </p>
              <div className="actions" style={{ justifyContent: 'flex-start' }}>
                <Link className="btn btn-gold" to="/build?gift=1">Build a gift box</Link>
                <a className="btn btn-ghost-light" href={whatsappLink(`Hi ${site.name}! I want to send Nourish Bites as a gift.`)} target="_blank" rel="noreferrer">
                  Ask about a gift
                </a>
                <a className="btn btn-ghost-light" href={whatsappLink(`Hi ${site.name}! I want to ask about a bulk or corporate order.`)} target="_blank" rel="noreferrer">
                  Bulk and corporate orders
                </a>
              </div>
            </div>
            <div className="collage" data-reveal="up">
              <figure className="photo collage-main">
                <Img src="/img/boxes-open.webp" alt="Classic Energy Bites in a Nourish Bites box with the logo sticker" width={600} height={750} sizes="(max-width: 860px) 72vw, 360px" />
              </figure>
              <figure className="photo collage-sub">
                <Img src="/img/gift-box-ribbon.webp" alt="Nourish Bites gift box with gold ribbon and a thank-you card" width={751} height={470} sizes="(max-width: 860px) 62vw, 320px" />
              </figure>
            </div>
          </div>
        </section>

        {reviews.length > 0 && (
          <section className="section alt" id="reviews">
            <div className="wrap">
              <div className="section-head">
                <h2>What customers say</h2>
              </div>
              <div className="grid-2">
                {reviews.map((r) => (
                  <blockquote className="review" key={r.name + r.text}>
                    <p>“{r.text}”</p>
                    <footer>— {r.name}{r.source ? `, via ${r.source}` : ''}</footer>
                  </blockquote>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="section alt" id="order">
          <div className="wrap">
            <div className="section-head" data-reveal="up">
              <p className="kicker">How to order</p>
              <h2>Choose, message, confirm</h2>
              <p>No cart and no account. Your order goes straight to us on WhatsApp.</p>
            </div>
            <ol className="steps">
              {orderSteps.map((s) => (
                <li className="step" key={s.n} data-reveal="up">
                  <div className="n" aria-hidden="true">{s.n}</div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {storageNotes.length > 0 && (
          <section className="section" id="storage">
            <div className="wrap">
              <div className="section-head">
                <h2>Storage</h2>
              </div>
              <div className="grid-3">
                {storageNotes.map((n) => (
                  <article className="note" key={n.title}>
                    <h3>{n.title}</h3>
                    <p>{n.text}</p>
                  </article>
                ))}
              </div>
            </div>
          </section>
        )}

        <section className="cta-band">
          <h2>Ready to order?</h2>
          <p>Build your box and we receive it on WhatsApp with every box, size and price listed.</p>
          <div className="actions">
            <Link className="btn btn-gold" to="/build">Build your box</Link>
            <a className="btn btn-ghost-light" href={whatsappLink(`Hi ${site.name}! I want to place an order.`)} target="_blank" rel="noreferrer">
              Message us
            </a>
            <a className="btn btn-ghost-light" href={site.instagram} target="_blank" rel="noreferrer">
              Follow {site.instagramHandle}
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </>
  )
}
