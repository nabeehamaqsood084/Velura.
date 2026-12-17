import { Link } from 'react-router-dom'
import { useStore, rs } from '../store'
import { Photo } from './Card'
export default function Cart() {
  const { items, subtotal, delivery, setQty } = useStore()
  if (!items.length) return <section className="wrap narrow center"><h1>Your bag is empty</h1><p>Find something your skin will love.</p><Link className="btn" to="/shop">Start shopping</Link></section>
  return (
    <section className="wrap">
      <div className="title"><h1>Your bag</h1></div>
      <div className="cart">
        <div>{items.map(i =>
          <div className="line" key={i.id}>
            <div className="thumb"><Photo p={i} /></div>
            <div className="info"><Link to={`/product/${i.id}`}>{i.name}</Link><small>{i.size} · {rs(i.price)}</small><button className="link" onClick={() => setQty(i.id, 0)}>Remove</button></div>
            <div className="qty"><button onClick={() => setQty(i.id, i.qty - 1)} aria-label="Less">−</button><span>{i.qty}</span><button onClick={() => setQty(i.id, i.qty + 1)} aria-label="More">+</button></div>
            <b>{rs(i.price * i.qty)}</b>
          </div>)}</div>
        <aside>
          <h3>Order summary</h3>
          <p><span>Subtotal</span><span>{rs(subtotal)}</span></p>
          <p><span>Delivery</span><span>{delivery ? rs(delivery) : 'Free'}</span></p>
          <p className="total"><span>Total</span><span>{rs(subtotal + delivery)}</span></p>
          <Link className="btn" to="/checkout">Checkout</Link>
        </aside>
      </div>
    </section>
  )
}
