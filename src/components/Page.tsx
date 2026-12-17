import { useEffect, type ReactNode } from 'react'
import { usePageMotion } from '../lib/motion'

/** Every route renders inside Page: it sets the title and wires the data-* motion attributes. */
export function Page({ title, children }: { title: string; children: ReactNode }) {
  const ref = usePageMotion<HTMLDivElement>()
  useEffect(() => { document.title = title === 'Pellea' ? 'Pellea | Dermatologist-led skincare' : `${title} | Pellea` }, [title])
  return <div ref={ref}>{children}</div>
}
