import { gsap, reducedMotion } from './motion'

/* Every product, in routine order: [image, strength, unit, name]. */
const frames = [
  ['cleanser', '5', '%', 'Glycerin'],
  ['vitc', '15', '%', 'Vitamin C'],
  ['niac', '10', '%', 'Niacinamide'],
  ['barrier', '3', '%', 'Ceramides'],
  ['spf', '50', '', 'SPF'],
  ['night', '0.3', '%', 'Retinol'],
]
const STEP = 310
const SOFT = 'cubic-bezier(.22, .8, .26, 1)'
const CURTAIN = 'cubic-bezier(.76, 0, .18, 1)'

const wait = (ms: number) => new Promise<void>((r) => window.setTimeout(r, ms))
const atMost = (p: Promise<unknown>, ms: number) => Promise.race([p.catch(() => undefined), wait(ms)])

const file = (img: string, w: number) => `${import.meta.env.BASE_URL}images/pack-${img}-${w}.webp`

function build(el: HTMLElement) {
  const roll = (cls: string, cells: string[]) =>
    `<div class="pl-roll ${cls}"><div class="pl-track">${cells.map((c) => `<span>${c}</span>`).join('')}</div></div>`
  el.insertAdjacentHTML('beforeend', `
    <div class="pl-word">Pellea</div>
    ${roll('pl-num', frames.map(([, n, u]) => `${n}<small>${u}</small>`))}
    <div class="pl-win">${frames.map(([img]) => `<img alt="" decoding="sync" sizes="(max-width: 767px) 68vw, 30vw" srcset="${file(img, 480)} 480w, ${file(img, 960)} 960w">`).join('')}</div>
    ${roll('pl-name', frames.map((f) => f[3]))}`)
  const one = <T extends HTMLElement>(s: string) => el.querySelector<T>(s)!
  return { bg: one('.pl-bg'), word: one('.pl-word'), num: one('.pl-num'), win: one('.pl-win'), name: one('.pl-name'), shots: [...el.querySelectorAll('img')], tracks: [...el.querySelectorAll<HTMLElement>('.pl-track')] }
}

/** A full-screen sheet with a rectangular hole. Vertex counts match, so the hole can be animated. */
const sheet = (l: number, t: number, r: number, b: number) => {
  // Overshoot the edges: a phone's address bar can resize the screen mid-animation.
  const W = window.innerWidth + 50, H = window.innerHeight + 250
  return `polygon(evenodd, 0px 0px, ${W}px 0px, ${W}px ${H}px, 0px ${H}px, 0px 0px, ${l}px ${t}px, ${r}px ${t}px, ${r}px ${b}px, ${l}px ${b}px, ${l}px ${t}px)`
}

/**
 * The six packs pass through a window while the page loads behind it, then the
 * window opens until it is the page. Keeps cycling if loading is slow; a tap
 * or key press skips ahead. GSAP is held so the hero entrance isn't wasted.
 */
export async function runPreloader() {
  const el = document.getElementById('preloader')
  if (!el) return
  if (document.documentElement.classList.contains('skip-preloader') || reducedMotion()) return el.remove()

  gsap.globalTimeline.pause()
  // A refresh part-way down the page should still open onto the top.
  history.scrollRestoration = 'manual'
  window.scrollTo(0, 0)
  let skipped = false
  const skip = () => { skipped = true }
  window.addEventListener('click', skip)
  window.addEventListener('keydown', skip)

  try {
    const ui = build(el)
    const face = '"Cormorant Garamond Variable"'
    await atMost(Promise.all([document.fonts.load(`500 64px ${face}`), document.fonts.load(`600 64px ${face}`), ...ui.shots.map((i) => i.decode())]), 2500)

    let ready = false
    const hero = document.querySelector<HTMLImageElement>('main img[fetchpriority="high"]')
    void atMost(Promise.all([document.fonts.ready, hero?.decode()]), 6000).then(() => { ready = true })

    // The wordmark sits exactly over the header's, so it never appears to move.
    const logo = document.querySelector('header a[aria-label="Pellea, home"]')?.getBoundingClientRect()
    if (logo) ui.word.style.top = `${logo.top}px`
    el.classList.add('is-open')
    ui.win.animate([{ clipPath: 'inset(50% 0 50% 0)' }, { clipPath: 'inset(0)' }], { duration: 700, easing: CURTAIN, fill: 'both' })
    await wait(620)

    let last: Animation | undefined
    for (let i = 1; !skipped && (i < frames.length || !ready); i++) {
      const n = i % frames.length
      const shot = ui.shots[n]
      shot.style.zIndex = String(i + 1)
      last = shot.animate([{ clipPath: 'inset(100% 0 0 0)', transform: 'scale(1.18)' }, { clipPath: 'inset(0)', transform: 'none' }], { duration: STEP + 160, easing: SOFT, fill: 'both' })
      await atMost(last.ready, 120) // number and picture start on the same frame
      ui.tracks.forEach((t) => { t.style.transform = `translateY(${(-100 * n) / frames.length}%)` })
      await wait(STEP)
    }
    if (!skipped) { if (last) await atMost(last.finished, 500); await wait(160) }

    const r = ui.win.getBoundingClientRect()
    const open = { duration: 1150, easing: CURTAIN, fill: 'both' } as const
    ui.bg.animate([{ clipPath: sheet(r.left, r.top, r.right, r.bottom) }, { clipPath: sheet(0, 0, window.innerWidth + 50, window.innerHeight + 250) }], open)
    ui.win.animate([{ clipPath: 'inset(0)' }, { clipPath: 'inset(0 0 100% 0)' }], { duration: 620, easing: CURTAIN, fill: 'both' })
    el.classList.add('is-leaving')
    await wait(480)
  } finally {
    try { sessionStorage.setItem('pellea.loaded', '1') } catch { /* private mode */ }
    window.removeEventListener('click', skip)
    window.removeEventListener('keydown', skip)
    gsap.globalTimeline.resume()
    history.scrollRestoration = 'auto'
    el.style.pointerEvents = 'none'
    window.setTimeout(() => el.remove(), 900)
  }
}
