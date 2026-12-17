import { useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { byImg, concerns } from '../data/products'
import { ProductCard } from '../components/ProductCard'
import { gsap, reducedMotion, useGSAP } from '../lib/motion'

export function ConcernFinder() {
  const [id, setId] = useState(concerns[0].id)
  const c = concerns.find((x) => x.id === id)!
  const out = useRef<HTMLDivElement>(null)
  const first = useRef(true)
  useGSAP(() => {
    if (first.current) { first.current = false; return }
    if (!reducedMotion()) gsap.from(out.current!.children, { autoAlpha: 0, y: 18, duration: 0.7, stagger: 0.08, clearProps: 'all' })
  }, { dependencies: [id] })
  return (
    <section className="section bg-white">
      <div className="wrap grid gap-x-16 gap-y-12 lg:grid-cols-[5fr_7fr]">
        <div>
          <h2 className="text-title">Lately, my skin is</h2>
          <div role="group" aria-label="Skin concern" className="mt-6 flex flex-col items-start">
            {concerns.map((x) => (
              <button key={x.id} type="button" aria-pressed={x.id === id} onClick={() => setId(x.id)}
                className={`py-1 text-left font-display text-title font-medium tracking-[-0.018em] transition-colors duration-500 ${x.id === id ? 'text-ink underline decoration-clay decoration-2 underline-offset-[0.14em]' : 'text-stone hover:text-ink'}`}>{x.phrase}</button>
            ))}
          </div>
        </div>
        <div>
          <p className="max-w-[54ch] text-lead" aria-live="polite">{c.advice}</p>
          <div ref={out} className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2">
            {c.picks.map((p) => <ProductCard key={id + p} product={byImg(p)} sizes="(min-width:1024px) 26vw, (min-width:640px) 45vw, 92vw" />)}
          </div>
          <Link to={`/shop?concern=${id}`} className="link mt-10 inline-block font-medium">See everything for {c.label.toLowerCase()}</Link>
        </div>
      </div>
    </section>
  )
}
