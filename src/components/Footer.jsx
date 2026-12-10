import { Link } from 'react-router-dom'
import Logo from './Logo'
import { resetDemo } from '../lib/db'
export default function Footer() {
  const col = 'text-sm text-cream/75 transition hover:text-butter'
  return (
    <footer className="mt-24 bg-plum text-cream">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-6 md:grid-cols-4">
        <div className="md:col-span-2">
          <Logo light />
          <p className="mt-4 max-w-sm font-display text-xl italic text-butter">Every Knot Tells a Story.</p>
          <p className="mt-3 max-w-sm text-sm text-cream/70">Colorful handmade & customizable keychains, tied one knot at a time.</p>
        </div>
        <div className="flex flex-col gap-2">
          <p className="mb-1 text-xs font-bold uppercase tracking-widest text-cream/50">Explore</p>
          <Link className={col} to="/shop">Shop</Link><Link className={col} to="/custom-studio">Custom Studio</Link><Link className={col} to="/about">About</Link>
        </div>
        <div className="flex flex-col gap-2">
          <p className="mb-1 text-xs font-bold uppercase tracking-widest text-cream/50">Account</p>
          <Link className={col} to="/login">Log in</Link><Link className={col} to="/register">Register</Link>
          <button className={`${col} text-left`} onClick={() => { if (window.confirm('Reset all demo data on this browser?')) resetDemo() }}>Reset demo data</button>
        </div>
      </div>
      <p className="border-t border-cream/15 py-5 text-center text-xs text-cream/50">© {new Date().getFullYear()} KnotStory · knotstory.id</p>
    </footer>
  )
}
