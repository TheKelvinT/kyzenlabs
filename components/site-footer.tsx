import Link from 'next/link'
import { SERVICES } from '@/lib/services'
import { COMPANY, EMAIL } from '@/lib/site'
import { Logo } from './logo'

/** A street made of the things in the site's other drawings. The night one only downloads when it's shown. */
function Street() {
  return (
    <div className="street" aria-hidden="true">
      <img className="day" src="/drawings/street.svg" alt="" width={2400} height={332} loading="lazy" />
      <img className="night" src="/drawings/street-night.svg" alt="" width={2400} height={332} loading="lazy" />
    </div>
  )
}

export function SiteFooter() {
  return (
    <footer className="footer">
      <div className="w">
        <div className="footer-main">
          <div className="footer-lead">
            <Logo />
            <p className="footer-title">
              Let&rsquo;s build the part that <em>puts you ahead.</em>
            </p>
            <p>
              <Link className="btn" href="/book-a-call">
                Book a call
              </Link>
            </p>
          </div>
          <nav aria-label="Services">
            <h2>Services</h2>
            {SERVICES.map(({ slug, name }) => (
              <Link key={slug} href={`/services/${slug}`}>
                {name}
              </Link>
            ))}
          </nav>
          <nav aria-label="Company">
            <h2>Company</h2>
            <Link href="/about">About us</Link>
            <Link href="/faq">FAQ</Link>
            <Link href="/contact">Request a quote</Link>
            <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          </nav>
          <nav aria-label="Region">
            <h2>Region</h2>
            <Link href="/?region=global">Global</Link>
            <Link href="/my">Malaysia</Link>
            <Link href="/sg">Singapore</Link>
          </nav>
        </div>
      </div>
      <Street />
      <div className="fine">
        <div className="w">
          <span>
            © {new Date().getFullYear()} {COMPANY}, trading as Kyzen Labs
          </span>
          <Link href="/privacy">Privacy policy</Link>
        </div>
      </div>
    </footer>
  )
}
