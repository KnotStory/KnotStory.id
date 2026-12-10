import { useState } from 'react'
import { Link } from 'react-router-dom'
import Page from '../components/Page'
import ProductImage from '../components/ProductImage'
import { OrderLines } from './OrderDetail'
import { categories, deleteProduct, resetDemo, saveProduct, setOrderStatus, useDB } from '../lib/db'
import { fmtDate, idr, statuses } from '../lib/format'
import { useAuth } from '../context/AuthContext'
import { useUI } from '../context/UIContext'

const tabs = ['Overview', 'Products', 'Orders', 'Customers']
const slugify = (s) => s.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
const stat = (label, value) => <div className="rounded-2xl bg-white p-4 ring-1 ring-plum/10"><p className="eyebrow">{label}</p><p className="mt-1 text-2xl font-bold">{value}</p></div>
const stockBadge = (n) => n < 1 ? <span className="rounded-full bg-plum px-2 py-0.5 text-xs font-bold text-cream">Out of stock</span> : n <= 5 ? <span className="rounded-full bg-butter px-2 py-0.5 text-xs font-bold">Low · {n}</span> : <span className="text-xs text-plum/60">{n}</span>

function Overview({ db }) {
  const live = db.orders.filter((o) => o.status !== 'Cancelled'), revenue = live.reduce((n, o) => n + o.total, 0)
  const days = [...Array(7)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - (6 - i)); const k = d.toISOString().slice(0, 10); return { k, label: k.slice(5), v: live.filter((o) => o.date.slice(0, 10) === k).reduce((n, o) => n + o.total, 0) } })
  const max = Math.max(1, ...days.map((d) => d.v)), best = [...db.products].sort((a, b) => b.sold - a.sold).slice(0, 5)
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-5">{stat('Revenue', idr(revenue))}{stat('Orders', db.orders.length)}{stat('Pending', db.orders.filter((o) => o.status === 'Pending').length)}{stat('Customers', db.users.filter((u) => u.role === 'customer').length)}{stat('Products', db.products.length)}</div>
      <div className="grid gap-6 lg:grid-cols-2">
        <div><h2 className="mb-3 text-xl font-bold">Sales, last 7 days</h2>
          <svg viewBox="0 0 280 120" className="w-full" role="img" aria-label="Bar chart of revenue per day">{days.map((d, i) => <g key={d.k}><rect x={i * 40 + 6} y={100 - (d.v / max) * 90} width="28" height={(d.v / max) * 90} rx="5" fill="#B99AE8" /><text x={i * 40 + 20} y="114" textAnchor="middle" fontSize="9" fill="#594080">{d.label}</text></g>)}</svg></div>
        <div><h2 className="mb-3 text-xl font-bold">Best sellers</h2><ol className="space-y-2">{best.map((p) => <li key={p.id} className="flex justify-between text-sm"><span>{p.name}</span><b>{p.sold} sold</b></li>)}</ol>
          <h2 className="mb-2 mt-6 text-xl font-bold">Order statuses</h2><p className="text-sm">{statuses.map((s) => `${s}: ${db.orders.filter((o) => o.status === s).length}`).join(' · ')}</p></div>
      </div>
      <div><h2 className="mb-3 text-xl font-bold">Recent orders</h2>{!db.orders.length ? <p className="text-sm">No orders yet. Place one as the demo customer.</p> : <ul className="divide-y divide-plum/15 text-sm">{db.orders.slice(0, 5).map((o) => <li key={o.id} className="flex justify-between py-2"><span>{o.id} · {o.recipient.name}</span><span>{o.status} · {idr(o.total)}</span></li>)}</ul>}</div>
    </div>
  )
}

