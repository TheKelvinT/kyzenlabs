import Link from 'next/link'
import { COMPANY, EMAIL } from '@/lib/site'
import { Logo } from './logo'

export function SiteFooter() {
  const [mailbox, domain] = EMAIL.split('@')
  return (
    <footer className="title-block">
      <div className="w">
        <div className="cells">
          <div>
            <Logo />
            <p>Work directly with the people who build it.</p>
          </div>
          <div>
            <b>What we build</b>
            <Link href="/services#web">Websites and brand</Link>
            <Link href="/services#orders">Orders and bookings</Link>
            <Link href="/business-systems">Business systems</Link>
            <Link href="/services#ai">AI automation</Link>
          </div>
          <div>
            <b>Company</b>
            <Link href="/about">About us</Link>
            <Link href="/contact">Request a quote</Link>
          </div>
          <div>
            <b>Region</b>
            <Link href="/?region=global">Global</Link>
            <Link href="/my">Malaysia</Link>
            <Link href="/sg">Singapore</Link>
          </div>
          <div>
            <b>Contact</b>
            <a href={`mailto:${EMAIL}`}>
              {/* In a narrow cell, wrap before the @ first. */}
              <span>
                {mailbox}
                <wbr />@{domain}
              </span>
            </a>
          </div>
        </div>
        <div className="fine">
          <span>
            © {new Date().getFullYear()} {COMPANY}, trading as Kyzen Labs
          </span>
          <Link href="/privacy">Privacy policy</Link>
        </div>
      </div>
    </footer>
  )
}
