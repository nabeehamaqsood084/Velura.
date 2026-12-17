import { Link } from 'react-router-dom'
import { useStore } from '../store'
import Card from './Card'
const community = [
  [1, 'Foam Cleanser'],
  [1, 'Foam Cleanser'],
  [5, 'Rose Toner'],
  [21, 'Sunscreen SPF 50'],
  [9, 'Hyaluronic Serum'],
  [14, 'Daily Gel Moisturizer'],
  [4, 'Micellar Water'],
  [10, 'Niacinamide Serum'],
  [3, 'Cleansing Balm'],
  [24, 'Lip Balm'],
  [12, 'Golden Face Oil'],
  [7, 'Face Mist'],
]
export default function Home() {
  const { products } = useStore()
  const get = id => products.find(p => p.id === id)
  return (<>
    <section className="hero">
      <div>
        <span className="eyebrow">The velura collection</span>
        <h1>Soft skin.<br /><i>Natural glow.</i></h1>
        <p>Twenty-five simple, gentle essentials for every step of your routine, from the first cleanse to the last drop of oil.</p>
        <div className="actions"><Link className="btn" to="/shop">Shop all products</Link><Link className="btn ghost" to="/product/25">The Glow Ritual Set</Link></div>
      </div>
      <img src="/images/25.jpg" alt="The Glow Ritual gift box" />
    </section>
    <section className="perks">
      <div><b>Gentle formulas</b><span>Made for daily use</span></div>
      <div><b>Free delivery</b><span>On orders over Rs. 3,000</span></div>
      <div><b>Cash on delivery</b><span>All over Pakistan</span></div>
    </section>
    <section className="wrap">
      <div className="head"><div><span className="eyebrow">Most loved</span><h2>Bestsellers</h2></div><Link to="/shop">View all →</Link></div>
      <div className="grid">{[8, 13, 21, 5].map(id => <Card key={id} p={get(id)} />)}</div>
    </section>
    <section className="routine">
      <span className="eyebrow">Your routine</span><h2>Four steps, every day</h2>
      <div className="steps">{[[1, 'Cleanse'], [9, 'Treat'], [14, 'Moisturize'], [21, 'Protect']].map(([id, t], i) =>
        <Link key={id} to={`/product/${id}`}><img src={get(id).image} alt={get(id).name} /><small>Step 0{i + 1}</small><b>{t}</b><span>{get(id).name}</span></Link>)}
      </div>
    </section>
    <section className="wrap community">
      <div className="head"><div><span className="eyebrow">Velura community</span><h2>Made for every skin</h2></div></div>
      <div className="people">{community.map(([id, name], i) =>
        <Link key={i} to={`/product/${id}`}><img src={`/images/community/${String(i + 1).padStart(2, '0')}.jpg`} alt={`velura ${name}`} loading="lazy" /><span>{name}</span></Link>)}
      </div>
    </section>
    <section className="split">
      <img src="/images/packaging.jpg" alt="velura packaging" loading="lazy" />
      <div><span className="eyebrow">Thoughtful packaging</span><h2>Quiet, warm, made to keep</h2><p>Soft neutral tones, textured paper and simple type. Every velura piece is designed to look as calm on your shelf as it feels on your skin.</p><Link className="btn" to="/about">Our story</Link></div>
    </section>
  </>)
}
