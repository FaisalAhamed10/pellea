import { Link } from 'react-router-dom'
import { articles } from '../data/content'
import { products } from '../data/products'
import { ButtonLink, Img } from '../components/ui'
import { ProductCard } from '../components/ProductCard'
import { Newsletter } from '../components/Newsletter'

export function Philosophy() {
  return (
    <section className="bg-sand">
      <div className="grid lg:grid-cols-[5fr_7fr]">
        <div data-unveil className="aspect-4/5 overflow-hidden lg:aspect-auto lg:min-h-[46rem]">
          <div data-drift className="h-[112%] -translate-y-[5%]"><Img name="photo-hand" alt="A woman with bare, healthy-looking skin resting the back of her hand against her cheek" widths={[640, 960]} sizes="(min-width:1024px) 42vw, 100vw" className="object-[58%_50%]" /></div>
        </div>
        <div className="flex flex-col justify-center px-[clamp(1.25rem,7vw,8rem)] py-20">
          <h2 data-lines className="max-w-[17ch] text-title">Your skin is not a problem to be solved</h2>
          <div data-rise className="mt-8 max-w-[52ch] space-y-5 text-lead text-stone-deep">
            <p>It is an organ that mostly looks after itself. In clinic, we kept meeting people whose skin was tired of being fixed: too many steps, too many acids, too little evidence.</p>
            <p>So we made fewer things. Each one has a clear job, a dose we can defend, and a label that says so in plain words.</p>
          </div>
          <div data-rise className="mt-10"><ButtonLink to="/about" look="outline">Read our story</ButtonLink></div>
        </div>
      </div>
    </section>
  )
}

const stages = [
  { t: 'Choose', d: 'We shortlist only ingredients with published human studies behind them, then read those studies for the dose, not the headline.' },
  { t: 'Dose', d: 'We formulate at the strength the research used. If that strength irritates, we change the form before we lower the number.' },
  { t: 'Test', d: 'Every formula is patch tested under dermatologist supervision, then worn daily by a panel with a range of skin types and tones.' },
]
export function Science() {
  return (
    <section className="section">
      <div className="wrap grid gap-x-16 gap-y-14 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <h2 data-lines className="max-w-[15ch] text-title">The evidence comes first, the cream comes second</h2>
          <ol className="mt-14 max-w-[40rem]">
            {stages.map((s, i) => (
              <li key={s.t} data-rise className="grid grid-cols-[3.5rem_1fr] border-t border-line py-7 md:grid-cols-[5rem_9rem_1fr]">
                <span className="numeral text-[2.4rem] text-clay-deep">{i + 1}</span>
                <h3 className="text-heading">{s.t}</h3>
                <p className="col-start-2 mt-3 text-stone-deep md:col-start-3 md:mt-0">{s.d}</p>
              </li>
            ))}
          </ol>
          <div data-rise className="mt-8"><ButtonLink to="/science">See our standards</ButtonLink></div>
        </div>
        <div className="lg:col-span-5">
          <div data-unveil className="aspect-4/5 overflow-hidden lg:sticky lg:top-28">
            <div data-drift className="h-[112%] -translate-y-[5%]"><Img name="tex-barrier" alt="Close view of ceramide cream swept into ridges by a spatula" sizes="(min-width:1024px) 40vw, 100vw" /></div>
          </div>
        </div>
      </div>
    </section>
  )
}

export function Bestsellers() {
  return (
    <section className="section">
      <div className="wrap">
        <div className="mb-12 flex items-end justify-between gap-6">
          <h2 data-lines className="text-title">The ones people reorder</h2>
          <Link to="/shop" className="link mb-2 shrink-0 font-medium">Shop all six</Link>
        </div>
        <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">
          {products.filter((p) => p.tags.includes('Bestseller')).map((p, i) => <div key={p.slug} data-rise data-delay={i * 0.1} className={i === 2 ? 'sm:max-lg:hidden' : ''}><ProductCard product={p} /></div>)}
        </div>
      </div>
    </section>
  )
}

export function JournalPreview() {
  const [lead, ...rest] = articles
  return (
    <section className="section">
      <div className="wrap">
        <div className="mb-12 flex items-end justify-between gap-6">
          <h2 data-lines className="text-title">From the journal</h2>
          <Link to="/journal" className="link mb-2 shrink-0 font-medium">All articles</Link>
        </div>
        <div className="grid gap-x-12 gap-y-12 lg:grid-cols-[7fr_5fr]">
          <article className="group relative">
            <div data-unveil className="aspect-3/2 overflow-hidden"><Img name={lead.img} alt={lead.alt} widths={[640, 960]} ratio={[3, 2]} sizes="(min-width:1024px) 55vw, 100vw" className="transition-transform duration-[1.2s] ease-soft group-hover:scale-[1.03]" /></div>
            <h3 className="mt-6 max-w-[22ch] text-[clamp(1.9rem,3vw,2.9rem)] leading-[1.05]"><Link to={`/journal/${lead.slug}`} className="after:absolute after:inset-0">{lead.title}</Link></h3>
            <p className="mt-3 max-w-[52ch] text-stone-deep">{lead.excerpt}</p>
            <p className="mt-3 text-[0.95rem]">{lead.read}</p>
          </article>
          <div className="flex flex-col gap-12">
            {rest.map((a) => (
              <article key={a.slug} className="group relative grid grid-cols-[9rem_1fr] gap-6 sm:grid-cols-[13rem_1fr] sm:gap-8">
                <div data-unveil className="aspect-4/5 overflow-hidden"><Img name={a.img} alt={a.alt} widths={[640]} sizes="210px" className="transition-transform duration-[1.2s] ease-soft group-hover:scale-[1.03]" /></div>
                <div>
                  <h3 className="text-heading"><Link to={`/journal/${a.slug}`} className="after:absolute after:inset-0">{a.title}</Link></h3>
                  <p className="mt-3 text-[0.95rem] text-stone-deep">{a.excerpt}</p>
                  <p className="mt-3 text-[0.95rem]">{a.read}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export function Closing() {
  return (
    <section className="bg-sand">
      <div className="wrap grid gap-10 py-20 md:py-28 lg:grid-cols-2 lg:items-end">
        <h2 data-lines className="max-w-[16ch] text-title">Notes from the clinic, and 10% off your first order</h2>
        <div data-rise className="lg:justify-self-end lg:w-full lg:max-w-xl"><Newsletter /></div>
      </div>
    </section>
  )
}
