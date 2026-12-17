import { useState } from 'react'
import { Page } from '../components/Page'
import { ButtonLink } from '../components/ui'
import { getOrders } from '../store/cart'
import { money } from '../lib/format'

export default function Account() {
  const [orders] = useState(getOrders)
  return (
    <Page title="Account">
      <div className="wrap pb-[clamp(4.5rem,9vw,9rem)] pt-12 md:pt-20">
        <h1 data-lines className="text-hero">Your orders</h1>
        <p className="mt-5 max-w-[52ch] text-lead text-stone-deep">Sign-in isn’t part of this demo. Orders you place in the demo checkout are kept in this browser and listed here.</p>
        {orders.length ? (
          <ul className="mt-12 border-t border-line">
            {orders.map((o) => (
              <li key={o.id} className="grid gap-x-10 gap-y-2 border-b border-line py-7 md:grid-cols-[14rem_1fr_auto]">
                <div><h2 className="text-heading">{o.id}</h2><p className="text-[0.95rem] text-stone-deep">{new Date(o.date).toLocaleDateString('en-IN', { dateStyle: 'long' })}</p></div>
                <p>{o.items.map((i) => `${i.name}, ${i.size} × ${i.qty}`).join('; ')}</p>
                <p className="numeral self-start text-[1.8rem]">{money(o.total)}</p>
              </li>
            ))}
          </ul>
        ) : <div className="mt-10"><p className="mb-7 font-display text-heading">No demo orders yet.</p><ButtonLink to="/shop">Shop all products</ButtonLink></div>}
      </div>
    </Page>
  )
}
