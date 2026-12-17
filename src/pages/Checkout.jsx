import { useState } from 'react'
import { Link, Navigate } from 'react-router-dom'
import { useStore, rs } from '../store'
export default function Checkout() {
  const { items, subtotal, delivery, clear } = useStore()
  const [order, setOrder] = useState(null)
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  if (order) return <section className="wrap narrow center"><span className="eyebrow">Order placed</span><h1>Thank you, {order.customer.name}</h1><p>Your order <b>{order.id}</b> for {rs(order.total)} is confirmed. You will pay cash on delivery.</p><Link className="btn" to="/shop">Continue shopping</Link></section>
  if (!items.length) return <Navigate to="/cart" replace />
  async function submit(e) {
    e.preventDefault(); setBusy(true); setError('')
    try {
      const body = { ...Object.fromEntries(new FormData(e.target)), items: items.map(({ id, qty }) => ({ id, qty })) }
      const r = await fetch('/api/orders', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
      const d = await r.json()
      if (!r.ok) throw Error(d.error)
      setOrder(d); clear()
    } catch (err) { setError(err.message || 'Something went wrong.'); setBusy(false) }
  }
  return (
    <section className="wrap">
      <div className="title"><h1>Checkout</h1></div>
      <div className="cart">
        <form onSubmit={submit}>
          <label>Full name<input name="name" required /></label>
          <label>Phone<input name="phone" type="tel" placeholder="03XX XXXXXXX" required /></label>
          <label>City<input name="city" required /></label>
          <label>Delivery address<textarea name="address" rows="3" required /></label>
          {error && <p className="err">{error}</p>}
          <button className="btn" disabled={busy}>Place order (cash on delivery)</button>
        </form>
        <aside>
          <h3>Order summary</h3>
          {items.map(i => <p key={i.id}><span>{i.name} × {i.qty}</span><span>{rs(i.price * i.qty)}</span></p>)}
          <p><span>Delivery</span><span>{delivery ? rs(delivery) : 'Free'}</span></p>
          <p className="total"><span>Total</span><span>{rs(subtotal + delivery)}</span></p>
        </aside>
      </div>
    </section>
  )
}
