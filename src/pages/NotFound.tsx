import { Page } from '../components/Page'
import { ButtonLink } from '../components/ui'

export default function NotFound() {
  return (
    <Page title="Page not found">
      <div className="wrap flex min-h-[70vh] flex-col items-start justify-center py-20">
        <h1 className="max-w-[12ch] text-hero">This page isn’t on the shelf</h1>
        <p className="mt-6 max-w-[44ch] text-lead text-stone-deep">The link may be old or mistyped. All six products are one click away.</p>
        <ButtonLink to="/shop" className="mt-9">Shop all products</ButtonLink>
      </div>
    </Page>
  )
}
