import { Drawing, type DrawingName } from './drawing'
import { QuoteForm } from './quote-form'
import { Headline, NotAnAgency, ServiceSchedule, TrustedBy, WhatHappensNext } from './sections'
import { Shell } from './shell'
import type { Currency } from '@/lib/quote'
import { EMAIL } from '@/lib/site'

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
              <a className="strong" href={`mailto:${EMAIL}`}>
                Contact us
              </a>
            </div>
          </div>
          <Drawing name={content.drawing} alt={content.alt} eager />
        </div>
      </section>

      <TrustedBy />

      <section className="sec sheet">
        <div className="w">
          <div className="top">
            <h2>What changes for you</h2>
            <p className="lead">Start with one. The next can be added later and will share the same data.</p>
          </div>
          <ServiceSchedule />
        </div>
      </section>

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

      <section className="sec">
        <div className="w ask">
          <div className="ask-notes">
            <h2>Request a quote</h2>
            <p className="lead">
              Get a rough price and timeline for what you want to build. The more you tell us, the closer the estimate.
            </p>
            <WhatHappensNext />
            <Drawing className="wide-only" name="step-talk" alt="Two people at a table on an empty plot" />
          </div>
          <QuoteForm currency={content.currency} phoneFirst={content.phoneFirst} />
        </div>
      </section>
    </Shell>
  )
}
