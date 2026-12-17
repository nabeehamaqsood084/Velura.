import { useState } from 'react'
import { useStore } from '../store'
import Card from './Card'
export default function Shop() {
  const { products } = useStore()
  const [cat, setCat] = useState('All')
  const [q, setQ] = useState('')
  const [sort, setSort] = useState('featured')
  let list = products.filter(p => (cat === 'All' || p.category === cat) && p.name.toLowerCase().includes(q.trim().toLowerCase()))
  if (sort !== 'featured') list = [...list].sort((a, b) => sort === 'low' ? a.price - b.price : b.price - a.price)
  return (
    <section className="wrap">
      <div className="title"><span className="eyebrow">Shop</span><h1>All skincare</h1></div>
      <div className="tabs">{['All', ...new Set(products.map(p => p.category))].map(c =>
        <button key={c} className={c === cat ? 'on' : ''} onClick={() => setCat(c)}>{c}</button>)}</div>
      <div className="tools">
        <input placeholder="Search products…" value={q} onChange={e => setQ(e.target.value)} />
        <select value={sort} onChange={e => setSort(e.target.value)}><option value="featured">Featured</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option></select>
      </div>
      {list.length ? <div className="grid">{list.map(p => <Card key={p.id} p={p} />)}</div> : <p className="empty">No products found.</p>}
    </section>
  )
}
