import { Link } from 'react-router-dom'
import { Page } from '../components/Page'
import { Img } from '../components/ui'
import { articles } from '../data/content'

export default function Journal() {
  return (
    <Page title="Journal">
      <div className="wrap pb-[clamp(4.5rem,9vw,9rem)] pt-12 md:pt-20">
        <h1 data-lines className="text-hero">Journal</h1>
        <p data-rise data-delay="0.2" className="mt-5 max-w-[46ch] text-lead text-stone-deep">Short, practical reading on looking after your skin. No miracles, some maths.</p>
        <div className="mt-16 space-y-16 md:space-y-24">
          {articles.map((a) => (
            <article key={a.slug} className="group relative grid items-center gap-x-16 gap-y-6 md:grid-cols-2">
              <div data-unveil className="aspect-3/2 overflow-hidden"><Img name={a.img} alt={a.alt} widths={[640, 960]} ratio={[3, 2]} sizes="(min-width:768px) 48vw, 100vw" className="transition-transform duration-[1.2s] ease-soft group-hover:scale-[1.03]" /></div>
              <div>
                <h2 className="max-w-[18ch] text-title"><Link to={`/journal/${a.slug}`} className="after:absolute after:inset-0">{a.title}</Link></h2>
                <p className="mt-5 max-w-[46ch] text-lead text-stone-deep">{a.excerpt}</p>
                <p className="mt-4 text-[0.95rem]">{a.read}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </Page>
  )
}
