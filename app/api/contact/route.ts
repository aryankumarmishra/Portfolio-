import { NextResponse } from 'next/server'
import { Resend } from 'resend'
import { contactSchema } from '@/lib/contact-schema'
import { isContactConfigured, limitedBody, permitContact } from '@/lib/contact'

const respond = (message: string, status: number, headers?: Record<string, string>) => NextResponse.json({ message }, { status, headers: { 'Cache-Control': 'no-store', ...headers } })

export async function POST(request: Request) {
  const url = new URL(request.url)
  const host = request.headers.get('host') ?? url.host
  const protocol = process.env.VERCEL === '1' ? 'https:' : url.protocol
  const expectedOrigin = `${protocol}//${host}`
  const origin = request.headers.get('origin')
  if (origin !== expectedOrigin && origin !== process.env.SITE_URL?.replace(/\/$/, '')) return respond('Please submit from the portfolio contact page.', 403)
  if (request.headers.get('content-type')?.split(';')[0] !== 'application/json') return respond('Expected a JSON request.', 415)

  let body: unknown
  try {
    body = await limitedBody(request)
  } catch (error) {
    return error instanceof RangeError ? respond('The message is too large.', 413) : respond('The request could not be read.', 400)
  }
  const parsed = contactSchema.safeParse(body)
  if (!parsed.success) return respond('Check the form fields and try again.', 400)
  if (parsed.data.website) return respond('The message could not be accepted.', 400)
  if (!isContactConfigured()) return respond('Message delivery is currently unavailable.', 503)

  try {
    const ip = request.headers.get('x-vercel-forwarded-for')?.split(',')[0]?.trim() || 'unknown'
    if (!await permitContact(ip)) return respond('Too many requests. Please try again later.', 429, { 'Retry-After': '600' })
    const { name, email, subject, message } = parsed.data
    const resend = new Resend(process.env.RESEND_API_KEY)
    const { data, error } = await resend.emails.send({
      from: process.env.CONTACT_FROM!, to: process.env.CONTACT_TO!, replyTo: email,
      subject: `Portfolio contact: ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
    })
    if (error || !data?.id) return respond('Message delivery failed. Please try again or use email.', 502)
    return respond('Your message was sent.', 200)
  } catch {
    return respond('Message delivery is currently unavailable.', 503)
  }
}
