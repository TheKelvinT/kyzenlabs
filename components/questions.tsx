import type { Question } from '@/lib/services'

export function Questions({ items, openFirst }: { items: Question[]; openFirst?: boolean }) {
  return (
    <div className="questions">
      {items.map(({ q, a }, i) => (
        <details name="faq" className="qa" key={q} open={openFirst && i === 0}>
          <summary>{q}</summary>
          <p>{a}</p>
        </details>
      ))}
    </div>
  )
}
