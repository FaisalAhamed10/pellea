import { useRef } from 'react'
import { useSearchParams } from 'react-router-dom'
import { ChevronDown } from 'lucide-react'
import { Page } from '../components/Page'
import { ProductCard } from '../components/ProductCard'
import { categories, concerns, defaultSize, products } from '../data/products'
import { gsap, reducedMotion, useGSAP } from '../lib/motion'

const sorts = {
  routine: 'Routine order',
  bestselling: 'Bestsellers first',
  low: 'Price, low to high',
  high: 'Price, high to low',
} as const

export default function Shop() {
  const [params, setParams] = useSearchParams()
  const category = categories.find((c) => c === params.get('category')) ?? null
  const concern = concerns.find((c) => c.id === params.get('concern')) ?? null
  const sort = (Object.hasOwn(sorts, params.get('sort') ?? '') ? params.get('sort') : 'routine') as keyof typeof sorts
  const set = (key: string, value: string | null) => {
    const next = new URLSearchParams(params)
    if (value) next.set(key, value); else next.delete(key)
    setParams(next, { replace: true, preventScrollReset: true })
  }

  const price = (p: (typeof products)[number]) => defaultSize(p).price
  const list = products
    .filter((p) => (!category || p.category === category) && (!concern || p.concerns.includes(concern.id)))
    .sort((a, b) =>
      sort === 'low' ? price(a) - price(b)
      : sort === 'high' ? price(b) - price(a)
      : sort === 'bestselling' ? Number(b.tags.includes('Bestseller')) - Number(a.tags.includes('Bestseller')) : 0)

  const grid = useRef<HTMLDivElement>(null)
  const key = list.map((p) => p.slug).join()
  useGSAP(() => {
    if (list.length && !reducedMotion()) gsap.from(grid.current!.children, { autoAlpha: 0, y: 24, duration: 0.8, stagger: 0.06, clearProps: 'all' })
  }, { dependencies: [key] })

  const chip = (on: boolean) => `h-11 shrink-0 rounded-[2px] border px-5 text-[0.95rem] transition-colors duration-300 ${on ? 'border-ink bg-ink text-white' : 'border-[#b8ac9c] hover:border-ink'}`
  const select = 'h-11 w-full appearance-none rounded-[2px] border border-[#b8ac9c] bg-transparent pl-4 pr-10 text-[0.95rem] hover:border-ink'
  return (
    <Page title="Shop">
      <div className="wrap pb-[clamp(4.5rem,9vw,9rem)] pt-12 md:pt-20">
        <h1 data-lines className="text-hero">All six</h1>
        <p data-rise data-delay="0.2" className="mt-5 max-w-[48ch] text-lead text-stone-deep">That is the whole range. Each product does one job well, and any of them will work with what you already own.</p>

        <div className="mt-12 flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div role="group" aria-label="Filter by category" className="no-bar -mx-5 flex gap-2 overflow-x-auto px-5 md:mx-0 md:flex-wrap md:px-0">
            <button type="button" aria-pressed={!category} className={chip(!category)} onClick={() => set('category', null)}>All</button>
            {categories.map((c) => <button key={c} type="button" aria-pressed={c === category} className={chip(c === category)} onClick={() => set('category', c)}>{c}</button>)}
          </div>
          <div className="grid grid-cols-2 gap-2 sm:flex">
            <label className="relative sm:w-56"><span className="sr-only">Skin concern</span>
              <select className={select} value={concern?.id ?? ''} onChange={(e) => set('concern', e.target.value || null)}>
                <option value="">Any concern</option>
                {concerns.map((c) => <option key={c.id} value={c.id}>{c.label}</option>)}
              </select><ChevronDown size={16} strokeWidth={1.5} className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" /></label>
            <label className="relative sm:w-56"><span className="sr-only">Sort by</span>
              <select className={select} value={sort} onChange={(e) => set('sort', e.target.value === 'routine' ? null : e.target.value)}>
                {Object.entries(sorts).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
              </select><ChevronDown size={16} strokeWidth={1.5} className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2" /></label>
          </div>
        </div>

        <p role="status" className="mt-8 text-[0.95rem] text-stone-deep">
          {list.length} {list.length === 1 ? 'product' : 'products'}
          {(category || concern) && <button type="button" className="link ml-4 text-ink" onClick={() => setParams({}, { replace: true })}>Clear filters</button>}
        </p>
        <div ref={grid} className="mt-6 grid gap-x-6 gap-y-16 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => <ProductCard key={p.slug} product={p} />)}
        </div>
        {!list.length && <p className="py-16 font-display text-heading">Nothing in {category?.toLowerCase()} targets {concern?.label.toLowerCase()}. Clear a filter to see more.</p>}
      </div>
    </Page>
  )
}
