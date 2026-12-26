import type { Metadata } from 'next'
import { Drawing } from '@/components/drawing'
import { QuoteCall } from '@/components/sections'
import { Shell } from '@/components/shell'

export const metadata: Metadata = {
  title: 'About us',
  description:
    'Kyzen Labs is a team of senior engineers and designers. The person who hears your problem is the one who designs and builds the answer.',
  alternates: { canonical: '/about' },
}

const UPDATE = [
  ['Finished', 'Staff can receive a delivery on their phone. You can try it now on the test site.'],
  ['Next week', 'Low-stock warnings, and moving stock between branches.'],
  [
    'Running late',
    "The supplier list import is two days behind. The file had duplicates, so we're cleaning it first.",
  ],
  ['Your decision', 'Should branch managers see cost prices? Yes or no is enough.'],
]

export default function About() {
  return (
    <Shell>
      <section className="page-head">
        <div className="w">
          <div className="text">
            <h1>The people you meet are the people who build.</h1>
            <p className="lead">
              Kyzen Labs is a team of senior engineers and designers. We like working out why something is harder than it
              should be, and we do it for businesses in any industry.
            </p>
          </div>
          <Drawing name="step-build" alt="A crane lowering an orange block onto a half-built building" eager />
        </div>
      </section>

      <section className="sec sheet">
        <div className="w two">
          <h2>Why we work this way</h2>
          <div className="stack story">
            <p className="lead">
              Kyzen Labs is run by engineers. The person who hears your problem is the one who designs and builds the
              answer, so nothing gets lost between a sales call and the work.
            </p>
            <p className="lead">
              We plan software the way a builder plans a house. We agree what it&rsquo;s for, draw it, then build it in
              stages you can look at.
            </p>
            <p className="lead">
              The name comes from kaizen, the Japanese word for steady improvement. We build one useful part, get it
              into daily use, and improve from there.
            </p>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="w two">
          <div className="stack">
            <h2>You always know where your project stands</h2>
            <p className="lead">
              Every week you get a short message from the engineer doing the work. It covers what was finished, what
              comes next and anything we need from you, including when something is late.
            </p>
          </div>
          <div>
            <article className="update">
              <header>
                <h3>Friday update: stock system, week 3</h3>
                <p className="muted">From your engineer</p>
              </header>
              <dl className="defs">
                {UPDATE.map(([label, text]) => (
                  <div key={label}>
                    <dt>{label}</dt>
                    <dd>{text}</dd>
                  </div>
                ))}
              </dl>
            </article>
            <p className="muted small example-note">Example update</p>
          </div>
        </div>
      </section>

      <QuoteCall />
    </Shell>
  )
}
