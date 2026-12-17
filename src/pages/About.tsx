import { Page } from '../components/Page'
import { ButtonLink, Img } from '../components/ui'

const values = [
  { t: 'Say the number', d: 'If an active matters enough to mention, its strength goes on the front of the pack.' },
  { t: 'Make fewer things', d: 'We add a product only when the range can’t do a job without it. So far that has happened six times.' },
  { t: 'Design for every tone', d: 'Textures and filters are checked on deep, medium and fair skin before anything is approved.' },
  { t: 'Waste less', d: 'Glass where it protects the formula, recyclable tubes where it doesn’t, and no outer box you didn’t need.' },
]

export default function About() {
  return (
    <Page title="About">
      <section className="wrap pb-14 pt-12 md:pb-20 md:pt-20">
        <h1 data-lines className="max-w-[13ch] text-hero">Started in a clinic, not a boardroom</h1>
      </section>
      <div data-unveil className="aspect-4/5 overflow-hidden md:aspect-21/9">
        <div data-drift className="h-[112%] -translate-y-[5%]"><Img name="row" alt="The Pellea range in a row on a travertine ledge" widths={[1200, 2400]} ratio={[2, 1]} eager className="object-[45%_50%]" /></div>
      </div>
      <section className="section">
        <div className="wrap grid gap-x-16 gap-y-12 lg:grid-cols-[5fr_7fr]">
          <h2 data-lines className="max-w-[13ch] text-title">The question we kept hearing</h2>
          <div data-rise className="max-w-[60ch] space-y-6 text-lead text-stone-deep">
            <p>“Which of these should I actually be using?” Patients would tip a bag of bottles onto the desk and ask. Most labels couldn’t help. They named a dozen ingredients and the amount of none.</p>
            <p>So a small group of dermatologists and a cosmetic chemist set out to make the short list they wished they could hand over: wash, protect, moisturize, and three well-studied actives at honest strengths.</p>
            <p>The name comes from <span lang="la">pellis</span>, the Latin word for skin. The large number on each pack is the answer to the question on the desk.</p>
          </div>
        </div>
      </section>
      <section className="bg-sand">
        <div className="grid lg:grid-cols-[5fr_7fr]">
          <div data-unveil className="aspect-4/5 overflow-hidden lg:aspect-auto lg:min-h-[44rem]"><div data-drift className="h-[112%] -translate-y-[5%]"><Img name="photo-jar" alt="A smiling woman dipping a finger into a jar of white cream" widths={[640, 960]} sizes="(min-width:1024px) 42vw, 100vw" className="object-[62%_50%]" /></div></div>
          <div className="flex flex-col justify-center px-[clamp(1.25rem,7vw,8rem)] py-20">
            <h2 data-lines className="max-w-[15ch] text-title">Led by dermatologists, on purpose</h2>
            <div data-rise className="mt-8 max-w-[52ch] space-y-5 text-lead text-stone-deep">
              <p>Our clinical board chooses what we make and has the final say on strength, testing and every claim we print. Marketing can ask for a bigger number. It can’t have one.</p>
              <p>They also keep their day jobs. Spending most of the week with real skin is the best research department we could have.</p>
            </div>
            <div data-rise className="mt-10"><ButtonLink to="/science" look="outline">How we formulate</ButtonLink></div>
          </div>
        </div>
      </section>
      <section className="section">
        <div className="wrap">
          <h2 data-lines className="max-w-[14ch] text-title">Four things we hold to</h2>
          <dl className="mt-14 grid gap-x-16 md:grid-cols-2">
            {values.map((v) => <div key={v.t} data-rise className="border-t border-line py-8"><dt className="font-display text-heading font-medium">{v.t}</dt><dd className="mt-3 max-w-[48ch] text-stone-deep">{v.d}</dd></div>)}
          </dl>
          <div className="mt-10"><ButtonLink to="/shop">Shop the range</ButtonLink></div>
        </div>
      </section>
    </Page>
  )
}
