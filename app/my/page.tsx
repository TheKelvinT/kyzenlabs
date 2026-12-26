import type { Metadata } from 'next'
import { CountryPage } from '@/components/country-page'
import { homeLanguages } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Business systems, websites and automation in Malaysia',
  description:
    'Business systems, websites and automation for Malaysian companies, with e-Invoice, FPX and DuitNow. You deal directly with the senior engineer who builds yours.',
  alternates: { canonical: '/my', languages: homeLanguages },
}

export default function Malaysia() {
  return (
    <CountryPage
      lang="en-MY"
      country="Malaysia"
      people="Malaysian"
      headline="See every outlet from one screen."
      drawing="scene-malaysia"
      alt="Three shophouse outlets in front of a screen showing sales and stock for each one"
      notes={[
        {
          // LHDN raised the threshold to RM3 million in 2026. Check it again before each update.
          title: 'e-Invoice',
          text: 'If your yearly sales are RM3 million or more, LHDN requires e-invoices through MyInvois. We can connect your system so nobody types an invoice twice.',
        },
        {
          title: 'Local payments',
          text: 'FPX, DuitNow QR, cards and e-wallets, through the payment provider that suits you.',
        },
        { title: 'WhatsApp first', text: 'Orders, bookings and reminders in the chat your customers already use.' },
        { title: 'Priced in ringgit', text: 'You see the scope and the price in writing before any work starts.' },
      ]}
      currency="MYR"
      phoneFirst
    />
  )
}
