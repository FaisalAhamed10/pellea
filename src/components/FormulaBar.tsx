import { useState } from 'react'
import type { Product } from '../data/products'

const actives = ['#7c6249', '#a78d72', '#5d4a38']
const bases = ['#ffffff', '#e0d6c8', '#cfc2b0', '#ece5da', '#d9cdbd']

/** The whole formula drawn to scale: every segment's width is its real share of the bottle. */
export function FormulaBar({ product }: { product: Product }) {
  const [hot, setHot] = useState<string | null>(null)
  let a = 0, b = 0
  const parts = product.formula.map((f) => ({ ...f, color: f.active ? actives[a++ % 3] : bases[b++ % 5] }))
  const hover = (n: string) => ({ onMouseEnter: () => setHot(n), onMouseLeave: () => setHot(null) })
  return (
    <div>
      <div className="flex h-28 w-full overflow-hidden rounded-[2px] border border-ink/70 md:h-40" role="img"
        aria-label={`Formula of ${product.name}: ${parts.map((p) => `${p.name} ${p.pct}%`).join(', ')}`}>
        {parts.map((p, i) => (
          <div key={i} {...hover(p.name)} style={{ width: `${p.pct}%`, background: p.color }}
            className={`h-full transition-[width,background-color,opacity] duration-700 ease-soft ${hot && hot !== p.name ? 'opacity-35' : ''}`} />
        ))}
      </div>
      <ul className="mt-6 grid gap-x-12 md:grid-cols-2">
        {parts.map((p) => (
          <li key={p.name} {...hover(p.name)} className={`flex items-center gap-4 border-b border-line py-3.5 transition-opacity duration-300 ${hot && hot !== p.name ? 'opacity-45' : ''}`}>
            <span className="size-3.5 shrink-0 rounded-[2px] border border-ink/40" style={{ background: p.color }} />
            <span className="flex-1 leading-snug"><span className={p.active ? 'font-medium' : ''}>{p.name}</span><span className="block text-[0.9rem] text-stone-deep">{p.role}</span></span>
            <span className="numeral text-[1.7rem]">{p.pct}%</span>
          </li>
        ))}
      </ul>
    </div>
  )
}
