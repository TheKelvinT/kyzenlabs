import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Drawing } from '@/components/drawing'
import { Questions } from '@/components/questions'
import { TwoWays } from '@/components/sections'
import { Shell } from '@/components/shell'
import { SERVICES } from '@/lib/services'

type Props = { params: Promise<{ slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => SERVICES.map(({ slug }) => ({ slug }))

async function find(params: Props['params']) {
  const { slug } = await params
  return SERVICES.find((service) => service.slug === slug) ?? notFound()
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug, name, line, intro } = await find(params)
  return { title: name, description: `${line} ${intro}`, alternates: { canonical: `/services/${slug}` } }
}

export default async function ServicePage({ params }: Props) {
  const { slug, name, intro, drawing, alt, includes, questions } = await find(params)
  return (
    <Shell>
      <section className="page-head">
        <div className="w">
          <div className="text">
            <nav className="crumbs" aria-label="Breadcrumb">
              <Link href="/services">Services</Link>
              <span aria-hidden="true">/</span>
              <span aria-current="page">{name}</span>
            </nav>
            <h1>{name}</h1>
            <p className="lead">{intro}</p>
            <div className="actions">
              <Link className="btn" href="/contact">
                Request a quote
              </Link>
              <Link className="btn alt" href="/book-a-call">
                Book a call
              </Link>
            </div>
          </div>
          <Drawing name={drawing} alt={alt} eager />
        </div>
      </section>

      <section className="sec sheet">
        <div className="w two">
          <h2>What you get</h2>
          <ul className="ticks">
            {includes.map((item) => (
              <li key={item}>
                <svg width="22" height="22" viewBox="0 0 22 22" aria-hidden="true">
                  <path d="M4 11.5l5 5 9-11" fill="none" stroke="currentColor" strokeWidth="2.6" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec">
        <div className="w two">
          <h2>Before you decide</h2>
          <div className="stack">
            <Questions items={questions} openFirst />
            {slug === 'erp-and-admin-tools' && (
              <Link className="strong" href="/business-systems">
                Have you outgrown your spreadsheets?
              </Link>
            )}
          </div>
        </div>
      </section>

      <TwoWays />

      <section className="sec">
        <div className="w stack">
          <h2>Other services</h2>
          <nav className="jump" aria-label="Other services">
            {SERVICES.filter((service) => service.slug !== slug).map((service) => (
              <Link key={service.slug} href={`/services/${service.slug}`}>
                {service.name}
              </Link>
            ))}
          </nav>
        </div>
      </section>
    </Shell>
  )
}
