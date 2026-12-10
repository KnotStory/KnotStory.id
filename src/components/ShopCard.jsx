import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import ProductImage from './ProductImage'
import { idr } from '../lib/format'
import { toggleWish, useDB, wishKey } from '../lib/db'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { useUI } from '../context/UIContext'

export const stockText = (n) => (n < 1 ? 'Sold out' : n <= 5 ? `Only ${n} left` : 'In stock')

export function WishButton({ product, className = '' }) {
  const db = useDB(), { user } = useAuth(), { notify } = useUI()
  const saved = (db.wishlists[wishKey(user?.id)] || []).includes(product.id)
  return (
    <button aria-pressed={saved} aria-label={saved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
      onClick={() => { toggleWish(user?.id, product.id); notify(saved ? 'Removed from wishlist.' : 'Saved to wishlist.') }}
      className={`grid h-10 w-10 place-items-center rounded-full bg-cream/90 transition hover:bg-blush ${className}`}>
      <Heart size={18} fill={saved ? '#594080' : 'none'} />
    </button>
  )
}

export default function ShopCard({ product }) {
  const { addProduct } = useCart(), { notify } = useUI()
  const out = product.stock < 1
  return (
    <article className="group">
      <div className="relative overflow-hidden rounded-[2rem_2rem_0.75rem_0.75rem]">
        <Link to={`/shop/${product.slug}`} aria-label={product.name}><div className="transition duration-700 ease-out group-hover:scale-105"><ProductImage product={product} /></div></Link>
        <WishButton product={product} className="absolute right-3 top-3" />
        {out && <span className="absolute left-3 top-3 rounded-full bg-plum px-3 py-1 text-xs font-bold text-cream">Sold out</span>}
      </div>
      <h3 className="mt-4 text-xl font-bold"><Link to={`/shop/${product.slug}`}>{product.name}</Link></h3>
      <p className="mt-1 flex items-center justify-between text-sm"><span className="font-bold">{idr(product.price)}</span><span className="text-plum/60">{stockText(product.stock)}</span></p>
      {product.description && <p className="mt-2 line-clamp-2 text-sm text-plum/70">{product.description}</p>}
      <button className="btn btn-line mt-3 w-full !py-2" disabled={out} onClick={() => { addProduct(product); notify('Added to cart.') }}>{out ? 'Unavailable' : 'Add to cart'}</button>
      <Link to={`/shop/${product.slug}`} className="link-arrow mt-3 text-xs">View details</Link>
    </article>
  )
}
