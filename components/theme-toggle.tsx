'use client'

import { THEME_KEY } from '@/lib/theme'

/** Follows the device until someone picks. Picking the device's own setting goes back to following it. */
function toggleTheme() {
  const root = document.documentElement
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark'
  const device = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
  root.dataset.theme = next
  try {
    if (next === device) localStorage.removeItem(THEME_KEY)
    else localStorage.setItem(THEME_KEY, next)
  } catch {
    // Storage is blocked: the choice still holds until the next page load.
  }
}

/** The stylesheet shows whichever half fits the current theme, so the button is right from the first paint. */
export function ThemeToggle() {
  return (
    <button type="button" className="theme-toggle" onClick={toggleTheme}>
      <span className="day">
        <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M16.5 12.2A7 7 0 0 1 7.8 3.5a7 7 0 1 0 8.7 8.7z" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        </svg>
        <span className="label">Dark mode</span>
      </span>
      <span className="night">
        <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
          <path
            d="M10 6.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zM10 1v2.2M10 16.8V19M1 10h2.2M16.8 10H19M3.6 3.6l1.6 1.6M14.8 14.8l1.6 1.6M3.6 16.4l1.6-1.6M14.8 5.2l1.6-1.6"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
        <span className="label">Light mode</span>
      </span>
    </button>
  )
}
