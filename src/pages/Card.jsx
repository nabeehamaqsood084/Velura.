import { Link } from 'react-router-dom'
import { useStore, rs } from '../store'
export const Photo = ({ p }) => p.image
  ? <img src={p.image} alt={p.name} loading="lazy" />
  : <div className="noimg"><span>velura.</span><small>Photo coming soon</small></div>
export default function Card({ p }) {
  const { add } = useStore()
  return (
    <div className="card">
      <Link to={`/product/${p.id}`} className="frame"><Photo p={p} /></Link>
      <small>{p.category} · {p.size}</small>
      <Link to={`/product/${p.id}`} className="name">{p.name}</Link>
      <p>{p.description}</p>
      <div className="row"><b>{rs(p.price)}</b><button onClick={() => add(p.id)}>Add to bag</button></div>
    </div>
  )
}
