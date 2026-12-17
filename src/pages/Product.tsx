import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { Page } from '../components/Page'
import { Price, ProductCard } from '../components/ProductCard'
import { FormulaBar } from '../components/FormulaBar'
import { Accordion, Button, Img, Quantity } from '../components/ui'
import { byImg, bySlug, concerns, defaultSize, type Product as P } from '../data/products'
import { FREE_SHIPPING, useCart } from '../store/cart'
import { money } from '../lib/format'
import NotFound from './NotFound'

const pairs: Record<string, string[]> = {
  cleanser: ['vitc', 'barrier', 'spf'], vitc: ['barrier', 'spf', 'niac'], niac: ['night', 'barrier', 'cleanser'],
  barrier: ['cleanser', 'spf', 'night'], spf: ['vitc', 'barrier', 'cleanser'], night: ['niac', 'barrier', 'spf'],
}

export default function Product() {
  const product = bySlug(useParams().slug ?? '')
  return product ? <Detail key={product.slug} product={product} /> : <NotFound />
}

function Gallery({ p }: { p: P }) {
  const shots = [
    { name: `pack-${p.img}`, alt: `${p.name}, front of pack` },
    { name: `life-${p.img}`, alt: `${p.name} on a travertine block in sunlight` },
    { name: `tex-${p.img}`, alt: `The texture of ${p.name}` },
  ]
  const [i, setI] = useState(0)
  return (
    <div className="grid gap-3 lg:grid-cols-[6rem_1fr]">
      <div className="relative aspect-4/5 overflow-hidden bg-sand lg:order-2 lg:max-h-[calc(100svh-8rem)] lg:w-full">
        {shots.map((s, n) => (
          <div key={s.name} aria-hidden={n !== i} className={`absolute inset-0 transition-[opacity,scale] duration-700 ease-soft ${n === i ? '' : 'scale-[1.04] opacity-0'}`}>
            <Img {...s} eager={n === 0} widths={[480, 960, 1200]} sizes="(min-width:1024px) 52vw, 100vw" />
          </div>
        ))}
      </div>
      <div role="group" aria-label="Product photos" className="grid grid-cols-3 gap-3 lg:order-1 lg:flex lg:flex-col">
        {shots.map((s, n) => (
          <button key={s.name} type="button" aria-label={`Show photo ${n + 1}: ${s.alt}`} aria-pressed={n === i} onClick={() => setI(n)}
            className={`aspect-4/5 overflow-hidden border-b-2 pb-1 transition-[opacity,border-color] duration-300 ${n === i ? 'border-ink' : 'border-transparent opacity-70 hover:opacity-100'}`}>
            <Img name={s.name} alt="" widths={[480]} sizes="120px" />
          </button>
        ))}
      </div>
    </div>
  )
}

