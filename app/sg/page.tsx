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
      drawing="scene-singapore"
      alt="A depot, delivery vans and a customer site in front of a screen showing each team's jobs for the day"
      notes={[
        {
          // IRAS phases this in from 2028 to April 2031. Check it again before each update.
          title: 'Ready for InvoiceNow',
          text: 'IRAS is extending InvoiceNow to all GST-registered businesses by April 2031. We plan your invoicing so it is ready when your date arrives.',
        },
        {
          title: 'Customers pay how they like',
          text: 'PayNow, cards and e-wallets, through the payment provider that suits you.',
        },
        {
          title: 'Know who changed what',
          text: 'Access by role and a history of every change, so data protection questions have an answer.',
        },
        {
          title: 'Quoted in Singapore dollars',
          text: 'The scope and the price are in writing before any work starts.',
        },
      ]}
      currency="SGD"
    />
  )
}
