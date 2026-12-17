import { Link } from 'react-router-dom'

const cols = [
  { title: 'Shop', links: [['All products', '/shop'], ['Serums', '/shop?category=Serums'], ['Moisturizers', '/shop?category=Moisturizers'], ['Collections', '/collections']] },
  { title: 'Company', links: [['Our Science', '/science'], ['About', '/about'], ['Journal', '/journal']] },
  { title: 'Help', links: [['Shipping and returns', '/help#shipping'], ['Questions', '/help#questions'], ['Contact', '/help#contact'], ['Privacy', '/help#privacy']] },
]

export function Footer() {
  return (
    <footer className="bg-ink text-cream [&_:focus-visible]:outline-cream">
      <div className="wrap pb-8 pt-16 md:pt-24">
        <div className="grid grid-cols-2 gap-12 md:grid-cols-[1.6fr_repeat(3,1fr)]">
          <p className="col-span-2 max-w-[19ch] font-display text-heading md:col-span-1">Six products, made by dermatologists, with nothing to hide.</p>
          {cols.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h2 className="font-sans text-base font-medium tracking-normal">{c.title}</h2>
              <ul className="mt-4 space-y-2.5 text-[0.95rem] text-cream/75">
                {c.links.map(([l, to]) => <li key={l}><Link to={to} className="transition-colors hover:text-white">{l}</Link></li>)}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-16 flex flex-col justify-between gap-3 border-t border-cream/20 pt-6 text-[0.875rem] text-cream/75 md:mt-24 md:flex-row">
          <p className="shrink-0">© {new Date().getFullYear()} Pellea. All rights reserved.</p>
          <p className="max-w-[70ch] md:text-right">Concept storefront. The brand, team, reviews and formulas are fictional, and no orders or payments are processed.</p>
        </div>
      </div>
    </footer>
  )
}
