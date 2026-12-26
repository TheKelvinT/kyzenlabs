import { COUNTRY_ATTRIBUTE, REGION_COOKIE, SUGGEST_ATTRIBUTE } from '../lib/region'

/** Writes the visitor's country into the page. public/_routes.json decides which addresses run this. */
export const onRequest: PagesFunction = async ({ request, next }) => {
  const file = await next()
  const country = request.cf?.country
  if (typeof country !== 'string' || !file.headers.get('content-type')?.includes('text/html')) return file

  // Someone already on a local page doesn't need pointing to one.
  const onLocalPage = ['/my', '/sg'].includes(new URL(request.url).pathname)
  const asked = onLocalPage || request.headers.get('cookie')?.includes(`${REGION_COOKIE}=`)
  // This copy is for one visitor. Without the file's ETag, browsers fetch it again instead of reusing an old one.
  const page = new Response(file.body, file)
  page.headers.delete('etag')
  page.headers.set('cache-control', 'private, no-cache')

  return new HTMLRewriter()
    .on('html', {
      element(html) {
        html.setAttribute(COUNTRY_ATTRIBUTE, country)
        if (!asked && (country === 'MY' || country === 'SG')) html.setAttribute(SUGGEST_ATTRIBUTE, country)
      },
    })
    .transform(page)
}
