'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { Logo } from './logo'

const PAGES = [
  { href: '/services', label: 'What we build' },
  { href: '/about', label: 'About us' },
]

const REGIONS = [
  { href: '/', label: 'Global' },
  { href: '/my', label: 'Malaysia' },
  { href: '/sg', label: 'Singapore' },
]

export function SiteHeader() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const region = useRef<HTMLDetailsElement>(null)
  const toggle = useRef<HTMLButtonElement>(null)

  // The country pages carry their own form, in the local currency.
  const quoteHref = pathname === '/my' || pathname === '/sg' ? '#quote' : '/contact'
  const current = (href: string) => (pathname === href ? 'page' : undefined)

  function closeAll() {
    setMenuOpen(false)
    if (region.current) region.current.open = false
  }

  useEffect(() => {
    function onPointerDown(event: PointerEvent) {
      if (region.current?.open && !region.current.contains(event.target as Node)) region.current.open = false
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      if (region.current?.open) {
        region.current.open = false
        region.current.querySelector('summary')?.focus()
      }
      setMenuOpen((open) => {
        if (open) toggle.current?.focus()
        return false
      })
    }
    document.addEventListener('pointerdown', onPointerDown)
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.removeEventListener('pointerdown', onPointerDown)
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [])

  const links = (items: typeof PAGES) =>
    items.map(({ href, label }) => (
      <Link key={href} href={href} aria-current={current(href)} onClick={closeAll}>
        {label}
      </Link>
    ))

  return (
    <header className="nav">
      <div className="w bar">
        <Link className="home" href="/" aria-label="Kyzen Labs home" onClick={closeAll}>
          <Logo />
        </Link>
        <nav className="links" aria-label="Main">
          {links(PAGES)}
          <details className="region" ref={region}>
            <summary>
              Region
              <svg width="12" height="8" viewBox="0 0 12 8" aria-hidden="true">
                <path d="M1 1l5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </summary>
            <div>{links(REGIONS)}</div>
          </details>
          <Link className="btn s" href={quoteHref} onClick={closeAll}>
            Request a quote
          </Link>
        </nav>
        <div className="compact">
          <Link className="btn s" href={quoteHref} onClick={closeAll}>
            Get a quote
          </Link>
          <button
            type="button"
            className="menu-toggle"
            ref={toggle}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="menu"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <svg width="20" height="14" viewBox="0 0 20 14" aria-hidden="true">
              <path
                d={menuOpen ? 'M4 1l12 12M16 1L4 13' : 'M0 1h20M0 7h20M0 13h20'}
                stroke="currentColor"
                strokeWidth="1.8"
              />
            </svg>
          </button>
        </div>
      </div>
      {menuOpen && (
        <nav id="menu" className="menu" aria-label="Menu">
          {links(PAGES)}
          {links(REGIONS)}
        </nav>
      )}
    </header>
  )
}
