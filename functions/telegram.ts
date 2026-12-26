import type { Quote } from '../lib/quote'

export type TelegramEnv = {
  TELEGRAM_BOT_TOKEN?: string
  TELEGRAM_CHAT_ID?: string
  /** Only for testing against a stand-in server. */
  TELEGRAM_API_BASE?: string
}

/** Sent as plain text on purpose, so nothing a visitor types is treated as formatting. */
function quoteMessage(quote: Quote, country: string) {
  const rows: [string, string][] = [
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
  ]
  // Keep each answer on its own line, so nobody can fake a row by typing a line break.
  const details = rows.filter(([, value]) => value).map(([label, value]) => `${label}: ${value.replace(/\s+/g, ' ')}`)
  return ['New quote request', '', ...details, '', 'Project:', quote.project].join('\n')
}

export async function sendQuoteToTelegram(env: TelegramEnv, quote: Quote, country: string) {
  const { TELEGRAM_BOT_TOKEN: token, TELEGRAM_CHAT_ID: chatId } = env
  if (!token || !chatId) throw new Error('TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID must both be set')

  const response = await fetch(`${env.TELEGRAM_API_BASE ?? 'https://api.telegram.org'}/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text: quoteMessage(quote, country),
      link_preview_options: { is_disabled: true },
    }),
    signal: AbortSignal.timeout(8000),
  })

  if (!response.ok) {
    const reason = await response.json<{ description?: string }>().then((body) => body.description, () => undefined)
    throw new Error(`Telegram answered ${response.status}: ${reason ?? 'no reason given'}`)
  }
}
