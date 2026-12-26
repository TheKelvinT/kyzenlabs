import type { Metadata } from 'next'
import Link from 'next/link'
import { Drawing, type DrawingName } from '@/components/drawing'
import { RegionBar } from '@/components/region-bar'
import { NotAnAgency, QuoteCall, ServiceSchedule } from '@/components/sections'
import { Shell } from '@/components/shell'
import { homeLanguages } from '@/lib/site'

export const metadata: Metadata = {
  alternates: { canonical: '/', languages: homeLanguages },
}

/** Ground floor first. Each floor sits 18.73% of the stack's height above the last. */
const FLOORS: { drawing: DrawingName; alt: string; href: string; title: string; note: string }[] = [
  {
    drawing: 'floor-found',
    alt: 'Ground floor: a shopfront whose window is a website',
    href: '/services#web',
    title: 'Websites and brand',
    note: 'Design, landing pages, SEO',
  },
  {
    drawing: 'floor-serve',
    alt: 'Second floor: a counter, a booking calendar and a phone taking orders by chat',
    href: '/services#orders',
    title: 'Orders and bookings',
    note: 'Stores, payments, chat',
  },
  {
    drawing: 'floor-run',
    alt: 'Third floor: stock shelves, desks and a dashboard showing every branch',
    href: '/business-systems',
    title: 'Business systems',
    note: 'ERP and custom software',
  },
  {
    drawing: 'floor-auto',
    alt: 'Top floor: a machine reading invoices while a person checks the result',
    href: '/services#ai',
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

const QUESTIONS = [
  {
    q: 'How much will it cost?',
    a: 'It depends on the job, so we price it after we understand it. You get a written scope with a fixed price for the first stage before any work starts.',
  },
  {
    q: 'How long does it take?',
    a: 'A landing page is a matter of weeks and an ERP is a matter of months. We split bigger projects into stages so you have something useful early on.',
  },
  {
    q: 'Can you work with the tools we already use?',
    a: 'Yes, wherever those tools allow it. We check what can be connected before we suggest replacing anything.',
  },
  {
    q: 'Who owns the code and the data?',
    a: "You do. The code, hosting and data sit in accounts under your company's name, so you're free to move on whenever you like.",
  },
  {
    q: "What if we don't know what we need yet?",
    a: "That's a good time to talk. Tell us what is slow or annoying today and we'll work out the rest together.",
  },
]

export default function Home() {
  return (
    <Shell bar={<RegionBar />}>
      <section className="hero">
        <div className="w">
          <div className="text">
            <h1>Work directly with the engineers who build your software.</h1>
            <p className="lead">
              Kyzen Labs designs and builds websites, business systems and AI automation. The senior people doing the
              work are the people you talk to, from the first call to launch and after.
            </p>
            <div className="actions">
              <Link className="btn" href="/contact">
                Request a quote
              </Link>
              <Link className="strong" href="/services">
                See what we build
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
                style={{ bottom: `${i * 18.73}%` }}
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

      <section className="sec sheet">
        <div className="w">
          <div className="top">
            <h2>What we build</h2>
            <p className="lead">Start with one. The next can be added later and will share the same data.</p>
          </div>
          <ServiceSchedule />
        </div>
      </section>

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
              We work with businesses of every kind and size. A project has gone well if your working day is easier
              afterwards.
            </p>
            <Link className="strong" href="/about">
              More about us
            </Link>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="w two">
          <h2>Common questions</h2>
          <div>
            {QUESTIONS.map(({ q, a }, i) => (
              <details className="qa" key={q} open={i === 0}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <QuoteCall />
    </Shell>
  )
}
