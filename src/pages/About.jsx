import { Link } from 'react-router-dom'
export default function About() {
  return (<>
    <section className="split first">
      <img src="/images/12.jpg" alt="Golden Face Oil" />
      <div><span className="eyebrow">Our story</span><h1>Skincare that feels calm</h1><p>velura. started with a simple idea: a good routine should be easy to understand and lovely to use. So we keep our range focused, our textures comfortable and our packaging quiet.</p><p>Whether your skin is dry, oily or somewhere in between, there is a cleanse, a treatment and a moisturizer here for it.</p><Link className="btn" to="/shop">Explore the range</Link></div>
    </section>
    <section className="perks">
      <div><b>Simple</b><span>Clear steps, clear labels</span></div>
      <div><b>Gentle</b><span>Comfortable for daily use</span></div>
      <div><b>Considered</b><span>Packaging you want to keep</span></div>
    </section>
  </>)
}
