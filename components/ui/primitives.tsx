import Link from 'next/link'
import { ArrowUpRight, Github, Linkedin, Mail } from 'lucide-react'
import { portfolio } from '@/config/portfolio'
import type { ReactNode } from 'react'

export function Brand() {
  return <Link className="brand" href="/#home" aria-label={`${portfolio.name} home`}><span>{portfolio.monogram}<span className="brand-dot">.</span></span></Link>
}
export function External({ href, children, className, label }: { href: string; children: ReactNode; className?: string; label?: string }) {
  if (!/^https:\/\//i.test(href)) return null
  return <a href={href} target="_blank" rel="noopener noreferrer" className={className} aria-label={label}>{children}</a>
}
export function SocialLinks() {
  return <div className="socials">
    <External href={portfolio.social.github} label="GitHub" className="icon-button"><Github size={17} /></External>
    {portfolio.social.linkedin && <External href={portfolio.social.linkedin} label="LinkedIn" className="icon-button"><Linkedin size={17} /></External>}
    {portfolio.social.x && <External href={portfolio.social.x} label="X" className="icon-button"><span aria-hidden>𝕏</span></External>}
    {portfolio.email && <a href={`mailto:${portfolio.email}`} className="icon-button" aria-label="Email"><Mail size={17} /></a>}
  </div>
}
export function SectionHeading({ label, title, description, icon }: { label: string; title: string; description?: string; icon?: ReactNode }) {
  return <header className="section-heading"><p className="eyebrow">{icon ?? <span className="eyebrow-line" />}{label}</p><h2>{title}</h2>{description && <p className="section-description">{description}</p>}</header>
}
export function Outbound({ href, children }: { href: string; children: ReactNode }) {
  return <External href={href} className="button button-secondary">{children}<ArrowUpRight size={15} aria-hidden /></External>
}
