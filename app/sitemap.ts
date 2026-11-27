import type { MetadataRoute } from 'next'
import { projects } from '@/data/projects'
import { articles } from '@/data/articles'
import { achievements, gallery } from '@/data/achievements'
import { certificates } from '@/data/certificates'
import { absoluteUrl, isIndexable } from '@/lib/site'
export default function sitemap(): MetadataRoute.Sitemap {
  if (!isIndexable) return []
  const pages = ['/', '/privacy', ...projects.map(item => `/projects/${item.slug}`)]
  if (achievements.some(item => item.verified) || certificates.length) pages.push('/achievements')
  if (gallery.length) pages.push('/gallery')
  if (articles.some(item => item.published)) pages.push('/blog', ...articles.filter(item => item.published).map(item => `/blog/${item.slug}`))
  return pages.map(path => ({ url: absoluteUrl(path)! }))
}
