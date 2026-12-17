import { Page } from '../components/Page'
import { Hero } from '../sections/Hero'
import { Routine } from '../sections/Routine'
import { Bestsellers, Closing, JournalPreview, Philosophy, Science } from '../sections/Editorial'
import { Ingredients } from '../sections/Ingredients'
import { ConcernFinder } from '../sections/ConcernFinder'
import { Formulation } from '../sections/Formulation'
import { Reviews } from '../sections/Reviews'

export default function Home() {
  return (
    <Page title="Pellea">
      <Hero />
      <Routine />
      <Philosophy />
      <Science />
      <Ingredients />
      <Bestsellers />
      <ConcernFinder />
      <Formulation />
      <Reviews />
      <JournalPreview />
      <Closing />
    </Page>
  )
}
