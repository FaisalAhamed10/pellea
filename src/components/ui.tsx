import { useId, useState, type ButtonHTMLAttributes, type ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Minus, Plus } from 'lucide-react'
import { MAX_QTY } from '../store/cart'

/* ---------- Images ---------- */
const BASE = import.meta.env.BASE_URL
/** Files are emitted as /images/<name>-<width>.webp by tools/optimise-images.py */
export function Img({ name, alt, widths = [480, 960], sizes = '100vw', className = '', eager = false, ratio = [4, 5] }: {
  name: string; alt: string; widths?: number[]; sizes?: string; className?: string; eager?: boolean; ratio?: [number, number]
}) {
  const url = (w: number) => `${BASE}images/${name}-${w}.webp`
  return (
    <img
      src={url(widths[widths.length - 1])}
      srcSet={widths.map((w) => `${url(w)} ${w}w`).join(', ')}
      sizes={sizes} alt={alt} width={ratio[0] * 200} height={ratio[1] * 200}
      loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} decoding="async"
      className={`h-full w-full object-cover ${className}`}
    />
  )
}

/* ---------- Buttons ---------- */
const base = 'relative isolate inline-flex h-13 items-center justify-center overflow-hidden whitespace-nowrap rounded-[2px] px-8 text-[0.95rem] font-medium transition-colors duration-500 ease-soft disabled:opacity-50'
const sweep = 'before:absolute before:inset-0 before:-z-10 before:origin-bottom before:scale-y-0 before:transition-transform before:duration-500 before:ease-soft hover:before:scale-y-100 disabled:before:hidden'
const looks = {
  solid: 'bg-ink text-white before:bg-clay-deep',
  outline: 'border border-ink text-ink before:bg-ink hover:text-white',
}
type Look = keyof typeof looks
export function ButtonLink({ to, look = 'solid', className = '', children }: { to: string; look?: Look; className?: string; children: ReactNode }) {
  return <Link to={to} className={`${base} ${sweep} ${looks[look]} ${className}`}>{children}</Link>
}
export function Button({ look = 'solid', className = '', ...rest }: ButtonHTMLAttributes<HTMLButtonElement> & { look?: Look }) {
  return <button type="button" {...rest} className={`${base} ${sweep} ${looks[look]} ${className}`} />
}

/* ---------- Quantity ---------- */
export function Quantity({ value, onChange, label, small = false }: { value: number; onChange: (n: number) => void; label: string; small?: boolean }) {
  const cell = `grid place-items-center transition-colors hover:bg-sand disabled:opacity-35 disabled:hover:bg-transparent ${small ? 'size-10' : 'h-13 w-12'}`
  return (
    <div role="group" aria-label={`Quantity of ${label}`} className="inline-flex items-center rounded-[2px] border border-[#958b7e]">
      <button type="button" className={cell} onClick={() => onChange(value - 1)} disabled={value <= 1} aria-label="Decrease quantity"><Minus size={15} strokeWidth={1.5} /></button>
      <span className="w-8 text-center text-[0.95rem] tabular-nums" aria-live="polite">{value}</span>
      <button type="button" className={cell} onClick={() => onChange(value + 1)} disabled={value >= MAX_QTY} aria-label="Increase quantity"><Plus size={15} strokeWidth={1.5} /></button>
    </div>
  )
}

/* ---------- Accordion ---------- */
export function Accordion({ items, openFirst = false }: { items: { title: string; body: ReactNode }[]; openFirst?: boolean }) {
  const [open, setOpen] = useState<number | null>(openFirst ? 0 : null)
  const id = useId()
  return (
    <div className="border-t border-line">
      {items.map((it, i) => {
        const on = open === i
        return (
          <div key={it.title} className="border-b border-line">
            <h3 className="font-sans text-base tracking-normal">
              <button type="button" id={`${id}b${i}`} aria-expanded={on} aria-controls={`${id}p${i}`} onClick={() => setOpen(on ? null : i)}
                className="flex w-full items-center justify-between gap-6 py-5 text-left font-medium">
                {it.title}
                <Plus size={18} strokeWidth={1.4} className={`shrink-0 transition-transform duration-500 ease-soft ${on ? 'rotate-45' : ''}`} />
              </button>
            </h3>
            <div id={`${id}p${i}`} role="region" aria-labelledby={`${id}b${i}`} inert={!on}
              className={`grid transition-[grid-template-rows,opacity] duration-500 ease-soft ${on ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
              <div className="overflow-hidden"><div className="pb-6 text-stone-deep">{it.body}</div></div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
