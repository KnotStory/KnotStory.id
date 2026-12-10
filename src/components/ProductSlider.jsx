import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import ShopCard from './ShopCard'
import { useDB } from '../lib/db'

// Real catalogue items (best sellers first), so stock, wishlist and cart all work from the homepage.
export default function ProductSlider() {
  const db = useDB()
  const list = [...db.products].sort((a, b) => b.sold - a.sold).slice(0, 8)
  const track = useRef(null)
  const [edge, setEdge] = useState({ start: true, end: false })
  const update = useCallback(() => {
    const el = track.current
    if (el) setEdge({ start: el.scrollLeft <= 4, end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4 })
  }, [])
  useEffect(() => { update(); window.addEventListener('resize', update); return () => window.removeEventListener('resize', update) }, [update])
  const scroll = (dir) => { const el = track.current; el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }) }
  const btn = 'grid h-11 w-11 place-items-center rounded-full border-2 border-plum transition hover:bg-plum hover:text-cream disabled:cursor-not-allowed disabled:opacity-30'
  return (
    <section aria-roledescription="carousel" aria-label="Best sellers">
      <div className="mb-6 flex justify-end gap-2">
        <button className={btn} aria-label="Previous products" disabled={edge.start} onClick={() => scroll(-1)}><ArrowLeft size={18} /></button>
        <button className={btn} aria-label="Next products" disabled={edge.end} onClick={() => scroll(1)}><ArrowRight size={18} /></button>
      </div>
      <div ref={track} onScroll={update} tabIndex={0} role="group" aria-label="Product list, scroll horizontally" className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 sm:-mx-6 sm:px-6">
        {list.map((p) => <div key={p.id} className="w-[72%] shrink-0 snap-start sm:w-[44%] lg:w-[28%]"><ShopCard product={p} /></div>)}
      </div>
    </section>
  )
}