const blank = { name: '', slug: '', category: 'macrame', price: 25000, stock: 10, description: '', featured: false, shape: 'flower', tone: 'lavender', image: '' }
function Products({ db }) {
  const { notify } = useUI()
  const [f, setF] = useState(null), [err, setErr] = useState('')
  const set = (k) => (e) => setF({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value })
  const submit = (e) => {
    e.preventDefault()
    const slug = f.slug.trim() || slugify(f.name), price = Math.round(Number(f.price)), stock = Math.round(Number(f.stock))
    if (!f.name.trim()) return setErr('Name is required.')
    if (!(price >= 0) || !(stock >= 0)) return setErr('Price and stock must be zero or more.')
    if (db.products.some((p) => p.slug === slug && p.id !== f.id)) return setErr('Another product already uses that slug.')
    saveProduct({ ...f, name: f.name.trim(), slug, price, stock, id: f.id || 'prod-' + crypto.randomUUID().slice(0, 8), sold: f.sold || 0, createdAt: f.createdAt || new Date().toISOString() })
    notify('Product saved.'); setF(null); setErr('')
  }
  const upload = (e) => {
    const file = e.target.files[0]; if (!file) return
    if (file.size > 300 * 1024) return setErr('Image must be under 300 KB (demo storage is small).')
    const r = new FileReader(); r.onload = () => setF((x) => ({ ...x, image: r.result })); r.readAsDataURL(file)
  }
  return (
    <div>
      <button className="btn btn-solid mb-4" onClick={() => { setF(blank); setErr('') }}>Add product</button>
      {f && (
        <form onSubmit={submit} className="mb-8 grid gap-3 rounded-2xl bg-white p-5 ring-1 ring-plum/10 sm:grid-cols-2">
          <div><label className="label" htmlFor="pn">Name</label><input id="pn" className="field" value={f.name} onChange={set('name')} /></div>
          <div><label className="label" htmlFor="ps">Slug (optional)</label><input id="ps" className="field" value={f.slug} onChange={set('slug')} /></div>
          <div><label className="label" htmlFor="pc">Category</label><select id="pc" className="field" value={f.category} onChange={set('category')}>{categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
          <div className="grid grid-cols-2 gap-3"><div><label className="label" htmlFor="pp">Price (IDR)</label><input id="pp" type="number" min="0" className="field" value={f.price} onChange={set('price')} /></div><div><label className="label" htmlFor="pk">Stock</label><input id="pk" type="number" min="0" className="field" value={f.stock} onChange={set('stock')} /></div></div>
          <div className="sm:col-span-2"><label className="label" htmlFor="pd">Description</label><textarea id="pd" rows="2" className="field" value={f.description} onChange={set('description')} /></div>
          <div><label className="label" htmlFor="pi">Image (optional, under 300 KB)</label><input id="pi" type="file" accept="image/*" onChange={upload} className="text-sm" />{f.image && <button type="button" className="ml-2 text-xs underline" onClick={() => setF({ ...f, image: '' })}>remove</button>}</div>
          <div className="flex items-end gap-4"><label className="flex items-center gap-2 text-sm font-bold"><input type="checkbox" checked={f.featured} onChange={set('featured')} /> Featured</label></div>
          {err && <p role="alert" className="rounded-xl bg-blush/60 p-3 text-sm sm:col-span-2">{err}</p>}
          <div className="flex gap-2 sm:col-span-2"><button className="btn btn-solid">Save</button><button type="button" className="btn btn-line" onClick={() => setF(null)}>Cancel</button></div>
        </form>
      )}
      <div className="overflow-x-auto"><table className="w-full min-w-[640px] text-left text-sm">
        <thead className="text-xs uppercase tracking-wider text-plum/60"><tr><th className="py-2">Product</th><th>Category</th><th>Price</th><th>Stock</th><th /></tr></thead>
        <tbody className="divide-y divide-plum/10">{db.products.map((p) => (
          <tr key={p.id}><td className="flex items-center gap-3 py-2"><span className="h-12 w-10 overflow-hidden rounded-lg"><ProductImage product={p} className="h-12 w-10" sizes="48px" /></span><span>{p.name}{p.featured && <b className="ml-2 text-xs text-lavender">★ featured</b>}</span></td>
            <td>{categories.find((c) => c.id === p.category)?.name}</td><td>{idr(p.price)}</td>
            <td><input aria-label={`Stock for ${p.name}`} type="number" min="0" defaultValue={p.stock} key={p.stock} className="field !w-20 !py-1" onBlur={(e) => { const v = Math.max(0, Math.round(Number(e.target.value) || 0)); if (v !== p.stock) saveProduct({ ...p, stock: v }) }} /> {stockBadge(p.stock)}</td>
            <td className="space-x-3 whitespace-nowrap"><button className="underline" onClick={() => { setF(p); setErr('') }}>Edit</button><button className="underline" onClick={() => { if (window.confirm(`Delete ${p.name}?`)) deleteProduct(p.id) }}>Delete</button></td></tr>))}</tbody>
      </table></div>
    </div>
  )
}

function Orders({ db }) {
  const [open, setOpen] = useState(null)
  if (!db.orders.length) return <p>No orders yet.</p>
  return (
    <ul className="divide-y divide-plum/15">{db.orders.map((o) => {
      const c = db.users.find((u) => u.id === o.userId)
      return (
        <li key={o.id} className="py-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button className="text-left font-bold underline" aria-expanded={open === o.id} onClick={() => setOpen(open === o.id ? null : o.id)}>{o.id}</button>
            <span className="text-sm">{fmtDate(o.date)} · {c?.name || 'Unknown'} · <b>{idr(o.total)}</b></span>
            <select aria-label={`Status for ${o.id}`} className="field !w-40 !py-1.5" value={o.status} onChange={(e) => setOrderStatus(o.id, e.target.value)}>{statuses.map((s) => <option key={s}>{s}</option>)}</select>
          </div>
          {open === o.id && <div className="mt-4 rounded-2xl bg-white p-4 ring-1 ring-plum/10"><OrderLines order={o} /><p className="mt-3 text-sm"><b>Customer:</b> {c?.name} ({c?.email})<br /><b>Ship to:</b> {o.recipient.name}, {o.recipient.phone}, {o.recipient.address}, {o.recipient.city}, {o.recipient.province} {o.recipient.postal}{o.recipient.notes && <><br /><b>Notes:</b> {o.recipient.notes}</>}</p></div>}
        </li>)
    })}</ul>
  )
}

function Customers({ db }) {
  const [open, setOpen] = useState(null)
  const list = db.users.filter((u) => u.role === 'customer')
  return (
    <ul className="divide-y divide-plum/15">{list.map((u) => {
      const os = db.orders.filter((o) => o.userId === u.id)
      return (
        <li key={u.id} className="py-3">
          <button className="flex w-full flex-wrap justify-between gap-2 text-left" aria-expanded={open === u.id} onClick={() => setOpen(open === u.id ? null : u.id)}><b>{u.name}</b><span className="text-sm">{u.email} · {os.length} orders · {idr(os.filter((o) => o.status !== 'Cancelled').reduce((n, o) => n + o.total, 0))}</span></button>
          {open === u.id && <div className="mt-3 text-sm"><p>Phone: {u.phone || '—'} · Joined {fmtDate(u.createdAt)}</p>{os.length ? <ul className="mt-2 list-disc pl-5">{os.map((o) => <li key={o.id}>{o.id} · {o.status} · {idr(o.total)}</li>)}</ul> : <p className="mt-2">No orders.</p>}</div>}
        </li>)
    })}</ul>
  )
}

export default function Admin() {
  const db = useDB(), { logout } = useAuth()
  const [tab, setTab] = useState('Overview')
  return (
    <Page>
      <section className="mx-auto max-w-6xl px-5 py-12 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-3"><div><p className="eyebrow mb-2">Admin</p><h1 className="text-4xl font-bold">Dashboard</h1></div>
          <div className="flex gap-2"><Link to="/" className="btn btn-line !py-2">View store</Link><button className="btn btn-line !py-2" onClick={() => { if (window.confirm('Reset ALL demo data (products, orders, users, carts)?')) resetDemo() }}>Reset demo data</button><button className="btn btn-solid !py-2" onClick={logout}>Log out</button></div></div>
        <div role="tablist" className="no-scrollbar mt-8 flex gap-2 overflow-x-auto border-b-2 border-plum/10 pb-3">{tabs.map((t) => <button key={t} role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className={`shrink-0 rounded-full px-5 py-2 text-sm font-bold ${tab === t ? 'bg-plum text-cream' : 'hover:bg-lavender/30'}`}>{t}</button>)}</div>
        <div className="mt-8">{tab === 'Overview' ? <Overview db={db} /> : tab === 'Products' ? <Products db={db} /> : tab === 'Orders' ? <Orders db={db} /> : <Customers db={db} />}</div>
      </section>
    </Page>
  )
}
