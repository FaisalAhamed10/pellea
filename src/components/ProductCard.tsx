import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Check, Plus } from 'lucide-react'
import { defaultSize, type Product } from '../data/products'
import { money } from '../lib/format'
import { useCart } from '../store/cart'
import { Img } from './ui'

export function Price({ price, was }: { price: number; was?: number }) {
  return (
    <span className="whitespace-nowrap tabular-nums">
      {was && <><span className="sr-only">Was </span><s className="mr-2 text-stone-deep">{money(was)}</s><span className="sr-only">now </span></>}
      {money(price)}
    </span>
  )
}

export function ProductCard({ product, sizes = '(min-width:1024px) 30vw, (min-width:640px) 45vw, 92vw' }: { product: Product; sizes?: string }) {
  const { add } = useCart()
  const [added, setAdded] = useState(false)
  const size = defaultSize(product)
  const quickAdd = () => {
    add(product.slug, size.label)
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1600)
  }
  return (
    <article className="group relative flex flex-col">
      <div className="relative aspect-4/5 overflow-hidden bg-sand">
        <Img name={`pack-${product.img}`} alt="" sizes={sizes} className="transition-transform duration-[1.2s] ease-soft group-hover:scale-[1.04]" />
        <div className="absolute inset-0 opacity-0 transition-opacity duration-700 ease-soft group-hover:opacity-100 max-lg:hidden" aria-hidden>
          <Img name={`life-${product.img}`} alt="" sizes={sizes} className="scale-[1.06] transition-transform duration-[1.4s] ease-soft group-hover:scale-100" />
        </div>
        {product.tags[0] && (
          <span className={`absolute left-4 top-4 rounded-[2px] px-2.5 py-1 text-[0.8rem] font-medium ${product.tags[0] === 'Sale' ? 'bg-clay-deep text-white' : 'bg-white text-ink'}`}>{product.tags[0]}</span>
        )}
      </div>
      <div className="mt-5 flex items-start justify-between gap-5">
        <div>
          <h3 className="text-[1.6rem] leading-[1.08]">
            <Link to={`/shop/${product.slug}`} className="after:absolute after:inset-0">{product.name}</Link>
          </h3>
          <p className="mt-2 max-w-[34ch] text-[0.95rem] text-stone-deep">{product.summary}</p>
          <p className="mt-3 text-[0.95rem]"><Price price={size.price} was={size.was} /><span className="text-stone-deep"> for {size.label}</span></p>
        </div>
        <button type="button" onClick={quickAdd} aria-label={`Add ${product.name}, ${size.label}, to bag`}
          className="relative z-10 grid size-11 shrink-0 place-items-center rounded-full border border-ink transition-colors duration-300 hover:bg-ink hover:text-white">
          {added ? <Check size={18} strokeWidth={1.5} /> : <Plus size={18} strokeWidth={1.5} />}
        </button>
      </div>
    </article>
  )
}
