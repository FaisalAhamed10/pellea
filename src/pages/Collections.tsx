import { Link } from 'react-router-dom'
import { Page } from '../components/Page'
import { Button, Img } from '../components/ui'
import { collections } from '../data/content'
import { byImg, defaultSize } from '../data/products'
import { money } from '../lib/format'
import { useCart } from '../store/cart'

export default function Collections() {
  const { add } = useCart()
  return (
    <Page title="Collections">
      <div className="wrap pb-16 pt-12 md:pb-24 md:pt-20">
        <h1 data-lines className="max-w-[11ch] text-hero">Routines, already worked out</h1>
        <p data-rise data-delay="0.2" className="mt-6 max-w-[46ch] text-lead text-stone-deep">Three short sets, in the order you use them. Add a whole set, or take only the step you’re missing.</p>
      </div>
      {collections.map((c, i) => {
        const items = c.items.map(byImg)
        const total = items.reduce((n, p) => n + defaultSize(p).price, 0)
        return (
          <section key={c.slug} id={c.slug} className={i % 2 ? '' : 'bg-sand'}>
            <div className="grid lg:grid-cols-2">
              <div data-unveil className={`aspect-4/5 overflow-hidden lg:aspect-auto lg:min-h-[44rem] ${i % 2 ? 'lg:order-2' : ''}`}>
                <div data-drift className="h-[112%] -translate-y-[5%]"><Img name={c.img} alt={`${c.name}, photographed on travertine`} sizes="(min-width:1024px) 50vw, 100vw" widths={[480, 960, 1200]} /></div>
              </div>
              <div className="flex flex-col justify-center px-[clamp(1.25rem,6vw,7rem)] py-16 lg:py-24">
                <h2 data-lines className="text-title">{c.name}</h2>
                <p className="mt-5 max-w-[42ch] text-lead text-stone-deep">{c.blurb}</p>
                <ol className="mt-10 border-t border-line">
                  {items.map((p, n) => (
                    <li key={p.slug} className="flex items-center gap-5 border-b border-line py-4">
                      <span className="numeral w-8 text-[1.9rem] text-clay-deep">{n + 1}</span>
                      <Link to={`/shop/${p.slug}`} className="flex-1 font-display text-[1.45rem] font-medium leading-tight hover:underline hover:decoration-1 hover:underline-offset-4">{p.name}</Link>
                      <span className="tabular-nums">{money(defaultSize(p).price)}</span>
                    </li>
                  ))}
                </ol>
                <Button className="mt-8 self-start" onClick={() => items.forEach((p) => add(p.slug, defaultSize(p).label))}>Add all {items.length} to bag, {money(total)}</Button>
              </div>
            </div>
          </section>
        )
      })}
    </Page>
  )
}
