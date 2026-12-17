import express from 'express'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'
import products from './products.js'

const dir = path.dirname(fileURLToPath(import.meta.url))
const data = process.env.VERCEL ? '/tmp/velura-data' : path.join(dir, 'data')
fs.mkdirSync(data, { recursive: true })
function save(name, row) {
  const file = path.join(data, name)
  const rows = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : []
  if (process.env.VERCEL) console.log(name, JSON.stringify(row))
  rows.push({ ...row, createdAt: new Date().toISOString() })
  fs.writeFileSync(file, JSON.stringify(rows, null, 2))
}
const text = (v, max = 1000) => String(v ?? '').trim().slice(0, max)

const app = express()
app.use(express.json())
app.get('/api/products', (req, res) => res.json(products))

app.post('/api/orders', (req, res) => {
  const b = req.body || {}
  const customer = { name: text(b.name), phone: text(b.phone), city: text(b.city), address: text(b.address) }
  if (Object.values(customer).some(v => !v)) return res.status(400).json({ error: 'Please fill in all fields.' })
  const items = (Array.isArray(b.items) ? b.items : []).map(i => {
    const p = products.find(p => p.id === i?.id)
    const qty = Number(i?.qty)
    return p && Number.isInteger(qty) && qty > 0 && qty < 100 ? { id: p.id, name: p.name, price: p.price, qty } : null
  })
  if (!items.length || items.includes(null)) return res.status(400).json({ error: 'Your bag is empty or invalid.' })
  const subtotal = items.reduce((s, i) => s + i.price * i.qty, 0)
  const delivery = subtotal >= 3000 ? 0 : 250
  const order = { id: 'VL-' + Date.now().toString(36).toUpperCase(), customer, items, subtotal, delivery, total: subtotal + delivery, payment: 'Cash on delivery' }
  save('orders.json', order)
  res.json(order)
})

app.post('/api/contact', (req, res) => {
  const b = req.body || {}
  const m = { name: text(b.name), email: text(b.email), message: text(b.message, 5000) }
  if (!m.name || !m.email || !m.message) return res.status(400).json({ error: 'Please fill in all fields.' })
  save('messages.json', m)
  res.json({ ok: true })
})

const dist = path.join(dir, '../dist')
app.use(express.static(dist))
app.get(/^(?!\/api).*/, (req, res) => res.sendFile(path.join(dist, 'index.html')))
const port = process.env.PORT || 5000
if (!process.env.VERCEL) app.listen(port, '127.0.0.1', () => console.log(`velura. is running: http://localhost:${port}`))
export default app
