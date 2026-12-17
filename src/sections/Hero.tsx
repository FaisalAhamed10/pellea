import { useRef } from 'react'
import { Link } from 'react-router-dom'
import { ButtonLink } from '../components/ui'
import { gsap, reducedMotion, useGSAP } from '../lib/motion'

const src = (n: string) => `${import.meta.env.BASE_URL}images/${n}.webp`

export function Hero() {
  const ref = useRef<HTMLElement>(null)
  useGSAP(() => {
    if (reducedMotion()) return
    gsap.from('.hero-pic img', { scale: 1.09, duration: 2.4, ease: 'power2.out' })
    gsap.to('.hero-pic', { yPercent: 9, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top top', end: 'bottom top', scrub: true } })
  }, { scope: ref })
  return (
    <section ref={ref} className="relative flex flex-col overflow-hidden bg-[#dacbb7] md:block md:h-[calc(100svh-2.5rem)] md:min-h-[36rem]">
      <div className="hero-pic order-2 aspect-6/7 w-full md:absolute md:inset-0 md:aspect-auto">
        <picture>
          <source media="(max-width: 767px)" srcSet={`${src('hero-m-720')} 720w, ${src('hero-m-1200')} 1200w`} sizes="100vw" width={1200} height={1400} />
          <img src={src('hero-1600')} srcSet={`${src('hero-1600')} 1600w, ${src('hero-2560')} 2560w`} sizes="100vw" width={2560} height={1440}
            alt="The six Pellea products arranged on travertine blocks in morning sun, each with its active strength printed on the front"
            fetchPriority="high" className="h-full w-full object-cover object-[70%_60%]" />
        </picture>
      </div>
      <div className="wrap relative z-10 order-1 pb-4 pt-28 md:flex md:h-full md:flex-col md:justify-center md:pb-0 md:pt-10">
        <h1 data-lines data-delay="0.15" className="max-w-[11ch] text-hero">Skincare that shows its working</h1>
        <p data-rise data-delay="0.55" className="mt-6 max-w-[34ch] text-lead md:mt-8 md:max-w-[31ch]">Six essentials, formulated by dermatologists. The strength of every active is printed on the front.</p>
        <div data-rise data-delay="0.7" className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4 md:mt-10">
          <ButtonLink to="/shop">Shop now</ButtonLink>
          <Link to="/science" className="link font-medium decoration-ink">How we formulate</Link>
        </div>
      </div>
    </section>
  )
}
