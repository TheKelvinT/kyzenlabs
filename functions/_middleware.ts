import { COUNTRY_ATTRIBUTE } from '../lib/region'

/**
 * Writes the visitor's country into every page, so the quote form can start in their currency.
 * public/_routes.json decides which addresses run this.
 */
export const onRequest: PagesFunction = async ({ request, next }) => {
  // The separate Malaysia and Singapore home pages are gone.
  if (['/my', '/sg'].includes(new URL(request.url).pathname)) {
    return new Response(null, { status: 301, headers: { location: '/' } })
  }

  const country = request.cf?.country
  const file = await next()
  if (typeof country !== 'string' || !file.headers.get('content-type')?.includes('text/html')) return file

  // This copy is for one visitor. Without the file's ETag, browsers fetch it again instead of reusing an old one.
  const page = new Response(file.body, file)
  page.headers.delete('etag')
  page.headers.set('cache-control', 'private, no-cache')

  return new HTMLRewriter()
    .on('html', { element: (html) => void html.setAttribute(COUNTRY_ATTRIBUTE, country) })
    .transform(page)
}
