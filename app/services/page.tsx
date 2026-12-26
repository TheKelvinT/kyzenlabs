import type { Metadata } from 'next'
import { ServiceCards, TwoWays } from '@/components/sections'
import { Shell } from '@/components/shell'
import { SERVICES } from '@/lib/services'

export const metadata: Metadata = {
  title: 'Services',
  description:
    'Websites, branding, online stores, bookings, WhatsApp, ERP, custom software and AI automation. See what is included in each and what people ask before they start.',
  alternates: { canonical: '/services' },
}

export default function Services() {
  return (
    <Shell>
      <section className="page-head">
        <div className="w">
          <div className="top">
            <h1>Services</h1>
            <p className="lead">Open one to see what you get and what people ask before they start.</p>
          </div>
          <ServiceCards services={SERVICES} four />
        </div>
      </section>
      <TwoWays title="Not sure which one you need?" />
    </Shell>
  )
}
