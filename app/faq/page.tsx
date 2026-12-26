import type { Metadata } from 'next'
import { Questions } from '@/components/questions'
import { TwoWays } from '@/components/sections'
import { Shell } from '@/components/shell'
import { GENERAL_QUESTIONS, LOCAL_QUESTIONS, SERVICES } from '@/lib/services'

export const metadata: Metadata = {
  title: 'FAQ',
  description:
    'What it costs, how long it takes, who owns the code, Shopify or custom, and what people ask before they start a project with Kyzen Labs.',
  alternates: { canonical: '/faq' },
}

const GROUPS = [
  { id: 'working-with-us', name: 'Working with us', questions: GENERAL_QUESTIONS },
  ...SERVICES.map(({ slug, name, questions }) => ({ id: slug, name, questions })),
  { id: 'local-rules', name: 'Local payments and tax', questions: LOCAL_QUESTIONS },
]

export default function Faqs() {
  return (
    <Shell>
      <section className="page-head">
        <div className="w single">
          <div className="text">
            <h1>Questions and answers</h1>
            <p className="lead">What people ask us before they start.</p>
            <nav className="jump" aria-label="Topics">
              {GROUPS.map(({ id, name }) => (
                <a key={id} href={`#${id}`}>
                  {name}
                </a>
              ))}
            </nav>
          </div>
        </div>
      </section>

      <section className="sec sheet">
        <div className="w topics">
          {GROUPS.map(({ id, name, questions }) => (
            <div className="two" id={id} key={id}>
              <h2>{name}</h2>
              <Questions items={questions} />
            </div>
          ))}
        </div>
      </section>

      <TwoWays title="Still have a question?" />
    </Shell>
  )
}
