import { Link, useParams, useSearchParams } from 'react-router-dom'
import Page from '../components/Page'
import ProductImage from '../components/ProductImage'
import { DesignPreview } from '../lib/studio'
import { useDB } from '../lib/db'
import { useAuth } from '../context/AuthContext'
import { fmtDate, idr } from '../lib/format'

export function OrderLines({ order }) {
  const db = useDB()
  return (
    <ul className="divide-y divide-plum/15">
      {order.items.map((i, n) => (
        <li key={n} className="flex items-center gap-4 py-3">
          {i.design && <DesignPreview items={i.design.items} className="h-20 w-16 shrink-0" />}
          {i.productId && db.products.find((x) => x.id === i.productId) && <span className="h-20 w-16 shrink-0 overflow-hidden rounded-xl"><ProductImage product={db.products.find((x) => x.id === i.productId)} className="h-20 w-16" sizes="64px" /></span>}
          <span className="min-w-0 flex-1">{i.qty} × {i.name}{i.design && <span className="block text-xs text-plum/70">{i.design.items.length} components</span>}</span>
          <span>{idr(i.qty * i.unitPrice)}</span>
        </li>
      ))}
    </ul>
  )
}
export default function OrderDetail() {
  const { id } = useParams(), [q] = useSearchParams(), db = useDB(), { user } = useAuth()
  const o = db.orders.find((x) => x.id === id && x.userId === user.id) // customers only see their own orders
  if (!o) return <Page><p className="py-24 text-center">Order not found. <Link to="/account" className="underline">My account</Link></p></Page>
  return (
    <Page>
      <section className="mx-auto max-w-3xl px-5 py-14 sm:px-6">
        {q.get('placed') && <p role="status" className="mb-6 rounded-2xl bg-butter p-4 font-bold">Thank you! Your demo order was recorded. No real payment was processed.</p>}
        <p className="eyebrow mb-3">Order {o.id} · {fmtDate(o.date)}</p>
        <h1 className="text-4xl font-bold">{o.status}</h1>
        <div className="mt-8"><OrderLines order={o} /></div>
        <p className="mt-4 flex justify-between border-t-2 border-plum pt-3 text-xl font-bold"><span>Total</span><span>{idr(o.total)}</span></p>
        <p className="mt-8 text-sm text-plum/80"><b>Ship to:</b> {o.recipient.name}, {o.recipient.phone}<br />{o.recipient.address}, {o.recipient.city}, {o.recipient.province} {o.recipient.postal}{o.recipient.notes && <><br /><b>Notes:</b> {o.recipient.notes}</>}</p>
        <p className="mt-2 text-xs text-plum/60">{o.payment}</p>
      </section>
    </Page>
  )
}
