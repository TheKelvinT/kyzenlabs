'use client'

import { useEffect, useRef, useState } from 'react'
import type { QuoteErrors, QuoteField } from '@/lib/quote'
import { EMAIL } from '@/lib/site'

const FAILED = `That didn't send. Your answers are still here, so try again in a minute or email us at ${EMAIL}.`
const TOO_MANY = "You've sent a few requests already. Please wait ten minutes, then try again."

declare global {
  interface Window {
    umami?: { track: (event: string) => void }
  }
}

type Read = (form: FormData) => { errors: QuoteErrors; valid: boolean }

/** Checking, sending and reporting back, shared by the quote form and the call form. */
export function useEnquiry(read: Read) {
  const [errors, setErrors] = useState<QuoteErrors>({})
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle')
  const [problem, setProblem] = useState('')
  const done = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (status === 'sent') done.current?.focus()
  }, [status])

  function showErrors(form: HTMLFormElement, found: QuoteErrors) {
    setErrors(found)
    // The first one in the order people see them.
    const first = [...form.elements].find((element) => (element as HTMLInputElement).name in found)
    ;(first as HTMLElement | undefined)?.focus()
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (status === 'sending') return
    const form = event.currentTarget
    const data = new FormData(form)
    const { errors: found, valid } = read(data)
    setProblem('')
    if (!valid) return showErrors(form, found)

    setErrors({})
    setStatus('sending')
    try {
      const response = await fetch('/api/enquiry', { method: 'POST', body: data })
      if (response.ok) {
        // Missing when an ad blocker stops it. Only the name is sent, never the answers.
        window.umami?.track(data.get('kind') === 'call' ? 'Call request' : 'Enquiry')
        return setStatus('sent')
      }
      setStatus('idle')
      if (response.status === 422) return showErrors(form, (await response.json()).errors)
      setProblem(response.status === 429 ? TOO_MANY : FAILED)
    } catch {
      setStatus('idle')
      setProblem(FAILED)
    }
  }

  function onInput(event: React.FormEvent<HTMLFormElement>) {
    const { name } = event.target as HTMLInputElement
    // Either an email or a phone number will do, so filling in one settles both.
    const settled = name === 'email' || name === 'phone' ? ['email', 'phone'] : [name]
    if (settled.some((field) => field in errors)) {
      setErrors((found) => Object.fromEntries(Object.entries(found).filter(([field]) => !settled.includes(field))))
    }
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

  return {
    status,
    errors,
    problem,
    done,
    invalid,
    error,
    restart: () => setStatus('idle'),
    form: { method: 'post', action: '/api/enquiry', noValidate: true, onSubmit, onInput } as const,
  }
}
