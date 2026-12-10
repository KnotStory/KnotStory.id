import { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import Page from '../components/Page'
import ShopCard from '../components/ShopCard'
import { categories, useDB } from '../lib/db'

export default function Shop() {
  const db = useDB()
  const [params, setParams] = useSearchParams()
  const q = params.get('q') || '', cat = params.get('cat') || '', sort = params.get('sort') || 'new', avail = params.get('avail') === '1'
  const set = (k, v) => { const n = new URLSearchParams(params); v ? n.set(k, v) : n.delete(k); setParams(n, { replace: true }) }
  const list = useMemo(() => {
    const t = q.trim().toLowerCase()
    const by = { new: (a, b) => b.createdAt.localeCompare(a.createdAt), best: (a, b) => b.sold - a.sold, low: (a, b) => a.price - b.price, high: (a, b) => b.price - a.price, name: (a, b) => a.name.localeCompare(b.name) }
    return db.products.filter((p) => (!cat || p.category === cat) && (!avail || p.stock > 0) && (!t || `${p.name} ${p.description}`.toLowerCase().includes(t))).sort(by[sort] || by.new)
  }, [db.products, q, cat, sort, avail])
  return (
    <Page>
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-6">
        <p className="eyebrow mb-3">Shop</p>
        <h1 className="text-4xl font-bold sm:text-6xl">All keychains</h1>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <input className="field" type="search" placeholder="Search…" aria-label="Search products" value={q} onChange={(e) => set('q', e.target.value)} />
          <select className="field" aria-label="Category" value={cat} onChange={(e) => set('cat', e.target.value)}><option value="">All categories</option>{categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select>
          <select className="field" aria-label="Sort" value={sort} onChange={(e) => set('sort', e.target.value)}><option value="new">Newest</option><option value="best">Best sellers</option><option value="low">Price: low to high</option><option value="high">Price: high to low</option><option value="name">Name</option></select>
          <label className="flex items-center gap-2 text-sm font-bold"><input type="checkbox" checked={avail} onChange={(e) => set('avail', e.target.checked ? '1' : '')} /> In stock only</label>
        </div>
        {!list.length && <p className="mt-10 text-lg">No products match your filters.</p>}
        <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-3 xl:grid-cols-4">{list.map((p) => <ShopCard key={p.id} product={p} />)}</div>
      </section>
    </Page>
  )
}
