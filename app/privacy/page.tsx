import type { Metadata } from 'next'
import { Shell } from '@/components/shell'
import { english, malay } from './content'

export const metadata: Metadata = {
  title: 'Privacy policy',
  description: 'What Kyzen Labs receives when you use this website, what we use it for, and the choices you have.',
  alternates: { canonical: '/privacy' },
}

export default function Privacy() {
  return (
    <Shell>
      <section className="page-head">
        <div className="w single">
          <div className="text">
            <h1>Privacy policy</h1>
            <p className="lead">
              We use your details to reply about your project. This page explains what we receive, who handles it and how
              to have it changed or deleted.
            </p>
            <nav className="jump" aria-label="Language">
              <a href={`#${english.id}`}>English</a>
              <a href={`#${malay.id}`} lang="ms">
                Bahasa Melayu
              </a>
            </nav>
          </div>
        </div>
      </section>

      {[english, malay].map((notice, i) => (
        <section key={notice.id} id={notice.id} lang={notice.lang} className={i % 2 ? 'sec' : 'sec sheet'}>
          <div className="w notice">
            <div>
              <h2>{notice.title}</h2>
              <p className="muted updated">{notice.updated}</p>
            </div>
            <dl className="defs">
              {notice.items.map(({ topic, text }) => (
                <div key={topic}>
                  <dt>{topic}</dt>
                  <dd>
                    {text.map((paragraph, n) => (
                      <p key={n}>{paragraph}</p>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      ))}
    </Shell>
  )
}
