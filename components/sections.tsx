import Link from 'next/link'
import { SERVICE_CARDS } from '@/lib/services'
import { Drawing, type DrawingName } from './drawing'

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
  { name: 'Westpoint Transit', file: 'westpoint-transit.png', ratio: 362 / 36, height: 21 },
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

export function ServiceCards({ scene = 'scene-singapore' }: { scene?: DrawingName }) {
  return (
    <section className="sec sheet">
      <div className="w">
        <div className="top">
          <h2>What changes for you</h2>
          <p className="lead">Start with one. Add the next when you&rsquo;re ready, on the same data.</p>
        </div>
        <ul className="cards">
          {SERVICE_CARDS.map((card) => (
            <li key={card.title}>
              <Link href={card.href}>
                <div className="card-picture">
                  <Drawing name={card.drawing === 'scene' ? scene : card.drawing} alt="" />
                </div>
                <div className="card-text">
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                </div>
                <span className="card-arrow" aria-hidden="true">
                  <svg width="20" height="20" viewBox="0 0 20 20">
                    <path d="M3 10h14M11 4l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" />
                  </svg>
                </span>
              </Link>
            </li>
          ))}
        </ul>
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

export function QuoteCall({
  title = 'Tell us what you want to fix or build',
  text = 'The form takes about two minutes. An engineer reads it and replies to you directly.',
}) {
  return (
    <section className="sec sheet">
      <div className="w two">
        <h2>{title}</h2>
        <div className="stack">
          <p className="lead">{text}</p>
          <Link className="btn" href="/contact">
            Request a quote
          </Link>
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
