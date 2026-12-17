import { Link } from 'react-router-dom'
import { Page } from '../components/Page'
import { ProductCard } from '../components/ProductCard'
import { ButtonLink } from '../components/ui'
import { CartLine, DiscountForm, ShippingMeter, Totals } from '../components/CartParts'
import { products } from '../data/products'
import { useCart } from '../store/cart'

export default function Cart() {
  const { lines } = useCart()
  const extras = products.filter((p) => !lines.some((l) => l.slug === p.slug)).slice(0, 3)
  return (
    <Page title="Your bag">
      <div className="wrap pb-20 pt-12 md:pt-16">
        <h1 className="text-hero">Your bag</h1>
        {lines.length === 0 ? (
          <div className="mt-8">
            <p className="max-w-[40ch] text-lead text-stone-deep">It’s empty for now. The morning set is a good place to start, or browse all six products.</p>
            <div className="mt-8 flex flex-wrap gap-3"><ButtonLink to="/shop">Shop all products</ButtonLink><ButtonLink to="/collections" look="outline">See the sets</ButtonLink></div>
          </div>
        ) : (
          <div className="mt-10 grid gap-x-20 gap-y-12 lg:grid-cols-[1fr_25rem]">
            <ul className="border-t border-line">{lines.map((l) => <CartLine key={l.slug + l.size} line={l} />)}</ul>
            <aside aria-label="Order summary" className="space-y-7 self-start bg-white p-6 md:p-8 lg:sticky lg:top-24">
              <ShippingMeter />
              <DiscountForm />
              <Totals />
              <ButtonLink to="/checkout" className="w-full">Check out</ButtonLink>
              <p className="text-center text-[0.95rem]"><Link to="/shop" className="link">Keep shopping</Link></p>
            </aside>
          </div>
        )}
      </div>
      {extras.length > 0 && (
        <section className="wrap pb-[clamp(4.5rem,9vw,9rem)]">
          <h2 className="mb-10 text-title">{lines.length ? 'Not in your bag yet' : 'Start here'}</h2>
          <div className="grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3">{extras.map((p) => <ProductCard key={p.slug} product={p} />)}</div>
        </section>
      )}
    </Page>
  )
}
