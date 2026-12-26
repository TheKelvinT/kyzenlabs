'use client'

import Link from 'next/link'
import { useEffect } from 'react'
import { REGION_COOKIE, SUGGEST_ATTRIBUTE } from '@/lib/region'

const LOCAL_PAGES = [
  { code: 'MY', country: 'Malaysia', href: '/my' },
  { code: 'SG', country: 'Singapore', href: '/sg' },
]

const dismiss = () => document.documentElement.removeAttribute(SUGGEST_ATTRIBUTE)

/**
 * Suggests the local page once. It never moves anyone by itself.
 * Both bars are in the page but hidden. The stylesheet shows the one that matches data-suggest on <html>,
 * which is there from the first paint, so nothing jumps.
 */
export function RegionBar() {
  useEffect(() => {
    if (document.documentElement.hasAttribute(SUGGEST_ATTRIBUTE)) {
      document.cookie = `${REGION_COOKIE}=1; path=/; max-age=31536000; samesite=lax`
    }
  }, [])

  return LOCAL_PAGES.map(({ code, country, href }) => (
    <aside key={code} className="region-bar" data-for={code} aria-label="Local page">
      <div className="w">
        <p>Looks like you&rsquo;re in {country}.</p>
        <Link href={href} onClick={dismiss}>
          Go to {country}
        </Link>
        <button type="button" onClick={dismiss}>
          Stay here
        </button>
      </div>
    </aside>
  ))
}
