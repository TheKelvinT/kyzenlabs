import Link from 'next/link'
import { Drawing, type DrawingName } from './drawing'
import { QuoteForm } from './quote-form'
import { Faq, Headline, NotAnAgency, TrustedBy, WhatChanges, WhatHappensNext } from './sections'
import { Shell } from './shell'
import type { Currency } from '@/lib/quote'
import { GENERAL_QUESTIONS } from '@/lib/services'

export type CountryContent = {
  lang: string
  country: string
  people: string
  drawing: DrawingName
  alt: string
  notes: { title: string; text: string }[]
  currency: Currency
  phoneFirst?: boolean
}

export function CountryPage(content: CountryContent) {
  return (
    <Shell lang={content.lang}>
      <section className="page-head">
        <div className="w">
          <div className="text">
            <Headline />
            <p className="lead">
              Websites, business systems and AI automation for {content.people} companies, made by the senior engineers
              you talk to.
            </p>
            <div className="actions">
              <a className="btn" href="#quote">
                Request a quote
              </a>
              <Link className="btn alt" href="/book-a-call">
                Book a call
              </Link>
            </div>
          </div>
          <Drawing name={content.drawing} alt={content.alt} eager />
        </div>
      </section>

      <TrustedBy />

      <WhatChanges scene={content.drawing === 'scene-singapore' ? 'scene-malaysia' : undefined} />

      <NotAnAgency />

      <section className="sec sheet">
        <div className="w">
          <div className="top">
            <h2>Whatever we build, it fits how {content.country} works</h2>
            <p className="lead">Local details we plan for from the start, whichever service you choose.</p>
          </div>
          <ul className="local">
            {content.notes.map((note) => (
              <li key={note.title}>
                <h3>{note.title}</h3>
                <p>{note.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Faq
        items={GENERAL_QUESTIONS}
        drawing="step-build"
        alt="A crane lowering an orange block onto a half-built building"
      />

      <section className="sec sheet">
        <div className="w ask">
          <div className="ask-notes">
            <h2>Request a quote</h2>
            <p className="lead">
              Get a rough price and timeline for what you want to build. The more you tell us, the closer the estimate.
            </p>
            <WhatHappensNext />
            <p>
              Rather talk first?{' '}
              <Link className="strong" href="/book-a-call">
                Book a call
              </Link>
            </p>
            <Drawing className="wide-only" name="step-talk" alt="Two people at a table on an empty plot" />
          </div>
          <QuoteForm currency={content.currency} phoneFirst={content.phoneFirst} />
        </div>
      </section>
    </Shell>
  )
}
