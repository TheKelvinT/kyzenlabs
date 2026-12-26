import type { Metadata } from 'next'
import Link from 'next/link'
import { Drawing } from '@/components/drawing'
import { QuoteForm } from '@/components/quote-form'
import { WhatHappensNext } from '@/components/sections'
import { Shell } from '@/components/shell'
import { EMAIL, WHATSAPP_LINK } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Get in touch',
  description: 'Ask a question, or get a rough price and timeline for what you want to build. An engineer replies to you directly.',
  alternates: { canonical: '/contact' },
}

export default function Contact() {
  return (
    <Shell>
      <section className="page-head">
        <div className="w ask">
          <div className="ask-notes">
            <h1>Get in touch</h1>
            <p className="lead">
              Ask a question, or get a rough price and timeline for what you want to build. The more you tell us, the closer
              the estimate.
            </p>
            <WhatHappensNext />
            <div>
              <h3>Rather talk first?</h3>
              <p>
                <Link href="/book-a-call">Book a call</Link>, <a href={WHATSAPP_LINK} data-umami-event="WhatsApp click">WhatsApp us</a> or email{' '}
                <a href={`mailto:${EMAIL}`} data-umami-event="Email click">{EMAIL}</a>
              </p>
            </div>
            <Drawing className="wide-only" name="step-talk" alt="Two people at a table on an empty plot" />
          </div>
          <QuoteForm />
        </div>
      </section>
    </Shell>
  )
}
