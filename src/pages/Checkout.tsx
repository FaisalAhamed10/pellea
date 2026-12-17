import { useEffect, useRef, useState, type FormEvent, type InputHTMLAttributes } from 'react'
import { Link } from 'react-router-dom'
import { Page } from '../components/Page'
import { Button, ButtonLink, Img } from '../components/ui'
import { DiscountForm, Totals } from '../components/CartParts'
import { isEmail, money } from '../lib/format'
import { EXPRESS_SHIPPING, saveOrder, useCart, type DemoOrder } from '../store/cart'
import { scrollTop } from '../lib/motion'

const blank = { email: '', name: '', address: '', city: '', zip: '', country: 'India' }
type Details = typeof blank
const rules: Record<keyof Details, (v: string) => string> = {
  email: (v) => (isEmail(v) ? '' : 'Enter an email like name@example.com.'),
  name: (v) => (v.trim().length > 1 ? '' : 'Enter the name for the parcel.'),
  address: (v) => (v.trim().length > 4 ? '' : 'Enter a street and number.'),
  city: (v) => (v.trim().length > 1 ? '' : 'Enter a city.'),
  zip: (v) => (/^[A-Za-z0-9 -]{3,10}$/.test(v.trim()) ? '' : 'Enter a PIN or postal code, 3 to 10 characters.'),
  country: () => '',
}
const steps = ['Details', 'Delivery', 'Payment']

function Field({ id, label, error, ...rest }: { id: string; label: string; error?: string } & InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-[0.95rem] font-medium">{label}</label>
      <input id={id} className="field" aria-invalid={!!error} aria-describedby={error ? `${id}-err` : undefined} {...rest} />
      {error && <p id={`${id}-err`} className="mt-2 text-[0.95rem] text-[#8a2d1f]">{error}</p>}
    </div>
  )
}

