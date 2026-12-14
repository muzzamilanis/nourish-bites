import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import PromoBar from '../components/PromoBar.jsx'
import BoxPreview from '../components/BoxPreview.jsx'
import { site, products, sizes, reviews, orderSteps, storageNotes, whatsappLink, formatPrice } from '../data/site'

export default function Home() {
  return (
    <>
      <PromoBar />
      <Navbar />

      <section className="hero">
        <div className="top-scene" aria-hidden="true">
          <span className="top-scene__orb top-scene__orb--gold-a" />
          <span className="top-scene__orb top-scene__orb--green-a" />
          <span className="top-scene__orb top-scene__orb--green-b" />
          <span className="top-scene__orb top-scene__orb--gold-b" />
        </div>
        <div className="wrap" style={{ position: 'relative', zIndex: 1 }}>
          <div className="seal">
            <div>
              <img src="/logo.svg" alt="" width="36" height="36" style={{ margin: '0 auto 4px' }} />
              <small>{site.city}</small>
            </div>
          </div>
          <div className="eyebrow">{site.tagline}</div>
          <h1>
            {site.headline}
            <em>{site.motto}</em>
          </h1>
          <p className="lede">{site.subhead}</p>
          <div className="actions">
            <a className="btn btn-gold" href="#products">Explore products</a>
            <Link className="btn btn-ghost" to="/build">Build your order</Link>
          </div>
        </div>
      </section>

      <section className="section" id="story" data-reveal="up">
        <div className="wrap story">
          <article className="story-card">
            <header>
              <p>Our story</p>
              <h3>Handmade in {site.city}.</h3>
            </header>
            <div className="story-visual" aria-hidden="true" />
          </article>
          <div className="story-copy">
            <h2>Our story</h2>
            <p>
              Nourish Bites makes handmade energy bites from nuts, seeds and dates.
              Every batch is roasted in desi ghee, and our Classic bites have no refined sugar.
            </p>
            <p>
              We wanted a snack that is easy to reach for and good to eat. <strong>{site.motto}</strong>{' '}
              Orders come straight to us on WhatsApp, and we confirm every one personally.
            </p>
          </div>
        </div>
      </section>

      <section className="section alt" id="products">
        <div className="wrap">
          <div className="section-head" data-reveal="up">
            <h2>Find your favourite</h2>
            <p>Three ways to enjoy Nourish Bites, each in 250g and 500g packs. Made as balls, or as squares if you prefer.</p>
          </div>
          <BoxPreview />
          <div className="grid-3">
            {products.map((p, i) => (
              <article className="card" data-reveal={i % 2 ? 'left' : 'up'} key={p.id}>
                <h3>{p.name}</h3>
                <p>{p.blurb}</p>
                <div className="price-row">
                  {sizes.map((s) => (
                    <div key={s.id}>
                      <b>{s.label}</b> · {formatPrice(p.prices[s.id])}
                    </div>
                  ))}
                </div>
                <Link className="btn btn-dark" to={`/build?product=${p.id}`}>Order this</Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="gifts" data-reveal="up">
        <div className="wrap gift-row">
          <div>
            <div className="section-head" style={{ margin: '0 0 20px', textAlign: 'left' }}>
              <h2>Gifts and bulk orders</h2>
              <p>
                Sending Nourish Bites to someone, or ordering for an office or an event?
                Message us with what you need and we will put it together.
              </p>
            </div>
            <div className="actions" style={{ justifyContent: 'flex-start' }}>
              <a className="btn btn-dark" href={whatsappLink(`Hi ${site.name}! I want to send Nourish Bites as a gift.`)} target="_blank" rel="noreferrer">
                Ask about a gift
              </a>
              <a className="btn btn-ghost" style={{ marginTop: 8 }} href={whatsappLink(`Hi ${site.name}! I want to ask about a bulk or corporate order.`)} target="_blank" rel="noreferrer">
                Bulk and corporate orders
              </a>
            </div>
          </div>
          <div className="gift-visual" aria-hidden="true" />
        </div>
      </section>

      {reviews.length > 0 && (
        <section className="section alt" id="reviews" data-reveal="up">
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

      <section className="section alt" id="order" data-reveal="up">
        <div className="wrap">
          <div className="section-head">
            <h2>How to order</h2>
            <p>No cart and no account. Choose, message, confirm.</p>
          </div>
          <div className="steps">
            {orderSteps.map((s) => (
              <article className="step" key={s.n}>
                <div className="n">{s.n}</div>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {storageNotes.length > 0 && (
        <section className="section" id="storage" data-reveal="up">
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
        <p>Build your order and we will receive it on WhatsApp with every pack, size and price listed.</p>
        <div className="actions">
          <Link className="btn btn-gold" to="/build">Build your order</Link>
          <a className="btn btn-ghost" style={{ borderColor: '#f4efe4', color: '#f4efe4' }} href={whatsappLink(`Hi ${site.name}! I want to place an order.`)} target="_blank" rel="noreferrer">
            Message us
          </a>
        </div>
      </section>

      <Footer />
    </>
  )
}
