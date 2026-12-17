import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { useGSAP } from '@gsap/react'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP)
gsap.defaults({ ease: 'power3.out', duration: 1 })

export const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

let lenis: Lenis | null = null

export function scrollTop() {
  if (lenis) lenis.scrollTo(0, { immediate: true, force: true })
  else window.scrollTo(0, 0)
}

export function useLenis() {
  useEffect(() => {
    if (reducedMotion()) return
    const l = new Lenis({ lerp: 0.11, anchors: true })
    lenis = l
    l.on('scroll', ScrollTrigger.update)
    const tick = (t: number) => l.raf(t * 1000)
    gsap.ticker.add(tick)
    gsap.ticker.lagSmoothing(0)
    return () => { gsap.ticker.remove(tick); l.destroy(); lenis = null }
  }, [])
}

/** Holds the page still while a drawer or dialog is open. */
export function useScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return
    // Measure first: stopping Lenis clips the page and removes the scrollbar.
    const gap = window.innerWidth - document.documentElement.clientWidth
    lenis?.stop()
    document.body.style.overflow = 'hidden'
    document.body.style.paddingRight = `${gap}px`
    return () => { document.body.style.overflow = ''; document.body.style.paddingRight = ''; lenis?.start() }
  }, [locked])
}

/**
 * Declarative page motion. Mark elements up and the page wrapper wires them:
 *   data-lines     headline rises line by line
 *   data-rise      block fades up
 *   data-unveil    image frame opens while the picture settles from 1.12 to 1
 *   data-drift     picture drifts inside its frame on scroll
 */
export function usePageMotion<T extends HTMLElement>() {
  const scope = useRef<T>(null)
  useGSAP(() => {
    const root = scope.current
    if (!root || reducedMotion()) return
    const all = (s: string) => gsap.utils.toArray<HTMLElement>(s, root)
    const once = (trigger: Element, start = 'top 86%') => ({ trigger, start, once: true })

    all('[data-lines]').forEach((el) => {
      SplitText.create(el, {
        type: 'lines', mask: 'lines', linesClass: 'line', autoSplit: true,
        onSplit: (self) => gsap.from(self.lines, {
          yPercent: 112, duration: 1.15, stagger: 0.1, ease: 'power4.out',
          delay: Number(el.dataset.delay ?? 0), scrollTrigger: once(el, 'top 92%'),
        }),
      })
    })
    all('[data-rise]').forEach((el) =>
      gsap.from(el, { y: 26, autoAlpha: 0, delay: Number(el.dataset.delay ?? 0), clearProps: 'all', scrollTrigger: once(el, 'top 92%') }))
    all('[data-unveil]').forEach((el) => {
      const pic = el.querySelector('img')
      const tl = gsap.timeline({ scrollTrigger: once(el) })
      tl.from(el, { clipPath: 'inset(12% 0% 12% 0%)', autoAlpha: 0, duration: 1.3, clearProps: 'all' })
      if (pic && !el.querySelector('[data-drift]')) tl.from(pic, { scale: 1.12, duration: 1.6, clearProps: 'transform' }, 0)
    })
    all('[data-drift]').forEach((el) =>
      gsap.fromTo(el, { yPercent: -5 }, { yPercent: 5, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } }))
  }, { scope })
  return scope
}

export { gsap, useGSAP }
