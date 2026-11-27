'use client'

import { useState } from 'react'
import Link from 'next/link'
import { BookOpen, Search } from 'lucide-react'
import { articles } from '@/data/articles'
import { SectionHeading } from '@/components/ui/primitives'
import { SafeImage } from '@/components/ui/media'

export function ArticleIndex({ standalone = false }: { standalone?: boolean }) {
  const [query, setQuery] = useState('')
  const published = articles.filter(item => item.published).sort((a, b) => b.date.localeCompare(a.date))
  if (!published.length) return null
  const shown = published.filter(item => [item.title, item.summary, item.category, ...item.tags].join(' ').toLowerCase().includes(query.toLowerCase().trim()))
  return <section id="blog" className="section shell">
    {!standalone && <SectionHeading label="Writing" title="Technical Blog" icon={<BookOpen size={16} />} />}
    <label className="search-field"><Search size={18} /><input type="search" aria-label="Search articles" placeholder="Search articles" value={query} onChange={event => setQuery(event.target.value)} /></label>
    <div className="blog-grid">{shown.map(item => <article className="panel blog-card" key={item.slug}>
      {item.cover && <SafeImage src={item.cover} alt="" width={720} height={400} sizes="(max-width: 700px) 90vw, 400px" />}
      <p className="eyebrow">{item.category} / <time dateTime={item.date}>{item.date}</time></p>
      <h3><Link href={`/blog/${item.slug}`}>{item.title}</Link></h3><p>{item.summary}</p>
    </article>)}</div>
    {shown.length === 0 && <p role="status">No matching articles.</p>}
  </section>
}
