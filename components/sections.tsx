import Link from 'next/link'
import { SERVICE_GROUPS } from '@/lib/services'
import { Drawing } from './drawing'

/** The first thing every visitor reads, on all three home pages. */
export const HEADLINE = 'Be the business your competitors have to catch up with.'

const PROMISES = [
  'No account manager passing messages along',
  'A fixed price for the first stage, in writing',
  'You own the code and the data',
]

export function Promises() {
  return (
    <ul className="promises">
      {PROMISES.map((promise) => (
        <li key={promise}>
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path d="M3 9.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2.2" />
          </svg>
          {promise}
        </li>
      ))}
    </ul>
  )
}

export function ServiceSchedule() {
  return (
    <ul className="schedule">
      {SERVICE_GROUPS.map((group) => (
        <li key={group.id}>
          <Drawing name={group.drawing} alt="" />
          <div>
            <h3>
              <Link href={`/services#${group.id}`}>{group.outcome}</Link>
            </h3>
            <p className="muted">{group.name}</p>
          </div>
          <ul>
            {group.services.map((service) => (
              <li key={service.name}>{service.name}</li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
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
