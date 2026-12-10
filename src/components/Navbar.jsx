import { useEffect, useRef, useState } from 'react'
import { NavLink, Link, useLocation, useNavigate } from 'react-router-dom'
import { Search, Heart, ShoppingBag, User, Menu, X } from 'lucide-react'
import Logo from './Logo'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'

const links = [
  { to: '/', label: 'Home', end: true }, { to: '/shop', label: 'Shop' },
  { to: '/custom-studio', label: 'Custom Studio' }, { to: '/about', label: 'About' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [searching, setSearching] = useState(false)
  const [q, setQ] = useState('')
  const menuBtn = useRef(null)
  const searchBtn = useRef(null)
  const { user } = useAuth(), { count } = useCart()
  const account = user ? (user.role === 'admin' ? '/admin' : '/account') : '/login'
  const { pathname } = useLocation()
  const navigate = useNavigate()

  // Close overlays on navigation.
  useEffect(() => { setOpen(false); setSearching(false) }, [pathname])

  // Lock page scroll while the mobile menu is open; always restore on cleanup.
  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = prev }
  }, [open])

  // Esc closes whichever overlay is open and returns focus to its trigger.
  useEffect(() => {
    if (!open && !searching) return
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      if (open) { setOpen(false); menuBtn.current?.focus() }
      else { setSearching(false); searchBtn.current?.focus() }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, searching])

  // If the viewport grows past the mobile breakpoint, drop the mobile menu (avoids a stuck scroll lock).
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)')
    const onChange = (e) => e.matches && setOpen(false)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  const linkCls = ({ isActive }) =>
    `text-sm font-bold transition ${isActive ? 'text-plum underline decoration-lavender decoration-4 underline-offset-8' : 'text-plum/70 hover:text-plum'}`
  const iconBtn = 'grid h-10 w-10 place-items-center rounded-full transition hover:bg-lavender/30'

  const submit = (e) => {
    e.preventDefault()
    const term = q.trim()
    navigate(`/shop${term ? `?q=${encodeURIComponent(term)}` : ''}`)
    setSearching(false)
  }

  // NOTE: no backdrop-filter on <header>: it would become the containing block for the
  // `fixed` mobile menu below and break its full-screen positioning.
  return (
    <header className="sticky top-0 z-40 border-b border-plum/10 bg-cream">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6">
        <Logo />
        <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
          {links.map((l) => <NavLink key={l.to} {...l} className={linkCls}>{l.label}</NavLink>)}
        </nav>
        <div className="flex items-center">
          <button ref={searchBtn} className={iconBtn} aria-label="Search" aria-expanded={searching} aria-controls="site-search"
            onClick={() => { setSearching((s) => !s); setOpen(false) }}><Search size={20} /></button>
          <Link to="/wishlist" className={iconBtn} aria-label="Wishlist"><Heart size={20} /></Link>
          <Link to="/cart" className={`${iconBtn} relative`} aria-label={`Shopping cart, ${count} items`}><ShoppingBag size={20} />{count > 0 && <span className="absolute -right-0.5 -top-0.5 grid h-5 min-w-5 place-items-center rounded-full bg-plum px-1 text-[11px] font-bold text-cream">{count}</span>}</Link>
          <Link to={account} className={`${iconBtn} hidden sm:grid`} aria-label={user ? 'Account' : 'Log in'}><User size={20} /></Link>
          <button ref={menuBtn} className={`${iconBtn} md:hidden`} aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open} aria-controls="mobile-menu" onClick={() => { setOpen((o) => !o); setSearching(false) }}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {searching && (
        <form id="site-search" onSubmit={submit} role="search" className="border-t border-plum/10 bg-cream px-4 py-3 sm:px-6">
          <div className="mx-auto flex max-w-2xl gap-2">
            <input autoFocus value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search keychains, charms…"
              aria-label="Search products" className="w-full rounded-full border-2 border-plum/20 bg-white px-5 py-2.5 text-sm focus:border-lavender focus:outline-none" />
            <button type="submit" className="btn btn-solid">Search</button>
          </div>
        </form>
      )}

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="fixed inset-x-0 bottom-0 top-16 z-30 flex flex-col gap-1 overflow-y-auto bg-cream px-6 py-8 md:hidden">
          {links.map((l) => (
            <NavLink key={l.to} {...l} className={({ isActive }) => `border-b border-plum/10 py-4 font-display text-3xl font-bold ${isActive ? 'text-lavender' : ''}`}>{l.label}</NavLink>
          ))}
          {user ? <Link to={account} className="btn btn-solid mt-8">{user.role === 'admin' ? 'Admin dashboard' : 'My account'}</Link> : <>
            <Link to="/login" className="btn btn-solid mt-8">Log in</Link>
            <Link to="/register" className="btn btn-line mt-3">Create account</Link></>}
        </nav>
      )}
    </header>
  )
}
