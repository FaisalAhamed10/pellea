import { Page } from '../components/Page'
import { Accordion } from '../components/ui'
import { money } from '../lib/format'
import { EXPRESS_SHIPPING, FREE_SHIPPING, STANDARD_SHIPPING } from '../store/cart'

const block = 'scroll-mt-24 grid gap-x-16 gap-y-6 border-t border-line py-14 lg:grid-cols-[5fr_7fr]'
export default function Help() {
  return (
    <Page title="Help">
      <div className="wrap pb-16 pt-12 md:pt-20">
        <h1 data-lines className="mb-14 text-hero">Help</h1>
        <section id="shipping" className={block}>
          <h2 className="text-title">Shipping and returns</h2>
          <div className="max-w-[60ch] space-y-5 text-lead text-stone-deep">
            <p>Standard delivery takes 3 to 5 working days and costs {money(STANDARD_SHIPPING)}, or nothing on orders over {money(FREE_SHIPPING)}. Express takes 1 to 2 working days and costs {money(EXPRESS_SHIPPING)}.</p>
            <p>If something doesn’t suit your skin, send it back within 60 days for a refund, even if you’ve opened it.</p>
          </div>
        </section>
        <section id="questions" className={block}>
          <h2 className="text-title">Questions</h2>
          <Accordion items={[
            { title: 'Where should I start?', body: 'A cleanser, a moisturizer and a sunscreen. Use those for a month before adding a serum, so you can tell what each one does.' },
            { title: 'Can I use everything together?', body: 'You can, but not all at once. Keep vitamin C for the morning and retinol for the evening, and introduce one product every two weeks.' },
            { title: 'How do I patch test?', body: 'Apply a little to your inner arm once a day for three days. If nothing happens, try it on your face. If it stings or turns red, rinse and stop.' },
            { title: 'Are the products fragrance-free?', body: 'Yes, all six. Any scent you notice comes from the ingredients themselves.' },
          ]} />
        </section>
        <section id="contact" className={block}>
          <h2 className="text-title">Contact</h2>
          <p className="max-w-[60ch] text-lead text-stone-deep">This is a concept store, so there is no support team behind it. A live version would list an email address, opening hours and a contact form here.</p>
        </section>
        <section id="privacy" className={block}>
          <h2 className="text-title">Privacy</h2>
          <p className="max-w-[60ch] text-lead text-stone-deep">Your bag and demo orders are saved in this browser only. Addresses and emails you type are never stored or sent anywhere. The site uses no cookies and no tracking.</p>
        </section>
      </div>
    </Page>
  )
}
