import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Search, X } from 'lucide-react'
import { concerns, defaultSize, products } from '../data/products'
import { articles } from '../data/content'
import { money } from '../lib/format'
import { useScrollLock } from '../lib/motion'
import { useDialog } from '../lib/dialog'
import { Img } from './ui'

const index = products.map((p) => ({
  p,
  text: [p.name, p.category, p.summary, p.strength.of, ...p.keyIngredients.map((k) => k.name), ...concerns.filter((c) => p.concerns.includes(c.id)).map((c) => c.label)].join(' ').toLowerCase(),
}))
const suggestions = ['Vitamin C', 'Ceramide', 'Sunscreen', 'Dryness']

export function SearchPanel({ open, close }: { open: boolean; close: () => void }) {
  const [q, setQ] = useState('')
  const ref = useDialog(open, close)
  useScrollLock(open)
  useEffect(() => {
    if (open) return
    const t = window.setTimeout(() => setQ(''), 400)
    return () => window.clearTimeout(t)
  }, [open])

  const words = q.trim().toLowerCase().split(/\s+/).filter(Boolean)
  const match = (text: string) => words.every((w) => text.includes(w))
  const hits = words.length ? index.filter((i) => match(i.text)).map((i) => i.p) : products.filter((p) => p.tags.includes('Bestseller'))
  const reads = words.length ? articles.filter((a) => match(`${a.title} ${a.excerpt} ${a.body.map((b) => b.p).join(' ')}`.toLowerCase())) : []

  return (
    <div inert={!open} className={`fixed inset-0 z-60 overflow-hidden transition-[visibility] duration-500 ${open ? 'visible' : 'invisible'}`}>
      <div className={`absolute inset-0 bg-ink/40 transition-opacity duration-500 ${open ? '' : 'opacity-0'}`} onClick={close} />
      <div ref={ref} role="dialog" aria-modal="true" aria-label="Search" data-lenis-prevent
        className={`relative max-h-dvh overflow-y-auto bg-cream transition-transform duration-700 ease-soft ${open ? '' : '-translate-y-full'}`}>
        <div className="wrap py-6 md:py-10">
          <div className="flex items-center gap-4 border-b border-ink pb-3">
            <Search size={24} strokeWidth={1.3} aria-hidden className="shrink-0" />
            <input data-autofocus type="search" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Search products and articles" placeholder="Product, ingredient or concern"
              className="w-full min-w-0 bg-transparent py-2 font-display text-[clamp(1.5rem,3vw,2.5rem)] outline-none placeholder:text-stone [&::-webkit-search-cancel-button]:hidden" />
            <button type="button" aria-label="Close search" onClick={close} className="grid size-11 shrink-0 place-items-center rounded-full hover:bg-ink/8"><X size={22} strokeWidth={1.4} /></button>
          </div>
          {!words.length && (
            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-[0.95rem]">
              <span className="text-stone-deep">Try</span>
              {suggestions.map((s) => <button key={s} type="button" className="link" onClick={() => setQ(s)}>{s}</button>)}
            </div>
          )}
          <p className="sr-only" role="status">{words.length ? `${hits.length + reads.length} results` : ''}</p>
          {words.length > 0 && !hits.length && !reads.length ? (
            <p className="py-12 text-lead">Nothing matches “{q.trim()}”. Try an ingredient such as retinol, or <Link to="/shop" onClick={close} className="link">see all products</Link>.</p>
          ) : (
            <>
              {hits.length > 0 && <h2 className="mt-9 font-sans text-base font-medium tracking-normal">{words.length ? 'Products' : 'Bestsellers'}</h2>}
              <ul className="mt-4 grid gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
                {hits.map((p) => (
                  <li key={p.slug}>
                    <Link to={`/shop/${p.slug}`} onClick={close} className="group flex items-center gap-5">
                      <span className="block h-28 w-22 shrink-0 overflow-hidden bg-sand"><Img name={`pack-${p.img}`} alt="" sizes="90px" widths={[480]} className="transition-transform duration-700 ease-soft group-hover:scale-105" /></span>
                      <span><span className="block font-display text-[1.35rem] font-medium leading-tight">{p.name}</span><span className="text-[0.95rem] text-stone-deep">{money(defaultSize(p).price)}</span></span>
                    </Link>
                  </li>
                ))}
              </ul>
              {reads.length > 0 && (
                <>
                  <h2 className="mt-9 font-sans text-base font-medium tracking-normal">Journal</h2>
                  <ul className="mt-3 space-y-2">{reads.map((a) => <li key={a.slug}><Link to={`/journal/${a.slug}`} onClick={close} className="link font-display text-[1.35rem]">{a.title}</Link></li>)}</ul>
                </>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}
