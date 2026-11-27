import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { articles } from '@/data/articles'
import { portfolio } from '@/config/portfolio'
import { ReadingTools, ShareButton } from '@/components/ui/article-tools'
import { SafeImage } from '@/components/ui/media'
import { absoluteUrl, jsonLd } from '@/lib/site'

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() { return articles.filter(article => article.published).map(({ slug }) => ({ slug })) }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const article = articles.find(item => item.slug === slug && item.published)
  if (!article) return {}
  const url = absoluteUrl(`/blog/${slug}`)
  return { title: article.title, description: article.summary, alternates: { canonical: url }, openGraph: { type: 'article', title: article.title, description: article.summary, url, publishedTime: article.date, images: article.cover ? [article.cover] : undefined } }
}
export default async function BlogPost({ params }: Props) {
  const { slug } = await params
  const article = articles.find(item => item.slug === slug && item.published)
  if (!article) notFound()
  const { default: Article } = await import(`@/content/blog/${slug}.mdx`)
  const related = articles.filter(item => item.published && item.slug !== slug && (item.category === article.category || item.tags.some(tag => article.tags.includes(tag)))).slice(0, 3)
  return <article className="shell detail page-enter">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd({
      '@context': 'https://schema.org', '@type': 'BlogPosting', headline: article.title, description: article.summary, datePublished: article.date,
      url: absoluteUrl(`/blog/${slug}`), image: article.cover && absoluteUrl(article.cover), author: { '@type': 'Person', name: portfolio.name },
    }) }} />
    <Link className="inline-link back-link" href="/blog"><ArrowLeft size={16} /> All articles</Link>
    <header className="detail-heading"><p className="eyebrow">{article.category} / <time dateTime={article.date}>{article.date}</time></p><h1>{article.title}</h1><p>{article.summary}</p><ul className="tags">{article.tags.map(tag => <li key={tag}>{tag}</li>)}</ul><div className="detail-actions"><ShareButton title={article.title} /></div></header>
    {article.cover && <div className="detail-art"><SafeImage src={article.cover} alt="" fill sizes="(max-width: 700px) 90vw, 1000px" /></div>}
    <div className="detail-body"><ReadingTools /><div className="prose" id="article-body"><Article /></div>
      {related.length > 0 && <section><h2>Related articles</h2><ul>{related.map(item => <li key={item.slug}><Link href={`/blog/${item.slug}`}>{item.title}</Link></li>)}</ul></section>}
    </div>
  </article>
}
