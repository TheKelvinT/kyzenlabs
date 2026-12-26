'use client'

import { CALL_TIMES, LIMITS, readCall } from '@/lib/quote'
import { DateField, SendRow } from './form-parts'
import { useEnquiry } from './use-enquiry'

export function CallForm() {
  const { status, problem, done, invalid, error, restart, form } = useEnquiry(readCall)

  if (status === 'sent') {
    return (
      <div className="form done" role="status" tabIndex={-1} ref={done}>
        <h2>Thank you. We&rsquo;ll confirm the time.</h2>
        <p className="lead">An engineer will message you on the number you gave us to agree the exact time.</p>
        <div>
          <button type="button" className="btn" onClick={restart}>
            Book another call
          </button>
        </div>
      </div>
    )
  }

  return (
    <form className="form" id="call" {...form}>
      <input type="hidden" name="kind" value="call" />
      <p className="muted">Fields marked * are required.</p>

      <div className="fields">
        <div>
          <label className="field">
            Your name *
            <input className="input" name="name" autoComplete="name" maxLength={LIMITS.name} aria-required="true" {...invalid('name')} />
          </label>
          {error('name')}
        </div>
        <div>
          <label className="field">
            Phone or WhatsApp *
            <input className="input" type="tel" name="phone" autoComplete="tel" maxLength={LIMITS.phone} aria-required="true" {...invalid('phone')} />
          </label>
          {error('phone')}
        </div>
      </div>

      <div>
        <label className="label" htmlFor="day">
          Which day suits you?
        </label>
        <DateField id="day" />
      </div>

      <fieldset>
        <legend>What time of day?</legend>
        <div className="checks">
          {CALL_TIMES.map((time) => (
            <label key={time}>
              <input type="radio" name="time" value={time} defaultChecked={time === 'Any time'} />
              {time}
            </label>
          ))}
        </div>
      </fieldset>

      <div>
        <label className="label" htmlFor="topic">
          What would you like to talk about?
        </label>
        <textarea
          className="input"
          id="topic"
          name="topic"
          rows={4}
          maxLength={LIMITS.project}
          placeholder="One line is plenty. For example: our stock never matches."
        />
      </div>

      <SendRow label="Book the call" sending={status === 'sending'} problem={problem} />
    </form>
  )
}
