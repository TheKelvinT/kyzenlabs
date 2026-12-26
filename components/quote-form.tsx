'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import {
  BUDGETS,
  budgetText,
  CURRENCY_NAMES,
  type Currency,
  currencyForCountry,
  currencyForTimeZone,
  dateText,
  DEFAULT_BUDGET,
  FOUND,
  LIMITS,
  NEEDS,
  type QuoteErrors,
  type QuoteField,
  readQuote,
  TRAP_FIELD,
} from '@/lib/quote'
import { COUNTRY_ATTRIBUTE } from '@/lib/region'
import { EMAIL } from '@/lib/site'

const FIELD_ORDER: QuoteField[] = ['need', 'project', 'name', 'email', 'phone']

const FAILED = `That didn't send. Your answers are still here, so try again in a minute or email us at ${EMAIL}.`
const TOO_MANY = "You've sent a few requests already. Please wait ten minutes, then try again."

function openPicker(event: React.SyntheticEvent<HTMLInputElement>) {
  try {
    event.currentTarget.showPicker()
  } catch {
    // Older browsers open it on their own, or let people type the date.
  }
}

type Props = {
  /** Leave out to follow the visitor's country. */
  currency?: Currency
  phoneFirst?: boolean
}

export function QuoteForm({ currency: known, phoneFirst }: Props) {
  const pathname = usePathname()
  const [currency, setCurrency] = useState<Currency>(known ?? 'USD')
  const [budget, setBudget] = useState(DEFAULT_BUDGET)
  const [launch, setLaunch] = useState('')
  const [errors, setErrors] = useState<QuoteErrors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [problem, setProblem] = useState('')
  const done = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (known) return
    const country = document.documentElement.getAttribute(COUNTRY_ATTRIBUTE)
    setCurrency(
      country ? currencyForCountry(country) : currencyForTimeZone(Intl.DateTimeFormat().resolvedOptions().timeZone),
    )
  }, [known])

  useEffect(() => {
    if (status === 'sent') done.current?.focus()
  }, [status])

  function showErrors(form: HTMLFormElement, found: QuoteErrors) {
    setErrors(found)
    const first = FIELD_ORDER.filter((field) => found[field])
      .map((field) => form.querySelector<HTMLElement>(`[name="${field}"]`))
      .filter((element) => element !== null)
      .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))[0]
    first?.focus()
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'sending') return
    const form = event.currentTarget
    const data = new FormData(form)
    const { errors: found, valid } = readQuote(data)
    setProblem('')
    if (!valid) return showErrors(form, found)

    setErrors({})
    setStatus('sending')
    try {
      const response = await fetch('/api/enquiry', { method: 'POST', body: data })
      if (response.ok) return setStatus('sent')
      setStatus('idle')
      if (response.status === 422) return showErrors(form, (await response.json()).errors)
      setProblem(response.status === 429 ? TOO_MANY : FAILED)
    } catch {
      setStatus('idle')
      setProblem(FAILED)
    }
  }

  function clearError(event: React.FormEvent<HTMLFormElement>) {
    const { name } = event.target as HTMLInputElement
    if (name in errors) setErrors(({ [name as QuoteField]: _, ...rest }) => rest)
  }

  if (status === 'sent') {
    return (
      <div className="form done" id="quote" role="status" tabIndex={-1} ref={done}>
        <h2>We&rsquo;ve got it. Thank you.</h2>
        <p className="lead">
          An engineer will read your request and reply to you directly, with questions or a time to talk.
        </p>
        <div>
          <button
            type="button"
            className="btn"
            onClick={() => {
              setBudget(DEFAULT_BUDGET)
              setLaunch('')
              setStatus('idle')
            }}
          >
            Send another request
          </button>
        </div>
      </div>
    )
  }

  const invalid = (field: QuoteField) => ({
    'aria-invalid': errors[field] ? true : undefined,
    'aria-describedby': errors[field] ? `${field}-error` : undefined,
  })
  const error = (field: QuoteField) =>
    errors[field] && (
      <p className="error" id={`${field}-error`}>
        {errors[field]}
      </p>
    )

  const { min, max, step } = BUDGETS[currency]
  const email = (
    <div key="email">
      <label className="field">
        Email address *
        <input
          className="input"
          type="email"
          name="email"
          autoComplete="email"
          maxLength={LIMITS.email}
          aria-required="true"
          {...invalid('email')}
        />
      </label>
      {error('email')}
    </div>
  )
  const phone = (
    <div key="phone">
      <label className="field">
        Phone or WhatsApp *
        <input
          className="input"
          type="tel"
          name="phone"
          autoComplete="tel"
          maxLength={LIMITS.phone}
          aria-required="true"
          {...invalid('phone')}
        />
      </label>
      {error('phone')}
    </div>
  )

  return (
    <form
      className="form"
      id="quote"
      method="post"
      action="/api/enquiry"
      noValidate
      onSubmit={submit}
      onInput={clearError}
    >
      <p className="muted">Fields marked * are required.</p>

      <fieldset aria-describedby={errors.need ? 'need-error' : undefined}>
        <legend>
          What do you need? <span className="required">*</span>
        </legend>
        <div className="checks">
          {NEEDS.map((need) => (
            <label key={need}>
              <input type="checkbox" name="need" value={need} />
              {need}
            </label>
          ))}
        </div>
        {error('need')}
      </fieldset>

      <div>
        <label className="label" htmlFor="project">
          Tell us about the project <span className="required">*</span>
        </label>
        <p className="hint" id="project-hint">
          What should it do, and who will use it? Rough notes are fine.
        </p>
        <textarea
          className="input"
          id="project"
          name="project"
          rows={5}
          maxLength={LIMITS.project}
          placeholder="For example: we take 60 orders a day on WhatsApp and retype them into Excel."
          aria-required="true"
          aria-invalid={errors.project ? true : undefined}
          aria-describedby={errors.project ? 'project-hint project-error' : 'project-hint'}
        />
        {error('project')}
      </div>

      <div className="budget">
        <div className="row">
          <label className="label" htmlFor="budget">
            Rough budget
          </label>
          <span className="muted">{CURRENCY_NAMES[currency]}</span>
        </div>
        <output htmlFor="budget">{budgetText(currency, budget)}</output>
        <input type="hidden" name="currency" value={currency} />
        <input
          id="budget"
          type="range"
          name="budget"
          min={min}
          max={max}
          step={step}
          value={budget}
          onChange={(event) => setBudget(Number(event.target.value))}
          aria-valuetext={budgetText(currency, budget)}
        />
        <div className="row muted small" aria-hidden="true">
          <span>{budgetText(currency, min)}</span>
          <span>{budgetText(currency, max)}</span>
        </div>
      </div>

      <div>
        <label className="label" htmlFor="launch">
          Estimated launch date
        </label>
        {/* Browsers pick their own format for date fields, so the real one sits invisibly on top of our text. */}
        <div className="input date">
          <span className={launch ? undefined : 'empty'} aria-hidden="true">
            {dateText(launch) || 'dd mmm yyyy'}
          </span>
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path d="M1.5 3.5h15v13h-15zM1.5 7.5h15M5.5 1v4M12.5 1v4" fill="none" stroke="currentColor" strokeWidth="1.5" />
          </svg>
          <input
            id="launch"
            type="date"
            name="launch"
            value={launch}
            onChange={(event) => setLaunch(event.target.value)}
            onClick={openPicker}
            onKeyDown={(event) => {
              if (event.key !== 'Enter' && event.key !== ' ') return
              event.preventDefault()
              openPicker(event)
            }}
          />
        </div>
      </div>

      <fieldset>
        <legend>How can we reach you?</legend>
        <div className="fields">
          <div>
            <label className="field">
              Your name *
              <input
                className="input"
                type="text"
                name="name"
                autoComplete="name"
                maxLength={LIMITS.name}
                aria-required="true"
                {...invalid('name')}
              />
            </label>
            {error('name')}
          </div>
          <div>
            <label className="field">
              Company
              <input
                className="input"
                type="text"
                name="company"
                autoComplete="organization"
                maxLength={LIMITS.company}
              />
            </label>
          </div>
          {phoneFirst ? [phone, email] : [email, phone]}
        </div>
      </fieldset>

      <fieldset>
        <legend>How did you find us?</legend>
        <div className="checks">
          {FOUND.map((source) => (
            <label key={source}>
              <input type="checkbox" name="found" value={source} />
              {source}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="trap" aria-hidden="true">
        <label>
          Leave this empty
          <input type="text" name={TRAP_FIELD} tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <input type="hidden" name="page" value={pathname} />

      <div className="send">
        {problem && (
          <p className="error" role="alert">
            {problem}
          </p>
        )}
        <button type="submit" className="btn" disabled={status === 'sending'}>
          {status === 'sending' ? 'Sending…' : 'Request quote'}
        </button>
        <p className="muted small">
          We only use your details to reply about this project. Read our <Link href="/privacy">privacy policy</Link>.
        </p>
      </div>
    </form>
  )
}
