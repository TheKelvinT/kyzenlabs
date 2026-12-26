import type { Metadata } from 'next'
import Link from 'next/link'
import { Drawing } from '@/components/drawing'
import { Questions } from '@/components/questions'
import { QuoteCall } from '@/components/sections'
import { Shell } from '@/components/shell'
import { SERVICE_GROUPS } from '@/lib/services'

export const metadata: Metadata = {
  title: 'Services',
  description:
    'More enquiries, easier orders, one set of numbers and less repeat work. See what changes for your business, how we build it, and whether you need Shopify, a custom build or neither.',
  alternates: { canonical: '/services' },
}

export default function Services() {
  return (
    <Shell>
      <section className="page-head">
        <div className="w single">
          <div className="text">
            <h1>What&rsquo;s costing you the most right now?</h1>
            <p className="lead">Pick the one that sounds like your week. We&rsquo;ll show you what changes and how we build it.</p>
          </div>
          <ul className="local picks">
            {SERVICE_GROUPS.map((group) => (
              <li key={group.id}>
                <a href={`#${group.id}`}>
                  <b>{group.pain}</b>
                  <span>{group.want}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {SERVICE_GROUPS.map((group, i) => (
        <section key={group.id} id={group.id} className={i % 2 ? 'sec' : 'sec sheet'}>
          <div className="w picture">
            <div>
              <h2>{group.outcome}</h2>
              <p className="lead strong group-name">{group.name}</p>
              <ul className="outcomes">
                {group.services.map((service) => (
                  <li key={service.name}>
                    <h3>{service.outcome}</h3>
                    <p>{service.text}</p>
                    <p className="muted small">{service.name}</p>
                  </li>
                ))}
              </ul>
              {group.more && (
                <p className="strong group-more">
                  <Link href={group.more.href}>{group.more.label}</Link>
                </p>
              )}
            </div>
            <Drawing name={group.drawing} alt={group.alt} />
          </div>
          <div className="w two group-questions">
            <h3>Before you decide</h3>
            <Questions items={group.questions} />
          </div>
        </section>
      ))}

      <QuoteCall
        title="Tell us the result you want"
        text="Describe it in your own words. An engineer will tell you what it takes to get there, or whether you need us at all."
      />
    </Shell>
  )
}
