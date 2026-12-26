'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { WHATSAPP_LINK } from '@/lib/site'

/** Hidden by CSS on pages with a form. On phones it waits until the home drawing has scrolled away. */
export function WhatsApp() {
  const pathname = usePathname()
  const [overHero, setOverHero] = useState(false)

  useEffect(() => {
    const hero = document.querySelector('.hero')
    if (!hero) return setOverHero(false)
    const watcher = new IntersectionObserver(([entry]) => setOverHero(entry.isIntersecting))
    watcher.observe(hero)
    return () => watcher.disconnect()
  }, [pathname])

  return (
    <a className={overHero ? 'whatsapp over-hero' : 'whatsapp'} href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" data-umami-event="WhatsApp click">
      <span className="whatsapp-icon">
        <svg width="26" height="26" viewBox="0 0 26 26" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
          <path d="M3.2 22.8l1.5-5.2A10 10 0 1 1 8.6 21.5Z" />
          <path d="M9.2 8.3c.5-.6 1.3-.5 1.6.1l.8 1.7c.2.4 0 .8-.6 1.5.8 1.7 2 2.8 3.7 3.6.7-.8 1.1-1 1.5-.7l1.6.9c.6.3.6 1 .1 1.6-.9 1.2-2.3 1.4-3.9.8-2.9-1-5-3.1-5.9-5.9-.4-1.5 0-2.8 1.1-3.600Z" />
        </svg>
      </span>
      <span className="whatsapp-text">
        WhatsApp us
        <small>Ask us anything</small>
      </span>
    </a>
  )
}
