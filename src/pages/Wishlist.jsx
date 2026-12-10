import { Link } from 'react-router-dom'
import Page from '../components/Page'
import ShopCard from '../components/ShopCard'
import { useDB, wishKey } from '../lib/db'
import { useAuth } from '../context/AuthContext'

export default function Wishlist() {
  const db = useDB(), { user } = useAuth()
  const ids = db.wishlists[wishKey(user?.id)] || []
  const list = db.products.filter((p) => ids.includes(p.id))
  return (
    <Page>
      <section className="mx-auto max-w-7xl px-5 py-14 sm:px-6">
        <h1 className="text-4xl font-bold sm:text-5xl">Wishlist</h1>
        {!user && <p className="mt-3 text-sm text-plum/70">You are browsing as a guest; <Link to="/login" className="underline">log in</Link> to keep a separate wishlist.</p>}
        {!list.length && <p className="mt-6 text-lg">Nothing saved yet. <Link to="/shop" className="underline">Browse the shop</Link></p>}
        <div className="mt-10 grid grid-cols-2 gap-x-5 gap-y-10 lg:grid-cols-4">{list.map((p) => <ShopCard key={p.id} product={p} />)}</div>
      </section>
    </Page>
  )
}
