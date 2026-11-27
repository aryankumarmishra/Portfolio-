'use client'

import { useState } from 'react'
import dynamic from 'next/dynamic'
import { ArrowUpRight, Clipboard, Github, Mail } from 'lucide-react'
import { portfolio } from '@/config/portfolio'
import { External, SectionHeading, SocialLinks } from '@/components/ui/primitives'

const ContactForm = dynamic(() => import('./contact-form').then(module => module.ContactForm))

export function Contact({ enabled }: { enabled: boolean }) {
  const [copy, setCopy] = useState('')
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(portfolio.email)
      setCopy('Email copied.')
    } catch {
      setCopy('Could not copy the address.')
    }
  }
  return <section id="contact" className="shell section">
    <div className={`contact-panel ${enabled ? 'contact-with-form' : ''}`}>
      <div>
        <SectionHeading label="Contact" title="Let’s talk." icon={<Mail size={16} aria-hidden />} description={portfolio.available ? portfolio.availability : undefined} />
        <div className="contact-actions">
          {portfolio.email ? <><a className="button button-primary" href={`mailto:${portfolio.email}`}>{portfolio.email}</a><button className="icon-button" type="button" onClick={copyEmail} aria-label="Copy email address"><Clipboard size={17} /></button></> : <External href={portfolio.social.github} className="button button-primary"><Github size={16} /> GitHub <ArrowUpRight size={15} aria-hidden /></External>}
        </div>
        {portfolio.email && <p role="status" className="muted">{copy}</p>}
        {(portfolio.social.linkedin || portfolio.social.x || portfolio.email) && <SocialLinks />}
      </div>
      {enabled && <ContactForm />}
    </div>
  </section>
}
