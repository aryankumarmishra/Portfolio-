'use client'

import { useEffect, useRef, useState, type ComponentPropsWithoutRef } from 'react'
import { Clipboard, Share2 } from 'lucide-react'

export function ShareButton({ title }: { title: string }) {
  const [feedback, setFeedback] = useState('')
  async function share() {
    if (navigator.share) {
      try { await navigator.share({ title, url: window.location.href }); return } catch (error) {
        if (error instanceof DOMException && error.name === 'AbortError') return
      }
    }
    try { await navigator.clipboard.writeText(window.location.href); setFeedback('Link copied.') }
    catch { setFeedback('Use the address bar to copy the link.') }
  }
  return <><button className="button button-secondary" type="button" onClick={share}><Share2 size={16} /> Share</button><span className="share-feedback" role="status">{feedback}</span></>
}

export function CodeBlock({ children, ...props }: ComponentPropsWithoutRef<'pre'>) {
  const block = useRef<HTMLPreElement>(null)
  const [feedback, setFeedback] = useState('Copy code')
  async function copy() {
    try { await navigator.clipboard.writeText(block.current?.textContent ?? ''); setFeedback('Copied') }
    catch { setFeedback('Copy unavailable') }
  }
  return <div className="code-block"><button className="button button-secondary" type="button" onClick={copy}><Clipboard size={14} />{feedback}</button><pre {...props} ref={block}>{children}</pre></div>
}

export function ReadingTools() {
  const [links, setLinks] = useState<{ title: string; id: string }[]>([])
  const [minutes, setMinutes] = useState(0)
  const progress = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const article = document.getElementById('article-body')
    if (!article) return
    const headings = [...article.querySelectorAll('h2, h3')].map((heading, index) => {
      heading.id ||= `article-section-${index + 1}`
      return { title: heading.textContent ?? '', id: heading.id }
    })
    const count = article.textContent?.trim().split(/\s+/).length ?? 0
    const timer = window.setTimeout(() => { setLinks(headings); setMinutes(Math.max(1, Math.ceil(count / 220))) }, 0)
    const update = () => {
      const rect = article.getBoundingClientRect()
      if (progress.current) progress.current.style.transform = `scaleX(${Math.min(1, Math.max(0, (window.innerHeight - rect.top) / (rect.height + window.innerHeight)))})`
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => { window.clearTimeout(timer); window.removeEventListener('scroll', update) }
  }, [])
  return <div className="reading-tools">
    <div className="article-progress" ref={progress} aria-hidden />
    {minutes > 0 && <p>{minutes} min read</p>}
    {links.length > 0 && <nav aria-label="Table of contents"><h2>On this page</h2><ul>{links.map(link => <li key={link.id}><a href={`#${link.id}`}>{link.title}</a></li>)}</ul></nav>}
  </div>
}
