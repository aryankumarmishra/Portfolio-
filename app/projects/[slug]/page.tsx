import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowUpRight, Github } from 'lucide-react'
import { projects } from '@/data/projects'
import { Architecture } from '@/components/sections/projects'
import { External } from '@/components/ui/primitives'
import { Lightbox, SafeImage } from '@/components/ui/media'
import { ShareButton } from '@/components/ui/article-tools'
import { absoluteUrl, jsonLd } from '@/lib/site'
import { portfolio } from '@/config/portfolio'

type Props = { params: Promise<{ slug: string }> }
export const dynamicParams = false
export function generateStaticParams() { return projects.map(({ slug }) => ({ slug })) }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const entry = projects.find(item => item.slug === slug)
  if (!entry) return {}
  const url = absoluteUrl(`/projects/${slug}`)
  return { title: entry.title, description: entry.summary, alternates: { canonical: url }, openGraph: { title: entry.title, description: entry.summary, url, images: entry.art ? [entry.art] : undefined } }
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const project = projects.find(item => item.slug === slug)
  if (!project) notFound()
  const { default: Case } = await import(`@/content/projects/${project.writeup ?? 'planned'}.mdx`)
  return <article className="shell detail page-enter">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd({
      '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: project.title, description: project.summary,
      url: absoluteUrl(`/projects/${slug}`), author: { '@type': 'Person', name: portfolio.name }, applicationCategory: project.category, sameAs: [project.repository, project.demo].filter(Boolean),
    }) }} />
    <Link className="inline-link back-link" href="/#projects"><ArrowLeft size={16} /> All projects</Link>
    <header className="detail-heading"><p className="eyebrow">{project.category} / {project.status}</p><h1>{project.title}</h1><p>{project.summary}</p>
      <ul className="tags" aria-label="Technologies">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
      <div className="detail-actions">
        {project.demo && <External className="button button-primary" href={project.demo}>Open live demo <ArrowUpRight size={16} /></External>}
        {project.repository && <External className="button button-secondary" href={project.repository}><Github size={17} /> Source code</External>}
        {project.video && <External className="button button-secondary" href={project.video}>Demo video <ArrowUpRight size={16} /></External>}
        <ShareButton title={project.title} />
      </div>
    </header>
    {project.art && <div className="detail-art"><SafeImage src={project.art} alt="" fill sizes="(max-width: 700px) 90vw, 1000px" /></div>}
    <div className="detail-body">
      <section><h2>{project.status === 'Planned' ? 'Proposed architecture' : 'System architecture'}</h2><Architecture steps={project.architecture} /></section>
      {project.metrics && <section><h2>Benchmark results</h2><div className="metrics">{project.metrics.map(metric => <div key={metric.label} className="panel"><strong>{metric.value}</strong><span>{metric.label}</span></div>)}</div>
        {project.methodology && <External className="inline-link" href={project.methodology}>Dataset and benchmark methodology <ArrowUpRight size={15} /></External>}
      </section>}
      <div className="prose"><Case /></div>
      {project.screenshots && <section><h2>Project screenshots</h2><Lightbox photos={project.screenshots} /></section>}
    </div>
  </article>
}
