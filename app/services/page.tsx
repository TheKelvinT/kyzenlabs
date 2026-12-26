import type { Metadata } from 'next'
import Link from 'next/link'
import { Drawing, type DrawingName } from '@/components/drawing'
import { QuoteCall } from '@/components/sections'
import { Shell } from '@/components/shell'

export const metadata: Metadata = {
  title: 'What we build',
  description:
    'Websites and brand, orders and bookings, business systems and AI automation, all done by the senior people you speak to.',
  alternates: { canonical: '/services' },
}

const GROUPS: {
  id: string
  name: string
  heading: string
  drawing: DrawingName
  alt: string
  services: [string, string][]
  more?: { href: string; label: string }
}[] = [
  {
    id: 'web',
    name: 'Websites and brand',
    heading: 'Get found, and give people a reason to choose you.',
    drawing: 'floor-found',
    alt: 'A shopfront whose window is a website, with a map pin beside it',
    services: [
      ['Landing pages', 'A single page for one campaign, with one clear action.'],
      ['Branding', 'Logo, colours and templates, so your invoice and your website look like the same company.'],
      ['UI and UX design', "Screens people understand without training, drawn and tried out before they're built."],
      ['SEO and GEO', 'Pages and content that help you show up on Google and in answers from AI assistants like ChatGPT.'],
    ],
  },
  {
    id: 'orders',
    name: 'Orders and bookings',
    heading: 'Let customers order, book and pay on their own time.',
    drawing: 'floor-serve',
    alt: 'A counter, a booking calendar and a phone taking orders by chat',
    services: [
      ['Online stores', "A shop tied to your stock, so you don't sell what you haven't got."],
      ['Booking and payments', 'Customers pick a slot and pay the deposit, and it appears in your calendar.'],
      [
        'WhatsApp and Telegram',
        'Replies, order updates and reminders in the apps people already use, with a person one tap away.',
      ],
      ['Mobile apps', 'iPhone and Android apps for your customers or your staff.'],
    ],
  },
  {
    id: 'systems',
    name: 'Business systems',
    heading: 'Run every team from the same numbers.',
    drawing: 'floor-run',
    alt: 'Stock shelves, desks and a dashboard showing every branch',
    services: [
      ['ERP systems', 'Stock, purchasing, sales, staff and finance in one place, added one part at a time.'],
      ['Admin tools', 'One control panel for everything your team updates, approves and looks up each day.'],
      ['Custom software', 'For the part of your business that no ready-made product handles well.'],
    ],
    more: { href: '/business-systems', label: 'More about business systems' },
  },
  {
    id: 'ai',
    name: 'AI automation',
    heading: 'Give the repeat work to software.',
    drawing: 'floor-auto',
    alt: 'A machine reading invoices while a person checks the result',
    services: [
      ['AI workflows', "Software that reads, sorts, drafts and files, then asks a person when it isn't sure."],
      ['Document reading', 'Invoices, forms and receipts turned into clean records, ready for someone to check.'],
      ['Reports and reminders', 'Weekly reports put together for you, and follow-ups sent on time.'],
    ],
  },
]

export default function Services() {
  return (
    <Shell>
      <section className="page-head">
        <div className="w single">
          <div className="text">
            <h1>What we build</h1>
            <p className="lead">
              Four kinds of work, all done by the senior people you speak to. Start with whichever one is costing you
              the most time or money.
            </p>
            <nav className="jump" aria-label="On this page">
              {GROUPS.map((group) => (
                <a key={group.id} href={`#${group.id}`}>
                  {group.name}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </section>

      {GROUPS.map((group, i) => (
        <section key={group.id} id={group.id} className={i % 2 ? 'sec' : 'sec sheet'}>
          <div className="w picture">
            <div>
              <h2>{group.heading}</h2>
              <p className="lead strong group-name">{group.name}</p>
              <dl className="defs">
                {group.services.map(([name, text]) => (
                  <div key={name}>
                    <dt>{name}</dt>
                    <dd>{text}</dd>
                  </div>
                ))}
              </dl>
              {group.more && (
                <p className="strong group-more">
                  <Link href={group.more.href}>{group.more.label}</Link>
                </p>
              )}
            </div>
            <Drawing name={group.drawing} alt={group.alt} />
          </div>
        </section>
      ))}

      <QuoteCall
        title="Not sure which one you need?"
        text="Describe the problem in your own words. We'll tell you which kind of work fits, or whether you need us at all."
      />
    </Shell>
  )
}
