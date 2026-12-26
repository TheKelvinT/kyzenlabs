import type { Metadata } from 'next'
import { CountryPage } from '@/components/country-page'
import { homeLanguages } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Business systems, websites and automation in Singapore',
  description:
    'Business systems, websites and automation for Singapore companies, with InvoiceNow and PayNow. You deal directly with the senior engineer who builds yours.',
  alternates: { canonical: '/sg', languages: homeLanguages },
}

export default function Singapore() {
  return (
    <CountryPage
      lang="en-SG"
      country="Singapore"
      people="Singapore"
      headline="Run the day without chasing updates."
      drawing="scene-singapore"
      alt="A depot, delivery vans and a customer site in front of a screen showing each team's jobs for the day"
      notes={[
        {
          // IRAS phases this in from 2028 to April 2031. Check it again before each update.
          title: 'InvoiceNow',
          text: 'IRAS is extending InvoiceNow to all GST-registered businesses by April 2031. We plan your invoicing so it is ready when your date arrives.',
        },
        {
          title: 'Local payments',
          text: 'PayNow, cards and e-wallets, through the payment provider that suits you.',
        },
        {
          title: 'Clear records',
          text: 'Access by role, and a history of who changed what, so data protection questions have an answer.',
        },
        {
          title: 'Priced in Singapore dollars',
          text: 'You see the scope and the price in writing before any work starts.',
        },
      ]}
      currency="SGD"
    />
  )
}
