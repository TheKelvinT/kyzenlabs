'use client'

import { useEffect, useState } from 'react'
import {
  BUDGETS,
  budgetText,
  CURRENCY_NAMES,
  type Currency,
  currencyForCountry,
  currencyForTimeZone,
  DEFAULT_BUDGET,
  FOUND,
  LIMITS,
  NEEDS,
  readQuote,
} from '@/lib/quote'
import { COUNTRY_ATTRIBUTE } from '@/lib/region'
import { DateField, SendRow } from './form-parts'
import { useEnquiry } from './use-enquiry'

export function QuoteForm() {
  const { status, errors, problem, done, invalid, error, restart, form } = useEnquiry(readQuote)
  const [currency, setCurrency] = useState<Currency>('USD')
  const [budget, setBudget] = useState(DEFAULT_BUDGET)
  const [budgetSet, setBudgetSet] = useState(false)

  useEffect(() => {
    const country = document.documentElement.getAttribute(COUNTRY_ATTRIBUTE)
    setCurrency(
      country ? currencyForCountry(country) : currencyForTimeZone(Intl.DateTimeFormat().resolvedOptions().timeZone),
    )
  }, [])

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
              setBudgetSet(false)
              restart()
            }}
          >
            Send another request
          </button>
        </div>
      </div>
    )
  }

  const { min, max, step } = BUDGETS[currency]
  const email = (
    <div key="email">
      <label className="field">
        Email address
        <input
          className="input"
          type="email"
          name="email"
          autoComplete="email"
          maxLength={LIMITS.email}
          {...invalid('email')}
        />
      </label>
      {error('email')}
    </div>
  )
  const phone = (
    <div key="phone">
      <label className="field">
        Phone or WhatsApp
        <input
          className="input"
          type="tel"
          name="phone"
          autoComplete="tel"
          maxLength={LIMITS.phone}
          {...invalid('phone')}
        />
      </label>
      {error('phone')}
    </div>
  )

  return (
    <form className="form" id="quote" {...form}>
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
          How can we help? <span className="required">*</span>
        </label>
        <p className="hint" id="project-hint">
          A question or a project. Rough notes are fine.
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
        {budgetSet && <input type="hidden" name="budget_set" value="yes" />}
        <input
          id="budget"
          type="range"
          name="budget"
          min={min}
          max={max}
          step={step}
          value={budget}
          onChange={(event) => {
            setBudget(Number(event.target.value))
            setBudgetSet(true)
          }}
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
        <DateField id="launch" />
      </div>

      <fieldset aria-describedby="reach-hint">
        <legend>How can we reach you?</legend>
        <p className="hint" id="reach-hint">
          Leave an email or a number, whichever you prefer.
        </p>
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
          {email}
          {phone}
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

      <SendRow label="Send" sending={status === 'sending'} problem={problem} />
    </form>
  )
}
