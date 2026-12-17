import { Page } from '../components/Page'
import { Accordion, ButtonLink, Img } from '../components/ui'
import { Formulation } from '../sections/Formulation'

const standards = [
  { t: 'We always use', items: ['Actives with published human studies', 'Strengths taken from that research', 'Stable forms, in packaging that protects them', 'Preservatives, because spoiled cream is worse'] },
  { t: 'We leave out', items: ['Added fragrance and essential oils', 'Drying alcohols high on the list', 'Abrasive scrubs', 'Dyes added only for looks'] },
]
const steps = [
  { t: 'A question from clinic', d: 'Every product starts with something patients ask for often, and can’t easily find. If a good answer already exists at a fair price, we tell people to buy that.' },
  { t: 'A reading list', d: 'We gather the published human studies, set aside the weak ones and note the dose, the form and how long results took.' },
  { t: 'A formula, many times over', d: 'Most go through dozens of versions. We are looking for the point where the dose is right and the texture makes you want to use it.' },
  { t: 'Skin, then time', d: 'Patch testing under dermatologist supervision comes first, then weeks of daily wear by people with different skin types and tones.' },
]

export default function Science() {
  return (
    <Page title="Our Science">
      <section className="wrap grid items-end gap-x-16 gap-y-12 pb-20 pt-12 md:pt-20 lg:grid-cols-[7fr_5fr] lg:pb-28">
        <div>
          <h1 data-lines className="max-w-[10ch] text-hero">Read the study, not the headline</h1>
          <p data-rise data-delay="0.2" className="mt-8 max-w-[48ch] text-lead text-stone-deep">Pellea is led by dermatologists who still see patients. That keeps us honest about what a cream can do, and about when you need a doctor instead.</p>
        </div>
        <div data-unveil className="aspect-4/5 overflow-hidden"><div data-drift className="h-[112%] -translate-y-[5%]"><Img name="photo-dropper" alt="Serum applied to a woman’s cheek from a glass dropper" widths={[640, 960]} sizes="(min-width:1024px) 40vw, 100vw" eager className="object-[30%_50%]" /></div></div>
      </section>

      <section className="section bg-ink text-cream">
        <div className="wrap">
          <h2 data-lines className="max-w-[16ch] text-title">How a formula gets made</h2>
          <ol className="mt-14 grid gap-x-16 md:grid-cols-2">
            {steps.map((s, i) => (
              <li key={s.t} data-rise className="grid grid-cols-[4.5rem_1fr] border-t border-cream/25 py-9">
                <span className="numeral text-[3.4rem] text-clay">{i + 1}</span>
                <div><h3 className="text-heading">{s.t}</h3><p className="mt-3 max-w-[44ch] text-cream/85">{s.d}</p></div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Formulation />

      <section className="bg-sand">
        <div className="grid lg:grid-cols-[7fr_5fr]">
          <div className="section px-[clamp(1.25rem,4vw,4rem)]">
            <h2 data-lines className="max-w-[14ch] text-title">What goes in, and what stays out</h2>
            <div className="mt-12 grid gap-12 sm:grid-cols-2">
              {standards.map((s) => (
                <div key={s.t} data-rise>
                  <h3 className="text-heading">{s.t}</h3>
                  <ul className="mt-4">{s.items.map((x) => <li key={x} className="border-t border-[#cfc4b4] py-3.5">{x}</li>)}</ul>
                </div>
              ))}
            </div>
          </div>
          <div data-unveil className="aspect-4/5 overflow-hidden lg:aspect-auto"><div data-drift className="h-[112%] -translate-y-[5%]"><Img name="tex-vitc" alt="Drops of amber vitamin C serum on a pale surface" sizes="(min-width:1024px) 42vw, 100vw" /></div></div>
        </div>
      </section>

      <section className="section">
        <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-[5fr_7fr]">
          <h2 data-lines className="max-w-[12ch] text-title">Where we draw the line</h2>
          <div>
            <Accordion openFirst items={[
              { title: 'Skincare is not medicine', body: 'Our products are cosmetics. They can help skin look and feel better. They do not diagnose, treat or cure any condition.' },
              { title: 'When to see a dermatologist', body: 'Persistent acne, a rash that won’t settle, or any mole that is new or changing deserves an appointment, not a serum.' },
              { title: 'How long results take', body: 'Hydration shows in days. Tone and texture usually need eight to twelve weeks of steady use. Be wary of anyone promising faster.' },
              { title: 'Animal testing', body: 'We don’t test finished products or ingredients on animals, and we don’t ask others to do it for us.' },
            ]} />
            <div className="mt-10"><ButtonLink to="/shop">Shop the range</ButtonLink></div>
          </div>
        </div>
      </section>
    </Page>
  )
}
