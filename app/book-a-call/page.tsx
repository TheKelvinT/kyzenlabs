import type { Metadata } from 'next'
import Link from 'next/link'
import { CallForm } from '@/components/call-form'
import { Drawing } from '@/components/drawing'
import { Shell } from '@/components/shell'

export const metadata: Metadata = {
  title: 'Book a call',
  description: 'Talk to a senior engineer about what you want to fix or build. Pick a day and we will confirm the time.',
  alternates: { canonical: '/book-a-call' },
}

export default function BookACall() {
  return (
    <Shell>
      <section className="page-head">
        <div className="w ask">
          <div className="ask-notes">
            <h1>Book a call</h1>
            <p className="lead">
              Talk to a senior engineer about what you want to fix or build. You don&rsquo;t need to prepare anything.
            </p>
            <div>
              <h3>What happens next</h3>
              <ol className="next">
                <li>You tell us a day that suits you.</li>
                <li>An engineer messages you to agree the time.</li>
                <li>You leave with an honest view on whether to build.</li>
              </ol>
            </div>
            <p>
              Know what you need?{' '}
              <Link className="strong" href="/contact">
                Request a quote
              </Link>
            </p>
            <Drawing className="wide-only" name="step-talk" alt="Two people at a table on an empty plot" />
          </div>
          <CallForm />
        </div>
      </section>
    </Shell>
  )
}
