'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Award, ArrowUpRight, Users } from 'lucide-react'
import { useReducedMotion } from 'motion/react'
import * as m from 'motion/react-m'
import { achievements } from '@/data/achievements'
import { certificates } from '@/data/certificates'
import { External, SectionHeading } from '@/components/ui/primitives'
import { Filters } from '@/components/ui/filters'
import { Lightbox } from '@/components/ui/media'

export function Achievements({ standalone = false }: { standalone?: boolean }) {
  const [category, setCategory] = useState('All')
  const reduced = useReducedMotion()
  const entries = achievements.filter(item => item.verified)
  const shown = category === 'All' ? entries : entries.filter(item => item.category === category)
  if (!entries.length) return null
  return <section className={`section shell ${standalone ? 'standalone-section' : ''}`} id="achievements">
    {!standalone && <SectionHeading label="Milestones" title="Achievements" icon={<Award size={16} aria-hidden />} />}
    {entries.length > 1 && <Filters items={['All', ...Array.from(new Set(entries.map(item => item.category)))]} selected={category} onSelect={setCategory} label="Filter achievements" />}
    <div className="achievement-grid">{shown.map(item => <m.article key={item.title} className="panel achievement-card" initial={false} whileHover={reduced ? undefined : { y: -2 }}>
      <div className="achievement-icon"><Users size={22} /></div>
      <div><p className="eyebrow">{item.category}{item.date ? ` / ${item.date}` : ''}</p><h3>{item.title}</h3>
        {item.organization && <p>{item.organization}</p>}
        {item.description && <p>{item.description}</p>}
        {item.result && <p>{item.result}</p>}
        {item.team && item.team !== item.title.replace(/^Team /, '') && <p>{item.team}</p>}
        {item.verification && <External href={item.verification} className="inline-link">Project evidence <ArrowUpRight size={14} aria-hidden /></External>}
        {item.certificate && (item.certificate.startsWith('/') ? <a href={item.certificate} className="inline-link">Certificate</a> : <External href={item.certificate} className="inline-link">Certificate</External>)}
      </div>
      {item.photos && <Lightbox photos={item.photos} />}
    </m.article>)}</div>
    {!standalone && entries.length > 1 && <Link className="inline-link" href="/achievements">All achievements</Link>}
  </section>
}

export function Certificates() {
  const [category, setCategory] = useState('All')
  if (!certificates.length) return null
  const shown = category === 'All' ? certificates : certificates.filter(item => item.category === category)
  return <section className="section shell" id="certificates">
    <SectionHeading label="Credentials" title="Certificates" icon={<Award size={16} aria-hidden />} />
    <Filters items={['All', ...Array.from(new Set(certificates.map(item => item.category)))]} selected={category} onSelect={setCategory} label="Filter certificates" />
    <div className="certificate-grid">{shown.map(item => <article className="panel achievement-card" key={item.title}>
      {item.photo && <Lightbox photos={[item.photo]} />}<div><h3>{item.title}</h3><p>{item.issuer}{item.date ? ` / ${item.date}` : ''}</p>
      {item.skills.length > 0 && <ul className="tags">{item.skills.map(skill => <li key={skill}>{skill}</li>)}</ul>}
      {item.credentialId && <p>Credential ID {item.credentialId}</p>}
      {item.url && <External className="inline-link" href={item.url}>Verify credential <ArrowUpRight size={14} aria-hidden /></External>}</div>
    </article>)}</div>
  </section>
}