function Detail({ product: p }: { product: P }) {
  const { add } = useCart()
  const [size, setSize] = useState(defaultSize(p))
  const [qty, setQty] = useState(1)
  return (
    <Page title={p.name}>
      <div className="wrap pb-20 pt-6">
        <nav aria-label="Breadcrumb" className="mb-5 text-[0.95rem] text-stone-deep">
          <Link to="/shop" className="hover:text-ink">Shop</Link><span aria-hidden className="mx-2">/</span><Link to={`/shop?category=${encodeURIComponent(p.category)}`} className="hover:text-ink">{p.category}</Link>
        </nav>
        <div className="grid gap-x-[clamp(2rem,5vw,5.5rem)] gap-y-10 lg:grid-cols-[7fr_5fr]">
          <div className="lg:sticky lg:top-24 lg:self-start"><Gallery p={p} /></div>
          <div className="lg:pt-4">
            {p.tags[0] && <p className={`mb-4 inline-block rounded-[2px] px-2.5 py-1 text-[0.8rem] font-medium ${p.tags[0] === 'Sale' ? 'bg-clay-deep text-white' : 'bg-sand'}`}>{p.tags[0]}</p>}
            <h1 data-lines className="text-[clamp(2.6rem,4.2vw,4.2rem)] leading-[0.98]">{p.name}</h1>
            <p className="mt-4 text-[1.25rem]"><Price price={size.price} was={size.was} /> <span className="text-[0.95rem] text-stone-deep">incl. of all taxes</span></p>
            <p className="mt-5 max-w-[50ch] text-lead text-stone-deep">{p.description}</p>

            <p className="mt-8 flex items-end gap-4 border-y border-line py-5">
              <span className="numeral text-[4.6rem]">{p.strength.value}<span className="text-[0.42em]">{p.strength.unit}</span></span>
              <span className="pb-0.5 leading-snug">{p.strength.of}<span className="block text-[0.95rem] text-stone-deep">{p.skin}</span></span>
            </p>

            <fieldset className="mt-7">
              <legend className="mb-3 font-medium">Size</legend>
              <div className="flex flex-wrap gap-3">
                {p.sizes.map((s) => (
                  <label key={s.label} className={`relative flex h-13 cursor-pointer items-center gap-3 whitespace-nowrap rounded-[2px] border px-4 sm:px-5 transition-colors duration-300 has-focus-visible:outline-2 has-focus-visible:outline-offset-3 ${s.label === size.label ? 'border-ink bg-white' : 'border-[#b8ac9c] hover:border-ink'}`}>
                    <input type="radio" name="size" className="sr-only" checked={s.label === size.label} onChange={() => setSize(s)} />
                    {s.label}<span className="text-stone-deep">{money(s.price)}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <div className="mt-6 flex flex-wrap gap-3">
              <Quantity value={qty} onChange={setQty} label={p.name} />
              <Button className="flex-1 px-4" onClick={() => add(p.slug, size.label, qty)}>Add to bag, {money(size.price * qty)}</Button>
            </div>
            <p className="mt-4 text-[0.95rem] text-stone-deep">Free shipping over {money(FREE_SHIPPING)}. Return it within 60 days, even opened.</p>

            <ul className="mt-9 space-y-2.5">
              {p.benefits.map((b) => <li key={b} className="relative pl-6 before:absolute before:left-0 before:top-[0.72em] before:h-px before:w-3.5 before:bg-clay-deep">{b}</li>)}
            </ul>

            <div className="mt-9">
              <Accordion openFirst items={[
                { title: 'Key ingredients', body: <dl className="space-y-4">{p.keyIngredients.map((k) => <div key={k.name}><dt className="text-ink">{k.name}</dt><dd>{k.note}</dd></div>)}</dl> },
                { title: 'How to use', body: <><p className="text-ink">{p.howTo.when}</p><ol className="mt-3 list-decimal space-y-2 pl-5">{p.howTo.steps.map((s) => <li key={s}>{s}</li>)}</ol></> },
                { title: 'Full ingredient list', body: <><p>{p.inci}</p><p className="mt-3">Formulas can change. Always check the list on your pack. For external use only, and patch test first if your skin is reactive.</p></> },
              ]} />
            </div>
          </div>
        </div>
      </div>

      <section className="section bg-sand">
        <div className="wrap">
          <h2 data-lines className="mb-12 max-w-[18ch] text-title">The whole formula, drawn to scale</h2>
          <FormulaBar product={p} />
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[5fr_7fr]">
          <h2 data-lines className="max-w-[12ch] text-title">Good questions</h2>
          <div>
            <Accordion items={p.faqs.map((f) => ({ title: f.q, body: <p className="max-w-[60ch]">{f.a}</p> }))} />
            <p className="mt-6 text-[0.95rem] text-stone-deep">Often chosen for {concerns.filter((c) => p.concerns.includes(c.id)).map((c, n, all) => <span key={c.id}>{n > 0 && (n === all.length - 1 ? ' and ' : ', ')}<Link className="link" to={`/shop?concern=${c.id}`}>{c.label.toLowerCase()}</Link></span>)}.</p>
          </div>
        </div>
      </section>

      <section className="wrap pb-[clamp(4.5rem,9vw,9rem)]">
        <h2 data-lines className="mb-12 text-title">Works well with</h2>
        <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {pairs[p.img].map((x, i) => <div key={x} className={i === 2 ? 'sm:max-lg:hidden' : ''}><ProductCard product={byImg(x)} /></div>)}
        </div>
      </section>
    </Page>
  )
}
