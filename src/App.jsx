import { useEffect, useState } from 'react'
import { Routes, Route, Link, NavLink, useLocation } from 'react-router-dom'
import { Store } from './store'
import Home from './pages/Home'
import Shop from './pages/Shop'
import Product from './pages/Product'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import About from './pages/About'
import Contact from './pages/Contact'

const load = () => { try { return JSON.parse(localStorage.getItem('velura-bag')) || {} } catch { return {} } }

export default function App() {
  const [products, setProducts] = useState(null)
  const [error, setError] = useState(false)
  const [bag, setBag] = useState(load)
  const { pathname } = useLocation()
  useEffect(() => {
    fetch('/api/products').then(r => { if (!r.ok) throw Error(); return r.json() }).then(setProducts).catch(() => setError(true))
  }, [])
  useEffect(() => { try { localStorage.setItem('velura-bag', JSON.stringify(bag)) } catch {} }, [bag])
  useEffect(() => { window.scrollTo(0, 0) }, [pathname])

  if (error) return <p className="status">Could not reach the server. Run <b>npm start</b> and refresh.</p>
  if (!products) return <p className="status">Loading…</p>

  const setQty = (id, qty) => setBag(b => { const n = { ...b }; if (qty < 1) delete n[id]; else n[id] = Math.min(qty, 99); return n })
  const add = (id, qty = 1) => setBag(b => ({ ...b, [id]: Math.min((b[id] || 0) + qty, 99) }))
  const items = products.filter(p => bag[p.id]).map(p => ({ ...p, qty: bag[p.id] }))
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0)
  const delivery = !items.length || subtotal >= 3000 ? 0 : 250
  const count = items.reduce((s, i) => s + i.qty, 0)

  return (
    <Store.Provider value={{ products, items, subtotal, delivery, add, setQty, clear: () => setBag({}) }}>
      <div className="topbar">Free delivery over Rs. 3,000 · Cash on delivery across Pakistan</div>
      <header>
        <Link to="/" className="logo">velura.</Link>
        <nav>
          <NavLink to="/" end>Home</NavLink>
          <NavLink to="/shop">Shop</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </nav>
        <Link to="/cart" className="bag">Bag ({count})</Link>
      </header>
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/product/:id" element={<Product />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<p className="status">Page not found. <Link to="/">Back home</Link></p>} />
        </Routes>
      </main>
      <footer>
        <div><div className="logo">velura.</div><p>Gentle everyday skincare for soft skin and a natural glow.</p></div>
        <div><h4>Explore</h4><Link to="/shop">Shop all</Link><Link to="/about">Our story</Link><Link to="/contact">Contact</Link></div>
        <div><h4>Get in touch</h4><p>hello@velura.example<br />Karachi, Pakistan</p></div>
        <small>Demo store. Products, prices and descriptions are sample content.</small>
      </footer>
    </Store.Provider>
  )
}
