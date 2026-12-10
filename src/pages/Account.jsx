import { useState } from 'react'
import { Link } from 'react-router-dom'
import Page from '../components/Page'
import { useAuth } from '../context/AuthContext'
import { updateProfile, useDB } from '../lib/db'
import { fmtDate, idr } from '../lib/format'

export default function Account() {
  const { user, logout } = useAuth(), db = useDB()
  const [p, setP] = useState({ name: user.name, phone: user.phone }), [msg, setMsg] = useState('')
  const orders = db.orders.filter((o) => o.userId === user.id), designs = db.designs.filter((d) => d.userId === user.id)
  return (
    <Page>
      <section className="mx-auto max-w-3xl px-5 py-14 sm:px-6">
        <p className="eyebrow mb-3">Account</p>
        <h1 className="text-4xl font-bold">Hello, {user.name}</h1>
        <p className="mt-1 text-plum/70">{user.email}</p>
        <div className="mt-6 flex flex-wrap gap-3"><Link to="/wishlist" className="btn btn-line">Wishlist</Link><Link to="/custom-studio" className="btn btn-line">Custom Studio</Link><button className="btn btn-line" onClick={logout}>Log out</button></div>
        <form onSubmit={(e) => { e.preventDefault(); if (!p.name.trim()) return setMsg('Name is required.'); updateProfile(user.id, { name: p.name.trim(), phone: p.phone.trim() }); setMsg('Profile saved.') }} className="mt-10 grid gap-4 sm:grid-cols-2">
          <h2 className="text-2xl font-bold sm:col-span-2">Profile</h2>
          <div><label className="label" htmlFor="fn">Name</label><input id="fn" className="field" value={p.name} onChange={(e) => setP({ ...p, name: e.target.value })} /></div>
          <div><label className="label" htmlFor="ph">Phone</label><input id="ph" className="field" value={p.phone} onChange={(e) => setP({ ...p, phone: e.target.value })} /></div>
          <div className="sm:col-span-2"><button className="btn btn-solid">Save profile</button> {msg && <span role="status" className="ml-3 text-sm">{msg}</span>}</div>
        </form>
        <h2 className="mt-12 text-2xl font-bold">Order history</h2>
        {!orders.length ? <p className="mt-3">No orders yet.</p> : <ul className="mt-4 divide-y divide-plum/15">{orders.map((o) => (
          <li key={o.id}><Link to={`/orders/${o.id}`} className="flex flex-wrap items-center justify-between gap-3 py-4 hover:text-lavender"><span><b>{o.id}</b> · {fmtDate(o.date)}</span><span className="rounded-full bg-butter px-3 py-1 text-xs font-bold">{o.status}</span><span className="font-bold">{idr(o.total)}</span></Link></li>))}</ul>}
        <h2 className="mt-12 text-2xl font-bold">Saved designs</h2>
        <p className="mt-3 text-sm">{designs.length ? designs.map((d) => `${d.name} (${idr(d.total)})`).join(' · ') : 'No saved designs yet.'}</p>
      </section>
    </Page>
  )
}
