import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ArticleIndex } from '@/components/sections/blog'
import { articles } from '@/data/articles'
import { absoluteUrl } from '@/lib/site'
export const metadata: Metadata = { title: 'Technical Blog', alternates: { canonical: absoluteUrl('/blog') } }
export default function BlogPage() {
  if (!articles.some(article => article.published)) notFound()
  return <><header className="shell detail-heading"><h1>Technical Blog</h1></header><ArticleIndex standalone /></>
}
