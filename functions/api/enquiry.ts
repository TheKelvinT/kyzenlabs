import { readCall, readQuote, TRAP_FIELD } from '../../lib/quote'
import { type Message, sendToTelegram, type TelegramEnv } from '../telegram'

const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5
const MAX_BODY_BYTES = 64 * 1024

// Held in memory, so each running copy of this function counts on its own. Enough to slow a simple bot down.
const recent = new Map<string, number[]>()

function tooMany(ip: string) {
  const now = Date.now()
  for (const [key, times] of recent) {
    if (now - times[times.length - 1] > WINDOW_MS) recent.delete(key)
  }
  const times = (recent.get(ip) ?? []).filter((time) => now - time < WINDOW_MS)
  if (times.length >= MAX_PER_WINDOW) return true
  recent.set(ip, [...times, now])
  return false
}

function fromThisSite(request: Request) {
  const origin = request.headers.get('origin')
  if (!origin) return true
  return URL.canParse(origin) && new URL(origin).host === new URL(request.url).host
}

function readForm(form: FormData, country: string) {
  if (form.get('kind') === 'call') {
    const { call, errors, valid } = readCall(form)
    const message: Message = {
      title: 'New call request',
      rows: [
        ['Name', call.name],
        ['Phone', call.phone],
        ['Day', call.day || 'Any day'],
        ['Time', call.time],
        ['Country', country],
        ['Sent from', call.page],
      ],
      body: ['Wants to talk about', call.topic],
    }
    return { message, errors, valid }
  }
  const { quote, errors, valid } = readQuote(form)
  const message: Message = {
    title: 'New quote request',
    rows: [
      ['Name', quote.name],
      ['Company', quote.company],
      ['Phone', quote.phone],
      ['Email', quote.email],
      ['Needs', quote.need.join(', ')],
      ['Budget', quote.budget],
      ['Launch', quote.launch],
      ['Found us via', quote.found.join(', ')],
      ['Country', country],
      ['Sent from', quote.page],
    ],
    body: ['Project', quote.project],
  }
  return { message, errors, valid }
}

export const onRequestPost: PagesFunction<TelegramEnv> = async ({ request, env }) => {
  if (!fromThisSite(request)) return Response.json({ error: 'forbidden' }, { status: 403 })
  if (Number(request.headers.get('content-length') ?? 0) > MAX_BODY_BYTES) {
    return Response.json({ error: 'too_large' }, { status: 413 })
  }

  let form: FormData
  try {
    form = await request.formData()
  } catch {
    return Response.json({ error: 'bad_request' }, { status: 400 })
  }

  // Tell bots it worked so they don't try again.
  if (form.get(TRAP_FIELD)) return Response.json({ ok: true })

  const { message, errors, valid } = readForm(form, String(request.cf?.country ?? ''))
  if (!valid) return Response.json({ error: 'invalid', errors }, { status: 422 })

  if (tooMany(request.headers.get('cf-connecting-ip') ?? 'unknown')) {
    return Response.json({ error: 'too_many' }, { status: 429 })
  }

  try {
    await sendToTelegram(env, message)
  } catch (error) {
    // The reason only. Never the token or the visitor's details.
    console.error('Enquiry not delivered:', error instanceof Error ? error.message : 'unknown error')
    return Response.json({ error: 'not_delivered' }, { status: 502 })
  }
  return Response.json({ ok: true })
}
