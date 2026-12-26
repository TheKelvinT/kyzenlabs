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

/** The slider's range, in thousands. Both ends are open: "under" the lowest, the highest "or more". */
export const BUDGETS: Record<Currency, { sign: string; min: number; max: number; step: number }> = {
  SGD: { sign: 'S$', min: 5, max: 50, step: 1 },
  MYR: { sign: 'RM', min: 5, max: 150, step: 5 },
  USD: { sign: 'US$', min: 5, max: 50, step: 1 },
}

export const DEFAULT_BUDGET = 10

export function budgetText(currency: Currency, thousands: number) {
  const { sign, min, max } = BUDGETS[currency]
  if (!Number.isInteger(thousands) || thousands < min || thousands > max) return 'Not given'
  if (thousands === min) return `Under ${sign}${min}k`
  return thousands === max ? `${sign}${max}k or more` : `About ${sign}${thousands}k`
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** '2027-03-05' becomes '05 Mar 2027'. Anything else becomes ''. */
export function dateText(iso: string) {
  const [, year, month, day] = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso) ?? []
  const name = MONTHS[Number(month) - 1]
  return name ? `${day} ${name} ${year}` : ''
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

export const NO_CONTACT = 'Leave an email address or a phone number so we can reply.'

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

  const quote = {
    need: picks('need', NEEDS),
    project: text('project', LIMITS.project),
    // The slider always has a value, so say when nobody chose it.
    budget: budgetText(currency, Number(text('budget', 3))) + (form.has('budget_set') ? '' : ' (slider not moved)'),
    currency,
    launch: dateText(text('launch', 10)),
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
  // One way to reply is enough, but whatever they did fill in has to work.
  if (!quote.email && !quote.phone) errors.email = NO_CONTACT
  if (quote.email && !/^\S+@\S+\.\S+$/.test(quote.email)) errors.email = ERRORS.email
  if (quote.phone && quote.phone.replace(/\D/g, '').length < 7) errors.phone = ERRORS.phone

  return { quote, errors, valid: Object.keys(errors).length === 0 }
}

export type Quote = ReturnType<typeof readQuote>['quote']

export const CALL_TIMES = ['Morning', 'Afternoon', 'Evening', 'Any time']

export function readCall(form: FormData) {
  const text = (key: string, max: number) => {
    const value = form.get(key)
    return typeof value === 'string' ? value.trim().slice(0, max) : ''
  }
  const call = {
    name: text('name', LIMITS.name),
    phone: text('phone', LIMITS.phone),
    day: dateText(text('day', 10)),
    time: CALL_TIMES.find((time) => time === form.get('time')) ?? 'Any time',
    topic: text('topic', LIMITS.project),
    page: text('page', 60),
  }

  const errors: QuoteErrors = {}
  if (!call.name) errors.name = ERRORS.name
  if (call.phone.replace(/\D/g, '').length < 7) errors.phone = ERRORS.phone

  return { call, errors, valid: Object.keys(errors).length === 0 }
}
