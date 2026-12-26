/**
 * How the visitor's country reaches the page: functions/_middleware.ts adds this to <html> on Cloudflare.
 * It's missing in `next dev`, where the form falls back to the clock's time zone.
 */
export const COUNTRY_ATTRIBUTE = 'data-country'
