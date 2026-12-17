import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Route, Routes, useLocation, type Location } from 'react-router-dom'
import { Announcement, Header } from './components/Header'
import { Footer } from './components/Footer'
import { CartDrawer } from './components/CartDrawer'
import { SearchPanel } from './components/SearchPanel'
import { gsap, reducedMotion, scrollTop, useLenis } from './lib/motion'
import Home from './pages/Home'

const pages = {
  Shop: () => import('./pages/Shop'),
  Product: () => import('./pages/Product'),
  Collections: () => import('./pages/Collections'),
  Science: () => import('./pages/Science'),
  About: () => import('./pages/About'),
  Journal: () => import('./pages/Journal'),
  Article: () => import('./pages/Article'),
  Cart: () => import('./pages/Cart'),
  Checkout: () => import('./pages/Checkout'),
  Account: () => import('./pages/Account'),
  Help: () => import('./pages/Help'),
  NotFound: () => import('./pages/NotFound'),
}
const Shop = lazy(pages.Shop), Product = lazy(pages.Product), Collections = lazy(pages.Collections), Science = lazy(pages.Science),
  About = lazy(pages.About), Journal = lazy(pages.Journal), Article = lazy(pages.Article), Cart = lazy(pages.Cart),
  Checkout = lazy(pages.Checkout), Account = lazy(pages.Account), Help = lazy(pages.Help), NotFound = lazy(pages.NotFound)

/** Fades the old page out before the new one mounts, so scroll position never visibly jumps. */
function usePageTransition() {
  const location = useLocation()
  const [shown, setShown] = useState<Location>(location)
  const main = useRef<HTMLElement>(null)
  const first = useRef(true)

  useEffect(() => {
    if (location.pathname === shown.pathname) { if (location !== shown) setShown(location); return }
    const swap = () => setShown(location)
    if (reducedMotion() || document.hidden) return swap()
    const t = gsap.to(main.current, { autoAlpha: 0, duration: 0.28, ease: 'power2.in', onComplete: swap })
    return () => { t.kill() }
  }, [location, shown])

  useEffect(() => {
    if (first.current) { first.current = false; return }
    const target = shown.hash && document.getElementById(shown.hash.slice(1))
    if (target) target.scrollIntoView()
    else scrollTop()
    main.current?.focus({ preventScroll: true })
    if (reducedMotion() || document.hidden) gsap.set(main.current, { clearProps: 'all' })
    else gsap.fromTo(main.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.6, ease: 'power2.out', clearProps: 'all' })
  }, [shown.pathname, shown.hash])

  return { shown, main }
}

export default function App() {
  useLenis()
  const { shown, main } = usePageTransition()
  const [search, setSearch] = useState(false)

  useEffect(() => {
    // Fetch the remaining page code once the first page has settled.
    const t = window.setTimeout(() => Object.values(pages).forEach((load) => void load()), 2500)
    return () => window.clearTimeout(t)
  }, [])

  return (
    <>
      <a href="#main" className="fixed left-4 top-4 z-70 -translate-y-24 bg-ink px-5 py-3 text-white focus:translate-y-0">Skip to content</a>
      <Announcement />
      <Header onSearch={() => setSearch(true)} />
      <main id="main" ref={main} tabIndex={-1} className="min-h-[70vh] outline-none">
        <Suspense fallback={<div className="min-h-dvh" />}>
          <Routes location={shown}>
            <Route path="/" element={<Home />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/shop/:slug" element={<Product />} />
            <Route path="/collections" element={<Collections />} />
            <Route path="/science" element={<Science />} />
            <Route path="/about" element={<About />} />
            <Route path="/journal" element={<Journal />} />
            <Route path="/journal/:slug" element={<Article />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/account" element={<Account />} />
            <Route path="/help" element={<Help />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <SearchPanel open={search} close={() => setSearch(false)} />
      <CartDrawer />
    </>
  )
}
