/**
 * How the visitor's country reaches the page. functions/_middleware.ts adds these to <html> on Cloudflare:
 * data-country on every page, and data-suggest when the local page should be suggested.
 * They're missing in `next dev`, where the form falls back to the clock's time zone.
 */
export const COUNTRY_ATTRIBUTE = 'data-country'
export const SUGGEST_ATTRIBUTE = 'data-suggest'

/** Set once we've suggested a local page, so we only ask once. */
export const REGION_COOKIE = 'kz-region-asked'
