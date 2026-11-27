'use client'

import { useState } from 'react'
import Link from 'next/link'
import { ArrowRight, ArrowUpRight, Blocks, Braces, CircuitBoard, Clapperboard, Database, FlaskConical, Search } from 'lucide-react'
import { useReducedMotion } from 'motion/react'
import * as m from 'motion/react-m'
import { type Project, projects } from '@/data/projects'
import { External, SectionHeading } from '@/components/ui/primitives'
import { SafeImage } from '@/components/ui/media'
import { Filters } from '@/components/ui/filters'

const icons = { 'mini-search-engine': Search, 'movie-recommendation': Clapperboard, 'ai-lab': FlaskConical }
const categories = ['All Projects', ...Array.from(new Set(projects.map(project => project.category)))]
const firstLayout = new Map([['hybrid-rag', 'wide'], ['sahayak-ai', 'narrow']])

function ProjectCard({ project, size }: { project: Project; size?: string }) {
  const Icon = icons[project.slug as keyof typeof icons] ?? Database
  const reduced = useReducedMotion()
  return <m.article className={`project-card ${size ?? ''}`} initial={false} whileHover={reduced ? undefined : { y: -3 }} data-tint={project.tint}>
    <Link className="project-image" href={`/projects/${project.slug}`} prefetch={false} aria-label={`View ${project.title} case study`}>
      {project.art ? <SafeImage src={project.art} alt="" fill sizes={size === 'wide' ? '(max-width: 700px) 92vw, 690px' : '(max-width: 700px) 92vw, 420px'} /> : <span className="project-fallback" aria-hidden><Icon size={59} strokeWidth={1.1} /></span>}
      <span className="project-category">{project.category}</span>
    </Link>
    <div className="project-card-content">
      <p className={`project-status ${project.status === 'Completed' ? 'completed' : ''}`}><span />{project.status}</p>
      <h3><Link href={`/projects/${project.slug}`} prefetch={false}>{project.title}</Link></h3>
      <p className="project-summary">{project.summary}</p>
      <ul className="tags" aria-label="Technologies">{project.tags.map(tag => <li key={tag}>{tag}</li>)}</ul>
      <div className="project-links"><Link href={`/projects/${project.slug}`} prefetch={false} aria-label={`Case study: ${project.title}`}>Case study <ArrowRight size={15} aria-hidden /></Link>{project.demo && <External href={project.demo}>Live demo <ArrowUpRight size={14} aria-hidden /></External>}</div>
    </div>
  </m.article>
}

export function Projects() {
  const [selected, setSelected] = useState('All Projects')
  const filtered = selected === 'All Projects' ? projects : projects.filter(item => item.category === selected)
  return <section className="shell section projects-section" id="projects">
    <SectionHeading label="Selected work" title="Projects" icon={<CircuitBoard size={16} aria-hidden />} description="Working systems, technical case studies, and ideas I’m exploring next." />
    <Filters items={categories} selected={selected} onSelect={setSelected} label="Filter projects by category" />
    <div className={`project-grid ${selected === 'All Projects' ? 'bento-projects' : ''}`}>
      {filtered.map(project => <ProjectCard key={project.slug} project={project} size={selected === 'All Projects' && project.featured && project.status === 'Completed' ? firstLayout.get(project.slug) : undefined} />)}
    </div>
  </section>
}

export function Architecture({ steps }: { steps: Project['architecture'] }) {
  const [selected, setSelected] = useState(0)
  if (!steps.length) return null
  return <div className="architecture">
    <div className="architecture-steps" role="group" aria-label="Architecture stages">{steps.map((step, index) => <button key={step.name} type="button" onClick={() => setSelected(index)} aria-pressed={selected === index}>{index === 0 ? <Blocks size={18} /> : <Braces size={18} />}{step.name}</button>)}</div>
    <p aria-live="polite">{steps[selected].description}</p>
  </div>
}
