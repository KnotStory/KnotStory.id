import { useLayoutEffect } from 'react'
import { gsap } from '../lib/gsap'

// Runs `setup` inside a scoped gsap.context ONLY when reduced motion is not requested.
// gsap.context().revert() kills every tween and ScrollTrigger created inside, on unmount
// (and between StrictMode's dev double-mount). With reduced motion nothing runs and content stays visible.
export function useGsap(scope, setup) {
  useLayoutEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ctx = gsap.context(setup, scope)
      return () => ctx.revert()
    })
    return () => mm.revert()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
}

// Shared page animation: soft entrance, [data-reveal] reveals, [data-clip] image reveals, [data-parallax], [data-stagger].
// All queries are scoped to `root` so nothing outside the page is touched.
export function pageMotion(root) {
  gsap.from(root, { opacity: 0, y: 12, duration: 0.5, ease: 'power2.out', clearProps: 'opacity,transform' })
  gsap.utils.toArray('[data-reveal]', root).forEach((el) => {
    gsap.from(el, {
      y: 40, opacity: 0, duration: 0.9, ease: 'power3.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    })
  })
  // Subtle image parallax: the inner layer drifts inside its overflow-hidden frame.
  gsap.utils.toArray('[data-parallax]', root).forEach((el) => {
    gsap.fromTo(el, { yPercent: -7, scale: 1.14 }, {
      yPercent: 7, scale: 1.14, ease: 'none',
      scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
    })
  })
  // Image reveal: frame opens from the bottom edge as it enters the viewport.
  gsap.utils.toArray('[data-clip]', root).forEach((el) => {
    gsap.fromTo(el, { clipPath: 'inset(0% 0% 100% 0%)' }, {
      clipPath: 'inset(0% 0% 0% 0%)', duration: 1.2, ease: 'power3.inOut', clearProps: 'clipPath',
      scrollTrigger: { trigger: el, start: 'top 85%', once: true },
    })
  })
  // Staggered group reveal: children of [data-stagger] rise in sequence.
  gsap.utils.toArray('[data-stagger]', root).forEach((group) => {
    gsap.from(group.children, {
      y: 32, opacity: 0, duration: 0.8, stagger: 0.12, ease: 'power3.out',
      scrollTrigger: { trigger: group, start: 'top 85%', once: true },
    })
  })
}
