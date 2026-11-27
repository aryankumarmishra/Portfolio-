'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { AnimatePresence, useReducedMotion } from 'motion/react'
import * as m from 'motion/react-m'
import { Download, Menu, Moon, Search, Sun, X } from 'lucide-react'
import { portfolio } from '@/config/portfolio'
import { Brand } from '@/components/ui/primitives'
import { projects } from '@/data/projects'
import { achievements } from '@/data/achievements'
import { articles } from '@/data/articles'

const nav = [
  ['Home', 'home'], ['About', 'about'], ['Skills', 'skills'], ['Projects', 'projects'],
  ...(achievements.some(item => item.verified) ? [['Achievements', 'achievements']] : []), ['Journey', 'journey'],
  ...(articles.some(article => article.published) ? [['Blog', 'blog']] : []), ['Contact', 'contact'],
]
const searchItems = [
  ...projects.map(project => ({ title: project.title, kind: 'Project', href: `/projects/${project.slug}`, terms: project.tags.join(' ') })),
  ...articles.filter(article => article.published).map(article => ({ title: article.title, kind: 'Article', href: `/blog/${article.slug}`, terms: article.tags.join(' ') })),
  ...achievements.filter(item => item.verified).map(item => ({ title: item.title, kind: 'Achievement', href: '/achievements', terms: item.category })),
  ...nav.map(([title, id]) => ({ title, kind: 'Section', href: `/#${id}`, terms: '' })),
]

export function Navigation() {
  const path = usePathname()
  const [active, setActive] = useState('home')
  const [mobile, setMobile] = useState(false)
  const [query, setQuery] = useState('')
  const dialog = useRef<HTMLDialogElement>(null)
  const progress = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const handleScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight
      if (progress.current) progress.current.style.transform = `scaleX(${total > 0 ? window.scrollY / total : 0})`
      if (path !== '/') return
      const visible = nav.map(([, id]) => document.getElementById(id))
        .filter(section => section && section.getBoundingClientRect().top <= 180)
        .sort((a, b) => b!.getBoundingClientRect().top - a!.getBoundingClientRect().top)
      setActive(visible[0]?.id || 'home')
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    window.addEventListener('resize', handleScroll)
    return () => {
      window.removeEventListener('scroll', handleScroll)
      window.removeEventListener('resize', handleScroll)
    }
  }, [path])

  useEffect(() => {
    const keydown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        if (!dialog.current?.open) dialog.current?.showModal()
      }
      if (event.key === 'Escape') setMobile(false)
    }
    window.addEventListener('keydown', keydown)
    return () => window.removeEventListener('keydown', keydown)
  }, [])

  function toggleTheme() {
    const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light'
    document.documentElement.dataset.theme = next
    try { localStorage.setItem('akm-theme', next) } catch {}
  }

  const matches = searchItems.filter(item => `${item.title} ${item.terms}`.toLowerCase().includes(query.trim().toLowerCase())).slice(0, 9)
  const navLink = ([title, id]: string[]) => {
    const current = path === '/' ? active === id : path.startsWith(`/${id}`)
    return <Link key={id} href={`/#${id}`} className={current ? 'active' : undefined} aria-current={current ? 'location' : undefined} onClick={() => { setActive(id); setMobile(false) }}>{title}</Link>
  }

  return <>
    <header className="site-header">
      <div className="shell navbar">
        <Brand />
        <nav className="nav-links" aria-label="Main navigation">{nav.map(navLink)}</nav>
        <div className="nav-actions">
          <button className="icon-button nav-icon" type="button" onClick={() => dialog.current?.showModal()} aria-label="Search portfolio (Control or Command K)" title="Search portfolio"><Search size={17} /></button>
          <button className="icon-button nav-icon theme-button" type="button" onClick={toggleTheme} aria-label="Toggle color theme" title="Toggle color theme"><Sun className="sun-icon" size={18} /><Moon className="moon-icon" size={17} /></button>
          {portfolio.resume && <a className="button button-secondary nav-resume" href={portfolio.resume} download><Download size={15} /> Résumé</a>}
          <button className="icon-button menu-toggle" type="button" onClick={() => setMobile(!mobile)} aria-expanded={mobile} aria-controls="mobile-navigation" aria-label={mobile ? 'Close navigation' : 'Open navigation'}>{mobile ? <X size={22} /> : <Menu size={22} />}</button>
        </div>
      </div>
      <div className="scroll-progress" aria-hidden ref={progress} />
      <AnimatePresence>{mobile && <m.nav initial={reduced ? false : { opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={reduced ? undefined : { opacity: 0, y: -8 }} id="mobile-navigation" aria-label="Mobile navigation" className="mobile-navigation">{nav.map(navLink)}{portfolio.resume && <a href={portfolio.resume} download>Download résumé</a>}</m.nav>}</AnimatePresence>
    </header>
    <dialog ref={dialog} className="dialog command" aria-labelledby="search-heading" onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }} onClose={() => setQuery('')}>
      <div className="dialog-panel">
        <div className="dialog-heading"><h2 id="search-heading">Search portfolio</h2><button className="icon-button" type="button" aria-label="Close search" onClick={() => dialog.current?.close()}><X size={19} /></button></div>
        <label className="search-field"><Search size={19} aria-hidden /><input type="search" autoFocus placeholder="Search projects, articles and sections" aria-label="Search projects, articles and sections" value={query} onChange={event => setQuery(event.target.value)} /></label>
        <ul className="search-results">{matches.map(item => <li key={item.href + item.title}><Link href={item.href} onClick={() => dialog.current?.close()}>{item.title}<span>{item.kind}</span></Link></li>)}</ul>
        {matches.length === 0 && <p className="muted">No matching results.</p>}
      </div>
    </dialog>
  </>
}
