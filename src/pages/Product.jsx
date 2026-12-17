import { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { useStore, rs } from '../store'
import Card, { Photo } from './Card'
export default function Product() {
  const { products, add } = useStore()
  const { id } = useParams()
  const [qty, setQty] = useState(1)
  const [done, setDone] = useState(false)
  useEffect(() => { setQty(1); setDone(false) }, [id])
  const p = products.find(p => p.id === +id)
  if (!p) return <p className="status">Product not found. <Link to="/shop">Back to shop</Link></p>
  const related = [...products.filter(x => x.category === p.category && x.id !== p.id), ...products.filter(x => x.category !== p.category && x.image)].slice(0, 4)
  return (
    <section className="wrap">
      <div className="crumb"><Link to="/shop">Shop</Link> / {p.category} / {p.name}</div>
      <div className="detail">
        <div className="frame big"><Photo p={p} /></div>
        <div>
          <span className="eyebrow">{p.category}</span>
          <h1>{p.name}</h1>
          <div className="price">{rs(p.price)} <span>· {p.size}</span></div>
          <p>{p.description}</p>
          <div className="buy">
            <div className="qty"><button onClick={() => setQty(Math.max(1, qty - 1))} aria-label="Less">−</button><span>{qty}</span><button onClick={() => setQty(Math.min(99, qty + 1))} aria-label="More">+</button></div>
            <button className="btn" onClick={() => { add(p.id, qty); setDone(true) }}>Add to bag</button>
          </div>
          {done && <p className="ok">Added to your bag. <Link to="/cart">View bag →</Link></p>}
          <details open><summary>How to use</summary><p>{p.howTo}</p></details>
          <details><summary>Key ingredients</summary><p>{p.ingredients}</p></details>
          <details><summary>Delivery</summary><p>3-5 working days across Pakistan. Cash on delivery. Free over Rs. 3,000, otherwise Rs. 250.</p></details>
        </div>
      </div>
      <div className="head"><h2>You may also like</h2></div>
      <div className="grid">{related.map(x => <Card key={x.id} p={x} />)}</div>
    </section>
  )
}
