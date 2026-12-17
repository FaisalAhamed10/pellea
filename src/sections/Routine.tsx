import { useState } from 'react'
import { Link } from 'react-router-dom'
import { byImg, defaultSize } from '../data/products'
import { money } from '../lib/format'
import { Img } from '../components/ui'

/* Horizontal centre of each pack in the shelf photograph, as a share of its width. */
const shelf: [string, number][] = [['cleanser', 12.8], ['vitc', 28.5], ['niac', 41], ['barrier', 55.8], ['spf', 71.8], ['night', 88]]
const routines = {
  Morning: { order: ['cleanser', 'vitc', 'barrier', 'spf'], note: 'Four steps, about three minutes. Sunscreen always goes last.' },
  Evening: { order: ['cleanser', 'niac', 'night'], note: 'Three steps. Retinol works while you sleep, so it stays out of the morning.' },
}
type When = keyof typeof routines

export function Routine() {
  const [when, setWhen] = useState<When>('Morning')
  const { order, note } = routines[when]
  return (
    <section className="section overflow-hidden">
      <div className="wrap flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <div>
          <h2 data-lines className="max-w-[14ch] text-title">One shelf, two routines</h2>
          <p className="mt-5 max-w-[46ch] text-lead text-stone-deep" aria-live="polite">{note}</p>
        </div>
        <div role="group" aria-label="Choose a routine" className="flex gap-2">
          {(Object.keys(routines) as When[]).map((w) => (
            <button key={w} type="button" aria-pressed={when === w} onClick={() => setWhen(w)}
              className={`h-12 rounded-[2px] border border-ink px-7 font-medium transition-colors duration-300 ${when === w ? 'bg-ink text-white' : 'hover:bg-sand'}`}>{w}</button>
          ))}
        </div>
      </div>
      <div className="no-bar mt-10 overflow-x-auto md:mt-14" tabIndex={0} role="region" aria-label="Product shelf">
        <div className="relative w-[58rem] md:w-full">
          <div data-unveil className="aspect-2/1 overflow-hidden bg-sand">
            <Img name="row" alt="Six Pellea products standing in a row on a travertine ledge" widths={[1200, 2400]} ratio={[2, 1]} sizes="(min-width:768px) 100vw, 928px" />
          </div>
          <ul className="relative h-44">
            {shelf.map(([img, x]) => {
              const p = byImg(img), step = order.indexOf(img)
              const on = step >= 0
              return (
                <li key={img} style={{ left: `${x}%` }} className={`absolute top-0 w-[11.6%] -translate-x-1/2 text-center transition-opacity duration-500 ${on ? '' : 'opacity-60'}`}>
                  <span className={`mx-auto grid size-11 -translate-y-1/2 place-items-center rounded-full font-display text-[1.4rem] font-semibold leading-none transition-[background-color,color,scale] duration-500 ease-soft ${on ? 'bg-ink text-white' : 'scale-[0.32] bg-clay text-transparent'}`}>
                    {on && <><span className="sr-only">{when} step </span>{step + 1}</>}
                  </span>
                  <Link to={`/shop/${p.slug}`} className="-mt-2 block font-display text-[clamp(1.1rem,1.45vw,1.5rem)] font-medium leading-[1.1] hover:underline hover:decoration-1 hover:underline-offset-4">{p.name}</Link>
                  <span className="mt-1.5 block text-[0.95rem] text-stone-deep">{money(defaultSize(p).price)}</span>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
