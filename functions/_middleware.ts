import { COUNTRY_ATTRIBUTE } from '../lib/region'

const LOCAL_HOME: Record<string, string> = { MY: '/my', SG: '/sg' }

/**
 * Opens the local home page for visitors from Malaysia and Singapore, and writes the country into every page.
 * `/?region=global` always shows the global page. public/_routes.json decides which addresses run this.
 */
export const onRequest: PagesFunction = async ({ request, next }) => {
  const country = request.cf?.country
  const url = new URL(request.url)
  const localHome = typeof country === 'string' && LOCAL_HOME[country]
  if (localHome && url.pathname === '/' && !url.searchParams.has('region')) {
    return new Response(null, {
      status: 302,
      headers: { location: localHome + url.search, 'cache-control': 'private, no-store' },
    })
  }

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
