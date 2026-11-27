'use client'

import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Github, Star } from 'lucide-react'
import { portfolio } from '@/config/portfolio'
import type { GitHubData } from '@/lib/github-types'
import { External, SectionHeading } from '@/components/ui/primitives'

export function GitHubDashboard() {
  const [data, setData] = useState<GitHubData>()
  const [failed, setFailed] = useState(false)
  const section = useRef<HTMLElement>(null)

  useEffect(() => {
    const controller = new AbortController()
    const observer = new IntersectionObserver(entries => {
      if (!entries.some(entry => entry.isIntersecting)) return
      observer.disconnect()
      fetch('/api/github', { signal: controller.signal })
        .then(response => { if (!response.ok) throw new Error('GitHub unavailable'); return response.json() as Promise<GitHubData> })
        .then(setData)
        .catch(() => { if (!controller.signal.aborted) setFailed(true) })
    }, { rootMargin: '240px' })
    if (section.current) observer.observe(section.current)
    return () => { controller.abort(); observer.disconnect() }
  }, [])

  return <section className="section shell" id="github" ref={section}>
    <SectionHeading label="Open source" title="On GitHub" icon={<Github size={16} aria-hidden />} />
    <div className="panel github-panel">
      <div className="github-header">
        {data ? <p><strong>{data.publicRepoCount}</strong> public repositories <span>·</span> <strong>{data.repositoryStars}</strong> stars across recent repositories</p>
          : failed ? <p role="status">GitHub data is temporarily unavailable.</p> : <div className="skeleton" role="status"><span className="sr-only">Loading GitHub activity</span></div>}
        <External href={portfolio.social.github} className="button button-secondary">View profile <ArrowUpRight size={15} /></External>
      </div>
      {data && <div className="github-grid">
        <div><h3>Repositories</h3><ul>{data.repositories.map(repo => <li key={repo.name}><External href={repo.html_url}>{repo.name}</External><span><Star size={13} /> {repo.stargazers_count}</span></li>)}</ul></div>
        {data.languages.length > 0 && <div><h3>Primary languages</h3><ul>{data.languages.map(([language, count]) => <li key={language}>{language}<span>{count}</span></li>)}</ul></div>}
        {data.activity.length > 0 && <div><h3>Recent public activity</h3><ul>{data.activity.map(event => <li key={event.id}><External href={event.href}>{event.title}</External><time dateTime={event.date}>{event.date.slice(0, 10)}</time></li>)}</ul></div>}
      </div>}
    </div>
  </section>
}
