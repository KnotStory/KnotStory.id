import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Pause, Play } from 'lucide-react'
import { gsap } from '../lib/gsap'
import { heroSlides as slides } from '../data/heroSlides'

const n = slides.length
const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches
const pad = (i) => String(i + 1).padStart(2, '0')

export default function Hero() {
  const root = useRef(null)
  const ctx = useRef(null)
  const cur = useRef(0)
  const busy = useRef(false)
  const hover = useRef(false)
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(() => !reduced())
  const q = (sel) => root.current.querySelectorAll(sel)

  // Entrance: one calm timeline for the first slide. Everything is reverted on unmount.
  useLayoutEffect(() => {
    ctx.current = gsap.context(() => {
      if (reduced()) return
      const first = q('[data-text]')[0]
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .from('[data-frame]', { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.3, ease: 'power3.inOut' }, 0)
        .from(q('[data-slide-img]')[0].firstChild, { scale: 1.15, duration: 1.8 }, 0)
        .from(first.children, { y: 30, opacity: 0, duration: 0.9, stagger: 0.1 }, 0.35)
        .from('[data-in]', { y: 18, opacity: 0, duration: 0.7, stagger: 0.08 }, 0.7)
    }, root)
    return () => ctx.current.revert()
  }, [])

  const go = useCallback((to, dir) => {
    to = (to + n) % n
    if (busy.current || to === cur.current) return
    dir = dir ?? (to > cur.current ? 1 : -1)
    const A = q('[data-slide-img]')[cur.current], B = q('[data-slide-img]')[to]
    const tA = q('[data-text]')[cur.current], tB = q('[data-text]')[to]
    cur.current = to
    setIndex(to)
    if (reduced()) {
      gsap.set([A, tA], { autoAlpha: 0 }); gsap.set([B, tB], { autoAlpha: 1 }); gsap.set(root.current, { backgroundColor: slides[to].tint })
      return
    }
    busy.current = true
    ctx.current.add(() => {
      gsap.timeline({ onComplete: () => { busy.current = false } })
        .set(A, { zIndex: 1 }, 0).set(B, { autoAlpha: 1, zIndex: 2 }, 0)
        .fromTo(B, { clipPath: dir > 0 ? 'inset(0% 0% 0% 100%)' : 'inset(0% 100% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'power3.inOut' }, 0)
        .fromTo(B.firstChild, { xPercent: dir * 10, scale: 1.12 }, { xPercent: 0, scale: 1, duration: 1.5, ease: 'power3.out' }, 0)
        .to(A.firstChild, { xPercent: -dir * 8, duration: 1.1, ease: 'power3.inOut' }, 0)
        .to(root.current, { backgroundColor: slides[to].tint, duration: 1.1, ease: 'power2.inOut' }, 0)
        .to(tA.children, { y: -18, opacity: 0, duration: 0.35, stagger: 0.04, ease: 'power2.in' }, 0)
        .set(tA, { autoAlpha: 0 }, 0.45).set(tB, { autoAlpha: 1 }, 0.45)
        .fromTo(tB.children, { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, stagger: 0.08, ease: 'power3.out' }, 0.5)
        .set(A, { autoAlpha: 0 }).set(A.firstChild, { clearProps: 'transform' })
    })
  }, [])

  // Autoplay: only while playing, not hovered/focused, tab visible. Interval is cleared on cleanup.
  useEffect(() => {
    if (!playing) return
    const id = setInterval(() => { if (!hover.current && !document.hidden) go(cur.current + 1, 1) }, 6000)
    return () => clearInterval(id)
  }, [playing, go])

  const ctl = 'grid h-11 w-11 place-items-center rounded-full border-2 border-plum transition hover:bg-plum hover:text-cream'
  return (
    <section ref={root} aria-roledescription="carousel" aria-label="Featured keychains" style={{ backgroundColor: slides[0].tint }}
      onMouseEnter={() => (hover.current = true)} onMouseLeave={() => (hover.current = false)}
      onFocus={() => (hover.current = true)} onBlur={() => (hover.current = false)}>
      <h1 className="sr-only">KnotStory — Every Knot Tells a Story</h1>
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-8 sm:px-6 lg:grid-cols-[0.85fr_1.15fr] lg:items-center lg:gap-12 lg:py-14">
        <div className="order-last lg:order-first">
          <p data-in className="eyebrow mb-5">Handmade keychains · knotstory.id</p>
          <div className="grid" aria-live={playing ? 'off' : 'polite'}>
            {slides.map((s, i) => (
              <div key={s.id} data-text role="group" aria-roledescription="slide" aria-label={`${i + 1} of ${n}`} aria-hidden={i !== index}
                className={`col-start-1 row-start-1 ${i === 0 ? '' : 'invisible opacity-0'}`}>
                <p className="eyebrow !text-plum/50">{pad(i)} — {s.category}</p>
                <h2 className="mt-3 text-5xl font-bold leading-[1.02] sm:text-6xl xl:text-7xl">{s.title}</h2>
                <p className="mt-5 max-w-md text-lg text-plum/80">{s.desc}</p>
              </div>
            ))}
          </div>
          <div data-in className="mt-8 flex flex-wrap gap-3">
            <Link to="/shop" className="btn btn-solid">Explore Collection <ArrowRight size={16} /></Link>
            <Link to="/custom-studio" className="btn btn-line">Customize Yours</Link>
          </div>
          <div data-in className="mt-10 flex items-center gap-5">
            <div className="flex gap-2" role="group" aria-label="Choose slide">
              <button className={ctl} aria-label="Previous slide" onClick={() => go(cur.current - 1, -1)}><ArrowLeft size={18} /></button>
              <button className={ctl} aria-label="Next slide" onClick={() => go(cur.current + 1, 1)}><ArrowRight size={18} /></button>
              <button className={ctl} aria-label={playing ? 'Pause slideshow' : 'Play slideshow'} onClick={() => setPlaying((v) => !v)}>{playing ? <Pause size={16} /> : <Play size={16} />}</button>
            </div>
            <div className="flex flex-1 items-center gap-2 sm:max-w-[10rem]">
              {slides.map((s, i) => (
                <button key={s.id} aria-label={`Show ${s.title}`} aria-current={i === index} onClick={() => go(i)}
                  className={`h-1.5 flex-1 rounded-full transition-colors ${i === index ? 'bg-plum' : 'bg-plum/20 hover:bg-plum/40'}`} />
              ))}
            </div>
            <span className="eyebrow tabular-nums">{pad(index)} / {pad(n - 1)}</span>
          </div>
        </div>

        <div data-frame className="relative h-[56vh] min-h-[320px] max-h-[640px] overflow-hidden rounded-[6rem_1.5rem_1.5rem_1.5rem] lg:h-[min(78vh,720px)]">
          {slides.map((s, i) => (
            <div key={s.id} data-slide-img aria-hidden={i !== index} className={`absolute inset-0 ${i === 0 ? '' : 'invisible opacity-0'}`}>
              <div className="h-full w-full">
                <img src={s.img} srcSet={`${s.img720} 720w, ${s.img} 1278w`} sizes="(min-width: 1024px) 52vw, 100vw" width={s.w} height={s.h} alt={s.alt}
                  loading={i === 0 ? 'eager' : 'lazy'} fetchpriority={i === 0 ? 'high' : undefined} decoding="async"
                  className="h-full w-full object-cover" style={{ objectPosition: '70% 50%' }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
