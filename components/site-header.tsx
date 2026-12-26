'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { Logo } from './logo'
import { ThemeToggle } from './theme-toggle'

const PAGES = [
  { href: '/services', label: 'Services' },
  { href: '/faq', label: 'FAQ' },
  { href: '/about', label: 'About us' },
]

export function SiteHeader() {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)

  const close = () => setMenuOpen(false)

  useEffect(() => {
    if (!menuOpen) return
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape') return
      setMenuOpen(false)
      toggle.current?.focus()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [menuOpen])

  const links = PAGES.map(({ href, label }) => (
    <Link key={href} href={href} aria-current={pathname.startsWith(href) ? 'page' : undefined} onClick={close}>
      {label}
    </Link>
  ))

  return (
    <header className="nav">
      <div className="w bar">
        <Link className="home" href="/" aria-label="Kyzen Labs home" onClick={close}>
          <Logo />
        </Link>
        <nav className="links" aria-label="Main">
          {links}
          <ThemeToggle />
          <Link className="btn s" href="/contact">
            Get in touch
          </Link>
        </nav>
        <div className="compact">
          <Link className="btn s" href="/contact" onClick={close}>
            Get in touch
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
          {links}
          <ThemeToggle />
        </nav>
      )}
    </header>
  )
}
