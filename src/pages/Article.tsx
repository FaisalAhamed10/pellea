import { Link, useParams } from 'react-router-dom'
import { Page } from '../components/Page'
import { ProductCard } from '../components/ProductCard'
import { Img } from '../components/ui'
import { articles } from '../data/content'
import { bySlug } from '../data/products'
import NotFound from './NotFound'

export default function Article() {
  const { slug } = useParams()
  const i = articles.findIndex((x) => x.slug === slug)
  if (i < 0) return <NotFound />
  const a = articles[i], next = articles[(i + 1) % articles.length]
  return (
    <Page key={a.slug} title={a.title}>
      <article>
        <header className="wrap grid items-end gap-x-16 gap-y-10 pb-16 pt-12 md:pt-20 lg:grid-cols-2">
          <div>
            <h1 data-lines className="max-w-[14ch] text-[clamp(2.8rem,5.2vw,5.4rem)] leading-[0.98]">{a.title}</h1>
            <p className="mt-6 max-w-[44ch] text-lead text-stone-deep">{a.excerpt}</p>
            <p className="mt-5 text-[0.95rem]">{a.read}</p>
          </div>
          <div data-unveil className="aspect-3/2 overflow-hidden"><Img name={a.img} alt={a.alt} eager widths={[640, 960]} ratio={[3, 2]} sizes="(min-width:1024px) 48vw, 100vw" /></div>
        </header>
        <div className="mx-auto max-w-[42rem] px-5 pb-20 text-[1.125rem] leading-[1.75]">
          {a.body.map((b, n) => (
            <div key={n} className="mt-9 first:mt-0">{b.h && <h2 className="mb-3 text-heading">{b.h}</h2>}<p className={n === 0 ? 'font-display text-[1.75rem] font-medium leading-[1.35]' : ''}>{b.p}</p></div>
          ))}
          <p className="mt-12 border-t border-line pt-5 text-[0.95rem] leading-relaxed text-stone-deep">General information, not medical advice. For a skin condition, speak with a dermatologist.</p>
        </div>
      </article>
      <section className="section bg-sand">
        <div className="wrap">
          <h2 className="mb-12 text-title">Mentioned here</h2>
          <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">{a.products.map((p) => <ProductCard key={p} product={bySlug(p)!} />)}</div>
        </div>
      </section>
      <nav aria-label="Next article" className="wrap py-20"><p className="text-stone-deep">Read next</p><Link to={`/journal/${next.slug}`} className="link mt-2 inline-block font-display text-title font-medium decoration-1">{next.title}</Link></nav>
    </Page>
  )
}