export default function Checkout() {
  const cart = useCart()
  const [step, setStep] = useState(0)
  const [d, setD] = useState<Details>(blank)
  const [errors, setErrors] = useState<Partial<Details>>({})
  const [speed, setSpeed] = useState<'standard' | 'express'>('standard')
  const [outcome, setOutcome] = useState<'approve' | 'decline'>('approve')
  const [state, setState] = useState<'idle' | 'working' | 'declined'>('idle')
  const [order, setOrder] = useState<DemoOrder | null>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const timer = useRef(0)
  useEffect(() => () => window.clearTimeout(timer.current), [])

  const shipping = speed === 'express' ? EXPRESS_SHIPPING : cart.shipping
  const total = cart.subtotal - cart.discount + shipping
  const goTo = (n: number) => { setStep(n); setState('idle'); window.setTimeout(() => heading.current?.focus(), 30) }
  const field = (k: keyof Details) => ({
    id: `co-${k}`, name: k, value: d[k], error: errors[k],
    onChange: (e: { target: { value: string } }) => { setD({ ...d, [k]: e.target.value }); if (errors[k]) setErrors({ ...errors, [k]: '' }) },
    onBlur: () => { if (d[k]) setErrors((x) => ({ ...x, [k]: rules[k](d[k]) })) },
  })

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (step === 0) {
      const found = Object.fromEntries((Object.keys(blank) as (keyof Details)[]).map((k) => [k, rules[k](d[k])])) as Details
      setErrors(found)
      const bad = (Object.keys(found) as (keyof Details)[]).find((k) => found[k])
      if (bad) return document.getElementById(`co-${bad}`)?.focus()
      return goTo(1)
    }
    if (step === 1) return goTo(2)
    setState('working')
    timer.current = window.setTimeout(() => {
      if (outcome === 'decline') return setState('declined')
      const o: DemoOrder = {
        id: `DEMO-${Math.floor(10000 + Math.random() * 89999)}`, date: new Date().toISOString(), total,
        items: cart.lines.map((l) => ({ name: l.product.name, size: l.size, qty: l.qty })),
      }
      saveOrder(o); setOrder(o); cart.clear(); scrollTop()
    }, 1400)
  }

  if (order)
    return (
      <Page title="Demo order placed">
        <div className="wrap grid gap-x-16 gap-y-12 pb-24 pt-12 md:pt-20 lg:grid-cols-2">
          <div role="status">
            <h1 className="max-w-[10ch] text-hero">Demo order placed</h1>
            <p className="mt-6 max-w-[46ch] text-lead text-stone-deep">This is a demo, so no payment was taken, no email will arrive and nothing will ship.</p>
            <div className="mt-9 flex flex-wrap gap-3"><ButtonLink to="/shop">Back to the shop</ButtonLink><ButtonLink to="/account" look="outline">See demo orders</ButtonLink></div>
          </div>
          <div className="self-start bg-white p-6 md:p-8">
            <h2 className="text-heading">Demo order {order.id}</h2>
            <ul className="mt-5 border-t border-line">{order.items.map((i) => <li key={i.name + i.size} className="flex justify-between gap-6 border-b border-line py-3.5"><span>{i.name}, {i.size}</span><span className="shrink-0 text-stone-deep">× {i.qty}</span></li>)}</ul>
            <p className="mt-5 flex items-baseline justify-between"><span className="font-medium">Total</span><span className="numeral text-[2rem]">{money(order.total)}</span></p>
          </div>
        </div>
      </Page>
    )

  if (!cart.lines.length)
    return <Page title="Checkout"><div className="wrap py-24"><h1 className="max-w-[12ch] text-hero">Your bag is empty</h1><p className="mt-6 text-lead text-stone-deep">Add something first and the checkout will be ready for you.</p><ButtonLink to="/shop" className="mt-8">Shop all products</ButtonLink></div></Page>

  const option = (on: boolean) => `flex cursor-pointer items-center gap-4 rounded-[2px] border bg-white px-5 py-4 transition-colors has-focus-visible:outline-2 has-focus-visible:outline-offset-2 ${on ? 'border-ink' : 'border-line hover:border-[#958b7e]'}`
  const radio = 'size-4.5 accent-[#252521]'
  return (
    <Page title="Checkout">
      <div className="wrap grid gap-x-20 gap-y-12 pb-24 pt-10 lg:grid-cols-[1fr_26rem]">
        <div className="min-w-0 max-w-2xl">
          <p className="mb-8 border-l-2 border-clay-deep bg-sand px-5 py-3.5 text-[0.95rem]">This is a demo checkout. Nothing is charged or sent, so please don’t enter real details.</p>
          <ol className="flex gap-4 sm:gap-7" aria-label="Checkout steps">
            {steps.map((s, i) => (
              <li key={s} aria-current={i === step ? 'step' : undefined}>
                <button type="button" disabled={i >= step || state === 'working'} onClick={() => goTo(i)} className={`flex items-baseline gap-2 border-b-2 py-2 ${i === step ? 'border-ink font-medium' : 'border-transparent text-stone-deep'} ${i < step ? 'hover:text-ink' : ''}`}><span className="numeral text-[1.35rem]">{i + 1}</span>{s}</button>
              </li>
            ))}
          </ol>
          <form onSubmit={submit} noValidate className="mt-10">
            <h1 ref={heading} tabIndex={-1} className="mb-8 text-title outline-none">{['Where should it go?', 'How fast do you need it?', 'Demo payment'][step]}</h1>
            {step === 0 && (
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2"><Field label="Email" type="email" autoComplete="off" {...field('email')} /></div>
                <div className="sm:col-span-2"><Field label="Full name" autoComplete="off" {...field('name')} /></div>
                <div className="sm:col-span-2"><Field label="Address" autoComplete="off" {...field('address')} /></div>
                <Field label="City" autoComplete="off" {...field('city')} />
                <Field label="PIN or postal code" autoComplete="off" {...field('zip')} />
                <div className="sm:col-span-2"><label htmlFor="co-country" className="mb-2 block text-[0.95rem] font-medium">Country</label>
                  <select id="co-country" className="field" value={d.country} onChange={(e) => setD({ ...d, country: e.target.value })}>{['Australia', 'Canada', 'France', 'Germany', 'India', 'Singapore', 'United Arab Emirates', 'United Kingdom', 'United States'].map((c) => <option key={c}>{c}</option>)}</select></div>
              </div>
            )}
            {step === 1 && (
              <fieldset className="space-y-3"><legend className="sr-only">Delivery speed</legend>
                {([['standard', 'Standard', '3 to 5 working days', cart.shipping], ['express', 'Express', '1 to 2 working days', EXPRESS_SHIPPING]] as const).map(([k, n, t, cost]) => (
                  <label key={k} className={option(speed === k)}><input type="radio" name="speed" className={radio} checked={speed === k} onChange={() => setSpeed(k)} /><span className="flex-1">{n}<span className="block text-[0.95rem] text-stone-deep">{t}</span></span><span>{cost ? money(cost) : 'Free'}</span></label>
                ))}
              </fieldset>
            )}
            {step === 2 && (
              <div>
                <p className="mb-6 max-w-[52ch] text-stone-deep">There is no card form here by design. Choose the result you’d like to see, and the demo will act it out.</p>
                <fieldset className="space-y-3"><legend className="sr-only">Demo payment result</legend>
                  {([['approve', 'Demo card that is approved', 'Shows the order confirmation'], ['decline', 'Demo card that is declined', 'Shows the error a shopper would see']] as const).map(([k, n, t]) => (
                    <label key={k} className={option(outcome === k)}><input type="radio" name="pay" className={radio} checked={outcome === k} disabled={state === 'working'} onChange={() => { setOutcome(k); setState('idle') }} /><span className="flex-1">{n}<span className="block text-[0.95rem] text-stone-deep">{t}</span></span></label>
                  ))}
                </fieldset>
                {state === 'declined' && <p role="alert" className="mt-5 border-l-2 border-[#8a2d1f] bg-white px-5 py-3.5 text-[#8a2d1f]">The demo card was declined. Nothing was charged. Choose the approved card and try again.</p>}
              </div>
            )}
            <div className="mt-9 flex items-center gap-7">
              <Button type="submit" disabled={state === 'working'} className="min-w-52">{step === 0 ? 'Continue to delivery' : step === 1 ? 'Continue to payment' : state === 'working' ? 'Placing demo order' : 'Place demo order'}</Button>
              {step > 0 ? <button type="button" className="link" disabled={state === 'working'} onClick={() => goTo(step - 1)}>Back</button> : <Link to="/cart" className="link">Back to bag</Link>}
            </div>
          </form>
        </div>
        <aside aria-label="Order summary" className="min-w-0 space-y-7 self-start bg-white p-5 sm:p-6 md:p-8 lg:sticky lg:top-24">
          <h2 className="text-heading">Your order</h2>
          <ul className="space-y-4">
            {cart.lines.map((l) => (
              <li key={l.slug + l.size} className="flex items-center gap-4">
                <span className="block h-20 w-16 shrink-0 bg-sand"><Img name={`pack-${l.product.img}`} alt="" widths={[480]} sizes="64px" /></span>
                <span className="min-w-0 flex-1 leading-snug">{l.product.name}<span className="block text-[0.95rem] text-stone-deep">{l.size}, quantity {l.qty}</span></span>
                <span className="tabular-nums">{money(l.total)}</span>
              </li>
            ))}
          </ul>
          <DiscountForm />
          <Totals shipping={shipping} />
        </aside>
      </div>
    </Page>
  )
}
