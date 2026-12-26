import Link from 'next/link'
import { HOME_SERVICES, type Question, type Service } from '@/lib/services'
import { Drawing, type DrawingName } from './drawing'
import { Questions } from './questions'

/** The first thing every visitor reads, on all three home pages. */
export function Headline() {
  return (
    <h1>
      We build software that <em>leaves your competitors behind.</em>
    </h1>
  )
}

/**
 * Each logo has its own height, so wide ones and tall ones look equally big next to each other.
 * The stylesheet turns them all the same grey.
 */
const CLIENTS = [
  { name: 'Changi Airport Group', file: 'changi-airport-group.svg', ratio: 138 / 37, height: 46 },
  { name: 'Reckitt', file: 'reckitt.svg', ratio: 93 / 47.88, height: 52 },
  { name: 'National Gallery Singapore', file: 'national-gallery-singapore.svg', ratio: 310.49 / 250.87, height: 56 },
  { name: 'Westpoint Transit', file: 'westpoint-transit.png', ratio: 362 / 36, height: 19 },
  { name: 'Stoked Associates', file: 'stoked-associates.svg', ratio: 240 / 38, height: 24 },
  { name: "Mokky's Pizza", file: 'mokkys-pizza.png', ratio: 567 / 140, height: 34 },
]

export function TrustedBy() {
  return (
    <section className="trusted" aria-labelledby="trusted">
      <div className="w">
        <h2 id="trusted">Trusted by</h2>
        <ul>
          {CLIENTS.map(({ name, file, ratio, height }) => (
            <li key={file}>
              <img
                src={`/clients/${file}`}
                alt={name}
                width={Math.round(height * ratio)}
                height={height}
                style={{ '--height': `${height}px` } as React.CSSProperties}
              />
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function Arrow() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
      <path d="M3 10h14M11 4l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}

type CardsProps = {
  services: Service[]
  four?: boolean
  /** Swaps the custom software picture when the page already shows it at the top. */
  scene?: DrawingName
}

export function ServiceCards({ services, four, scene }: CardsProps) {
  return (
    <ul className={four ? 'cards four' : 'cards'}>
      {services.map(({ slug, name, line, drawing }) => (
        <li key={slug}>
          <Link href={`/services/${slug}`}>
            <div className="card-picture">
              <Drawing name={scene && drawing === 'scene-singapore' ? scene : drawing} alt="" />
            </div>
            <div className="card-text">
              <h3>{name}</h3>
              <p>{line}</p>
            </div>
            <span className="card-arrow">
              <Arrow />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}

export function WhatChanges({ scene }: { scene?: DrawingName }) {
  return (
    <section className="sec sheet">
      <div className="w">
        <div className="top">
          <h2>What changes for you</h2>
          <p className="lead">Start with one. Add the next when you&rsquo;re ready, on the same data.</p>
        </div>
        <ServiceCards services={HOME_SERVICES} scene={scene} />
        <p className="all">
          <Link className="btn alt" href="/services">
            View all services
          </Link>
        </p>
      </div>
    </section>
  )
}

/** Questions on one side, a drawing on the other. */
export function Faq({ items, drawing, alt }: { items: Question[]; drawing: DrawingName; alt: string }) {
  return (
    <section className="sec">
      <div className="w faq">
        <div>
          <h2>Questions people ask first</h2>
          <Questions items={items} openFirst />
          <p>
            <Link className="strong" href="/faq">
              See all questions
            </Link>
          </p>
        </div>
        <Drawing name={drawing} alt={alt} />
      </div>
    </section>
  )
}

/** The end of most pages: two ways to start. */
export function TwoWays({ title = 'Ready to pull ahead?' }) {
  return (
    <section className="sec sheet two-ways">
      <div className="w">
        <div className="top">
          <h2>{title}</h2>
          <p className="lead">Talk it through with an engineer, or send the details and get a price in writing.</p>
          <div className="actions">
            <Link className="btn" href="/book-a-call">
              Book a call
            </Link>
            <Link className="btn alt" href="/contact">
              Request a quote
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

function Plan({ label, rooms, direct }: { label: string; rooms: string[]; direct?: boolean }) {
  return (
    <div>
      <p>{label}</p>
      <div className="plan">
        <span className={direct ? 'route direct' : 'route'} />
        {rooms.map((room) => (
          <div className="room" key={room}>
            {room}
          </div>
        ))}
      </div>
    </div>
  )
}

export function NotAnAgency() {
  return (
    <section className="sec">
      <div className="w">
        <div className="top">
          <h2>We&rsquo;re not an agency</h2>
          <p className="lead">
            You explain the problem to the person who will build the solution. There is no account manager passing
            messages along.
          </p>
        </div>
        <div className="compare">
          <Plan label="The usual route" rooms={['You', 'Sales', 'Account manager', 'Project manager', 'Engineer']} />
          <Plan label="With Kyzen Labs" rooms={['You', 'Senior engineer']} direct />
        </div>
      </div>
    </section>
  )
}

export function WhatHappensNext() {
  return (
    <div>
      <h3>What happens next</h3>
      <ol className="next">
        <li>An engineer reads your request.</li>
        <li>We reply with questions or a time to talk.</li>
        <li>You get a written scope and price.</li>
      </ol>
    </div>
  )
}
