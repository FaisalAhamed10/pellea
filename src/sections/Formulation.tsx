import { useState } from 'react'
import { products } from '../data/products'
import { FormulaBar } from '../components/FormulaBar'
import { ButtonLink } from '../components/ui'

const short: Record<string, string> = { cleanser: 'Cleanser', vitc: 'Vitamin C', niac: 'Niacinamide', barrier: 'Moisturizer', spf: 'Sunscreen', night: 'Night cream' }

export function Formulation() {
  const [i, setI] = useState(1)
  const p = products[i]
  return (
    <section className="section">
      <div className="wrap">
        <div className="grid gap-8 lg:grid-cols-[7fr_5fr] lg:items-end">
          <h2 data-lines className="max-w-[15ch] text-title">What’s in the bottle, drawn to scale</h2>
          <p data-rise className="max-w-[48ch] text-lead text-stone-deep">Most of any serum is water. That is normal, and you should be able to see it. The darker bands are the actives you are paying for.</p>
        </div>
        <div role="group" aria-label="Choose a product" className="no-bar -mx-[clamp(1.25rem,4vw,4rem)] mt-12 flex gap-8 overflow-x-auto px-[clamp(1.25rem,4vw,4rem)]">
          {products.map((x, n) => (
            <button key={x.slug} type="button" aria-pressed={n === i} onClick={() => setI(n)}
              className={`shrink-0 border-b-2 py-3 font-medium transition-colors duration-300 ${n === i ? 'border-ink' : 'border-transparent text-stone-deep hover:text-ink'}`}>{short[x.img]}</button>
          ))}
        </div>
        <div className="mt-6"><FormulaBar product={p} /></div>
        <div className="mt-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <ul className="flex flex-col gap-x-10 gap-y-2 text-[0.95rem] lg:flex-row">{p.benefits.map((b) => <li key={b}>{b}</li>)}</ul>
          <ButtonLink to={`/shop/${p.slug}`} className="shrink-0 self-start">View product</ButtonLink>
        </div>
      </div>
    </section>
  )
}
