import type { MetadataRoute } from 'next'
import { absoluteUrl, isIndexable } from '@/lib/site'
export default function robots(): MetadataRoute.Robots {
  return { rules: isIndexable ? { userAgent: '*', allow: '/', disallow: '/api/' } : { userAgent: '*', disallow: '/' }, sitemap: isIndexable ? absoluteUrl('/sitemap.xml') : undefined }
}
