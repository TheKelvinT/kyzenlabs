import type { Metadata } from 'next'
import Link from 'next/link'
import { Drawing } from '@/components/drawing'
import { QuoteCall } from '@/components/sections'
import { Shell } from '@/components/shell'

export const metadata: Metadata = {
  title: 'Business systems',
  description:
    'ERP systems, admin tools and custom software, built around the way your business already works. Start with the part that hurts most.',
  alternates: { canonical: '/business-systems' },
}

const SIGNS = [
  'Two people give you two different stock figures.',
  "Approvals live in somebody's chat history.",
  'Closing the month means chasing people for files.',
  'Only one person understands the master sheet.',
  'You hear about a problem after the customer does.',
  'Opening a new branch starts with copying a spreadsheet.',
]

const AREAS = [
  ['Stock and purchasing', 'Stock sheets and supplier chats', 'Live stock by location, and a warning before you run out'],
  ['Sales and orders', 'Order forms and group chats', 'One list of orders with a status everyone can see'],
  ['Staff and shifts', 'Rosters sent as screenshots', 'Shifts, leave and claims in one place'],
  ['Approvals', '"Did you see my message?"', 'Requests that reach the right person and leave a record'],
  ['Finance', 'Typing the same invoice twice', 'Sales and bills passed on to your accounting software'],
  ['Reports', 'Friday evening copy and paste', "Today's numbers on one screen"],
]

const BUY = [
  "Your process is the same as everyone else's.",
  'You need something running this month.',
  'You can live with a few workarounds.',
]

const BUILD = [
  'The way you work is what sets you apart.',
  "You pay for several tools that don't talk to each other.",
  'Per-user fees are growing faster than you are.',
]

export default function BusinessSystems() {
  return (
    <Shell>
      <section className="page-head">
        <div className="w">
          <div className="text">
            <h1>Run every team from the same numbers.</h1>
            <p className="lead">
              ERP systems, admin tools and custom software, built around the way your business already works. Start with
              the part that hurts most.
            </p>
            <div className="actions">
              <Link className="btn" href="/contact">
                Request a quote
              </Link>
            </div>
          </div>
          <Drawing name="floor-run" alt="Stock shelves, desks and a dashboard showing every branch" eager />
        </div>
      </section>

      <section className="sec sheet">
        <div className="w">
          <h2 className="section-title">Signs you&rsquo;ve outgrown your spreadsheets</h2>
          <ul className="signs">
            {SIGNS.map((sign) => (
              <li key={sign}>{sign}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec">
        <div className="w">
          <div className="top">
            <h2>What one system can take over</h2>
            <p className="lead">
              You don&rsquo;t need all of it. We build the first part, get it into daily use, then add the next.
            </p>
          </div>
          <table className="table">
            <thead>
              <tr>
                <th scope="col">Area</th>
                <th scope="col">What it replaces</th>
                <th scope="col">What you get</th>
              </tr>
            </thead>
            <tbody>
              {AREAS.map(([area, before, after]) => (
                <tr key={area}>
                  <th scope="row">{area}</th>
                  <td>{before}</td>
                  <td>{after}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="sec sheet">
        <div className="w">
          <h2 className="section-title">Should you buy or build?</h2>
          <div className="either">
            <div>
              <h3>Buy a ready-made product when</h3>
              <ul>
                {BUY.map((reason) => (
                  <li key={reason}>{reason}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Build your own when</h3>
              <ul>
                {BUILD.map((reason) => (
                  <li key={reason}>{reason}</li>
                ))}
              </ul>
            </div>
          </div>
          <p className="lead after-box">Not sure? Ask us. If buying is the better deal, we&rsquo;ll tell you.</p>
        </div>
      </section>

      <section className="sec panel">
        <div className="w two">
          <h2>Nothing gets switched off on day one.</h2>
          <p className="big">
            We start with one team and keep the old way running beside the new one. When that team trusts the numbers,
            everyone else moves over.
          </p>
        </div>
      </section>

      <QuoteCall />
    </Shell>
  )
}
