import type { Metadata } from 'next'
import Link from 'next/link'
import { Shell } from '@/components/shell'

export const metadata: Metadata = { title: 'Page not found' }

export default function NotFound() {
  return (
    <Shell>
      <section className="page-head">
        <div className="w single">
          <div className="text">
            <h1>There&rsquo;s nothing at this address.</h1>
            <p className="lead">The page may have moved. Start from the home page, or tell us what you were after.</p>
            <div className="actions">
              <Link className="btn" href="/">
                Go to the home page
              </Link>
              <Link className="strong" href="/contact">
                Request a quote
              </Link>
            </div>
          </div>
        </div>
      </section>
    </Shell>
  )
}
