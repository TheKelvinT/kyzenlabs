import type { Metadata } from 'next'
import Link from 'next/link'
import { Drawing, type DrawingName } from '@/components/drawing'
import { Faq, Headline, NotAnAgency, TrustedBy, TwoWays, WhatChanges } from '@/components/sections'
import { Shell } from '@/components/shell'
import { GENERAL_QUESTIONS } from '@/lib/services'

export const metadata: Metadata = {
  alternates: { canonical: '/' },
}

/** Ground floor first. Each floor sits 18.73% of the stack's height above the last. */
const FLOORS: { drawing: DrawingName; alt: string; href: string; title: string; note: string }[] = [
  {
    drawing: 'floor-found',
    alt: 'Ground floor: a shopfront whose window is a website',
    href: '/services/websites',
    title: 'Websites and brand',
    note: 'Design, landing pages, SEO',
  },
  {
    drawing: 'floor-serve',
    alt: 'Second floor: a counter, a booking calendar and a phone taking orders by chat',
    href: '/services/online-stores',
    title: 'Orders and bookings',
    note: 'Stores, payments, chat',
  },
  {
    drawing: 'floor-run',
    alt: 'Third floor: stock shelves, desks and a dashboard showing every branch',
    href: '/services/erp-and-admin-tools',
    title: 'Business systems',
    note: 'ERP and custom software',
  },
  {
    drawing: 'floor-auto',
    alt: 'Top floor: a machine reading invoices while a person checks the result',
    href: '/services/ai-automation',
    title: 'AI automation',
    note: 'Repeat work, done for you',
  },
]

const STEPS: { drawing: DrawingName; alt: string; title: string; text: string; get: string }[] = [
  {
    drawing: 'step-talk',
    alt: 'Two people at a table on an empty plot',
    title: '1. Talk',
    text: 'You tell us what is slow, broken or missing. We ask questions until we understand how the work gets done.',
    get: 'an honest view on whether to build at all.',
  },
  {
    drawing: 'step-draw',
    alt: 'A drawing on the ground with a dashed outline of the building above it',
    title: '2. Draw',
    text: 'We map the system and design the screens before anyone writes code, while changes are still cheap.',
    get: 'the scope, price and timeline in writing.',
  },
  {
    drawing: 'step-build',
    alt: 'A crane lowering an orange block onto a half-built building',
    title: '3. Build',
    text: "We build in small stages and show you each one, so you can steer before it's finished.",
    get: 'something working to try at every stage.',
  },
  {
    drawing: 'step-improve',
    alt: 'The finished building with room marked out for an extension',
    title: '4. Improve',
    text: "We launch, fix what real use turns up, and add the next part when you're ready for it.",
    get: 'the code, data and accounts in your name.',
  },
]

export default function Home() {
  return (
    <Shell>
      <section className="hero">
        <div className="w">
          <div className="text">
            <Headline />
            <p className="lead">
              Websites, business systems and AI automation for companies around the world, made by the senior engineers
              you talk to.
            </p>
            <div className="actions">
              <Link className="btn" href="/contact">
                Request a quote
              </Link>
              <Link className="btn alt" href="/book-a-call">
                Book a call
              </Link>
            </div>
          </div>
          <div className="floors">
            <span className="rod" style={{ left: '1.8%' }} />
            <span className="rod" style={{ left: '98.1%' }} />
            {FLOORS.map((floor, i) => (
              <Drawing
                key={floor.drawing}
                name={floor.drawing}
                alt={floor.alt}
                className={`f${i}`}
                style={{ bottom: `${i * 18.73}%`, animationName: `settle, ${['none', 'lift1', 'lift2', 'lift3'][i]}`, animationDelay: `${i * 0.12}s, 1.2s` }}
                eager
              />
            ))}
            {FLOORS.map((floor, i) => (
              <Link key={floor.title} className={`tag t${i}`} href={floor.href} style={{ top: `${85 - i * 18.7}%` }}>
                <b>{floor.title}</b>
                <span>{floor.note}</span>
              </Link>
            )).reverse()}
          </div>
        </div>
      </section>

      <TrustedBy />

      <WhatChanges />

      <NotAnAgency />

      <section className="sec sheet">
        <div className="w">
          <h2 className="section-title">How a project runs</h2>
          <ol className="steps">
            {STEPS.map((step) => (
              <li key={step.title}>
                <Drawing name={step.drawing} alt={step.alt} />
                <h3>{step.title}</h3>
                <p>{step.text}</p>
                <p className="get">
                  <b>You get</b> {step.get}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec panel">
        <div className="w two">
          <h2>Engineers who like a difficult problem</h2>
          <div className="stack">
            <p className="big">
              Show us a job that takes your team three hours and we&rsquo;ll want to know why. That curiosity is useful
              in any industry, and it&rsquo;s the reason we do this work.
            </p>
            <p className="lead">
              We work with businesses of every size, in Malaysia and abroad. A project has gone well if your working day
              is easier afterwards.
            </p>
            <Link className="strong" href="/about">
              More about us
            </Link>
          </div>
        </div>
      </section>

      <Faq
        items={GENERAL_QUESTIONS}
        drawing="scene-malaysia"
        alt="Three shophouse outlets in front of a screen showing sales and stock for each one"
      />

      <TwoWays />
    </Shell>
  )
}
