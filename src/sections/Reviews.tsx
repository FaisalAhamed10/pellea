import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { reviews } from '../data/content'
import { bySlug } from '../data/products'
import { Img } from '../components/ui'
import { gsap, reducedMotion, useGSAP } from '../lib/motion'

export function Reviews() {
  const [i, setI] = useState(0)
  const ref = useRef<HTMLDivElement>(null)
  const first = useRef(true)
  const r = reviews[i], p = bySlug(r.slug)!
  useGSAP(() => {
    if (first.current) { first.current = false; return }
    if (!reducedMotion()) gsap.from('.swap', { autoAlpha: 0, y: 16, duration: 0.8, stagger: 0.07, clearProps: 'all' })
  }, { scope: ref, dependencies: [i] })
  const step = (d: number) => setI((i + d + reviews.length) % reviews.length)
  const btn = 'grid size-13 place-items-center rounded-full border border-ink transition-colors duration-300 hover:bg-ink hover:text-white'
  return (
    <section className="bg-sand" aria-label="Customer reviews">
      <div ref={ref} className="wrap grid items-center gap-x-20 gap-y-10 py-20 md:grid-cols-[1fr_20rem] md:py-28 lg:grid-cols-[1fr_25rem]">
        <div aria-live="polite" className="max-md:order-2">
          <blockquote className="swap grid min-h-[13rem] content-center md:min-h-[19rem]"><p className="max-w-[25ch] font-display text-[clamp(1.9rem,3.6vw,3.6rem)] font-medium leading-[1.1] tracking-[-0.015em]">“{r.quote}”</p></blockquote>
          <p className="swap mt-6">{r.name}, on the <Link to={`/shop/${p.slug}`} className="link">{p.name}</Link></p>
          <div className="mt-10 flex gap-3">
            <button type="button" className={btn} aria-label="Previous review" onClick={() => step(-1)}><ArrowLeft size={20} strokeWidth={1.4} /></button>
            <button type="button" className={btn} aria-label="Next review" onClick={() => step(1)}><ArrowRight size={20} strokeWidth={1.4} /></button>
          </div>
        </div>
        <div className="swap aspect-4/5 overflow-hidden max-md:max-w-64"><Img key={p.img} name={`life-${p.img}`} alt={p.name} sizes="(min-width:1024px) 25rem, 20rem" /></div>
      </div>
    </section>
  )
}
