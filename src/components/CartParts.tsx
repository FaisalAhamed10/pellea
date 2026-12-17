import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { FREE_SHIPPING, useCart, type FullLine } from '../store/cart'
import { money } from '../lib/format'
import { Img, Quantity } from './ui'

export function CartLine({ line, onNavigate }: { line: FullLine; onNavigate?: () => void }) {
  const { setQty, remove } = useCart()
  const { product: p } = line
  return (
    <li className="flex gap-4 border-b sm:gap-5 border-line py-6">
      <Link to={`/shop/${p.slug}`} onClick={onNavigate} tabIndex={-1} aria-hidden className="block h-26 w-20 sm:h-32 sm:w-25 shrink-0 overflow-hidden bg-sand"><Img name={`pack-${p.img}`} alt="" widths={[480]} sizes="100px" /></Link>
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex justify-between gap-4">
          <Link to={`/shop/${p.slug}`} onClick={onNavigate} className="font-display text-[1.35rem] font-medium leading-tight">{p.name}</Link>
          <span className="tabular-nums">{money(line.total)}</span>
        </div>
        <span className="mt-1 text-[0.95rem] text-stone-deep">{line.size}</span>
        <div className="mt-auto flex items-center justify-between pt-3">
          <Quantity small value={line.qty} onChange={(n) => setQty(line.slug, line.size, n)} label={p.name} />
          <button type="button" className="link py-2 text-[0.95rem]" onClick={() => remove(line.slug, line.size)} aria-label={`Remove ${p.name}, ${line.size}`}>Remove</button>
        </div>
      </div>
    </li>
  )
}

export function ShippingMeter() {
  const { subtotal, discount } = useCart()
  const value = subtotal - discount
  const left = FREE_SHIPPING - value
  return (
    <div>
      <p className="text-[0.95rem]">{left > 0 ? `Add ${money(left)} more for free shipping` : 'Your order ships free'}</p>
      <div className="mt-2.5 h-0.75 bg-line"><div className="h-full origin-left bg-clay-deep transition-transform duration-700 ease-soft" style={{ transform: `scaleX(${Math.min(1, value / FREE_SHIPPING)})` }} /></div>
    </div>
  )
}

export function DiscountForm() {
  const { code, applyCode, clearCode } = useCart()
  const [value, setValue] = useState('')
  const [error, setError] = useState('')
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (!value.trim()) return setError('Enter a code first.')
    if (applyCode(value)) { setValue(''); setError('') } else setError('That code isn’t valid. For this demo, try PELLEA10.')
  }
  if (code)
    return <p className="flex items-center justify-between gap-4 bg-sand px-4 py-3 text-[0.95rem]" role="status"><span><strong className="font-semibold">{code}</strong> applied, 10% off</span><button type="button" className="link" onClick={clearCode}>Remove</button></p>
  return (
    <form onSubmit={submit} noValidate>
      <label htmlFor="code" className="mb-2 block text-[0.95rem] font-medium">Discount code</label>
      <div className="flex gap-2">
        <input id="code" className="field min-w-0 flex-1 uppercase" autoComplete="off" value={value} onChange={(e) => { setValue(e.target.value); setError('') }} aria-invalid={!!error} aria-describedby={error ? 'code-err' : undefined} />
        <button type="submit" className="rounded-[2px] border border-ink px-5 text-[0.95rem] font-medium transition-colors hover:bg-ink hover:text-white">Apply</button>
      </div>
      {error && <p id="code-err" role="alert" className="mt-2 text-[0.95rem] text-[#8a2d1f]">{error}</p>}
    </form>
  )
}

export function Totals({ shipping }: { shipping?: number }) {
  const c = useCart()
  const ship = shipping ?? c.shipping
  const row = 'flex justify-between gap-4 py-1.5'
  return (
    <dl className="tabular-nums">
      <div className={row}><dt>Subtotal</dt><dd>{money(c.subtotal)}</dd></div>
      {c.discount > 0 && <div className={row}><dt>Discount</dt><dd>−{money(c.discount)}</dd></div>}
      <div className={row}><dt>Shipping</dt><dd>{ship ? money(ship) : 'Free'}</dd></div>
      <div className="mt-3 flex items-baseline justify-between border-t border-line pt-4"><dt className="font-medium">Total</dt><dd className="numeral text-[2rem]">{money(c.subtotal - c.discount + ship)}</dd></div>
    </dl>
  )
}
