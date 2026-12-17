import { X } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../store/cart'
import { money } from '../lib/format'
import { useScrollLock } from '../lib/motion'
import { useDialog } from '../lib/dialog'
import { Button } from './ui'
import { CartLine, ShippingMeter } from './CartParts'

export function CartDrawer() {
  const { open, setOpen, lines, subtotal, count } = useCart()
  const close = () => setOpen(false)
  const ref = useDialog(open, close)
  const navigate = useNavigate()
  useScrollLock(open)
  const go = (to: string) => { close(); navigate(to) }
  return (
    <div inert={!open} className={`fixed inset-0 z-60 overflow-hidden transition-[visibility] duration-500 ${open ? 'visible' : 'invisible'}`}>
      <div className={`absolute inset-0 bg-ink/40 transition-opacity duration-500 ${open ? '' : 'opacity-0'}`} onClick={close} />
      <div ref={ref} role="dialog" aria-modal="true" aria-label="Your bag"
        className={`absolute inset-y-0 right-0 flex w-full max-w-[29rem] flex-col bg-cream transition-transform duration-700 ease-soft ${open ? '' : 'translate-x-full'}`}>
        <div className="flex items-center justify-between px-6 pt-5 md:px-8">
          <h2 className="text-[2rem] leading-none">Your bag{count > 0 && ` (${count})`}</h2>
          <button type="button" aria-label="Close bag" onClick={close} className="-mr-2.5 grid size-11 place-items-center rounded-full hover:bg-ink/8"><X size={22} strokeWidth={1.4} /></button>
        </div>
        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-start justify-center gap-6 px-6 md:px-8">
            <p className="max-w-xs font-display text-heading">Nothing here yet. Most people start with the cleanser.</p>
            <Button onClick={() => go('/shop')}>Shop all products</Button>
          </div>
        ) : (
          <>
            <div className="px-6 pb-4 pt-6 md:px-8"><ShippingMeter /></div>
            <ul data-lenis-prevent className="flex-1 overflow-y-auto border-t border-line px-6 md:px-8">
              {lines.map((l) => <CartLine key={l.slug + l.size} line={l} onNavigate={close} />)}
            </ul>
            <div className="border-t border-line px-6 py-6 md:px-8">
              <p className="flex items-baseline justify-between"><span className="font-medium">Subtotal</span><span className="numeral text-[2rem]">{money(subtotal)}</span></p>
              <p className="mt-2 text-[0.95rem] text-stone-deep">Shipping and codes are worked out in the next step.</p>
              <div className="mt-5 grid grid-cols-2 gap-3">
                <Button look="outline" className="px-4" onClick={() => go('/cart')}>View bag</Button>
                <Button className="px-4" onClick={() => go('/checkout')}>Check out</Button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
