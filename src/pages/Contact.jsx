import { useState } from 'react'
export default function Contact() {
  const [state, setState] = useState('')
  async function submit(e) {
    e.preventDefault()
    const form = e.target
    try {
      const r = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(Object.fromEntries(new FormData(form))) })
      if (!r.ok) throw Error()
      form.reset(); setState('ok')
    } catch { setState('err') }
  }
  return (
    <section className="split first">
      <div><span className="eyebrow">Contact</span><h1>We would love to hear from you</h1><p>Questions about a product, your routine or an order? Send us a message.</p>
        <form onSubmit={submit}>
          <label>Name<input name="name" required /></label>
          <label>Email<input name="email" type="email" required /></label>
          <label>Message<textarea name="message" rows="5" required /></label>
          {state === 'ok' && <p className="ok">Thank you, your message has been sent.</p>}
          {state === 'err' && <p className="err">Message could not be sent. Please try again.</p>}
          <button className="btn">Send message</button>
        </form>
      </div>
      <img src="/images/05.jpg" alt="Rose Petal Toner" />
    </section>
  )
}
