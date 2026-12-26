import Link from 'next/link'
import { Drawing, type DrawingName } from './drawing'

const GROUPS: { drawing: DrawingName; title: string; text: string; services: string[] }[] = [
  {
    drawing: 'floor-found',
    title: 'Websites and brand',
    text: 'Get found, look the part, and turn visitors into enquiries.',
    services: ['Landing pages', 'Branding', 'UI and UX design', 'SEO and GEO'],
  },
  {
    drawing: 'floor-serve',
    title: 'Orders and bookings',
    text: 'Let customers order, book and pay without waiting for a reply.',
    services: ['Online stores', 'Booking and payments', 'WhatsApp and Telegram', 'Mobile apps'],
  },
  {
    drawing: 'floor-run',
    title: 'Business systems',
    text: 'Run every team from the same, up-to-date numbers.',
    services: ['ERP systems', 'Admin tools', 'Custom software'],
  },
  {
    drawing: 'floor-auto',
    title: 'AI automation',
    text: 'Hand over the copying, sorting and chasing. Your team checks the result.',
    services: ['AI workflows', 'Document reading', 'Reports and reminders'],
  },
]

export function ServiceSchedule() {
  return (
    <ul className="schedule">
      {GROUPS.map((group) => (
        <li key={group.title}>
          <Drawing name={group.drawing} alt="" />
          <div>
            <h3>{group.title}</h3>
            <p className="muted">{group.text}</p>
          </div>
          <ul>
            {group.services.map((service) => (
              <li key={service}>{service}</li>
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
