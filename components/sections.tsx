import Link from 'next/link'
import { SERVICE_GROUPS } from '@/lib/services'
import { Drawing } from './drawing'

/** The first thing every visitor reads, on all three home pages. */
export function Headline() {
  return (
    <h1>
      We build software that <em>leaves your competitors behind.</em>
    </h1>
  )
}

/** Width and height only hold the space. The stylesheet sets the size and turns every logo the same grey. */
const CLIENTS = [
  { name: 'Changi Airport Group', file: 'changi-airport-group', width: 209, height: 56 },
  { name: 'Reckitt', file: 'reckitt', width: 109, height: 56 },
  { name: 'National Gallery Singapore', file: 'national-gallery-singapore', width: 69, height: 56 },
]

export function TrustedBy() {
  return (
    <section className="trusted" aria-labelledby="trusted">
      <div className="w">
        <h2 id="trusted">Trusted by</h2>
        <ul>
          {CLIENTS.map(({ name, file, width, height }) => (
            <li key={file}>
              <img src={`/clients/${file}.svg`} alt={name} width={width} height={height} />
            </li>
          ))}
        </ul>
      </div>
    </section>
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
