import { SiteFooter } from './site-footer'
import { SiteHeader } from './site-header'

type Props = { children: React.ReactNode; bar?: React.ReactNode; lang?: string }

export function Shell({ children, bar, lang }: Props) {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      {bar}
      <SiteHeader />
      <main id="main" lang={lang}>
        {children}
      </main>
      <SiteFooter />
    </>
  )
}
