import { Link } from 'react-router-dom'
import { Trash2 } from 'lucide-react'
import Page from '../components/Page'
import ProductImage from '../components/ProductImage'
import { DesignPreview } from '../lib/studio'
import { useCart } from '../context/CartContext'
import { idr } from '../lib/format'

export default function Cart() {
  const { items, setQty, remove, subtotal, total } = useCart()
  return (
    <Page>
      <section className="mx-auto max-w-4xl px-5 py-14 sm:px-6">
        <h1 className="text-4xl font-bold sm:text-5xl">Your cart</h1>
        {!items.length ? <p className="mt-8 text-lg">Your cart is empty. <Link to="/shop" className="underline">Browse the shop</Link> or <Link to="/custom-studio" className="underline">design your own</Link>.</p> : (
          <>
            <ul className="mt-8 divide-y divide-plum/15">
              {items.map((i) => (
                <li key={i.key} className="flex gap-4 py-5">
                  <div className="w-20 shrink-0 overflow-hidden rounded-xl">{i.type === 'custom' ? <DesignPreview items={i.design.items} className="h-24 w-20" /> : i.product ? <ProductImage product={i.product} className="h-24 w-20" sizes="80px" /> : null}</div>
                  <div className="min-w-0 flex-1">
                    <p className="font-display text-lg font-bold">{i.name}</p>
                    {i.type === 'custom' && <p className="text-xs text-plum/70">{i.design.items.length} components: {[...new Set(i.design.items.map((d) => d.itemId))].slice(0, 4).join(', ')}{i.design.items.length > 4 ? '…' : ''}</p>}
                    {i.missing ? <p className="text-sm text-plum">This product is no longer available; remove it.</p> : <p className="text-sm text-plum/70">{idr(i.unitPrice)} each{i.type === 'product' ? ` · ${i.stock} in stock` : ''}</p>}
                    <div className="mt-2 flex items-center gap-2">
                      <button className="h-8 w-8 rounded-full border-2 border-plum" aria-label={`Decrease ${i.name}`} onClick={() => setQty(i.key, i.qty - 1)} disabled={i.qty <= 1}>−</button>
                      <span className="w-6 text-center font-bold" aria-live="polite">{i.qty}</span>
                      <button className="h-8 w-8 rounded-full border-2 border-plum" aria-label={`Increase ${i.name}`} onClick={() => setQty(i.key, i.qty + 1)} disabled={i.qty >= i.stock}>+</button>
                      <button className="ml-3 text-sm underline" onClick={() => remove(i.key)}><Trash2 size={14} className="mr-1 inline" />Remove</button>
                    </div>
                  </div>
                  <p className="font-bold">{idr(i.unitPrice * i.qty)}</p>
                </li>
              ))}
            </ul>
            <dl className="mt-6 space-y-1 border-t-2 border-plum pt-4">
              <div className="flex justify-between"><dt>Subtotal</dt><dd>{idr(subtotal)}</dd></div>
              <div className="flex justify-between text-xl font-bold"><dt>Total</dt><dd>{idr(total)}</dd></div>
            </dl>
            <Link to="/checkout" className="btn btn-solid mt-6 w-full sm:w-auto">Checkout</Link>
          </>
        )}
      </section>
    </Page>
  )
}
