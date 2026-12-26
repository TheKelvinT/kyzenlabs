import type { MetadataRoute } from 'next'
import { SERVICES } from '@/lib/services'
import { SITE_URL } from '@/lib/site'

export const dynamic = 'force-static'

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = ['', '/my', '/sg', '/services', '/business-systems', '/faq', '/about', '/book-a-call', '/contact', '/privacy']
  return [...pages, ...SERVICES.map(({ slug }) => `/services/${slug}`)].map((path) => ({
    url: `${SITE_URL}${path}`,
  }))
}
