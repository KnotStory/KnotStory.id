import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import Page from '../components/Page'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { placeOrder } from '../lib/db'
import { idr } from '../lib/format'

export default function Checkout() {
  const { user } = useAuth(), { items, clear, total } = useCart(), nav = useNavigate()
  const [f, setF] = useState({ name: user.name || '', phone: user.phone || '', address: '', city: '', province: '', postal: '', notes: '' }), [err, setErr] = useState('')
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const inp = (k, label, wide, extra = {}) => <div className={wide ? 'sm:col-span-2' : ''}><label className="label" htmlFor={k}>{label}</label><input id={k} className="field" value={f[k]} onChange={set(k)} {...extra} /></div>
  const submit = (e) => {
    e.preventDefault()
    const miss = ['name', 'phone', 'address', 'city', 'province', 'postal'].find((k) => !f[k].trim())
    if (miss) return setErr('Please complete all required fields.')
    if (!/^[0-9+\s-]{8,}$/.test(f.phone)) return setErr('Enter a valid phone number.')
    const r = placeOrder(user.id, items, f) // re-validates stock and recomputes prices
    if (r.error) return setErr(r.error)
    clear(); nav(`/orders/${r.order.id}?placed=1`, { replace: true })
  }
  if (!items.length) return <Page><p className="py-24 text-center">Your cart is empty. <Link to="/shop" className="underline">Browse the shop</Link></p></Page>
  return (
    <Page>
      <section className="mx-auto grid max-w-5xl gap-10 px-5 py-14 sm:px-6 lg:grid-cols-[1.2fr_1fr]">
        <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2" noValidate>
          <h1 className="text-4xl font-bold sm:col-span-2">Checkout</h1>
          {inp('name', 'Recipient name', false, { autoComplete: 'name' })}{inp('phone', 'Phone', false, { type: 'tel', autoComplete: 'tel' })}
          {inp('address', 'Street address', true, { autoComplete: 'street-address' })}{inp('city', 'City')}{inp('province', 'Province')}{inp('postal', 'Postal code')}{inp('notes', 'Order notes (optional)', true)}
          <fieldset className="rounded-2xl border-2 border-plum/20 p-4 sm:col-span-2"><legend className="px-2 text-xs font-bold uppercase tracking-wider">Payment</legend>
            <p className="text-sm"><b>Simulated payment (demo).</b> No money is charged and no payment is processed. The order is saved locally as <b>Pending</b>.</p></fieldset>
          {err && <p role="alert" className="rounded-xl bg-blush/60 p-3 text-sm sm:col-span-2">{err}</p>}
          <button className="btn btn-solid sm:col-span-2">Place demo order · {idr(total)}</button>
        </form>
        <aside className="h-fit rounded-3xl bg-butter/50 p-6"><h2 className="text-2xl font-bold">Order summary</h2>
          <ul className="mt-4 space-y-2 text-sm">{items.map((i) => <li key={i.key} className="flex justify-between gap-3"><span>{i.qty} × {i.name}</span><span>{idr(i.qty * i.unitPrice)}</span></li>)}</ul>
          <p className="mt-4 flex justify-between border-t border-plum/30 pt-3 font-bold"><span>Total</span><span>{idr(total)}</span></p></aside>
      </section>
    </Page>
  )
}
