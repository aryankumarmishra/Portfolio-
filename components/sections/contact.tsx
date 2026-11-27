'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowUpRight, Clipboard, Github, Mail, Send } from 'lucide-react'
import { contactSchema, type ContactInput } from '@/lib/contact-schema'
import { portfolio } from '@/config/portfolio'
import { External, SectionHeading, SocialLinks } from '@/components/ui/primitives'

export function Contact({ enabled }: { enabled: boolean }) {
  const [copy, setCopy] = useState('')
  const [feedback, setFeedback] = useState<{ success: boolean; message: string } | null>(null)
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm<ContactInput>({ resolver: zodResolver(contactSchema) })
  async function send(values: ContactInput) {
    setFeedback(null)
    try {
      const response = await fetch('/api/contact', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(values) })
      const body = await response.json() as { message: string }
      setFeedback({ success: response.ok, message: body.message })
      if (response.ok) reset()
    } catch {
      setFeedback({ success: false, message: 'The message could not be sent. Please try again.' })
    }
  }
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
      {enabled && <form className="contact-form" noValidate onSubmit={handleSubmit(send)}>
        <div className="form-trap" aria-hidden><label>Leave this empty<input {...register('website')} tabIndex={-1} autoComplete="off" /></label></div>
        {(['name', 'email', 'subject', 'message'] as const).map(field => <label key={field}>
          {field[0].toUpperCase() + field.slice(1)}
          {field === 'message'
            ? <textarea {...register(field)} rows={5} maxLength={3000} aria-invalid={Boolean(errors[field])} aria-describedby={errors[field] ? `error-${field}` : undefined} />
            : <input {...register(field)} type={field === 'email' ? 'email' : 'text'} autoComplete={field === 'name' || field === 'email' ? field : 'off'} aria-invalid={Boolean(errors[field])} aria-describedby={errors[field] ? `error-${field}` : undefined} />}
          {errors[field] && <span id={`error-${field}`} className="form-error">{errors[field].message}</span>}
        </label>)}
        <button className="button button-primary" type="submit" disabled={isSubmitting}><Send size={16} /> {isSubmitting ? 'Sending…' : 'Send message'}</button>
        {feedback && <p role={feedback.success ? 'status' : 'alert'} className={feedback.success ? 'muted' : 'form-error'}>{feedback.message}</p>}
      </form>}
    </div>
  </section>
}
