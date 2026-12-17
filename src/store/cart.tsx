import { createContext, useContext, useEffect, useMemo, useReducer, useState, type ReactNode } from 'react'
import { bySlug, type Product, type Size } from '../data/products'

export interface Line { slug: string; size: string; qty: number }
interface State { lines: Line[]; code: string | null }
type Action =
  | { type: 'add' | 'qty'; slug: string; size: string; qty: number }
  | { type: 'remove'; slug: string; size: string }
  | { type: 'code'; code: string | null }
  | { type: 'clear' }

const KEY = 'pellea.cart.v1'
export const MAX_QTY = 10
export const FREE_SHIPPING = 4999
export const STANDARD_SHIPPING = 199
export const EXPRESS_SHIPPING = 499
export const CODES: Record<string, number> = { PELLEA10: 0.1 }

const same = (l: Line, a: { slug: string; size: string }) => l.slug === a.slug && l.size === a.size
const clamp = (n: number) => Math.min(MAX_QTY, Math.max(1, Math.round(n) || 1))

function reducer(s: State, a: Action): State {
  switch (a.type) {
    case 'add':
      return s.lines.some((l) => same(l, a))
        ? { ...s, lines: s.lines.map((l) => (same(l, a) ? { ...l, qty: clamp(l.qty + a.qty) } : l)) }
        : { ...s, lines: [...s.lines, { slug: a.slug, size: a.size, qty: clamp(a.qty) }] }
    case 'qty':
      return { ...s, lines: s.lines.map((l) => (same(l, a) ? { ...l, qty: clamp(a.qty) } : l)) }
    case 'remove':
      return { ...s, lines: s.lines.filter((l) => !same(l, a)) }
    case 'code':
      return { ...s, code: a.code }
    case 'clear':
      return { lines: [], code: null }
  }
}

/** Storage is user-editable, so drop anything that no longer matches the catalogue. */
function load(): State {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? 'null')
    const lines: Line[] = (Array.isArray(raw?.lines) ? raw.lines : [])
      .filter((l: Line) => bySlug(l?.slug)?.sizes.some((z) => z.label === l.size))
      .map((l: Line) => ({ slug: l.slug, size: l.size, qty: clamp(l.qty) }))
    return { lines, code: Object.hasOwn(CODES, raw?.code) ? raw.code : null }
  } catch {
    return { lines: [], code: null }
  }
}

export interface FullLine extends Line { product: Product; sizeInfo: Size; total: number }

function useCartValue() {
  const [state, dispatch] = useReducer(reducer, undefined, load)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    try { localStorage.setItem(KEY, JSON.stringify(state)) } catch { /* private mode: the bag lasts for the visit */ }
  }, [state])

  return useMemo(() => {
    const lines: FullLine[] = state.lines.map((l) => {
      const product = bySlug(l.slug)!
      const sizeInfo = product.sizes.find((z) => z.label === l.size)!
      return { ...l, product, sizeInfo, total: sizeInfo.price * l.qty }
    })
    const subtotal = lines.reduce((n, l) => n + l.total, 0)
    const discount = state.code ? Math.round(subtotal * CODES[state.code]) : 0
    const shipping = !lines.length || subtotal - discount >= FREE_SHIPPING ? 0 : STANDARD_SHIPPING
    return {
      lines, subtotal, discount, shipping,
      count: lines.reduce((n, l) => n + l.qty, 0),
      code: state.code,
      open, setOpen,
      add: (slug: string, size: string, qty = 1) => { dispatch({ type: 'add', slug, size, qty }); setOpen(true) },
      setQty: (slug: string, size: string, qty: number) => dispatch({ type: 'qty', slug, size, qty }),
      remove: (slug: string, size: string) => dispatch({ type: 'remove', slug, size }),
      applyCode: (input: string) => {
        const code = input.trim().toUpperCase()
        if (!Object.hasOwn(CODES, code)) return false
        dispatch({ type: 'code', code })
        return true
      },
      clearCode: () => dispatch({ type: 'code', code: null }),
      clear: () => dispatch({ type: 'clear' }),
    }
  }, [state, open])
}

const CartContext = createContext<ReturnType<typeof useCartValue> | null>(null)
export function CartProvider({ children }: { children: ReactNode }) {
  return <CartContext.Provider value={useCartValue()}>{children}</CartContext.Provider>
}
export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used inside CartProvider')
  return ctx
}

/* Demo orders live only in this browser. No personal details are stored. */
export interface DemoOrder { id: string; date: string; total: number; items: { name: string; size: string; qty: number }[] }
const ORDERS = 'pellea.orders.v2'
export function getOrders(): DemoOrder[] {
  try { const v = JSON.parse(localStorage.getItem(ORDERS) ?? '[]'); return Array.isArray(v) ? v : [] } catch { return [] }
}
export function saveOrder(o: DemoOrder) {
  try { localStorage.setItem(ORDERS, JSON.stringify([o, ...getOrders()].slice(0, 10))) } catch { /* ignore */ }
}
