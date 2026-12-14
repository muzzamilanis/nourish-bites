import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="builder wrap" style={{ textAlign: 'center' }}>
        <h1>Page not found</h1>
        <p className="lede">That page does not exist.</p>
        <div className="actions">
          <Link className="btn btn-gold" to="/">Go to the homepage</Link>
        </div>
      </main>
      <Footer />
    </>
  )
}
