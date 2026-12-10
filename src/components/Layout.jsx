import { useEffect, useRef } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import { ScrollTrigger } from '../lib/gsap'

const titles = {
  '/': 'KnotStory — Every Knot Tells a Story', '/shop': 'Shop — KnotStory',
  '/custom-studio': 'Custom Studio — KnotStory', '/about': 'About — KnotStory',
  '/login': 'Log in — KnotStory', '/register': 'Register — KnotStory',
}

export default function Layout() {
  const { pathname } = useLocation()
  const main = useRef(null)
  const prevPath = useRef(pathname)

  useEffect(() => {
    document.title = titles[pathname] || 'Page not found — KnotStory'
    window.scrollTo(0, 0)
    // Move focus to <main> on client-side navigation (not on first load) for keyboard/screen-reader users.
    if (prevPath.current !== pathname) {
      prevPath.current = pathname
      main.current?.focus({ preventScroll: true })
    }
    const t = setTimeout(() => ScrollTrigger.refresh(), 100)
    return () => clearTimeout(t)
  }, [pathname])

  // Web fonts change layout height; recalculate scroll positions once they are ready.
  useEffect(() => { document.fonts?.ready.then(() => ScrollTrigger.refresh()) }, [])

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-full focus:bg-butter focus:px-4 focus:py-2">Skip to content</a>
      <Navbar />
      <main id="main" ref={main} tabIndex={-1} className="outline-none"><Outlet key={pathname} /></main>
      <Footer />
    </>
  )
}
