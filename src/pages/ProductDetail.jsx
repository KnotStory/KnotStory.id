import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Page from '../components/Page'
import ProductImage from '../components/ProductImage'
import ShopCard, { WishButton, stockText } from '../components/ShopCard'
import { useDB } from '../lib/db'
import { idr } from '../lib/format'
import { useCart } from '../context/CartContext'
import { useUI } from '../context/UIContext'

export default function ProductDetail() {
  const { slug } = useParams(), db = useDB()
  const { addProduct } = useCart(), { notify } = useUI()
  const [qty, setQty] = useState(1)
  const p = db.products.find((x) => x.slug === slug)
  if (!p) return <Page><p className="py-24 text-center">Product not found. <Link className="underline" to="/shop">Back to shop</Link></p></Page>
  const out = p.stock < 1, related = db.products.filter((x) => x.category === p.category && x.id !== p.id).slice(0, 4)
  return (
    <Page>
      <section className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-6 md:grid-cols-2">
        <div className="overflow-hidden rounded-[6rem_1.5rem_1.5rem_1.5rem]"><ProductImage product={p} className="aspect-[4/5] w-full" sizes="(min-width: 768px) 50vw, 100vw" /></div>
        <div className="md:pt-8">
          <Link to="/shop" className="eyebrow underline">← Shop</Link>
          <h1 className="mt-3 text-4xl font-bold sm:text-5xl">{p.name}</h1>
          <p className="mt-4 text-2xl font-bold">{idr(p.price)}</p>
          <p className="mt-2 text-sm font-bold">{stockText(p.stock)}</p>
          <p className="mt-6 max-w-md text-lg text-plum/80">{p.description}</p>
          <div className="mt-8 flex items-center gap-3">
            <input type="number" min={1} max={Math.max(1, p.stock)} value={qty} aria-label="Quantity" className="field !w-20" disabled={out} onChange={(e) => setQty(Math.max(1, Math.min(Number(e.target.value) || 1, p.stock)))} />
            <button className="btn btn-solid flex-1" disabled={out} onClick={() => { addProduct(p, qty); notify('Added to cart.') }}>{out ? 'Sold out' : 'Add to cart'}</button>
            <WishButton product={p} className="border-2 border-plum" />
          </div>
        </div>
      </section>
      {!!related.length && <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-6"><h2 className="mb-8 text-3xl font-bold">Related</h2><div className="grid grid-cols-2 gap-5 lg:grid-cols-4">{related.map((r) => <ShopCard key={r.id} product={r} />)}</div></section>}
    </Page>
  )
}
