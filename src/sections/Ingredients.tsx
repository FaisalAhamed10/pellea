import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ingredients } from '../data/content'
import { Img } from '../components/ui'

/** The signature: active strengths set at the size they have on the pack. */
export function Ingredients() {
  const [on, setOn] = useState(0)
  return (
    <section className="bg-ink py-[clamp(4.5rem,9vw,9rem)] text-cream [&_:focus-visible]:outline-cream">
      <div className="wrap">
        <h2 data-lines className="max-w-[18ch] text-title">Five actives, and exactly how much of each</h2>
        <div className="mt-14 grid gap-x-16 lg:grid-cols-[1fr_24rem] xl:grid-cols-[1fr_28rem]">
          <ul onMouseLeave={() => setOn(0)}>
            {ingredients.map((g, i) => (
              <li key={g.name} data-rise className="border-t border-cream/25 last:border-b">
                <Link to={`/shop/${g.product}`} onMouseEnter={() => setOn(i)} onFocus={() => setOn(i)}
                  className={`grid grid-cols-[7.5rem_1fr] items-center gap-x-5 py-6 transition-opacity duration-500 md:grid-cols-[17rem_1fr] md:py-7 ${on === i ? '' : 'lg:opacity-60'}`}>
                  <span className="numeral text-[clamp(4.2rem,8.6vw,8.5rem)]">{g.value}<span className="text-[0.4em]">{g.unit}</span></span>
                  <span>
                    <span className="block font-display text-heading font-medium">{g.name}</span>
                    <span className="mt-1 block text-[0.95rem] text-cream/80">{g.latin}</span>
                    <span className="mt-2 block max-w-[44ch] text-[0.95rem]">{g.note}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="relative hidden lg:block" aria-hidden>
            <div className="sticky top-28 aspect-4/5 overflow-hidden">
              {ingredients.map((g, i) => (
                <div key={g.img} className={`absolute inset-0 transition-[opacity,scale] duration-700 ease-soft ${on === i ? '' : 'scale-105 opacity-0'}`}><Img name={g.img} alt="" sizes="28rem" /></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
