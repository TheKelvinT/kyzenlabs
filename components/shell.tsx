import { SiteFooter } from './site-footer'
import { SiteHeader } from './site-header'

type Props = { children: React.ReactNode; lang?: string }

export function Shell({ children, lang }: Props) {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main" lang={lang}>
        {children}
      </main>
      <SiteFooter />
    </>
  )
}
