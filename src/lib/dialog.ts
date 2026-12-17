import { useEffect, useRef } from 'react'

/** Escape to close, focus moves in on open, stays inside, and returns on close. */
export function useDialog(open: boolean, close: () => void) {
  const ref = useRef<HTMLDivElement>(null)
  const closeRef = useRef(close)
  closeRef.current = close
  useEffect(() => {
    if (!open) return
    const before = document.activeElement as HTMLElement | null
    const items = () => Array.from(ref.current?.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),input,select,textarea') ?? []).filter((e) => e.offsetParent !== null)
    const t = window.setTimeout(() => (ref.current?.querySelector<HTMLElement>('[data-autofocus]') ?? items()[0])?.focus({ preventScroll: true }), 60)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeRef.current()
      if (e.key !== 'Tab') return
      const f = items()
      if (!f.length) return
      const first = f[0], last = f[f.length - 1]
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
    }
    document.addEventListener('keydown', onKey)
    return () => { window.clearTimeout(t); document.removeEventListener('keydown', onKey); before?.focus?.({ preventScroll: true }) }
  }, [open])
  return ref
}
