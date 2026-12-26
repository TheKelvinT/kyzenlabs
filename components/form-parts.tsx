'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState } from 'react'
import { dateText, TRAP_FIELD } from '@/lib/quote'

function openPicker(event: React.SyntheticEvent<HTMLInputElement>) {
  try {
    event.currentTarget.showPicker()
  } catch {
    // Older browsers open it on their own, or let people type the date.
  }
}

/** Browsers pick their own format for date fields, so the real one sits invisibly on top of our text. */
export function DateField({ id }: { id: string }) {
  const [value, setValue] = useState('')
  return (
    <div className="input date">
      <span className={value ? undefined : 'empty'} aria-hidden="true">
        {dateText(value) || 'dd mmm yyyy'}
      </span>
      <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
        <path d="M1.5 3.5h15v13h-15zM1.5 7.5h15M5.5 1v4M12.5 1v4" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
      <input
        id={id}
        type="date"
        name={id}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        onClick={openPicker}
        onKeyDown={(event) => {
          if (event.key !== 'Enter' && event.key !== ' ') return
          event.preventDefault()
          openPicker(event)
        }}
      />
    </div>
  )
}

/** The end of every form: the hidden fields, any problem, the button and the promise about privacy. */
export function SendRow({ label, sending, problem }: { label: string; sending: boolean; problem: string }) {
  const pathname = usePathname()
  return (
    <>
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
        <button type="submit" className="btn" disabled={sending}>
          {sending ? 'Sending…' : label}
        </button>
        <p className="muted small">
          We only use your details to reply about this project. Read our <Link href="/privacy">privacy policy</Link>.
        </p>
      </div>
    </>
  )
}
