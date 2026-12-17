import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { Menu, Search, ShoppingBag, User, X } from 'lucide-react'
import { money } from '../lib/format'
import { FREE_SHIPPING, useCart } from '../store/cart'
import { useScrollLock } from '../lib/motion'
import { useDialog } from '../lib/dialog'

const nav = [
  { to: '/shop', label: 'Shop' },
  { to: '/collections', label: 'Collections' },
  { to: '/science', label: 'Our Science' },
  { to: '/about', label: 'About' },
]

export function Announcement() {
  const [show, setShow] = useState(() => sessionStorage.getItem('pellea.bar') !== 'off')
  if (!show) return null
  return (
    <div className="relative bg-ink text-cream">
      <p className="px-12 py-2.5 text-center text-[0.85rem] leading-tight">Free shipping on orders over {money(FREE_SHIPPING)}</p>
      <button type="button" aria-label="Dismiss announcement" onClick={() => { sessionStorage.setItem('pellea.bar', 'off'); setShow(false) }}
        className="absolute right-2 top-1/2 grid size-9 -translate-y-1/2 place-items-center focus-visible:outline-cream focus-visible:-outline-offset-2"><X size={15} strokeWidth={1.5} /></button>
    </div>
  )
}

const icon = 'grid size-11 place-items-center rounded-full transition-colors duration-300 hover:bg-ink/8'

export function Header({ onSearch }: { onSearch: () => void }) {
  const { count, setOpen } = useCart()
  const { pathname } = useLocation()
  const [menu, setMenu] = useState(false)
  const [solid, setSolid] = useState(false)
  const home = pathname === '/'

  useEffect(() => setMenu(false), [pathname])
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 60)
    on()
    window.addEventListener('scroll', on, { passive: true })
    return () => window.removeEventListener('scroll', on)
  }, [])

  return (
    <>
      <header className={`sticky top-0 z-40 h-18 transition-[background-color,box-shadow] duration-500 ${home ? '-mb-18' : ''} ${solid || !home ? 'bg-cream' : 'bg-transparent'} ${solid ? 'shadow-[0_1px_0_var(--color-line)]' : ''}`}>
        <div className="wrap grid h-full grid-cols-[1fr_auto_1fr] items-center">
          <nav aria-label="Main" className="hidden gap-8 lg:flex">
            {nav.map((n) => (
              <NavLink key={n.to} to={n.to} className={({ isActive }) =>
                `relative py-2 text-[0.95rem] after:absolute after:inset-x-0 after:bottom-1 after:h-px after:origin-left after:bg-ink after:transition-transform after:duration-500 after:ease-soft hover:after:scale-x-100 ${isActive ? 'after:scale-x-100' : 'after:scale-x-0'}`}>
                {n.label}
              </NavLink>
            ))}
          </nav>
          <button type="button" className={`${icon} -ml-2.5 lg:hidden`} aria-label="Open menu" aria-expanded={menu} onClick={() => setMenu(true)}><Menu size={22} strokeWidth={1.4} /></button>
          <Link to="/" aria-label="Pellea, home" className="font-display text-[2rem] font-semibold leading-none tracking-[-0.02em]">Pellea</Link>
          <div className="-mr-2.5 flex items-center justify-end">
            <button type="button" className={icon} aria-label="Search" onClick={onSearch}><Search size={20} strokeWidth={1.4} /></button>
            <Link to="/account" className={`${icon} max-sm:hidden`} aria-label="Account"><User size={20} strokeWidth={1.4} /></Link>
            <button type="button" className={`${icon} relative`} aria-label={`Open bag, ${count} ${count === 1 ? 'item' : 'items'}`} onClick={() => setOpen(true)}>
              <ShoppingBag size={20} strokeWidth={1.4} />
              {count > 0 && <span className="absolute right-0.5 top-0.5 grid h-4.5 min-w-4.5 place-items-center rounded-full bg-ink px-1 text-[0.68rem] font-semibold leading-none text-white">{count}</span>}
            </button>
          </div>
        </div>
      </header>
      <MobileMenu open={menu} close={() => setMenu(false)} />
    </>
  )
}

function MobileMenu({ open, close }: { open: boolean; close: () => void }) {
  const panel = useDialog(open, close)
  useScrollLock(open)
  return (
    <div ref={panel} role="dialog" aria-modal="true" aria-label="Menu" inert={!open} data-lenis-prevent
      className={`fixed inset-0 z-50 flex h-dvh flex-col overflow-y-auto bg-cream transition-[clip-path,visibility] duration-700 ease-soft lg:hidden ${open ? 'visible [clip-path:inset(0)]' : 'invisible [clip-path:inset(0_0_100%_0)]'}`}>
      <div className="wrap flex h-18 shrink-0 items-center justify-between">
        <span className="font-display text-[2rem] font-semibold leading-none tracking-[-0.02em]">Pellea</span>
        <button type="button" className={`${icon} -mr-2.5`} aria-label="Close menu" onClick={close}><X size={22} strokeWidth={1.4} /></button>
      </div>
      <nav aria-label="Mobile" className="wrap mt-8 flex flex-col">
        {nav.map((n, i) => (
          <Link key={n.to} to={n.to} onClick={close} style={{ transitionDelay: open ? `${180 + i * 60}ms` : '0ms' }}
            className={`border-b border-line py-4 font-display text-[2.6rem] font-medium leading-none transition-[opacity,translate] duration-700 ease-soft ${open ? '' : 'translate-y-6 opacity-0'}`}>{n.label}</Link>
        ))}
      </nav>
      <div className="wrap mt-auto flex gap-8 py-10">
        {[['Journal', '/journal'], ['Account', '/account'], ['Help', '/help']].map(([l, to]) => <Link key={to} to={to} className="link py-1" onClick={close}>{l}</Link>)}
      </div>
    </div>
  )
}
