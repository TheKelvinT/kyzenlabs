export type TelegramEnv = {
  TELEGRAM_BOT_TOKEN?: string
  TELEGRAM_CHAT_ID?: string
  /** Only for testing against a stand-in server. */
  TELEGRAM_API_BASE?: string
}

export type Message = { title: string; rows: [string, string][]; body?: [string, string] }

/** Sent as plain text on purpose, so nothing a visitor types is treated as formatting. */
function asText({ title, rows, body }: Message) {
  // Keep each answer on its own line, so nobody can fake a row by typing a line break.
  const details = rows.filter(([, value]) => value).map(([label, value]) => `${label}: ${value.replace(/\s+/g, ' ')}`)
  return [title, '', ...details, ...(body?.[1] ? ['', `${body[0]}:`, body[1]] : [])].join('\n')
}

export async function sendToTelegram(env: TelegramEnv, message: Message) {
  const { TELEGRAM_BOT_TOKEN: token, TELEGRAM_CHAT_ID: chatId } = env
  if (!token || !chatId) throw new Error('TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID must both be set')

  const response = await fetch(`${env.TELEGRAM_API_BASE ?? 'https://api.telegram.org'}/bot${token}/sendMessage`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      chat_id: chatId,
      text: asText(message),
      link_preview_options: { is_disabled: true },
    }),
    signal: AbortSignal.timeout(8000),
  })

  if (!response.ok) {
    const reason = await response.json<{ description?: string }>().then((body) => body.description, () => undefined)
    throw new Error(`Telegram answered ${response.status}: ${reason ?? 'no reason given'}`)
  }
}
