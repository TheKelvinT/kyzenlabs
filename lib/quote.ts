/** Everything the quote form and the server agree on. */

export const NEEDS = [
  'Website or landing page',
  'Custom software',
  'AI automation',
  'Online store',
  'WhatsApp or Telegram',
  'Booking and payments',
  'ERP system',
  'Admin tools',
  'Mobile app',
  'SEO and GEO',
  'UI and UX design',
  'Branding',
  'Not sure yet',
]

export const FOUND = ['Search', 'Word of mouth', 'Social media', 'Other']

export type Currency = 'SGD' | 'MYR' | 'USD'

export const CURRENCY_NAMES: Record<Currency, string> = {
  SGD: 'Singapore dollars',
  MYR: 'Malaysian ringgit',
  USD: 'US dollars',
}

export const BUDGETS: Record<Currency, string[]> = {
  SGD: ['Under S$5k', 'S$5k to S$15k', 'S$15k to S$30k', 'S$30k to S$50k', 'S$50k or more'],
  MYR: ['Under RM5k', 'RM5k to RM15k', 'RM15k to RM50k', 'RM50k to RM150k', 'RM150k or more'],
  USD: ['Under US$5k', 'US$5k to US$15k', 'US$15k to US$30k', 'US$30k to US$50k', 'US$50k or more'],
}

export function currencyForCountry(country: string): Currency {
  return country === 'SG' ? 'SGD' : country === 'MY' ? 'MYR' : 'USD'
}

export function currencyForTimeZone(zone: string): Currency {
  if (zone === 'Asia/Singapore') return 'SGD'
  return zone === 'Asia/Kuala_Lumpur' || zone === 'Asia/Kuching' ? 'MYR' : 'USD'
}

export const LIMITS = { project: 2500, name: 100, company: 120, email: 254, phone: 40 }

/** Hidden field that people never see. Only bots fill it in. */
export const TRAP_FIELD = 'kz_ref'

export const ERRORS = {
  need: 'Choose at least one, or "Not sure yet".',
  project: 'Write a sentence or two so we can prepare.',
  name: 'Enter your name.',
  email: 'Enter an email address we can reply to.',
  phone: 'Enter a number we can reach you on.',
}

export type QuoteField = keyof typeof ERRORS
export type QuoteErrors = Partial<Record<QuoteField, string>>

export function readQuote(form: FormData) {
  const text = (key: string, max: number) => {
    const value = form.get(key)
    return typeof value === 'string' ? value.trim().slice(0, max) : ''
  }
  const picks = (key: string, options: string[]) => options.filter((option) => form.getAll(key).includes(option))

  const currencyText = text('currency', 3)
  const currency: Currency = currencyText in BUDGETS ? (currencyText as Currency) : 'USD'
  const launch = text('launch', 10)

  const quote = {
    need: picks('need', NEEDS),
    project: text('project', LIMITS.project),
    budget: BUDGETS[currency][Number(text('budget', 1))] ?? 'Not given',
    currency,
    launch: /^\d{4}-\d{2}-\d{2}$/.test(launch) ? launch : '',
    name: text('name', LIMITS.name),
    company: text('company', LIMITS.company),
    email: text('email', LIMITS.email),
    phone: text('phone', LIMITS.phone),
    found: picks('found', FOUND),
    page: text('page', 60),
  }

  const errors: QuoteErrors = {}
  if (!quote.need.length) errors.need = ERRORS.need
  if (!quote.project) errors.project = ERRORS.project
  if (!quote.name) errors.name = ERRORS.name
  if (!/^\S+@\S+\.\S+$/.test(quote.email)) errors.email = ERRORS.email
  if (quote.phone.replace(/\D/g, '').length < 7) errors.phone = ERRORS.phone

  return { quote, errors, valid: Object.keys(errors).length === 0 }
}

export type Quote = ReturnType<typeof readQuote>['quote']
